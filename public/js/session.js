// Signing out and the account menu: the avatar button of the top bar opens a menu (profile, account, teacher and admin
// pages, sign out). After IDLE_MIN minutes without any action the student is signed out, with a warning 2 minutes before
// (a dialog with a countdown, "Rester connecté"), like the online services of banks and schools. The last action time is
// shared between tabs (localStorage), so working in one tab keeps the others open. A timed exam or audio reading counts as action.

import * as store from './store.js';
import { api, serverConfig } from './api.js';
import { pushSignOut } from './push.js';
import { syncNow, unsentWork, keepFor, sessionEnded } from './sync.js';
import { esc, dialogOpen, dialogDone } from './ui.js';
import { icon } from './icons.js';
import { myAvatar } from './profile.js';

export const IDLE_MIN = 40;
const WARN_MS = 2 * 60000, IDLE_MS = IDLE_MIN * 60000;
const KEY = 'miftah:active', OUT = 'miftah:signout', WHY = 'miftah:why';
const ROLE_FR = { eleve: 'Élève', prof: 'Professeur', admin: 'Administrateur' };

function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } }

// ---------------------------------------------------------------- signing out
let leaving = false;
// Like school platforms on shared computers, signing out always clears this phone once the work is in the account,
// so the next person never sees it. If the last work could not be sent (no Internet), it stays here for this student
// only: it is sent when they sign in again on this phone, and wiped if someone else signs in.
// opts: { reason: 'idle' } shows why on the sign-in page
export function signOut(opts) {
  opts = opts || {};
  if (leaving) return Promise.resolve();
  leaving = true;
  closeMenu(); closeWarning();
  const acc = store.account();
  const done = function (serverOk) {
    // offline: the server session is closed the next time the sign-in page opens
    lsSet(OUT, serverOk ? null : '1');
    const kept = acc && unsentWork();
    if (kept) keepFor(acc.id);
    store.quiet(function () { store.setAccount(null); if (!kept) store.wipeLocal(); });
    const why = kept ? 'kept' : opts.reason;
    try { if (why) sessionStorage.setItem(WHY, why); } catch (e) { /* private mode */ }
    lsSet(KEY, null);
    serverConfig(true);
    leaving = false;
    if (location.hash === '#/connexion') window.dispatchEvent(new HashChangeEvent('hashchange'));
    else location.hash = '#/connexion';
  };
  // send what is waiting first, but never wait more than 5 s
  const wait = new Promise(function (ok) { setTimeout(ok, 5000); });
  return Promise.race([syncNow().then(null, function () {}), wait]).then(function () {
    // this phone stops getting this account's evening reminder
    return pushSignOut();
  }).then(function () {
    return api('POST', '/api/auth/logout', {}).then(function (r) { done(!!r.ok); }, function () { done(false); });
  });
}

// called by the sign-in page: a session left open by an offline sign-out is closed now
export function pendingSignOut() {
  if (lsGet(OUT) !== '1') return Promise.resolve(false);
  return api('POST', '/api/auth/logout', {}).then(function (r) { if (r.ok) lsSet(OUT, null); return true; }, function () { return true; });
}
// why the student was signed out ('idle'), read once
export function signOutReason() {
  let w = null;
  try { w = sessionStorage.getItem(WHY); sessionStorage.removeItem(WHY); } catch (e) { /* private mode */ }
  return w;
}

// ask first: on a shared phone the student can also clear this phone
export function askSignOut() {
  closeMenu();
  const m = document.createElement('div');
  m.className = 'cm-modal so-modal';
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-modal', 'true');
  m.setAttribute('aria-labelledby', 'so-h');
  m.innerHTML = '<div class="cm-box so-box"><span class="so-ico">' + icon('logout') + '</span><h2 id="so-h">Se déconnecter ?</h2>' +
    '<p class="muted">Ta progression est enregistrée dans ton compte, puis effacée de cet appareil : la prochaine personne qui l’utilise ne la verra pas. Tu la retrouves en te reconnectant, ici ou sur un autre appareil.</p>' +
    (navigator.onLine === false ? '<p class="so-warn">' + icon('offline') + '<span>Pas d’Internet : ton dernier travail restera sur cet appareil et sera envoyé quand tu te reconnecteras ici.</span></p>' : '') +
    '<div class="so-actions"><button type="button" class="btn btn-ghost" data-so="cancel">Annuler</button>' +
    '<button type="button" class="btn btn-accent" data-so="go">' + icon('logout') + ' Se déconnecter</button></div></div>';
  const close = function () { if (m.parentNode) m.parentNode.removeChild(m); document.removeEventListener('keydown', onKey); };
  const onKey = function (e) { if (e.key === 'Escape') { close(); dialogDone(); } };
  m.addEventListener('click', function (e) {
    const b = e.target.closest('[data-so]');
    if (e.target === m || (b && b.getAttribute('data-so') === 'cancel')) { close(); dialogDone(); return; }
    if (b && b.getAttribute('data-so') === 'go') {
      b.classList.add('is-busy'); b.disabled = true;
      close(); dialogDone();
      signOut({});
    }
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(m);
  dialogOpen(close);
  m.querySelector('[data-so="go"]').focus();
}

// ---------------------------------------------------------------- account menu (avatar button of the top bar)
let menuEl = null;
function closeMenu() {
  if (!menuEl) return;
  if (menuEl.parentNode) menuEl.parentNode.removeChild(menuEl);
  menuEl = null;
  const b = document.getElementById('me-btn');
  if (b) b.setAttribute('aria-expanded', 'false');
}
function openMenu(btn) {
  const acc = store.account();
  if (!acc) return;
  const p = store.profile();
  const isProf = acc.role === 'prof' || acc.role === 'admin';
  const link = function (href, ico, label) { return '<a role="menuitem" href="' + href + '">' + icon(ico) + '<span>' + label + '</span></a>'; };
  menuEl = document.createElement('div');
  menuEl.className = 'acct-menu';
  menuEl.id = 'acct-menu';
  menuEl.setAttribute('role', 'menu');
  menuEl.innerHTML = '<div class="am-head"><span class="am-av">' + myAvatar() + '</span><span class="am-who"><b>' + esc((p && p.prenom ? p.prenom + (p.nom ? ' ' + p.nom : '') : acc.name) || '') + '</b>' +
      '<small>' + esc(acc.email || '') + '</small><em class="ac-role r-' + esc(acc.role) + '">' + (ROLE_FR[acc.role] || 'Élève') + '</em></span></div>' +
    '<div class="am-links">' + link('#/profil', 'user', 'Mon profil') + link('#/compte', 'cloud', 'Mon compte et mes classes') +
      (isProf ? link('#/prof', 'board', 'Espace professeur') : '') + (acc.role === 'admin' ? link('#/admin', 'shield', 'Administration') : '') +
      link('#/reglages', 'gear', 'Réglages') + '<a role="menuitem" href="#" data-fb>' + icon('megaphone') + '<span>Signaler · Suggérer</span></a></div>' +
    '<button type="button" role="menuitem" class="am-out" data-am="out">' + icon('logout') + '<span>Se déconnecter</span></button>' +
    '<p class="am-idle">' + icon('clock') + ' Déconnexion automatique après ' + IDLE_MIN + ' min sans activité</p>';
  document.body.appendChild(menuEl);
  btn.setAttribute('aria-expanded', 'true');
  menuEl.addEventListener('click', function (e) {
    if (e.target.closest('[data-am="out"]')) { askSignOut(); return; }
    if (e.target.closest('a')) closeMenu();
  });
  const first = menuEl.querySelector('a');
  if (first) first.focus();
}
export function initAccountMenu() {
  const btn = document.getElementById('me-btn');
  if (!btn) return;
  btn.setAttribute('aria-haspopup', 'menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', function (e) {
    if (!store.account()) return;   // signed out: the button goes to #/connexion
    e.preventDefault();
    if (menuEl) closeMenu(); else openMenu(btn);
  });
  document.addEventListener('click', function (e) {
    if (menuEl && !menuEl.contains(e.target) && !btn.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuEl) { closeMenu(); btn.focus(); } });
  window.addEventListener('hashchange', closeMenu);
  // any element with data-action="sign-out" (sidebar, profile page) asks to sign out
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-action="sign-out"]');
    if (el) { e.preventDefault(); askSignOut(); }
  });
}

// ---------------------------------------------------------------- automatic sign-out after IDLE_MIN minutes
let lastMark = 0, warnEl = null, warnTimer = null;
let lastPing = Date.now();
function mark() {
  const n = Date.now();
  if (n - lastMark < 10000) return;
  lastMark = n;
  lsSet(KEY, String(n));
  // the server keeps its own 40-minute limit: tell it the student is still working, and learn if it ended the session
  if (store.account() && navigator.onLine !== false && n - lastPing > 4 * 60000) {
    lastPing = n;
    serverConfig(true).then(function (cfg) { if (cfg.accounts && !cfg.user && store.account() && !leaving) sessionEnded(); });
  }
}
function lastActive() { return Math.max(parseInt(lsGet(KEY), 10) || 0, lastMark); }
// a timed exam, audio reading or a video counts as activity
function busy() {
  if (document.body.classList.contains('exam-live')) return true;
  if (window.speechSynthesis && window.speechSynthesis.speaking) return true;
  const media = document.querySelectorAll('audio, video');
  for (let i = 0; i < media.length; i++) if (!media[i].paused) return true;
  return false;
}
function closeWarning() {
  clearInterval(warnTimer); warnTimer = null;
  if (warnEl) { if (warnEl.parentNode) warnEl.parentNode.removeChild(warnEl); warnEl = null; dialogDone(); }
}
function mmss(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
function showWarning() {
  if (warnEl) return;
  warnEl = document.createElement('div');
  warnEl.className = 'cm-modal so-modal';
  warnEl.setAttribute('role', 'alertdialog');
  warnEl.setAttribute('aria-modal', 'true');
  warnEl.setAttribute('aria-labelledby', 'iw-h');
  warnEl.setAttribute('aria-describedby', 'iw-p');
  warnEl.innerHTML = '<div class="cm-box so-box"><span class="so-ico iw">' + icon('clock') + '</span><h2 id="iw-h">Tu es toujours là ?</h2>' +
    '<p id="iw-p">Sans action de ta part, tu seras déconnecté dans <b class="iw-left">2:00</b>. Ta progression est déjà enregistrée.</p>' +
    '<div class="so-actions"><button type="button" class="btn btn-ghost" data-iw="out">Se déconnecter</button>' +
    '<button type="button" class="btn btn-accent" data-iw="stay">' + icon('check') + ' Rester connecté</button></div></div>';
  warnEl.addEventListener('click', function (e) {
    const b = e.target.closest('[data-iw]');
    if (!b) return;
    if (b.getAttribute('data-iw') === 'stay') { lastMark = 0; mark(); closeWarning(); }
    else { closeWarning(); signOut({}); }
  });
  document.body.appendChild(warnEl);
  dialogOpen(function () { warnEl = null; clearInterval(warnTimer); lastMark = 0; mark(); });
  warnEl.querySelector('[data-iw="stay"]').focus();
  const left = warnEl.querySelector('.iw-left');
  warnTimer = setInterval(function () { if (left) left.textContent = mmss(IDLE_MS - (Date.now() - lastActive())); check(); }, 1000);
}
function check() {
  if (!store.account() || leaving) { closeWarning(); return; }
  if (busy()) { mark(); }
  const idle = Date.now() - lastActive();
  if (idle >= IDLE_MS) { closeWarning(); signOut({ reason: 'idle' }); }
  else if (idle >= IDLE_MS - WARN_MS) showWarning();
  else if (warnEl) closeWarning();   // action in another tab
}
export function initIdle() {
  // the site stayed closed longer than the limit: sign out at once
  const before = parseInt(lsGet(KEY), 10) || 0;
  if (store.account() && before && Date.now() - before >= IDLE_MS) { signOut({ reason: 'idle' }); }
  else mark();
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (t) {
    document.addEventListener(t, function (e) { if (!warnEl || warnEl.contains(e.target)) mark(); }, { passive: true, capture: true });
  });
  window.addEventListener('scroll', function () { if (!warnEl) mark(); }, { passive: true, capture: true });
  // phones slow down timers in the background: check again as soon as the page is back
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  setInterval(check, 15000);
}
