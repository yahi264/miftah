// /api/ai and /api/ai/quota on Cloudflare: the same AI code as server.js (server/ai.js, providers in server/providers/),
// with the daily budget kept in D1 (table ai_usage) instead of data/ai-usage.json.
// Keys come from Worker secrets (GEMINI_API_KEY…), which the nodejs_compat flag also puts in process.env.
import ai from '../server/ai.js';
import { accountId } from '../server/api/index.mjs';

const COST = { correct: 1, essay: 1, ask: 1, drill: 1, ocr: 2, exam: 3, these: 1, plan: 1, rewrite: 1, darija: 1, prouve: 1, scan: 2, lesson: 2 };
const MAX_BODY = 1536 * 1024;   // a photo of a copy
const RATE_WINDOW = 10 * 60 * 1000;

function json(status, obj) {
  return new Response(JSON.stringify(obj), { status: status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
function num(v, d) { const n = parseInt(v, 10); return n > 0 ? n : d; }
function day() { return new Date(Date.now() + 3600000).toISOString().slice(0, 10); }  // Morocco day (UTC+1)
function cleanId(id) { id = String(id || '').trim(); return /^[a-z0-9]{12,40}$/.test(id) ? id : null; }

async function used(db, k) {
  const r = await db.prepare('SELECT n FROM ai_usage WHERE day = ? AND k = ?').bind(day(), k).first();
  return r ? r.n : 0;
}
async function add(db, k, c) {
  await db.prepare('INSERT INTO ai_usage (day, k, n) VALUES (?, ?, ?) ON CONFLICT(day, k) DO UPDATE SET n = n + excluded.n').bind(day(), k, c).run();
}
async function status(env, sid) {
  const limit = num(env.AI_DAILY_LIMIT, 30);
  const u = sid ? await used(env.DB, sid) : 0;
  return { used: u, limit: limit, left: Math.max(0, limit - u) };
}
// a short-window limit per IP, kept in the accounts API's attempts table
async function rateLimited(env, ip) {
  const k = 'ai:' + ip, now = Date.now(), max = num(env.AI_RATE_LIMIT, 30);
  const row = await env.DB.prepare('SELECT n, reset FROM attempts WHERE k = ?').bind(k).first();
  if (!row || row.reset < now) { await env.DB.prepare('INSERT OR REPLACE INTO attempts (k, n, reset) VALUES (?, 1, ?)').bind(k, now + RATE_WINDOW).run(); return false; }
  if (row.n >= max) return true;
  await env.DB.prepare('UPDATE attempts SET n = n + 1 WHERE k = ?').bind(k).run();
  return false;
}

async function studentId(request, env) {
  let sid = cleanId(request.headers.get('x-miftah-id'));
  if (request.headers.get('cookie')) { try { const aid = await accountId(request, env); if (aid) sid = aid; } catch (e) { /* keep the phone id */ } }
  return sid;
}

export async function handleAI(request, env) {
  const path = new URL(request.url).pathname;
  if (path === '/api/ai/quota') {
    if (request.method !== 'GET') return json(405, { ok: false, error: 'method_not_allowed' });
    return json(200, { ok: true, ai: !!ai.getProvider(), quota: await status(env, await studentId(request, env)), cost: COST });
  }
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (await rateLimited(env, ip)) return json(429, { ok: false, error: 'rate_limited' });
  if (num(request.headers.get('content-length'), 0) > MAX_BODY) return json(413, { ok: false, error: 'too_large' });
  const text = await request.text();
  if (text.length > MAX_BODY) return json(413, { ok: false, error: 'too_large' });
  let payload;
  try { payload = JSON.parse(text); } catch (e) { return json(400, { ok: false, error: 'bad_json' }); }

  const check = ai.validate(payload);
  if (!check.ok) return json(400, { ok: false, error: check.error });
  const provider = ai.getProvider();
  if (!provider) return json(503, { ok: false, error: 'ai_not_configured' });

  // the AI is for students with an account
  let aid = null;
  if (request.headers.get('cookie')) { try { aid = await accountId(request, env); } catch (e) { aid = null; } }
  if (!aid) return json(401, { ok: false, error: 'sign_in' });
  const sid = aid;
  const c = COST[check.payload.task] || 1;
  const limit = num(env.AI_DAILY_LIMIT, 30), ipLimit = num(env.AI_DAILY_LIMIT_IP, 400);
  if (await used(env.DB, sid) + c > limit || await used(env.DB, 'ip:' + ip) + c > ipLimit) {
    return json(429, { ok: false, error: 'daily_limit', quota: await status(env, sid) });
  }
  try {
    const result = await ai.run(provider, check.payload);
    await add(env.DB, sid, c);
    await add(env.DB, 'ip:' + ip, c);
    return json(200, { ok: true, result: result, quota: await status(env, sid) });
  } catch (e) {
    console.error('[ai] provider error:', e && e.message);
    const code = e && e.noVision ? 'ai_no_vision' : e && e.busy ? 'ai_busy' : 'ai_failed';
    return json(e && (e.busy || e.noVision) ? 503 : 502, { ok: false, error: code, quota: await status(env, sid) });
  }
}
