// Records the chapter retellings of La Boîte à merveilles with a Google Cloud Text-to-Speech voice.
// Run once (and again after a retelling changes): only new or changed paragraphs are sent to Google.
//
//   node tools/make-audio.mjs --dry          show what would be recorded and how many characters, no API call
//   node tools/make-audio.mjs                record everything that is missing or changed
//   node tools/make-audio.mjs --only=1,2     only chapters 1 and 2
//   node tools/make-audio.mjs --lang=fr      only the French voice (fr / ar / both, default both)
//   node tools/make-audio.mjs --voices       list the Google voices you can choose from
//   node tools/make-audio.mjs --force        record everything again
//   node tools/make-audio.mjs --mock         write silent practice files (no API call), to test the player
//
// Needs GOOGLE_TTS_API_KEY in .env (see README). Optional in .env: TTS_VOICE_FR, TTS_VOICE_AR (a voice name
// from --voices), TTS_GENDER (MALE / FEMALE, default MALE: the narrator is a grown man), TTS_RATE (default 0.95).
//
// Output: public/audio/boite/<chapter>/<lang>-<paragraph>.mp3 and public/audio/boite/manifest.json
// (file list, the start time of every sentence, a hash of the text so unchanged paragraphs are skipped).
// Only our own retelling is recorded, never the text of the novel.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'audio', 'boite');
const MANIFEST = path.join(OUT, 'manifest.json');
const API = 'https://texttospeech.googleapis.com';
const MAX_BYTES = 4800; // Google accepts 5000 bytes of SSML per request

loadEnv(path.join(ROOT, '.env'));
const args = parseArgs(process.argv.slice(2));
const KEY = process.env.GOOGLE_TTS_API_KEY || '';
const RATE = parseFloat(process.env.TTS_RATE) || 0.95;
const GENDER = (process.env.TTS_GENDER || 'MALE').toUpperCase();
const LANGS = args.lang && args.lang !== 'both' ? [args.lang] : ['fr', 'ar'];
const CODE = { fr: 'fr-FR', ar: 'ar-XA' };

const { sentences, plainText } = await import(pathToFileURL(path.join(ROOT, 'public', 'js', 'sentences.js')).href);
const A = (await import(pathToFileURL(path.join(ROOT, 'public', 'js', 'data', 'boite-recit-a.js')).href)).default;
const B = (await import(pathToFileURL(path.join(ROOT, 'public', 'js', 'data', 'boite-recit-b.js')).href)).default;
const RECIT = Object.assign({}, A, B);
const chapters = Object.keys(RECIT).map(Number).sort(function (a, b) { return a - b; })
  .filter(function (n) { return !args.only || args.only.indexOf(n) !== -1; });

if (args.voices) { await listVoices(); process.exit(0); }
if (!KEY && !args.dry && !args.mock) {
  console.error('GOOGLE_TTS_API_KEY is missing in .env. Run with --dry to see the plan without a key.');
  process.exit(1);
}

const manifest = readManifest();
const voices = {};
for (const lang of LANGS) voices[lang] = args.mock ? 'mock' : (args.dry ? (process.env['TTS_VOICE_' + lang.toUpperCase()] || '(best ' + CODE[lang] + ' voice)') : await chooseVoice(lang));

let chars = 0, made = 0, kept = 0;
for (const n of chapters) {
  const ch = manifest.chapters[n] || (manifest.chapters[n] = {});
  for (const lang of LANGS) {
    const list = ch[lang] || (ch[lang] = []);
    for (let i = 0; i < RECIT[n].length; i++) {
      const text = plainText(RECIT[n][i][lang]);
      const parts = sentences(text);
      const hash = crypto.createHash('sha1').update(voices[lang] + '|' + RATE + '|' + text).digest('hex').slice(0, 12);
      const rel = n + '/' + lang + '-' + i + (args.mock ? '.wav' : '.mp3');
      const old = list[i];
      if (!args.force && old && old.h === hash && fs.existsSync(path.join(OUT, old.f))) { kept++; continue; }
      chars += text.length;
      if (args.dry) { console.log('would record  ch.' + n + ' ' + lang + ' ¶' + (i + 1) + '  ' + text.length + ' chars'); continue; }
      const ssml = toSsml(parts);
      if (Buffer.byteLength(ssml) > MAX_BYTES) throw new Error('Paragraph too long for one request: ch.' + n + ' ' + lang + ' ¶' + (i + 1));
      const res = args.mock ? mockAudio(parts) : await synthesize(ssml, lang);
      fs.mkdirSync(path.join(OUT, String(n)), { recursive: true });
      if (old && old.f !== rel && fs.existsSync(path.join(OUT, old.f))) fs.unlinkSync(path.join(OUT, old.f));
      fs.writeFileSync(path.join(OUT, rel), res.audio);
      list[i] = { f: rel, t: res.marks, h: hash };
      made++;
      console.log('recorded  ch.' + n + ' ' + lang + ' ¶' + (i + 1) + '  (' + parts.length + ' sentences)');
      writeManifest(); // save as we go, so an interruption loses nothing
    }
    list.length = RECIT[n].length;
  }
}

if (!args.dry) {
  manifest.voices = Object.assign(manifest.voices || {}, voices);
  manifest.rate = RATE;
  manifest.mock = !!args.mock;
  writeManifest();
}
console.log((args.mock ? 'Practice files (nothing sent to Google): ' + chars + ' characters' : (args.dry ? 'Would send ' : 'Sent ') + chars + ' characters to Google') + ' · ' + made + ' recorded · ' + kept + ' unchanged.');
if (!args.dry && made) console.log('Bump VERSION in public/sw.js so phones download the new audio.');

// ---------------------------------------------------------------- Google Cloud Text-to-Speech
async function chooseVoice(lang) {
  const want = process.env['TTS_VOICE_' + lang.toUpperCase()];
  if (want) return want;
  const all = await getVoices(CODE[lang]);
  // marks (sentence timings) work with Neural2, WaveNet and Standard voices; the newest "Chirp" / "Studio"
  // voices ignore SSML, so they are not picked automatically
  const rank = function (v) {
    const type = /Neural2/.test(v.name) ? 3 : /Wavenet/.test(v.name) ? 2 : /Standard/.test(v.name) ? 1 : 0;
    return type * 10 + (v.ssmlGender === GENDER ? 1 : 0);
  };
  all.sort(function (a, b) { return rank(b) - rank(a); });
  if (!all.length || !rank(all[0])) throw new Error('No ' + CODE[lang] + ' voice found for this key.');
  console.log('voice ' + lang + ': ' + all[0].name + ' (' + all[0].ssmlGender + ')');
  return all[0].name;
}

async function getVoices(code) {
  const r = await call('GET', '/v1/voices?languageCode=' + code);
  return (r.voices || []).filter(function (v) { return v.languageCodes.indexOf(code) !== -1; });
}

async function listVoices() {
  if (!KEY) { console.error('GOOGLE_TTS_API_KEY is missing in .env.'); process.exit(1); }
  for (const lang of LANGS) {
    console.log('\n' + CODE[lang]);
    for (const v of await getVoices(CODE[lang])) console.log('  ' + v.name + '  ' + v.ssmlGender);
  }
}

async function synthesize(ssml, lang) {
  const body = {
    input: { ssml: ssml },
    voice: { languageCode: CODE[lang], name: voices[lang] },
    audioConfig: { audioEncoding: 'MP3', speakingRate: RATE, sampleRateHertz: 24000 },
    enableTimePointing: ['SSML_MARK']
  };
  const r = await call('POST', '/v1beta1/text:synthesize', body);
  const marks = [];
  (r.timepoints || []).forEach(function (p) {
    const k = parseInt(String(p.markName).slice(1), 10);
    if (!isNaN(k)) marks[k] = Math.round(p.timeSeconds * 100) / 100;
  });
  // a voice that returns no marks: the player then spreads the sentences over the paragraph
  return { audio: Buffer.from(r.audioContent, 'base64'), marks: marks.length ? fill(marks) : null };
}

function fill(marks) {
  for (let i = 0; i < marks.length; i++) if (marks[i] === undefined) marks[i] = i ? marks[i - 1] : 0;
  return marks;
}

async function call(method, route, body) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const headers = { 'X-Goog-Api-Key': KEY };
    if (body) headers['Content-Type'] = 'application/json; charset=utf-8';
    const res = await fetch(API + route, {
      method: method,
      headers: headers,
      body: body ? JSON.stringify(body) : undefined
    });
    if (res.ok) return res.json();
    const msg = await res.text();
    if (res.status === 429 || res.status >= 500) { await wait(1000 * Math.pow(2, attempt)); continue; }
    throw new Error('Google Text-to-Speech ' + res.status + ': ' + msg.slice(0, 400));
  }
  throw new Error('Google Text-to-Speech kept refusing (rate limit or server error). Try again later.');
}

function toSsml(parts) {
  return '<speak>' + parts.map(function (s, k) {
    return '<mark name="s' + k + '"/>' + xml(s) + (k < parts.length - 1 ? ' <break time="250ms"/> ' : '');
  }).join('') + '</speak>';
}
function xml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// ---------------------------------------------------------------- practice files (no API call)
function mockAudio(parts) {
  const rate = 8000, marks = [];
  let t = 0;
  for (const s of parts) { marks.push(Math.round(t * 100) / 100); t += s.length / 14 / RATE + 0.25; }
  const n = Math.ceil(t * rate);
  const b = Buffer.alloc(44 + n, 128);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40);
  return { audio: b, marks: marks };
}

// ---------------------------------------------------------------- helpers
function readManifest() {
  try { const m = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')); if (m && m.chapters) return m; } catch (e) { /* first run */ }
  return { book: 'boite', voices: {}, chapters: {} };
}
function writeManifest() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
}
function parseArgs(list) {
  const a = {};
  for (const x of list) {
    const m = x.match(/^--([a-z]+)(?:=(.*))?$/);
    if (!m) continue;
    a[m[1]] = m[2] === undefined ? true : m[2];
  }
  if (typeof a.only === 'string') a.only = a.only.split(',').map(Number);
  return a;
}
function loadEnv(file) {
  let text = '';
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) { return; }
  text.split(/\r?\n/).forEach(function (line) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) return;
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
}
function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
