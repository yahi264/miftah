// Evening reminder on this phone (Web Push). The server (server/api/push.mjs) sends at most one message a day, at the
// hour chosen here (Morocco time), and none on a day the student has already worked. The state belongs to this phone
// only (localStorage `miftah:push`, not synced): another phone of the same student has its own choice.
import * as store from './store.js';
import { api, serverConfig } from './api.js';
import { globalStats } from './wordgame.js';
import { examDate } from './coach.js';
import { toast } from './ui.js';
import { icon } from './icons.js';

const KEY = 'miftah:push';
export const HOURS = [17, 18, 19, 20, 21, 22];
let vapid = null, busy = false, lastCheck = 0;

function local() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
function setLocal(v) { try { if (v) localStorage.setItem(KEY, JSON.stringify(v)); else localStorage.removeItem(KEY); } catch (e) { /* private mode */ } }

export function pushSupported() {
  return !!(window.isSecureContext && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window);
}
function isIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function standalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }

// the service worker, or an error after 8 s (none registered, private mode)
function ready() {
  return Promise.race([navigator.serviceWorker.ready, new Promise(function (ok, ko) { setTimeout(function () { ko(new Error('no_sw')); }, 8000); })]);
}
function keyBytes(s) {
  let b = s.replace(/-/g, '+').replace(/_/g, '/');
  while (b.length % 4) b += '=';
  const bin = atob(b), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function sameKey(sub) {
  const k = sub.options && sub.options.applicationServerKey;
  if (!k) return true;
  const a = new Uint8Array(k), b = keyBytes(vapid);
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

// what the server needs to pick tonight's message
function meta(hour) {
  return { hour: hour, examDate: examDate(), lastDay: store.lastWork(), streak: store.streak(), due: globalStats().due };
}

// 'off' (no keys on the server, or signed out), 'ios' (add to the home screen first), 'unsupported', 'denied', 'ready', 'on'
export function pushStatus() {
  return serverConfig().then(function (c) {
    vapid = (c && c.push) || null;
    if (!vapid || !store.account()) return { s: 'off' };
    if (!pushSupported()) return { s: isIos() && !standalone() ? 'ios' : 'unsupported' };
    if (Notification.permission === 'denied') return { s: 'denied' };
    const l = local();
    if (l && l.ep && Notification.permission === 'granted') return { s: 'on', hour: l.hour };
    return { s: 'ready', hour: (l && l.hour) || 20 };
  });
}
// for the bell: the reminder can be offered on this phone (known once pushStatus has run)
export function pushOffer() {
  return !!vapid && !!store.account() && pushSupported() && Notification.permission === 'default' && !local();
}

function send(sub, hour) {
  const m = meta(hour);
  return api('POST', '/api/push/sub', Object.assign({ sub: sub.toJSON() }, m)).then(function (r) {
    if (r.ok) setLocal({ ep: sub.endpoint, hour: r.hour, sent: JSON.stringify(meta(r.hour)), at: Date.now() });
    return r;
  });
}

// asks the phone's permission, then gives the subscription to the server. Resolves { ok, hour } or { ok: false, error }
export function enablePush(hour) {
  if (!vapid || !pushSupported()) return Promise.resolve({ ok: false, error: 'unsupported' });
  let ask;
  try { ask = Notification.requestPermission(); } catch (e) { ask = null; }
  return Promise.resolve(ask).then(function (p) {
    p = p || Notification.permission;
    if (p !== 'granted') return { ok: false, error: p === 'denied' ? 'denied' : 'dismissed' };
    return ready().then(function (reg) {
      return reg.pushManager.getSubscription().then(function (s) {
        if (s && sameKey(s)) return s;
        return (s ? s.unsubscribe() : Promise.resolve()).then(function () {
          return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(vapid) });
        });
      });
    }).then(function (sub) { return send(sub, hour); });
  }).then(null, function () { return { ok: false, error: 'subscribe' }; });
}

export function setPushHour(hour) {
  return ready().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (s) {
    return s ? send(s, hour) : enablePush(hour);
  }).then(null, function () { return { ok: false, error: 'network' }; });
}

export function disablePush() {
  const l = local();
  setLocal(null);
  if (!pushSupported()) return Promise.resolve();
  return ready().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (s) {
    const ep = (s && s.endpoint) || (l && l.ep);
    return Promise.all([
      ep && store.account() ? api('POST', '/api/push/unsub', { endpoint: ep }).then(null, function () {}) : null,
      s ? s.unsubscribe().then(null, function () {}) : null
    ]);
  }).then(null, function () {});
}

export function testPush() {
  const l = local();
  if (!l || !l.ep) return Promise.resolve({ ok: false, error: 'not_found' });
  return api('POST', '/api/push/test', { endpoint: l.ep });
}

// on each page (at most once a minute): tell the server about today's work, so no reminder comes tonight
export function syncPush() {
  if (busy || Date.now() - lastCheck < 60000) return;
  lastCheck = Date.now();
  const l = local();
  if (!l || !l.ep || !store.account() || !pushSupported() || Notification.permission !== 'granted') return;
  const m = JSON.stringify(meta(l.hour));
  if (m === l.sent && Date.now() - (l.at || 0) < 20 * 3600000) return;
  busy = true;
  ready().then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (s) {
    if (!s) { setLocal(null); return null; } // the browser dropped it: the switch shows « off » again
    return send(s, l.hour);
  }).then(null, function () {}).then(function () { busy = false; });
}

// ---------------------------------------------------------------- the « Rappel du soir » card (Réglages)
export function reminderCard() {
  return '<div class="card rm-card" id="rappel" hidden><div class="rm-head"><span class="rm-ico">' + icon('bell') + '</span><div>' +
    '<h3>Rappel du soir</h3><p class="small muted">Un message sur ton téléphone, même quand Miftah est fermé. Un seul par jour, ' +
    'et aucun les jours où tu as déjà révisé.</p></div></div><div class="rm-body"></div></div>';
}

function hourSeg(cur) {
  return '<div class="seg rm-hours" role="group" aria-label="Heure du rappel">' + HOURS.map(function (h) {
    const on = h === cur;
    return '<button type="button" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-rm-hour="' + h + '">' + h + ' h</button>';
  }).join('') + '</div>';
}

function cardBody(st) {
  if (st.s === 'ios') return '<p class="rm-note">' + icon('bulb') + '<span>Sur iPhone : ouvre Miftah dans Safari, touche <b>Partager</b> puis <b>« Sur l’écran d’accueil »</b>. ' +
    'Ouvre ensuite Miftah depuis cette icône : tu pourras activer le rappel.</span></p>';
  if (st.s === 'unsupported') return '<p class="rm-note">' + icon('bulb') + '<span>Ce navigateur ne reçoit pas les rappels. Sur Android, ouvre Miftah avec Chrome.</span></p>';
  if (st.s === 'denied') return '<p class="rm-note">' + icon('bulb') + '<span>Les notifications de Miftah sont bloquées sur ce téléphone. Pour les autoriser : touche le cadenas ' +
    'à côté de l’adresse du site, puis <b>Notifications → Autoriser</b>, et reviens ici.</span></p>';
  if (st.s === 'on') return '<p class="rm-on"><span class="rm-dot"></span><span>Activé : chaque soir à <b>' + st.hour + ' h</b></span></p>' +
    '<span class="label">Changer l’heure</span>' + hourSeg(st.hour) +
    '<div class="rm-btns"><button type="button" class="btn btn-ghost" data-rm="test">' + icon('send') + ' M’envoyer un essai</button>' +
    '<button type="button" class="btn btn-ghost" data-rm="off">Désactiver</button></div>';
  return '<span class="label">À quelle heure ?</span>' + hourSeg(st.hour) +
    '<button type="button" class="btn btn-primary rm-go" data-rm="on">' + icon('bell') + ' Activer le rappel</button>' +
    '<p class="small muted rm-hint">Ton téléphone va te demander l’autorisation : touche « Autoriser ».</p>';
}

const ERR = { denied: 'Notifications refusées : tu peux les autoriser dans les réglages du navigateur.', dismissed: 'Touche « Autoriser » pour recevoir le rappel.',
  subscribe: 'Ce téléphone n’a pas pu s’abonner. Réessaie dans un instant.', too_many: 'Trop d’essais aujourd’hui. Réessaie demain.',
  push_gone: 'Ce téléphone ne reçoit plus les rappels : réactive-le.', network: 'Pas de connexion : réessaie quand tu es en ligne.' };

export function bindReminder(root) {
  const card = root.querySelector('#rappel');
  if (!card) return;
  let hour = 20;
  const paint = function (st) {
    if (st.s === 'off') { card.hidden = true; return; }
    card.hidden = false;
    hour = st.hour || hour;
    card.querySelector('.rm-body').innerHTML = cardBody(st);
  };
  const refresh = function () { return pushStatus().then(paint); };
  refresh();
  card.addEventListener('click', function (ev) {
    const h = ev.target.closest('[data-rm-hour]'), b = ev.target.closest('[data-rm]');
    if (h) {
      hour = parseInt(h.getAttribute('data-rm-hour'), 10);
      const l = local();
      if (l && l.ep) {
        setPushHour(hour).then(function (r) { if (r.ok) toast('Rappel à ' + r.hour + ' h chaque soir'); else toast(ERR[r.error] || 'Réessaie dans un instant.'); refresh(); });
      } else card.querySelectorAll('[data-rm-hour]').forEach(function (x) { const on = x === h; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      return;
    }
    if (!b || b.disabled) return;
    const a = b.getAttribute('data-rm');
    b.disabled = true;
    if (a === 'on') enablePush(hour).then(function (r) { toast(r.ok ? 'C’est fait : rappel chaque soir à ' + r.hour + ' h' : (ERR[r.error] || 'Réessaie dans un instant.')); refresh(); });
    else if (a === 'off') disablePush().then(function () { toast('Rappel désactivé sur ce téléphone'); refresh(); });
    else if (a === 'test') testPush().then(function (r) { b.disabled = false; toast(r.ok ? 'Essai envoyé : regarde tes notifications' : (ERR[r.error] || 'L’essai n’est pas parti. Réessaie.')); if (r.error === 'push_gone') { setLocal(null); refresh(); } });
  });
}

// signing out: this phone stops getting the reminders of this account
export function pushSignOut() {
  if (!local()) return Promise.resolve();
  return Promise.race([disablePush(), new Promise(function (ok) { setTimeout(ok, 2500); })]);
}
