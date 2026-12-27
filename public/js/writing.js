// Production écrite: topics, plan, writing with live counters, correction and a mark /10
// (Discours /5 + Langue /5, the grid of the regional exam). Routes: #/ecrit and #/ecrit/:id.

import * as store from './store.js';
import { esc, view, section, toast, showAr } from './ui.js';
import { icon } from './icons.js';
import { EXAMS, REELS, BLANCS, examLabel } from './data/exams.js';
import { ESSAY_TOPICS, CONNECTEURS } from './data/method.js';
import { correct, reasonText } from './ai.js';
import { photoBanner, photoMoreButton, quotaHtml, shareButton } from './coach.js';
import { gradeEssay } from './feedback.js';
import { getBook } from './data/books.js';
import { bookChips, soonCard } from './booknav.js';

const TARGET = [130, 220];       // words: about fifteen lines
const CHIPS = ['D’abord', 'Ensuite', 'De plus', 'En effet', 'Par exemple', 'Cependant', 'Donc', 'En conclusion'];
const SRC = { reel: ['Examen réel', 'wr-t-reel'], blanc: ['Examen blanc', 'wr-t-blanc'], train: ['Entraînement', 'wr-t-train'] };

// ---------------------------------------------------------------- topics
// built again when a work's exams arrive (data/load.js adds them work by work)
let TOPICS = null, topicsFor = -1;
export function topics() {
  if (TOPICS && topicsFor === EXAMS.length) return TOPICS;
  topicsFor = EXAMS.length;
  TOPICS = [];
  REELS.forEach(function (e) { if (e.writing) TOPICS.push(fromExam(e, 'reel')); });
  BLANCS.forEach(function (e) { if (e.writing) TOPICS.push(fromExam(e, 'blanc')); });
  ESSAY_TOPICS.forEach(function (t, i) {
    TOPICS.push({ id: 'e' + i, book: t.book || 'boite', src: 'train', label: 'Sujet d’entraînement ' + (i + 1), sujet: t.sujet, ar: t.ar, plan: t.plan, model: t.model, lien: t.lien, noteKey: 'essay:' + i });
  });
  return TOPICS;
}
function fromExam(e, src) {
  const w = e.writing;
  return { id: e.id, book: e.book, src: src, label: examLabel(e), sujet: w.sujet, ar: w.ar, plan: w.plan, model: w.model, lien: w.lien, noteKey: 'essay:' + e.id };
}
export function getTopic(id) {
  const all = topics();
  for (let i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
  return null;
}

function last(id) { const l = store.writings(id); return l.length ? l[l.length - 1] : null; }
function best(id) { let b = null; store.writings(id).forEach(function (r) { if (b === null || r.s > b) b = r.s; }); return b; }
function fmt(n) { return String(Math.round(n * 2) / 2).replace('.', ','); }
function words(s) { const m = String(s || '').trim().match(/\S+/g); return m ? m.length : 0; }
function grade(s) { return s >= 8 ? 'Excellent' : s >= 6.5 ? 'Bien' : s >= 5 ? 'Assez bien' : s >= 3 ? 'Passable' : 'À retravailler'; }
function tone(s) { return s >= 6.5 ? 'good' : s >= 5 ? 'mid' : 'low'; }

export function stats() {
  const all = store.allWritings();
  let n = 0, sum = 0, bestS = null, topicsDone = 0;
  Object.keys(all).forEach(function (k) {
    const l = all[k];
    if (!l.length) return;
    topicsDone++;
    n += l.length;
    sum += l[l.length - 1].s;
    l.forEach(function (r) { if (bestS === null || r.s > bestS) bestS = r.s; });
  });
  return { attempts: n, topics: topicsDone, best: bestS, avg: topicsDone ? sum / topicsDone : null };
}

function nextTopic() {
  const all = topics();
  for (let i = 0; i < all.length; i++) if (!last(all[i].id) && store.note(all[i].noteKey)) return all[i];
  for (let j = 0; j < all.length; j++) if (!last(all[j].id)) return all[j];
  return all[0];
}

// ---------------------------------------------------------------- hub
const PAPER = '<svg class="wr-paper" viewBox="0 0 150 150" aria-hidden="true">' +
  '<rect x="26" y="14" width="92" height="120" rx="8" fill="#fffaf0" transform="rotate(-6 72 74)"/>' +
  '<g transform="rotate(-6 72 74)" stroke="#e7d5b5" stroke-width="3" stroke-linecap="round">' +
    '<path class="ln l1" d="M40 40h62"/><path class="ln l2" d="M40 54h56"/><path class="ln l3" d="M40 68h62"/><path class="ln l4" d="M40 82h44"/><path class="ln l5" d="M40 96h58"/></g>' +
  '<g class="wr-pen"><path d="M98 112l30-56 10 6-30 56-12 6z" fill="#173c69"/><path d="M128 56l4-8 10 6-4 8z" fill="#e9a23b"/><path d="M98 112l-2 12 10-6z" fill="#f5d08a"/></g>' +
  '<path class="wr-spark" d="M30 108l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/></svg>';

export function writingHubView(bookId) {
  const st = stats();
  const nt = nextTopic();
  const book = bookId ? getBook(bookId) : null;
  const all = topics().filter(function (t) { return !book || t.book === book.id; });
  const counts = { reel: 0, blanc: 0, train: 0 };
  all.forEach(function (t) { counts[t.src]++; });

  const list = all.map(function (t) {
    const l = last(t.id), b = best(t.id), draft = !l && words(store.note(t.noteKey)) > 0;
    const status = l ? '<span class="wr-st wr-st-' + tone(b) + '"><b>' + fmt(b) + '</b>/10</span>'
      : draft ? '<span class="wr-st wr-st-draft">' + icon('pen') + 'Brouillon</span>' : '<span class="wr-st wr-st-new">Nouveau</span>';
    return '<a class="wr-topic" href="#/ecrit/' + t.id + '" data-src="' + t.src + '">' +
      '<span class="wr-tag ' + SRC[t.src][1] + '">' + esc(t.label) + '</span>' +
      '<span class="wr-q">' + esc(t.sujet) + '</span>' + status + '</a>';
  }).join('');

  const grid = '<div class="wr-grid">' +
    '<div class="wr-crit wr-crit-d"><div class="wr-crit-h"><span>' + icon('list') + 'Discours</span><b>5 pts</b></div>' +
      '<ul><li>Respect de la consigne : type de texte, sujet, ton avis</li><li>Organisation : introduction, développement, conclusion</li><li>Cohérence : connecteurs, arguments, exemples</li></ul></div>' +
    '<div class="wr-crit wr-crit-l"><div class="wr-crit-h"><span>' + icon('type') + 'Langue</span><b>5 pts</b></div>' +
      '<ul><li>Vocabulaire précis et varié</li><li>Syntaxe : phrases correctes et complètes</li><li>Orthographe, conjugaison, ponctuation</li></ul></div></div>' +
    (showAr() ? '<p class="ar" dir="rtl" lang="ar">يُنقط الإنتاج الكتابي على 10: الخطاب (5 نقط: احترام التعليمة، التنظيم، الانسجام) واللغة (5 نقط: المعجم، التركيب، الإملاء والتصريف وعلامات الترقيم).</p>' : '');

  const steps = [
    ['1', 'Comprendre', 'Lis le sujet deux fois. Souligne le thème et la question posée.'],
    ['2', 'Planifier', 'Note ton idée d’introduction, deux arguments avec un exemple chacun, ta conclusion.'],
    ['3', 'Rédiger', 'Une quinzaine de lignes, un paragraphe par idée, des connecteurs.'],
    ['4', 'Relire', 'Accords, accents, majuscules, ponctuation. Puis fais corriger.']
  ].map(function (s) {
    return '<li class="wr-step"><span class="wr-num">' + s[0] + '</span><b>' + s[1] + '</b><span>' + s[2] + '</span></li>';
  }).join('');

  const conn = CONNECTEURS.map(function (g) {
    return '<p><strong>' + g.role + ' :</strong> ' + g.mots.join(', ') + '</p>';
  }).join('');

  return {
    title: 'Production écrite',
    note: { key: 'ecrit', label: 'Production écrite' },
    html: view([
      '<section class="wr-hero">' +
        '<div class="wr-hero-text"><span class="kicker">' + icon('pen') + ' Partie II de l’examen · 10 points</span>' +
          '<h1>Production écrite</h1><p class="ar-title" lang="ar">الإنتاج الكتابي</p>' +
          '<p class="wr-hero-sub">Choisis un sujet, prépare ton plan, rédige, puis fais noter ton texte sur 10 : par l’IA, ou toi-même avec la grille officielle.</p>' +
          '<div class="wr-hero-stats">' +
            '<span><b data-count="' + st.attempts + '">' + st.attempts + '</b>textes corrigés</span>' +
            '<span><b>' + (st.best === null ? '–' : fmt(st.best)) + '</b>meilleure note</span>' +
            '<span><b>' + (st.avg === null ? '–' : fmt(st.avg)) + '</b>moyenne /10</span></div>' +
          '<a class="btn btn-gold btn-lg" href="#/ecrit/' + nt.id + '">' + icon('play') + ' ' + (st.attempts ? 'Continuer à écrire' : 'Écrire mon premier texte') + '</a>' +
        '</div>' + PAPER + '</section>',
      section('grille', 'scale', 'Comment ta copie est notée', 'La grille de l’examen régional : Discours sur 5, Langue sur 5.'),
      '<div class="card">' + grid + '</div>',
      section('methode', 'compass', 'La méthode en 4 étapes'),
      '<ol class="wr-steps">' + steps + '</ol>',
      '<details class="card wr-conn"><summary>' + icon('link') + ' Les connecteurs logiques</summary>' + conn + '</details>',
      section('sujets', 'pen', book ? 'Les sujets · ' + book.title : 'Les sujets', all.length + ' sujets, dont ' + counts.reel + ' tombés aux examens régionaux.'),
      bookChips('ecrit', book ? book.id : null),
      all.length ? '' : soonCard(book, 'Sujets de production écrite'),
      all.length ? '<div class="wr-filters" role="group" aria-label="Filtrer les sujets">' +
        '<button type="button" class="wr-f on" data-action="wr-filter" data-f="all">Tous <b>' + all.length + '</b></button>' +
        '<button type="button" class="wr-f" data-action="wr-filter" data-f="reel">Examens réels <b>' + counts.reel + '</b></button>' +
        '<button type="button" class="wr-f" data-action="wr-filter" data-f="blanc">Examens blancs <b>' + counts.blanc + '</b></button>' +
        '<button type="button" class="wr-f" data-action="wr-filter" data-f="train">Entraînement <b>' + counts.train + '</b></button></div>' : '',
      '<div class="wr-list" id="wr-list">' + list + '</div>'
    ])
  };
}

// ---------------------------------------------------------------- workspace
export function writingView(id) {
  const t = getTopic(id);
  if (!t) return { title: 'Introuvable', html: view(['<div class="card center"><h1>Sujet introuvable</h1><p><a class="btn" href="#/ecrit">Tous les sujets</a></p></div>']) };
  const text = store.note(t.noteKey);
  const hist = store.writings(t.id);

  const planFields = [['intro', 'Introduction', 'Présente le thème et pose la question…'], ['a1', 'Argument 1 + exemple', 'D’abord…'],
    ['a2', 'Argument 2 + exemple', 'Ensuite / Cependant…'], ['concl', 'Conclusion', 'Pour conclure, je pense que…']].map(function (f) {
    const k = 'plan:' + t.id + ':' + f[0];
    return '<label class="wr-pf"><span>' + f[1] + '</span><textarea rows="2" data-note="' + k + '" placeholder="' + f[2] + '">' + esc(store.note(k)) + '</textarea></label>';
  }).join('');

  const chips = CHIPS.map(function (c) {
    return '<button type="button" class="wr-chip" data-action="wr-chip" data-w="' + c + '">' + c + '</button>';
  }).join('');

  return {
    title: 'Production écrite',
    note: { key: 'ecrit', label: 'Production écrite' },
    html: view([
      '<div class="wr-subject"><div class="wr-subject-top"><span class="wr-tag ' + SRC[t.src][1] + '">' + esc(t.label) + '</span>' +
          '<span class="wr-meta">' + icon('pen') + 'Texte argumentatif · ≈ 15 lignes · /10</span></div>' +
        '<span class="wr-lab">Sujet</span><p class="wr-sujet">' + esc(t.sujet) + '</p>' +
        (showAr() && t.ar ? '<p class="ar" dir="rtl" lang="ar">' + esc(t.ar) + '</p>' : '') +
        (t.lien ? '<p class="wr-lien">' + icon('link') + ' Lien avec l’œuvre : ' + esc(t.lien) + '</p>' : '') +
        '<nav class="wr-stepper" aria-label="Étapes">' +
          '<a href="#wr-plan" data-action="jump"><b>1</b>Planifier</a><a href="#wr-write" data-action="jump"><b>2</b>Rédiger</a>' +
          '<a href="#wr-result" data-action="jump"><b>3</b>Ma note</a></nav></div>',

      '<div class="card wr-plan" id="wr-plan"><div class="wr-h"><h2>' + icon('list') + ' 1. Mon plan</h2><span class="saved">' + icon('check') + ' Enregistré</span></div>' +
        '<p class="small muted">Quelques mots par case suffisent. Ton plan reste sur ton téléphone.</p>' +
        '<div class="wr-pfs">' + planFields + '</div>' +
        (t.plan ? '<button type="button" class="btn btn-ghost btn-sm" data-action="wr-toggle" data-t="wr-adv">' + icon('bulb') + ' Voir le plan conseillé</button>' +
          '<ol class="wr-adv" id="wr-adv" hidden>' + t.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' : '') +
      '</div>',

      '<div class="card wr-editor" id="wr-write"><div class="wr-h"><h2>' + icon('pen') + ' 2. Mon texte</h2>' +
          '<button type="button" class="wr-timer" id="wr-timer" data-action="wr-timer">' + icon('timer') + '<span>Chrono 40 min</span></button></div>' +
        photoBanner('wr-text') +
        '<div class="wr-sheet"><textarea id="wr-text" data-note="' + t.noteKey + '" spellcheck="false" aria-label="Ton texte" ' +
          'placeholder="Introduction…&#10;&#10;Développement…&#10;&#10;Conclusion…">' + esc(text) + '</textarea><span class="saved">' + icon('check') + ' Enregistré</span></div>' +
        '<div class="wr-chips"><span class="wr-chips-l">Ajouter :</span>' + chips + '</div>' +
        '<div class="wr-live" id="wr-live"></div>' +
        '<div class="wr-photo">' + photoMoreButton('wr-text') + '</div>' +
        '<div class="wr-actions"><button type="button" class="btn btn-lg wr-go" id="wr-go" data-action="wr-correct" data-id="' + t.id + '">' + icon('sparkles') + ' Corriger et noter</button>' +
          (t.model ? '<button type="button" class="btn btn-ghost" data-action="wr-toggle" data-t="wr-model">' + icon('eye') + ' Texte modèle</button>' : '') + '</div>' +
        '<div class="wr-quota">' + quotaHtml() + '</div>' +
        (t.model ? '<div class="wr-model" id="wr-model" hidden><span class="wr-lab">Texte modèle</span>' + t.model.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' : '') +
      '</div>',

      '<div id="wr-result" class="wr-result-slot">' + (hist.length ? '' : '<div class="card wr-empty">' + icon('scale') + '<p><b>3. Ma note</b><br>Quand ton texte est prêt, touche « Corriger et noter ». Ta note sur 10 et tes erreurs apparaîtront ici.</p></div>') + '</div>',
      hist.length ? historyHtml(t.id) : ''
    ]),
    after: function () { setupEditor(); }
  };
}

// ---------------------------------------------------------------- self-assessment
// Until real AI marking works (no server, quota used up, offline), Miftah gives no estimated mark: the student marks
// their own text on the official grid, helped by what the offline check noticed, and compares with the model text.
const GRID = [
  ['Discours', 'الخطاب', [
    ['consigne', 'Je réponds au sujet posé, sans hors-sujet', 'Conformité à la consigne'],
    ['avis', 'Mon point de vue est clair : « À mon avis… », « Je pense que… »', 'Conformité à la consigne'],
    ['enchainement', 'Mes idées s’enchaînent avec des connecteurs (d’abord, ensuite, cependant…)', 'Cohérence de l’argumentation'],
    ['exemples', 'Chaque argument est appuyé par un exemple (de l’œuvre ou de la vie)', 'Cohérence de l’argumentation'],
    ['structure', 'Introduction, développement et conclusion, en paragraphes', 'Structure du texte']]],
  ['Langue', 'اللغة', [
    ['vocab', 'Vocabulaire précis et varié, pas de langage SMS', 'Vocabulaire'],
    ['syntaxe', 'Des phrases complètes et bien construites', 'Syntaxe'],
    ['ponct', 'Majuscules au début des phrases, points et virgules', 'Ponctuation'],
    ['orth', 'Orthographe et accords relus mot par mot', 'Orthographe'],
    ['conj', 'Verbes bien conjugués (temps, accord avec le sujet)', 'Conjugaison']]]
];
function selfHtml(t, r, text) {
  const pts = (r.points || []).map(function (p) {
    return '<li class="' + (p.type === 'ok' ? 'ok' : p.type === 'err' ? 'err' : 'warn') + '">' + icon(p.type === 'ok' ? 'check' : 'alert') + '<span>' + esc(p.text) + '</span></li>';
  }).join('');
  const errs = (r.erreurs || []).map(function (e) {
    return '<li><span class="wr-faux">' + esc(e.faux) + '</span>' + icon('arrow') + '<span class="wr-juste">' + esc(e.correct) + '</span>' + (e.regle ? '<small>' + esc(e.regle) + '</small>' : '') + '</li>';
  }).join('');
  const groups = GRID.map(function (g) {
    return '<fieldset class="wr-grid"><legend>' + g[0] + ' <small>/ 5</small>' + (showAr() ? ' <span lang="ar">' + g[1] + '</span>' : '') + '</legend>' + g[2].map(function (c) {
      return '<label class="wr-check"><input type="checkbox" data-action="wr-self" data-g="' + g[0] + '" value="' + c[0] + '"><span><b>' + c[1] + '</b><small>' + c[2] + ' · 1 point</small></span></label>';
    }).join('') + '</fieldset>';
  }).join('');
  const model = (t.model || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  return '<div class="card wr-result wr-self" data-id="' + esc(t.id) + '" data-w="' + words(text) + '">' +
    '<div class="wr-self-h">' + icon('offline') + '<div><strong>Corrige-toi avec la grille de l’examen</strong>' +
      '<p class="small">La correction par l’IA n’est pas disponible (' + esc(reasonText(r.reason)) + '). Pas de note inventée : coche ce que ton texte réussit vraiment, puis compare avec le texte modèle.</p>' +
      (showAr() ? '<p class="small" lang="ar" dir="rtl">التصحيح بالذكاء الاصطناعي غير متاح الآن. قيّم نصك بنفسك بشبكة الامتحان الرسمية ثم قارنه بالنص النموذجي.</p>' : '') + '</div></div>' +
    (pts ? '<h3 class="wr-h3">Ce que Miftah a repéré dans ton texte</h3><ul class="wr-points">' + pts + '</ul>' : '') +
    (errs ? '<h3 class="wr-h3">Fautes fréquentes trouvées</h3><ul class="wr-errs">' + errs + '</ul>' : '') +
    '<h3 class="wr-h3">3. Ma grille</h3>' + groups +
    '<div class="wr-self-sum"><span>Mon auto-évaluation</span><strong><b class="wr-self-n">0</b> / 10</strong><small class="wr-self-d">Discours 0 / 5 · Langue 0 / 5</small></div>' +
    (model ? '<details class="wr-model"><summary>' + icon('book-open') + ' Lire le texte modèle</summary>' + model + '</details>' : '') +
    '<div class="wr-res-foot"><span class="wr-src">' + icon('check-circle') + 'Auto-évaluation : c’est toi qui notes</span><span class="wr-res-btns">' +
      '<button type="button" class="btn btn-sm" data-action="wr-self-save">' + icon('check') + ' Enregistrer</button>' +
      '<a class="btn btn-ghost btn-sm" href="#wr-write" data-action="jump">' + icon('refresh') + ' Améliorer mon texte</a></span></div>' +
  '</div>';
}
// the same grid on an exam page or a training topic of the chapter pages
export function selfAssessHtml(topicId, r, text) { return selfHtml(getTopic(topicId), r, text); }
function selfScore(box) {
  const s = { Discours: 0, Langue: 0 };
  const boxes = box.querySelectorAll('input[data-action="wr-self"]');
  for (let i = 0; i < boxes.length; i++) if (boxes[i].checked) s[boxes[i].getAttribute('data-g')]++;
  return { di: s.Discours, la: s.Langue, s: s.Discours + s.Langue };
}

function historyHtml(id) {
  const h = store.writings(id);
  if (!h.length) return '<div id="wr-hist"></div>';
  const max = h.slice(-8);
  return '<div class="card wr-hist" id="wr-hist"><div class="wr-h"><h2>' + icon('chart') + ' Mes essais</h2><span class="small muted">' + h.length + ' correction' + (h.length > 1 ? 's' : '') + '</span></div>' +
    '<div class="wr-bars">' + max.map(function (r) {
      const d = r.d.split('-');
      return '<span class="wr-bar wr-bar-' + tone(r.s) + (r.src === 'self' ? ' self' : '') + '" title="' + (r.src === 'self' ? 'Auto-évaluation' : r.src === 'ai' ? 'Correction IA' : 'Estimation') + '"><i style="transform:scaleY(' + Math.max(0.06, r.s / 10).toFixed(2) + ')"></i><b>' + fmt(r.s) + '</b><small>' + d[2] + '/' + d[1] + '</small></span>';
    }).join('') + '</div></div>';
}

// ---------------------------------------------------------------- live counters
let timer = null;
function setupEditor() {
  const ta = document.getElementById('wr-text');
  if (!ta) return;
  ta.addEventListener('input', liveStats);
  liveStats();
}

function liveStats() {
  const ta = document.getElementById('wr-text'), box = document.getElementById('wr-live');
  if (!ta || !box) return;
  const v = ta.value, n = words(v);
  const low = v.toLowerCase().replace(/[’']/g, ' ');
  const paras = v.split(/\n\s*\n|\n/).filter(function (p) { return p.trim().length > 20; }).length;
  const conn = CHIPS.concat(['tout d abord', 'premièrement', 'enfin', 'pourtant', 'toutefois', 'mais', 'car', 'parce que', 'ainsi', 'c est pourquoi', 'pour conclure', 'en somme'])
    .filter(function (c, i, a) { return a.indexOf(c) === i && low.indexOf(c.toLowerCase().replace(/[’']/g, ' ')) !== -1; }).length;
  const pct = Math.min(1, n / TARGET[1]);
  const state = n === 0 ? '' : n < TARGET[0] ? 'short' : n <= TARGET[1] + 40 ? 'ok' : 'long';
  const checks = [
    [paras >= 3, 'Introduction, développement, conclusion'],
    [/\b(je pense|à mon avis|a mon avis|selon moi|je crois|pour ma part|personnellement|j estime)\b/.test(low), 'Ton avis'],
    [/\b(par exemple|comme|notamment|prenons|ainsi)\b/.test(low), 'Un exemple'],
    [/\b(en conclusion|pour conclure|en somme|bref|finalement)\b/.test(low), 'Une conclusion']
  ];
  box.innerHTML = '<div class="wr-count wr-' + state + '"><div class="wr-count-top"><b>' + n + '</b> mots <span>· objectif ' + TARGET[0] + '–' + TARGET[1] + '</span>' +
      '<em>' + (state === 'short' ? 'encore ' + (TARGET[0] - n) + ' mots' : state === 'ok' ? 'bonne longueur' : state === 'long' ? 'un peu long' : '') + '</em></div>' +
      '<div class="wr-meter"><span style="transform:scaleX(' + pct.toFixed(3) + ')"></span><i style="left:' + (TARGET[0] / TARGET[1] * 100).toFixed(1) + '%"></i></div></div>' +
    '<div class="wr-mini"><span><b>' + paras + '</b> paragraphe' + (paras > 1 ? 's' : '') + '</span><span><b>' + conn + '</b> connecteur' + (conn > 1 ? 's' : '') + '</span></div>' +
    '<ul class="wr-checks">' + checks.map(function (c) { return '<li class="' + (c[0] ? 'on' : '') + '">' + icon('check') + c[1] + '</li>'; }).join('') + '</ul>';
  const chips = document.querySelectorAll('.wr-chip');
  for (let i = 0; i < chips.length; i++) {
    chips[i].classList.toggle('used', low.indexOf(chips[i].getAttribute('data-w').toLowerCase().replace(/[’']/g, ' ')) !== -1);
  }
}

function insertWord(w) {
  const ta = document.getElementById('wr-text');
  if (!ta) return;
  const s = ta.selectionStart || ta.value.length, e = ta.selectionEnd || s;
  const before = ta.value.slice(0, s), after = ta.value.slice(e);
  const start = !before.trim() || /[.!?]\s*$/.test(before) || /\n\s*$/.test(before);
  const word = (before && !/\s$/.test(before) ? ' ' : '') + (start ? w : w.toLowerCase()) + ', ';
  ta.value = before + word + after;
  const p = before.length + word.length;
  ta.focus();
  try { ta.setSelectionRange(p, p); } catch (err) { /* old browsers */ }
  ta.dispatchEvent(new Event('input', { bubbles: true }));
}

function toggleTimer(btn) {
  const lab = btn.querySelector('span');
  if (timer) { clearInterval(timer); timer = null; btn.classList.remove('on'); lab.textContent = 'Chrono 40 min'; return; }
  const end = Date.now() + 40 * 60000;
  btn.classList.add('on');
  function tick() {
    if (!document.body.contains(btn)) { clearInterval(timer); timer = null; return; }
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    lab.textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2);
    btn.classList.toggle('late', left < 300);
    if (!left) { clearInterval(timer); timer = null; toast('Temps écoulé : relis ton texte puis fais-le corriger.'); }
  }
  tick();
  timer = setInterval(tick, 1000);
}

// ---------------------------------------------------------------- result
function resultHtml(r, prev) {
  const s = typeof r.score === 'number' ? r.score : 0;
  const di = typeof r.discours === 'number' ? r.discours : null, la = typeof r.langue === 'number' ? r.langue : null;
  const C = 2 * Math.PI * 52;
  const ring = '<svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="52"/>' +
    '<circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="' + (C * s / 10).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 60 60)"/></svg>';
  const diff = prev !== null && prev !== undefined ? s - prev : null;
  const bar = function (name, v, max, sub) {
    return '<div class="wr-axis"><div class="wr-axis-h"><b>' + name + '</b><span><b>' + fmt(v) + '</b> / ' + max + '</span></div>' +
      '<div class="wr-axis-m"><span style="transform:scaleX(' + Math.min(1, v / max).toFixed(3) + ')"></span></div>' + (sub || '') + '</div>';
  };
  const subList = function (list) {
    const li = (list || []).map(function (c) {
      return '<li><span>' + esc(c.nom) + '</span><b>' + fmt(c.note) + ' / ' + fmt(c.max) + '</b>' + (c.commentaire ? '<small>' + esc(c.commentaire) + '</small>' : '') + '</li>';
    }).join('');
    return li ? '<ul class="wr-subs">' + li + '</ul>' : '';
  };
  const pts = (r.points || []).map(function (p) {
    return '<li class="' + (p.type === 'ok' ? 'ok' : p.type === 'err' ? 'err' : 'warn') + '">' + icon(p.type === 'ok' ? 'check' : 'alert') + '<span>' + esc(p.text) + '</span></li>';
  }).join('');
  const errs = (r.erreurs || []).map(function (e) {
    return '<li><span class="wr-faux">' + esc(e.faux) + '</span>' + icon('arrow') + '<span class="wr-juste">' + esc(e.correct) + '</span>' + (e.regle ? '<small>' + esc(e.regle) + '</small>' : '') +
      (e.regleAr && showAr() ? '<small class="wr-ar" lang="ar" dir="rtl">' + esc(e.regleAr) + '</small>' : '') + '</li>';
  }).join('');
  const src = r.source === 'ai'
    ? '<span class="wr-src ai">' + icon('sparkles') + 'Corrigé par l’assistant IA</span>'
    : '<span class="wr-src">' + icon('offline') + 'Note estimée hors ligne · ' + reasonText(r.reason) + '</span>';

  return '<div class="card wr-result">' +
    '<div class="wr-score wr-' + tone(s) + '"><div class="wr-ring-box">' + ring + '<span class="wr-ring-n"><b>' + fmt(s) + '</b>/10</span></div>' +
      '<div class="wr-score-t"><span class="wr-lab">3. Ma note</span><strong>' + grade(s) + '</strong><p>' + esc(r.resume || '') + '</p>' +
        (diff !== null ? '<span class="wr-diff ' + (diff > 0 ? 'up' : diff < 0 ? 'down' : '') + '">' + (diff > 0 ? '+' + fmt(diff) + ' depuis ta dernière correction' : diff < 0 ? fmt(diff) + ' par rapport à la dernière fois' : 'Même note que la dernière fois') + '</span>' : '') +
      '</div></div>' +
    (di !== null && la !== null ? '<div class="wr-axes">' + bar('Discours', di, 5, subList(r.criteres)) + bar('Langue', la, 5, subList(r.criteresLangue)) + '</div>' : '') +
    (pts ? '<h3 class="wr-h3">Ce que dit la correction</h3><ul class="wr-points">' + pts + '</ul>' : '') +
    (errs ? '<h3 class="wr-h3">Erreurs de langue à corriger</h3><ul class="wr-errs">' + errs + '</ul>' : (r.source === 'ai' ? '' : '<p class="small muted">Aucune faute fréquente repérée. Relis quand même les accords et la ponctuation.</p>')) +
    (r.correction ? '<div class="wr-better"><span class="wr-lab">Proposition améliorée</span><p>' + esc(r.correction) + '</p></div>' : '') +
    (r.explicationAr && showAr() ? '<div class="ar" dir="rtl" lang="ar">' + esc(r.explicationAr) + '</div>' : '') +
    '<div class="wr-res-foot">' + src + '<span class="wr-res-btns">' +
      (r.source === 'ai' && (r.erreurs || []).length ? '<a class="btn btn-ghost btn-sm" href="#/fautes">' + icon('type') + ' M’entraîner sur mes fautes</a>' : '') +
      (r.share ? shareButton(r.share) : '') +
      '<a class="btn btn-ghost btn-sm" href="#wr-write" data-action="jump">' + icon('refresh') + ' Améliorer mon texte</a></span></div>' +
  '</div>';
}

async function runCorrection(btn) {
  const t = getTopic(btn.getAttribute('data-id'));
  const ta = document.getElementById('wr-text');
  if (!t || !ta) return;
  const text = ta.value;
  if (words(text) < 20) { toast('Écris au moins quelques phrases avant de demander une note.'); ta.focus(); return; }
  store.setNote(t.noteKey, text);
  const prevRec = last(t.id);
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Correction en cours…';
  const r = await correct({ task: 'essay', sujet: t.sujet, answer: text, arabic: showAr() }, function () { return gradeEssay(text, t.sujet); });
  btn.disabled = false;
  btn.innerHTML = icon('sparkles') + ' Corriger à nouveau';
  if (r.source !== 'ai') {
    // no AI: self-assessment on the official grid instead of an estimated mark
    const box = document.getElementById('wr-result');
    box.innerHTML = selfHtml(t, r, text);
    box.scrollIntoView({ behavior: store.settings().anim ? 'smooth' : 'auto', block: 'start' });
    return;
  }
  if (typeof r.score !== 'number') { toast('La correction n’a pas fonctionné. Réessaie.'); return; }
  store.addWriting(t.id, { s: r.score, di: r.discours, la: r.langue, w: words(text), src: r.source });
  if (r.source === 'ai') store.addMistakes(r.erreurs);
  r.share = { kind: 'Production écrite', title: t.label, score: r.score, max: 10, sub: grade(r.score), color: '#1d4e89' };
  const slot = document.getElementById('wr-result');
  slot.innerHTML = resultHtml(r, prevRec ? prevRec.s : null);
  const old = document.getElementById('wr-hist');
  const h = historyHtml(t.id);
  if (old) old.outerHTML = h; else slot.insertAdjacentHTML('afterend', h);
  slot.scrollIntoView({ behavior: store.settings().anim ? 'smooth' : 'auto', block: 'start' });
}

// ---------------------------------------------------------------- actions (called from app.js)
export function handleWritingAction(action, el) {
  if (action === 'wr-filter') {
    const f = el.getAttribute('data-f');
    const btns = document.querySelectorAll('.wr-f');
    for (let i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i] === el);
    const items = document.querySelectorAll('.wr-topic');
    for (let j = 0; j < items.length; j++) {
      items[j].hidden = f !== 'all' && items[j].getAttribute('data-src') !== f;
      items[j].classList.add('in');
    }
    return true;
  }
  if (action === 'wr-toggle') {
    const box = document.getElementById(el.getAttribute('data-t'));
    if (box) { box.hidden = !box.hidden; el.classList.toggle('on', !box.hidden); }
    return true;
  }
  if (action === 'wr-chip') { insertWord(el.getAttribute('data-w')); return true; }
  if (action === 'wr-timer') { toggleTimer(el); return true; }
  if (action === 'wr-correct') { runCorrection(el); return true; }
  if (action === 'wr-self' || action === 'wr-self-save') {
    const box = el.closest('.wr-self');
    if (!box) return true;
    const sc = selfScore(box);
    box.querySelector('.wr-self-n').textContent = sc.s;
    box.querySelector('.wr-self-d').textContent = 'Discours ' + sc.di + ' / 5 · Langue ' + sc.la + ' / 5';
    if (action === 'wr-self-save') {
      const id = box.getAttribute('data-id');
      store.addWriting(id, { s: sc.s, di: sc.di, la: sc.la, w: parseInt(box.getAttribute('data-w'), 10) || 0, src: 'self' });
      el.disabled = true;
      el.innerHTML = icon('check') + ' Enregistré';
      const old = document.getElementById('wr-hist');
      if (old) old.outerHTML = historyHtml(id);
      else { const slot = document.getElementById('wr-result'); if (slot) slot.insertAdjacentHTML('afterend', historyHtml(id)); }
      toast('Auto-évaluation enregistrée : ' + sc.s + ' / 10');
    }
    return true;
  }
  return false;
}
