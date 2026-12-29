// Coach « Du darija au français » (#/darija), for students who study with the Arabic translation on.
// 1. The student writes a sentence as they think it (darija in Arabic or Latin letters, Arabic, or rough French): the AI
//    gives correct French and explains the word-for-word trap in Arabic; the mistakes go to « Mes fautes ».
// 2. The traps game: two sentences, which one is right? A wrong answer is kept in « Mes fautes » too.
import * as store from './store.js';
import { esc, view, section, toast, showAr } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText } from './ai.js';
import { CALQUES, KINDS } from './data/calques.js';
import { quotaHtml, refreshQuota } from './coach.js';

const ROUND = 10;
let G = null;

function shuffle(a) { for (let j = a.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); const t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

export function darijaView() {
  if (!showAr()) {
    return {
      title: 'Du darija au français',
      html: view(['<div class="card center dj-off">' + icon('type') + '<h1>Du darija au français</h1>' +
        '<p>Cet outil est fait pour les élèves qui révisent avec l’arabe. Active la traduction en arabe dans les réglages pour l’utiliser.</p>' +
        '<p><a class="btn" href="#/reglages">' + icon('gear') + ' Réglages</a> <a class="btn btn-ghost" href="#/fautes">Mes fautes</a></p></div>'])
    };
  }
  const kinds = Object.keys(KINDS).map(function (k) {
    const n = CALQUES.filter(function (c) { return c.k === k; }).length;
    return '<details class="dj-kind"><summary><b>' + esc(KINDS[k][0]) + '</b> <span class="ar-inline" lang="ar">' + esc(KINDS[k][1]) + '</span><small>' + n + '</small></summary><ul>' +
      CALQUES.filter(function (c) { return c.k === k; }).map(function (c) {
        return '<li><span class="wr-faux">' + esc(c.f) + '</span>' + icon('arrow') + '<span class="wr-juste">' + esc(c.c) + '</span><small>' + esc(c.r) + '</small>' +
          '<small class="wr-ar" lang="ar" dir="rtl">' + esc(c.ar) + '</small></li>';
      }).join('') + '</ul></details>';
  }).join('');
  return {
    title: 'Du darija au français',
    html: '<div id="dj-root">' + view([
      '<section class="dj-hero"><span class="kicker">' + icon('type') + ' Coach de langue</span><h1>Du darija au français</h1>' +
        '<p class="ar-title" lang="ar">من الدارجة إلى الفرنسية</p>' +
        '<p>Beaucoup de fautes viennent du mot à mot : on pense en darija ou en arabe, puis on traduit. Écris ta phrase comme tu la penses, ' +
          'Miftah te donne le bon français et t’explique le piège.</p>' +
        '<p class="ar" dir="rtl" lang="ar">كثير من الأخطاء تأتي من الترجمة الحرفية. اكتب جملتك كما تفكر فيها، وسيعطيك مفتاح الفرنسية الصحيحة ويشرح لك الفخ.</p></section>',
      '<div class="card dj-tool"><h2>' + icon('chat') + ' Ma phrase</h2>' +
        '<p class="small muted">En darija (lettres arabes ou latines, par exemple « ana kanfker f… »), en arabe, ou dans ton français.</p>' +
        '<textarea id="dj-text" rows="3" maxlength="600" placeholder="ana bghit nqra f la fac…" aria-label="Ta phrase"></textarea>' +
        '<div class="dj-act"><button type="button" class="btn" data-dj="go">' + icon('sparkles') + ' Le bon français</button>' + quotaHtml() + '</div>' +
        '<div id="dj-res" aria-live="polite"></div></div>',
      section('dj-jeu', 'target', 'Le jeu des pièges', ROUND + ' questions : laquelle des deux phrases est correcte ?'),
      '<div class="card dj-game" id="dj-game"><p>' + CALQUES.length + ' pièges fréquents des élèves marocains : le genre des noms, les prépositions traduites, le pronom répété, être ou avoir…</p>' +
        '<button type="button" class="btn btn-gold" data-dj="start">' + icon('play') + ' Jouer</button></div>',
      section('dj-liste', 'list', 'Tous les pièges'),
      '<div class="card dj-kinds">' + kinds + '</div>'
    ]) + '</div>',
    after: function () { bind(); }
  };
}

function resultHtml(r) {
  const errs = (r.erreurs || []).map(function (e) {
    return '<li><span class="wr-faux">' + esc(e.faux) + '</span>' + icon('arrow') + '<span class="wr-juste">' + esc(e.correct) + '</span>' +
      (e.regle ? '<small>' + esc(e.regle) + '</small>' : '') + (e.regleAr ? '<small class="wr-ar" lang="ar" dir="rtl">' + esc(e.regleAr) + '</small>' : '') + '</li>';
  }).join('');
  return '<div class="dj-out">' +
    '<span class="wr-lab">En bon français</span><p class="dj-fr">' + esc(r.francais || '') + '</p>' +
    (r.motAMot ? '<p class="dj-trap">' + icon('alert') + '<span><b>Le piège du mot à mot :</b> <s>' + esc(r.motAMot) + '</s></span></p>' : '') +
    (r.explicationAr ? '<p class="ar" dir="rtl" lang="ar">' + esc(r.explicationAr) + '</p>' : '') +
    (errs ? '<ul class="wr-errs">' + errs + '</ul>' : '') +
    (r.conseil ? '<p class="wr-v-tip">' + icon('bulb') + '<span>' + esc(r.conseil) + '</span></p>' : '') +
    ((r.erreurs || []).length ? '<p class="small muted">' + icon('check') + ' Ajouté à <a href="#/fautes">Mes fautes</a> pour t’entraîner.</p>' : '') + '</div>';
}

async function translate(btn) {
  const ta = document.getElementById('dj-text'), box = document.getElementById('dj-res');
  const text = (ta.value || '').trim();
  if (text.length < 3) { toast('Écris d’abord ta phrase.'); ta.focus(); return; }
  btn.disabled = true;
  box.innerHTML = '<p class="wr-wait"><span class="spinner" aria-hidden="true"></span> Miftah cherche le bon français…</p>';
  const r = await askAI({ task: 'darija', answer: text, arabic: true });
  btn.disabled = false;
  refreshQuota();
  if (!r.ok || !r.result.francais) {
    box.innerHTML = '<p class="small muted">' + icon('offline') + ' Indisponible : ' + esc(reasonText(r.reason)) + '. En attendant, joue au jeu des pièges plus bas.</p>';
    return;
  }
  if ((r.result.erreurs || []).length) store.addMistakes(r.result.erreurs);
  box.innerHTML = resultHtml(r.result);
}

// ---------------------------------------------------------------- the traps game
function start() {
  G = { list: shuffle(CALQUES.slice()).slice(0, ROUND), i: 0, ok: 0 };
  paint();
}
function paint() {
  const box = document.getElementById('dj-game');
  if (!box || !G) return;
  if (G.i >= G.list.length) {
    box.innerHTML = '<div class="dj-end"><b class="dj-score">' + G.ok + ' / ' + G.list.length + '</b><p>' +
      (G.ok === G.list.length ? 'Parfait : aucun piège ne t’a eu.' : G.ok >= G.list.length * 0.7 ? 'Bien joué. Les pièges ratés sont dans « Mes fautes ».' : 'Les pièges ratés sont dans « Mes fautes » : refais-les demain.') + '</p>' +
      '<button type="button" class="btn btn-gold" data-dj="start">' + icon('refresh') + ' Encore ' + ROUND + '</button> <a class="btn btn-ghost" href="#/fautes">Mes fautes</a></div>';
    return;
  }
  const c = G.list[G.i], opts = shuffle([c.f, c.c]);
  box.innerHTML = '<div class="dj-q"><span class="dj-n">' + (G.i + 1) + ' / ' + G.list.length + ' · ' + esc(KINDS[c.k][0]) + '</span>' +
    '<b>Quelle phrase est correcte ?</b><div class="dj-opts">' + opts.map(function (o, k) {
      return '<button type="button" class="opt" style="--k:' + k + '" data-dj="pick" data-ok="' + (o === c.c ? 1 : 0) + '"><span class="opt-k">' + 'AB'.charAt(k) + '</span><span class="opt-t">' + esc(o) + '</span></button>';
    }).join('') + '</div><div id="dj-why"></div></div>';
}
function pick(btn) {
  const c = G.list[G.i], all = btn.parentNode.querySelectorAll('.opt'), ok = btn.getAttribute('data-ok') === '1';
  for (let i = 0; i < all.length; i++) {
    all[i].disabled = true;
    if (all[i].getAttribute('data-ok') === '1') all[i].classList.add('correct', ok ? 'x' : 'show-right');
  }
  if (!ok) { btn.classList.add('wrong'); store.addMistakes([{ faux: c.f, correct: c.c, regle: c.r, regleAr: c.ar }]); }
  else G.ok++;
  document.getElementById('dj-why').innerHTML = '<div class="why ' + (ok ? 'ok' : 'ko') + '"><p><b>' + (ok ? 'Bravo.' : 'Piège !') + '</b> ' + esc(c.r) + '</p>' +
    '<p class="ar" dir="rtl" lang="ar">' + esc(c.ar) + '</p>' +
    '<button type="button" class="btn btn-sm" data-dj="next">' + (G.i + 1 < G.list.length ? 'Suivante' : 'Voir mon score') + ' ' + icon('arrow') + '</button></div>';
}

function bind() {
  const root = document.getElementById('dj-root');
  if (!root) return;
  root.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-dj]');
    if (!el) return;
    const a = el.getAttribute('data-dj');
    if (a === 'go') translate(el);
    else if (a === 'start') start();
    else if (a === 'pick') pick(el);
    else if (a === 'next') { G.i++; paint(); }
  });
}
