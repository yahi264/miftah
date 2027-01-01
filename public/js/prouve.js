// « Réponds, prouve » (#/prouve): the comprehension questions of the real exams (nearly half of the points),
// trained one at a time with the 3-step method: take up the question, answer, prove with the text.
// Instant checks on the phone, then the AI task `prouve` gives 3 lights and a mark; offline, the student checks alone.
import * as store from './store.js';
import { esc, view, section, toast, showAr } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText } from './ai.js';
import { REELS, examLabel } from './data/exams.js';
import { examShown, regionOn, isCtrl } from './study.js';
import { BOOKS, getBook } from './data/books.js';
import { qtype } from './progress.js';
import { quotaHtml, refreshQuota } from './coach.js';

const F = { book: 'all', cur: null, seen: {} };
const OPINION = /trouvez-vous|vous-même|à votre place|qu’en pensez|votre opinion/i;
const PROOF = /justifi|relev|citez|cite|par le texte|passage|indice|expression|montrez|pourquoi|comment|quel sentiment|quelle image|qu’est-ce qui|en quoi/i;
const STOP = /^(quelle?s?|quels|comment|pourquoi|justifiez|justifier|relevez|réponse|texte|passage|extrait|votre|montrez|expliquez|cette|celui|celle|dans|avec|sont|est-ce|qu’est-ce|phrase|indice|expression|répondez)$/;

// the questions of what the student prepares (their region, the chapters of the contrôle); all of them when none fits
let wide = false;
function pool() {
  const mine = poolOf(true);
  wide = !mine.length && (regionOn() || isCtrl());
  return mine.length ? mine : poolOf(false);
}
function poolOf(filtered) {
  const out = [];
  REELS.forEach(function (e) {
    if (F.book !== 'all' && e.book !== F.book) return;
    if (filtered && !examShown(e)) return;
    (e.questions || []).forEach(function (q, qi) {
      if (!q.model || qtype(q) !== 'comprehension' || !PROOF.test(q.q) || OPINION.test(q.q)) return;
      out.push({ e: e, qi: qi, q: q, key: e.id + ':' + qi });
    });
  });
  return out;
}
function pick() {
  const all = pool();
  if (!all.length) { F.cur = null; return; }
  let fresh = all.filter(function (x) { return !F.seen[x.key]; });
  if (!fresh.length) { F.seen = {}; fresh = all; }
  F.cur = fresh[Math.floor(Math.random() * fresh.length)];
  F.seen[F.cur.key] = 1;
}
function bookTitle(id) { const b = getBook(id); return b ? b.title : ''; }
function context(e) {
  const x = e.extrait || {};
  return (x.texte && x.texte.length ? x.texte.join('\n') : x.desc || '').slice(0, 6000);
}

function keyWords(q) {
  const seen = {};
  return (String(q).toLowerCase().match(/[a-zàâçéèêëîïôûùüœ’'-]{5,}/g) || []).map(function (w) { return w.replace(/^[a-z]’/, ''); })
    .filter(function (w) { if (w.length < 5 || STOP.test(w) || seen[w.slice(0, 5)]) return false; seen[w.slice(0, 5)] = 1; return true; });
}
function localChecks(answer, q) {
  const low = answer.toLowerCase(), kw = keyWords(q);
  const hit = kw.filter(function (w) { return low.indexOf(w.slice(0, 5)) !== -1; });
  const words = (answer.match(/\S+/g) || []).length;
  return [
    ['Je reprends les mots de la question', hit.length > 0, hit.length ? 'Repris : ' + hit.slice(0, 3).join(', ') : 'Commence par reprendre la question : « Le narrateur ressent… car… »'],
    ['Je cite le texte entre guillemets', /[«“"]/.test(answer), 'Ajoute une citation : « … »'],
    ['Une phrase complète', words >= 8, words + ' mots']
  ];
}

function chips() {
  const list = [['all', 'Les 3 œuvres']].concat(BOOKS.filter(function (b) { return b.available; }).map(function (b) { return [b.id, b.title]; }));
  return '<div class="pv-chips" role="group" aria-label="Choisir l’œuvre">' + list.map(function (c) {
    return '<button type="button" class="bk-chip' + (F.book === c[0] ? ' on' : '') + '" data-pv="book" data-b="' + c[0] + '" aria-pressed="' + (F.book === c[0]) + '">' + esc(c[1]) + '</button>';
  }).join('') + '</div>';
}

function cardHtml() {
  if (!F.cur) return '<div class="card"><p>Aucune question pour cette œuvre pour l’instant.</p></div>';
  const e = F.cur.e, q = F.cur.q, x = e.extrait || {};
  const full = x.texte && x.texte.length;
  return '<div class="card pv-card" id="pv-card">' +
    '<div class="pv-meta"><span class="pv-book" style="--bk:' + ((getBook(e.book) || {}).color || 'var(--primary)') + '">' + esc(bookTitle(e.book)) + '</span>' +
      '<span>' + esc(examLabel(e)) + '</span><span class="pv-pts">' + q.pts + ' pt' + (q.pts > 1 ? 's' : '') + '</span></div>' +
    '<details class="pv-text"' + (full ? '' : ' open') + '><summary>' + icon('book') + (full ? ' L’extrait (texte de Victor Hugo)' : ' Ce que raconte l’extrait' + (x.chapter ? ' · chapitre ' + x.chapter : '')) + '</summary>' +
      (full ? x.texte.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('')
        : '<p>' + esc(x.desc || '') + '</p><p class="small muted">' + icon('bulb') + ' L’œuvre est protégée : Miftah résume l’extrait sans le recopier. À l’examen, tu cites le texte imprimé sur ta feuille. Ici, ta preuve peut être un détail précis de l’extrait ou une expression de la question, entre guillemets.</p>') +
    '</details>' +
    '<p class="pv-q"><b>' + esc(q.q) + '</b></p>' +
    '<textarea id="pv-ans" rows="4" maxlength="1200" placeholder="Reprends la question… réponds… puis prouve : « citation »." aria-label="Ta réponse"></textarea>' +
    '<ul class="pv-loc" id="pv-loc"></ul>' +
    '<div class="pv-act"><button type="button" class="btn" data-pv="check">' + icon('sparkles') + ' Faire corriger</button>' +
      '<button type="button" class="btn btn-ghost" data-pv="next">' + icon('refresh') + ' Autre question</button>' + quotaHtml() + '</div>' +
    '<div id="pv-res" aria-live="polite"></div></div>';
}

export function prouveView() {
  if (!F.cur || (F.book !== 'all' && F.cur.e.book !== F.book)) pick();
  const n = pool().length;
  const steps = [
    ['Reprends la question', 'Ta phrase commence avec les mots de la question : on comprend de quoi tu parles.', 'أعد صياغة السؤال في بداية جوابك.'],
    ['Réponds', 'Donne l’idée en une phrase claire, avec tes mots.', 'أجب بفكرة واضحة بأسلوبك.'],
    ['Prouve', 'Cite le texte entre guillemets, puis dis en quelques mots ce que la citation montre.', 'استشهد بالنص بين مزدوجتين ثم اشرح ما يبيّنه.']
  ];
  return {
    title: 'Réponds, prouve',
    html: '<div id="pv-root">' + view([
      '<section class="pv-hero"><span class="kicker">' + icon('target') + ' Compréhension · près de la moitié des points</span><h1>Réponds, prouve</h1>' +
        (showAr() ? '<p class="ar-title" lang="ar">أجب ثم برهن</p>' : '') +
        '<p>La plupart des points perdus en compréhension viennent d’une réponse sans preuve. Entraîne-toi sur les vraies questions des examens régionaux (' + n + ' questions' + (wide ? '' : regionOn() ? ' de ta région' : isCtrl() ? ' sur ton programme' : '') + ').</p>' +
        (wide ? '<p class="small">' + icon('pin') + ' Pas encore de question de ce type ' + (regionOn() ? 'dans les examens de ta région' : 'sur les chapitres de ton contrôle') + ' : voici celles de toutes les régions.</p>' : '') + '</section>',
      '<ol class="card pv-steps">' + steps.map(function (s, i) {
        return '<li><span class="pv-num">' + (i + 1) + '</span><span><b>' + s[0] + '</b><span>' + s[1] + '</span>' + (showAr() ? '<span class="ar-inline" lang="ar">' + s[2] + '</span>' : '') + '</span></li>';
      }).join('') + '</ol>',
      '<div class="pv-example card"><span class="wr-lab">Exemple</span><p><i>Question : Quel sentiment domine chez le narrateur ?</i></p>' +
        '<p><mark class="pv-m1">Le sentiment qui domine chez le narrateur est</mark> <mark class="pv-m2">la peur de la mort</mark>, <mark class="pv-m3">comme le montre l’expression « une horrible, une sanglante, une implacable idée »</mark>.</p></div>',
      section('pv-q', 'chat', 'À toi', 'Une question au hasard, tirée d’un vrai examen.'),
      chips(),
      '<div id="pv-slot">' + cardHtml() + '</div>'
    ]) + '</div>',
    after: bind
  };
}

function lights(r) {
  const L = [['reprise', 'Reprise de la question'], ['reponse', 'Bonne réponse'], ['preuve', 'Preuve tirée du texte']];
  return '<ul class="pv-lights">' + L.map(function (l) {
    return '<li class="' + (r[l[0]] ? 'on' : 'off') + '">' + icon(r[l[0]] ? 'check' : 'close') + '<span>' + l[1] + '</span></li>';
  }).join('') + '</ul>';
}
function fmt(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }

async function check(btn) {
  const ta = document.getElementById('pv-ans'), box = document.getElementById('pv-res');
  if (!F.cur || !ta || !box) return;
  const answer = ta.value.trim();
  if (answer.length < 8) { toast('Écris d’abord ta réponse.'); ta.focus(); return; }
  paintLocal();
  const e = F.cur.e, q = F.cur.q;
  btn.disabled = true;
  box.innerHTML = '<p class="wr-wait"><span class="spinner" aria-hidden="true"></span> Le correcteur lit ta réponse…</p>';
  const r = await askAI({ task: 'prouve', book: bookTitle(e.book), context: context(e), question: q.q, model: q.model, pts: q.pts, answer: answer, arabic: showAr() });
  btn.disabled = false;
  refreshQuota();
  if (!r.ok) {
    box.innerHTML = '<div class="feedback fb-self"><h4>' + icon('check-circle') + ' Corrige-toi toi-même</h4>' +
      '<p class="small">Correction IA indisponible (' + esc(reasonText(r.reason)) + '). Compare avec la réponse modèle.</p>' +
      '<div class="model"><strong>Réponse modèle :</strong> ' + esc(q.model) + '</div>' +
      '<div class="fb-self-q"><span>Ma réponse est…</span><span class="fb-self-btns">' +
        '<button type="button" class="btn btn-sm" data-pv="self" data-v="1">Juste</button>' +
        '<button type="button" class="btn btn-sm btn-soft" data-pv="self" data-v="0.5">En partie</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-pv="self" data-v="0">À revoir</button></span></div></div>';
    return;
  }
  const res = r.result, max = res.max || q.pts;
  store.recordQType('comprehension', max ? res.note / max : 0);
  box.innerHTML = '<div class="pv-out">' + lights(res) +
    '<div class="pv-note"><b>' + fmt(res.note) + ' / ' + fmt(max) + '</b><span>' + (res.note >= max ? 'Tous les points !' : res.note > 0 ? 'Des points, mais pas tous' : 'Pas encore de point') + '</span></div>' +
    (res.commentaire ? '<p>' + esc(res.commentaire) + '</p>' : '') +
    (res.conseil ? '<p class="wr-v-tip">' + icon('bulb') + '<span>' + esc(res.conseil) + '</span></p>' : '') +
    (res.explicationAr && showAr() ? '<p class="ar" dir="rtl" lang="ar">' + esc(res.explicationAr) + '</p>' : '') +
    '<details class="pv-model"><summary>Voir la réponse modèle</summary><p>' + esc(q.model) + '</p></details>' +
    '<button type="button" class="btn btn-gold" data-pv="next">' + icon('arrow') + ' Question suivante</button></div>';
}

function paintLocal() {
  const ta = document.getElementById('pv-ans'), ul = document.getElementById('pv-loc');
  if (!ta || !ul || !F.cur) return;
  if (!ta.value.trim()) { ul.innerHTML = ''; return; }
  ul.innerHTML = localChecks(ta.value, F.cur.q.q).map(function (c) {
    return '<li class="' + (c[1] ? 'on' : '') + '">' + icon('check') + '<span>' + esc(c[0]) + (c[1] ? '' : '<small>' + esc(c[2]) + '</small>') + '</span></li>';
  }).join('');
}

function repaint() {
  const slot = document.getElementById('pv-slot');
  if (slot) slot.innerHTML = cardHtml();
}

let typing = null;
function bind() {
  const root = document.getElementById('pv-root');
  if (!root) return;
  root.addEventListener('input', function (ev) {
    if (ev.target.id !== 'pv-ans') return;
    clearTimeout(typing);
    typing = setTimeout(paintLocal, 350);
  });
  root.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-pv]');
    if (!el) return;
    const a = el.getAttribute('data-pv');
    if (a === 'book') {
      F.book = el.getAttribute('data-b');
      const cs = root.querySelectorAll('[data-pv="book"]');
      for (let i = 0; i < cs.length; i++) { const on = cs[i] === el; cs[i].classList.toggle('on', on); cs[i].setAttribute('aria-pressed', on); }
      pick(); repaint();
    } else if (a === 'next') {
      pick(); repaint();
      const c = document.getElementById('pv-card');
      if (c && c.scrollIntoView) c.scrollIntoView({ block: 'start', behavior: 'smooth' });
    } else if (a === 'check') check(el);
    else if (a === 'self') {
      store.recordQType('comprehension', +el.getAttribute('data-v'));
      const wrap = el.closest('.fb-self-q');
      if (wrap) wrap.innerHTML = '<span>' + icon('check') + ' C’est noté. Passe à la question suivante.</span><button type="button" class="btn btn-sm btn-gold" data-pv="next">' + icon('arrow') + ' Suivante</button>';
    }
  });
}
