// #/carte — the map of the programme: every chapter (part) of the three works as a dot coloured by the student's
// mastery level (progress.js), « Tu es ici » on the last chapter opened, the real exams that fell on each chapter,
// the next step per work and the days left. Needs the three works loaded (ALL_WORKS in app.js).
import * as store from './store.js';
import { BOOKS } from './data/books.js';
import { REELS } from './data/exams.js';
import { LEVELS, mastery } from './progress.js';
import { daysLeft } from './coach.js';
import { icon } from './icons.js';
import { esc, view } from './ui.js';

const BOOK_ICO = { boite: 'box', 'dernier-jour': 'scale', antigone: 'mask' };

function realOn(bookId, n) {
  return REELS.filter(function (e) { return e.book === bookId && e.extrait && e.extrait.chapter === n; }).length;
}

function workCard(b, last) {
  const total = b.chapters.length;
  const lv = b.chapters.map(function (c) { return mastery(b.id, c.n).level; });
  const solid = lv.filter(function (l) { return l >= 3; }).length, seen = lv.filter(function (l) { return l >= 1; }).length;
  let next = null;
  for (let i = 0; i < total; i++) if (lv[i] < 2) { next = b.chapters[i]; break; }
  // Le Dernier Jour is read in three places (Bicêtre, la Conciergerie, l'Hôtel de Ville): one row of dots each
  const groups = [];
  b.chapters.forEach(function (c) {
    const name = c.part || '';
    if (!groups.length || groups[groups.length - 1].name !== name) groups.push({ name: name, list: [] });
    groups[groups.length - 1].list.push(c);
  });
  const dots = groups.map(function (g) {
    return (g.name ? '<p class="pm-part">' + icon('pin') + ' ' + esc(g.name) + '</p>' : '') + '<div class="pm-path">' + g.list.map(function (c) {
      const l = lv[c.n - 1], here = last && last.book === b.id && last.ch === c.n, ex = realOn(b.id, c.n);
      return '<a class="pm-n l' + l + (here ? ' here' : '') + '" href="#/livre/' + b.id + '/chapitre/' + c.n + '" style="--k:' + Math.min(c.n, 40) + '"' +
        ' title="' + b.unitLabel + ' ' + c.n + ' · ' + esc(c.title) + ' · ' + LEVELS[l].name + '"' +
        ' aria-label="' + b.unitLabel + ' ' + c.n + ', ' + esc(c.title) + ' : ' + LEVELS[l].name + (ex ? ', ' + ex + ' examen' + (ex > 1 ? 's' : '') + ' réel' + (ex > 1 ? 's' : '') : '') + (here ? ', tu es ici' : '') + '">' +
        '<b>' + c.n + '</b>' + (ex ? '<i class="pm-ex" aria-hidden="true">' + ex + '</i>' : '') + (here ? '<span class="pm-here" aria-hidden="true">Tu es ici</span>' : '') + '</a>';
    }).join('') + '</div>';
  }).join('');
  const pct = total ? Math.round(solid / total * 100) : 0;
  return '<section class="card pm-work" style="--bk:' + b.color + '">' +
    '<header class="pm-head"><span class="pm-cover">' + icon(BOOK_ICO[b.id] || 'book') + '</span>' +
      '<span class="pm-title"><b>' + esc(b.title) + '</b><small>' + esc(b.author) + ' · ' + seen + ' / ' + total + ' ' + (b.unitLabel === 'Partie' ? 'parties' : 'chapitres') + ' ouverts</small></span>' +
      '<span class="pm-pct" data-count="' + pct + '">' + pct + '</span><span class="pm-pct-u">%</span></header>' +
    '<span class="pm-bar" aria-hidden="true"><i style="transform:scaleX(' + (pct / 100).toFixed(3) + ')"></i></span>' +
    '<p class="pm-bar-l">' + solid + ' solide' + (solid > 1 ? 's' : '') + ' ou maîtrisé' + (solid > 1 ? 's' : '') + ' sur ' + total + '</p>' +
    dots +
    (next ? '<a class="btn btn-block pm-next" href="#/livre/' + b.id + '/chapitre/' + next.n + '">' + icon('arrow') + ' Prochaine étape : ' + b.unitLabel.toLowerCase() + ' ' + next.n + ' · ' + esc(next.title) + '</a>'
      : '<p class="pm-done">' + icon('medal') + ' Toute l’œuvre est comprise. Garde-la en tête avec la révision 7 jours.</p>') +
    '</section>';
}

export function mapView() {
  const works = BOOKS.filter(function (b) { return b.available; });
  const last = store.last();
  let all = 0, solid = 0;
  works.forEach(function (b) { b.chapters.forEach(function (c) { all++; if (mastery(b.id, c.n).level >= 3) solid++; }); });
  const d = daysLeft();
  const legend = LEVELS.map(function (l, i) { return '<span class="pm-lg"><i class="pm-n l' + i + '"></i>' + l.name + '</span>'; }).join('') +
    '<span class="pm-lg"><i class="pm-ex pm-ex-lg">2</i>Examens réels sur ce chapitre</span>';
  return {
    title: 'Carte du programme',
    html: view([
      '<section class="card pm-top"><div class="pm-top-t"><span class="kicker">' + icon('map') + ' Les trois œuvres</span><h1>La carte du programme</h1>' +
        '<p>Chaque point est un chapitre. Sa couleur dit où tu en es ; touche-le pour l’ouvrir.</p></div>' +
        '<div class="pm-kpis"><span><b data-count="' + Math.max(0, d) + '">' + Math.max(0, d) + '</b><small>jours avant l’examen</small></span>' +
        '<span><b data-count="' + solid + '">' + solid + '</b><small>sur ' + all + ' solides</small></span></div></section>',
      '<div class="pm-legend">' + legend + '</div>'
    ].concat(works.map(function (b) { return workCard(b, last); })).concat([
      '<p class="small muted center">Le niveau d’un chapitre monte quand tu le lis, réussis son quiz puis un examen sur lui (page Progrès).</p>'
    ]))
  };
}
