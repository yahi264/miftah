// Helpers shared by the API: responses, cookies, random tokens, hashing. Web standards only (fetch Request/Response,
// crypto.subtle), so this runs in Node 22 and in Cloudflare Workers without any package.

export const enc = new TextEncoder();
const dec = new TextDecoder();

export class HttpError extends Error {
  constructor(status, code, extra) { super(code); this.status = status; this.code = code; this.extra = extra || null; }
}
export function fail(status, code, extra) { throw new HttpError(status, code, extra); }

export function json(status, obj, headers) {
  return new Response(JSON.stringify(obj), {
    status: status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, headers || {})
  });
}

// ---- base64url without Buffer (Workers have no Buffer)
export function b64url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function unb64url(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
export function unb64urlText(str) { return dec.decode(unb64url(str)); }

export function randomToken(n) {
  const b = new Uint8Array(n || 32);
  crypto.getRandomValues(b);
  return b64url(b);
}
export function randomCode(len) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I: easy to read aloud in class
  const b = new Uint8Array(len);
  crypto.getRandomValues(b);
  let s = '';
  for (let i = 0; i < len; i++) s += abc.charAt(b[i] % abc.length);
  return s;
}

export async function sha256(text) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(text)));
  let h = '';
  for (let i = 0; i < d.length; i++) h += (d[i] < 16 ? '0' : '') + d[i].toString(16);
  return h;
}

// ---- passwords: PBKDF2-SHA256 with a salt per account (100 000 rounds is the most Cloudflare Workers allow)
const ROUNDS = 100000;
async function pbkdf2(password, salt, rounds) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: rounds }, key, 256);
  return new Uint8Array(bits);
}
export async function hashPassword(password) {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  return 'pbkdf2$' + ROUNDS + '$' + b64url(salt) + '$' + b64url(await pbkdf2(password, salt, ROUNDS));
}
export async function verifyPassword(password, stored) {
  const p = String(stored || '').split('$');
  if (p.length !== 4 || p[0] !== 'pbkdf2') { await pbkdf2(password, new Uint8Array(16), ROUNDS); return false; } // same time either way
  const got = await pbkdf2(password, unb64url(p[2]), parseInt(p[1], 10));
  const want = unb64url(p[3]);
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got[i] ^ want[i];
  return diff === 0;
}

export function parseCookies(header) {
  const out = {};
  String(header || '').split(';').forEach(function (part) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  });
  return out;
}

// ---- checking what the browser sends
export function str(v, max) {
  if (typeof v !== 'string') return '';
  // no control characters, trimmed, cut to max
  return v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
}
export function cleanEmail(v) {
  const e = str(v, 200).toLowerCase();
  return /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e) ? e : '';
}
export function cleanName(v) { return str(v, 40).replace(/[<>]/g, ''); }
export function isId(v) { return /^\d{1,12}$/.test(String(v)); }
