// Progress kept on the phone AND in the online account: the phone stays the fast, offline copy, the account the safe one.
// A change is sent a few seconds later; at opening (and when the phone comes back online) the account's copy is read and
// merged, so two phones never erase each other's work.

import * as store from './store.js';
import { api } from './api.js';
import { cleanProfile } from './profile.js';

let timer = null, busy = false, again = false, onChangeFn = null, lastPull = 0, dirty = false;
// whose work is left on this phone after a sign-out that could not send everything (offline, session ended):
// it is sent when the same student signs in again here, and wiped if someone else signs in
const OWNER = 'miftah:owner';
function lsOwner(v) { try { if (v === undefined) return localStorage.getItem(OWNER); if (v === null) localStorage.removeItem(OWNER); else localStorage.setItem(OWNER, v); } catch (e) { return null; } return null; }
// true when this phone has work the account does not have yet
export function unsentWork() { return dirty || !!timer; }
export function keepFor(id) { lsOwner(String(id)); }

function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
function keys(a, b) { const k = Object.keys(obj(a)); Object.keys(obj(b)).forEach(function (x) { if (k.indexOf(x) === -1) k.push(x); }); return k; }
function each(a, b, pick) {
  const out = {};
  keys(a, b).forEach(function (k) {
    const x = obj(a)[k], y = obj(b)[k];
    out[k] = x === undefined ? y : y === undefined ? x : pick(x, y);
  });
  return out;
}

// two copies of the progress become one: nothing learned on either phone is lost
export function mergeData(local, remote) {
  const L = obj(local), R = obj(remote), out = Object.assign({}, L);
  out.read = each(L.read, R.read, function (x, y) { return x || y; });
  out.quiz = each(L.quiz, R.quiz, function (x, y) { return num(obj(y).score) > num(obj(x).score) ? y : x; });
  out.notes = each(L.notes, R.notes, function (x, y) {
    x = String(x); y = String(y);
    if (x === y || x.indexOf(y) !== -1) return x;
    if (y.indexOf(x) !== -1) return y;
    return x + '\n\n— Écrit sur un autre appareil —\n' + y;
  });
  out.exams = each(L.exams, R.exams, function (x, y) {
    x = obj(x); y = obj(y);
    const score = function (e) { return (e.done ? 1000 : 0) + num(e.best) * 10 + Object.keys(obj(e.answers)).length; };
    const win = Object.assign({}, score(y) > score(x) ? y : x);
    win.best = Math.max(num(x.best), num(y.best), num(x.score), num(y.score)) || win.best;
    return win;
  });
  out.badges = (Array.isArray(L.badges) ? L.badges : []).slice();
  (Array.isArray(R.badges) ? R.badges : []).forEach(function (b) { if (out.badges.indexOf(b) === -1) out.badges.push(b); });
  const rl = L.revision, rr = R.revision;
  if (rl && rr) {
    if (rl.start === rr.start) { out.revision = Object.assign({}, rl, { done: Object.assign({}, obj(rr.done), obj(rl.done)) }); }
    else out.revision = String(rr.start) > String(rl.start) ? rr : rl;
  } else out.revision = rl || rr || null;
  out.words = each(L.words, R.words, function (x, y) {
    x = obj(x); y = obj(y);
    const win = Object.assign({}, num(y.box) > num(x.box) || (num(y.box) === num(x.box) && String(y.due || '') > String(x.due || '')) ? y : x);
    win.known = !!(x.known || y.known);
    win.ok = Math.max(num(x.ok), num(y.ok)); win.ko = Math.max(num(x.ko), num(y.ko));
    return win;
  });
  out.xp = Math.max(num(L.xp), num(R.xp));
  const sl = obj(L.streak), sr = obj(R.streak);
  out.streak = !L.streak ? R.streak || null : !R.streak ? L.streak :
    sl.last === sr.last ? { last: sl.last, days: Math.max(num(sl.days), num(sr.days)) } : String(sr.last) > String(sl.last) ? sr : sl;
  out.last = L.last || R.last || null;
  out.writings = each(L.writings, R.writings, function (x, y) {
    const seen = {}, list = [];
    (Array.isArray(x) ? x : []).concat(Array.isArray(y) ? y : []).forEach(function (w) {
      const k = JSON.stringify([obj(w).d, obj(w).s, obj(w).w, obj(w).di, obj(w).la]);
      if (!seen[k]) { seen[k] = true; list.push(w); }
    });
    list.sort(function (a, b) { return String(obj(a).d) < String(obj(b).d) ? -1 : 1; });
    return list.slice(-20);
  });
  out.mistakes = each(L.mistakes, R.mistakes, function (x, y) {
    x = obj(x); y = obj(y);
    const win = Object.assign({}, String(y.d || '') > String(x.d || '') ? y : x);
    win.n = Math.max(num(x.n), num(y.n));
    return win;
  });
  out.qstats = each(L.qstats, R.qstats, function (x, y) { return num(obj(y).n) > num(obj(x).n) ? y : x; });
  // the profile: the most recently changed one, but this phone's photo stays
  const pl = L.profile, pr = cleanProfile(R.profile);
  if (pl && pr) {
    out.profile = String(pr.updated) > String(pl.updated) ? Object.assign({}, pr, { photo: pl.photo || '', pic: pl.photo ? pl.pic : 'avatar' }) : pl;
  } else out.profile = pl || pr || null;
  // devoirs: this phone's paper in progress (else the other one's), results of both phones
  const dl = obj(L.devoirs), dr = obj(R.devoirs), seenD = {}, histD = [];
  (Array.isArray(dl.hist) ? dl.hist : []).concat(Array.isArray(dr.hist) ? dr.hist : []).forEach(function (h) { const k = obj(h).id; if (k && !seenD[k]) { seenD[k] = true; histD.push(h); } });
  histD.sort(function (a, b) { return String(obj(a).d) < String(obj(b).d) ? -1 : 1; });
  out.devoirs = { cur: dl.cur || dr.cur || null, hist: histD.slice(-20) };
  // games: the best record of each game, the larger count
  const gl = obj(L.games), gr = obj(R.games), ra = obj(gl.rec), rb = obj(gr.rec), rec = {};
  Object.keys(ra).concat(Object.keys(rb)).forEach(function (k) { if (/^[a-z]{2,12}$/.test(k)) rec[k] = Math.max(num(ra[k]), num(rb[k])); });
  out.games = { rec: rec, n: Math.max(num(gl.n), num(gr.n)) };
  // what the student prepares: the latest choice wins
  const sa = L.study && typeof L.study === 'object' ? L.study : null, sb = R.study && typeof R.study === 'object' ? R.study : null;
  out.study = !sa ? sb : !sb ? sa : num(sb.at) > num(sa.at) ? sb : sa;
  // lessons added from photos: one per id, the latest version of each
  const ml = {}, mo = [];
  (Array.isArray(L.mylessons) ? L.mylessons : []).concat(Array.isArray(R.mylessons) ? R.mylessons : []).forEach(function (x) {
    x = obj(x); const k = typeof x.cid === 'string' ? x.cid : '';
    if (!/^[a-z0-9]{4,24}$/.test(k)) return;
    if (!ml[k]) { ml[k] = x; mo.push(k); } else if (num(x.at) > num(ml[k].at)) ml[k] = x;
  });
  out.mylessons = mo.map(function (k) { return ml[k]; }).slice(-40); // a deleted lesson stays as { cid, deleted, at } so the other phone forgets it too
  out.settings = obj(L.settings);
  return out;
}

function same(a, b) {
  const strip = function (d) { const c = Object.assign({}, d); delete c.exported; delete c.settings; if (c.profile) { c.profile = Object.assign({}, c.profile); delete c.profile.photo; delete c.profile.pic; } return JSON.stringify(c); };
  return strip(a) === strip(b);
}

function setAcc(patch) {
  const a = store.account();
  if (!a) return;
  store.quiet(function () { store.setAccount(Object.assign({}, a, patch)); });
}

// read the account's copy and merge it into this phone; returns true when this phone's data changed
export function pull() {
  const acc = store.account();
  if (!acc) return Promise.resolve(false);
  lastPull = Date.now();
  return api('GET', '/api/sync').then(function (r) {
    if (r.status === 401) { signedOut(); return false; }
    if (!r.ok) return false;
    const local = store.exportData();
    let changed = false;
    if (r.data && r.updated !== acc.base) {
      const merged = mergeData(local, r.data);
      changed = !same(merged, local);
      if (changed) store.quiet(function () { store.importData(Object.assign({}, merged, { app: 'miftah', schema: store.SCHEMA })); });
      setAcc({ base: r.updated });
      if (!same(merged, r.data)) schedule(500);
    } else if (!r.data) { setAcc({ base: 0 }); schedule(300); }
    if (changed && onChangeFn) onChangeFn();
    return changed;
  }, function () { return false; });
}

// send this phone's progress; on a conflict (another phone wrote first) merge, then send again
function push() {
  const acc = store.account();
  if (!acc) return Promise.resolve();
  if (busy) { again = true; return Promise.resolve(); }
  busy = true;
  const done = function () { busy = false; if (again) { again = false; schedule(1500); } };
  return api('PUT', '/api/sync', { data: store.exportData(), base: acc.base || 0 }).then(function (r) {
    if (r.ok) { setAcc({ base: r.updated, synced: Date.now() }); if (!again) dirty = false; }
    else if (r.status === 409) { busy = false; return pull().then(function () { again = false; return push(); }); }
    else if (r.status === 401) signedOut();
    done();
  }, function () { done(); });
}

export function schedule(ms) {
  if (!store.account()) return;
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(function () { timer = null; push(); }, ms === undefined ? 4000 : ms);
}
export function syncNow() { clearTimeout(timer); timer = null; return pull().then(function () { return push(); }); }

// the server ended the session (40 min without action, signed out elsewhere, account suspended): sign out here too,
// keeping this phone's last work for the same student
export function sessionEnded() {
  const acc = store.account();
  if (!acc) return;
  if (dirty) keepFor(acc.id); else store.quiet(function () { store.wipeLocal(); });
  store.quiet(function () { store.setAccount(null); });
  try { sessionStorage.setItem('miftah:why', 'expired'); } catch (e) { /* private mode */ }
  if (onChangeFn) onChangeFn();
}
function signedOut() { sessionEnded(); }

// after signing in: remember the account, then bring both copies together
export function signedIn(user) {
  // work left by another student on this phone is never merged into this account
  const owner = lsOwner();
  if (owner && owner !== String(user.id)) store.quiet(function () { store.wipeLocal(); });
  lsOwner(null);
  const prev = store.account();
  store.quiet(function () {
    store.setAccount({ id: user.id, email: user.email, name: user.name, role: user.role, profRequest: !!user.profRequest, base: prev && prev.id === user.id ? prev.base : -1, synced: prev && prev.id === user.id ? prev.synced : 0 });
  });
  return syncNow();
}
export function refreshUser(user) {
  if (user) setAcc({ email: user.email, name: user.name, role: user.role, profRequest: !!user.profRequest });
}

export function initSync(onChange) {
  onChangeFn = onChange;
  store.onSave(function () { schedule(); });
  if (store.account()) pull();
  window.addEventListener('online', function () { if (store.account()) syncNow(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && store.account() && Date.now() - lastPull > 60000) pull();
    // leaving the page: send what is waiting now
    if (document.visibilityState === 'hidden' && timer && store.account()) { clearTimeout(timer); timer = null; push(); }
  });
}
