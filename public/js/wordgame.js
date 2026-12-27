// Vocabulary: word decks (chapter words, figures de style, connecteurs), word states from spaced repetition,
// and the word game (Duolingo-style short exercises: new word, meaning, word, Arabic, listening, typing, pairs).

import * as store from './store.js';
import { BOOKS } from './data/books.js';
import { FIGURES, CONNECTEURS } from './data/method.js';
import { icon } from './icons.js';
import { esc, showAr } from './ui.js';
import { pickVoice } from './reader.js';

// ---------------------------------------------------------------- decks
const ROLE = {
  Introduire: ['Introduire la première idée', 'للتقديم وبداية الأفكار'],
  Ajouter: ['Ajouter une idée', 'للإضافة'],
  Opposer: ['Opposer deux idées', 'للتعارض والمقابلة'],
  Expliquer: ['Donner une cause, expliquer', 'للتعليل والتفسير'],
  Illustrer: ['Donner un exemple', 'للتمثيل'],
  Conclure: ['Conclure, tirer une conséquence', 'للاستنتاج والخلاصة']
};

let DECKS = null;
// a work's vocabulary arrives when the work is opened (data/load.js): the decks are then built again
export function resetDecks() { DECKS = null; }

// Vocabulary level chosen by the student: 1 = essential words, 2 = more, 3 = all (expert).
export const LEVEL_NAMES = ['', 'Essentiel', 'Plus', 'Expert'];
export function vocabLevel() {
  const v = parseInt(store.settings().vocabLevel, 10);
  return v >= 1 && v <= 3 ? v : 1;
}
// the words of a chapter up to a level: the base list, then the extra words of level 2 and 3
export function chapterWords(b, c, level) {
  const base = (c.vocab || []).map(function (v, i) { return { id: b.id + '-' + c.n + ':' + i, w: v.w, d: v.d, a: v.a, lv: 1 }; });
  const plus = (c.vocabPlus || []).map(function (v, i) { return { id: b.id + '-' + c.n + ':p' + i, w: v.w, d: v.d, a: v.a, lv: v.lv === 3 ? 3 : 2 }; });
  return base.concat(plus).filter(function (w) { return w.lv <= level; });
}

// "Retenir l'œuvre": the facts of the exam's first question, learnt with the same game as the words
const FICHE_Q = {
  'Titre': ['Le titre de l’œuvre', 'عنوان المؤلَّف'], 'Auteur': ['L’auteur', 'المؤلف'], 'Genre': ['Le genre', 'الجنس الأدبي'],
  'Date de publication': ['La date de publication', 'تاريخ النشر'], 'Date': ['La date', 'التاريخ'], 'Lieu': ['Le lieu', 'المكان'],
  'Lieux': ['Les lieux', 'الأمكنة'], 'Époque': ['L’époque', 'الزمن'], 'Narrateur': ['Le narrateur', 'السارد'],
  'Structure': ['La structure', 'البنية'], 'Source': ['La source', 'المصدر'], 'Contexte': ['Le contexte', 'السياق']
};
const MEMO_ASK = {
  fiche: { meaning: 'Dans la fiche, c’est…', word: 'Complète la fiche', type: 'Complète la fiche', pairs: 'Relie chaque case de la fiche', intro: 'À retenir' },
  persos: { meaning: 'Qui est ce personnage ?', word: 'Qui est-ce ?', type: 'Écris le nom du personnage', pairs: 'Relie chaque personnage à son rôle', intro: 'Personnage' },
  maison: { meaning: 'Qui habite là ?', word: 'Où est-ce ?', type: 'Écris le lieu', pairs: 'Relie chaque étage à ses habitants', intro: 'Dar Chouafa' },
  themes: { meaning: 'Que dit ce thème ?', word: 'Quel thème ?', type: 'Écris le thème', pairs: 'Relie chaque thème à son idée', intro: 'Thème' },
  frise: { meaning: 'C’est quel moment de l’histoire ?', word: 'Que se passe-t-il ici ?', type: 'Écris le titre', pairs: 'Remets chaque titre à sa place', intro: 'Moment de l’histoire' }
};
const HOUSE_DECK = [
  ['Le rez-de-chaussée', 'La Chouafa, la voyante, y habite.', 'تسكن فيه الشوافة، العرّافة.'],
  ['Le 1er étage', 'Driss El Aouad, sa femme Rahma et leur fille Zineb.', 'إدريس العواد وزوجته رحمة وابنتهما زينب.'],
  ['Le 2e étage', 'Le narrateur, ses parents, et la voisine Fatma Bziouya.', 'السارد ووالداه، والجارة فاطمة البزيوية.'],
  ['La terrasse', 'Le lieu partagé : linge, discussions… et disputes.', 'مكان مشترك: الغسيل والأحاديث... والشجارات.'],
  ['Dar Chouafa', '« La maison de la voyante », où vit l’enfant, dans la médina de Fès.', '«دار الشوافة»، حيث يعيش الطفل في المدينة القديمة بفاس.']
];
function plain(s) { return String(s || '').replace(/<sup>([^<]*)<\/sup>/g, '$1').replace(/<[^>]+>/g, '').trim(); }
function firstSentence(s) { const t = plain(s); const m = t.match(/^.{20,170}?[.!?](\s|$)/); return m ? m[0].trim() : t.slice(0, 170); }

function memoDecks(b, short) {
  const out = [];
  function deck(kind, ico, title, words) {
    if (words.length < 3) return;
    out.push({ id: b.id + '-' + kind, group: 'memo-' + b.id, book: b.id, memo: kind, ico: ico, title: title, kicker: 'Retenir · ' + short,
      words: words.map(function (w, i) { w.id = b.id + '-' + kind + ':' + i; w.ask = MEMO_ASK[kind]; if (String(w.w).length > 26) w.noType = true; return w; }) });
  }
  deck('fiche', 'id', 'La fiche d’identité', (b.fiche || []).map(function (r) {
    const q = FICHE_Q[r[0]] || [r[0], ''];
    return { w: plain(r[1]), d: q[0], a: q[1], lbl: r[0], noListen: true };
  }));
  if (b.id === 'boite') deck('maison', 'home', 'La maison Dar Chouafa', HOUSE_DECK.map(function (h) { return { w: h[0], d: h[1], a: h[2] }; }));
  deck('persos', 'users', 'Les personnages', (b.personnages || []).map(function (p) { return { w: p.nom, d: plain(p.role), a: p.roleAr || '' }; }));
  deck('themes', 'layers', 'Les grands thèmes', (b.themes || []).map(function (t) { return { w: plain(t.titre), d: firstSentence([].concat(t.fr)[0]), a: t.titreAr || '' }; }));
  deck('frise', 'clock', b.unitLabel === 'Partie' ? 'L’ordre des parties' : 'L’ordre des chapitres', b.chapters.map(function (c) {
    return { w: plain(c.title), d: (b.unitLabel || 'Chapitre') + ' ' + c.n, a: c.titleAr || '', noType: true };
  }));
  return out;
}

export function decks() {
  if (DECKS) return DECKS;
  DECKS = [];
  const level = vocabLevel();
  // for every work that has content: what to remember about the work, then one deck per chapter
  BOOKS.forEach(function (b) {
    if (!b.available) return;
    const short = b.id === 'boite' ? 'Boîte' : b.id === 'dernier-jour' ? 'Dernier Jour' : b.title;
    DECKS = DECKS.concat(memoDecks(b, short));
    b.chapters.forEach(function (c) {
      if (!c.vocab || !c.vocab.length) return;
      DECKS.push({
        id: b.id + '-' + c.n, group: b.id, book: b.id, ch: c.n, ico: 'book-open',
        title: c.title, kicker: short + ' · ' + (b.unitLabel || 'Chapitre') + ' ' + c.n,
        words: chapterWords(b, c, level), more: chapterWords(b, c, 3).length
      });
    });
  });
  DECKS.push({
    id: 'figures', group: 'figures', ico: 'palette', title: 'Figures de style', kicker: 'Méthode',
    words: FIGURES.map(function (f, i) { return { id: 'figures:' + i, w: f.nom, d: f.def, a: f.ar, ex: f.ex }; })
  });
  const con = [];
  CONNECTEURS.forEach(function (r) {
    r.mots.forEach(function (m) {
      const role = ROLE[r.role] || [r.role, ''];
      con.push({ id: 'connecteurs:' + con.length, w: m, d: role[0], a: role[1], noType: true });
    });
  });
  DECKS.push({ id: 'connecteurs', group: 'connecteurs', ico: 'link', title: 'Connecteurs logiques', kicker: 'Production écrite', words: con });
  return DECKS;
}

export function getDeck(id) {
  const all = decks();
  for (let i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
  return null;
}

function allWords() {
  let out = [];
  decks().forEach(function (d) { out = out.concat(d.words.map(function (w) { w.group = d.group; w.deck = d.id; return w; })); });
  return out;
}

// ---------------------------------------------------------------- word states
// new · learn (en cours) · due (à réviser) · memo (mémorisé) · known (je connais)
export function wordState(id) {
  const r = store.word(id);
  if (!r) return 'new';
  if (r.known) return 'known';
  if (!r.box) return 'new';
  if (r.box >= 4) return 'memo';
  if (r.due && r.due <= store.today()) return 'due';
  return 'learn';
}
export const STATE_LABEL = { new: 'Nouveau', learn: 'En cours', due: 'À réviser', memo: 'Mémorisé', known: 'Je connais' };

export function deckStats(deck) {
  const s = { total: deck.words.length, new: 0, learn: 0, due: 0, memo: 0, known: 0 };
  deck.words.forEach(function (w) { s[wordState(w.id)]++; });
  s.done = s.memo + s.known;
  s.toLearn = s.total - s.done;
  return s;
}

export function globalStats() {
  const s = { total: 0, new: 0, learn: 0, due: 0, memo: 0, known: 0 };
  const seen = {};
  allWords().forEach(function (w) { seen[w.id] = true; s.total++; s[wordState(w.id)]++; });
  // words of a work not opened yet in this visit still count once the student has played them
  store.wordIds().forEach(function (id) { if (!seen[id]) { const st = wordState(id); if (st !== 'new') { s.total++; s[st]++; } } });
  s.done = s.memo + s.known;
  return s;
}

// ---------------------------------------------------------------- speech (device voice, free)
export function canSpeak() { return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); }
export function speak(text, slow) {
  if (!canSpeak()) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new window.SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR';
    const v = pickVoice('fr');
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = slow ? 0.6 : 0.95;
    window.speechSynthesis.speak(u);
    return true;
  } catch (e) { return false; }
}

// ---------------------------------------------------------------- sounds (tiny tones, no files)
let actx = null;
function tone(freqs, type, len) {
  if (!store.settings().sound) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    if (!actx) actx = new AC();
    const t0 = actx.currentTime;
    freqs.forEach(function (f, i) {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = f;
      const s = t0 + i * len * 0.8;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.18, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + len);
      o.connect(g); g.connect(actx.destination);
      o.start(s); o.stop(s + len + 0.02);
    });
  } catch (e) { /* no sound on this device */ }
}
const SFX = {
  ok: function () { tone([660, 990], 'sine', 0.14); },
  ko: function () { tone([220, 175], 'triangle', 0.18); },
  pair: function () { tone([880], 'sine', 0.09); },
  end: function () { tone([523, 659, 784, 1047], 'sine', 0.16); }
};

// ---------------------------------------------------------------- helpers
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function norm(s) {
  let t = String(s || '').toLowerCase().replace(/[’`]/g, '\'');
  if (t.normalize) t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  t = t.replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ').trim();
  return t.replace(/^(le |la |les |l'|un |une |des |se |s'|l |s )/, '').trim();
}
function lev(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  let prev = [];
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function motionOK() {
  return store.settings().anim && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// 3 wrong options that differ from the right one on `field` (for the fiche: the same box in another work first)
function distractors(word, field, n) {
  const pool = allWords();
  const twin = word.lbl ? shuffle(pool.filter(function (w) { return w.lbl === word.lbl && w.id !== word.id; })) : [];
  const same = twin.concat(shuffle(pool.filter(function (w) { return w.deck === word.deck; })));
  const group = shuffle(pool.filter(function (w) { return w.group === word.group && w.deck !== word.deck; }));
  const other = shuffle(pool.filter(function (w) { return w.group !== word.group; }));
  const out = [], seen = [word[field]];
  same.concat(group, other).forEach(function (w) {
    if (out.length < n && seen.indexOf(w[field]) === -1) { out.push(w); seen.push(w[field]); }
  });
  return out;
}

// ---------------------------------------------------------------- session
const MAX_WORDS = 6;

function pickWords(deckId) {
  const t = store.today();
  let words;
  if (deckId === 'jour') words = allWords();
  else { const d = getDeck(deckId); words = d ? d.words.map(function (w) { w.group = d.group; w.deck = d.id; return w; }) : []; }
  const due = [], fresh = [], rest = [], known = [];
  words.forEach(function (w) {
    const r = store.word(w.id);
    if (r && r.known) known.push(w);
    else if (!r || !r.box) fresh.push(w);
    else if (r.due && r.due <= t) due.push(w);
    else rest.push(w);
  });
  due.sort(function (a, b) { return (store.word(a.id).due < store.word(b.id).due) ? -1 : 1; });
  let pick;
  if (deckId === 'jour') pick = due.slice(0, 4).concat(fresh.slice(0, 4));
  else pick = due.concat(fresh);
  pick = pick.concat(shuffle(rest)).slice(0, MAX_WORDS);
  let review = false;
  if (!pick.length) { pick = shuffle(known).slice(0, MAX_WORDS); review = true; }
  return { words: pick, review: review };
}

function exFor(w, kind) {
  const ar = showAr() && w.a;
  if (kind === 'listen' && (!canSpeak() || w.noListen)) kind = 'word';
  if (kind === 'type' && w.noType) kind = 'word';
  if (kind === 'arabic' && !ar) kind = 'word';
  const ex = { type: kind, w: w };
  if (kind === 'meaning') ex.options = shuffle([w].concat(distractors(w, 'd', 3)));
  if (kind === 'word' || kind === 'arabic' || kind === 'listen') ex.options = shuffle([w].concat(distractors(w, 'w', 3)));
  return ex;
}

function buildQueue(words) {
  const q = [], round2 = [];
  words.forEach(function (w) {
    const r = store.word(w.id);
    const box = r && !r.known ? r.box || 0 : (r && r.known ? 4 : 0);
    if (box === 0) {
      q.push({ type: 'intro', w: w });
      q.push(exFor(w, 'meaning'));
      round2.push(exFor(w, Math.random() < 0.5 ? 'word' : 'type'));
    } else if (box === 1) {
      q.push(exFor(w, Math.random() < 0.5 ? 'word' : 'arabic'));
      round2.push(exFor(w, 'listen'));
    } else if (box === 2) {
      q.push(exFor(w, Math.random() < 0.5 ? 'listen' : 'meaning'));
      round2.push(exFor(w, 'type'));
    } else {
      q.push(exFor(w, 'type'));
    }
  });
  // pairs game in the middle, with words of distinct meanings
  const pw = [], ds = [];
  shuffle(words).forEach(function (w) { if (pw.length < 4 && ds.indexOf(w.d) === -1) { pw.push(w); ds.push(w.d); } });
  if (pw.length >= 3) q.push({ type: 'pairs', words: pw, left: shuffle(pw), right: shuffle(pw) });
  return q.concat(shuffle(round2));
}

// ---------------------------------------------------------------- game
const PRAISE = ['Bravo !', 'Excellent !', 'Parfait !', 'Super !', 'Très bien !', 'Génial !'];
let G = null;
let keyHandler = null;

export function mountGame(root, deckId, onExit) {
  const pick = pickWords(deckId);
  G = {
    root: root, deckId: deckId, words: pick.words, review: pick.review, queue: buildQueue(pick.words),
    i: 0, done: 0, combo: 0, best: 0, xp: 0, right: 0, answers: 0, results: {}, retries: {},
    sel: null, state: 'ask', hint: 0, pairSel: null, pairDone: 0, onExit: onExit
  };
  document.body.classList.add('in-game');
  if (!G.words.length) {
    root.innerHTML = '<div class="card center">Aucun mot dans ce paquet.</div>';
    return;
  }
  root.addEventListener('click', onClick);
  root.addEventListener('input', onInput);
  if (keyHandler) document.removeEventListener('keydown', keyHandler);
  keyHandler = onKey;
  document.addEventListener('keydown', keyHandler);
  draw();
}

function cur() { return G.queue[G.i]; }

function progressPct() {
  const remaining = G.queue.length - G.i;
  return G.done / (G.done + remaining);
}

function draw() {
  const ex = cur();
  if (!ex) { finish(); return; }
  G.sel = null; G.state = 'ask'; G.hint = 0; G.pairSel = null; G.pairDone = 0;
  G.root.innerHTML =
    '<div class="wg">' +
      '<div class="wg-top">' +
        '<button type="button" class="wg-close" data-g="quit" aria-label="Quitter la session">' + icon('close') + '</button>' +
        '<div class="wg-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(progressPct() * 100) + '"><span style="transform:scaleX(' + progressPct().toFixed(3) + ')"></span></div>' +
        '<span class="wg-combo' + (G.combo >= 2 ? ' hot' : '') + '" aria-label="Bonnes réponses de suite">' + icon('flame') + '<b>' + G.combo + '</b></span>' +
      '</div>' +
      '<div class="wg-stage"><div class="wg-ex">' + exHtml(ex) + '</div></div>' +
      '<div class="wg-foot" id="wg-foot">' + footHtml(ex) + '</div>' +
    '</div>';
  // the bar grows from its previous value
  const bar = G.root.querySelector('.wg-bar span');
  if (bar && motionOK() && G.lastPct !== undefined) {
    bar.style.transform = 'scaleX(' + G.lastPct.toFixed(3) + ')';
    bar.getBoundingClientRect();
    bar.style.transform = 'scaleX(' + progressPct().toFixed(3) + ')';
  }
  G.lastPct = progressPct();
  if (ex.type === 'listen') setTimeout(function () { speak(ex.w.w); }, 350);
  if (ex.type === 'intro' && !ex.w.noListen) setTimeout(function () { speak(ex.w.w); }, 450);
  const input = G.root.querySelector('.wg-input');
  if (input) setTimeout(function () { input.focus(); }, 300);
}

function sayBtn(text, big) {
  return canSpeak() ? '<button type="button" class="wg-say' + (big ? ' big' : '') + '" data-g="say" data-text="' + esc(text) + '" aria-label="Écouter « ' + esc(text) + ' »">' + icon('volume') + '</button>' : '';
}

// the question line: words, or the facts of a work (each memo deck says it its own way)
const ASK = { intro: 'Nouveau mot', meaning: 'Que veut dire ce mot ?', word: 'Quel mot correspond à ce sens ?', arabic: 'Traduis en français',
  listen: 'Écoute et choisis le mot', type: 'Écris le mot', pairs: 'Associe chaque mot à son sens' };
function ask(w, kind) { return (w && w.ask && w.ask[kind]) || (w && w.ask ? { arabic: 'Choisis la bonne réponse', listen: 'Écoute et choisis' }[kind] : '') || ASK[kind]; }

function optsHtml(options, field, ar) {
  const long = field === 'd' || options.some(function (o) { return String(o[field]).length > 28; });
  return '<div class="wg-opts' + (long ? ' long' : '') + '">' + options.map(function (o, i) {
    return '<button type="button" class="wg-opt" data-g="opt" data-i="' + i + '" style="--k:' + i + '"><span class="k"><b>' + (i + 1) + '</b></span><span class="t">' + esc(o[field]) + '</span></button>';
  }).join('') + '</div>';
}

function exHtml(ex) {
  const w = ex.w;
  if (ex.type === 'intro') {
    return '<p class="wg-label"><span class="wg-new">' + icon('sparkles') + ' ' + ask(w, 'intro') + '</span></p>' +
      (w.ask ? '<p class="wg-def wg-q">' + esc(w.d) + '</p><div class="wg-card intro"><div class="wg-word">' + esc(w.w) + '</div>' +
        (showAr() && w.a ? '<p class="wg-ar" lang="ar" dir="rtl">' + esc(w.a) + '</p>' : '') + '</div>' : '') +
      (w.ask ? '' :
      '<div class="wg-card intro"><div class="wg-word">' + esc(w.w) + ' ' + sayBtn(w.w) + '</div>' +
      '<p class="wg-def">' + esc(w.d) + '</p>' +
      (showAr() && w.a ? '<p class="wg-ar" lang="ar" dir="rtl">' + esc(w.a) + '</p>' : '') +
      (w.ex ? '<p class="wg-exm">' + icon('quote') + ' ' + esc(w.ex) + '</p>' : '') + '</div>');
  }
  if (ex.type === 'meaning') {
    return '<p class="wg-label">' + ask(w, 'meaning') + '</p><div class="wg-prompt"><div class="wg-word' + (String(w.w).length > 30 ? ' long' : '') + '">' + esc(w.w) + ' ' + (w.noListen ? '' : sayBtn(w.w)) + '</div></div>' + optsHtml(ex.options, 'd');
  }
  if (ex.type === 'word') {
    return '<p class="wg-label">' + ask(w, 'word') + '</p><div class="wg-prompt bubble"><p class="wg-def">' + esc(w.d) + '</p></div>' + optsHtml(ex.options, 'w');
  }
  if (ex.type === 'arabic') {
    return '<p class="wg-label">' + ask(w, 'arabic') + '</p><div class="wg-prompt bubble"><p class="wg-ar big" lang="ar" dir="rtl">' + esc(w.a) + '</p></div>' + optsHtml(ex.options, 'w');
  }
  if (ex.type === 'listen') {
    return '<p class="wg-label">' + ask(w, 'listen') + '</p><div class="wg-prompt listen">' + sayBtn(w.w, true) +
      '<button type="button" class="wg-slow" data-g="slow" data-text="' + esc(w.w) + '">' + icon('clock') + ' Plus lentement</button></div>' + optsHtml(ex.options, 'w');
  }
  if (ex.type === 'type') {
    return '<p class="wg-label">' + ask(w, 'type') + '</p><div class="wg-prompt bubble"><p class="wg-def">' + esc(w.d) + '</p>' +
      (showAr() && w.a ? '<p class="wg-ar" lang="ar" dir="rtl">' + esc(w.a) + '</p>' : '') + '</div>' +
      '<input class="wg-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse" placeholder="Écris ici…">' +
      '<div class="wg-hintline"><button type="button" class="btn btn-ghost btn-sm" data-g="hint">' + icon('bulb') + ' Indice</button><span class="wg-hint" aria-live="polite"></span></div>';
  }
  if (ex.type === 'pairs') {
    return '<p class="wg-label">' + ask(ex.words[0], 'pairs') + '</p><div class="wg-pairs">' +
      '<div class="col">' + ex.left.map(function (p, i) { return '<button type="button" class="wg-pair" data-g="pair" data-side="l" data-id="' + p.id + '" style="--k:' + i + '">' + esc(p.w) + '</button>'; }).join('') + '</div>' +
      '<div class="col">' + ex.right.map(function (p, i) { return '<button type="button" class="wg-pair long" data-g="pair" data-side="r" data-id="' + p.id + '" style="--k:' + (i + 1) + '">' + esc(p.d) + '</button>'; }).join('') + '</div></div>';
  }
  return '';
}

function footHtml(ex) {
  if (ex.type === 'intro') return '<button type="button" class="btn btn-block btn-lg wg-go" data-g="next">Continuer</button>';
  if (ex.type === 'pairs') return '<button type="button" class="btn btn-block btn-lg btn-ghost wg-go" data-g="skip">Passer</button>';
  return '<button type="button" class="btn btn-block btn-lg wg-go" data-g="check" disabled>Vérifier</button>';
}

const MARK_OK = '<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const MARK_KO = '<svg class="mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';

function feedback(ok, ex, extra) {
  const foot = G.root.querySelector('#wg-foot');
  const w = ex.w;
  const badge = '<span class="wg-fb-badge" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/>' +
    (ok ? '<path d="M15 27l7.5 7.5L37.5 19"/>' : '<path d="M18 18l16 16M34 18L18 34"/>') + '</svg>' +
    (ok ? '<i></i><i></i><i></i><i></i><i></i><i></i>' : '') + '</span>';
  let body;
  if (ok) {
    body = '<strong class="wg-fb-title">' + PRAISE[Math.floor(Math.random() * PRAISE.length)] + '</strong>' +
      (G.combo >= 3 ? '<span class="wg-fb-combo">' + icon('flame') + ' ' + G.combo + ' bonnes réponses de suite</span>' : '<span class="wg-fb-sub">+' + (10 + (G.combo >= 3 ? 5 : 0)) + ' XP</span>') +
      (extra ? '<p>' + extra + '</p>' : '');
  } else {
    body = '<strong class="wg-fb-title">Pas tout à fait…</strong><span class="wg-fb-sub">La bonne réponse :</span>' +
      '<span class="wg-fb-ans"><b>' + esc(w.w) + '</b><span>' + esc(w.d) + '</span></span>';
  }
  foot.innerHTML = '<div class="wg-fb ' + (ok ? 'ok' : 'ko') + '" role="status"><div class="wg-fb-row">' + badge + '<div class="wg-fb-text">' + body + '</div></div>' +
    '<button type="button" class="btn btn-block btn-lg wg-go" data-g="next">Continuer</button></div>';
  foot.classList.add('has-fb');
  G.state = 'fb';
  const btn = foot.querySelector('[data-g=next]');
  if (btn) btn.focus({ preventScroll: true });
}

function mark(ex, ok) {
  G.answers++;
  if (ok) {
    G.right++; G.combo++; G.best = Math.max(G.best, G.combo);
    G.xp += 10 + (G.combo >= 3 ? 5 : 0);
    if (G.results[ex.w.id] === undefined) G.results[ex.w.id] = true;
    SFX.ok();
  } else {
    G.combo = 0;
    G.results[ex.w.id] = false;
    SFX.ko();
    // see the word again later in the session (twice at most)
    const n = G.retries[ex.w.id] || 0;
    if (n < 2) { G.retries[ex.w.id] = n + 1; G.queue.push(exFor(ex.w, ex.type === 'type' ? 'word' : 'meaning')); }
  }
  const c = G.root.querySelector('.wg-combo');
  if (c) {
    c.querySelector('b').textContent = G.combo;
    c.classList.toggle('hot', G.combo >= 2);
    c.classList.remove('bump'); c.getBoundingClientRect(); if (ok) c.classList.add('bump');
  }
}

function check() {
  const ex = cur();
  if (G.state !== 'ask') return;
  if (ex.type === 'type') {
    const input = G.root.querySelector('.wg-input');
    const a = norm(input.value), b = norm(ex.w.w);
    if (!a) return;
    const exact = a === b, close = !exact && b.length >= 5 && lev(a, b) <= 1;
    const ok = exact || close;
    input.classList.add(ok ? 'right' : 'wrong');
    input.readOnly = true;
    mark(ex, ok);
    feedback(ok, ex, close ? 'Presque parfait ! Attention à l’orthographe : <b>' + esc(ex.w.w) + '</b>' : '');
    return;
  }
  if (G.sel === null) return;
  const chosen = ex.options[G.sel];
  const ok = chosen.id === ex.w.id;
  const btns = G.root.querySelectorAll('.wg-opt');
  for (let i = 0; i < btns.length; i++) {
    btns[i].disabled = true;
    const k = btns[i].querySelector('.k');
    if (ex.options[i].id === ex.w.id) { btns[i].classList.add('right'); if (k) k.innerHTML = MARK_OK; }
    else if (i === G.sel) { btns[i].classList.add('wrong'); if (k) k.innerHTML = MARK_KO; }
    else btns[i].classList.add('dim');
  }
  mark(ex, ok);
  feedback(ok, ex);
}

function next() {
  if (G.state === 'leaving') return;
  G.done++;
  G.i++;
  const box = G.root.querySelector('.wg');
  if (!box || !motionOK()) { draw(); return; }
  // the answered exercise slides away before the next one comes in
  G.state = 'leaving';
  box.classList.add('leaving');
  setTimeout(function () { if (G) draw(); }, 260);
}

function onPair(btn) {
  const ex = cur();
  if (btn.classList.contains('matched')) return;
  const side = btn.getAttribute('data-side');
  if (!G.pairSel || G.pairSel.getAttribute('data-side') === side) {
    if (G.pairSel) G.pairSel.classList.remove('sel');
    G.pairSel = btn; btn.classList.add('sel');
    if (side === 'l') speak(btn.textContent);
    return;
  }
  const a = G.pairSel, b = btn;
  a.classList.remove('sel');
  G.pairSel = null;
  if (a.getAttribute('data-id') === b.getAttribute('data-id')) {
    a.classList.add('matched'); b.classList.add('matched');
    a.disabled = true; b.disabled = true;
    G.pairDone++;
    SFX.pair();
    if (G.pairDone === ex.words.length) {
      let clean = true;
      ex.words.forEach(function (w) { if (G.results[w.id] === false) clean = false; });
      G.answers++; G.right++; G.combo++; G.best = Math.max(G.best, G.combo); G.xp += 15;
      SFX.ok();
      ex.w = ex.words[0];
      feedback(true, { w: ex.words[0] }, clean ? 'Toutes les paires sans erreur.' : 'Toutes les paires sont trouvées.');
      const c = G.root.querySelector('.wg-combo b'); if (c) c.textContent = G.combo;
    }
  } else {
    [a, b].forEach(function (x) { x.classList.remove('wrong'); x.getBoundingClientRect(); x.classList.add('wrong'); });
    // the word on the left side was not known
    const left = a.getAttribute('data-side') === 'l' ? a : b;
    G.results[left.getAttribute('data-id')] = false;
    G.combo = 0;
    const c = G.root.querySelector('.wg-combo b'); if (c) c.textContent = 0;
    SFX.ko();
  }
}

function onClick(e) {
  const el = e.target.closest('[data-g]');
  if (!el || !G) return;
  const g = el.getAttribute('data-g');
  if (g === 'say') { speak(el.getAttribute('data-text')); bounce(el); return; }
  if (g === 'slow') { speak(el.getAttribute('data-text'), true); return; }
  if (g === 'quit') {
    if (G.done > 0 && G.state !== 'end' && !window.confirm('Quitter la session ? Tes réponses de cette session ne seront pas comptées.')) return;
    exit();
    return;
  }
  if (g === 'opt') {
    if (G.state !== 'ask') return;
    const btns = G.root.querySelectorAll('.wg-opt');
    for (let i = 0; i < btns.length; i++) btns[i].classList.toggle('sel', btns[i] === el);
    G.sel = parseInt(el.getAttribute('data-i'), 10);
    const opt = cur().options[G.sel];
    if (cur().type !== 'meaning') speak(opt.w);
    const chk = G.root.querySelector('[data-g=check]'); if (chk) chk.disabled = false;
    return;
  }
  if (g === 'check') { check(); return; }
  if (g === 'next') { next(); return; }
  if (g === 'skip') { G.combo = 0; next(); return; }
  if (g === 'hint') {
    const w = cur().w.w;
    G.hint = Math.min(w.length, G.hint + Math.max(1, Math.ceil(w.length / 4)));
    let h = '';
    for (let i = 0; i < w.length; i++) h += i < G.hint || w[i] === ' ' || w[i] === '\'' || w[i] === '’' ? w[i] : '_';
    G.root.querySelector('.wg-hint').textContent = h.split('').join(' ');
    return;
  }
  if (g === 'pair') { onPair(el); return; }
  if (g === 'again') { mountGame(G.root, G.deckId, G.onExit); return; }
  if (g === 'back') { exit(); return; }
}

function onInput(e) {
  if (!e.target.classList.contains('wg-input')) return;
  const chk = G.root.querySelector('[data-g=check]');
  if (chk) chk.disabled = !e.target.value.trim();
}

function onKey(e) {
  if (!G || !document.body.contains(G.root)) { document.removeEventListener('keydown', keyHandler); keyHandler = null; return; }
  const ex = cur();
  if (e.key === 'Enter') {
    const btn = G.root.querySelector(G.state === 'fb' ? '[data-g=next]' : '[data-g=check], [data-g=next]');
    if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
    return;
  }
  if (!ex || G.state !== 'ask' || ex.type === 'type') return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= 4) { const b = G.root.querySelectorAll('.wg-opt')[n - 1]; if (b) b.click(); }
}

function bounce(el) {
  el.classList.remove('bump'); el.getBoundingClientRect(); el.classList.add('bump');
}

function exit() {
  document.body.classList.remove('in-game');
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
  const back = G.onExit;
  G = null;
  if (back) back();
}

function finish() {
  G.state = 'end';
  G.words.forEach(function (w) { store.recordWord(w.id, G.results[w.id] !== false); });
  store.addXp(G.xp);
  SFX.end();
  const acc = G.answers ? Math.round(G.right / G.answers * 100) : 0;
  const list = G.words.map(function (w) {
    const ok = G.results[w.id] !== false, st = wordState(w.id);
    return '<li class="' + (ok ? 'ok' : 'ko') + '"><span class="mk">' + icon(ok ? 'check' : 'alert') + '</span><span class="spacer"><b>' + esc(w.w) + '</b><br><span class="small muted">' + esc(w.d) + '</span></span><span class="wstate s-' + st + '">' + STATE_LABEL[st] + '</span></li>';
  }).join('');
  G.root.innerHTML =
    '<div class="wg wg-end">' +
      '<div class="wg-trophy">' + icon('trophy') + '<span class="burst"></span></div>' +
      '<h1>' + (acc >= 80 ? 'Session réussie !' : 'Session terminée !') + '</h1>' +
      '<p class="muted">' + (G.review ? 'Tu as révisé des mots que tu connais déjà.' : 'Les mots ratés reviendront bientôt pour que tu les retiennes.') + '</p>' +
      '<div class="wg-stats">' +
        '<div class="st xp">' + icon('sparkles') + '<b data-count="' + G.xp + '">' + G.xp + '</b><span>XP gagnés</span></div>' +
        '<div class="st acc">' + icon('target') + '<b data-count="' + acc + '" data-suffix="%">' + acc + '%</b><span>Précision</span></div>' +
        '<div class="st fire">' + icon('flame') + '<b data-count="' + store.streak() + '">' + store.streak() + '</b><span>Jour' + (store.streak() > 1 ? 's' : '') + ' de suite</span></div>' +
      '</div>' +
      '<ul class="wg-list">' + list + '</ul>' +
      '<div class="wg-endbtns"><button type="button" class="btn btn-lg btn-accent" data-g="again">' + icon('play') + ' Encore une session</button>' +
      '<button type="button" class="btn btn-lg btn-ghost" data-g="back">Retour à mes mots</button></div>' +
    '</div>';
  countUp(G.root);
  const box = G.root.querySelector('.wg-end');
  if (acc >= 50 && motionOK()) confettiIn(box);
}

// ---------------------------------------------------------------- small effects shared with the app
export function countUp(root) {
  const els = root.querySelectorAll('[data-count]');
  if (!motionOK()) return;
  const tick = window.requestAnimationFrame ? function (f) { window.requestAnimationFrame(f); } : function (f) { setTimeout(f, 16); };
  for (let i = 0; i < els.length; i++) (function (el) {
    const end = parseFloat(el.getAttribute('data-count')) || 0, suf = el.getAttribute('data-suffix') || '';
    const small = el.querySelector('small'), tail = small ? small.outerHTML : '';
    if (!end) return;
    const t0 = Date.now(), dur = 800;
    function step() {
      const p = Math.min(1, (Date.now() - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.innerHTML = Math.round(end * e) + suf + tail;
      if (p < 1) tick(step);
    }
    el.innerHTML = '0' + suf + tail;
    setTimeout(step, 250);
    // a hidden tab may pause animation frames: always end on the right number
    setTimeout(function () { el.innerHTML = end + suf + tail; }, 1400);
  })(els[i]);
}

function confettiIn(box) {
  const colors = ['#e9a23b', '#d9643a', '#1d4e89', '#23845a', '#5b3f8c'];
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.style.left = (5 + Math.random() * 90) + '%';
    s.style.background = colors[i % colors.length];
    s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    s.style.animationDelay = (Math.random() * .4) + 's';
    box.appendChild(s);
  }
}
