// Evening reminder sent to the student's phone (Web Push), with no paid service and no dependency:
// the message is encrypted for the phone (RFC 8291, aes128gcm) and signed with our VAPID key (RFC 8292),
// using only Web Crypto, so the same code runs in Node (server.js) and on Cloudflare Workers (cron).
// Keys: VAPID_PUBLIC_KEY (public, in wrangler.toml / .env) and VAPID_PRIVATE_KEY (secret), made by tools/make-vapid.mjs.
import { moroccoOffset } from '../../public/js/data/live.js';

const te = new TextEncoder();
const DAY = 86400000;
export const HOURS = [17, 18, 19, 20, 21, 22]; // Morocco time
const PER_RUN = 40;                             // Cloudflare free plan: 50 outside requests per run

export function pushOn(env) { return !!(env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY); }

// only the browsers' own push services: the server never posts to an address a student could choose
const HOSTS = /^(fcm\.googleapis\.com|android\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com|web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com)$/;
export function goodEndpoint(e) {
  if (typeof e !== 'string' || e.length > 700) return false;
  let u; try { u = new URL(e); } catch (x) { return false; }
  return u.protocol === 'https:' && !u.port && HOSTS.test(u.hostname);
}

export function b64u(bytes) {
  const b = new Uint8Array(bytes); let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function unb64u(str) {
  let s = String(str).replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function concat() {
  let n = 0; for (const a of arguments) n += a.length;
  const out = new Uint8Array(n); let o = 0;
  for (const a of arguments) { out.set(a, o); o += a.length; }
  return out;
}
async function hkdf(salt, ikm, info, bits) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: salt, info: info }, k, bits));
}

// the body the phone's push service delivers: salt | record size | key id (our one-time public key) | ciphertext
export async function encrypt(p256dh, auth, text) {
  const ua = unb64u(p256dh), secret = unb64u(auth);
  if (ua.length !== 65 || secret.length !== 16) throw new Error('bad_keys');
  const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const as = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, pair.privateKey, 256));
  const ikm = await hkdf(secret, shared, concat(te.encode('WebPush: info\u0000'), ua, as), 256);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\u0000'), 128);
  const nonce = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\u0000'), 96);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(te.encode(text), new Uint8Array([2]))));
  const head = new Uint8Array(21);
  head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = 65;
  return concat(head, as, ct);
}

let signKey = null, signFor = '';
async function vapid(endpoint, env, now) {
  if (signFor !== env.VAPID_PRIVATE_KEY) {
    const pub = unb64u(env.VAPID_PUBLIC_KEY);
    signKey = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', d: env.VAPID_PRIVATE_KEY, x: b64u(pub.slice(1, 33)), y: b64u(pub.slice(33, 65)), ext: true },
      { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    signFor = env.VAPID_PRIVATE_KEY;
  }
  const head = b64u(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = b64u(te.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 12 * 3600,
    sub: env.VAPID_SUBJECT || env.SITE_URL || 'https://miftah.miftah-1bac.workers.dev' })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, signKey, te.encode(head + '.' + claims));
  return 'vapid t=' + head + '.' + claims + '.' + b64u(sig) + ', k=' + env.VAPID_PUBLIC_KEY;
}

// returns the push service's status: 201 sent, 404 / 410 the phone has left (delete the subscription)
export async function sendPush(env, sub, msg, now) {
  const body = await encrypt(sub.p256dh, sub.auth, JSON.stringify(msg));
  const res = await (env.FETCH || fetch)(sub.endpoint, {
    method: 'POST',
    headers: { Authorization: await vapid(sub.endpoint, env, now || Date.now()), 'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream', TTL: '43200', Urgency: 'normal' },
    body: body
  });
  return res.status;
}

// ---------------------------------------------------------------- Morocco day and hour (same table as the site)
export function moroccoClock(now) {
  const m = new Date(now + moroccoOffset(new Date(now)) * 60000);
  return { day: m.toISOString().slice(0, 10), hour: m.getUTCHours() };
}
function dayBefore(day) { return new Date(Date.parse(day + 'T12:00:00Z') - DAY).toISOString().slice(0, 10); }

const TIPS = [
  ['Une figure de style par soir', 'Ouvre la banque de questions : la question sur les figures tombe presque chaque année.', '#/examen/banque/figures'],
  ['10 minutes pour un chapitre', 'Lis le résumé d’un chapitre et fais son quiz : c’est tout pour ce soir.', '#/'],
  ['Prépare ta production écrite', 'Un plan en 3 parties, sans rédiger : 10 minutes suffisent.', '#/ecrit'],
  ['Les personnages, tu les connais ?', 'Le jeu « Mémorise » te les fait retenir en 5 minutes.', '#/oeuvres'],
  ['Un examen blanc ce week-end ?', 'Choisis un sujet et fais au moins les questions de compréhension.', '#/examen']
];

// the message of the day for one subscription, or null when the student has already worked today
export function reminderFor(s, day) {
  if (s.last_day === day) return null;
  const yesterday = dayBefore(day);
  const n = Math.floor(Date.parse(day) / DAY);
  if (s.streak >= 2 && s.last_day === yesterday) {
    return { title: 'Ta série de ' + s.streak + ' jours', body: 'Elle s’arrête ce soir si tu ne révises pas. 5 minutes de mots suffisent.', url: '#/mots/jour/jeu' };
  }
  if (s.due >= 5) return { title: s.due + ' mots à revoir', body: 'Revois-les maintenant : 5 minutes, et ils restent dans ta tête.', url: '#/mots/jour/jeu' };
  const left = s.exam_date ? Math.round((Date.parse(s.exam_date) - Date.parse(day)) / DAY) : 0;
  if (left > 0 && (left <= 30 || n % 2 === 0)) {
    return { title: 'J-' + left + ' avant l’examen régional', body: left <= 7 ? 'Relis ta fiche veille d’examen ce soir.' : 'Un chapitre ou une question corrigée ce soir ?', url: '#/' };
  }
  const t = TIPS[n % TIPS.length];
  return { title: t[0], body: t[1], url: t[2] };
}

// called every 10 minutes (Cloudflare cron, or a timer in server.js): sends today's reminders of this hour
export async function sendReminders(env, now) {
  if (!pushOn(env) || !env.DB) return { sent: 0 };
  now = now || Date.now();
  const db = env.DB, c = moroccoClock(now);
  // progress.updated: the account's work was synced from any phone or computer (worked on the laptop = no reminder on the phone)
  const rows = (await db.prepare('SELECT s.id, s.endpoint, s.p256dh, s.auth, s.last_day, s.streak, s.due, s.exam_date, p.updated AS synced FROM push_subs s ' +
    'LEFT JOIN progress p ON p.user_id = s.user_id WHERE s.hour = ? AND (s.sent_day IS NULL OR s.sent_day <> ?) AND s.updated > ? ORDER BY s.id LIMIT ' + PER_RUN)
    .bind(c.hour, c.day, now - 30 * DAY).all()).results;
  const done = [], gone = [];
  let sent = 0;
  for (const s of rows) {
    if (s.synced && moroccoClock(s.synced).day === c.day) s.last_day = c.day;
    const msg = reminderFor(s, c.day);
    done.push(s.id);
    if (!msg) continue;
    msg.tag = 'miftah-soir';
    try {
      const st = await sendPush(env, s, msg, now);
      if (st === 404 || st === 410) gone.push(s.id); else if (st < 300) sent++;
    } catch (e) { console.error('[push]', e && e.message || e); }
  }
  const list = [];
  if (done.length) list.push(db.prepare('UPDATE push_subs SET sent_day = ? WHERE id IN (' + done.map(function () { return '?'; }).join(',') + ')').bind(c.day, ...done));
  if (gone.length) list.push(db.prepare('DELETE FROM push_subs WHERE id IN (' + gone.map(function () { return '?'; }).join(',') + ')').bind(...gone));
  // phones not opened for 60 days: forget them
  if (c.hour === 3) list.push(db.prepare('DELETE FROM push_subs WHERE updated < ?').bind(now - 60 * DAY));
  if (list.length) await db.batch(list);
  return { sent: sent, checked: rows.length, gone: gone.length };
}
