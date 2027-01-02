// Miftah accounts API: e-mail and Google sign-in, progress sync, classes and homework, live lessons,
// questions to the teacher, and the admin tools. `handle(request, env, info)` answers every /api/... route except /api/ai
// and returns null for anything else. Same code on the computer (server.js) and on Cloudflare (worker/index.mjs).
//
// env: DB (D1-like database), GOOGLE_CLIENT_ID (optional), ADMIN_EMAILS (comma list, these accounts are admins).

import { HttpError, fail, json, randomToken, randomCode, sha256, hashPassword, verifyPassword, parseCookies, str, cleanEmail, cleanName, isId, unb64url, unb64urlText, enc } from './util.mjs';
import { summarize, assignmentDone } from './summary.mjs';
import { mailOn, sendMail } from './mail.mjs';
import { pushOn, goodEndpoint, sendPush, HOURS } from './push.mjs';

const COOKIE = 'miftah_s';
const SESSION_DAYS = 30;
// a session ends after IDLE_MIN minutes without any request (the page sends one at most every few minutes while the
// student is active), and in any case SESSION_DAYS after sign-in. Enforced here, not only by the page (OWASP).
const IDLE_MS = 40 * 60000, IDLE_RENEW = 5 * 60000;
const MAX_BODY = 768 * 1024;      // a synced progress (notes, essays… without the photo)
const MAX_SYNC = 700 * 1024;
const DAY = 86400000;
const ROLES = ['eleve', 'prof', 'admin'];
const KINDS = ['chapitre', 'lecon', 'examen', 'ecrit', 'autre'];

// ---------------------------------------------------------------- entry
export async function handle(req, env, info) {
  const url = new URL(req.url);
  if (!url.pathname.startsWith('/api/') || url.pathname.startsWith('/api/ai')) return null;
  const ctx = { req: req, env: env, url: url, now: Date.now(), cookies: [], user: null,
    ip: req.headers.get('cf-connecting-ip') || (info && info.ip) || 'unknown' };
  try {
    if (!env.DB) fail(503, 'accounts_off');
    const route = match(req.method, url.pathname);
    if (!route) fail(404, 'not_found');
    if (req.method !== 'GET') checkOrigin(req, url);
    ctx.user = await currentUser(ctx);
    if (route.role) need(ctx, route.role);
    ctx.body = req.method === 'GET' || req.method === 'HEAD' ? {} : await readBody(req);
    const out = await route.fn(ctx, route.params);
    return withCookies(json(200, Object.assign({ ok: true }, out || {})), ctx);
  } catch (e) {
    if (e instanceof HttpError) return withCookies(json(e.status, Object.assign({ ok: false, error: e.code }, e.extra || {})), ctx);
    console.error('[api]', e && e.stack || e);
    return json(500, { ok: false, error: 'server_error' });
  }
}

function withCookies(res, ctx) {
  ctx.cookies.forEach(function (c) { res.headers.append('Set-Cookie', c); });
  return res;
}

// a page from another site cannot call the API: the custom header forces a CORS check the browser refuses
function checkOrigin(req, url) {
  if (req.headers.get('x-miftah') !== '1') fail(403, 'bad_origin');
  const o = req.headers.get('origin');
  if (o) { let h = ''; try { h = new URL(o).host; } catch (e) { h = ''; } if (h !== url.host) fail(403, 'bad_origin'); }
}

async function readBody(req) {
  const len = parseInt(req.headers.get('content-length') || '0', 10);
  if (len > MAX_BODY) fail(413, 'too_large');
  const text = await req.text();
  if (text.length > MAX_BODY) fail(413, 'too_large');
  if (!text) return {};
  try { const v = JSON.parse(text); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { fail(400, 'bad_json'); }
}

function need(ctx, role) {
  const u = ctx.user;
  if (!u) fail(401, 'login_required');
  if (role === 'prof' && u.role !== 'prof' && u.role !== 'admin') fail(403, 'forbidden');
  if (role === 'admin' && u.role !== 'admin') fail(403, 'forbidden');
}

// ---------------------------------------------------------------- routes
const ROUTES = [];
function on(method, path, role, fn) {
  const keys = [];
  // :code is a short letters-and-digits code (challenges); every other parameter is a number
  const re = new RegExp('^' + path.replace(/:(\w+)/g, function (m, k) { keys.push(k); return k === 'code' ? '([A-Za-z0-9]{4,12})' : '(\\d{1,12})'; }) + '$');
  ROUTES.push({ method: method, re: re, keys: keys, role: role, fn: fn });
}
function match(method, path) {
  for (const r of ROUTES) {
    if (r.method !== method) continue;
    const m = path.match(r.re);
    if (!m) continue;
    const params = {};
    r.keys.forEach(function (k, i) { params[k] = k === 'code' ? m[i + 1] : parseInt(m[i + 1], 10); });
    return { fn: r.fn, role: r.role, params: params };
  }
  return null;
}

// ---------------------------------------------------------------- sessions
async function currentUser(ctx) {
  const token = parseCookies(ctx.req.headers.get('cookie'))[COOKIE];
  if (!token || token.length > 100) return null;
  const db = ctx.env.DB;
  const hash = await sha256(token);
  const row = await db.prepare('SELECT u.*, s.expires AS s_expires, s.created AS s_created FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?')
    .bind(hash).first();
  if (!row || row.s_expires < ctx.now || row.disabled) return null;
  // still active: push the idle deadline back (one write every few minutes at most, the free plan counts writes)
  if (row.s_expires - ctx.now < IDLE_MS - IDLE_RENEW || row.s_expires - ctx.now > IDLE_MS) {
    await db.prepare('UPDATE sessions SET expires = ? WHERE token_hash = ?').bind(Math.min(ctx.now + IDLE_MS, row.s_created + SESSION_DAYS * DAY), hash).run();
  }
  if (!row.last_seen || ctx.now - row.last_seen > 10 * 60000) await db.prepare('UPDATE users SET last_seen = ? WHERE id = ?').bind(ctx.now, row.id).run();
  return row;
}
function secure(ctx) { return ctx.url.protocol === 'https:' || ctx.req.headers.get('x-forwarded-proto') === 'https'; }
async function startSession(ctx, user, method) {
  const token = randomToken(32);
  const db = ctx.env.DB;
  await db.prepare('DELETE FROM sessions WHERE expires < ?').bind(ctx.now).run();
  await db.prepare('INSERT INTO logins (user_id, method, created) VALUES (?, ?, ?)').bind(user.id, method || '?', ctx.now).run();
  await db.prepare('INSERT INTO sessions (token_hash, user_id, created, expires) VALUES (?, ?, ?, ?)')
    .bind(await sha256(token), user.id, ctx.now, ctx.now + IDLE_MS).run();
  ctx.cookies.push(COOKIE + '=' + token + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + SESSION_DAYS * 86400 + (secure(ctx) ? '; Secure' : ''));
}
function endCookie(ctx) { ctx.cookies.push(COOKIE + '=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' + (secure(ctx) ? '; Secure' : '')); }

// at most `max` tries per window for this key (login, sign-up, questions…)
async function limit(ctx, key, max, windowMs) {
  const db = ctx.env.DB;
  const row = await db.prepare('SELECT n, reset FROM attempts WHERE k = ?').bind(key).first();
  if (!row || row.reset < ctx.now) {
    await db.prepare('INSERT INTO attempts (k, n, reset) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = 1, reset = excluded.reset').bind(key, ctx.now + windowMs).run();
    return;
  }
  if (row.n >= max) fail(429, 'too_many', { retry: Math.ceil((row.reset - ctx.now) / 60000) });
  await db.prepare('UPDATE attempts SET n = n + 1 WHERE k = ?').bind(key).run();
}

function adminEmails(env) {
  return String(env.ADMIN_EMAILS || '').toLowerCase().split(/[,;\s]+/).filter(Boolean);
}
// the e-mails listed in ADMIN_EMAILS are always admins (the first admin of a new site)
async function promote(ctx, user) {
  if (user.role !== 'admin' && adminEmails(ctx.env).indexOf(user.email) !== -1) {
    await ctx.env.DB.prepare('UPDATE users SET role = ? WHERE id = ?').bind('admin', user.id).run();
    user.role = 'admin';
  }
  return user;
}
// ---- settings of the site (site_settings): the teacher code
async function setting(db, k) { const r = await db.prepare('SELECT v FROM site_settings WHERE k = ?').bind(k).first(); return r ? r.v : null; }
async function putSetting(db, k, v, now) {
  await db.prepare('INSERT INTO site_settings (k, v, updated) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, updated = excluded.updated').bind(k, String(v), now).run();
}
function cleanCode(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20); }
// the code a teacher types to open a teacher account: set by the admin, can be turned off; 8 tries an hour per address
async function checkProfCode(ctx, code) {
  await limit(ctx, 'pcode:' + ctx.ip, 8, 60 * 60000);
  const db = ctx.env.DB, c = cleanCode(code);
  const real = await setting(db, 'prof_code'), on = await setting(db, 'prof_code_on');
  if (!c || !real || on !== '1' || (await sha256(c)) !== (await sha256(real))) fail(403, 'bad_prof_code');
}
function publicUser(u) {
  return { id: u.id, email: u.email, name: u.name, role: u.role, google: !!u.google_sub, password: !!u.pass_hash,
    verified: !!u.verified, profRequest: !!u.prof_request, created: u.created };
}
async function audit(ctx, action, target) {
  await ctx.env.DB.prepare('INSERT INTO audit (actor_id, action, target, created) VALUES (?, ?, ?, ?)').bind(ctx.user.id, action, String(target || ''), ctx.now).run();
}

// ---------------------------------------------------------------- config and auth
on('GET', '/api/config', null, async function (ctx) {
  return { accounts: true, google: ctx.env.GOOGLE_CLIENT_ID || null, mail: mailOn(ctx.env), push: pushOn(ctx.env) ? ctx.env.VAPID_PUBLIC_KEY : null,
    user: ctx.user ? publicUser(ctx.user) : null };
});

function checkPassword(p) {
  if (typeof p !== 'string' || p.length < 8) fail(400, 'password_short');
  if (p.length > 200) fail(400, 'password_long');
  if (!/[a-zA-Z]/.test(p) || !/\d/.test(p)) fail(400, 'password_weak');
  return p;
}

on('POST', '/api/auth/register', null, async function (ctx) {
  const b = ctx.body;
  const first = cleanName(b.firstName || b.name).slice(0, 30), last = cleanName(b.lastName).slice(0, 30);
  const email = cleanEmail(b.email), name = (first + ' ' + last).trim().slice(0, 40);
  if (!email) fail(400, 'bad_email');
  if (first.length < 2) fail(400, 'bad_name');
  const password = checkPassword(b.password);
  await limit(ctx, 'reg:' + ctx.ip, 8, 60 * 60000);
  const db = ctx.env.DB;
  if (await db.prepare('SELECT id FROM users WHERE email = ?').bind(email).first()) fail(409, 'email_taken');
  const asProf = !!b.profCode;
  if (asProf) await checkProfCode(ctx, b.profCode);
  const r = await db.prepare('INSERT INTO users (email, name, pass_hash, role, prof_request, created, last_seen) VALUES (?, ?, ?, ?, 0, ?, ?)')
    .bind(email, name, await hashPassword(password), asProf ? 'prof' : 'eleve', ctx.now, ctx.now).run();
  if (asProf) await db.prepare('INSERT INTO audit (actor_id, action, target, created) VALUES (?, ?, ?, ?)').bind(r.meta.last_row_id, 'prof-code', email, ctx.now).run();
  await db.prepare('INSERT INTO student_info (user_id, first_name, last_name, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO NOTHING').bind(r.meta.last_row_id, first, last, ctx.now).run();
  const user = await promote(ctx, await db.prepare('SELECT * FROM users WHERE id = ?').bind(r.meta.last_row_id).first());
  await startSession(ctx, user, 'inscription');
  if (mailOn(ctx.env)) { try { await sendCode(ctx, user); } catch (e) { console.error('[mail]', e && e.message); } }
  return { user: publicUser(user) };
});

on('POST', '/api/auth/login', null, async function (ctx) {
  const email = cleanEmail(ctx.body.email), password = typeof ctx.body.password === 'string' ? ctx.body.password.slice(0, 200) : '';
  await limit(ctx, 'ip:' + ctx.ip, 30, 15 * 60000);
  if (email) await limit(ctx, 'mail:' + email, 10, 15 * 60000);
  const user = email ? await ctx.env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first() : null;
  const ok = await verifyPassword(password, user && user.pass_hash);
  if (!user || !ok) fail(401, user && !user.pass_hash ? 'use_google' : 'bad_login');
  if (user.disabled) fail(403, 'disabled');
  await promote(ctx, user);
  await startSession(ctx, user, 'mot de passe');
  return { user: publicUser(user) };
});

// Google sign-in: the browser gets a signed token from Google, we check its signature with Google's public keys
let googleKeys = null, googleKeysAt = 0;
async function googleKey(kid, force) {
  if (force || !googleKeys || Date.now() - googleKeysAt > 3600000) {
    const r = await fetch('https://www.googleapis.com/oauth2/v3/certs');
    if (!r.ok) fail(502, 'google_down');
    googleKeys = (await r.json()).keys || [];
    googleKeysAt = Date.now();
  }
  return googleKeys.filter(function (k) { return k.kid === kid; })[0] || null;
}
async function verifyGoogle(token, clientId) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3 || token.length > 4000) fail(400, 'bad_google');
  let head, claims;
  try { head = JSON.parse(unb64urlText(parts[0])); claims = JSON.parse(unb64urlText(parts[1])); } catch (e) { fail(400, 'bad_google'); }
  if (head.alg !== 'RS256') fail(400, 'bad_google');
  const jwk = (await googleKey(head.kid)) || (await googleKey(head.kid, true));
  if (!jwk) fail(400, 'bad_google');
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const good = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64url(parts[2]), enc.encode(parts[0] + '.' + parts[1]));
  const now = Date.now() / 1000;
  if (!good || claims.aud !== clientId || ['accounts.google.com', 'https://accounts.google.com'].indexOf(claims.iss) === -1 ||
      !(claims.exp > now - 60) || !(claims.email_verified === true || claims.email_verified === 'true') || !claims.sub || !claims.email) fail(401, 'bad_google');
  return claims;
}

on('POST', '/api/auth/google', null, async function (ctx) {
  const clientId = ctx.env.GOOGLE_CLIENT_ID;
  if (!clientId) fail(503, 'google_off');
  await limit(ctx, 'g:' + ctx.ip, 30, 15 * 60000);
  const c = await verifyGoogle(ctx.body.credential, clientId);
  const db = ctx.env.DB;
  const email = cleanEmail(c.email);
  if (!email) fail(400, 'bad_email');
  let user = await db.prepare('SELECT * FROM users WHERE google_sub = ?').bind(String(c.sub)).first();
  if (!user) {
    user = await db.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
    if (user) {
      // an e-mail account nobody has proven: Google proves this address, so its owner takes it over
      // (and a password set by someone else is removed)
      if (!user.verified) {
        await db.prepare('UPDATE users SET pass_hash = NULL WHERE id = ?').bind(user.id).run();
        await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id).run();
      }
      await db.prepare('UPDATE users SET google_sub = ?, verified = 1 WHERE id = ?').bind(String(c.sub), user.id).run();
    } else {
      const name = cleanName(c.given_name || c.name || email.split('@')[0]) || 'Élève';
      const r = await db.prepare('INSERT INTO users (email, name, google_sub, verified, created, last_seen) VALUES (?, ?, ?, 1, ?, ?)')
        .bind(email, name, String(c.sub), ctx.now, ctx.now).run();
      user = { id: r.meta.last_row_id };
    }
    user = await db.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first();
  }
  if (user.disabled) fail(403, 'disabled');
  await promote(ctx, user);
  await startSession(ctx, user, 'google');
  return { user: publicUser(user) };
});

on('POST', '/api/auth/logout', null, async function (ctx) {
  const token = parseCookies(ctx.req.headers.get('cookie'))[COOKIE];
  if (token) await ctx.env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
  endCookie(ctx);
  return {};
});

on('POST', '/api/auth/password', 'eleve', async function (ctx) {
  const u = ctx.user;
  if (u.pass_hash && !(await verifyPassword(String(ctx.body.old || '').slice(0, 200), u.pass_hash))) fail(401, 'bad_password');
  const p = checkPassword(ctx.body.password);
  await ctx.env.DB.prepare('UPDATE users SET pass_hash = ? WHERE id = ?').bind(await hashPassword(p), u.id).run();
  // other phones must sign in again with the new password
  const token = parseCookies(ctx.req.headers.get('cookie'))[COOKIE];
  await ctx.env.DB.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?').bind(u.id, await sha256(token)).run();
  return {};
});

// a reset link made by the admin (no e-mail service yet)
on('POST', '/api/auth/reset', null, async function (ctx) {
  await limit(ctx, 'reset:' + ctx.ip, 10, 15 * 60000);
  const token = str(ctx.body.token, 100);
  const db = ctx.env.DB;
  const row = token ? await db.prepare('SELECT * FROM resets WHERE token_hash = ?').bind(await sha256(token)).first() : null;
  if (!row || row.expires < ctx.now) fail(400, 'bad_reset');
  const p = checkPassword(ctx.body.password);
  await db.prepare('UPDATE users SET pass_hash = ? WHERE id = ?').bind(await hashPassword(p), row.user_id).run();
  await db.prepare('DELETE FROM resets WHERE user_id = ?').bind(row.user_id).run();
  await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(row.user_id).run();
  const user = await db.prepare('SELECT * FROM users WHERE id = ?').bind(row.user_id).first();
  if (!user || user.disabled) fail(403, 'disabled');
  await startSession(ctx, user, 'lien');
  return { user: publicUser(user) };
});

// ---- e-mails: forgotten password and address check (off without RESEND_API_KEY / MAIL_FROM)
function siteUrl(ctx) { return String(ctx.env.SITE_URL || ctx.url.origin).replace(/\/+$/, '') + '/'; }

// always the same answer, so nobody can learn which e-mails have an account
on('POST', '/api/auth/forgot', null, async function (ctx) {
  if (!mailOn(ctx.env)) fail(503, 'mail_off');
  const email = cleanEmail(ctx.body.email);
  if (!email) fail(400, 'bad_email');
  await limit(ctx, 'forgot:' + ctx.ip, 6, 60 * 60000);
  await limit(ctx, 'forgotm:' + email, 3, 60 * 60000);
  const db = ctx.env.DB;
  const u = await db.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
  if (u && !u.disabled) {
    const token = randomToken(32);
    await db.prepare('DELETE FROM resets WHERE user_id = ?').bind(u.id).run();
    await db.prepare('INSERT INTO resets (token_hash, user_id, expires) VALUES (?, ?, ?)').bind(await sha256(token), u.id, ctx.now + 3600000).run();
    await sendMail(ctx.env, u.email, 'Choisis un nouveau mot de passe', [
      'Bonjour ' + u.name + ',',
      'Tu as demandé un nouveau mot de passe pour ton compte Miftah. Le lien ci-dessous marche pendant 1 heure, une seule fois.'
    ], { text: 'Choisir mon mot de passe', href: siteUrl(ctx) + '#/reinitialiser/' + token });
  }
  return {};
});

async function sendCode(ctx, user) {
  const digits = new Uint32Array(1);
  crypto.getRandomValues(digits);
  const code = String(100000 + digits[0] % 900000);
  await ctx.env.DB.prepare('INSERT INTO codes (user_id, code_hash, expires, tries) VALUES (?, ?, ?, 0) ON CONFLICT(user_id) DO UPDATE SET code_hash = excluded.code_hash, expires = excluded.expires, tries = 0')
    .bind(user.id, await sha256(user.id + ':' + code), ctx.now + 30 * 60000).run();
  return sendMail(ctx.env, user.email, 'Ton code Miftah : ' + code, [
    'Bonjour ' + user.name + ',',
    'Voici ton code pour confirmer ton adresse e-mail. Il marche pendant 30 minutes.'
  ], null, code);
}

on('POST', '/api/auth/verify/send', 'eleve', async function (ctx) {
  if (!mailOn(ctx.env)) fail(503, 'mail_off');
  if (ctx.user.verified) return { verified: true };
  await limit(ctx, 'code:' + ctx.user.id, 4, 60 * 60000);
  if (!(await sendCode(ctx, ctx.user))) fail(502, 'mail_failed');
  return {};
});

on('POST', '/api/auth/verify', 'eleve', async function (ctx) {
  if (ctx.user.verified) return { user: publicUser(ctx.user) };
  const code = String(ctx.body.code || '').replace(/\D/g, '').slice(0, 6);
  const db = ctx.env.DB;
  const row = await db.prepare('SELECT * FROM codes WHERE user_id = ?').bind(ctx.user.id).first();
  if (!row || row.expires < ctx.now || row.tries >= 5) fail(400, 'code_expired');
  if (code.length !== 6 || (await sha256(ctx.user.id + ':' + code)) !== row.code_hash) {
    await db.prepare('UPDATE codes SET tries = tries + 1 WHERE user_id = ?').bind(ctx.user.id).run();
    fail(400, 'wrong_code', { left: Math.max(0, 4 - row.tries) });
  }
  await db.prepare('UPDATE users SET verified = 1 WHERE id = ?').bind(ctx.user.id).run();
  await db.prepare('DELETE FROM codes WHERE user_id = ?').bind(ctx.user.id).run();
  ctx.user.verified = 1;
  return { user: publicUser(ctx.user) };
});

on('GET', '/api/me', 'eleve', async function (ctx) { return { user: publicUser(ctx.user) }; });

on('POST', '/api/me/name', 'eleve', async function (ctx) {
  const name = cleanName(ctx.body.name);
  if (name.length < 2) fail(400, 'bad_name');
  await ctx.env.DB.prepare('UPDATE users SET name = ? WHERE id = ?').bind(name, ctx.user.id).run();
  return {};
});

// an account that already exists (e-mail or Google) becomes a teacher account with the code
on('POST', '/api/me/prof-code', 'eleve', async function (ctx) {
  if (ctx.user.role !== 'eleve') return { user: publicUser(ctx.user) };
  await checkProfCode(ctx, ctx.body.code);
  await ctx.env.DB.prepare('UPDATE users SET role = ?, prof_request = 0 WHERE id = ?').bind('prof', ctx.user.id).run();
  await audit(ctx, 'prof-code', ctx.user.email);
  ctx.user.role = 'prof'; ctx.user.prof_request = 0;
  return { user: publicUser(ctx.user) };
});
on('POST', '/api/me/prof-request', 'eleve', async function (ctx) {
  if (ctx.user.role !== 'eleve') return {};
  await ctx.env.DB.prepare('UPDATE users SET prof_request = ? WHERE id = ?').bind(ctx.body.cancel ? 0 : 1, ctx.user.id).run();
  return {};
});

async function deleteUser(db, id) {
  const owned = (await db.prepare('SELECT id FROM classes WHERE teacher_id = ?').bind(id).all()).results;
  for (const c of owned) {
    await db.prepare('DELETE FROM members WHERE class_id = ?').bind(c.id).run();
    await db.prepare('DELETE FROM assignments WHERE class_id = ?').bind(c.id).run();
    await db.batch(liveCleanup(db, 'class_id = ?', c.id));
    await db.prepare('DELETE FROM lives WHERE class_id = ?').bind(c.id).run();
  }
  await db.batch(liveCleanup(db, 'teacher_id = ?', id));
  await db.batch([
    db.prepare('DELETE FROM live_comments WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM live_joins WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM student_info WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM duel_plays WHERE user_id = ? OR duel_id IN (SELECT id FROM duels WHERE owner_id = ?)').bind(id, id),
    db.prepare('DELETE FROM duels WHERE owner_id = ?').bind(id),
    db.prepare('DELETE FROM privacy WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM user_lessons WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM student_study WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM feedback WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM push_subs WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM classes WHERE teacher_id = ?').bind(id),
    db.prepare('DELETE FROM lives WHERE teacher_id = ?').bind(id),
    db.prepare('DELETE FROM members WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM questions WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM progress WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM resets WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM codes WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM logins WHERE user_id = ?').bind(id),
    db.prepare('DELETE FROM users WHERE id = ?').bind(id)
  ]);
}

on('DELETE', '/api/me', 'eleve', async function (ctx) {
  const u = ctx.user;
  if (u.pass_hash) { if (!(await verifyPassword(String(ctx.body.password || '').slice(0, 200), u.pass_hash))) fail(401, 'bad_password'); }
  else if (ctx.body.confirm !== 'SUPPRIMER') fail(400, 'confirm');
  if (u.role === 'admin') await lastAdminCheck(ctx, u.id);
  await deleteUser(ctx.env.DB, u.id);
  endCookie(ctx);
  return {};
});

// ---------------------------------------------------------------- progress sync
function cleanData(data) {
  if (!data || typeof data !== 'object' || data.app !== 'miftah' || typeof data.schema !== 'number') fail(400, 'bad_data');
  const copy = JSON.parse(JSON.stringify(data));
  // the photo never leaves the phone
  if (copy.profile && typeof copy.profile === 'object') { delete copy.profile.photo; if (copy.profile.pic === 'photo') copy.profile.pic = 'avatar'; }
  const text = JSON.stringify(copy);
  if (text.length > MAX_SYNC) fail(413, 'too_large');
  return text;
}

on('GET', '/api/sync', 'eleve', async function (ctx) {
  const row = await ctx.env.DB.prepare('SELECT data, updated FROM progress WHERE user_id = ?').bind(ctx.user.id).first();
  return { data: row ? JSON.parse(row.data) : null, updated: row ? row.updated : 0 };
});

on('PUT', '/api/sync', 'eleve', async function (ctx) {
  const text = cleanData(ctx.body.data);
  const base = typeof ctx.body.base === 'number' ? ctx.body.base : 0;
  const db = ctx.env.DB;
  const row = await db.prepare('SELECT updated FROM progress WHERE user_id = ?').bind(ctx.user.id).first();
  // another phone wrote since this one last read: it must merge first
  if (row && row.updated !== base) fail(409, 'conflict', { updated: row.updated });
  const updated = Math.max(ctx.now, row ? row.updated + 1 : 0);
  await db.prepare('INSERT INTO progress (user_id, data, updated) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated = excluded.updated')
    .bind(ctx.user.id, text, updated).run();
  return { updated: updated };
});

async function progressOf(db, uid) {
  const row = await db.prepare('SELECT data, updated FROM progress WHERE user_id = ?').bind(uid).first();
  return row ? { data: JSON.parse(row.data), updated: row.updated } : { data: null, updated: 0 };
}

// ---------------------------------------------------------------- the student's space: classes, homework, questions
function cleanLink(v) {
  const s = str(v, 300);
  if (!s) return '';
  let u;
  try { u = new URL(s); } catch (e) { fail(400, 'bad_link'); }
  if (u.protocol !== 'https:') fail(400, 'bad_link');
  return u.toString();
}

async function classesOf(db, uid) {
  return (await db.prepare('SELECT c.id, c.name, c.code, u.name AS teacher FROM members m JOIN classes c ON c.id = m.class_id JOIN users u ON u.id = c.teacher_id WHERE m.user_id = ? ORDER BY m.joined')
    .bind(uid).all()).results;
}

on('GET', '/api/my/space', 'eleve', async function (ctx) {
  const db = ctx.env.DB, uid = ctx.user.id;
  const classes = await classesOf(db, uid);
  const prog = await progressOf(db, uid);
  const ids = classes.map(function (c) { return c.id; });
  let work = [];
  if (ids.length) {
    work = (await db.prepare('SELECT * FROM assignments WHERE class_id IN (' + ids.map(function () { return '?'; }).join(',') + ') ORDER BY (due IS NULL), due, id DESC')
      .bind(...ids).all()).results.map(function (a) { return Object.assign(a, { done: assignmentDone(a, prog.data) }); });
  }
  const questions = (await db.prepare('SELECT id, text, answer, created, answered FROM questions WHERE user_id = ? ORDER BY id DESC LIMIT 20').bind(uid).all()).results;
  return { classes: classes, assignments: work, questions: questions };
});

on('POST', '/api/classes/join', 'eleve', async function (ctx) {
  await limit(ctx, 'join:' + ctx.user.id, 20, 60 * 60000);
  const code = str(ctx.body.code, 12).toUpperCase().replace(/[^A-Z0-9]/g, '');
  const db = ctx.env.DB;
  const c = code ? await db.prepare('SELECT id, name FROM classes WHERE code = ?').bind(code).first() : null;
  if (!c) fail(404, 'bad_code');
  await db.prepare('INSERT OR IGNORE INTO members (class_id, user_id, joined) VALUES (?, ?, ?)').bind(c.id, ctx.user.id, ctx.now).run();
  return { class: c };
});

on('DELETE', '/api/classes/:id/leave', 'eleve', async function (ctx, p) {
  await ctx.env.DB.prepare('DELETE FROM members WHERE class_id = ? AND user_id = ?').bind(p.id, ctx.user.id).run();
  return {};
});

on('POST', '/api/questions', 'eleve', async function (ctx) {
  const text = str(ctx.body.text, 1000);
  if (text.length < 5) fail(400, 'too_short');
  await limit(ctx, 'q:' + ctx.user.id, 20, DAY);
  let classId = isId(ctx.body.classId) ? parseInt(ctx.body.classId, 10) : null;
  if (classId && !(await ctx.env.DB.prepare('SELECT 1 AS x FROM members WHERE class_id = ? AND user_id = ?').bind(classId, ctx.user.id).first())) classId = null;
  await ctx.env.DB.prepare('INSERT INTO questions (user_id, class_id, text, created) VALUES (?, ?, ?, ?)').bind(ctx.user.id, classId, text, ctx.now).run();
  return {};
});

// live lessons: anyone sees the time and the title, only signed-in students get the room link
on('GET', '/api/lives', null, async function (ctx) {
  const db = ctx.env.DB;
  const ids = ctx.user ? (await classesOf(db, ctx.user.id)).map(function (c) { return c.id; }) : [];
  const rows = (await db.prepare('SELECT l.id, l.class_id, l.title, l.link, l.starts, l.minutes, u.name AS teacher FROM lives l JOIN users u ON u.id = l.teacher_id WHERE l.starts + l.minutes * 60000 > ? ORDER BY l.starts LIMIT 30')
    .bind(ctx.now).all()).results;
  const mine = rows.filter(function (l) { return !l.class_id || ids.indexOf(l.class_id) !== -1; }).slice(0, 8);
  return { lives: mine.map(function (l) { return { id: l.id, title: l.title, starts: l.starts, minutes: l.minutes, teacher: l.teacher, link: ctx.user ? l.link : '', forClass: !!l.class_id }; }) };
});

// ---------------------------------------------------------------- live room: comments during a session
// Comments open 30 min before the start and close 30 min after the end (or when the teacher closes them).
// The teacher and the admin see each comment with the student's full name, school and city;
// other students see only a first name and an initial (many users are minors).
const LIVE_OPEN_BEFORE = 30 * 60000, LIVE_OPEN_AFTER = 30 * 60000;
async function liveFor(ctx, id) {
  const db = ctx.env.DB;
  const l = await db.prepare('SELECT l.*, u.name AS teacher, c.name AS class FROM lives l JOIN users u ON u.id = l.teacher_id LEFT JOIN classes c ON c.id = l.class_id WHERE l.id = ?').bind(id).first();
  if (!l) fail(404, 'not_found');
  const staff = ctx.user.role === 'admin' || l.teacher_id === ctx.user.id;
  if (!staff && l.class_id && !(await db.prepare('SELECT 1 AS x FROM members WHERE class_id = ? AND user_id = ?').bind(l.class_id, ctx.user.id).first())) fail(404, 'not_found');
  const st = await db.prepare('SELECT chat, ended FROM live_state WHERE live_id = ?').bind(id).first();
  const end = st && st.ended ? st.ended : l.starts + l.minutes * 60000;
  const open = !(st && st.ended) && ctx.now >= l.starts - LIVE_OPEN_BEFORE && ctx.now <= end + LIVE_OPEN_AFTER;
  return { l: l, staff: staff, chat: st ? !!st.chat : true, ended: st ? st.ended || null : null, open: open };
}
// who is in the room: written at most once a minute per student (the free plan counts writes)
function markJoin(ctx, liveId) {
  return ctx.env.DB.prepare('INSERT INTO live_joins (live_id, user_id, first, last) VALUES (?, ?, ?, ?) ON CONFLICT(live_id, user_id) DO UPDATE SET last = excluded.last WHERE live_joins.last < ?')
    .bind(liveId, ctx.user.id, ctx.now, ctx.now, ctx.now - 60000).run();
}
function shortName(first, last, name) {
  const f = first || String(name || '').split(' ')[0] || 'Élève';
  const l = last || String(name || '').split(' ').slice(1).join(' ');
  return f + (l ? ' ' + l.charAt(0).toUpperCase() + '.' : '');
}

on('GET', '/api/lives/:id', 'eleve', async function (ctx, p) {
  const r = await liveFor(ctx, p.id), l = r.l;
  if (!r.staff && r.open) await markJoin(ctx, l.id);
  return { live: { id: l.id, title: l.title, starts: l.starts, minutes: l.minutes, teacher: l.teacher, link: l.link, className: l.class || '' },
    staff: r.staff, chat: r.chat, ended: r.ended, open: r.open };
});

on('GET', '/api/lives/:id/comments', 'eleve', async function (ctx, p) {
  const r = await liveFor(ctx, p.id), db = ctx.env.DB;
  if (!r.staff && r.open) await markJoin(ctx, p.id);
  const rows = (await db.prepare('SELECT m.id, m.user_id, m.text, m.created, m.pinned, m.hidden, m.answered, u.name, u.role, s.first_name, s.last_name, s.school, s.city, s.filiere FROM live_comments m JOIN users u ON u.id = m.user_id LEFT JOIN student_info s ON s.user_id = m.user_id WHERE m.live_id = ? ORDER BY m.id DESC LIMIT 300')
    .bind(p.id).all()).results.reverse();
  const list = rows.filter(function (m) { return r.staff || !m.hidden || m.user_id === ctx.user.id; }).map(function (m) {
    const teacherMsg = m.role !== 'eleve';
    const o = { id: m.id, text: m.text, created: m.created, pinned: !!m.pinned, answered: !!m.answered, hidden: !!m.hidden,
      mine: m.user_id === ctx.user.id, staffMsg: teacherMsg,
      who: teacherMsg ? m.name : shortName(m.first_name, m.last_name, m.name) };
    if (r.staff && !teacherMsg) { o.userId = m.user_id; o.fullName = [m.first_name, m.last_name].filter(Boolean).join(' ') || m.name; o.school = m.school || ''; o.city = m.city || ''; o.filiere = m.filiere || ''; }
    return o;
  });
  const out = { list: list, chat: r.chat, open: r.open, ended: r.ended };
  if (r.staff) {
    out.people = (await db.prepare('SELECT j.user_id, j.first, j.last, u.name, s.first_name, s.last_name, s.school, s.city FROM live_joins j JOIN users u ON u.id = j.user_id LEFT JOIN student_info s ON s.user_id = j.user_id WHERE j.live_id = ? ORDER BY j.first')
      .bind(p.id).all()).results.map(function (j) {
        return { id: j.user_id, name: [j.first_name, j.last_name].filter(Boolean).join(' ') || j.name, school: j.school || '', city: j.city || '', first: j.first, last: j.last, here: ctx.now - j.last < 3 * 60000 };
      });
  }
  return out;
});

on('POST', '/api/lives/:id/comments', 'eleve', async function (ctx, p) {
  const r = await liveFor(ctx, p.id);
  if (!r.staff && (!r.open || !r.chat)) fail(403, 'chat_closed');
  const text = str(ctx.body.text, 400);
  if (text.length < 1) fail(400, 'too_short');
  await limit(ctx, 'lc:' + ctx.user.id, 10, 60000);
  const n = (await ctx.env.DB.prepare('SELECT COUNT(*) AS n FROM live_comments WHERE live_id = ?').bind(p.id).first()).n;
  if (n >= 2000) fail(429, 'too_many');
  const res = await ctx.env.DB.prepare('INSERT INTO live_comments (live_id, user_id, text, created) VALUES (?, ?, ?, ?)').bind(p.id, ctx.user.id, text, ctx.now).run();
  return { id: res.meta.last_row_id };
});

on('PATCH', '/api/lives/:id/comments/:cid', 'eleve', async function (ctx, p) {
  const r = await liveFor(ctx, p.id), b = ctx.body, db = ctx.env.DB;
  const m = await db.prepare('SELECT id, user_id FROM live_comments WHERE id = ? AND live_id = ?').bind(p.cid, p.id).first();
  if (!m) fail(404, 'not_found');
  // a student can only remove their own comment
  if (!r.staff) {
    if (m.user_id !== ctx.user.id || !b.remove) fail(403, 'forbidden');
    await db.prepare('DELETE FROM live_comments WHERE id = ?').bind(m.id).run();
    return {};
  }
  if (b.remove) { await db.prepare('DELETE FROM live_comments WHERE id = ?').bind(m.id).run(); return {}; }
  if (b.pinned !== undefined) await db.prepare('UPDATE live_comments SET pinned = ? WHERE id = ?').bind(b.pinned ? 1 : 0, m.id).run();
  if (b.hidden !== undefined) await db.prepare('UPDATE live_comments SET hidden = ? WHERE id = ?').bind(b.hidden ? 1 : 0, m.id).run();
  if (b.answered !== undefined) await db.prepare('UPDATE live_comments SET answered = ? WHERE id = ?').bind(b.answered ? 1 : 0, m.id).run();
  return {};
});

// the teacher opens or closes the comments, or ends the session
on('POST', '/api/lives/:id/state', 'prof', async function (ctx, p) {
  const r = await liveFor(ctx, p.id);
  if (!r.staff) fail(404, 'not_found');
  const chat = ctx.body.chat === undefined ? (r.chat ? 1 : 0) : (ctx.body.chat ? 1 : 0);
  const ended = ctx.body.ended === undefined ? r.ended : (ctx.body.ended ? ctx.now : null);
  await ctx.env.DB.prepare('INSERT INTO live_state (live_id, chat, ended) VALUES (?, ?, ?) ON CONFLICT(live_id) DO UPDATE SET chat = excluded.chat, ended = excluded.ended').bind(p.id, chat, ended).run();
  return {};
});

// admin: every session, past and future, with its numbers
on('GET', '/api/admin/lives', 'admin', async function (ctx) {
  const rows = (await ctx.env.DB.prepare('SELECT l.id, l.title, l.starts, l.minutes, l.class_id, u.name AS teacher, c.name AS class, (SELECT COUNT(*) FROM live_comments m WHERE m.live_id = l.id) AS comments, (SELECT COUNT(*) FROM live_joins j WHERE j.live_id = l.id) AS people FROM lives l JOIN users u ON u.id = l.teacher_id LEFT JOIN classes c ON c.id = l.class_id ORDER BY l.starts DESC LIMIT 60').all()).results;
  return { lives: rows };
});

function liveCleanup(db, where, v) {
  return [
    db.prepare('DELETE FROM live_comments WHERE live_id IN (SELECT id FROM lives WHERE ' + where + ')').bind(v),
    db.prepare('DELETE FROM live_joins WHERE live_id IN (SELECT id FROM lives WHERE ' + where + ')').bind(v),
    db.prepare('DELETE FROM live_state WHERE live_id IN (SELECT id FROM lives WHERE ' + where + ')').bind(v)
  ];
}

// the student's school details, given at sign-up
// ---------------------------------------------------------------- class challenges (défis)
// What other students see of a player: "Prénom N.", or "Élève anonyme" if they chose to hide their name,
// always with their class (the Miftah class they share, else their filière). Never the e-mail, the school or the city.
async function publicName(db, uid, classId) {
  const u = await db.prepare('SELECT u.name, i.first_name, i.last_name, i.filiere, p.hide_name FROM users u LEFT JOIN student_info i ON i.user_id = u.id LEFT JOIN privacy p ON p.user_id = u.id WHERE u.id = ?').bind(uid).first();
  if (!u) return { name: 'Élève', cls: '' };
  let cls = '';
  if (classId) { const c = await db.prepare('SELECT c.name FROM classes c JOIN members m ON m.class_id = c.id WHERE c.id = ? AND m.user_id = ?').bind(classId, uid).first(); if (c) cls = c.name; }
  return { name: u.hide_name ? 'Élève anonyme' : shortName(u.first_name, u.last_name, u.name), hidden: !!u.hide_name, cls: cls, filiere: u.filiere || '' };
}
function cleanItems(list) {
  if (!Array.isArray(list) || list.length < 3 || list.length > 6) fail(400, 'bad_items');
  return list.map(function (it) {
    const q = str(it && it.q, 300), o = Array.isArray(it && it.o) ? it.o.slice(0, 4).map(function (x) { return str(x, 150); }) : [];
    const r = parseInt(it && it.r, 10);
    if (q.length < 5 || o.length < 2 || o.some(function (x) { return !x; }) || !(r >= 0 && r < o.length)) fail(400, 'bad_items');
    return { q: q, o: o, r: r, why: str(it && it.why, 300) };
  });
}
async function duelBoard(db, d, me) {
  const rows = (await db.prepare('SELECT user_id, score, total, ms FROM duel_plays WHERE duel_id = ? ORDER BY score DESC, ms ASC LIMIT 30').bind(d.id).all()).results;
  const out = [];
  for (const r of rows) { const n = await publicName(db, r.user_id, d.class_id); out.push({ name: n.name, cls: n.cls, filiere: n.filiere, score: r.score, total: r.total, s: Math.round(r.ms / 1000), me: r.user_id === me }); }
  return out;
}
async function duelByCode(db, code) {
  code = str(code, 12).toUpperCase().replace(/[^A-Z0-9]/g, '');
  const d = code ? await db.prepare('SELECT * FROM duels WHERE code = ?').bind(code).first() : null;
  if (!d) fail(404, 'not_found');
  return d;
}

on('GET', '/api/me/privacy', 'eleve', async function (ctx) {
  const r = await ctx.env.DB.prepare('SELECT hide_name FROM privacy WHERE user_id = ?').bind(ctx.user.id).first();
  return { hideName: !!(r && r.hide_name), as: await publicName(ctx.env.DB, ctx.user.id, null) };
});
// ---------------------------------------------------------------- evening reminder (Web Push, push.mjs)
function pushMeta(b) {
  const day = function (v) { return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null; };
  const int = function (v, max) { v = parseInt(v, 10); return isFinite(v) && v > 0 ? Math.min(v, max) : 0; };
  const hour = parseInt(b.hour, 10);
  return { hour: HOURS.indexOf(hour) !== -1 ? hour : 20, examDate: day(b.examDate), lastDay: day(b.lastDay), streak: int(b.streak, 3650), due: int(b.due, 9999) };
}
function pushKeys(sub) {
  if (!sub || typeof sub !== 'object' || !goodEndpoint(sub.endpoint)) fail(400, 'bad_subscription');
  const k = sub.keys || {};
  if (typeof k.p256dh !== 'string' || !/^[\w-]{80,100}$/.test(k.p256dh) || typeof k.auth !== 'string' || !/^[\w-]{16,30}$/.test(k.auth)) fail(400, 'bad_subscription');
  return { endpoint: sub.endpoint, p256dh: k.p256dh, auth: k.auth };
}
// the phone sends its subscription when the reminder is turned on, then again when the day's work changes
on('POST', '/api/push/sub', 'eleve', async function (ctx) {
  if (!pushOn(ctx.env)) fail(503, 'push_off');
  const db = ctx.env.DB, s = pushKeys(ctx.body.sub);
  let m = pushMeta(ctx.body);
  await limit(ctx, 'push:' + ctx.user.id, 200, DAY);
  // the browser renewed its subscription: keep the hour chosen before
  if (ctx.body.old && typeof ctx.body.old === 'string' && ctx.body.old !== s.endpoint) {
    const o = await db.prepare('SELECT * FROM push_subs WHERE endpoint = ? AND user_id = ?').bind(ctx.body.old, ctx.user.id).first();
    if (o) {
      if (ctx.body.hour === undefined) m = { hour: o.hour, examDate: o.exam_date, lastDay: o.last_day, streak: o.streak, due: o.due };
      await db.prepare('DELETE FROM push_subs WHERE id = ?').bind(o.id).run();
    }
  }
  await db.prepare('INSERT INTO push_subs (user_id, endpoint, p256dh, auth, hour, exam_date, last_day, streak, due, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ' +
    'ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, hour = excluded.hour, exam_date = excluded.exam_date, ' +
    'last_day = excluded.last_day, streak = excluded.streak, due = excluded.due, updated = excluded.updated')
    .bind(ctx.user.id, s.endpoint, s.p256dh, s.auth, m.hour, m.examDate, m.lastDay, m.streak, m.due, ctx.now, ctx.now).run();
  // at most 5 phones per student
  const mine = (await db.prepare('SELECT id FROM push_subs WHERE user_id = ? ORDER BY updated DESC').bind(ctx.user.id).all()).results;
  if (mine.length > 5) await db.batch(mine.slice(5).map(function (r) { return db.prepare('DELETE FROM push_subs WHERE id = ?').bind(r.id); }));
  return { hour: m.hour };
});
on('POST', '/api/push/unsub', 'eleve', async function (ctx) {
  if (typeof ctx.body.endpoint === 'string') {
    await ctx.env.DB.prepare('DELETE FROM push_subs WHERE endpoint = ? AND user_id = ?').bind(ctx.body.endpoint, ctx.user.id).run();
  }
  return {};
});
// « M'envoyer un essai »: the same message as tonight, now, on this phone
on('POST', '/api/push/test', 'eleve', async function (ctx) {
  if (!pushOn(ctx.env)) fail(503, 'push_off');
  if (typeof ctx.body.endpoint !== 'string') fail(400, 'bad_subscription');
  await limit(ctx, 'pushtest:' + ctx.user.id, 5, DAY);
  const s = await ctx.env.DB.prepare('SELECT * FROM push_subs WHERE endpoint = ? AND user_id = ?').bind(ctx.body.endpoint, ctx.user.id).first();
  if (!s) fail(404, 'not_found');
  const st = await sendPush(ctx.env, s, { title: 'Miftah · essai réussi', body: 'Tu recevras ton rappel chaque soir à ' + s.hour + ' h, sauf les jours où tu as déjà révisé.', url: '#/reglages', tag: 'miftah-essai' }, ctx.now);
  if (st === 404 || st === 410) { await ctx.env.DB.prepare('DELETE FROM push_subs WHERE id = ?').bind(s.id).run(); fail(410, 'push_gone'); }
  if (st >= 300) fail(502, 'push_failed');
  return {};
});

on('POST', '/api/me/privacy', 'eleve', async function (ctx) {
  const h = ctx.body.hideName ? 1 : 0;
  await ctx.env.DB.prepare('INSERT INTO privacy (user_id, hide_name, updated) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET hide_name = excluded.hide_name, updated = excluded.updated').bind(ctx.user.id, h, ctx.now).run();
  return { hideName: !!h, as: await publicName(ctx.env.DB, ctx.user.id, null) };
});

on('POST', '/api/duels', 'eleve', async function (ctx) {
  await limit(ctx, 'duel:' + ctx.user.id, 15, 24 * 3600000);
  const db = ctx.env.DB, b = ctx.body;
  const book = str(b.book, 20), title = str(b.title, 120), ch = parseInt(b.ch, 10);
  if (['boite', 'dernier-jour', 'antigone'].indexOf(book) === -1 || !(ch >= 1 && ch <= 60) || title.length < 3) fail(400, 'bad_duel');
  const items = cleanItems(b.items);
  let classId = null;
  if (b.classId) {
    const m = await db.prepare('SELECT class_id FROM members WHERE class_id = ? AND user_id = ?').bind(parseInt(b.classId, 10) || 0, ctx.user.id).first();
    if (!m) fail(403, 'not_member');
    classId = m.class_id;
  }
  let code = '';
  for (let i = 0; i < 8 && !code; i++) { const c = randomCode(6); if (!(await db.prepare('SELECT 1 AS x FROM duels WHERE code = ?').bind(c).first())) code = c; }
  await db.prepare('INSERT INTO duels (code, owner_id, class_id, book, ch, title, items, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(code, ctx.user.id, classId, book, ch, title, JSON.stringify(items), ctx.now).run();
  return { code: code };
});

on('GET', '/api/duels/:code', 'eleve', async function (ctx, p) {
  const db = ctx.env.DB, d = await duelByCode(db, p.code);
  const mine = await db.prepare('SELECT score, total FROM duel_plays WHERE duel_id = ? AND user_id = ?').bind(d.id, ctx.user.id).first();
  const items = JSON.parse(d.items);
  return { duel: { code: d.code, title: d.title, book: d.book, ch: d.ch, by: await publicName(db, d.owner_id, d.class_id), mine: d.owner_id === ctx.user.id, created: d.created,
    // the right answers only once the student has played
    items: items.map(function (it) { return mine ? it : { q: it.q, o: it.o }; }), played: mine || null }, board: await duelBoard(db, d, ctx.user.id) };
});

on('POST', '/api/duels/:code/play', 'eleve', async function (ctx, p) {
  await limit(ctx, 'play:' + ctx.user.id, 120, 3600000);
  const db = ctx.env.DB, d = await duelByCode(db, p.code);
  const items = JSON.parse(d.items), ans = Array.isArray(ctx.body.answers) ? ctx.body.answers : [];
  const before = await db.prepare('SELECT score, total FROM duel_plays WHERE duel_id = ? AND user_id = ?').bind(d.id, ctx.user.id).first();
  let score = 0;
  items.forEach(function (it, i) { if (parseInt(ans[i], 10) === it.r) score++; });
  const ms = Math.max(1000, Math.min(3600000, parseInt(ctx.body.ms, 10) || 0));
  // the first try counts on the board
  if (!before) await db.prepare('INSERT INTO duel_plays (duel_id, user_id, score, total, ms, created) VALUES (?, ?, ?, ?, ?, ?)').bind(d.id, ctx.user.id, score, items.length, ms, ctx.now).run();
  return { score: score, total: items.length, first: !before, items: items, board: await duelBoard(db, d, ctx.user.id) };
});

on('GET', '/api/my/duels', 'eleve', async function (ctx) {
  const db = ctx.env.DB, uid = ctx.user.id;
  const cls = (await db.prepare('SELECT class_id FROM members WHERE user_id = ?').bind(uid).all()).results.map(function (r) { return r.class_id; });
  const pick = 'SELECT d.id, d.code, d.title, d.book, d.ch, d.class_id, d.owner_id, d.created, (SELECT COUNT(*) FROM duel_plays x WHERE x.duel_id = d.id) AS players, ' +
    '(SELECT score FROM duel_plays y WHERE y.duel_id = d.id AND y.user_id = ?) AS myscore FROM duels d ';
  const mine = (await db.prepare(pick + 'WHERE d.owner_id = ? ORDER BY d.id DESC LIMIT 20').bind(uid, uid).all()).results;
  const played = (await db.prepare(pick + 'WHERE d.owner_id != ? AND d.id IN (SELECT duel_id FROM duel_plays WHERE user_id = ?) ORDER BY d.id DESC LIMIT 20').bind(uid, uid, uid).all()).results;
  let klass = [];
  if (cls.length) {
    klass = (await db.prepare(pick + 'WHERE d.owner_id != ? AND d.class_id IN (' + cls.map(function () { return '?'; }).join(',') + ') AND d.created > ? ORDER BY d.id DESC LIMIT 20')
      .bind(uid, uid, ...cls, ctx.now - 30 * 86400000).all()).results;
  }
  const named = async function (list) { for (const d of list) { d.by = (await publicName(db, d.owner_id, d.class_id)).name; delete d.owner_id; delete d.id; } return list; };
  return { mine: await named(mine), played: await named(played), classe: await named(klass),
    classes: (await classesOf(db, uid)).map(function (c) { return { id: c.id, name: c.name }; }) };
});

on('POST', '/api/me/info', 'eleve', async function (ctx) {
  const b = ctx.body;
  const first = cleanName(b.firstName).slice(0, 30), last = cleanName(b.lastName).slice(0, 30);
  const region = str(b.region, 30).replace(/[^\w-]/g, ''), filiere = str(b.filiere, 30).replace(/[^\w-]/g, '');
  const city = cleanName(b.city), school = str(b.school, 60).replace(/[<>]/g, '');
  if (first.length < 2) fail(400, 'bad_name');
  await ctx.env.DB.prepare('INSERT INTO student_info (user_id, first_name, last_name, region, city, school, filiere, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET first_name = excluded.first_name, last_name = excluded.last_name, region = excluded.region, city = excluded.city, school = excluded.school, filiere = excluded.filiere, updated = excluded.updated')
    .bind(ctx.user.id, first, last, region, city, school, filiere, ctx.now).run();
  const name = (first + ' ' + last).trim();
  if (name !== ctx.user.name) await ctx.env.DB.prepare('UPDATE users SET name = ? WHERE id = ?').bind(name.slice(0, 40), ctx.user.id).run();
  return {};
});

on('GET', '/api/announcements', null, async function (ctx) {
  return { list: (await ctx.env.DB.prepare('SELECT id, text, created FROM announcements WHERE active = 1 ORDER BY id DESC LIMIT 3').all()).results };
});

// ---------------------------------------------------------------- teacher
async function ownClass(ctx, id) {
  const c = await ctx.env.DB.prepare('SELECT * FROM classes WHERE id = ?').bind(id).first();
  if (!c || (c.teacher_id !== ctx.user.id && ctx.user.role !== 'admin')) fail(404, 'not_found');
  return c;
}

on('GET', '/api/prof/classes', 'prof', async function (ctx) {
  const all = ctx.user.role === 'admin' && ctx.url.searchParams.get('all') === '1';
  const rows = (await ctx.env.DB.prepare('SELECT c.*, u.name AS teacher, (SELECT COUNT(*) FROM members m WHERE m.class_id = c.id) AS students FROM classes c JOIN users u ON u.id = c.teacher_id' +
    (all ? '' : ' WHERE c.teacher_id = ?') + ' ORDER BY c.id DESC').bind(...(all ? [] : [ctx.user.id])).all()).results;
  return { classes: rows };
});

on('POST', '/api/prof/classes', 'prof', async function (ctx) {
  const name = str(ctx.body.name, 60);
  if (name.length < 2) fail(400, 'bad_name');
  const db = ctx.env.DB;
  const n = await db.prepare('SELECT COUNT(*) AS n FROM classes WHERE teacher_id = ?').bind(ctx.user.id).first();
  if (n.n >= 40) fail(400, 'too_many');
  let code = '';
  for (let i = 0; i < 8 && !code; i++) { const c = randomCode(6); if (!(await db.prepare('SELECT 1 AS x FROM classes WHERE code = ?').bind(c).first())) code = c; }
  const r = await db.prepare('INSERT INTO classes (teacher_id, name, code, created) VALUES (?, ?, ?, ?)').bind(ctx.user.id, name, code, ctx.now).run();
  return { id: r.meta.last_row_id, code: code };
});

on('DELETE', '/api/prof/classes/:id', 'prof', async function (ctx, p) {
  await ownClass(ctx, p.id);
  const db = ctx.env.DB;
  await db.batch(liveCleanup(db, 'class_id = ?', p.id));
  await db.batch([
    db.prepare('DELETE FROM members WHERE class_id = ?').bind(p.id),
    db.prepare('DELETE FROM assignments WHERE class_id = ?').bind(p.id),
    db.prepare('DELETE FROM lives WHERE class_id = ?').bind(p.id),
    db.prepare('DELETE FROM classes WHERE id = ?').bind(p.id)
  ]);
  return {};
});

on('GET', '/api/prof/classes/:id', 'prof', async function (ctx, p) {
  const c = await ownClass(ctx, p.id);
  const db = ctx.env.DB;
  const work = (await db.prepare('SELECT * FROM assignments WHERE class_id = ? ORDER BY (due IS NULL), due, id DESC').bind(p.id).all()).results;
  const people = (await db.prepare('SELECT u.id, u.name, u.last_seen, m.joined, pr.data, pr.updated, s.school, s.city, s.filiere FROM members m JOIN users u ON u.id = m.user_id LEFT JOIN progress pr ON pr.user_id = u.id LEFT JOIN student_info s ON s.user_id = u.id WHERE m.class_id = ? ORDER BY u.name')
    .bind(p.id).all()).results;
  const students = people.map(function (s) {
    const data = s.data ? JSON.parse(s.data) : null;
    return { id: s.id, name: s.name, school: s.school || '', city: s.city || '', filiere: s.filiere || '', lastSeen: s.last_seen, synced: s.updated || 0, summary: summarize(data),
      done: work.map(function (a) { return assignmentDone(a, data); }) };
  });
  return { class: { id: c.id, name: c.name, code: c.code, created: c.created }, assignments: work, students: students };
});

on('DELETE', '/api/prof/classes/:id/members/:uid', 'prof', async function (ctx, p) {
  await ownClass(ctx, p.id);
  await ctx.env.DB.prepare('DELETE FROM members WHERE class_id = ? AND user_id = ?').bind(p.id, p.uid).run();
  return {};
});

on('POST', '/api/prof/classes/:id/assignments', 'prof', async function (ctx, p) {
  await ownClass(ctx, p.id);
  const b = ctx.body;
  const kind = KINDS.indexOf(b.kind) !== -1 ? b.kind : 'autre';
  const title = str(b.title, 120), note = str(b.note, 600), ref = str(b.ref, 60);
  const due = /^\d{4}-\d{2}-\d{2}$/.test(String(b.due || '')) ? b.due : null;
  if (title.length < 2) fail(400, 'bad_title');
  if (kind !== 'autre' && !/^[\w:-]{1,60}$/.test(ref)) fail(400, 'bad_ref');
  const r = await ctx.env.DB.prepare('INSERT INTO assignments (class_id, kind, ref, title, note, due, created) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(p.id, kind, kind === 'autre' ? '' : ref, title, note, due, ctx.now).run();
  return { id: r.meta.last_row_id };
});

on('DELETE', '/api/prof/assignments/:id', 'prof', async function (ctx, p) {
  const a = await ctx.env.DB.prepare('SELECT class_id FROM assignments WHERE id = ?').bind(p.id).first();
  if (!a) fail(404, 'not_found');
  await ownClass(ctx, a.class_id);
  await ctx.env.DB.prepare('DELETE FROM assignments WHERE id = ?').bind(p.id).run();
  return {};
});

// a teacher reads the questions of the students of their classes, and the general ones
on('GET', '/api/prof/questions', 'prof', async function (ctx) {
  const open = ctx.url.searchParams.get('open') !== '0';
  const admin = ctx.user.role === 'admin';
  const rows = (await ctx.env.DB.prepare('SELECT q.id, q.text, q.answer, q.created, q.answered, q.class_id, u.name AS student, c.name AS class FROM questions q JOIN users u ON u.id = q.user_id LEFT JOIN classes c ON c.id = q.class_id' +
    ' WHERE (q.class_id IS NULL OR c.teacher_id = ? OR ?)' + (open ? ' AND q.answer IS NULL' : '') + ' ORDER BY q.id DESC LIMIT 100')
    .bind(ctx.user.id, admin ? 1 : 0).all()).results;
  return { questions: rows };
});

on('POST', '/api/prof/questions/:id/answer', 'prof', async function (ctx, p) {
  const answer = str(ctx.body.answer, 2000);
  if (answer.length < 2) fail(400, 'too_short');
  const q = await ctx.env.DB.prepare('SELECT q.id, c.teacher_id FROM questions q LEFT JOIN classes c ON c.id = q.class_id WHERE q.id = ?').bind(p.id).first();
  if (!q || (q.teacher_id && q.teacher_id !== ctx.user.id && ctx.user.role !== 'admin')) fail(404, 'not_found');
  await ctx.env.DB.prepare('UPDATE questions SET answer = ?, answered_by = ?, answered = ? WHERE id = ?').bind(answer, ctx.user.id, ctx.now, p.id).run();
  return {};
});

on('GET', '/api/prof/lives', 'prof', async function (ctx) {
  const rows = (await ctx.env.DB.prepare('SELECT l.*, c.name AS class FROM lives l LEFT JOIN classes c ON c.id = l.class_id WHERE l.teacher_id = ? AND l.starts + l.minutes * 60000 > ? ORDER BY l.starts')
    .bind(ctx.user.id, ctx.now - DAY).all()).results;
  return { lives: rows };
});

on('POST', '/api/prof/lives', 'prof', async function (ctx) {
  const b = ctx.body;
  const title = str(b.title, 120);
  if (title.length < 2) fail(400, 'bad_title');
  const starts = typeof b.starts === 'number' && isFinite(b.starts) ? Math.round(b.starts) : 0;
  if (starts < ctx.now - DAY || starts > ctx.now + 365 * DAY) fail(400, 'bad_date');
  const minutes = Math.max(15, Math.min(240, parseInt(b.minutes, 10) || 90));
  let classId = isId(b.classId) ? parseInt(b.classId, 10) : null;
  if (classId) await ownClass(ctx, classId);
  const r = await ctx.env.DB.prepare('INSERT INTO lives (teacher_id, class_id, title, link, starts, minutes, created) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(ctx.user.id, classId, title, cleanLink(b.link), starts, minutes, ctx.now).run();
  return { id: r.meta.last_row_id };
});

on('DELETE', '/api/prof/lives/:id', 'prof', async function (ctx, p) {
  const l = await ctx.env.DB.prepare('SELECT teacher_id FROM lives WHERE id = ?').bind(p.id).first();
  if (!l || (l.teacher_id !== ctx.user.id && ctx.user.role !== 'admin')) fail(404, 'not_found');
  await ctx.env.DB.batch(liveCleanup(ctx.env.DB, 'id = ?', p.id));
  await ctx.env.DB.prepare('DELETE FROM lives WHERE id = ?').bind(p.id).run();
  return {};
});

// ---------------------------------------------------------------- admin
async function lastAdminCheck(ctx, id) {
  const n = await ctx.env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND disabled = 0 AND id != ?").bind(id).first();
  if (!n.n) fail(400, 'last_admin');
}

on('GET', '/api/admin/stats', 'admin', async function (ctx) {
  const db = ctx.env.DB, week = ctx.now - 7 * DAY;
  const one = async function (sql, ...args) { return (await db.prepare(sql).bind(...args).first()).n; };
  const roles = (await db.prepare('SELECT role, COUNT(*) AS n FROM users GROUP BY role').all()).results;
  const byRole = { eleve: 0, prof: 0, admin: 0 };
  roles.forEach(function (r) { byRole[r.role] = r.n; });
  return {
    users: await one('SELECT COUNT(*) AS n FROM users'),
    roles: byRole,
    newWeek: await one('SELECT COUNT(*) AS n FROM users WHERE created > ?', week),
    activeWeek: await one('SELECT COUNT(*) AS n FROM users WHERE last_seen > ?', week),
    activeDay: await one('SELECT COUNT(*) AS n FROM users WHERE last_seen > ?', ctx.now - DAY),
    activeMonth: await one('SELECT COUNT(*) AS n FROM users WHERE last_seen > ?', ctx.now - 30 * DAY),
    // « en ligne » = a session renewed in the last IDLE_MS (an action in the last 40 min); older sessions made before the idle
    // limit can still have a far expiry, hence the upper bound
    online: await one('SELECT COUNT(DISTINCT user_id) AS n FROM sessions WHERE expires > ? AND expires <= ?', ctx.now, ctx.now + IDLE_MS),
    onlineList: (await db.prepare('SELECT u.id, u.name, u.role, u.last_seen, s.school, s.city FROM users u LEFT JOIN student_info s ON s.user_id = u.id WHERE u.id IN (SELECT user_id FROM sessions WHERE expires > ? AND expires <= ?) ORDER BY u.last_seen DESC LIMIT 30').bind(ctx.now, ctx.now + IDLE_MS).all()).results,
    synced: await one('SELECT COUNT(*) AS n FROM progress'),
    classes: await one('SELECT COUNT(*) AS n FROM classes'),
    questionsOpen: await one('SELECT COUNT(*) AS n FROM questions WHERE answer IS NULL'),
    profRequests: (await db.prepare('SELECT id, name, email, created FROM users WHERE prof_request = 1 AND role = ? ORDER BY id').bind('eleve').all()).results,
    verified: await one('SELECT COUNT(*) AS n FROM users WHERE verified = 1'),
    loginsDay: await one('SELECT COUNT(*) AS n FROM logins WHERE created > ?', ctx.now - DAY),
    loginsWeek: await one('SELECT COUNT(DISTINCT user_id) AS n FROM logins WHERE created > ?', week),
    mail: mailOn(ctx.env),
    lessonsNew: await one('SELECT COUNT(*) AS n FROM user_lessons WHERE status = ?', 'new'),
    lessonsAll: await one('SELECT COUNT(*) AS n FROM user_lessons'),
    studyCtrl: await one('SELECT COUNT(*) AS n FROM student_study WHERE mode = ?', 'controle'),
    studyRegional: await one('SELECT COUNT(*) AS n FROM student_study WHERE mode = ?', 'regional'),
    studyRegion: await one('SELECT COUNT(*) AS n FROM student_study WHERE reg = ?', 'mine'),
    feedbackNew: await one('SELECT COUNT(*) AS n FROM feedback WHERE status = ?', 'new'),
    feedbackAll: await one('SELECT COUNT(*) AS n FROM feedback'),
    profCodeOn: (await setting(db, 'prof_code_on')) === '1' && !!(await setting(db, 'prof_code')),
    // the latest sign-ins on the site, newest first
    recent: (await db.prepare('SELECT l.method, l.created, u.id, u.name, u.email, u.role, u.verified FROM logins l JOIN users u ON u.id = l.user_id ORDER BY l.id DESC LIMIT 15').all()).results
  };
});

on('GET', '/api/admin/users', 'admin', async function (ctx) {
  const sp = ctx.url.searchParams;
  const q = str(sp.get('q') || '', 60).toLowerCase().replace(/[%_]/g, '');
  const role = ROLES.indexOf(sp.get('role')) !== -1 ? sp.get('role') : '';
  const page = Math.max(0, Math.min(1000, parseInt(sp.get('page'), 10) || 0));
  const where = [], args = [];
  if (q) { where.push('(LOWER(u.email) LIKE ? OR LOWER(u.name) LIKE ? OR LOWER(s.city) LIKE ? OR LOWER(s.school) LIKE ?)'); args.push('%' + q + '%', '%' + q + '%', '%' + q + '%', '%' + q + '%'); }
  if (role) { where.push('u.role = ?'); args.push(role); }
  if (sp.get('unverified') === '1') where.push('u.verified = 0');
  // activity: online (open session), seen in the last day / 7 days / 30 days, or not seen for 30 days
  const act = sp.get('active') || '';
  if (act === 'online') { where.push('u.id IN (SELECT user_id FROM sessions WHERE expires > ? AND expires <= ?)'); args.push(ctx.now, ctx.now + IDLE_MS); }
  else if (act === 'day' || act === 'week' || act === 'month') { where.push('u.last_seen > ?'); args.push(ctx.now - (act === 'day' ? 1 : act === 'week' ? 7 : 30) * DAY); }
  else if (act === 'inactive') { where.push('(u.last_seen IS NULL OR u.last_seen <= ?)'); args.push(ctx.now - 30 * DAY); }
  else if (act === 'new') { where.push('u.created > ?'); args.push(ctx.now - 7 * DAY); }
  const fil = str(sp.get('filiere') || '', 30), reg = str(sp.get('region') || '', 30);
  if (fil) { where.push('s.filiere = ?'); args.push(fil); }
  if (reg) { where.push('s.region = ?'); args.push(reg); }
  const w = ' FROM users u LEFT JOIN student_info s ON s.user_id = u.id' + (where.length ? ' WHERE ' + where.join(' AND ') : '');
  const total = (await ctx.env.DB.prepare('SELECT COUNT(*) AS n' + w).bind(...args).first()).n;
  const rows = (await ctx.env.DB.prepare('SELECT u.id, u.email, u.name, u.role, u.disabled, u.verified, u.prof_request, u.created, u.last_seen, u.google_sub IS NOT NULL AS google, s.city, s.school, s.filiere, s.region' + w + ' ORDER BY ' + (act && act !== 'inactive' && act !== 'new' ? 'u.last_seen DESC' : 'u.id DESC') + ' LIMIT 50 OFFSET ?')
    .bind(...args, page * 50).all()).results;
  return { total: total, page: page, users: rows };
});

on('GET', '/api/admin/users/:id', 'admin', async function (ctx, p) {
  const db = ctx.env.DB;
  const u = await db.prepare('SELECT id, email, name, role, disabled, verified, prof_request, created, last_seen, google_sub IS NOT NULL AS google, pass_hash IS NOT NULL AS password FROM users WHERE id = ?').bind(p.id).first();
  if (!u) fail(404, 'not_found');
  const prog = await progressOf(db, p.id);
  u.info = await db.prepare('SELECT first_name, last_name, region, city, school, filiere, updated FROM student_info WHERE user_id = ?').bind(p.id).first();
  const classes = await classesOf(db, p.id);
  const teaches = (await db.prepare('SELECT id, name, code FROM classes WHERE teacher_id = ?').bind(p.id).all()).results;
  const sessions = (await db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ? AND expires > ?').bind(p.id, ctx.now).first()).n;
  const logins = (await db.prepare('SELECT method, created FROM logins WHERE user_id = ? ORDER BY id DESC LIMIT 10').bind(p.id).all()).results;
  const loginCount = (await db.prepare('SELECT COUNT(*) AS n FROM logins WHERE user_id = ?').bind(p.id).first()).n;
  const study = await db.prepare('SELECT mode, scope, reg, updated FROM student_study WHERE user_id = ?').bind(p.id).first();
  if (study) { try { study.scope = JSON.parse(study.scope); } catch (e) { study.scope = {}; } }
  const lessons = (await db.prepare('SELECT id, book, title, status, updated FROM user_lessons WHERE user_id = ? ORDER BY updated DESC LIMIT 40').bind(p.id).all()).results;
  return { user: u, summary: summarize(prog.data), synced: prog.updated, classes: classes, teaches: teaches, sessions: sessions, logins: logins, loginCount: loginCount, study: study, lessons: lessons };
});

on('PATCH', '/api/admin/users/:id', 'admin', async function (ctx, p) {
  const db = ctx.env.DB, b = ctx.body;
  const u = await db.prepare('SELECT * FROM users WHERE id = ?').bind(p.id).first();
  if (!u) fail(404, 'not_found');
  if (b.role !== undefined) {
    if (ROLES.indexOf(b.role) === -1) fail(400, 'bad_role');
    if (u.role === 'admin' && b.role !== 'admin') await lastAdminCheck(ctx, u.id);
    await db.prepare('UPDATE users SET role = ?, prof_request = 0 WHERE id = ?').bind(b.role, u.id).run();
    await audit(ctx, 'role:' + b.role, u.email);
  }
  if (b.refuseProf) { await db.prepare('UPDATE users SET prof_request = 0 WHERE id = ?').bind(u.id).run(); await audit(ctx, 'prof-refused', u.email); }
  if (b.info && typeof b.info === 'object') {
    const i = b.info;
    await db.prepare('INSERT INTO student_info (user_id, first_name, last_name, region, city, school, filiere, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET first_name = excluded.first_name, last_name = excluded.last_name, region = excluded.region, city = excluded.city, school = excluded.school, filiere = excluded.filiere, updated = excluded.updated')
      .bind(u.id, cleanName(i.firstName).slice(0, 30), cleanName(i.lastName).slice(0, 30), str(i.region, 30).replace(/[^\w-]/g, ''), cleanName(i.city), str(i.school, 60).replace(/[<>]/g, ''), str(i.filiere, 30).replace(/[^\w-]/g, ''), ctx.now).run();
    const nm = (cleanName(i.firstName) + ' ' + cleanName(i.lastName)).trim().slice(0, 40);
    if (nm.length >= 2) await db.prepare('UPDATE users SET name = ? WHERE id = ?').bind(nm, u.id).run();
    await audit(ctx, 'info-edit', u.email);
  }
  if (b.verified !== undefined) {
    await db.prepare('UPDATE users SET verified = ? WHERE id = ?').bind(b.verified ? 1 : 0, u.id).run();
    await audit(ctx, b.verified ? 'verified' : 'unverified', u.email);
  }
  if (b.disabled !== undefined) {
    if (u.id === ctx.user.id) fail(400, 'self');
    if (b.disabled && u.role === 'admin') await lastAdminCheck(ctx, u.id);
    await db.prepare('UPDATE users SET disabled = ? WHERE id = ?').bind(b.disabled ? 1 : 0, u.id).run();
    if (b.disabled) await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(u.id).run();
    await audit(ctx, b.disabled ? 'disable' : 'enable', u.email);
  }
  return {};
});

on('POST', '/api/admin/users/:id/reset', 'admin', async function (ctx, p) {
  const db = ctx.env.DB;
  const u = await db.prepare('SELECT id, email FROM users WHERE id = ?').bind(p.id).first();
  if (!u) fail(404, 'not_found');
  const token = randomToken(24);
  await db.prepare('DELETE FROM resets WHERE user_id = ?').bind(u.id).run();
  await db.prepare('INSERT INTO resets (token_hash, user_id, expires) VALUES (?, ?, ?)').bind(await sha256(token), u.id, ctx.now + 24 * 3600000).run();
  await audit(ctx, 'reset-link', u.email);
  return { token: token, hours: 24 };
});

on('POST', '/api/admin/users/:id/logout', 'admin', async function (ctx, p) {
  await ctx.env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(p.id).run();
  await audit(ctx, 'logout-all', p.id);
  return {};
});

on('DELETE', '/api/admin/users/:id', 'admin', async function (ctx, p) {
  if (p.id === ctx.user.id) fail(400, 'self');
  const u = await ctx.env.DB.prepare('SELECT id, email, role FROM users WHERE id = ?').bind(p.id).first();
  if (!u) fail(404, 'not_found');
  if (u.role === 'admin') await lastAdminCheck(ctx, u.id);
  await deleteUser(ctx.env.DB, u.id);
  await audit(ctx, 'delete', u.email);
  return {};
});

on('GET', '/api/admin/announcements', 'admin', async function (ctx) {
  return { list: (await ctx.env.DB.prepare('SELECT a.*, u.name AS author FROM announcements a LEFT JOIN users u ON u.id = a.author_id ORDER BY a.id DESC LIMIT 30').all()).results };
});
on('POST', '/api/admin/announcements', 'admin', async function (ctx) {
  const text = str(ctx.body.text, 400);
  if (text.length < 3) fail(400, 'too_short');
  await ctx.env.DB.prepare('INSERT INTO announcements (author_id, text, created) VALUES (?, ?, ?)').bind(ctx.user.id, text, ctx.now).run();
  await audit(ctx, 'announce', text.slice(0, 60));
  return {};
});
on('PATCH', '/api/admin/announcements/:id', 'admin', async function (ctx, p) {
  await ctx.env.DB.prepare('UPDATE announcements SET active = ? WHERE id = ?').bind(ctx.body.active ? 1 : 0, p.id).run();
  return {};
});
on('DELETE', '/api/admin/announcements/:id', 'admin', async function (ctx, p) {
  await ctx.env.DB.prepare('DELETE FROM announcements WHERE id = ?').bind(p.id).run();
  await audit(ctx, 'announce-delete', p.id);
  return {};
});

on('GET', '/api/admin/audit', 'admin', async function (ctx) {
  return { list: (await ctx.env.DB.prepare('SELECT a.*, u.name AS actor FROM audit a LEFT JOIN users u ON u.id = a.actor_id ORDER BY a.id DESC LIMIT 100').all()).results };
});

// ---------------------------------------------------------------- lessons added by students, what they prepare
// A student who prepares the class tests can add a lesson of their class that Miftah lacks: photos of the notebook, read by
// the AI (task scan), then a lesson written from that text (task lesson). The phone keeps it (store.mylessons) and sends it here,
// so the admin sees every lesson added, checks it, writes a note, and may share it with all students.
const LESSON_BOOKS = ['boite', 'dernier-jour', 'antigone', 'langue'];
const LESSON_STATUS = ['new', 'ok', 'shared', 'hidden'];
const MAX_LESSONS = 40;
function cleanLesson(v) {
  const r = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const s = function (x, max) { return str(x, max); };
  const list = function (x, n, max) { return Array.isArray(x) ? x.map(function (y) { return s(y, max); }).filter(Boolean).slice(0, n) : []; };
  return {
    titre: s(r.titre, 120), resume: s(r.resume, 900), resumeAr: s(r.resumeAr, 1200), astuce: s(r.astuce, 400), verifier: s(r.verifier, 400),
    essentiel: list(r.essentiel, 8, 300), exemples: list(r.exemples, 6, 300),
    parties: (Array.isArray(r.parties) ? r.parties : []).slice(0, 6).map(function (x) { x = x || {}; return { h: s(x.h, 120), p: s(x.p, 1400) }; }).filter(function (x) { return x.p; }),
    quiz: (Array.isArray(r.quiz) ? r.quiz : []).slice(0, 8).filter(function (x) { return x && Array.isArray(x.o) && x.o.length >= 2 && x.o.length <= 5 && Number.isInteger(x.a) && x.a >= 0 && x.a < x.o.length; })
      .map(function (x) { return { q: s(x.q, 300), o: x.o.map(function (o) { return s(o, 160); }), a: x.a, why: s(x.why, 300) }; }),
    exos: (Array.isArray(r.exos) ? r.exos : []).slice(0, 4).map(function (x) { x = x || {}; return { q: s(x.q, 600), r: s(x.r, 1200) }; }).filter(function (x) { return x.q; }),
    notes: s(r.notes, 14000) // a lesson saved without the AI: the student's own text
  };
}
on('POST', '/api/lessons', 'eleve', async function (ctx) {
  const b = ctx.body, db = ctx.env.DB;
  const cid = str(b.cid, 24);
  if (!/^[a-z0-9]{4,12}$/.test(cid)) fail(400, 'bad_cid');
  const book = LESSON_BOOKS.indexOf(b.book) !== -1 ? b.book : 'langue';
  const title = str(b.title, 120).replace(/[<>]/g, '');
  if (title.length < 3) fail(400, 'bad_title');
  const lesson = JSON.stringify(cleanLesson(b.lesson));
  if (lesson.length > 40000) fail(413, 'too_large');
  const source = str(b.source, 14000);
  const had = await db.prepare('SELECT id, status FROM user_lessons WHERE user_id = ? AND cid = ?').bind(ctx.user.id, cid).first();
  if (!had) {
    const n = (await db.prepare('SELECT COUNT(*) AS n FROM user_lessons WHERE user_id = ?').bind(ctx.user.id).first()).n;
    if (n >= MAX_LESSONS) fail(429, 'too_many');
    await db.prepare('INSERT INTO user_lessons (user_id, cid, book, title, lesson, source, ai, status, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(ctx.user.id, cid, book, title, lesson, source, b.ai ? 1 : 0, 'new', ctx.now, ctx.now).run();
  } else {
    // a lesson changed by the student is checked again (a hidden one stays hidden)
    await db.prepare('UPDATE user_lessons SET book = ?, title = ?, lesson = ?, source = ?, ai = ?, status = ?, updated = ? WHERE id = ?')
      .bind(book, title, lesson, source, b.ai ? 1 : 0, had.status === 'hidden' ? 'hidden' : 'new', ctx.now, had.id).run();
  }
  return {};
});
on('DELETE', '/api/lessons/:code', 'eleve', async function (ctx, p) {
  await ctx.env.DB.prepare('DELETE FROM user_lessons WHERE user_id = ? AND cid = ?').bind(ctx.user.id, p.code.toLowerCase()).run();
  return {};
});
// the state of the student's own lessons (checked, note of the admin) and the lessons shared with everyone
on('GET', '/api/lessons', 'eleve', async function (ctx) {
  const db = ctx.env.DB;
  const mine = (await db.prepare('SELECT cid, status, note FROM user_lessons WHERE user_id = ?').bind(ctx.user.id).all()).results;
  const rows = (await db.prepare('SELECT id, user_id, book, title, lesson, updated FROM user_lessons WHERE status = ? ORDER BY updated DESC LIMIT 60').bind('shared').all()).results;
  const shared = [];
  for (const r of rows) {
    let lesson = {};
    try { lesson = JSON.parse(r.lesson); } catch (e) { lesson = {}; }
    shared.push({ id: r.id, book: r.book, title: r.title, lesson: lesson, updated: r.updated, mine: r.user_id === ctx.user.id, by: (await publicName(db, r.user_id, null)).name });
  }
  return { mine: mine, shared: shared };
});
on('POST', '/api/me/study', 'eleve', async function (ctx) {
  const b = ctx.body, out = {};
  const sc = b.scope && typeof b.scope === 'object' ? b.scope : {};
  LESSON_BOOKS.slice(0, 3).forEach(function (k) {
    if (Array.isArray(sc[k])) out[k] = sc[k].map(function (n) { return parseInt(n, 10); }).filter(function (n) { return n >= 1 && n <= 60; }).slice(0, 60);
  });
  if (typeof b.rg === 'string' && /^[a-z]{2,12}$/.test(b.rg)) out._rg = b.rg;
  await ctx.env.DB.prepare('INSERT INTO student_study (user_id, mode, scope, reg, updated) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET mode = excluded.mode, scope = excluded.scope, reg = excluded.reg, updated = excluded.updated')
    .bind(ctx.user.id, b.mode === 'controle' ? 'controle' : 'regional', JSON.stringify(out), b.reg === 'mine' ? 'mine' : 'all', ctx.now).run();
  return {};
});

on('GET', '/api/admin/lessons', 'admin', async function (ctx) {
  const st = LESSON_STATUS.indexOf(ctx.url.searchParams.get('status')) !== -1 ? ctx.url.searchParams.get('status') : '';
  const rows = (await ctx.env.DB.prepare('SELECT l.id, l.user_id, l.book, l.title, l.status, l.ai, l.created, l.updated, LENGTH(l.source) AS src, u.name, s.school, s.city FROM user_lessons l JOIN users u ON u.id = l.user_id LEFT JOIN student_info s ON s.user_id = l.user_id' +
    (st ? ' WHERE l.status = ?' : '') + ' ORDER BY (l.status = \'new\') DESC, l.updated DESC LIMIT 100').bind(...(st ? [st] : [])).all()).results;
  const counts = (await ctx.env.DB.prepare('SELECT status, COUNT(*) AS n FROM user_lessons GROUP BY status').all()).results;
  return { list: rows, counts: counts };
});
on('GET', '/api/admin/lessons/:id', 'admin', async function (ctx, p) {
  const r = await ctx.env.DB.prepare('SELECT l.*, u.name, u.email, s.school, s.city, s.filiere FROM user_lessons l JOIN users u ON u.id = l.user_id LEFT JOIN student_info s ON s.user_id = l.user_id WHERE l.id = ?').bind(p.id).first();
  if (!r) fail(404, 'not_found');
  try { r.lesson = JSON.parse(r.lesson); } catch (e) { r.lesson = {}; }
  return { lesson: r };
});
on('PATCH', '/api/admin/lessons/:id', 'admin', async function (ctx, p) {
  const db = ctx.env.DB, b = ctx.body;
  const r = await db.prepare('SELECT id, title FROM user_lessons WHERE id = ?').bind(p.id).first();
  if (!r) fail(404, 'not_found');
  if (b.status !== undefined) {
    if (LESSON_STATUS.indexOf(b.status) === -1) fail(400, 'bad_status');
    await db.prepare('UPDATE user_lessons SET status = ? WHERE id = ?').bind(b.status, r.id).run();
    await audit(ctx, 'lesson:' + b.status, r.title.slice(0, 60));
  }
  if (b.note !== undefined) await db.prepare('UPDATE user_lessons SET note = ? WHERE id = ?').bind(str(b.note, 400), r.id).run();
  if (b.title !== undefined) { const t = str(b.title, 120).replace(/[<>]/g, ''); if (t.length >= 3) await db.prepare('UPDATE user_lessons SET title = ? WHERE id = ?').bind(t, r.id).run(); }
  return {};
});
on('DELETE', '/api/admin/lessons/:id', 'admin', async function (ctx, p) {
  const r = await ctx.env.DB.prepare('SELECT title FROM user_lessons WHERE id = ?').bind(p.id).first();
  if (!r) fail(404, 'not_found');
  await ctx.env.DB.prepare('DELETE FROM user_lessons WHERE id = ?').bind(p.id).run();
  await audit(ctx, 'lesson-delete', r.title.slice(0, 60));
  return {};
});

// for the AI daily budget: the account replaces the anonymous phone id when the student is signed in
export async function accountId(req, env) {
  if (!env.DB) return null;
  const token = parseCookies(req.headers.get('cookie'))[COOKIE];
  if (!token || token.length > 100) return null;
  const row = await env.DB.prepare('SELECT s.user_id, s.expires FROM sessions s WHERE s.token_hash = ?').bind(await sha256(token)).first();
  return row && row.expires > Date.now() ? 'u' + row.user_id : null;
}

// ---------------------------------------------------------------- « Signaler / Suggérer » (feedback.js)
const FB_KINDS = ['bug', 'idee', 'contenu', 'autre'];
const FB_FR = { bug: 'Un problème', idee: 'Une idée', contenu: 'Une erreur dans le contenu', autre: 'Autre chose' };
const FB_STATUS = ['new', 'seen', 'done'];
on('POST', '/api/feedback', null, async function (ctx) {
  const b = ctx.body;
  const kind = FB_KINDS.indexOf(b.kind) !== -1 ? b.kind : 'autre';
  const text = str(b.text || '', 2000).trim();
  if (text.length < 5) fail(400, 'too_short');
  await limit(ctx, 'fb:' + ctx.ip, 6, 60 * 60000);
  if (ctx.user) await limit(ctx, 'fbu:' + ctx.user.id, 10, DAY);
  const page = str(b.page || '', 200).replace(/[^\w\/#:.\-?=&%]/g, ''), device = str(b.device || '', 120);
  const r = await ctx.env.DB.prepare('INSERT INTO feedback (user_id, kind, text, page, device, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(ctx.user ? ctx.user.id : null, kind, text, page, device, ctx.now, ctx.now).run();
  // a copy by e-mail to the address chosen by the owner of the site
  if (ctx.env.FEEDBACK_EMAIL && mailOn(ctx.env)) {
    try {
      await sendMail(ctx.env, ctx.env.FEEDBACK_EMAIL, 'Miftah · ' + FB_FR[kind] + ' (n° ' + r.meta.last_row_id + ')', [
        FB_FR[kind] + (ctx.user ? ' envoyé par ' + ctx.user.name + ' (' + ctx.user.role + ', compte n° ' + ctx.user.id + ')' : ' envoyé par un visiteur sans compte') + '.',
        'Page : ' + (page || 'inconnue') + (device ? ' · ' + device : ''),
        text
      ], null, null, true);
    } catch (e) { console.error('[mail] feedback', e && e.message); }
  }
  return { id: r.meta.last_row_id };
});
on('GET', '/api/my/feedback', 'eleve', async function (ctx) {
  return { list: (await ctx.env.DB.prepare('SELECT id, kind, text, page, status, reply, created, updated FROM feedback WHERE user_id = ? ORDER BY id DESC LIMIT 20').bind(ctx.user.id).all()).results };
});
on('GET', '/api/admin/feedback', 'admin', async function (ctx) {
  const st = FB_STATUS.indexOf(ctx.url.searchParams.get('status')) !== -1 ? ctx.url.searchParams.get('status') : '';
  const rows = (await ctx.env.DB.prepare('SELECT f.*, u.name, u.role FROM feedback f LEFT JOIN users u ON u.id = f.user_id' + (st ? ' WHERE f.status = ?' : '') +
    ' ORDER BY (f.status = \'new\') DESC, f.id DESC LIMIT 200').bind(...(st ? [st] : [])).all()).results;
  return { list: rows };
});
on('PATCH', '/api/admin/feedback/:id', 'admin', async function (ctx, p) {
  const b = ctx.body, db = ctx.env.DB;
  const f = await db.prepare('SELECT id, status, reply FROM feedback WHERE id = ?').bind(p.id).first();
  if (!f) fail(404, 'not_found');
  const status = FB_STATUS.indexOf(b.status) !== -1 ? b.status : f.status;
  const reply = typeof b.reply === 'string' ? str(b.reply, 1000).trim() : f.reply;
  await db.prepare('UPDATE feedback SET status = ?, reply = ?, updated = ? WHERE id = ?').bind(status, reply, ctx.now, p.id).run();
  await audit(ctx, 'feedback:' + status, 'n° ' + p.id);
  return {};
});
on('DELETE', '/api/admin/feedback/:id', 'admin', async function (ctx, p) {
  await ctx.env.DB.prepare('DELETE FROM feedback WHERE id = ?').bind(p.id).run();
  await audit(ctx, 'feedback-delete', 'n° ' + p.id);
  return {};
});

// ---------------------------------------------------------------- the teacher code, for the admin
on('GET', '/api/admin/prof-code', 'admin', async function (ctx) {
  const db = ctx.env.DB;
  const row = await db.prepare('SELECT v, updated FROM site_settings WHERE k = ?').bind('prof_code').first();
  const teachers = (await db.prepare('SELECT u.id, u.name, u.email, u.created, u.last_seen, (SELECT COUNT(*) FROM classes c WHERE c.teacher_id = u.id) AS classes FROM users u WHERE u.role = ? ORDER BY u.id DESC LIMIT 100').bind('prof').all()).results;
  return { code: row ? row.v : '', updated: row ? row.updated : null, on: (await setting(db, 'prof_code_on')) === '1', teachers: teachers };
});
on('POST', '/api/admin/prof-code', 'admin', async function (ctx) {
  const db = ctx.env.DB, a = ctx.body.action;
  if (a === 'new') {
    const code = randomCode(4) + '-' + randomCode(4);
    await putSetting(db, 'prof_code', code.replace('-', ''), ctx.now);
    await putSetting(db, 'prof_code_on', '1', ctx.now);
    await audit(ctx, 'prof-code-new', '');
  } else if (a === 'on' || a === 'off') {
    if (a === 'on' && !(await setting(db, 'prof_code'))) fail(400, 'no_code');
    await putSetting(db, 'prof_code_on', a === 'on' ? '1' : '0', ctx.now);
    await audit(ctx, 'prof-code-' + a, '');
  } else fail(400, 'bad_action');
  return {};
});
