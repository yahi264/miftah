// « Pause jeu » (#/jeux, #/jeux/:game): three short games for a student who wants a break, built only on Miftah's
// checked data, so nothing is made up:
//  - Qui suis-je ? : a character behind five clues (charmap links and first chapter, the card in books.js, the memo tip);
//  - Sprint 60 secondes : vrai / faux made from the chapter quizzes (a question and one of its options);
//  - Chasse à la figure : our own sentences in data/figures-jeu.js, the four options from FIGURES (method.js).
// The first two ask only about the chapters the student has read (unless « Toute l'œuvre »), so nothing is spoiled.
import * as store from './store.js';
import { esc, view, section, showAr } from './ui.js';
import { icon } from './icons.js';
import { BOOKS, getBook } from './data/books.js';
import { FIGURES } from './data/method.js';
import { FIG_SENTENCES, NEAR } from './data/figures-jeu.js';
import { TIPS } from './data/memo-tips.js';
import { charFacts } from './charmap.js';
import { playSfx, buzz, motionOK } from './wordgame.js';
import { scope } from './study.js';

const GAMES = [
  { id: 'qui', ico: 'mask', t: 'Qui suis-je ?', ar: 'من أنا؟', book: true, time: '3 min',
    d: 'Un personnage se cache derrière cinq indices. Trouve-le avec le moins d’indices possible.',
    learn: 'les personnages, leurs liens et leur rôle' },
  { id: 'sprint', ico: 'bolt', t: 'Sprint 60 secondes', ar: 'سباق 60 ثانية', book: true, time: '1 min',
    d: 'Vrai ou faux, le plus vite possible. Les bonnes réponses d’affilée multiplient tes points.',
    learn: 'ce qui se passe dans chaque chapitre' },
  { id: 'figures', ico: 'sparkles', t: 'Chasse à la figure', ar: 'صيد الصور البلاغية', book: false, time: '3 min',
    d: 'Une phrase, quatre figures de style : touche la bonne avant la fin du temps.',
    learn: 'les figures de style et leur effet' }
];
const ROUNDS_QUI = 6, ROUNDS_FIG = 10, SPRINT_MS = 60000, FIG_MS = 15000;
// what a card or a link may tell about the end of the story: left out when the student has not read it all
const SPOIL = /se tue|divorce|(2e|seconde) épouse|dispara|retrouvée|reconna[iî]t pas|redingote|la mort d|meurt\b|mourir avec|mort de la fin|à la fin|annonce son retour|\(?ch\. [IVXL]+\)?|chapitre [IVXL]+/i;
const KIND = { famille: 'Un lien de famille m’unit', amour: 'Un lien d’amour ou d’amitié m’unit', conflit: 'Un conflit m’oppose',
  pouvoir: 'Un lien d’autorité m’unit', lien: 'Un lien m’unit' };
// « à » + a name: au fqih, aux gardes, à la foule, à l’huissier, à Créon
function toName(n) {
  if (/^Le /.test(n)) return 'au ' + n.slice(3);
  if (/^Les /.test(n)) return 'aux ' + n.slice(4);
  if (/^(La|Sa) /.test(n)) return 'à ' + n.charAt(0).toLowerCase() + n.slice(1);
  if (/^L[’']/.test(n)) return 'à l’' + n.slice(2);
  return 'à ' + n;
}

const P = { book: null, all: false }; // the choices of the page
let S = null;                          // the game being played
let timer = null;

// ---------------------------------------------------------------- helpers
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function gameOf(id) { for (let i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i]; return null; }
function books() { return BOOKS.filter(function (b) { return b.available && b.chapters && b.chapters.length; }); }
function unit(b) { return b.unitLabel === 'Partie' ? 'partie' : 'chapitre'; }
// the chapters read, or the last chapter of the contrôle (the class has seen it: no spoiler)
function readMax(b) {
  const sc = scope(b.id);
  let n = sc ? sc[sc.length - 1] : 0;
  for (let i = 1; i <= b.chapters.length; i++) if (store.isRead(b.id, i)) n = i;
  const last = store.last();
  if (last && last.book === b.id) n = Math.max(n, +last.ch || 0);
  return Math.min(n, b.chapters.length);
}
// the last chapter a game may ask about, and whether that is only a part of the work
function maxCh(b) { const n = readMax(b); return P.all || !n ? b.chapters.length : n; }
function partial(b) { return maxCh(b) < b.chapters.length; }
function setBook(id) {
  const b = getBook(id);
  P.book = b && b.available ? b.id : (books()[0] || BOOKS[0]).id;
}
function curB() { return getBook(P.book); }
function fmt(n) { return String(Math.round(n)); }
function stop() {
  if (timer) clearInterval(timer);
  timer = null;
  document.body.classList.remove('in-game');
}
function root() { return document.getElementById('gm-root'); }

// a character's own name is hidden in their clues (« … »), titles such as Lalla or Sidi are kept
function redact(text, name) {
  const words = String(name).replace(/[()’'.,]/g, ' ').split(/\s+/).filter(function (w) {
    return w.length > 2 && !/^(lalla|sidi|moulay|les|le|la|sa|son|ses|et|des|el|si|une?)$/i.test(w);
  });
  let t = String(text);
  words.forEach(function (w) {
    const re = new RegExp('(^|[^A-Za-zÀ-ÿŒœ])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=[^A-Za-zÀ-ÿŒœ]|$)', 'gi');
    t = t.replace(re, '$1…');
  });
  return t;
}
// the card in books.js, cut before anything that would spoil the end when the student has not read it
function safeRole(role, part) {
  let t = String(role || '').replace(/\s*\((ch|chapitre)\.? [IVXL]+\)/gi, '');
  if (!part) return t;
  t = t.split(/;\s*/)[0];
  const first = t.match(/^[^.!?]*[.!?]?/);
  t = first ? first[0] : t;
  if (SPOIL.test(t)) t = t.split(/\s*[:,]\s*/)[0];
  return SPOIL.test(t) ? '' : t.replace(/[\s:,]+$/, '').replace(/([^.!?])$/, '$1.');
}

// ---------------------------------------------------------------- Qui suis-je ?
function quiData(b) {
  const max = maxCh(b), part = partial(b);
  const tips = (TIPS[b.id] && TIPS[b.id].persos) || {};
  const cast = charFacts(b).filter(function (c) { return c.first <= max; });
  const seen = {};
  cast.forEach(function (c) { seen[c.id] = 1; });
  const rounds = [];
  shuffle(cast).forEach(function (c) {
    if (rounds.length >= ROUNDS_QUI) return;
    const card = (b.personnages || []).filter(function (p) { return p.nom === c.name; })[0];
    const role = card ? redact(safeRole(card.role, part), c.name) : '';
    let tip = tips[c.name] ? tips[c.name][0] : '';
    if (part) tip = '';
    tip = tip ? redact(tip.replace(/\s*\((ch|chapitre)\.? [IVXL]+\)/gi, ''), c.name) : '';
    const links = c.links.filter(function (l) { return seen[l.otherId] && (!part || !SPOIL.test(l.label)); });
    const order = shuffle(links.filter(function (l) { return l.kind !== 'famille'; })).concat(shuffle(links.filter(function (l) { return l.kind === 'famille'; })));
    const tail = [];
    if (role) tail.push({ k: 'Mon portrait', t: role });
    if (tip) tail.push({ k: 'Pour me retenir', t: tip });
    const clues = [{ k: 'Quand ?', t: 'On me croise ' + (unit(b) === 'partie' ? (c.first <= 1 ? 'dès la partie 1.' : 'à la partie ' + c.first + '.') : (c.first <= 1 ? 'dès le chapitre 1.' : 'au chapitre ' + c.first + '.')) }];
    order.slice(0, Math.max(1, 4 - tail.length)).forEach(function (l) {
      clues.push({ k: 'Un lien', t: (KIND[l.kind] || KIND.lien) + ' ' + toName(l.other) + ' (« ' + l.label + ' »).' });
    });
    const all = clues.concat(tail).slice(0, 5);
    if (all.length >= 3) rounds.push({ c: c, clues: all, role: card ? safeRole(card.role, part) : '' });
  });
  return { cast: cast, rounds: rounds };
}
function quiOptions(r, cast) {
  const others = shuffle(cast.filter(function (c) { return c.id !== r.c.id; })).slice(0, 3);
  return shuffle([r.c].concat(others)).map(function (c) { return c.name; });
}
function quiPts() { const r = S.rounds[S.i]; return 10 * (r.clues.length + 1 - S.shown); }
function quiHtml() {
  const r = S.rounds[S.i], done = S.res !== null;
  return topBar(S.i + 1, S.rounds.length) +
    '<div class="card gm-card">' +
      '<p class="gm-kicker">' + icon('mask') + ' Qui suis-je ? <span>' + (done ? '' : quiPts() + ' points en jeu') + '</span></p>' +
      '<ol class="gm-clues">' + r.clues.slice(0, done ? r.clues.length : S.shown).map(function (c, i) {
        return '<li class="' + (i === S.shown - 1 && !done ? 'new' : '') + '"><small>' + esc(c.k) + '</small>' + esc(c.t) + '</li>';
      }).join('') + '</ol>' +
      (!done && S.shown < r.clues.length ? '<button type="button" class="btn btn-ghost btn-sm gm-more" data-gm="clue">' + icon('bulb') + ' Encore un indice (−10)</button>' : '') +
    '</div>' +
    '<div class="wg-opts gm-opts">' + S.opts.map(function (name, i) {
      const cls = S.out[i] === 'right' ? ' right' : S.out[i] === 'wrong' ? ' wrong' : '';
      return '<button type="button" class="wg-opt' + cls + '" data-gm="qopt" data-i="' + i + '"' + (done || S.out[i] ? ' disabled' : '') + '><span class="k"><b>' + (i + 1) + '</b></span><span class="t">' + esc(name) + '</span></button>';
    }).join('') + '</div>' +
    (done ? '<div class="card gm-fb ' + (S.res ? 'ok' : 'ko') + '" role="status"><p><b>' + (S.res ? 'Bravo, +' + S.got + ' points !' : 'C’était…') + '</b> ' +
      esc(r.c.name) + (r.role ? ' : ' + esc(r.role) : '') + '</p>' +
      '<button type="button" class="btn" data-gm="next">' + (S.i + 1 < S.rounds.length ? 'Personnage suivant' : 'Voir mon score') + ' ' + icon('arrow') + '</button></div>' : '');
}
function quiAnswer(i) {
  const r = S.rounds[S.i];
  if (S.res !== null || S.out[i]) return;
  if (S.opts[i] === r.c.name) {
    S.out[i] = 'right'; S.got = Math.max(10, quiPts()); S.score += S.got; S.right++; S.res = true;
    feedback(true);
  } else {
    S.out[i] = 'wrong'; S.wrong++;
    feedback(false);
    if (S.wrong >= 2 || S.shown >= r.clues.length) {
      S.res = false;
      S.opts.forEach(function (n, k) { if (n === r.c.name) S.out[k] = 'right'; });
      S.miss.push({ a: r.c.name, b: r.role || r.clues[r.clues.length - 1].t });
    } else S.shown++;
  }
  draw();
}

// ---------------------------------------------------------------- Sprint 60 secondes
function sprintPool(b) {
  const max = maxCh(b), out = [];
  const ALL = /^(toutes?|tous|les deux|aucune?|aucun de)\b/i;
  b.chapters.forEach(function (c) {
    if (c.n > max) return;
    (c.quiz || []).forEach(function (q) {
      if (!q || !q.o || q.o.length < 2 || typeof q.a !== 'number' || !q.o[q.a] || ALL.test(q.o[q.a])) return;
      const wrong = q.o.filter(function (o, i) { return i !== q.a && !ALL.test(o); });
      if (wrong.length) out.push({ n: c.n, q: q.q, right: q.o[q.a], wrong: wrong, why: q.why || '' });
    });
  });
  return out;
}
function sprintNext() {
  if (!S.queue.length) S.queue = shuffle(S.pool);
  const it = S.queue.shift();
  const truth = Math.random() < 0.5;
  S.item = { it: it, truth: truth, prop: truth ? it.right : pick(it.wrong) };
  S.fb = null; S.lock = false;
}
function sprintMult() { return Math.min(4, 1 + Math.floor(S.streak / 3)); }
function sprintHtml() {
  const x = S.item, b = S.b;
  return '<div class="gm-top"><span class="gm-clock" id="gm-clock">' + Math.ceil(S.left / 1000) + ' s</span>' +
      '<span class="gm-bar"><i id="gm-bar" style="transform:scaleX(' + Math.max(0, S.left / SPRINT_MS).toFixed(3) + ')"></i></span>' +
      '<span class="gm-score"><b>' + fmt(S.score) + '</b> pts</span>' +
      '<button type="button" class="gm-quit" data-gm="quit" aria-label="Arrêter la partie">' + icon('close') + '</button></div>' +
    '<p class="gm-mult' + (S.streak >= 3 ? ' on' : '') + '">' + icon('flame') + ' ×' + sprintMult() + (S.streak ? ' · ' + S.streak + ' de suite' : '') + '</p>' +
    '<div class="card gm-card gm-sp' + (S.fb ? ' ' + S.fb : '') + '">' +
      '<p class="gm-kicker">' + esc((b.unitLabel === 'Partie' ? 'Partie ' : 'Chapitre ') + x.it.n) + '</p>' +
      '<p class="gm-q">' + esc(x.it.q) + '</p>' +
      '<p class="gm-prop">« ' + esc(x.prop) + ' »</p>' +
      (S.fb === 'ko' ? '<p class="gm-corr" role="status">' + (x.truth ? 'C’était vrai.' : 'C’était faux. Bonne réponse : « ' + esc(x.it.right) + ' »') + '</p>' : '') +
    '</div>' +
    '<div class="gm-vf"><button type="button" class="gm-v" data-gm="vf" data-v="1"' + (S.lock ? ' disabled' : '') + '>' + icon('check') + ' Vrai</button>' +
      '<button type="button" class="gm-f" data-gm="vf" data-v="0"' + (S.lock ? ' disabled' : '') + '>' + icon('close') + ' Faux</button></div>';
}
function sprintAnswer(v) {
  if (S.lock || S.over) return;
  const x = S.item, ok = (v === 1) === x.truth;
  S.lock = true; S.total++;
  const run = S; // a timer of a game that was stopped does nothing
  if (ok) {
    S.streak++; S.right++; S.score += 10 * sprintMult(); S.fb = 'ok';
    feedback(true); draw();
    setTimeout(function () { if (S === run && !S.over) { sprintNext(); draw(); } }, 320);
  } else {
    S.streak = 0; S.fb = 'ko'; S.hold = true;
    S.miss.push({ a: x.it.q, b: x.it.right + (x.it.why ? ' · ' + x.it.why : '') });
    feedback(false); draw();
    setTimeout(function () { if (S === run && !S.over) { S.hold = false; sprintNext(); draw(); } }, 1700);
  }
}

// ---------------------------------------------------------------- Chasse à la figure
function figRounds() {
  const pool = shuffle(FIG_SENTENCES), out = [];
  // never the same figure twice in a row
  while (out.length < ROUNDS_FIG && pool.length) {
    let k = 0;
    while (k < pool.length && out.length && pool[k].f === out[out.length - 1].f) k++;
    if (k >= pool.length) k = 0;
    out.push(pool.splice(k, 1)[0]);
  }
  return out.map(function (s) {
    const near = NEAR[s.f] || [];
    const others = shuffle(FIGURES.filter(function (f) { return f.nom !== s.f && near.indexOf(f.nom) === -1; })).slice(0, 3);
    return { s: s, opts: shuffle([s.f].concat(others.map(function (f) { return f.nom; }))) };
  });
}
function figInfo(nom) { for (let i = 0; i < FIGURES.length; i++) if (FIGURES[i].nom === nom) return FIGURES[i]; return null; }
function figHtml() {
  const r = S.rounds[S.i], done = S.res !== null, info = figInfo(r.s.f);
  return topBar(S.i + 1, S.rounds.length, true) +
    '<div class="card gm-card">' +
      '<p class="gm-kicker">' + icon('sparkles') + ' Quelle figure de style ?</p>' +
      '<p class="gm-sent">« ' + esc(r.s.s) + ' »</p>' +
    '</div>' +
    '<div class="wg-opts gm-opts">' + r.opts.map(function (o, i) {
      const cls = done && o === r.s.f ? ' right' : S.out[i] === 'wrong' ? ' wrong' : '';
      return '<button type="button" class="wg-opt' + cls + '" data-gm="fopt" data-i="' + i + '"' + (done ? ' disabled' : '') + '><span class="k"><b>' + (i + 1) + '</b></span><span class="t">' + esc(o) + '</span></button>';
    }).join('') + '</div>' +
    (done ? '<div class="card gm-fb ' + (S.res ? 'ok' : 'ko') + '" role="status"><p><b>' + (S.res ? 'Oui, +' + S.got + ' points !' : S.late ? 'Temps écoulé : c’était une ' + esc(r.s.f.toLowerCase()) + '.' : 'Non : c’est une ' + esc(r.s.f.toLowerCase()) + '.') + '</b> ' + esc(r.s.why) + '</p>' +
      (info ? '<p class="small"><b>Effet :</b> elle ' + esc(info.effet) + (showAr() && info.ar ? ' <span lang="ar" dir="rtl">(' + esc(info.ar) + ')</span>' : '') + '</p>' : '') +
      '<button type="button" class="btn" data-gm="next">' + (S.i + 1 < S.rounds.length ? 'Phrase suivante' : 'Voir mon score') + ' ' + icon('arrow') + '</button></div>' : '');
}
function figAnswer(i) {
  const r = S.rounds[S.i];
  if (S.res !== null) return;
  if (i >= 0 && r.opts[i] === r.s.f) {
    S.got = 10 + Math.ceil(Math.max(0, S.left) / 1000); S.score += S.got; S.right++; S.res = true;
    feedback(true);
  } else {
    if (i >= 0) S.out[i] = 'wrong';
    S.late = i < 0; S.res = false;
    S.miss.push({ a: '« ' + r.s.s + ' »', b: r.s.f + ' · ' + r.s.why });
    feedback(false);
  }
  draw();
}

// ---------------------------------------------------------------- shared game parts
function topBar(n, total, clock) {
  return '<div class="gm-top"><span class="gm-step">' + n + ' / ' + total + '</span>' +
    (clock ? '<span class="gm-bar"><i id="gm-bar" style="transform:scaleX(' + Math.max(0, S.left / FIG_MS).toFixed(3) + ')"></i></span>' : '<span class="gm-dots">' +
      S.rounds.map(function (r, i) { return '<i class="' + (i < S.i ? 'd' : i === S.i ? 'c' : '') + '"></i>'; }).join('') + '</span>') +
    '<span class="gm-score"><b>' + fmt(S.score) + '</b> pts</span>' +
    '<button type="button" class="gm-quit" data-gm="quit" aria-label="Arrêter la partie">' + icon('close') + '</button></div>';
}
function feedback(ok) {
  playSfx(ok ? 'ok' : 'ko');
  buzz(ok);
}
function draw() {
  const el = root();
  if (!el || !S) return;
  el.innerHTML = S.over ? endHtml() : S.g === 'qui' ? quiHtml() : S.g === 'sprint' ? sprintHtml() : figHtml();
  if (!S.over) {
    const fb = el.querySelector('.gm-fb');
    if (fb && fb.scrollIntoView) {
      const r = fb.getBoundingClientRect();
      if (r.bottom > (window.innerHeight || 600) - 70) fb.scrollIntoView({ block: 'end', behavior: motionOK() ? 'smooth' : 'auto' });
    }
  }
}
function startClock() {
  if (timer) clearInterval(timer);
  S.t = Date.now();
  timer = setInterval(function () {
    if (!S || S.over) { stop(); return; }
    const now = Date.now(), dt = Math.min(250, now - S.t);
    S.t = now;
    // the clock stops while the page is hidden, while a mistake is explained and once a figure is answered
    if (document.hidden || S.hold || (S.g === 'figures' && S.res !== null)) return;
    S.left -= dt;
    const total = S.g === 'sprint' ? SPRINT_MS : FIG_MS;
    const bar = document.getElementById('gm-bar'), clock = document.getElementById('gm-clock');
    if (bar) bar.style.transform = 'scaleX(' + Math.max(0, S.left / total).toFixed(3) + ')';
    if (clock) { clock.textContent = Math.max(0, Math.ceil(S.left / 1000)) + ' s'; if (S.left < 10000) clock.className = 'gm-clock late'; }
    if (S.left <= 0) {
      if (S.g === 'sprint') finish();
      else figAnswer(-1);
    }
  }, 100);
}
function start(id) {
  const b = curB();
  stop();
  S = { g: id, b: b, i: 0, score: 0, right: 0, total: 0, miss: [], over: false, res: null, out: {}, shown: 1, wrong: 0, got: 0 };
  if (id === 'qui') {
    const d = quiData(b);
    S.rounds = d.rounds; S.cast = d.cast; S.opts = quiOptions(S.rounds[0], S.cast);
  } else if (id === 'sprint') {
    S.pool = sprintPool(b); S.queue = shuffle(S.pool); S.left = SPRINT_MS; S.streak = 0;
    sprintNext();
  } else {
    S.rounds = figRounds(); S.left = FIG_MS;
  }
  document.body.classList.add('in-game');
  draw();
  if (id !== 'qui') startClock();
  const el = root();
  if (el && el.scrollIntoView) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + (window.pageYOffset || 0) - 70));
}
function next() {
  if (S.i + 1 >= S.rounds.length) { finish(); return; }
  S.i++; S.res = null; S.out = {}; S.shown = 1; S.wrong = 0; S.got = 0; S.late = false;
  if (S.g === 'qui') S.opts = quiOptions(S.rounds[S.i], S.cast);
  if (S.g === 'figures') S.left = FIG_MS;
  draw();
}
function finish() {
  if (!S || S.over) return;
  S.over = true;
  if (timer) clearInterval(timer);
  timer = null;
  document.body.classList.remove('in-game');
  if (S.g !== 'sprint') S.total = S.rounds.length;
  S.best = store.addGameScore(S.g, S.score);
  if (S.right) store.addXp(Math.min(40, S.right * 3));
  playSfx('end');
  draw();
  window.scrollTo(0, 0);
}
function endHtml() {
  const g = gameOf(S.g), rec = store.gameRecord(S.g);
  const line = S.g === 'sprint' ? S.right + ' bonne' + (S.right > 1 ? 's' : '') + ' réponse' + (S.right > 1 ? 's' : '') + ' sur ' + S.total :
    S.right + ' sur ' + S.total + (S.g === 'qui' ? ' personnages trouvés' : ' figures trouvées');
  return '<div class="card gm-end">' +
      '<span class="gm-end-ico">' + icon(S.best && S.score ? 'trophy' : g.ico) + '</span>' +
      '<p class="gm-kicker">' + esc(g.t) + '</p>' +
      '<p class="gm-big"><b>' + fmt(S.score) + '</b> points</p>' +
      '<p>' + line + '</p>' +
      (S.best && S.score ? '<p class="gm-rec on">' + icon('star') + ' Nouveau record !</p>' : '<p class="gm-rec">Ton record : ' + fmt(rec) + ' points</p>') +
      (S.right ? '<p class="small muted">+' + Math.min(40, S.right * 3) + ' XP</p>' : '') +
      '<div class="gm-end-btns"><button type="button" class="btn" data-gm="again">' + icon('refresh') + ' Rejouer</button>' +
        '<a class="btn btn-ghost" href="#/jeux">Autres jeux</a></div>' +
    '</div>' +
    (S.miss.length ? '<div class="card gm-learn"><p class="gm-kicker">' + icon('bulb') + ' À retenir</p><ul>' + S.miss.slice(0, 8).map(function (m) {
      return '<li><b>' + esc(m.a) + '</b><span>' + esc(m.b) + '</span></li>';
    }).join('') + '</ul></div>' : (S.right ? '<p class="gm-perfect">' + icon('check-circle') + ' Aucune erreur : bravo !</p>' : ''));
}

// ---------------------------------------------------------------- pages
function scopeHtml(g) {
  if (!g.book) return '';
  const b = curB(), n = readMax(b), u = unit(b);
  const chips = books().map(function (x) {
    const on = x.id === b.id;
    return '<button type="button" class="bk-chip' + (on ? ' on' : '') + '" data-gm="book" data-b="' + x.id + '" aria-pressed="' + on + '"><i style="background:' + x.color + '"></i>' + esc(x.title) + '</button>';
  }).join('');
  return '<p class="dv-lab">L’œuvre</p><div class="gm-books">' + chips + '</div>' +
    (n && n < b.chapters.length ? '<p class="dv-lab">Les questions</p><div class="seg dv-seg" role="group" aria-label="Jusqu’où">' +
      '<button type="button" data-gm="scope" data-v="read" aria-pressed="' + !P.all + '" class="' + (P.all ? '' : 'on') + '">' + (n > 1 ? (u === 'partie' ? 'Parties' : 'Chapitres') + ' 1 à ' + n : (u === 'partie' ? 'Partie' : 'Chapitre') + ' 1') + '</button>' +
      '<button type="button" data-gm="scope" data-v="all" aria-pressed="' + P.all + '" class="' + (P.all ? 'on' : '') + '">Toute l’œuvre</button></div>' +
      '<p class="small muted">' + (P.all ? 'Attention : le jeu peut te révéler la suite de l’histoire.' : 'Seulement ce que tu as déjà lu : le jeu ne te gâche pas la suite.') + '</p>' :
      '<p class="small muted">' + (n ? 'Tu as lu toute l’œuvre : le jeu porte sur tous les ' + u + 's.' : 'Tu n’as encore marqué aucun ' + u + ' comme lu : le jeu porte sur toute l’œuvre et peut te révéler la suite.') + '</p>');
}
// enough data for a game? (else a message instead of the button)
function lack(id) {
  const b = curB();
  if (id === 'qui') { const d = quiData(b); return d.rounds.length < 3 || d.cast.length < 3 ? 'Pas encore assez de personnages dans ce que tu as lu. Lis un ' + unit(b) + ' de plus ou choisis « Toute l’œuvre ».' : ''; }
  if (id === 'sprint') return sprintPool(b).length < 6 ? 'Pas encore assez de questions dans ce que tu as lu. Lis un ' + unit(b) + ' de plus ou choisis « Toute l’œuvre ».' : '';
  return '';
}
function introHtml(g) {
  const rec = store.gameRecord(g.id), why = lack(g.id);
  return '<div class="card gm-intro">' +
      '<div class="gm-intro-h"><span class="gm-ico gm-' + g.id + '">' + icon(g.ico) + '</span><div><h2>' + esc(g.t) + '</h2>' +
        (showAr() ? '<p class="gm-ar" lang="ar" dir="rtl">' + g.ar + '</p>' : '') + '<p class="muted">' + esc(g.d) + '</p></div></div>' +
      '<ul class="gm-facts"><li>' + icon('clock') + ' Environ ' + g.time + '</li><li>' + icon('bulb') + ' Tu révises ' + esc(g.learn) + '</li>' +
        '<li>' + icon('trophy') + (rec ? ' Ton record : <b>' + fmt(rec) + '</b> points' : ' Pas encore de record') + '</li></ul>' +
      scopeHtml(g) +
      (why ? '<p class="gm-lack">' + icon('alert') + ' ' + esc(why) + '</p>' :
        '<button type="button" class="btn btn-block gm-go" data-gm="start" data-id="' + g.id + '">' + icon('play') + ' Jouer</button>') +
    '</div>';
}
function hubHtml() {
  const played = store.gameRecord('qui') || store.gameRecord('sprint') || store.gameRecord('figures');
  return view([
    '<div class="card gm-hero"><p class="gm-kicker">' + icon('game') + ' Pause jeu</p><h1>Envie d’une pause ?</h1>' +
      '<p>Trois petits jeux de 1 à 3 minutes. Tu t’amuses, et sans t’en rendre compte tu révises les personnages, l’histoire et les figures de style.</p>' +
      (showAr() ? '<p class="gm-ar" lang="ar" dir="rtl">ثلاث ألعاب قصيرة: تلعب وتراجع دون أن تشعر.</p>' : '') + '</div>',
    '<div class="gm-list">' + GAMES.map(function (g) {
      const rec = store.gameRecord(g.id);
      return '<a class="card gm-tile" href="#/jeux/' + g.id + '"><span class="gm-ico gm-' + g.id + '">' + icon(g.ico) + '</span>' +
        '<span class="gm-tile-x"><b>' + esc(g.t) + '</b><small>' + esc(g.d) + '</small>' +
        '<em>' + (rec ? icon('trophy') + ' Record : ' + fmt(rec) + ' pts' : icon('clock') + ' ' + g.time) + '</em></span>' + icon('arrow') + '</a>';
    }).join('') + '</div>',
    played ? '' : '<p class="small muted gm-note">Qui suis-je ? et le sprint ne portent que sur les ' + (curB().unitLabel === 'Partie' ? 'parties' : 'chapitres') + ' que tu as lus.</p>'
  ]);
}

export function gamesView(id) {
  stop();
  S = null;
  if (!P.book || !getBook(P.book)) setBook(store.settings().book || 'boite');
  const g = id ? gameOf(id) : null;
  if (!g) return { title: 'Pause jeu', html: hubHtml(), after: function () {} };
  return {
    title: g.t,
    html: '<div class="view"><p class="gm-back"><a href="#/jeux">‹ Pause jeu</a></p><div id="gm-root" data-game="' + g.id + '">' + introHtml(g) + '</div></div>',
    after: function () { bind(g); }
  };
}

function bind(g) {
  const el = root();
  if (!el) return;
  el.addEventListener('click', function (e) {
    const t = e.target.closest ? e.target.closest('[data-gm]') : null;
    if (!t || !el.contains(t)) return;
    const k = t.getAttribute('data-gm');
    if (k === 'book') { setBook(t.getAttribute('data-b')); P.all = false; el.innerHTML = introHtml(g); }
    else if (k === 'scope') { P.all = t.getAttribute('data-v') === 'all'; el.innerHTML = introHtml(g); }
    else if (k === 'start' || k === 'again') start(g.id);
    else if (k === 'quit') { stop(); S = null; el.innerHTML = introHtml(g); }
    else if (k === 'clue' && S && S.res === null) { S.shown = Math.min(S.rounds[S.i].clues.length, S.shown + 1); draw(); }
    else if (k === 'qopt' && S) quiAnswer(+t.getAttribute('data-i'));
    else if (k === 'fopt' && S) figAnswer(+t.getAttribute('data-i'));
    else if (k === 'vf' && S) sprintAnswer(+t.getAttribute('data-v'));
    else if (k === 'next' && S) next();
  });
}

// keyboard on a computer: 1-4 for the options, V / F (or ← →) in the sprint, Entrée for « Suivant »
document.addEventListener('keydown', function (e) {
  if (!S || S.over || !root() || e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const k = e.key;
  if (S.g === 'sprint') {
    if (k === 'v' || k === 'V' || k === 'ArrowLeft') { e.preventDefault(); sprintAnswer(1); }
    else if (k === 'f' || k === 'F' || k === 'ArrowRight') { e.preventDefault(); sprintAnswer(0); }
    return;
  }
  if (S.res !== null && k === 'Enter') { e.preventDefault(); next(); return; }
  if (/^[1-4]$/.test(k) && S.res === null) {
    const i = +k - 1;
    if (S.g === 'qui' && i < S.opts.length) quiAnswer(i);
    if (S.g === 'figures' && i < S.rounds[S.i].opts.length) figAnswer(i);
  }
});
window.addEventListener('hashchange', function () { if (S) { stop(); S = null; } });

// the home-page card (for a student with a profile)
export function gameCard() {
  return '<a class="card gm-home" href="#/jeux"><span class="gm-ico gm-qui">' + icon('game') + '</span><span class="gm-tile-x"><b>Envie d’une pause ?</b>' +
    '<small>Trois jeux de 1 à 3 minutes pour réviser sans t’en rendre compte.</small></span>' + icon('arrow') + '</a>';
}
