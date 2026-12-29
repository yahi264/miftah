// Open questions of a lesson (« Questions à rédiger »): short answers, « relevez et justifiez », sentences to transform,
// texts to complete, mini-essays. The answer autosaves as a note (open:<lesson>:<i>); the AI marks it with the task
// `correct` (model answer + criteria), or the student checks alone against the model and the criteria.
import * as store from './store.js';
import { esc, toast, showAr } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText } from './ai.js';
import { qtype } from './progress.js';
import { getLesson } from './data/lessons.js';

export const OPEN_KINDS = {
  court: ['Réponse courte', 'pen'],
  relever: ['Relevez et justifiez', 'quote'],
  transformer: ['Transformez', 'refresh'],
  completer: ['Complétez', 'type'],
  redaction: ['Mini-rédaction', 'feather']
};
const WORK = { boite: 'La Boîte à merveilles (Ahmed Sefrioui)', 'dernier-jour': 'Le Dernier Jour d’un condamné (Victor Hugo)', antigone: 'Antigone (Jean Anouilh)' };

function fmt(n) { return String(Math.round(n * 4) / 4).replace('.', ','); }

export function openHtml(l) {
  if (!l.open || !l.open.length) return '';
  return '<div class="card lo-list">' + l.open.map(function (o, i) {
    const k = OPEN_KINDS[o.k] || OPEN_KINDS.court, key = 'open:' + l.id + ':' + i;
    return '<div class="lo" data-i="' + i + '"><div class="lo-h"><span class="lo-kind">' + icon(k[1]) + k[0] + '</span><span class="lo-pts">' + fmt(o.pts) + ' pt' + (o.pts > 1 ? 's' : '') + '</span></div>' +
      '<p class="lo-q"><span class="lx-n">' + (i + 1) + '</span>' + esc(o.q) + '</p>' +
      '<textarea rows="' + (o.k === 'redaction' ? 6 : 3) + '" data-note="' + key + '" placeholder="' + (o.k === 'redaction' ? 'Rédige ta réponse en quelques lignes…' : 'Écris ta réponse en une phrase complète…') + '" aria-label="Ta réponse à la question ' + (i + 1) + '">' + esc(store.note(key)) + '</textarea>' +
      '<div class="lo-act"><button type="button" class="btn btn-sm" data-action="lo-check" data-lesson="' + l.id + '" data-i="' + i + '">' + icon('sparkles') + ' Faire corriger</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="lo-self" data-lesson="' + l.id + '" data-i="' + i + '">' + icon('check') + ' Me corriger seul</button></div>' +
      '<div class="lo-res" aria-live="polite"></div></div>';
  }).join('') + '</div>';
}

export function sourcesHtml(l) {
  if (!l.sources || !l.sources.length) return '';
  return '<details class="card lo-src"><summary>' + icon('book') + ' Sources de ce cours</summary><ul>' +
    l.sources.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
    '<p class="small muted">Les résumés et explications sont écrits par Miftah. Le texte de La Boîte à merveilles et d’Antigone n’est jamais reproduit.</p></details>';
}

function selfHtml(o, i, lessonId) {
  return '<div class="feedback fb-self"><div class="model"><strong>Corrigé :</strong> ' + esc(o.r).replace(/\n/g, '<br>') + '</div>' +
    '<p class="small"><b>Une bonne réponse contient :</b></p><ul class="fb-checks">' + o.c.map(function (c) { return '<li><label><input type="checkbox"> ' + esc(c) + '</label></li>'; }).join('') + '</ul>' +
    '<div class="fb-self-q"><span>Ma réponse est…</span><span class="fb-self-btns">' +
      '<button type="button" class="btn btn-sm" data-action="lo-mark" data-v="1" data-lesson="' + lessonId + '" data-i="' + i + '">Juste</button>' +
      '<button type="button" class="btn btn-sm btn-soft" data-action="lo-mark" data-v="0.5" data-lesson="' + lessonId + '" data-i="' + i + '">En partie</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-action="lo-mark" data-v="0" data-lesson="' + lessonId + '" data-i="' + i + '">À revoir</button></span></div></div>';
}

function parts(el) {
  const l = getLesson(el.getAttribute('data-lesson')), i = +el.getAttribute('data-i');
  const o = l && l.open && l.open[i], box = el.closest('.lo');
  return o ? { l: l, i: i, o: o, box: box, ta: box.querySelector('textarea'), res: box.querySelector('.lo-res') } : null;
}

async function check(el) {
  const p = parts(el);
  if (!p) return;
  const answer = p.ta.value.trim();
  if (answer.length < 3) { toast('Écris d’abord ta réponse.'); p.ta.focus(); return; }
  el.disabled = true;
  p.res.innerHTML = '<p class="wr-wait"><span class="spinner" aria-hidden="true"></span> Le correcteur lit ta réponse…</p>';
  const r = await askAI({ task: 'correct', book: WORK[p.l.module] || 'Cours de français 1BAC', chapterTitle: 'Cours : ' + p.l.title,
    context: 'Critères d’une bonne réponse : ' + p.o.c.join(' ; ') + '. Barème : ' + p.o.pts + ' point(s).', question: p.o.q, model: p.o.r, answer: answer, arabic: showAr() });
  el.disabled = false;
  if (!r.ok || typeof r.result.score !== 'number') {
    p.res.innerHTML = '<p class="small muted">' + icon('offline') + ' Correction IA indisponible (' + esc(reasonText(r.reason)) + '). Corrige-toi avec le corrigé et les critères :</p>' + selfHtml(p.o, p.i, p.l.id);
    return;
  }
  const res = r.result, ratio = Math.max(0, Math.min(1, res.score / (res.scoreMax || 10)));
  store.recordQType(qtype({ q: p.o.q }), ratio);
  const pts = (res.points || []).map(function (x) {
    const t = x.type === 'ok' || x.type === 'err' ? x.type : 'warn';
    return '<li class="' + t + '">' + esc(x.text) + '</li>';
  }).join('');
  p.res.innerHTML = '<div class="feedback"><div class="lo-note"><b>' + fmt(ratio * p.o.pts) + ' / ' + fmt(p.o.pts) + '</b>' + (res.resume ? '<span>' + esc(res.resume) + '</span>' : '') + '</div>' +
    (pts ? '<ul class="fb-list">' + pts + '</ul>' : '') +
    (res.correction ? '<div class="model"><strong>Ta réponse améliorée :</strong> ' + esc(res.correction) + '</div>' : '') +
    (res.explicationAr && showAr() ? '<p class="ar" dir="rtl" lang="ar">' + esc(res.explicationAr) + '</p>' : '') +
    '<details class="lo-model"><summary>Voir le corrigé de Miftah</summary><p>' + esc(p.o.r).replace(/\n/g, '<br>') + '</p></details></div>';
}

// called from app.js; returns true when the action was one of ours
export function handleOpenAction(action, el) {
  if (action === 'lo-check') { check(el); return true; }
  if (action === 'lo-self') {
    const p = parts(el);
    if (p) p.res.innerHTML = selfHtml(p.o, p.i, p.l.id);
    return true;
  }
  if (action === 'lo-mark') {
    const p = parts(el);
    if (!p) return true;
    store.recordQType(qtype({ q: p.o.q }), +el.getAttribute('data-v'));
    const q = el.closest('.fb-self-q');
    if (q) q.innerHTML = '<span>' + icon('check') + ' C’est noté dans tes progrès.</span>';
    return true;
  }
  return false;
}
