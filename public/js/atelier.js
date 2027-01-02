// L'atelier d'argumentation: #/atelier (method, traps, themes) and #/atelier/:theme (arguments for and against,
// examples from the three works, useful words, the topics of the theme). Every writing topic of the regional exam is
// argumentative, so the student learns to build arguments for any topic instead of learning an essay by heart.
// The thesis check, the 10-minute plan and the guided rewriting live in the writing workspace (writing.js).

import { esc, view, section, showAr } from './ui.js';
import { icon } from './icons.js';
import { THEMES, METHOD, TRAPS, getTheme, themeOf } from './data/arguments.js';
import { CONNECTEURS } from './data/method.js';
import { topics } from './writing.js';
import { getBook } from './data/books.js';

// the topics of the question bank grouped by theme (real exams first)
function byTheme() {
  const out = {};
  THEMES.forEach(function (t) { out[t.id] = []; });
  topics().forEach(function (tp) {
    if (tp.type && tp.type !== 'argumentatif') return;   // a story or a letter is not a debate topic
    const th = themeOf(tp.sujet);
    if (th) out[th.id].push(tp);
  });
  Object.keys(out).forEach(function (k) {
    out[k].sort(function (a, b) { return (a.src === 'reel' ? 0 : 1) - (b.src === 'reel' ? 0 : 1); });
  });
  return out;
}

function bookTag(id) {
  const b = getBook(id);
  if (!b) return '';
  return '<span class="at-book" style="--bk:' + b.color + '">' + esc(b.title) + '</span>';
}

export function atelierView() {
  const groups = byTheme();
  const reels = topics().filter(function (t) { return t.src === 'reel'; }).length;
  const list = THEMES.slice().sort(function (a, b) { return groups[b.id].length - groups[a.id].length; });
  const top = list[0];
  const cards = list.map(function (t, i) {
    const n = groups[t.id].length, r = groups[t.id].filter(function (x) { return x.src === 'reel'; }).length;
    return '<a class="at-theme" href="#/atelier/' + t.id + '" style="--k:' + i + '">' +
      '<span class="at-ico">' + icon(t.ico) + '</span>' +
      '<span class="at-tt"><b>' + esc(t.t) + '</b>' + (showAr() ? '<small lang="ar" dir="rtl">' + esc(t.ar) + '</small>' : '') +
        '<small>' + n + ' sujet' + (n > 1 ? 's' : '') + (r ? ' · ' + r + ' tombé' + (r > 1 ? 's' : '') + ' à l’examen' : '') + '</small></span>' +
      (t === top ? '<span class="at-top">Le plus fréquent</span>' : '') + '</a>';
  }).join('');
  const steps = METHOD.map(function (m, i) {
    return '<li class="at-step"><span class="at-num">' + (i + 1) + '</span><span><b>' + esc(m.t) + '</b>' +
      (showAr() ? ' <span class="ar-inline" lang="ar">' + esc(m.ar) + '</span>' : '') + '<span>' + esc(m.d) + '</span></span></li>';
  }).join('');
  const traps = TRAPS.map(function (t) {
    return '<li>' + icon('alert') + '<span><b>' + esc(t[0]) + '</b> ' + esc(t[1]) + '</span></li>';
  }).join('');
  return {
    title: 'Atelier d’argumentation',
    note: { key: 'ecrit', label: 'Production écrite' },
    html: view([
      '<section class="at-hero"><span class="kicker">' + icon('pen') + ' Production écrite · 10 points sur 20</span>' +
        '<h1>L’atelier d’argumentation</h1>' + (showAr() ? '<p class="ar-title" lang="ar">ورشة الحجاج</p>' : '') +
        '<p>Les sujets de production écrite des examens régionaux sont <b>tous argumentatifs</b>. Ici, tu apprends à fabriquer des arguments ' +
          'pour n’importe quel sujet, au lieu de réciter une rédaction apprise par cœur.</p>' +
        '<div class="at-kpis"><span><b>' + THEMES.length + '</b>thèmes qui reviennent</span><span><b>' + reels + '</b>sujets réels classés</span></div>' +
        '<a class="btn btn-gold" href="#/atelier/' + top.id + '">' + icon('play') + ' Commencer par « ' + esc(top.t) + ' »</a></section>',
      section('at-methode', 'compass', 'Le texte argumentatif en 4 temps'),
      '<ol class="card at-steps">' + steps + '</ol>',
      section('at-pieges', 'alert', 'Les 4 pièges qui coûtent le plus de points'),
      '<ul class="card at-traps">' + traps + '</ul>',
      section('at-themes', 'layers', 'Choisis un thème', 'Chaque thème : arguments pour et contre, exemples des trois œuvres, mots utiles et sujets d’examen.'),
      '<div class="at-grid">' + cards + '</div>'
    ])
  };
}

function side(s, cls) {
  const args = s.args.map(function (a, i) {
    return '<li class="at-arg" style="--k:' + i + '"><b>' + esc(a.a) + '</b>' +
      (showAr() && a.ar ? '<span class="ar" lang="ar" dir="rtl">' + esc(a.ar) + '</span>' : '') +
      '<span class="at-ex">' + icon('quote') + '<span><i>Exemple :</i> ' + esc(a.ex) + '</span></span></li>';
  }).join('');
  return '<div class="card at-side ' + cls + '"><h3>' + esc(s.t) + (showAr() ? ' <span class="ar-inline" lang="ar">' + esc(s.ar) + '</span>' : '') + '</h3>' +
    '<ol class="at-args">' + args + '</ol></div>';
}

export function themeView(id) {
  const t = getTheme(id);
  if (!t) return { title: 'Introuvable', html: view(['<div class="card center"><h1>Thème introuvable</h1><p><a class="btn" href="#/atelier">L’atelier</a></p></div>']) };
  const list = byTheme()[t.id];
  const works = t.w.map(function (w) { return '<li>' + bookTag(w.b) + '<span>' + esc(w.t) + '</span></li>'; }).join('');
  const mots = t.mots.map(function (m) {
    return '<span class="at-mot"><b>' + esc(m[0]) + '</b>' + (showAr() ? '<small lang="ar" dir="rtl">' + esc(m[1]) + '</small>' : '') + '</span>';
  }).join('');
  const conn = CONNECTEURS.map(function (g) { return '<p><strong>' + esc(g.role) + ' :</strong> ' + esc(g.mots.join(', ')) + '</p>'; }).join('');
  const subj = list.map(function (tp) {
    return '<a class="at-sujet" href="#/ecrit/' + tp.id + '"><span class="wr-tag ' + (tp.src === 'reel' ? 'wr-t-reel' : tp.src === 'blanc' ? 'wr-t-blanc' : 'wr-t-train') + '">' +
      esc(tp.label) + '</span><span>' + esc(tp.sujet) + '</span>' + icon('arrow') + '</a>';
  }).join('');
  const i = THEMES.indexOf(t), next = THEMES[(i + 1) % THEMES.length];
  return {
    title: t.t,
    note: { key: 'ecrit', label: 'Production écrite' },
    html: view([
      '<section class="at-head"><a class="at-back" href="#/atelier">' + icon('arrow') + ' L’atelier</a>' +
        '<span class="at-ico big">' + icon(t.ico) + '</span><div><span class="kicker">Thème d’argumentation</span><h1>' + esc(t.t) + '</h1>' +
        (showAr() ? '<p class="ar-title" lang="ar">' + esc(t.ar) + '</p>' : '') +
        '<p class="at-q">' + icon('chat') + '<span>' + esc(t.q) + '</span></p></div></section>',
      '<div class="at-sides">' + side(t.a, 'at-a') + side(t.b, 'at-b') + '</div>',
      '<div class="card at-tip">' + icon('bulb') + '<p><b>Comment t’en servir.</b> Choisis ton côté, garde deux arguments, et remplace l’exemple par un exemple à toi ' +
        'ou par une des œuvres ci-dessous. Un correcteur reconnaît une rédaction apprise par cœur ; il récompense un argument expliqué.</p></div>',
      section('at-oeuvres', 'book', 'Des exemples dans les trois œuvres', 'Une référence à l’œuvre rend ton exemple plus fort. Nos résumés, pas le texte.'),
      '<ul class="card at-works">' + works + '</ul>',
      section('at-mots', 'type', 'Les mots qui font la différence'),
      '<div class="card"><div class="at-mots">' + mots + '</div>' +
        '<div class="at-hook"><span class="wr-lab">Une phrase pour amener le sujet</span><p>« ' + esc(t.hook) + ' »</p></div>' +
        '<details class="at-conn"><summary>' + icon('link') + ' Les connecteurs</summary>' + conn + '</details></div>',
      section('at-sujets', 'pen', 'Entraîne-toi sur ce thème', list.length + ' sujet' + (list.length > 1 ? 's' : '') + ' de la banque, examens réels en premier.'),
      list.length ? '<div class="at-sujets">' + subj + '</div>' : '<div class="card">Aucun sujet de la banque sur ce thème pour l’instant.</div>',
      '<a class="card at-next" href="#/atelier/' + next.id + '">' + icon(next.ico) + '<span><small>Thème suivant</small><b>' + esc(next.t) + '</b></span>' + icon('arrow') + '</a>'
    ])
  };
}
