// « Apprendre à écrire »: a tutorial for each kind of writing, shown before the student writes.
// #/ecrit/apprendre (the 7 kinds) and #/ecrit/apprendre/:type (7 short steps, one at a time: definition, plan, tools,
// an annotated model written by us, traps, a mini exercise, the checklist and practice topics, then the references).
// A kind is « vu » once its last step is reached (settings.wrSeen[type] = 1); the workspace then stops offering it first.

import * as store from './store.js';
import { esc, view, showAr } from './ui.js';
import { icon } from './icons.js';
import { WRITE_TYPES, writeType } from './data/write-types.js';

const STEPS = [['def', 'bulb', 'C’est quoi ?', 'ما هو؟'], ['plan', 'route', 'Le plan', 'التصميم'], ['tools', 'layers', 'Les outils', 'الأدوات'],
  ['model', 'eye', 'Un modèle commenté', 'نموذج مشروح'], ['traps', 'alert', 'Les pièges', 'الأخطاء الشائعة'], ['quiz', 'target', 'À toi de jouer', 'دورك'],
  ['go', 'check-circle', 'Ta check-list', 'لائحة التحقق']];
const W = { id: '', i: 0, dir: 1, quiz: {}, open: {} };

function seenMap() { const s = store.settings().wrSeen; return s && typeof s === 'object' ? s : {}; }
export function typeSeen(id) { return seenMap()[id] === 1; }
export function markSeen(id) {
  const m = Object.assign({}, seenMap());
  m[id] = 1;
  store.setSetting('wrSeen', m);
}
// the kind of a topic: exam and training topics are argumentative
export function typeOfTopic(t) { return writeType(t && t.type) || writeType('argumentatif'); }

function ar(s) { return showAr() && s ? '<p class="wl-ar" lang="ar" dir="rtl">' + s + '</p>' : ''; }

// ---------------------------------------------------------------- #/ecrit/apprendre
export function learnHubView() {
  const seen = WRITE_TYPES.filter(function (t) { return typeSeen(t.id); }).length;
  const cards = WRITE_TYPES.map(function (t, i) {
    const ok = typeSeen(t.id);
    return '<a class="wl-card' + (ok ? ' seen' : '') + '" href="#/ecrit/apprendre/' + t.id + '" style="--wc:' + t.color + ';--i:' + i + '">' +
      '<span class="wl-c-ico">' + icon(t.ico) + '</span>' +
      '<span class="wl-c-x"><b>' + t.fr + '</b>' + (showAr() ? '<span class="wl-c-ar" lang="ar">' + t.ar + '</span>' : '') + '<small>' + t.tag + '</small>' +
      '<span class="wl-c-st">' + (ok ? icon('check') + 'Vu' : '7 étapes · 5 min') + '</span></span>' + icon('chevron', 'wl-c-go') + '</a>';
  }).join('');
  return {
    title: 'Apprendre à écrire',
    html: view([
      '<section class="wl-hero"><span class="wl-orb a"></span><span class="wl-orb b"></span>' +
        '<div class="wl-hero-x"><span class="kicker">' + icon('feather') + ' Production écrite</span><h1>Apprendre à écrire</h1>' +
        (showAr() ? '<p class="wl-hero-ar" lang="ar">تعلّم الكتابة: درس لكل نوع من النصوص</p>' : '') +
        '<p>Avant d’écrire, apprends les règles de chaque type de texte : le plan, les outils, un modèle commenté, les pièges, puis un petit exercice.</p>' +
        '<div class="wl-hero-bar" aria-label="' + seen + ' types vus sur ' + WRITE_TYPES.length + '"><i style="transform:scaleX(' + (seen / WRITE_TYPES.length) + ')"></i></div>' +
        '<small>' + seen + ' / ' + WRITE_TYPES.length + ' types de texte vus</small></div></section>',
      '<div class="card wl-tip">' + icon('exam') + '<span><b>À l’examen régional</b>, le sujet est toujours un <b>texte argumentatif</b>. Commence par lui ; les autres types sont demandés en classe et aux contrôles.</span></div>',
      '<div class="wl-grid">' + cards + '</div>',
      '<p class="center"><a class="btn btn-ghost" href="#/ecrit">' + icon('pen') + ' Tous les sujets de production écrite</a></p>'
    ])
  };
}

// ---------------------------------------------------------------- #/ecrit/apprendre/:type
export function learnView(id) {
  const t = writeType(id);
  if (!t) return { title: 'Introuvable', html: view(['<div class="card center"><h1>Type de texte introuvable</h1><p><a class="btn" href="#/ecrit/apprendre">Tous les types</a></p></div>']) };
  if (W.id !== id) { W.id = id; W.i = 0; W.quiz = {}; W.open = {}; }
  return {
    title: t.fr,
    html: view([
      '<div class="wl-top" style="--wc:' + t.color + '"><a class="link-btn" href="#/ecrit/apprendre">‹ Les types de texte</a>' +
        '<h1><span class="wl-t-ico">' + icon(t.ico) + '</span>' + t.fr + '</h1>' + ar(t.ar) + '</div>',
      '<div class="wl-box card" id="wl-box" style="--wc:' + t.color + '">' + body(t) + '</div>'
    ])
  };
}

function dots() {
  return '<div class="wl-prog"><div class="wl-bar"><i style="transform:scaleX(' + ((W.i + 1) / STEPS.length) + ')"></i></div>' +
    '<ol class="wl-dots">' + STEPS.map(function (s, i) {
      return '<li><button type="button" data-wl="goto" data-v="' + i + '" class="' + (i === W.i ? 'on' : i < W.i ? 'done' : '') + '" aria-label="Étape ' + (i + 1) + ' : ' + s[2] + '"' + (i === W.i ? ' aria-current="step"' : '') + '>' +
        (i < W.i ? icon('check') : (i + 1)) + '</button></li>';
    }).join('') + '</ol></div>';
}
function body(t) {
  const s = STEPS[W.i];
  const nav = '<div class="wl-nav">' + (W.i > 0 ? '<button type="button" class="btn btn-ghost" data-wl="prev">‹ Retour</button>' : '<span></span>') +
    (W.i < STEPS.length - 1 ? '<button type="button" class="btn btn-accent" data-wl="next">Suivant ›</button>' :
      '<a class="btn btn-gold btn-lg" href="#/ecrit/ty-' + t.id + '-0" data-wl="done">' + icon('pen') + ' Je m’entraîne</a>') + '</div>';
  return dots() +
    '<div class="wl-slide ' + (W.dir > 0 ? 'fwd' : 'back') + '" aria-live="polite">' +
      '<span class="wl-kick">' + icon(s[1]) + 'Étape ' + (W.i + 1) + ' / ' + STEPS.length + '</span><h2>' + s[2] + '</h2>' + (showAr() ? '<p class="wl-ar wl-ar-h" lang="ar">' + s[3] + '</p>' : '') +
      slide(t, s[0]) + '</div>' + nav;
}

function slide(t, k) {
  if (k === 'def') {
    return '<p class="wl-def">' + t.def[0] + '</p>' + ar(t.def[1]) +
      '<div class="wl-info"><span>' + icon('exam') + '</span><p><b>Quand est-il demandé ?</b> ' + t.exam + '</p></div>' +
      '<div class="wl-info"><span>' + icon('book-open') + '</span><p><b>Avec les œuvres</b> ' + t.link + '</p></div>';
  }
  if (k === 'plan') {
    return '<ol class="wl-steps">' + t.steps.map(function (st, i) {
      return '<li style="--i:' + i + '"><span class="wl-n">' + (i + 1) + '</span><div><b>' + st.h + '</b>' + (showAr() ? ' <span class="wl-s-ar" lang="ar">' + st.ar + '</span>' : '') +
        '<p>' + st.p + '</p>' + (showAr() && st.pa ? '<p class="wl-s-pa" lang="ar" dir="rtl">' + st.pa + '</p>' : '') + '<p class="wl-ex">' + icon('quote') + esc(st.ex) + '</p></div></li>';
    }).join('') + '</ol>';
  }
  if (k === 'tools') {
    return '<div class="wl-tools">' + t.tools.map(function (g, i) {
      return '<div class="wl-tool" style="--i:' + i + '"><b>' + g.h + '</b><div>' + g.items.map(function (w) { return '<span class="wl-chip">' + esc(w) + '</span>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  if (k === 'model') {
    return '<p class="wl-sujet"><b>Sujet :</b> ' + esc(t.model.sujet) + '</p>' +
      '<p class="small muted wl-own">' + icon('feather') + ' Texte écrit par Miftah pour t’aider, pas un extrait d’une œuvre. Touche un paragraphe pour voir le commentaire.</p>' +
      '<div class="wl-model">' + t.model.parts.map(function (p, i) {
        const on = !!W.open[i];
        return '<button type="button" class="wl-part' + (on ? ' on' : '') + '" data-wl="part" data-v="' + i + '" aria-expanded="' + on + '" style="--i:' + i + '">' +
          '<span class="wl-p-k">' + esc(p.k) + '</span><span class="wl-p-t">' + esc(p.t).replace(/\n/g, '<br>') + '</span>' +
          '<span class="wl-p-n"' + (on ? '' : ' hidden') + '>' + icon('bulb') + esc(p.n) + '</span></button>';
      }).join('') + '</div>' +
      '<button type="button" class="link-btn" data-wl="allnotes">' + icon('eye') + ' Voir tous les commentaires</button>';
  }
  if (k === 'traps') {
    return '<div class="wl-traps">' + t.traps.map(function (tr, i) {
      return '<div class="wl-trap" style="--i:' + i + '"><p class="wl-bad">' + icon('close') + esc(tr[0]) + '</p><p class="wl-good">' + icon('check') + esc(tr[1]) + '</p>' + (showAr() && tr[2] ? '<p class="wl-trap-ar" lang="ar" dir="rtl">' + tr[2] + '</p>' : '') + '</div>';
    }).join('') + '</div>';
  }
  if (k === 'quiz') {
    return t.quiz.map(function (q, i) {
      const got = W.quiz[i];
      return '<div class="wl-q" style="--i:' + i + '"><p class="wl-q-t">' + (i + 1) + '. ' + esc(q.q) + '</p><div class="wl-opts">' + q.o.map(function (o, j) {
        const cls = got === undefined ? '' : j === q.a ? ' right' : j === got ? ' wrong' : ' dim';
        return '<button type="button" class="wl-opt' + cls + '" data-wl="ans" data-q="' + i + '" data-v="' + j + '"' + (got === undefined ? '' : ' disabled') + '>' + esc(o) + '</button>';
      }).join('') + '</div>' +
        (got === undefined ? '' : '<p class="wl-fb ' + (got === q.a ? 'ok' : 'ko') + '">' + icon(got === q.a ? 'check' : 'bulb') + '<span><b>' + (got === q.a ? 'Bravo !' : 'Pas tout à fait.') + '</b> ' + esc(q.e) + '</span></p>') + '</div>';
    }).join('');
  }
  // go: checklist, practice topics, references
  return '<ul class="wl-check">' + t.check.map(function (c, i) { return '<li style="--i:' + i + '">' + icon('check') + esc(c) + '</li>'; }).join('') + '</ul>' +
    '<h3 class="wl-h3">' + icon('pen') + ' Sujets pour t’entraîner</h3>' +
    '<div class="wl-topics">' + t.topics.map(function (tp, i) {
      return '<a class="wl-topic" href="#/ecrit/ty-' + t.id + '-' + i + '" data-wl="done">' + '<span>' + esc(tp.sujet) + '</span>' + icon('arrow') + '</a>';
    }).join('') + '</div>' +
    '<details class="wl-src"><summary>' + icon('library') + ' D’où vient cette méthode ?</summary><ul>' +
      t.sources.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<p class="small muted">Explications, modèles et exemples écrits par Miftah à partir de ces ouvrages ; aucun passage de La Boîte à merveilles ni d’Antigone n’est reproduit.</p></details>';
}

function redraw(scroll) {
  const box = document.getElementById('wl-box');
  const t = writeType(W.id);
  if (!box || !t) return;
  box.innerHTML = body(t);
  if (W.i === STEPS.length - 1) markSeen(t.id);
  if (scroll) {
    const top = box.getBoundingClientRect().top + window.pageYOffset - 80;
    if (box.getBoundingClientRect().top < 60) window.scrollTo(0, top);
  }
}

document.addEventListener('click', function (ev) {
  const el = ev.target.closest && ev.target.closest('[data-wl]');
  if (!el || !document.getElementById('wl-box')) return;
  const a = el.getAttribute('data-wl');
  if (a === 'done') { markSeen(W.id); return; }    // the link goes on to the workspace
  if (a === 'next' || a === 'prev' || a === 'goto') {
    const to = a === 'next' ? W.i + 1 : a === 'prev' ? W.i - 1 : +el.getAttribute('data-v');
    if (to < 0 || to >= STEPS.length || to === W.i) return;
    W.dir = to > W.i ? 1 : -1; W.i = to;
    redraw(true);
  } else if (a === 'part') {
    const i = +el.getAttribute('data-v');
    W.open[i] = !W.open[i];
    el.classList.toggle('on', W.open[i]);
    el.setAttribute('aria-expanded', W.open[i]);
    const n = el.querySelector('.wl-p-n');
    if (n) n.hidden = !W.open[i];
  } else if (a === 'allnotes') {
    const t = writeType(W.id);
    t.model.parts.forEach(function (p, i) { W.open[i] = true; });
    redraw(false);
  } else if (a === 'ans') {
    const q = +el.getAttribute('data-q');
    if (W.quiz[q] !== undefined) return;
    W.quiz[q] = +el.getAttribute('data-v');
    const box = document.getElementById('wl-box'), y = window.pageYOffset;
    redraw(false);
    window.scrollTo(0, y);
    const right = box && box.querySelectorAll('.wl-q')[q];
    if (right) right.classList.add('answered');
  }
});

// the card at the top of a writing topic: the tutorial first, unless the student already knows this kind
export function tutorialFirst(topic) {
  const t = typeOfTopic(topic);
  if (typeSeen(t.id)) {
    return '<a class="wl-mini" href="#/ecrit/apprendre/' + t.id + '" style="--wc:' + t.color + '">' + icon(t.ico) + '<span>Revoir le tutoriel · ' + t.fr + '</span>' + icon('chevron') + '</a>';
  }
  return '<div class="card wl-first" id="wl-first" style="--wc:' + t.color + '"><span class="wl-f-ico">' + icon(t.ico) + '</span>' +
    '<div><span class="wl-kick">Avant d’écrire · 5 min</span><h2>' + t.fr + ' : le tutoriel</h2>' + ar(t.ar) +
    '<p>Le plan, les outils, un modèle commenté, les pièges et un petit exercice. Ensuite, tu écris avec la méthode.</p>' +
    '<div class="wl-f-btns"><a class="btn btn-accent" href="#/ecrit/apprendre/' + t.id + '">' + icon('play') + ' Voir le tutoriel</a>' +
    '<button type="button" class="btn btn-ghost" data-action="wl-skip" data-v="' + t.id + '">Je connais déjà</button></div></div></div>';
}
