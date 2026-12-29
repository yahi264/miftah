// Défis: a student sends 5 questions on a chapter to classmates (a code, a link, or their Miftah class).
// Others see the player as "Prénom N." or, if they chose it, "Élève anonyme" with only their class (#/defis, privacy card).
// Pages: #/defis (hub) and #/defi/:code (play, then results and the board).
import * as store from './store.js';
import { BOOKS, getBook } from './data/books.js';
import { api, errorText } from './api.js';
import { filiereOf } from './profile.js';
import { esc, view, toast } from './ui.js';
import { icon } from './icons.js';

function loading() { return '<div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Un instant…</p></div>'; }
function who(n) {
  const f = n.filiere ? filiereOf(n.filiere) : null;
  const cls = n.cls || (f ? f.fr : '');
  return esc(n.name) + (cls ? ' <small>· ' + esc(cls) + '</small>' : '');
}
function shuffle(a) { for (let j = a.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); const t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
function link(code) { return location.origin + location.pathname + '#/defi/' + code; }
function bookTitle(id) { const b = getBook(id); return b ? b.title : ''; }

// ---------------------------------------------------------------- hub
export function duelsView() {
  return {
    title: 'Défis',
    html: view([
      '<section class="dl-hero"><span class="dl-hico">' + icon('duel') + '</span><div><h1>Défis entre élèves</h1>' +
        '<p>Choisis un chapitre : Miftah prépare 5 questions. Envoie le code à tes camarades et comparez vos scores.</p></div></section>',
      '<div id="dl-box">' + loading() + '</div>'
    ]),
    after: function () { drawHub(document.getElementById('dl-box')); }
  };
}

function drawHub(box) {
  if (!box) return;
  Promise.all([api('GET', '/api/my/duels'), api('GET', '/api/me/privacy')]).then(function (rs) {
    const d = rs[0], pv = rs[1];
    if (!d.ok) { box.innerHTML = '<div class="card center"><p>' + esc(errorText(d)) + '</p><button type="button" class="btn" data-dl="retry">' + icon('refresh') + ' Réessayer</button></div>'; bind(box); return; }
    const books = BOOKS.filter(function (b) { return b.available; });
    const cur = store.settings().book && getBook(store.settings().book) ? store.settings().book : books[0].id;
    const row = function (x, kind) {
      const done = x.myscore !== null && x.myscore !== undefined;
      return '<a class="dl-row' + (kind === 'classe' && !done ? ' new' : '') + '" href="#/defi/' + esc(x.code) + '"><span class="dl-rico">' + icon(done ? 'check-circle' : 'duel') + '</span>' +
        '<span class="dl-rx"><b>' + esc(x.title) + '</b><small>' + esc(bookTitle(x.book)) + ' · par ' + esc(x.by) + ' · ' + x.players + ' joueur' + (x.players > 1 ? 's' : '') + '</small></span>' +
        '<span class="dl-rs">' + (done ? x.myscore + ' pts' : 'Jouer') + '</span></a>';
    };
    const list = function (title, items, kind, empty) {
      return '<section class="card dl-list"><h2>' + title + '</h2>' + (items.length ? items.map(function (x) { return row(x, kind); }).join('') : '<p class="muted small">' + empty + '</p>') + '</section>';
    };
    box.innerHTML =
      '<div class="dl-cols">' +
      '<section class="card dl-make"><h2>' + icon('sparkles') + ' Créer un défi</h2>' +
        '<label class="ac-field"><span>Œuvre</span><select class="input" id="dl-book">' + books.map(function (b) { return '<option value="' + b.id + '"' + (b.id === cur ? ' selected' : '') + '>' + esc(b.title) + '</option>'; }).join('') + '</select></label>' +
        '<label class="ac-field"><span id="dl-unit">Chapitre</span><select class="input" id="dl-ch"></select></label>' +
        (d.classes.length ? '<label class="ac-field"><span>Publier aussi dans ma classe</span><select class="input" id="dl-class"><option value="">Non, seulement avec le code</option>' +
          d.classes.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select></label>' : '') +
        '<button type="button" class="btn btn-gold btn-lg dl-go" data-dl="make">' + icon('duel') + ' Créer le défi</button></section>' +
      '<section class="card dl-join"><h2>' + icon('key') + ' J’ai un code</h2><p class="small muted">Un camarade t’a envoyé un code de défi ?</p>' +
        '<div class="dl-code"><input class="input" id="dl-code" maxlength="8" size="8" placeholder="Ex. : K7P2QX" autocomplete="off" aria-label="Code du défi"><button type="button" class="btn" data-dl="join">Jouer</button></div>' +
        privacyCard(pv) + '</section>' +
      '</div>' +
      (d.classes.length ? list('Les défis de ma classe', d.classe, 'classe', 'Pas encore de défi dans ta classe : lance le premier !') : '') +
      list('Mes défis', d.mine, 'mine', 'Tu n’as pas encore créé de défi.') +
      (d.played.length ? list('Défis joués', d.played, 'played', '') : '');
    fillChapters(box);
    bind(box);
  });
}

function privacyCard(pv) {
  const hide = !!(pv && pv.hideName), as = pv && pv.as ? pv.as : { name: '' };
  return '<div class="dl-priv"><h3>' + icon(hide ? 'eye-off' : 'eye') + ' Comment les autres te voient</h3>' +
    '<label class="dl-opt"><input type="radio" name="dl-hide" value="0"' + (hide ? '' : ' checked') + '><span><b>Afficher mon prénom</b><small>Ex. : ' + esc(hide ? 'Salma B.' : as.name) + ' · ta classe</small></span></label>' +
    '<label class="dl-opt"><input type="radio" name="dl-hide" value="1"' + (hide ? ' checked' : '') + '><span><b>Cacher mon nom</b><small>« Élève anonyme » · seulement ta classe</small></span></label>' +
    '<p class="small muted">Ton e-mail, ton lycée et ta ville ne sont jamais montrés aux autres élèves.</p></div>';
}

function fillChapters(box) {
  const b = getBook(box.querySelector('#dl-book').value), sel = box.querySelector('#dl-ch');
  box.querySelector('#dl-unit').textContent = b.unitLabel;
  sel.innerHTML = b.chapters.filter(function (c) { return (c.quiz || []).length >= 3; }).map(function (c) {
    return '<option value="' + c.n + '">' + c.n + '. ' + esc(c.title) + '</option>';
  }).join('');
}

function bind(box) {
  if (box.getAttribute('data-bound')) return;
  box.setAttribute('data-bound', '1');
  box.addEventListener('change', function (ev) {
    if (ev.target.id === 'dl-book') fillChapters(box);
    if (ev.target.name === 'dl-hide') {
      api('POST', '/api/me/privacy', { hideName: ev.target.value === '1' }).then(function (r) {
        if (!r.ok) { toast(errorText(r)); return; }
        toast(r.hideName ? 'Ton nom est caché : les autres voient « Élève anonyme » et ta classe.' : 'Les autres voient ton prénom : ' + r.as.name + '.');
      });
    }
  });
  box.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.id === 'dl-code') join(box); });
  box.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-dl]');
    if (!el) return;
    const a = el.getAttribute('data-dl');
    if (a === 'retry') { box.innerHTML = loading(); box.removeAttribute('data-bound'); drawHub(box); }
    else if (a === 'join') join(box);
    else if (a === 'make') make(box, el);
  });
}
function join(box) {
  const c = box.querySelector('#dl-code').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (c.length < 4) { toast('Écris le code du défi.'); return; }
  location.hash = '#/defi/' + c;
}
function make(box, btn) {
  const b = getBook(box.querySelector('#dl-book').value), n = parseInt(box.querySelector('#dl-ch').value, 10);
  const c = b && b.chapters[n - 1];
  if (!c || (c.quiz || []).length < 3) { toast('Choisis un chapitre.'); return; }
  const items = shuffle(c.quiz.slice()).slice(0, 5).map(function (q) { return { q: q.q, o: q.o, r: q.a, why: q.why || '' }; });
  const cls = box.querySelector('#dl-class');
  btn.disabled = true;
  api('POST', '/api/duels', { book: b.id, ch: n, title: b.unitLabel + ' ' + n + ' · ' + c.title, items: items, classId: cls && cls.value ? +cls.value : null }).then(function (r) {
    btn.disabled = false;
    if (!r.ok) { toast(errorText(r)); return; }
    toast('Défi créé ! Joue-le, puis envoie le code à tes camarades.');
    location.hash = '#/defi/' + r.code;
  });
}

// ---------------------------------------------------------------- play
export function duelView(code) {
  return {
    title: 'Défi',
    html: view(['<div id="dp-box">' + loading() + '</div>']),
    after: function () { load(document.getElementById('dp-box'), code); }
  };
}

function load(box, code) {
  api('GET', '/api/duels/' + encodeURIComponent(code)).then(function (r) {
    if (!box.isConnected) return;
    if (!r.ok) {
      box.innerHTML = '<div class="card center"><h1>' + (r.error === 'not_found' ? 'Défi introuvable' : 'Impossible d’ouvrir le défi') + '</h1><p class="muted">' +
        (r.error === 'not_found' ? 'Vérifie le code avec ton camarade.' : esc(errorText(r))) + '</p><a class="btn" href="#/defis">Les défis</a></div>';
      return;
    }
    const d = r.duel;
    if (d.played) { results(box, d, { score: d.played.score, total: d.played.total, items: d.items, board: r.board }, null); return; }
    box.innerHTML = '<section class="card dp-intro"><span class="dl-hico">' + icon('duel') + '</span><small>' + esc(bookTitle(d.book)) + '</small><h1>' + esc(d.title) + '</h1>' +
      '<p>Défi lancé par <b>' + who(d.by) + '</b>. ' + d.items.length + ' questions, un seul essai compte.</p>' +
      (r.board.length ? '<p class="small muted">' + r.board.length + ' élève' + (r.board.length > 1 ? 's ont' : ' a') + ' déjà joué.</p>' : '') +
      '<button type="button" class="btn btn-gold btn-lg" id="dp-start">' + icon('play') + ' Commencer</button>' + shareBtn(d) + '</section>';
    box.querySelector('#dp-start').addEventListener('click', function () { play(box, d); });
    bindShare(box, d);
  });
}

function shareBtn(d) { return '<button type="button" class="btn btn-ghost dp-share" data-share="' + esc(d.code) + '">' + icon('share') + ' Envoyer le défi <b>' + esc(d.code) + '</b></button>'; }
function bindShare(box, d) {
  const b = box.querySelector('[data-share]');
  if (!b) return;
  b.addEventListener('click', function () {
    const url = link(d.code), text = 'Je te lance un défi sur Miftah : ' + d.title + '. Code ' + d.code;
    if (navigator.share) { navigator.share({ title: 'Défi Miftah', text: text, url: url }).catch(function () { /* closed */ }); return; }
    const done = function () { toast('Lien copié : colle-le dans ta conversation.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text + ' ' + url).then(done, function () { toast('Code du défi : ' + d.code); });
    else toast('Code du défi : ' + d.code);
  });
}

function mixOrder(n) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function play(box, d) {
  const answers = [], t0 = Date.now();
  let i = 0;
  function step() {
    const it = d.items[i];
    box.innerHTML = '<section class="card dp-q"><div class="dp-top"><span>Question ' + (i + 1) + ' / ' + d.items.length + '</span>' +
      '<span class="dp-bar"><i style="transform:scaleX(' + (i / d.items.length) + ')"></i></span></div><h2>' + esc(it.q) + '</h2><div class="dp-opts">' +
      // shown in a new order (in the chapter data the answer is most often the 2nd); data-o keeps the data index sent to the server
      mixOrder(it.o.length).map(function (j, k) { return '<button type="button" class="lp-opt" data-o="' + j + '"><span>' + 'ABCD'.charAt(k) + '</span>' + esc(it.o[j]) + '</button>'; }).join('') + '</div></section>';
    const opts = box.querySelectorAll('[data-o]');
    for (let k = 0; k < opts.length; k++) opts[k].addEventListener('click', function () {
      answers.push(+this.getAttribute('data-o'));
      i++;
      if (i < d.items.length) step(); else finish();
    });
  }
  function finish() {
    box.innerHTML = loading();
    api('POST', '/api/duels/' + encodeURIComponent(d.code) + '/play', { answers: answers, ms: Date.now() - t0 }).then(function (r) {
      if (!r.ok) { box.innerHTML = '<div class="card center"><p>' + esc(errorText(r)) + '</p><a class="btn" href="#/defis">Les défis</a></div>'; return; }
      results(box, d, r, answers);
    });
  }
  step();
}

function results(box, d, r, answers) {
  const pct = r.total ? r.score / r.total : 0;
  const msg = pct === 1 ? 'Parfait !' : pct >= 0.6 ? 'Bien joué !' : 'Continue à réviser ce chapitre !';
  box.innerHTML = '<section class="card dp-res"><span class="dp-score"><b>' + r.score + '</b>/' + r.total + '</span><h1>' + msg + '</h1><p class="muted">' + esc(d.title) + '</p>' +
      shareBtn(d) + '<a class="btn btn-ghost" href="#/livre/' + esc(d.book) + '/chapitre/' + d.ch + '">' + icon('book-open') + ' Revoir le chapitre</a></section>' +
    '<section class="card dl-list"><h2>' + icon('trophy') + ' Le classement</h2>' + (r.board.length ? '<ol class="dp-board">' + r.board.map(function (p, k) {
      return '<li class="' + (p.me ? 'me' : '') + '"><span class="dp-rank">' + (k + 1) + '</span><span class="dp-who">' + who(p) + (p.me ? ' <em>(toi)</em>' : '') + '</span><span class="dp-pts">' + p.score + '/' + p.total + '<small>' + p.s + ' s</small></span></li>';
    }).join('') + '</ol>' : '<p class="muted small">Personne n’a encore joué.</p>') + '</section>' +
    '<section class="card dl-list"><h2>' + icon('check') + ' La correction</h2>' + r.items.map(function (it, k) {
      const mine = answers ? answers[k] : null;
      return '<div class="dp-cor"><b>' + (k + 1) + '. ' + esc(it.q) + '</b><p>' + icon('check-circle') + ' ' + esc(it.o[it.r]) +
        (mine !== null && mine !== undefined && mine !== it.r ? ' <span class="dp-ko">(tu as répondu : ' + esc(it.o[mine]) + ')</span>' : '') + '</p>' +
        (it.why ? '<p class="small muted">' + esc(it.why) + '</p>' : '') + '</div>';
    }).join('') + '</section>';
  bindShare(box, d);
}
