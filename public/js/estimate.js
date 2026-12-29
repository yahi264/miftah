// « Ma note estimée » (#/note): what the student would get today at the regional exam, with a margin, and the
// work that brings the most points this week. Built only from what is kept on the phone:
// - question part /10: the results per question type (store.qstats), pulled towards 50 % while there are few answers,
//   weighted by the share of each type in the points of the real exams;
// - writing part /10: the last 3 marked essays (pulled towards 4.5/10);
// - finished exam reports, when there are some, are blended in.
import * as store from './store.js';
import { esc, view, section, showAr } from './ui.js';
import { icon } from './icons.js';
import { REELS, EXAMS } from './data/exams.js';
import { getBook } from './data/books.js';
import { qtype, mastery, getQType } from './progress.js';

const K = 3;            // prior strength, in answers
const PRIOR_Q = 0.5;    // prior success rate of a question type
const PRIOR_W = 4.5;    // prior essay mark /10
const LINK = { comprehension: '#/prouve', opinion: '#/atelier' };

// share of each question type in the points of the real exams (0..1, sums to 1)
let SHARES = null, SHARES_N = 0;
function shares() {
  if (SHARES && SHARES_N === REELS.length) return SHARES;
  const pts = {}; let tot = 0;
  REELS.forEach(function (e) {
    (e.questions || []).forEach(function (q) {
      const p = +q.pts || 0, t = qtype(q);
      pts[t] = (pts[t] || 0) + p; tot += p;
    });
  });
  if (!tot) return {};
  const out = {};
  for (const t in pts) out[t] = pts[t] / tot;
  SHARES = out; SHARES_N = REELS.length;   // computed again when another work's exams are loaded
  return out;
}
function typeName(id) { const t = getQType(id); return t ? t.name : 'Compréhension du texte'; }
function round(n, step) { return Math.round(n / step) * step; }
function fmt(n) { return String(round(n, 0.25)).replace('.', ','); }

export function estimate() {
  const sh = shares(), qs = store.qstats();
  let etude = 0, answers = 0;
  const types = [];
  for (const t in sh) {
    const r = qs[t] || { n: 0, sum: 0 };
    const ratio = (r.sum + PRIOR_Q * K) / (r.n + K);
    answers += r.n;
    etude += sh[t] * 10 * ratio;
    types.push({ id: t, share: sh[t], ratio: ratio, n: r.n, gap: sh[t] * 10 * (1 - ratio) });
  }
  // the last 3 marked essays
  const all = store.allWritings(), ws = [];
  for (const id in all) (all[id] || []).forEach(function (w) { if (typeof w.s === 'number' && w.src !== 'local') ws.push(w); });
  ws.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
  const last = ws.slice(0, 3);
  let ecrit = (last.reduce(function (s, w) { return s + w.s; }, 0) + PRIOR_W) / (last.length + 1);
  // finished exams
  const reps = EXAMS.map(function (e) { return store.examState(e.id).report; }).filter(function (r) { return r && typeof r.total === 'number'; });
  if (reps.length) {
    const w = Math.min(0.6, 0.2 * reps.length);
    const et = reps.reduce(function (s, r) { return s + (r.etude || 0); }, 0) / reps.length;
    const ec = reps.reduce(function (s, r) { return s + (r.ecrit || 0); }, 0) / reps.length;
    etude = (1 - w) * etude + w * et;
    ecrit = (1 - w) * ecrit + w * ec;
  }
  const total = Math.max(0, Math.min(20, etude + ecrit));
  const margin = Math.max(1, Math.min(3.5, 3.5 - 0.15 * answers - 0.4 * ws.length - 0.3 * reps.length));
  return { total: total, etude: etude, ecrit: ecrit, margin: margin, answers: answers, essays: ws.length, exams: reps.length,
    types: types, low: Math.max(0, total - margin), high: Math.min(20, total + margin), gains: gains(types, ecrit) };
}

// what brings the most points: the weakest big types, the essay, the chapters that fall often and are not mastered
function gains(types, ecrit) {
  const out = types.filter(function (t) { return t.gap > 0.15; }).map(function (t) {
    return { pts: t.gap * 0.6, title: typeName(t.id), why: Math.round(t.share * 100) + ' % des points de l’examen · ' + (t.n ? Math.round(t.ratio * 100) + ' % de réussite' : 'pas encore évalué'),
      href: LINK[t.id] || '#/examen/banque/' + t.id, ico: (getQType(t.id) || { ico: 'target' }).ico };
  });
  const wGap = Math.max(0, 8.5 - ecrit);
  if (wGap > 0.3) out.push({ pts: Math.min(3, wGap * 0.5), title: 'Production écrite', why: '10 points sur 20 · ta note actuelle ≈ ' + fmt(ecrit) + ' / 10', href: '#/atelier', ico: 'pen' });
  // chapters that real exams use most
  const count = {};
  REELS.forEach(function (e) { const c = e.extrait && e.extrait.chapter; if (c) count[e.book + ':' + c] = (count[e.book + ':' + c] || 0) + 1; });
  Object.keys(count).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 8).forEach(function (k) {
    const p = k.split(':'), b = getBook(p[0]), n = +p[1];
    if (!b || !b.available || count[k] < 3) return;
    const m = mastery(b.id, n);
    if (m.level >= 3) return;
    out.push({ pts: 0.4 + 0.1 * count[k] - 0.1 * m.level, title: b.unitLabel + ' ' + n + ' · ' + b.title, why: 'Tombé ' + count[k] + ' fois aux examens · ' + m.name.toLowerCase(),
      href: '#/livre/' + b.id + '/chapitre/' + n, ico: 'book' });
  });
  out.sort(function (a, b) { return b.pts - a.pts; });
  return out.slice(0, 4);
}

function gauge(e) {
  const p = function (x) { return (x / 20 * 100).toFixed(1) + '%'; };
  return '<div class="nt-gauge" aria-hidden="true"><span class="nt-band" style="left:' + p(e.low) + ';width:' + ((e.high - e.low) / 20 * 100).toFixed(1) + '%"></span>' +
    '<span class="nt-dot" style="left:' + p(e.total) + '"></span><span class="nt-ten" style="left:50%"></span></div>' +
    '<div class="nt-scale"><span>0</span><span>10</span><span>20</span></div>';
}

// a small card for the home and progress pages
export function noteCard() {
  const e = estimate(), g = e.gains[0];
  return '<a class="card nt-mini" href="#/note"><span class="nt-mini-n"><b>' + fmt(e.total) + '</b><small>/ 20</small></span>' +
    '<span class="nt-mini-t"><small>Ma note estimée aujourd’hui · ± ' + fmt(e.margin) + '</small>' +
      '<strong>' + (g ? 'Le plus rentable : ' + esc(g.title) : 'Continue comme ça') + '</strong>' +
      (g ? '<span>≈ +' + fmt(Math.max(0.25, g.pts)) + ' pt cette semaine</span>' : '') +
      (showAr() ? '<span class="ar-inline" lang="ar">نقطتك المتوقعة اليوم</span>' : '') + '</span>' + icon('arrow') + '</a>';
}

export function noteView() {
  const e = estimate();
  const sure = e.answers + e.essays * 3 + e.exams * 5;
  const lvl = sure < 6 ? 'Estimation encore floue : fais corriger quelques réponses et une production écrite.' : sure < 25 ? 'Estimation qui se précise.' : 'Estimation solide.';
  const rows = e.types.slice().sort(function (a, b) { return b.share - a.share; }).map(function (t) {
    return '<li><span class="nt-tn">' + esc(typeName(t.id)) + '<small>' + Math.round(t.share * 100) + ' % des points' + (t.n ? ' · ' + t.n + ' réponse' + (t.n > 1 ? 's' : '') : ' · pas encore évalué') + '</small></span>' +
      '<span class="nt-bar"><i style="transform:scaleX(' + t.ratio.toFixed(3) + ')"></i></span><b>' + Math.round(t.ratio * 100) + ' %</b></li>';
  }).join('');
  return {
    title: 'Ma note estimée',
    html: view([
      '<section class="nt-hero"><span class="kicker">' + icon('target') + ' Examen régional · aujourd’hui</span><h1>Ma note estimée</h1>' +
        (showAr() ? '<p class="ar-title" lang="ar">نقطتي المتوقعة</p>' : '') +
        '<div class="nt-big"><b>' + fmt(e.total) + '</b><span>/ 20</span></div>' +
        '<p class="nt-range">Entre <b>' + fmt(e.low) + '</b> et <b>' + fmt(e.high) + '</b> · ' + lvl + '</p>' + gauge(e) +
        '<div class="nt-parts"><span><b>' + fmt(e.etude) + '</b> / 10 Étude de texte</span><span><b>' + fmt(e.ecrit) + '</b> / 10 Production écrite</span></div></section>',
      section('nt-gain', 'sparkles', 'Le plus rentable cette semaine', 'Les points les plus faciles à gagner, d’après tes résultats et les vrais examens.'),
      e.gains.length ? '<ol class="nt-gains">' + e.gains.map(function (g, i) {
        return '<li><a class="card nt-g" href="' + g.href + '"><span class="nt-gi">' + icon(g.ico) + '</span><span class="nt-gt"><b>' + esc(g.title) + '</b><small>' + esc(g.why) + '</small></span>' +
          '<span class="nt-gp">+' + fmt(Math.max(0.25, g.pts)) + '<small>pt</small></span></a></li>';
      }).join('') + '</ol>' : '<div class="card"><p>Bravo : rien ne ressort. Fais un examen blanc complet pour garder le rythme.</p></div>',
      section('nt-types', 'layers', 'Question par question', 'Ta réussite par type de question. Une barre bouge dès que tu fais corriger une réponse.'),
      '<ul class="card nt-types">' + rows + '</ul>',
      '<div class="card nt-how"><h3>' + icon('bulb') + ' Comment Miftah calcule</h3><ul>' +
        '<li>Étude de texte : ta réussite par type de question, pondérée par sa part dans les points des examens régionaux réels. Avec peu de réponses, Miftah suppose 50 %.</li>' +
        '<li>Production écrite : la moyenne de tes 3 dernières copies notées (au départ, 4,5 / 10).</li>' +
        '<li>Tes examens terminés comptent aussi. Plus tu t’entraînes, plus la marge se resserre.</li>' +
        '<li>C’est une estimation pour t’orienter, pas une promesse : le jour J dépend aussi du texte et de ta forme.</li></ul>' +
        '<p class="small muted">' + e.answers + ' réponse' + (e.answers > 1 ? 's' : '') + ' corrigée' + (e.answers > 1 ? 's' : '') + ' · ' + e.essays + ' production' + (e.essays > 1 ? 's' : '') + ' notée' + (e.essays > 1 ? 's' : '') + ' · ' + e.exams + ' examen' + (e.exams > 1 ? 's' : '') + ' terminé' + (e.exams > 1 ? 's' : '') + '</p></div>'
    ])
  };
}
