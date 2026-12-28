// The room of a live lesson: #/direct/seance/:id. The video itself is on Meet, Zoom, Jitsi or YouTube (the teacher's link);
// here the students write their comments and questions during the session, and the teacher animates it.
// - The teacher (and the admin) see each comment with the student's full name, school, city and field of study,
//   pin it, mark it answered, hide or delete it, close the comments, see who is in the room, and end the session.
// - A student sees the comments with a first name and an initial only (many are minors), and can delete their own.
// The page asks the server for news every few seconds while it is visible (no open connection, light for old phones).

import * as store from './store.js';
import { api, errorText, netError } from './api.js';
import { liveWhen } from './teach.js';
import { moroccoOffset } from './data/live.js';
import { filiereOf } from './profile.js';
import { esc, view, toast } from './ui.js';
import { icon } from './icons.js';

const MAX = 400;
let st = null;

export function liveRoomView(id) {
  return {
    title: 'Séance en direct',
    html: view(['<div id="lr-root" class="lr"><div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Ouverture de la séance…</p></div></div>']),
    after: function () {
      const root = document.getElementById('lr-root');
      if (!root) return;
      stop();
      st = { id: id, root: root, live: null, staff: false, list: [], people: [], chat: true, open: false, ended: null, filter: 'all', seen: 0, timer: null, sending: false };
      bind(root);
      api('GET', '/api/lives/' + id).then(function (r) {
        if (!root.isConnected) return;
        if (!r.ok) {
          root.innerHTML = '<div class="card center">' + icon('video') + '<h1>Séance introuvable</h1><p class="muted">' +
            (r.status === 404 ? 'Cette séance n’existe plus, ou elle est réservée à une autre classe.' : esc(errorText(r))) + '</p><p><a class="btn" href="#/direct">Cours en direct</a></p></div>';
          return;
        }
        st.live = r.live; st.staff = r.staff; st.chat = r.chat; st.open = r.open; st.ended = r.ended;
        document.title = r.live.title + ' · Miftah — Français 1BAC';
        root.innerHTML = shell();
        refresh(true);
      }, function () { if (root.isConnected) root.innerHTML = '<div class="card center">' + icon('offline') + '<h1>Pas de connexion</h1><p class="muted">La séance en direct a besoin d’Internet.</p></div>'; });
    }
  };
}

function stop() { if (st && st.timer) clearTimeout(st.timer); st = null; }

// ---------------------------------------------------------------- times and states
function hhmm(ms) {
  const d = new Date(ms + moroccoOffset(new Date(ms)) * 60000);
  const h = d.getUTCHours(), m = d.getUTCMinutes();
  return (h < 10 ? '0' : '') + h + 'h' + (m < 10 ? '0' : '') + m;
}
function phase() {
  const l = st.live, now = Date.now(), end = st.ended || l.starts + l.minutes * 60000;
  if (st.ended || now > end) return 'done';
  if (now >= l.starts) return 'on';
  return 'soon';
}
function initials(name) {
  const p = String(name || '?').trim().split(/\s+/);
  return ((p[0] || '?').charAt(0) + (p[1] ? p[1].charAt(0) : '')).toUpperCase();
}

// ---------------------------------------------------------------- page
function shell() {
  const l = st.live, ph = phase();
  const chip = ph === 'on' ? '<span class="lr-chip on"><i></i>En direct</span>' : ph === 'soon' ? '<span class="lr-chip">' + icon('clock') + ' À venir</span>' : '<span class="lr-chip done">Terminée</span>';
  return '<section class="card lr-head">' +
      '<div class="lr-top">' + chip + (st.staff ? '<span class="lr-chip staff">' + icon('board') + ' Vous animez</span>' : '') + '</div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<p class="muted lr-meta">' + icon('calendar') + ' ' + liveWhen(l.starts) + ' · ' + l.minutes + ' min · ' + esc(l.teacher) + (l.className ? ' · ' + esc(l.className) : ' · tous les élèves') + '</p>' +
      '<div class="lr-btns">' +
        (l.link ? '<a class="btn btn-accent" href="' + esc(l.link) + '" target="_blank" rel="noopener noreferrer">' + icon('video') + (st.staff ? ' Ouvrir la salle vidéo' : ' Rejoindre la vidéo') + '</a>' : '<span class="small muted">' + icon('video') + ' Le professeur n’a pas encore mis le lien de la vidéo.</span>') +
        (st.staff ? '<span id="lr-staffbtns"></span>' : '') +
      '</div></section>' +
    '<div class="lr-cols">' +
      '<section class="card lr-chat" aria-label="Commentaires">' +
        '<div class="lr-chathead"><h2>' + icon('message') + ' Commentaires <b class="lr-count" id="lr-count"></b></h2>' +
          (st.staff ? '<div class="lr-filter" role="group" aria-label="Filtrer"><button type="button" data-lr="filter" data-v="all" class="on">Tous</button><button type="button" data-lr="filter" data-v="open">Sans réponse</button></div>' : '') + '</div>' +
        '<div id="lr-pinned" class="lr-pinned" hidden></div>' +
        '<div id="lr-list" class="lr-list" aria-live="polite" aria-relevant="additions"></div>' +
        '<div id="lr-compose" class="lr-compose"></div>' +
      '</section>' +
      '<aside class="lr-side">' + (st.staff ? '<section class="card"><h2>' + icon('users') + ' Présents <b class="lr-count" id="lr-pcount"></b></h2><div id="lr-people" class="lr-people"><p class="small muted">Personne pour l’instant.</p></div></section>' :
        '<section class="card lr-tips"><h2>' + icon('check') + ' Pendant la séance</h2><ul>' +
          '<li>Ouvre la vidéo dans un autre onglet et garde cette page pour écrire.</li>' +
          '<li>Pose une question précise : chapitre, page de cours ou question d’examen.</li>' +
          '<li>Ton professeur voit ton nom et ton lycée. Les autres élèves voient seulement ton prénom.</li>' +
          '<li>Reste poli : le professeur peut masquer un commentaire.</li></ul></section>') + '</aside>' +
    '</div>';
}

function staffButtons() {
  const box = document.getElementById('lr-staffbtns');
  if (!box) return;
  const ph = phase();
  box.innerHTML = (ph !== 'done' ? '<button type="button" class="btn btn-ghost" data-lr="chat">' + icon(st.chat ? 'lock' : 'message') + (st.chat ? ' Fermer les commentaires' : ' Ouvrir les commentaires') + '</button>' +
    '<button type="button" class="btn btn-ghost" data-lr="end">' + icon('check') + ' Terminer la séance</button>' :
    '<button type="button" class="btn btn-ghost" data-lr="reopen">' + icon('refresh') + ' Rouvrir la séance</button>');
}

function compose() {
  const box = document.getElementById('lr-compose');
  if (!box) return;
  const can = st.staff || (st.open && st.chat);
  const why = !st.open ? (phase() === 'soon' ? 'Les commentaires ouvrent 30 minutes avant le début de la séance.' : 'La séance est terminée : les commentaires sont fermés.') :
    !st.chat ? 'Le professeur a fermé les commentaires pour l’instant.' : '';
  if (!can) { box.innerHTML = '<p class="lr-closed">' + icon('lock') + ' ' + why + '</p>'; return; }
  if (box.querySelector('textarea')) return;   // keep what is being typed
  box.innerHTML = '<form class="lr-form" novalidate><label class="sr-only" for="lr-text">Ton commentaire</label>' +
    '<textarea id="lr-text" class="input" rows="2" maxlength="' + MAX + '" placeholder="' + (st.staff ? 'Écrire aux élèves…' : 'Écris ton commentaire ou ta question…') + '"></textarea>' +
    '<div class="lr-formrow"><small class="muted" id="lr-left">' + MAX + '</small><button type="submit" class="btn btn-accent">' + icon('send') + ' Envoyer</button></div></form>';
}

function item(m) {
  const who = m.staffMsg ? '<b>' + esc(m.who) + '</b> <span class="lr-tag prof">Professeur</span>' :
    st.staff ? '<a href="' + (store.account() && store.account().role === 'admin' ? '#/admin/utilisateur/' + m.userId : '#/prof') + '"><b>' + esc(m.fullName || m.who) + '</b></a>' +
      '<small class="lr-from">' + [m.school, m.city, m.filiere && filiereOf(m.filiere) ? filiereOf(m.filiere).fr : ''].filter(Boolean).map(esc).join(' · ') + '</small>' :
    '<b>' + esc(m.who) + '</b>' + (m.mine ? ' <span class="lr-tag">toi</span>' : '');
  const tags = (m.answered ? '<span class="lr-tag ok">' + icon('check') + ' Répondu</span>' : '') + (m.hidden ? '<span class="lr-tag off">Masqué</span>' : '');
  const acts = st.staff ? '<div class="lr-acts">' +
      '<button type="button" data-lr="pin" data-id="' + m.id + '" data-v="' + (m.pinned ? 0 : 1) + '">' + icon('pin') + (m.pinned ? 'Détacher' : 'Épingler') + '</button>' +
      (m.staffMsg ? '' : '<button type="button" data-lr="answered" data-id="' + m.id + '" data-v="' + (m.answered ? 0 : 1) + '">' + icon('check') + (m.answered ? 'Pas répondu' : 'Répondu') + '</button>') +
      '<button type="button" data-lr="hide" data-id="' + m.id + '" data-v="' + (m.hidden ? 0 : 1) + '">' + icon('eye') + (m.hidden ? 'Afficher' : 'Masquer') + '</button>' +
      '<button type="button" data-lr="remove" data-id="' + m.id + '">' + icon('trash') + 'Supprimer</button></div>' :
    m.mine ? '<div class="lr-acts"><button type="button" data-lr="remove" data-id="' + m.id + '">' + icon('trash') + 'Supprimer</button></div>' : '';
  return '<article class="lr-msg' + (m.staffMsg ? ' prof' : '') + (m.mine ? ' mine' : '') + (m.hidden ? ' off' : '') + (m.answered ? ' done' : '') + (m.id > st.seen && st.seen ? ' lr-new' : '') + '" data-mid="' + m.id + '">' +
    '<span class="lr-av" aria-hidden="true">' + esc(initials(m.staffMsg ? m.who : m.fullName || m.who)) + '</span>' +
    '<div class="lr-body"><div class="lr-who">' + who + '<time>' + hhmm(m.created) + '</time></div><p>' + esc(m.text) + '</p>' + (tags ? '<div class="lr-tags">' + tags + '</div>' : '') + acts + '</div></article>';
}

function drawList() {
  const list = document.getElementById('lr-list'), pin = document.getElementById('lr-pinned');
  if (!list) return;
  const atEnd = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
  let rows = st.list;
  if (st.filter === 'open') rows = rows.filter(function (m) { return !m.answered && !m.staffMsg; });
  const pinned = st.list.filter(function (m) { return m.pinned; });
  pin.hidden = !pinned.length;
  pin.innerHTML = pinned.length ? '<p class="lr-pinlabel">' + icon('pin') + ' Épinglé par le professeur</p>' + pinned.map(item).join('') : '';
  list.innerHTML = rows.length ? rows.map(item).join('') :
    '<p class="lr-empty">' + icon('message') + (st.filter === 'open' ? ' Toutes les questions ont une réponse.' : st.staff ? ' Les commentaires des élèves apparaîtront ici.' : ' Sois le premier à écrire !') + '</p>';
  const c = document.getElementById('lr-count');
  if (c) c.textContent = st.list.length ? st.list.length : '';
  if (atEnd || !st.seen) list.scrollTop = list.scrollHeight;
  const max = st.list.reduce(function (a, m) { return Math.max(a, m.id); }, 0);
  st.seen = max || st.seen || 1;
}

function drawPeople() {
  const box = document.getElementById('lr-people');
  if (!box) return;
  const here = st.people.filter(function (p) { return p.here; });
  const n = document.getElementById('lr-pcount');
  if (n) n.textContent = here.length + ' / ' + st.people.length;
  box.innerHTML = st.people.length ? '<ul>' + st.people.map(function (p) {
    return '<li class="' + (p.here ? 'here' : '') + '"><span class="lr-dot" aria-hidden="true"></span><span><b>' + esc(p.name) + '</b><small>' + [p.school, p.city].filter(Boolean).map(esc).join(' · ') + (p.here ? '' : ' · parti à ' + hhmm(p.last)) + '</small></span></li>';
  }).join('') + '</ul>' : '<p class="small muted">Personne pour l’instant. Les élèves apparaissent quand ils ouvrent cette page.</p>';
}

// ---------------------------------------------------------------- news from the server
function refresh(first) {
  if (!st || !st.root.isConnected) { stop(); return; }
  clearTimeout(st.timer);
  const id = st.id;
  api('GET', '/api/lives/' + id + '/comments').then(function (r) {
    if (!st || st.id !== id || !st.root.isConnected) return;
    if (r.ok) {
      st.list = r.list; st.chat = r.chat; st.open = r.open; st.ended = r.ended;
      if (r.people) st.people = r.people;
      drawList(); compose(); if (st.staff) { staffButtons(); drawPeople(); }
    } else if (first) toast(errorText(r));
    next();
  }, function () { if (st && st.id === id) next(); });
}
function next() {
  if (!st) return;
  clearTimeout(st.timer);
  // every 6 s for the teacher, 8 s for a student, and nothing while the page is hidden
  st.timer = setTimeout(function () { if (!document.hidden) refresh(); else next(); }, st.staff ? 6000 : 8000);
}
document.addEventListener('visibilitychange', function () { if (st && !document.hidden) refresh(); });

// ---------------------------------------------------------------- actions
function bind(root) {
  root.addEventListener('input', function (e) {
    if (e.target.id !== 'lr-text') return;
    const left = document.getElementById('lr-left');
    if (left) left.textContent = MAX - e.target.value.length;
  });
  root.addEventListener('keydown', function (e) {
    // Ctrl/Cmd + Enter sends, Enter alone makes a new line (comfortable on phones)
    if (e.target.id === 'lr-text' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); }
  });
  root.addEventListener('submit', function (e) { if (e.target.closest('.lr-form')) { e.preventDefault(); send(); } });
  root.addEventListener('click', function (e) {
    const el = e.target.closest('[data-lr]');
    if (!el || !st) return;
    const a = el.getAttribute('data-lr'), cid = el.getAttribute('data-id'), v = el.getAttribute('data-v') === '1';
    if (a === 'filter') {
      st.filter = el.getAttribute('data-v');
      const b = root.querySelectorAll('[data-lr="filter"]');
      for (let i = 0; i < b.length; i++) b[i].classList.toggle('on', b[i] === el);
      drawList(); return;
    }
    if (a === 'remove' && !window.confirm('Supprimer ce commentaire ?')) return;
    let body = null, path = '/api/lives/' + st.id + '/comments/' + cid, method = 'PATCH';
    if (a === 'pin') body = { pinned: v };
    else if (a === 'answered') body = { answered: v };
    else if (a === 'hide') body = { hidden: v };
    else if (a === 'remove') body = { remove: true };
    else if (a === 'chat') { method = 'POST'; path = '/api/lives/' + st.id + '/state'; body = { chat: !st.chat }; }
    else if (a === 'end') { if (!window.confirm('Terminer la séance ? Les commentaires seront fermés.')) return; method = 'POST'; path = '/api/lives/' + st.id + '/state'; body = { ended: true }; }
    else if (a === 'reopen') { method = 'POST'; path = '/api/lives/' + st.id + '/state'; body = { ended: false, chat: true }; }
    if (!body) return;
    el.disabled = true;
    api(method, path, body).then(function (r) {
      el.disabled = false;
      if (!r.ok) { toast(errorText(r)); return; }
      if (a === 'end' || a === 'reopen') { const root2 = st.root; st.ended = a === 'end' ? Date.now() : null; root2.innerHTML = shell(); }
      refresh();
    }, function () { el.disabled = false; toast(errorText(netError())); });
  });
}

function send() {
  const ta = document.getElementById('lr-text');
  if (!ta || st.sending) return;
  const text = ta.value.trim();
  if (!text) { ta.focus(); return; }
  st.sending = true;
  const btn = st.root.querySelector('.lr-form [type="submit"]');
  if (btn) btn.disabled = true;
  api('POST', '/api/lives/' + st.id + '/comments', { text: text }).then(function (r) {
    st.sending = false;
    if (btn) btn.disabled = false;
    if (!r.ok) { toast(r.error === 'chat_closed' ? 'Les commentaires sont fermés pour l’instant.' : errorText(r)); return; }
    ta.value = '';
    const left = document.getElementById('lr-left');
    if (left) left.textContent = MAX;
    const list = document.getElementById('lr-list');
    if (list) list.scrollTop = list.scrollHeight;
    refresh();
  }, function () { st.sending = false; if (btn) btn.disabled = false; toast(errorText(netError())); });
}
