// « Devoir surveillé » (#/devoir): the short class test (contrôle continu) on the chapters already studied.
// The student picks a work, « jusqu'au chapitre N » or one chapter, and 1 h or 2 h. Miftah builds a paper on ONE support
// text (an exam extract of a chapter in that range, or Hugo's text for Le Dernier Jour): 6-8 questions (12 pts) that grow
// harder, then a short writing topic (8 pts). Help is hidden while the clock runs. The AI marks it (tasks `exam` + `essay`);
// without the AI no mark is invented: the student marks each answer against the model and the essay on the official grid.
// The paper and the results are kept in store.devoirs (synced); a result counts in the chapter mastery and in qstats.
import * as store from './store.js';
import { esc, view, section, toast, showAr } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText } from './ai.js';
import { EXAMS, examLabel } from './data/exams.js';
import { BOOKS, getBook } from './data/books.js';
import { ESSAY_TOPICS } from './data/method.js';
import { qtype } from './progress.js';
import { GRID } from './writing.js';
import { FIELDS } from './xray.js';
import { scope, rangesText } from './study.js';
import { refreshQuota, photoBanner, photoMoreButton, shareButton } from './coach.js';

const ET = 12, EC = 8;                       // points: questions, writing
const RANK = { oeuvre: 0, situer: 1, vraifaux: 2, comprehension: 3, lexique: 3, figures: 4, langue: 5, opinion: 9 };
const F = { book: null, mode: 'upto', n: 0, dur: 60 };
let busy = false, tick = null, typing = null;

// ---------------------------------------------------------------- helpers
// text of a stored paper (it may come from a backup file): escaped, with the few tags of our own data kept
function safe(s) { return esc(String(s == null ? '' : s)).replace(/&lt;(\/?)(strong|em|b|i|sup|sub|br)\s*\/?&gt;/g, '<$1$2>'); }
function num(v, d) { const n = Number(v); return isFinite(n) ? n : d; }
function tidy(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.qs) || !d.passage || typeof d.passage !== 'object') return null;
  d.from = num(d.from, 1); d.to = num(d.to, 1); d.sup = num(d.sup, 1); d.dur = num(d.dur, 60) >= 120 ? 120 : 60;
  d.list = Array.isArray(d.list) ? d.list.map(function (n) { return Math.round(num(n, 0)); }).filter(function (n) { return n >= 1 && n <= 60; }).slice(0, 60) : null;
  if (d.list && !d.list.length) d.list = null;
  d.start = num(d.start, 0); d.end = num(d.end, 0);
  d.qs.forEach(function (q) { q.pts = Math.max(0.5, Math.min(10, num(q.pts, 1))); });
  if (!d.answers || typeof d.answers !== 'object') d.answers = {};
  if (d.passage.texte && !Array.isArray(d.passage.texte)) d.passage.texte = null;
  if (d.report && (typeof d.report !== 'object' || !Array.isArray(d.report.notes))) d.report = null;
  return getBook(d.book) ? d : null;
}
function strip(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
function shuffle(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; }
  return b;
}
function fmtN(n) { return String(Math.round(n * 4) / 4).replace('.', ','); }
function fmtClock(s) {
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, r = s % 60;
  return (h ? h + ':' : '') + (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
}
function frDate(iso) { const p = String(iso || '').split('-'); return p.length === 3 ? esc(p[2] + '/' + p[1] + '/' + p[0]) : ''; }
function unit(b) { return b.unitLabel === 'Partie' ? 'partie' : 'chapitre'; }
function unitCap(b) { return b.unitLabel === 'Partie' ? 'Partie' : 'Chapitre'; }
function words(t) { return (String(t || '').match(/\S+/g) || []).length; }
function mention(n) { return n >= 16 ? 'Très bien' : n >= 14 ? 'Bien' : n >= 12 ? 'Assez bien' : n >= 10 ? 'Passable' : 'À retravailler'; }
function books() { return BOOKS.filter(function (b) { return b.available && b.chapters && b.chapters.length; }); }
function rangeLabel(b, d) {
  const f = num(d.from, 1), t = num(d.to, 1);
  if (Array.isArray(d.list) && d.list.length && d.list.length !== t - f + 1) return (d.list.length > 1 ? unitCap(b) + 's ' : unitCap(b) + ' ') + rangesText(d.list.map(function (n) { return num(n, 1); }));
  return f === t ? unitCap(b) + ' ' + t : unitCap(b) + 's ' + f + ' à ' + t;
}
function examsOn(book, n) {
  return EXAMS.filter(function (e) { return e.book === book && e.extrait && e.extrait.chapter === n && e.questions && e.questions.length; });
}
function timeLeft(d) { return Math.max(0, Math.round((d.end - Date.now()) / 1000)); }

let DJ = null;
function loadText() {
  if (DJ) return Promise.resolve(DJ);
  return import('./data/dernier-texte.js').then(function (m) { DJ = m.default; return DJ; });
}

// the furthest chapter the student has read (the default « jusqu'au chapitre »)
function defaultN(b) {
  let n = 0;
  for (let i = 1; i <= b.chapters.length; i++) if (store.isRead(b.id, i)) n = i;
  const last = store.last();
  if (last && last.book === b.id) n = Math.max(n, last.ch || 0);
  return n || b.chapters.length;
}
function setBook(id) {
  const b = getBook(id) || books()[0];
  F.book = b.id;
  F.n = Math.min(defaultN(b), b.chapters.length);
  // the chapters of the student's contrôle (study.js) come first
  const sc = scope(b.id);
  if (sc) { F.mode = 'mine'; F.n = sc[sc.length - 1]; } else if (F.mode === 'mine') F.mode = 'upto';
}

// ---------------------------------------------------------------- building a paper
function mk(q, src) {
  return { q: q.q, pts: q.pts || 1, model: q.model || '', keys: q.keys || [], t: qtype(q), src: src };
}
function ficheQuestion(b) {
  const f = {};
  (b.fiche || []).forEach(function (r) { f[r[0]] = strip(r[1]); });
  const author = f['Auteur'] || b.author || '';
  const date = f['Date de publication'] || String(b.year || '');
  return { q: 'Recopiez et complétez : titre de l’œuvre, nom de l’auteur, genre, date de publication.', pts: 1, t: 'oeuvre', src: 'fiche',
    model: (f['Titre'] || b.title) + ' ; ' + author + ' ; ' + (f['Genre'] || '') + ' ; ' + date + '.',
    keys: [String(author.split(/[\s(]/)[1] || author.split(' ')[0] || b.title).toLowerCase(), String(date).slice(0, 4)] };
}
// more questions when the data has few: a quiz item asked as an open question (verified answer), a word of the chapter
const CLOSED = /affirmation|laquelle|lequel|lesquel|parmi|vrai|faux|intrus|quel mot|quelle expression|complète|associe/i;
function quizQuestions(c) {
  return (c.quiz || []).filter(function (x) { return x.o && x.o[x.a] && !CLOSED.test(x.q) && strip(x.o[x.a]).length > 3; }).map(function (x) {
    const good = strip(x.o[x.a]);
    const kw = (good.toLowerCase().match(/[a-zàâçéèêëîïôûùüœ]{4,}/g) || []).filter(function (w) { return !/^(dans|avec|pour|sans|elle|il|leur|leurs|sont|cette|celui|celle|tout|tous|mais|plus|très|comme|être|avoir)$/.test(w); }).slice(0, 4);
    return { q: x.q, pts: 1, model: good + (x.why ? '. ' + strip(x.why) : '.'), keys: kw.length ? [kw.join('|')] : [], t: qtype(x), src: 'qz' };
  });
}
function vocabQuestions(c, b) {
  return (c.vocab || []).filter(function (v) { return v.w && v.d; }).map(function (v) {
    let w = strip(v.w).replace(/\(e\)|\(s\)/g, '').trim();
    // « Le remords » → « le remords », but a name keeps its capital (it is written so inside a sentence of the summary)
    if (/^[A-ZÀ-Ý][a-zà-ÿ’]/.test(w) && !new RegExp('[a-zà-ÿ,;] ' + w.split(' ')[0]).test(strip((c.resume || []).join(' ')))) w = w.charAt(0).toLowerCase() + w.slice(1);
    return { q: 'Expliquez le sens de « ' + w + ' » dans ' + (b.unitLabel === 'Partie' ? 'cette partie' : 'ce chapitre') + '.', pts: 1, model: w + ' : ' + strip(v.d), keys: [], t: 'comprehension', src: 'voc' };
  });
}
// on a printed text (Hugo): the richest lexical field, with the words really found in the passage
const NOT_DEATH = /^(vie|vivre|vivant\*|tête\*|cou|tombe\*)$/; // « tombe* » would take the verb « tomber »
function lexiqueQuestion(texte) {
  const text = strip(texte.join(' ')).toLowerCase();
  const toks = text.match(/[a-zàâçéèêëîïôûùüœ’']+/g) || [];
  let best = null;
  FIELDS.filter(function (f) { return f.id === 'mort' || f.id === 'prison' || f.id === 'temps' || f.id === 'peur'; }).forEach(function (f) {
    const found = [], stems = {};
    toks.forEach(function (t) {
      const st = t.replace(/[sx]$/, '').slice(0, 5);
      if (stems[st] || found.length >= 6) return;
      const hit = f.w.some(function (p) {
        if (f.id === 'mort' && NOT_DEATH.test(p)) return false;
        if (p.indexOf(' ') !== -1) return false;
        return p.slice(-1) === '*' ? t.indexOf(p.slice(0, -1)) === 0 : t === p;
      });
      if (hit) { found.push(t); stems[st] = 1; }
    });
    if (found.length >= 3 && (!best || found.length > best.found.length)) best = { f: f, found: found };
  });
  if (!best) return null;
  const name = { mort: 'la mort', prison: 'l’enfermement (la prison)', temps: 'le temps', peur: 'la peur et la souffrance' }[best.f.id];
  return { q: 'Relevez dans le texte trois mots qui appartiennent au champ lexical de ' + name + '.', pts: 1.5, t: 'lexique', src: 'lex',
    model: 'Par exemple : ' + best.found.map(function (w) { return '« ' + w + ' »'; }).join(', ') + '.', keys: [best.found.join('|')] };
}

// a passage of Hugo's text for a chapter that no exam used: the whole chapter when it is short
function djPassage(T, n) {
  const paras = (T[n] || []).filter(function (p) { return p.fr; }).map(function (p) { return p.fr; });
  if (!paras.length) return null;
  const total = paras.reduce(function (s, p) { return s + words(p); }, 0);
  if (total <= 600) return { texte: paras, desc: 'Le chapitre ' + n + ' en entier.', whole: true };
  const starts = [];
  for (let i = 0; i < paras.length; i++) starts.push(i);
  const st = rnd(starts.slice(0, Math.max(1, paras.length - 2)));
  const out = [];
  let w = 0;
  for (let i = st; i < paras.length && (w < 220 || !out.length); i++) { out.push(paras[i]); w += words(paras[i]); if (w > 380) break; }
  return { texte: out, desc: 'Un extrait du chapitre ' + n + '. Les questions portent sur ce passage et sur tout le chapitre.', whole: false };
}

function writingTopics(b, from, to, e) {
  const out = [], seen = {};
  const add = function (w) {
    if (!w || !w.sujet) return;
    const k = strip(w.sujet).slice(0, 80);
    if (seen[k]) return;
    seen[k] = true;
    out.push({ sujet: w.sujet, ar: w.ar || '', plan: w.plan || [], model: w.model || [], grille: w.grille || '' });
  };
  EXAMS.forEach(function (x) { if (x !== e && x.book === b.id && x.extrait && x.extrait.chapter >= from && x.extrait.chapter <= to) add(x.writing); });
  ESSAY_TOPICS.forEach(function (t) { if ((t.book || 'boite') === b.id) add(t); });
  return out;
}

async function build() {
  const b = getBook(F.book);
  const list = F.mode === 'mine' ? scope(b.id) : null;
  const to = list ? list[list.length - 1] : Math.max(1, Math.min(F.n, b.chapters.length)), from = list ? list[0] : F.mode === 'one' ? to : 1;
  const hist = store.devoirHistory().filter(function (h) { return h.book === b.id; });
  const lastSup = hist.length ? hist[hist.length - 1].sup : 0;
  // the support chapter: chapters with an exam extract weigh more; not the same as last time when there is a choice
  const cands = [];
  for (let n = from; n <= to; n++) {
    if (list && list.indexOf(n) === -1) continue;
    const c = b.chapters[n - 1];
    let w = examsOn(b.id, n).length ? 3 : (c && c.questions && c.questions.length) ? 1 : 0;
    if (n === lastSup && to > from) w = 0;
    for (let i = 0; i < w; i++) cands.push(n);
  }
  const sup = cands.length ? rnd(cands) : to;
  const ch = b.chapters[sup - 1];
  const ex = examsOn(b.id, sup), e = ex.length ? rnd(ex) : null;

  let passage = null;
  if (e) passage = { desc: e.extrait.desc || '', texte: e.extrait.texte || null, source: e.extrait.source || '', from: examLabel(e) };
  else if (b.fullText) { const T = await loadText(); passage = djPassage(T, sup); }
  if (!passage) passage = { desc: 'Relis ' + (b.unitLabel === 'Partie' ? 'la partie ' : 'le chapitre ') + sup + ' (« ' + strip(ch.title) + ' ») dans ton livre : les questions portent sur ce passage.', texte: null };

  // the questions: the exam's own questions first (they fit the extract), then those of the chapter
  const nQ = F.dur >= 120 ? 8 : 6;
  const seen = {};
  const fresh = function (q) { const k = strip(q.q).toLowerCase().slice(0, 60); if (seen[k]) return false; seen[k] = true; return true; };
  // two questions that ask the same thing in other words: same type and a shared answer word, or most of the words in common
  const toks = function (q) {
    const t = {};
    (q.keys || []).forEach(function (k) { String(k).toLowerCase().split('|').forEach(function (w) { w = w.replace(/[^a-zàâçéèêëîïôûùüœ ]/g, '').trim(); if (w.length >= 4) t['k:' + w] = 1; }); });
    (strip(q.q).toLowerCase().match(/[a-zàâçéèêëîïôûùüœ]{5,}/g) || []).forEach(function (w) { t['w:' + w.slice(0, 6)] = 1; });
    return t;
  };
  const like = function (a, c) {
    const ta = toks(a), tc = toks(c);
    let keys = 0, wa = 0, wc = 0, both = 0;
    Object.keys(ta).forEach(function (k) { if (k[0] === 'w') wa++; if (tc[k]) { if (k[0] === 'k') keys++; else both++; } });
    Object.keys(tc).forEach(function (k) { if (k[0] === 'w') wc++; });
    return (keys && a.t === c.t) || (both >= 2 && both >= Math.min(wa, wc) * 0.6);
  };
  let pick = [];
  if (e) {
    let exq = e.questions.map(function (q) { return mk(q, 'ex'); }).filter(fresh);
    if (exq.length > nQ - 1) {
      const keep = exq.filter(function (q) { return q.t === 'oeuvre' || q.t === 'situer'; }).slice(0, 2);
      if (keep.length === 2 && keep[0].t === keep[1].t) keep.pop();
      const rest = shuffle(exq.filter(function (q) { return keep.indexOf(q) === -1; })).slice(0, nQ - 1 - keep.length);
      exq = exq.filter(function (q) { return keep.indexOf(q) !== -1 || rest.indexOf(q) !== -1; });
    }
    // one question on the work's card is enough
    let oe = 0;
    pick = exq.filter(function (q) { if (q.t !== 'oeuvre') return true; oe++; return oe === 1; });
  }
  const chq = shuffle((ch.questions || []).concat(ch.questionsPlus || []).map(function (q) { return mk(q, 'ch'); })).filter(fresh);
  const has = function (t) { return pick.some(function (q) { return q.t === t; }); };
  chq.forEach(function (q) {
    if (pick.length >= nQ) return;
    if ((q.t === 'oeuvre' || q.t === 'opinion') && has(q.t)) return;
    if (pick.some(function (p) { return like(p, q); })) return;
    pick.push(q);
  });
  // not enough in the data: a lexical field of the printed text, quiz items, then one or two words of the chapter
  const room = function () { return pick.length < nQ - (has('oeuvre') ? 0 : 1); };
  if (room() && passage.texte && !has('lexique')) { const lx = lexiqueQuestion(passage.texte); if (lx) pick.push(lx); }
  shuffle(quizQuestions(ch)).forEach(function (q) { if (room() && fresh(q) && !pick.some(function (p) { return like(p, q); })) pick.push(q); });
  shuffle(vocabQuestions(ch, b)).slice(0, nQ >= 8 ? 3 : 1).forEach(function (q) { if (room() && fresh(q)) pick.push(q); });
  if (!has('oeuvre')) {
    if (pick.length >= nQ) {
      let drop = -1;
      for (let i = pick.length - 1; i >= 0; i--) if (pick[i].t === 'comprehension') { drop = i; break; }
      pick.splice(drop === -1 ? pick.length - 1 : drop, 1);
    }
    pick.unshift(ficheQuestion(b));
  }
  // growing difficulty: the work and the situation first, the opinion last
  pick = pick.map(function (q, i) { return { q: q, i: i }; }).sort(function (a, c) {
    const ra = RANK[a.q.t] === undefined ? 3 : RANK[a.q.t], rc = RANK[c.q.t] === undefined ? 3 : RANK[c.q.t];
    return ra - rc || a.i - c.i;
  }).map(function (x) { return x.q; });
  // points: the data marks, scaled to 12 by halves
  const raw = pick.reduce(function (s, q) { return s + q.pts; }, 0) || 1;
  pick.forEach(function (q) { q.pts = Math.max(0.5, Math.round(q.pts * ET / raw * 2) / 2); });
  let diff = ET - pick.reduce(function (s, q) { return s + q.pts; }, 0), guard = 0;
  while (Math.abs(diff) >= 0.5 && guard++ < 40) {
    const step = diff > 0 ? 0.5 : -0.5;
    let k = 0;
    for (let i = 1; i < pick.length; i++) if (diff > 0 ? pick[i].pts < pick[k].pts : pick[i].pts > pick[k].pts) k = i;
    if (pick[k].pts + step < 0.5) break;
    pick[k].pts += step; diff -= step;
  }

  // the writing topic: the exam's own topic most of the time, else another one of the same chapters or work
  const others = writingTopics(b, from, to, e);
  const w = e && e.writing && (Math.random() < 0.6 || !others.length) ? { sujet: e.writing.sujet, ar: e.writing.ar || '', plan: e.writing.plan || [], model: e.writing.model || [], grille: e.writing.grille || '' }
    : others.length ? rnd(others) : null;

  return {
    id: 'dv' + Date.now().toString(36), book: b.id, from: from, to: to, list: list ? list.slice() : null, dur: F.dur, sup: sup, chTitle: strip(ch.title),
    passage: passage, qs: pick, w: w, answers: {}, start: 0, end: 0, report: null, made: store.today()
  };
}

// ---------------------------------------------------------------- views
export function devoirView(bookArg, nArg) {
  const cur = tidy(store.devoir());
  if (!F.book || (bookArg && getBook(bookArg))) setBook(bookArg || (cur && cur.book) || store.settings().book || 'boite');
  if (nArg && (!cur || !cur.start || cur.report)) {
    const b = getBook(F.book);
    F.n = Math.max(1, Math.min(+nArg, b.chapters.length)); F.mode = 'one';
  }
  let inner;
  if (cur && cur.report && cur.report.pending) inner = selfView(cur);
  else if (cur && cur.report) inner = resultView(cur);
  else if (cur && cur.start) inner = paperView(cur);
  else inner = setupView(cur);
  return {
    title: 'Devoir surveillé',
    note: cur && cur.start && !cur.report ? null : { key: 'devoir', label: 'Devoir surveillé' },
    html: '<div id="dv-root">' + inner + '</div>',
    after: after
  };
}

function head(b, sub) {
  return '<div class="card chapter-head dv-head" style="background:' + b.color + '"><div class="head-flex"><div class="head-text">' +
    '<span class="kicker">Contrôle continu · ' + esc(b.title) + '</span><h1>Devoir surveillé</h1>' +
    '<p class="dv-head-sub">' + sub + '</p>' +
    (showAr() ? '<p class="ar-title" lang="ar">فرض محروس</p>' : '') +
    '</div><div class="head-art head-ico">' + icon('timer') + '</div></div></div>';
}

function setupView(cur) {
  const b = getBook(F.book), max = b.chapters.length, U = unitCap(b);
  if (F.mode === 'mine' && !scope(b.id)) F.mode = 'upto';
  const bookChips = '<div class="pv-chips" role="group" aria-label="Choisir l’œuvre">' + books().map(function (x) {
    return '<button type="button" class="bk-chip' + (x.id === b.id ? ' on' : '') + '" data-dv="book" data-b="' + x.id + '" aria-pressed="' + (x.id === b.id) + '"><i style="background:' + x.color + '"></i>' + esc(x.title) + '</button>';
  }).join('') + '</div>';
  const opts = [];
  for (let n = 1; n <= max; n++) opts.push('<option value="' + n + '"' + (n === F.n ? ' selected' : '') + '>' + U + ' ' + n + ' · ' + esc(strip(b.chapters[n - 1].title)) + '</option>');
  const seg = function (name, list, val) {
    return '<div class="seg dv-seg" role="group">' + list.map(function (o) {
      return '<button type="button" data-dv="' + name + '" data-v="' + o[0] + '" class="' + (String(o[0]) === String(val) ? 'on' : '') + '" aria-pressed="' + (String(o[0]) === String(val)) + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  };
  const ready = cur && !cur.start && !cur.report && cur.book === b.id;
  const hist = store.devoirHistory().slice(-6).reverse();
  return view([
    head(b, 'Le contrôle en classe : un texte, des questions, une courte production écrite. Noté sur 20, comme ton professeur.'),
    '<div class="card dv-how"><ul class="dv-facts">' +
      '<li>' + icon('book-open') + '<span><b>Seulement ce que ta classe a vu</b>Tu choisis jusqu’où vous êtes arrivés.</span></li>' +
      '<li>' + icon('list') + '<span><b>Compréhension · 12 points</b>6 à 8 questions sur un texte, de la plus simple à la plus difficile.</span></li>' +
      '<li>' + icon('pen') + '<span><b>Production écrite · 8 points</b>Un sujet court, noté avec la grille officielle.</span></li>' +
      '<li>' + icon('refresh') + '<span><b>Un sujet nouveau à chaque fois</b>Ton voisin n’aura pas le même.</span></li></ul></div>',
    section('dv-set', 'route', 'Ton devoir', 'Trois choix, puis Miftah prépare le sujet.'),
    '<div class="card dv-form">' +
      '<p class="dv-lab">1. L’œuvre</p>' + bookChips +
      '<p class="dv-lab">2. Le programme du devoir</p>' +
        seg('mode', (scope(b.id) ? [['mine', 'Mon contrôle']] : []).concat([['upto', 'Jusqu’au ' + unit(b)], ['one', 'Un seul ' + unit(b)]]), F.mode) +
        (F.mode === 'mine' ? '<p class="small dv-range dv-mine">' + icon('timer') + ' Les ' + unit(b) + 's de ton contrôle : <b>' + rangesText(scope(b.id)) + '</b>. <button type="button" class="link-btn" data-st="open" data-b="' + b.id + '">Changer ›</button></p>' :
        '<label class="small muted dv-sel-lab" for="dv-n">' + (F.mode === 'one' ? 'Quel ' + unit(b) + ' ?' : 'Ta classe est arrivée au…') + '</label>' +
        '<select id="dv-n" class="ex-select" data-dv="n">' + opts.join('') + '</select>' +
        '<p class="small muted dv-range">' + icon('check') + ' ' + (F.mode === 'one' ? 'Le devoir porte sur le ' + unit(b) + ' ' + F.n + ' seulement.' : 'Le devoir porte sur les ' + unit(b) + 's 1 à ' + F.n + ', jamais plus loin.') + '</p>') +
      '<p class="dv-lab">3. La durée</p>' +
        seg('dur', [[60, '1 heure'], [120, '2 heures']], F.dur) +
        '<p class="small muted dv-range">' + (F.dur >= 120 ? '8 questions et une production écrite d’une vingtaine de lignes.' : '6 questions et une production écrite d’environ 15 lignes.') + '</p>' +
      (ready ? '' : '<button type="button" class="btn btn-gold btn-lg dv-go" data-dv="make"' + (busy ? ' disabled' : '') + '>' + icon('sparkles') + ' Préparer mon devoir</button>') +
    '</div>',
    ready ? readyCard(cur) : '',
    hist.length ? section('dv-hist', 'chart', 'Mes devoirs', 'Les derniers devoirs que tu as rendus.') +
      '<div class="card dv-hist"><ul>' + hist.map(function (h) {
        const hb = getBook(h.book);
        return '<li><span class="dv-h-n dv-' + (h.total >= 14 ? 'good' : h.total >= 10 ? 'mid' : 'low') + '">' + fmtN(h.total) + '<small>/20</small></span>' +
          '<span class="dv-h-t"><b>' + esc(hb ? hb.title : h.book) + ' · ' + (hb ? rangeLabel(hb, h) : '') + '</b><small>' + frDate(h.d) + ' · texte du ' + (hb ? unit(hb) : 'chapitre') + ' ' + num(h.sup, 1) +
          (h.self ? ' · auto-correction' : '') + '</small></span></li>';
      }).join('') + '</ul></div>' : ''
  ]);
}

function readyCard(d) {
  const b = getBook(d.book);
  return '<div class="card dv-ready" id="dv-ready"><span class="kicker">' + icon('check-circle') + ' Ton sujet est prêt</span>' +
    '<ul class="dv-sum"><li><b>' + rangeLabel(b, d) + '</b><span>programme</span></li><li><b>' + (d.dur >= 120 ? '2 h' : '1 h') + '</b><span>durée</span></li>' +
      '<li><b>' + d.qs.length + '</b><span>questions</span></li><li><b>20</b><span>points</span></li></ul>' +
    '<p class="small">Mets-toi au calme, ferme ton livre et tes cahiers' + (d.passage && d.passage.texte ? '' : ' (sauf pour relire le passage indiqué)') + '. Le chronomètre démarre quand tu commences. Le Prof IA, les résumés et la traduction sont cachés jusqu’à la fin.</p>' +
    '<div class="row dv-ready-btns"><button type="button" class="btn btn-gold btn-lg" data-dv="start">' + icon('play') + ' Commencer le devoir</button>' +
      '<button type="button" class="btn btn-ghost" data-dv="make">' + icon('refresh') + ' Un autre sujet</button></div></div>';
}

function passageHtml(b, d) {
  const p = d.passage || {};
  return '<div class="card dv-text">' +
    '<p><span class="chip chip-gold">' + unitCap(b) + ' ' + d.sup + '</span> <b>' + esc(d.chTitle || '') + '</b></p>' +
    (p.desc ? '<p>' + safe(p.desc) + '</p>' : '') +
    (p.texte ? '<blockquote class="ex-texte" lang="fr">' + p.texte.map(function (x) { return '<p>' + safe(x) + '</p>'; }).join('') +
      '<footer>' + (p.source ? esc(p.source) : esc(b.author) + ', ' + esc(b.title) + ', chapitre ' + d.sup + ' (' + b.year + ').') + '</footer></blockquote>'
      : '<p class="notice">' + icon('book') + ' Le texte n’est pas reproduit ici car ' + (b.id === 'antigone' ? 'la pièce est protégée' : 'le roman est protégé') + ' par le droit d’auteur. Ouvre ton livre à ce passage, comme le jour du devoir.</p>') +
  '</div>';
}

function lines(d) { return d.dur >= 120 ? 'une vingtaine de lignes' : 'une quinzaine de lignes'; }

function paperView(d) {
  const b = getBook(d.book), a = d.answers || {};
  const qs = d.qs.map(function (q, i) {
    return '<div class="card eq dv-q"><p class="dv-qh"><span class="dv-qn">' + (i + 1) + '</span><span class="chip pts">' + fmtN(q.pts) + ' pt' + (q.pts > 1 ? 's' : '') + '</span></p>' +
      '<p class="dv-qq">' + safe(q.q) + '</p>' +
      '<textarea rows="3" data-dvq="' + i + '" aria-label="Réponse à la question ' + (i + 1) + '" placeholder="Ta réponse…">' + esc(a[i] || '') + '</textarea></div>';
  }).join('');
  const w = d.w;
  return view([
    '<div class="ex-live-bar dv-bar"><span class="elb-dot"></span><span class="elb-t"><small>Devoir en cours · ' + rangeLabel(b, d) + '</small><b id="dv-clock">' + fmtClock(timeLeft(d)) + '</b></span>' +
      '<button type="button" class="btn btn-gold" data-dv="submit">Rendre ma copie</button>' +
      '<button type="button" class="icon-btn elb-x" data-dv="stop" aria-label="Abandonner le devoir" title="Abandonner">' + icon('close') + '</button></div>',
    '<div class="card dv-paper-h"><span class="kicker">' + esc(b.title) + ' · ' + esc(b.author) + '</span><h1>Devoir surveillé</h1>' +
      '<p class="small muted">' + rangeLabel(b, d) + ' · ' + (d.dur >= 120 ? '2 heures' : '1 heure') + ' · Compréhension (12 pts) + Production écrite (8 pts). Réponds par des phrases complètes ; tes réponses sont enregistrées à chaque mot.</p></div>',
    section('dv-texte', 'note', 'Le texte', d.passage && d.passage.texte ? 'Lis-le deux fois avant de répondre.' : 'Ouvre ton livre à ce passage.'),
    passageHtml(b, d),
    section('dv-etude', 'search', 'I. Compréhension', ET + ' points'),
    '<div>' + qs + '</div>',
    section('dv-ecrit', 'pen', 'II. Production écrite', EC + ' points'),
    w ? '<div class="card eq dv-w"><p><strong>' + safe(w.sujet) + '</strong></p>' +
      '<p class="small muted">' + icon('check') + ' Rédige ' + lines(d) + ' : introduction, deux arguments avec un exemple chacun, conclusion.</p>' +
      photoBanner('dv-wt') +
      '<textarea id="dv-wt" data-dvq="w" style="min-height:220px" aria-label="Production écrite" placeholder="Introduction…\n\nDéveloppement…\n\nConclusion…">' + esc(a.w || '') + '</textarea>' +
      '<p class="small muted dv-wc" id="dv-wc">' + words(a.w) + ' mots</p>' +
      '<div class="row">' + photoMoreButton('dv-wt') + '</div></div>' : '',
    '<div class="card ex-finish center dv-finish" id="dv-finish"><p style="margin-top:0"><strong>Tu as fini ?</strong><br><span class="small muted">Relis-toi : l’orthographe, les accords, les guillemets de tes citations.</span></p>' +
      '<button type="button" class="btn btn-gold btn-lg" data-dv="submit">' + icon('check-circle') + ' Rendre ma copie</button>' +
      '<p class="small muted" style="margin:10px 0 0">' + icon('sparkles') + ' L’IA corrige chaque question et ta production écrite.</p></div>'
  ]);
}

// ---------------------------------------------------------------- self-correction (no AI)
function selfView(d) {
  const b = getBook(d.book), r = d.report, a = d.answers || {};
  const qs = d.qs.map(function (q, i) {
    const ans = String(a[i] || '').trim(), n = r.notes[i];
    const v = r.self && r.self[i] !== undefined ? r.self[i] : null;
    const btn = function (val, label, cls) {
      return '<button type="button" class="btn btn-sm ' + cls + (v === val ? ' on' : '') + '" data-dv="sq" data-i="' + i + '" data-v="' + val + '" aria-pressed="' + (v === val) + '">' + label + '</button>';
    };
    return '<div class="card eq dv-sq' + (v !== null || !ans ? ' done' : '') + '"><p class="dv-qh"><span class="dv-qn">' + (i + 1) + '</span><span class="chip pts">' + fmtN(q.pts) + ' pt' + (q.pts > 1 ? 's' : '') + '</span></p>' +
      '<p class="dv-qq">' + safe(q.q) + '</p>' +
      '<p class="dv-mine"><span class="wr-lab">Ma réponse</span>' + (ans ? esc(ans) : '<i class="muted">Pas de réponse : 0 point.</i>') + '</p>' +
      '<div class="model"><strong>Réponse modèle :</strong> ' + safe(q.model) + '</div>' +
      (ans ? '<div class="fb-self-q"><span>Ma réponse est…</span><span class="fb-self-btns">' + btn(1, 'Juste', '') + btn(0.5, 'En partie', 'btn-soft') + btn(0, 'À revoir', 'btn-ghost') + '</span></div>' : '') +
      (n && n.c ? '<p class="small">' + esc(n.c) + '</p>' : '') + '</div>';
  }).join('');
  const grid = r.srcEc === 'self' ? GRID.map(function (g) {
    return '<fieldset class="wr-grid dv-grid"><legend>' + g[0] + ' <small>/ 4</small></legend>' + g[2].map(function (c) {
      const on = r.grid && r.grid.indexOf(c[0]) !== -1;
      return '<label class="wr-check"><input type="checkbox" data-dv="grid" value="' + c[0] + '"' + (on ? ' checked' : '') + '><span><b>' + c[1] + '</b><small>' + c[2] + ' · 0,8 point</small></span></label>';
    }).join('') + '</fieldset>';
  }).join('') : '';
  const w = d.w || {};
  return view([
    head(b, rangeLabel(b, d) + ' · copie rendue'),
    '<div class="card eb-self dv-selfh">' + icon('offline') + '<span><b>Corrige-toi toi-même : pas de note inventée.</b> La correction par l’IA n’est pas disponible (' + esc(reasonText(r.reason || '')) + '). ' +
      'Compare chaque réponse avec la réponse modèle, honnêtement, puis calcule ta note.' +
      (showAr() ? '<span class="ar-inline" lang="ar" dir="rtl">قارن كل جواب بالجواب النموذجي وقيّم نفسك بصدق.</span>' : '') + '</span></div>',
    r.srcEt === 'self' ? section('dv-sq', 'search', 'I. Compréhension', 'Juste = tous les points · En partie = la moitié') + '<div>' + qs + '</div>' : '',
    r.srcEc === 'self' ? section('dv-sw', 'pen', 'II. Production écrite', 'Coche ce que ton texte réussit vraiment') +
      '<div class="card dv-w"><p><strong>' + safe(w.sujet) + '</strong></p><details class="dv-mytext"><summary>Relire mon texte (' + words(a.w) + ' mots)</summary><p>' + esc(a.w || '').replace(/\n/g, '<br>') + '</p></details>' +
      grid +
      ((w.plan && w.plan.length) || (w.model && w.model.length) ? '<details class="wr-model"><summary>' + icon('book-open') + ' Plan et texte modèles</summary>' +
        (w.plan && w.plan.length ? '<ol>' + w.plan.map(function (p) { return '<li>' + safe(p) + '</li>'; }).join('') + '</ol>' : '') +
        (w.model || []).map(function (p) { return '<p>' + safe(p) + '</p>'; }).join('') + '</details>' : '') + '</div>' : '',
    '<div class="card center dv-calc"><p class="small muted" id="dv-left">' + selfLeft(d) + '</p>' +
      '<button type="button" class="btn btn-gold btn-lg" data-dv="selfdone"' + (selfMissing(d) ? ' disabled' : '') + '>' + icon('check-circle') + ' Calculer ma note</button></div>'
  ]);
}
function selfMissing(d) {
  const r = d.report, a = d.answers || {};
  if (r.srcEt !== 'self') return 0;
  let n = 0;
  d.qs.forEach(function (q, i) { if (String(a[i] || '').trim() && !(r.self && r.self[i] !== undefined)) n++; });
  return n;
}
function selfLeft(d) {
  const m = selfMissing(d);
  return m ? 'Encore ' + m + ' réponse' + (m > 1 ? 's' : '') + ' à évaluer.' : 'Tout est évalué : calcule ta note.';
}

// ---------------------------------------------------------------- result
function resultView(d) {
  const b = getBook(d.book), r = d.report, a = d.answers || {}, s = r.total;
  const C = 2 * Math.PI * 52;
  const tone = s >= 14 ? 'good' : s >= 10 ? 'mid' : 'low';
  const ring = '<svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="52"/>' +
    '<circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="' + (C * s / 20).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 60 60)"/></svg>';
  const src = function (x) { return x === 'ai' ? icon('sparkles') + ' corrigé par l’IA' : x === 'self' ? icon('check-circle') + ' auto-correction' : 'pas de réponse'; };
  const bar = function (name, v, max, x) {
    return '<div class="wr-axis"><div class="wr-axis-h"><b>' + name + '</b><span><b>' + fmtN(v) + '</b> / ' + max + '</span></div>' +
      '<div class="wr-axis-m"><span style="transform:scaleX(' + Math.min(1, v / max).toFixed(3) + ')"></span></div><small class="eb-src">' + src(x) + '</small></div>';
  };
  const qs = d.qs.map(function (q, i) {
    const n = r.notes[i] || { note: 0, max: q.pts };
    const cls = n.note >= n.max * 0.75 ? 'good' : n.note >= n.max * 0.4 ? 'mid' : 'low';
    return '<li><span class="eb-n eb-' + cls + '">' + fmtN(n.note) + '<small>/' + fmtN(n.max) + '</small></span>' +
      '<span class="eb-q"><b>Question ' + (i + 1) + '</b>' + (n.c ? esc(n.c) : '<span class="muted">' + esc(strip(q.q).slice(0, 90)) + '</span>') +
      '<details class="dv-corr"><summary>Question, ma réponse et corrigé</summary><p class="dv-qq">' + safe(q.q) + '</p>' +
        '<p class="dv-mine"><span class="wr-lab">Ma réponse</span>' + (String(a[i] || '').trim() ? esc(a[i]) : '<i class="muted">Pas de réponse.</i>') + '</p>' +
        '<div class="model"><strong>Réponse modèle :</strong> ' + safe(q.model) + '</div></details></span></li>';
  }).join('');
  const list = function (title, items, cls) {
    return items && items.length ? '<div class="eb-list ' + cls + '"><b>' + title + '</b><ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '';
  };
  const w = d.w || {};
  const used = r.used ? Math.round(r.used / 60) : 0;
  const U = b.unitLabel === 'Partie' ? 'la partie ' : 'le chapitre ';
  const weak = r.ec < EC / 2 && words(a.w) > 20;
  return view([
    head(b, rangeLabel(b, d) + ' · copie corrigée'),
    '<div class="card ex-bulletin dv-bulletin" id="dv-res">' +
      '<div class="eb-top"><div class="wr-ring-box eb-ring wr-' + tone + '">' + ring + '<span class="wr-ring-n"><b>' + fmtN(s) + '</b>/20</span></div>' +
        '<div class="eb-head"><span class="kicker">Devoir surveillé · ' + frDate(r.d) + (used ? ' · ' + used + ' min' : '') + '</span>' +
          '<strong>' + mention(s) + '</strong>' + (r.resume ? '<p>' + esc(r.resume) + '</p>' : '') + '</div></div>' +
      '<div class="wr-axes">' + bar('Compréhension', r.et, ET, r.srcEt) + bar('Production écrite', r.ec, EC, r.srcEc) + '</div>' +
      '<h3 class="wr-h3">Question par question</h3><ol class="eb-qs">' + qs + '</ol>' +
      (r.essay ? '<h3 class="wr-h3">Production écrite</h3><p class="eb-essay"><span class="chip">Discours ' + fmtN(r.essay.discours) + ' / 5</span> <span class="chip">Langue ' + fmtN(r.essay.langue) + ' / 5</span> <span class="small muted">ramené sur ' + EC + '</span></p>' +
        (r.essay.resume ? '<p class="small">' + esc(r.essay.resume) + '</p>' : '') : '') +
      ((w.plan && w.plan.length) || (w.model && w.model.length) ? '<details class="wr-model"><summary>' + icon('book-open') + ' Plan et texte modèles du sujet</summary>' +
        (w.plan && w.plan.length ? '<ol>' + w.plan.map(function (p) { return '<li>' + safe(p) + '</li>'; }).join('') + '</ol>' : '') +
        (w.model || []).map(function (p) { return '<p>' + safe(p) + '</p>'; }).join('') + '</details>' : '') +
      '<div class="eb-lists">' + list('Tes points forts', r.forts, 'ok') + list('À travailler', r.travail, 'todo') + '</div>' +
      (r.ar && showAr() ? '<div class="ar" dir="rtl" lang="ar">' + esc(r.ar) + '</div>' : '') +
      '<div class="dv-next"><b>' + icon('route') + ' À revoir</b><ul>' +
        '<li><a href="#/livre/' + b.id + '/chapitre/' + d.sup + '">' + U + d.sup + ' · ' + esc(d.chTitle || '') + '</a> : le texte de ton devoir.</li>' +
        (weak ? '<li><a href="#/atelier">L’atelier d’argumentation</a> : trouver deux arguments et un exemple.</li>' : '') +
        (r.nErr ? '<li><a href="#/fautes">Mes fautes (' + r.nErr + ')</a> : les fautes de langue relevées dans ta copie.</li>' : '') +
        '<li><a href="#/examen/banque">La banque de questions</a> : t’entraîner sur un type de question.</li></ul></div>' +
      '<div class="row eb-actions">' +
        shareButton({ kind: 'Devoir surveillé', title: b.title + ' · ' + rangeLabel(b, d), score: s, max: 20, sub: mention(s), color: b.color }) +
        '<button type="button" class="btn btn-gold" data-dv="new">' + icon('sparkles') + ' Nouveau devoir</button>' +
        '<button type="button" class="btn btn-ghost" data-dv="again">' + icon('refresh') + ' Refaire ce sujet</button></div></div>'
  ]);
}

// ---------------------------------------------------------------- marking
async function submit(timeUp) {
  const d = store.devoir();
  if (!d || !d.start || d.report || busy) return;
  saveAll();
  const a = d.answers || {};
  const answered = d.qs.filter(function (q, i) { return String(a[i] || '').trim(); }).length;
  const essay = !!String(a.w || '').trim();
  if (!answered && !essay) {
    if (timeUp) { d.start = 0; d.end = 0; store.setDevoir(d); stopTick(); rerender(); toast('Temps écoulé, et aucune réponse écrite.'); return; }
    toast('Réponds d’abord à au moins une question.'); return;
  }
  const missing = d.qs.length - answered;
  if (!timeUp && (missing > 0 || (d.w && !essay)) && !window.confirm('Il te reste ' + (missing > 0 ? missing + ' question(s) sans réponse' : '') +
      (missing > 0 && d.w && !essay ? ' et ' : '') + (d.w && !essay ? 'la production écrite' : '') + '. Rendre ta copie quand même ?')) return;
  busy = true;
  stopTick();
  const used = Math.round((Math.min(Date.now(), d.end) - d.start) / 1000);
  const box = document.getElementById('dv-finish');
  if (box) {
    box.innerHTML = '<div class="ex-grading"><span class="spinner dark" aria-hidden="true"></span><b>Correction de ta copie…</b>' +
      '<ul><li id="dv-g1">' + icon('search') + ' Compréhension</li><li id="dv-g2">' + icon('pen') + ' Production écrite</li></ul><small class="muted">Environ 10 secondes.</small></div>';
    if (box.scrollIntoView) box.scrollIntoView({ block: 'center' });
  }
  const done = function (idEl) { return function (r) { const li = document.getElementById(idEl); if (li) li.classList.add('ok'); return r; }; };
  const b = getBook(d.book), ch = b.chapters[d.sup - 1];
  const ctx = strip((d.passage.texte ? d.passage.texte.join(' ') + ' ' : '') + (d.passage.desc || '') + ' ' + (ch ? ch.resume.join(' ') : '')).slice(0, 8800);
  const pEt = answered ? askAI({ task: 'exam', book: b.title, chapter: d.sup, chapterTitle: d.chTitle || '', context: ctx, arabic: showAr(),
    items: d.qs.map(function (q, i) { return { q: strip(q.q), pts: q.pts, model: strip(q.model), answer: String(a[i] || '') }; }) }).then(done('dv-g1'))
    : Promise.resolve(null).then(done('dv-g1'));
  const pEc = essay && d.w ? askAI({ task: 'essay', sujet: strip(d.w.sujet), answer: a.w, arabic: showAr() }).then(done('dv-g2')) : Promise.resolve(null).then(done('dv-g2'));
  let res;
  try { res = await Promise.all([pEt, pEc]); } catch (err) { res = [{ ok: false, reason: 'network' }, { ok: false, reason: 'network' }]; }
  busy = false;
  refreshQuota();
  const rEt = answered ? res[0] : null, rEc = essay ? res[1] : null;
  const r = { d: store.today(), used: used, notes: [], self: {}, grid: [] };
  const aiNotes = rEt && rEt.ok && rEt.result && rEt.result.notes ? rEt.result.notes : null;
  d.qs.forEach(function (q, i) {
    const ans = String(a[i] || '').trim();
    let n = null;
    if (aiNotes) for (let k = 0; k < aiNotes.length; k++) if (aiNotes[k].i === i) n = aiNotes[k];
    const note = !ans ? 0 : n ? Math.max(0, Math.min(q.pts, +n.note || 0)) : null;
    r.notes.push({ note: note, max: q.pts, c: !ans ? 'Pas de réponse.' : n ? n.commentaire || '' : '' });
  });
  r.srcEt = !answered ? 'none' : aiNotes ? 'ai' : 'self';
  if (aiNotes) { r.resume = rEt.result.resume || ''; r.forts = rEt.result.pointsForts || []; r.travail = rEt.result.aTravailler || []; r.ar = rEt.result.explicationAr || ''; }
  else if (rEt) r.reason = rEt.reason;
  if (rEc && rEc.ok && rEc.result && typeof rEc.result.score === 'number') {
    r.srcEc = 'ai';
    r.ec = Math.round(Math.max(0, Math.min(10, rEc.result.score)) * EC / 10 * 4) / 4;
    r.essay = { discours: rEc.result.discours || 0, langue: rEc.result.langue || 0, resume: rEc.result.resume || '' };
    if (rEc.result.erreurs && rEc.result.erreurs.length) { store.addMistakes(rEc.result.erreurs); r.nErr = rEc.result.erreurs.length; }
  } else if (essay && d.w) { r.srcEc = 'self'; if (rEc && !r.reason) r.reason = rEc.reason; }
  else { r.srcEc = 'none'; r.ec = 0; }
  r.pending = r.srcEt === 'self' || r.srcEc === 'self';
  d.report = r;
  store.setDevoir(d);
  if (!r.pending) finalize(d);
  else { rerender(); window.scrollTo(0, 0); toast('Correction IA indisponible : corrige-toi avec les réponses modèles.'); }
}

// totals, question types, history; the result page
function finalize(d) {
  const r = d.report;
  let et = 0;
  d.qs.forEach(function (q, i) {
    const n = r.notes[i];
    if (r.srcEt === 'self' && n.note === null) n.note = Math.round(q.pts * (r.self[i] || 0) * 4) / 4;
    if (n.note === null) n.note = 0;
    et += n.note;
    if (String((d.answers || {})[i] || '').trim()) store.recordQType(q.t || 'comprehension', q.pts ? n.note / q.pts : 0);
  });
  r.et = Math.round(et * 4) / 4;
  if (r.srcEc === 'self') {
    r.ec = Math.round(r.grid.length * EC / 10 * 4) / 4;
    const di = r.grid.filter(function (k) { return GRID[0][2].some(function (c) { return c[0] === k; }); }).length;
    r.essay = { discours: di, langue: r.grid.length - di, resume: 'Auto-évaluation sur la grille officielle.' };
  }
  r.total = Math.round((r.et + (r.ec || 0)) * 4) / 4;
  r.pending = false;
  if (!r.forts && !r.travail) {
    const low = d.qs.filter(function (q, i) { return r.notes[i].note < q.pts / 2; }).map(function (q) { return q.t; });
    r.travail = low.length ? ['Revois les questions où tu as eu moins de la moitié des points : compare avec la réponse modèle.'] : [];
  }
  store.setDevoir(d);
  store.addDevoirResult({ id: d.id, d: r.d, book: d.book, from: d.from, to: d.to, list: d.list || null, sup: d.sup, total: r.total, et: r.et, ec: r.ec, self: r.srcEt === 'self' || r.srcEc === 'self' ? 1 : 0 });
  rerender();
  window.scrollTo(0, 0);
  toast('Copie corrigée : ' + fmtN(r.total) + ' / 20');
}

// ---------------------------------------------------------------- clock and events
function stopTick() { clearInterval(tick); tick = null; }
function startTick() {
  stopTick();
  const run = function () {
    const d = store.devoir(), el = document.getElementById('dv-clock');
    if (!d || !d.start || d.report || !el) { stopTick(); return; }
    const left = timeLeft(d);
    el.textContent = fmtClock(left);
    const bar = el.parentNode && el.parentNode.parentNode;
    if (bar) bar.classList.toggle('late', left < 600);
    if (!left) { stopTick(); toast('Temps écoulé : ta copie est ramassée.'); submit(true); }
  };
  run();
  tick = setInterval(run, 1000);
}
// leaving the page or the app: the answers typed in the last half second are kept too
function leave() { if (typing) { clearTimeout(typing); typing = null; saveAll(); } }
window.addEventListener('hashchange', function () { leave(); stopTick(); });
window.addEventListener('pagehide', leave);

function saveAll() {
  typing = null;
  const d = store.devoir(), root = document.getElementById('dv-root');
  if (!d || !root || !d.start || d.report) return;
  const boxes = root.querySelectorAll('textarea[data-dvq]');
  if (!d.answers) d.answers = {};
  for (let i = 0; i < boxes.length; i++) d.answers[boxes[i].getAttribute('data-dvq')] = boxes[i].value;
  store.setDevoir(d);
}

// quiet: the same page with one choice changed, without replaying the entrance of every block
function rerender(quiet) {
  const root = document.getElementById('dv-root');
  if (!root) return;
  root.classList.toggle('dv-quiet', !!quiet);
  const out = devoirView();
  const tmp = document.createElement('div');
  tmp.innerHTML = out.html;
  root.innerHTML = tmp.firstChild.innerHTML;
  sync();
}
// what depends on the state: the exam mode (help hidden) and the clock
function sync() {
  const d = store.devoir();
  const live = !!(d && d.start && !d.report);
  document.body.classList.toggle('exam-live', live);
  if (live) {
    if (!timeLeft(d)) { toast('Temps écoulé : ta copie est ramassée.'); submit(true); }
    else startTick();
  } else stopTick();
}

let bound = null;
function after() {
  sync();
  const root = document.getElementById('dv-root');
  if (!root || bound === root) return;
  bound = root;
  root.addEventListener('input', function (ev) {
    const t = ev.target;
    if (!t.hasAttribute || !t.hasAttribute('data-dvq')) return;
    if (t.id === 'dv-wt') { const wc = document.getElementById('dv-wc'); if (wc) wc.textContent = words(t.value) + ' mots'; }
    clearTimeout(typing);
    typing = setTimeout(saveAll, 500);
  });
  root.addEventListener('change', function (ev) {
    const t = ev.target, a = t.getAttribute && t.getAttribute('data-dv');
    if (a === 'n') { F.n = +t.value; rerender(true); }
    else if (a === 'grid') {
      const d = store.devoir();
      if (!d || !d.report) return;
      const k = t.value, g = d.report.grid || [];
      d.report.grid = t.checked ? (g.indexOf(k) === -1 ? g.concat([k]) : g) : g.filter(function (x) { return x !== k; });
      store.setDevoir(d);
    }
  });
  root.addEventListener('click', async function (ev) {
    const el = ev.target.closest('[data-dv]');
    if (!el || el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
    const a = el.getAttribute('data-dv');
    const d = store.devoir();
    if (a === 'book') { setBook(el.getAttribute('data-b')); rerender(true); }
    else if (a === 'mode') { F.mode = el.getAttribute('data-v'); rerender(true); }
    else if (a === 'dur') { F.dur = +el.getAttribute('data-v'); rerender(true); }
    else if (a === 'make') {
      if (busy) return;
      busy = true;
      el.disabled = true;
      let paper = null;
      try { paper = await build(); } catch (err) { paper = null; }
      busy = false;
      if (!paper) { el.disabled = false; toast('Impossible de préparer le sujet. Vérifie ta connexion et réessaie.'); return; }
      store.setDevoir(paper);
      rerender();
      const c = document.getElementById('dv-ready');
      if (c && c.scrollIntoView) c.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } else if (a === 'start') {
      if (!d) return;
      d.start = Date.now(); d.end = d.start + d.dur * 60000; d.answers = {};
      store.setDevoir(d);
      rerender();
      window.scrollTo(0, 0);
    } else if (a === 'submit') submit(false);
    else if (a === 'stop') {
      if (!d || !window.confirm('Abandonner ce devoir ? Tes réponses seront effacées et le sujet restera prêt.')) return;
      d.start = 0; d.end = 0; d.answers = {};
      store.setDevoir(d);
      rerender();
    } else if (a === 'sq') {
      if (!d || !d.report) return;
      const i = el.getAttribute('data-i'), v = +el.getAttribute('data-v');
      if (!d.report.self) d.report.self = {};
      d.report.self[i] = v;
      store.setDevoir(d);
      const btns = el.parentNode.querySelectorAll('[data-dv="sq"]');
      for (let k = 0; k < btns.length; k++) { const on = btns[k] === el; btns[k].classList.toggle('on', on); btns[k].setAttribute('aria-pressed', on); }
      const card = el.closest('.dv-sq');
      if (card) card.classList.add('done');
      const left = document.getElementById('dv-left'), go = root.querySelector('[data-dv="selfdone"]');
      if (left) left.textContent = selfLeft(d);
      if (go) go.disabled = !!selfMissing(d);
    } else if (a === 'selfdone') {
      if (!d || !d.report || selfMissing(d)) return;
      finalize(d);
    } else if (a === 'new') {
      store.setDevoir(null);
      if (d) { F.book = d.book; F.dur = d.dur; F.n = d.to; F.mode = d.list && scope(d.book) ? 'mine' : d.from === d.to && d.to !== 1 ? 'one' : 'upto'; }
      rerender();
      window.scrollTo(0, 0);
    } else if (a === 'again') {
      if (!d) return;
      d.start = 0; d.end = 0; d.answers = {}; d.report = null; d.id = 'dv' + Date.now().toString(36);
      store.setDevoir(d);
      rerender();
      window.scrollTo(0, 0);
    }
  });
}

// on the home page: a devoir whose clock is running
export function devoirBanner() {
  const d = tidy(store.devoir());
  if (!d || !d.start || d.report) return '';
  const b = getBook(d.book), left = timeLeft(d);
  if (!b) return '';
  return '<a class="card ex-live-home" href="#/devoir"><span class="elb-dot"></span><span class="elh-t"><small>Devoir surveillé en cours</small><b>' + esc(b.title) + ' · ' + rangeLabel(b, d) + '</b></span>' +
    '<span class="elh-left">' + (left ? fmtClock(left) : 'Temps écoulé') + '</span>' + icon('arrow') + '</a>';
}

// a paper for these choices, without saving it (used by the design checks)
export function buildPaper(book, mode, n, dur) {
  const keep = { book: F.book, mode: F.mode, n: F.n, dur: F.dur };
  F.book = book; F.mode = mode; F.n = n; F.dur = dur;
  return build().then(function (p) { Object.assign(F, keep); return p; }, function (e) { Object.assign(F, keep); throw e; });
}
