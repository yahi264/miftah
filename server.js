// Miftah server: serves the site from /public and answers POST /api/ai.
// No dependencies: run with `node server.js` (or `npm start`).
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

loadEnv(path.join(__dirname, '.env'));
const ai = require('./server/ai');
const quota = require('./server/quota');

const PORT = parseInt(process.env.PORT, 10) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_BODY = 1536 * 1024; // a photo of a copy (OCR); text fields have their own limits in server/ai.js

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8'
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'"
};

// ---- very small per-IP rate limit for the AI endpoint (AI calls cost money)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = parseInt(process.env.AI_RATE_LIMIT, 10) || 30;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  let h = hits.get(ip);
  if (!h || now > h.reset) { h = { count: 0, reset: now + RATE_WINDOW_MS }; hits.set(ip, h); }
  h.count++;
  if (hits.size > 5000) { for (const [k, v] of hits) if (now > v.reset) hits.delete(k); }
  return h.count > RATE_MAX;
}

function send(res, status, body, type, extra) {
  res.writeHead(status, Object.assign({ 'Content-Type': type || 'text/plain; charset=utf-8' }, SECURITY_HEADERS, extra || {}));
  res.end(body);
}
function sendJson(res, status, obj) { send(res, status, JSON.stringify(obj), MIME['.json'], { 'Cache-Control': 'no-store' }); }

function serveStatic(req, res) {
  let urlPath;
  try { urlPath = decodeURIComponent(req.url.split('?')[0]); } catch (e) { return send(res, 400, 'Bad request'); }
  if (urlPath === '/') urlPath = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, urlPath));
  if (file !== PUBLIC_DIR && !file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 403, 'Forbidden');

  fs.stat(file, function (err, st) {
    if (err || !st.isFile()) return send(res, 404, 'Not found');
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    // byte ranges let the audio player jump to a sentence
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && st.size && (range[1] || range[2])) {
      let start = range[1] ? parseInt(range[1], 10) : st.size - parseInt(range[2], 10);
      let end = range[1] && range[2] ? parseInt(range[2], 10) : st.size - 1;
      start = Math.max(0, start); end = Math.min(end, st.size - 1);
      if (start > end) return send(res, 416, 'Range not satisfiable', null, { 'Content-Range': 'bytes */' + st.size });
      res.writeHead(206, Object.assign({ 'Content-Type': type, 'Content-Length': end - start + 1, 'Content-Range': 'bytes ' + start + '-' + end + '/' + st.size,
        'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' }, SECURITY_HEADERS));
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(file, { start: start, end: end }).pipe(res);
    }
    res.writeHead(200, Object.assign({ 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' }, SECURITY_HEADERS));
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

function handleAI(req, res) {
  const ip = req.socket.remoteAddress || 'unknown';
  if (rateLimited(ip)) return sendJson(res, 429, { ok: false, error: 'rate_limited' });

  let size = 0;
  const chunks = [];
  let aborted = false;
  req.on('data', function (c) {
    size += c.length;
    if (size > MAX_BODY && !aborted) { aborted = true; sendJson(res, 413, { ok: false, error: 'too_large' }); req.destroy(); return; }
    chunks.push(c);
  });
  req.on('end', async function () {
    if (aborted) return;
    let payload;
    try { payload = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return sendJson(res, 400, { ok: false, error: 'bad_json' }); }

    const check = ai.validate(payload);
    if (!check.ok) return sendJson(res, 400, { ok: false, error: check.error });

    const provider = ai.getProvider();
    if (!provider) return sendJson(res, 503, { ok: false, error: 'ai_not_configured' });

    // daily budget of this student (counted only when the AI really answers)
    const sid = quota.cleanId(req.headers['x-miftah-id']);
    const q = quota.check(sid, ip, check.payload.task);
    if (!q.ok) return sendJson(res, 429, { ok: false, error: q.error, quota: quota.status(sid) });

    try {
      const result = await ai.run(provider, check.payload);
      sendJson(res, 200, { ok: true, result: result, quota: quota.charge(sid, ip, check.payload.task) });
    } catch (e) {
      console.error('[ai] provider error:', e && e.message);
      const code = e && e.noVision ? 'ai_no_vision' : e && e.busy ? 'ai_busy' : 'ai_failed';
      sendJson(res, e && (e.busy || e.noVision) ? 503 : 502, { ok: false, error: code, quota: quota.status(sid) });
    }
  });
}

const server = http.createServer(function (req, res) {
  if (req.url.split('?')[0] === '/api/ai/quota') {
    if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'method_not_allowed' });
    const sid = quota.cleanId(req.headers['x-miftah-id']);
    return sendJson(res, 200, { ok: true, ai: !!ai.getProvider(), quota: quota.status(sid), cost: quota.COST });
  }
  if (req.url.split('?')[0] === '/api/ai') {
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'method_not_allowed' });
    return handleAI(req, res);
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  serveStatic(req, res);
});

server.listen(PORT, function () {
  const p = ai.getProvider();
  console.log('Miftah running on http://localhost:' + PORT);
  console.log('AI provider: ' + (p ? p.name : 'none (offline corrections only). Set AI_PROVIDER in .env'));
});

// Minimal .env reader (KEY=value lines). Real environment variables win.
function loadEnv(file) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) { return; }
  text.split(/\r?\n/).forEach(function (line) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) return;
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
}
