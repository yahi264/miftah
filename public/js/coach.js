// AI coach features: daily AI budget pill, AI teacher chat per chapter, photo of a handwritten copy,
// exercises on the student's own mistakes, shareable result card, install button and exam countdown.
import * as store from './store.js';
import { esc, toast, view, section, showAr, dialogOpen, dialogDone, loadImage, aiLang, aiLangPick } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText, quotaInfo, fetchQuota } from './ai.js';

// ---------------------------------------------------------------- daily AI budget
function quotaText(q) {
  if (!q) return 'Assistant IA';
  if (!q.left) return 'Plus de corrections IA aujourd’hui';
  return q.left + ' / ' + q.limit + ' crédits IA aujourd’hui';
}
export function quotaHtml() {
  const q = quotaInfo();
  return '<span class="ai-quota' + (q && !q.left ? ' empty' : '') + '" data-quota title="Chaque jour, tu as ' + (q ? q.limit : 30) +
    ' crédits IA : 1 par correction ou question, 2 par photo de copie, 3 par examen complet.">' + icon('sparkles') + '<span>' + quotaText(q) + '</span></span>';
}
function paintQuota(q) {
  const els = document.querySelectorAll('[data-quota]');
  for (let i = 0; i < els.length; i++) {
    els[i].classList.toggle('empty', !!q && !q.left);
    els[i].querySelector('span').textContent = quotaText(q);
  }
}
window.addEventListener('miftah-quota', function (ev) { paintQuota(ev.detail); });
// ask the server once a page shows the pill
export function refreshQuota() { if (document.querySelector('[data-quota]')) fetchQuota(); }

function br(s) { return esc(s).replace(/\n/g, '<br>'); }

// ---------------------------------------------------------------- AI teacher (chapter page)
const STARTERS = [
  'Explique-moi ce chapitre simplement',
  'Quels thèmes sont importants ici ?',
  'Quelle question peut tomber à l’examen sur ce chapitre ?',
  'Quel est le rôle de chaque personnage dans ce chapitre ?'
];

function bubbles(list) {
  return list.map(function (m) {
    return '<div class="ct-msg me"><p>' + br(m.q) + '</p></div>' +
      '<div class="ct-msg ai"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p dir="auto">' + br(m.a) + '</p>' +
      (m.ar && showAr() ? '<p class="ar" dir="rtl" lang="ar">' + br(m.ar) + '</p>' : '') + '</div></div>';
  }).join('');
}
function chips(list) {
  return list.map(function (s) { return '<button type="button" class="ct-chip" data-action="chat-suggest">' + esc(s) + '</button>'; }).join('');
}

export function chatHtml(key, book, n) {
  const list = store.chat(key);
  return '<div class="card ct-card" id="ct" data-key="' + esc(key) + '" data-book="' + esc(book) + '" data-ch="' + n + '">' +
    '<div class="ct-head"><span class="ct-ava big">' + icon('cap') + '</span><span class="ct-title"><b>Ton prof IA</b>' +
      '<small>Pose n’importe quelle question sur ce chapitre, en français ou en arabe.</small></span>' +
      (list.length ? '<button type="button" class="icon-btn ct-clear" data-action="chat-clear" aria-label="Effacer la conversation" title="Effacer la conversation">' + icon('refresh') + '</button>' : '') + '</div>' +
    '<div class="ct-log" id="ct-log" aria-live="polite">' + (list.length ? bubbles(list) :
      '<div class="ct-msg ai"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p>Salut ! Je connais bien ce chapitre. Qu’est-ce que tu n’as pas compris ? Tu peux commencer par une de ces questions :</p></div></div>') + '</div>' +
    '<div class="ct-chips" id="ct-chips">' + chips(list.length ? [] : STARTERS) + '</div>' + aiLangPick() +
    '<div class="ct-input"><textarea id="ct-text" rows="1" placeholder="Écris ta question…" aria-label="Ta question"></textarea>' +
      '<button type="button" class="ct-send" data-action="chat-send" aria-label="Envoyer">' + icon('send') + '</button></div>' +
    '<div class="ct-foot">' + quotaHtml() + '<span class="small muted">Vérifie toujours avec ton livre et ton professeur.</span></div></div>';
}

let chatBusy = false;
// ctx: { book: title, chapter, chapterTitle, context }
export async function sendChat(question, ctx) {
  const box = document.getElementById('ct');
  if (!box || chatBusy) return;
  question = String(question || '').trim();
  if (!question) { toast('Écris ta question d’abord.'); return; }
  const key = box.getAttribute('data-key');
  const log = document.getElementById('ct-log'), ta = document.getElementById('ct-text'), chipBox = document.getElementById('ct-chips');
  if (!store.chat(key).length) log.innerHTML = '';
  log.insertAdjacentHTML('beforeend', '<div class="ct-msg me"><p>' + br(question) + '</p></div>' +
    '<div class="ct-msg ai ct-wait"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><span class="ct-dots"><i></i><i></i><i></i></span></div></div>');
  ta.value = '';
  chipBox.innerHTML = '';
  log.scrollTop = log.scrollHeight;
  chatBusy = true;
  const arabic = showAr() || /arabe|[\u0600-\u06FF]/i.test(question);
  const r = await askAI({ task: 'ask', book: ctx.book, chapter: ctx.chapter, chapterTitle: ctx.chapterTitle, context: ctx.context,
    question: question, history: store.chat(key).slice(-4), arabic: arabic, lang: aiLang() });
  chatBusy = false;
  const wait = log.querySelector('.ct-wait');
  if (r.ok && (r.result.answer || r.result.resume)) {
    const a = r.result.answer || r.result.resume;
    store.addChat(key, question, a);
    wait.outerHTML = '<div class="ct-msg ai"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p dir="auto">' + br(a) + '</p>' +
      (r.result.explicationAr && arabic ? '<p class="ar" dir="rtl" lang="ar">' + br(r.result.explicationAr) + '</p>' : '') + '</div></div>';
    chipBox.innerHTML = chips(r.result.suivantes || []);
    if (!box.querySelector('.ct-clear')) box.querySelector('.ct-head').insertAdjacentHTML('beforeend',
      '<button type="button" class="icon-btn ct-clear" data-action="chat-clear" aria-label="Effacer la conversation" title="Effacer la conversation">' + icon('refresh') + '</button>');
  } else {
    wait.outerHTML = '<div class="ct-msg ai off"><span class="ct-ava">' + icon('offline') + '</span><div class="ct-body"><p>Je ne peux pas répondre maintenant : ' +
      esc(reasonText(r.reason)) + '. En attendant, relis <a href="#detail" data-action="jump">le récit détaillé</a> et <a href="#essentiel" data-action="jump">l’essentiel</a>, ' +
      'ou note ta question dans « Mes notes » pour ton professeur.</p></div></div>';
    ta.value = question;
  }
  log.scrollTop = log.scrollHeight;
}

export function clearChat() {
  const box = document.getElementById('ct');
  if (!box) return;
  store.clearChat(box.getAttribute('data-key'));
  const k = box.getAttribute('data-key'), b = box.getAttribute('data-book'), n = box.getAttribute('data-ch');
  box.outerHTML = chatHtml(k, b, n);
}

// ---------------------------------------------------------------- photo of a handwritten copy
// big card shown BEFORE the text box: the student who wrote on paper sees it first
export function photoBanner(targetId) {
  return '<div class="ph-banner"><span class="ph-b-art" aria-hidden="true"><span class="ph-b-sheet"><i></i><i></i><i></i><i></i></span><span class="ph-b-cam">' + icon('camera') + '</span></span>' +
    '<span class="ph-b-txt"><b>Tu as écrit sur papier ?</b><small>Prends ta copie en photo : l’IA la recopie ici sans corriger tes fautes, puis tu la fais noter.</small>' +
      (showAr() ? '<small class="ar-inline" lang="ar" dir="rtl">كتبت على الورق؟ صوّر ورقتك وسينقلها الذكاء الاصطناعي هنا.</small>' : '') + '</span>' +
    '<button type="button" class="btn btn-gold ph-b-btn" data-action="photo" data-target="' + targetId + '">' + icon('camera') + ' Photographier ma copie</button></div>';
}
// small button after the text box: add another page
export function photoMoreButton(targetId) {
  return '<button type="button" class="btn btn-ghost btn-sm ph-more" data-action="photo" data-target="' + targetId + '">' + icon('camera') + ' Ajouter une page en photo</button>';
}
export function photoButton(targetId) {
  return '<button type="button" class="btn btn-soft ph-btn" data-action="photo" data-target="' + targetId + '">' + icon('camera') + ' Photographier ma copie</button>';
}

function readImage(file) { return loadImage(file); }
// a sharp enough JPEG for handwriting, small enough for the server (≈ 1 MB max)
export function shrink(img) {
  const tries = [[1700, 0.82], [1400, 0.75], [1100, 0.7]];
  let url = '';
  for (let i = 0; i < tries.length; i++) {
    const side = tries[i][0], k = Math.min(1, side / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
    const c = document.createElement('canvas');
    c.width = Math.round((img.naturalWidth || img.width) * k);
    c.height = Math.round((img.naturalHeight || img.height) * k);
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    url = c.toDataURL('image/jpeg', tries[i][1]);
    if (url.length < 1300000) return url;
  }
  return url;
}

function removeModal() { const m = document.getElementById('cm-modal'); if (m) m.parentNode.removeChild(m); }
function modal(html) {
  removeModal();
  const m = document.createElement('div');
  m.className = 'cm-modal';
  m.id = 'cm-modal';
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<div class="cm-box">' + html + '</div>';
  document.body.appendChild(m);
  dialogOpen(removeModal); // the phone's back button closes it
  return m;
}
export function closeModal() { removeModal(); dialogDone(); }

export function pickPhoto(btn) {
  const target = btn.getAttribute('data-target');
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.setAttribute('capture', 'environment');
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', function () {
    const f = input.files && input.files[0];
    input.parentNode.removeChild(input);
    if (f) readPhoto(f, target);
  });
  input.click();
}

let photoText = '';
async function readPhoto(file, target) {
  let url;
  try { url = shrink(await readImage(file)); } catch (e) { toast('Impossible d’ouvrir cette image.'); return; }
  modal('<div class="cm-h"><b>' + icon('camera') + ' Lecture de ta copie</b></div>' +
    '<div class="ph-scan"><img src="' + url + '" alt="Ta copie"><span class="ph-line"></span></div>' +
    '<p class="center"><span class="spinner dark" aria-hidden="true"></span> L’IA lit ton écriture…</p>');
  const r = await askAI({ task: 'ocr', image: url }, 70000);
  if (!document.getElementById('cm-modal')) return; // closed meanwhile
  if (!r.ok) {
    modal('<div class="cm-h"><b>' + icon('camera') + ' Lecture impossible</b><button type="button" class="icon-btn" data-action="modal-close" aria-label="Fermer">' + icon('close') + '</button></div>' +
      '<p>' + esc(reasonText(r.reason)) + '.</p><p class="small muted">Tu peux aussi taper ton texte directement.</p>' +
      '<div class="row"><button type="button" class="btn" data-action="modal-close">D’accord</button></div>');
    return;
  }
  photoText = (r.result.text || '').trim();
  if (!photoText) {
    modal('<div class="cm-h"><b>' + icon('camera') + ' Aucun texte trouvé</b><button type="button" class="icon-btn" data-action="modal-close" aria-label="Fermer">' + icon('close') + '</button></div>' +
      '<p>Je n’ai pas trouvé de texte écrit à la main sur cette photo.</p>' + (r.result.remarque ? '<p class="small muted">' + esc(r.result.remarque) + '</p>' : '') +
      '<p class="small">Conseil : photographie la feuille bien à plat, à la lumière du jour, sans ombre, en entier.</p>' +
      '<div class="row"><button type="button" class="btn" data-action="photo" data-target="' + target + '">' + icon('camera') + ' Reprendre la photo</button></div>');
    return;
  }
  const ta = document.getElementById(target);
  const has = ta && ta.value.trim();
  modal('<div class="cm-h"><b>' + icon('check') + ' Voici ce que j’ai lu</b><button type="button" class="icon-btn" data-action="modal-close" aria-label="Fermer">' + icon('close') + '</button></div>' +
    '<p class="small">Vérifie et corrige seulement les mots <b>mal lus</b> (marqués [?]). Tes vraies fautes sont gardées exprès : elles seront notées.</p>' +
    (r.result.remarque ? '<p class="small muted">' + icon('alert') + ' ' + esc(r.result.remarque) + '</p>' : '') +
    '<textarea id="ph-text" class="ph-text">' + esc(photoText) + '</textarea>' +
    '<div class="row cm-actions">' +
      '<button type="button" class="btn" data-action="photo-use" data-target="' + target + '" data-mode="replace">' + icon('check') + (has ? ' Remplacer mon texte' : ' Utiliser ce texte') + '</button>' +
      (has ? '<button type="button" class="btn btn-soft" data-action="photo-use" data-target="' + target + '" data-mode="add">Ajouter à la suite</button>' : '') +
      '<button type="button" class="btn btn-ghost" data-action="modal-close">Annuler</button></div>' +
    '<p class="small muted" style="margin:8px 0 0">La photo est envoyée à l’IA pour être lue ; Miftah ne la garde pas.</p>');
}

export function usePhoto(btn) {
  const ta = document.getElementById(btn.getAttribute('data-target'));
  const box = document.getElementById('ph-text');
  const text = (box ? box.value : photoText).trim();
  closeModal();
  if (!ta || !text) return;
  ta.value = btn.getAttribute('data-mode') === 'add' && ta.value.trim() ? ta.value.replace(/\s+$/, '') + '\n\n' + text : text;
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  ta.focus();
  toast('Texte ajouté. Tu peux maintenant le faire corriger.');
}

// ---------------------------------------------------------------- my mistakes and exercises
function mastered(m) { return (m.ok || 0) >= 2; }
export function mistakeCount() { return store.mistakes().filter(function (m) { return !mastered(m); }).length; }

let drill = null; // { items: [{ phrase, options, bonne, regle }], done: {}, src, keys }

export function mistakesView() {
  const all = store.mistakes().sort(function (a, b) { return (mastered(a) - mastered(b)) || (b.n - a.n) || ((b.d || '') < (a.d || '') ? -1 : 1); });
  const todo = all.filter(function (m) { return !mastered(m); });
  const list = all.map(function (m) {
    return '<li class="mf-item' + (mastered(m) ? ' ok' : '') + '"><span class="mf-pair"><s>' + esc(m.faux) + '</s>' + icon('arrow') + '<b>' + esc(m.correct) + '</b></span>' +
      (m.regle ? '<small>' + esc(m.regle) + '</small>' : '') +
      (m.regleAr && showAr() ? '<small class="mf-ar" lang="ar" dir="rtl">' + esc(m.regleAr) + '</small>' : '') +
      '<span class="mf-meta">' + (mastered(m) ? icon('check') + ' Maîtrisée' : (m.n > 1 ? 'Faite ' + m.n + ' fois' : 'Faite 1 fois')) +
      '<button type="button" class="mf-x" data-action="mf-remove" data-key="' + esc(m.key) + '" aria-label="Retirer cette faute" title="Retirer">' + icon('close') + '</button></span></li>';
  }).join('');
  return {
    title: 'Mes fautes',
    html: view([
      '<div class="card chapter-head mf-head"><div class="head-flex"><div class="head-text"><span class="kicker">Langue · /5 à l’examen</span><h1>Mes fautes fréquentes</h1>' +
        '<p style="color:rgba(255,255,255,.9);margin:0">Les erreurs relevées par l’IA dans tes productions écrites. Entraîne-toi jusqu’à ne plus les faire.</p>' +
        (showAr() ? '<p class="ar-title" lang="ar">أخطائي المتكررة</p>' : '') + '</div><div class="head-art head-ico">' + icon('target') + '</div></div></div>',
      all.length ? '' : '<div class="card mf-empty">' + icon('pen') + '<p><b>Pas encore de fautes enregistrées.</b><br>Fais corriger une production écrite par l’IA : ' +
        'chaque erreur de langue trouvée arrive ici, avec sa règle.</p><a class="btn" href="#/ecrit">' + icon('pen') + ' Écrire un texte</a></div>',
      all.length ? '<div class="card mf-stats"><span><b>' + todo.length + '</b> à travailler</span><span><b>' + (all.length - todo.length) + '</b> maîtrisée' + (all.length - todo.length > 1 ? 's' : '') + '</span>' +
        (todo.length ? '<button type="button" class="btn btn-gold" data-action="mf-drill">' + icon('play') + ' M’entraîner</button>' : '') + '</div>' : '',
      showAr() ? '<a class="card mf-dj" href="#/darija">' + icon('chat') + '<span><b>Du darija au français</b><small>Écris ta phrase comme tu la penses : Miftah te donne le bon français et le piège du mot à mot.</small><small class="ar-inline" lang="ar">من الدارجة إلى الفرنسية</small></span>' + icon('arrow') + '</a>' : '',
      '<div id="mf-drill"></div>',
      all.length ? section('liste', 'list', 'La liste', 'Une faute est maîtrisée quand tu réussis deux entraînements de suite.') : '',
      all.length ? '<ul class="card mf-list">' + list + '</ul>' : ''
    ]),
    after: function () { if (drill && document.getElementById('mf-drill')) paintDrill(); }
  };
}

function shuffle(a) { for (let j = a.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); const t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

// without AI: "which form is right?" on the mistakes themselves
function offlineDrill(list) {
  return list.map(function (m) {
    const opts = shuffle([m.correct, m.faux]);
    return { phrase: 'Quelle est la bonne forme ? (___)', options: opts, bonne: opts.indexOf(m.correct), regle: m.regle, key: m.key };
  });
}

export async function startDrill(btn) {
  const todo = store.mistakes().filter(function (m) { return !mastered(m); }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
  if (!todo.length) return;
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Préparation…';
  const r = await askAI({ task: 'drill', erreurs: todo.map(function (m) { return { faux: m.faux, correct: m.correct, regle: m.regle }; }) });
  btn.disabled = false;
  btn.innerHTML = icon('play') + ' Nouvel entraînement';
  const items = r.ok && r.result.exercices && r.result.exercices.length ? r.result.exercices : offlineDrill(todo);
  drill = { items: items, done: {}, pick: {}, src: r.ok && r.result.exercices && r.result.exercices.length ? 'ai' : 'local', reason: r.reason, keys: todo.map(function (m) { return m.key; }) };
  paintDrill();
  const box = document.getElementById('mf-drill');
  if (box) box.scrollIntoView({ block: 'start' });
}

function paintDrill() {
  const box = document.getElementById('mf-drill');
  if (!box || !drill) return;
  const n = drill.items.length, answered = Object.keys(drill.done).length;
  const right = Object.keys(drill.done).filter(function (k) { return drill.done[k]; }).length;
  box.innerHTML = '<div class="card mf-drill"><div class="row"><strong class="spacer">' + icon('target') + ' Entraînement</strong><span class="fb-score">' + answered + ' / ' + n + '</span></div>' +
    drill.items.map(function (it, i) {
      const d = drill.done[i];
      const phrase = esc(it.phrase).replace(/_{2,}/, '<span class="mf-gap">' + (d !== undefined ? esc(it.options[it.bonne]) : '…') + '</span>');
      return '<div class="mf-q' + (d === true ? ' right' : d === false ? ' wrong' : '') + '"><p><b>' + (i + 1) + '.</b> ' + phrase + '</p><div class="mf-opts">' +
        it.options.map(function (o, j) {
          const cls = d !== undefined ? (j === it.bonne ? ' correct' : j === drill.pick[i] ? ' wrong' : '') : '';
          return '<button type="button" class="opt' + cls + '" data-action="mf-answer" data-i="' + i + '" data-j="' + j + '"' + (d !== undefined ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>' + (d !== undefined && it.regle ? '<p class="small mf-rule">' + icon('bulb') + ' ' + esc(it.regle) + '</p>' : '') + '</div>';
    }).join('') +
    (answered === n ? '<div class="score-box"><strong>' + right + ' / ' + n + '</strong>' + (right / n >= 0.75 ? 'Bravo, ces fautes reculent !' : 'Relis les règles et recommence demain.') + '</div>' : '') +
    '<p class="small muted" style="margin:10px 0 0">' + (drill.src === 'ai' ? icon('sparkles') + ' Exercices créés par l’IA à partir de tes fautes.' : icon('offline') + ' Exercices hors ligne (' + esc(reasonText(drill.reason)) + ').') + '</p></div>';
}

export function answerDrill(btn) {
  if (!drill) return;
  const i = parseInt(btn.getAttribute('data-i'), 10), j = parseInt(btn.getAttribute('data-j'), 10);
  if (drill.done[i] !== undefined) return;
  const it = drill.items[i];
  drill.done[i] = j === it.bonne;
  drill.pick[i] = j;
  if (it.key) store.markMistake(it.key, drill.done[i]);
  if (Object.keys(drill.done).length === drill.items.length && drill.src === 'ai') {
    const right = Object.keys(drill.done).filter(function (k) { return drill.done[k]; }).length;
    drill.keys.forEach(function (k) { store.markMistake(k, right / drill.items.length >= 0.75); });
  }
  if (!btn.closest) return;
  const y = window.pageYOffset;
  paintDrill();
  window.scrollTo(0, y);
}

// ---------------------------------------------------------------- shareable result card
export function shareButton(d) {
  return '<button type="button" class="btn btn-soft share-btn" data-action="share" data-kind="' + esc(d.kind) + '" data-title="' + esc(d.title) + '" data-score="' + d.score +
    '" data-max="' + d.max + '" data-sub="' + esc(d.sub || '') + '" data-color="' + esc(d.color || '#1d4e89') + '">' + icon('share') + ' Partager ma note</button>';
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function wrap(g, text, x, y, maxW, lh, maxLines) {
  const words = String(text).split(/\s+/); let line = '', n = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y + n * lh); n++; line = words[i]; if (n >= maxLines) return; }
    else line = test;
  }
  if (line) g.fillText(line, x, y + n * lh);
}
function cardCanvas(d) {
  const W = 1080, H = 1350, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#10284a'); bg.addColorStop(1, d.color || '#1d4e89');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.08; g.fillStyle = '#fff';
  g.beginPath(); g.arc(W - 120, 160, 260, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(80, H - 120, 220, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 1;
  // brand
  g.strokeStyle = '#e9a23b'; g.lineWidth = 12; g.lineCap = 'round';
  g.beginPath(); g.arc(130, 150, 34, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(130, 184); g.lineTo(130, 250); g.moveTo(130, 220); g.lineTo(154, 220); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 64px Georgia, serif'; g.textBaseline = 'middle';
  g.fillText('Miftah', 200, 150);
  g.fillStyle = 'rgba(255,255,255,.7)'; g.font = '600 30px sans-serif';
  g.fillText('Français · 1re année Bac', 202, 205);
  // kind
  g.fillStyle = '#e9a23b'; g.font = 'bold 34px sans-serif';
  g.fillText(String(d.kind).toUpperCase(), 90, 380);
  g.fillStyle = '#fff'; g.font = 'bold 56px Georgia, serif'; g.textBaseline = 'top';
  wrap(g, d.title, 90, 420, W - 180, 68, 3);
  // ring
  const cx = W / 2, cy = 860, R = 230, pct = Math.max(0, Math.min(1, d.score / d.max));
  g.lineWidth = 46; g.strokeStyle = 'rgba(255,255,255,.14)';
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = pct >= 0.7 ? '#5fd39a' : pct >= 0.5 ? '#e9a23b' : '#ff8a6b';
  g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 150px Georgia, serif';
  g.fillText(String(Math.round(d.score * 4) / 4).replace('.', ','), cx, cy - 20);
  g.font = '600 50px sans-serif'; g.fillStyle = 'rgba(255,255,255,.75)';
  g.fillText('/ ' + d.max, cx, cy + 90);
  if (d.sub) { g.font = '600 34px sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(d.sub, cx, cy + R + 90); }
  g.font = '600 30px sans-serif'; g.fillStyle = 'rgba(255,255,255,.6)';
  g.fillText('Prépare l’examen régional avec Miftah · مفتاح', cx, H - 70);
  g.textAlign = 'left';
  return c;
}

export function shareResult(btn) {
  const d = { kind: btn.getAttribute('data-kind'), title: btn.getAttribute('data-title'), score: parseFloat(btn.getAttribute('data-score')),
    max: parseFloat(btn.getAttribute('data-max')), sub: btn.getAttribute('data-sub'), color: btn.getAttribute('data-color') };
  const c = cardCanvas(d);
  const text = 'J’ai eu ' + String(d.score).replace('.', ',') + '/' + d.max + ' — ' + d.kind + ' sur Miftah !';
  const fallback = function () {
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = 'miftah-ma-note.png';
    document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
    toast('Image enregistrée : partage-la sur WhatsApp ou Instagram.');
  };
  if (!c.toBlob) { fallback(); return; }
  c.toBlob(function (blob) {
    let file = null;
    try { file = new File([blob], 'miftah-ma-note.png', { type: 'image/png' }); } catch (e) { file = null; }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], text: text }).catch(function () { /* closed */ });
    } else fallback();
  }, 'image/png');
}

// ---------------------------------------------------------------- install the app
let deferred = null;
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  deferred = e;
  const slot = document.getElementById('install-slot');
  if (slot) slot.innerHTML = installCard(true);
});
window.addEventListener('appinstalled', function () { store.setInstallState('done'); const s = document.getElementById('install-slot'); if (s) s.innerHTML = ''; });

function standalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
function isIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream; }

// home card; `force` shows it in Réglages even after it was closed
export function installCard(force) {
  if (standalone() || store.installState() === 'done') return '';
  if (!force && store.installState() === 'hidden') return '';
  if (!deferred && !isIos() && !force) return '';
  return '<div class="card inst-card"><span class="inst-ico">' + icon('download') + '</span><span class="inst-txt"><b>Installe Miftah sur ton téléphone</b>' +
    '<small>' + (deferred ? 'Une icône sur l’écran d’accueil, plein écran, et ça marche même sans internet.' : isIos() ? 'Sur iPhone : touche Partager puis « Sur l’écran d’accueil ».' :
      'Ouvre le menu du navigateur (les trois points) puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».') + '</small></span>' +
    (deferred ? '<button type="button" class="btn btn-gold" data-action="install">Installer</button>' : '') +
    (force ? '' : '<button type="button" class="icon-btn inst-x" data-action="install-hide" aria-label="Masquer">' + icon('close') + '</button>') + '</div>';
}
export async function install() {
  if (!deferred) return;
  deferred.prompt();
  try { const c = await deferred.userChoice; if (c && c.outcome === 'accepted') store.setInstallState('done'); } catch (e) { /* old browsers */ }
  deferred = null;
  const s = document.getElementById('install-slot'); if (s) s.innerHTML = '';
}
export function hideInstall() { store.setInstallState('hidden'); const s = document.getElementById('install-slot'); if (s) s.innerHTML = ''; }

// ---------------------------------------------------------------- exam countdown
export const DEFAULT_EXAM_DATE = '2027-05-28';
export function examDate() { return store.settings().examDate || DEFAULT_EXAM_DATE; }
export function daysLeft() {
  const p = examDate().split('-');
  const exam = new Date(+p[0], +p[1] - 1, +p[2]);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  return Math.round((exam - now) / 86400000);
}
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export function prettyDate(iso) { const p = iso.split('-'); return (+p[2]) + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0]; }

export function countdownHtml() {
  const n = daysLeft();
  if (n < 0) return '';
  const weeks = Math.floor(n / 7);
  const msg = n === 0 ? 'C’est aujourd’hui. Bonne chance, tu es prêt !' : n <= 7 ? 'Dernière ligne droite : suis ta révision de 7 jours.' :
    n <= 30 ? 'Un examen blanc par semaine et tes mots chaque jour.' : 'Avance d’un chapitre par semaine et tu seras prêt à temps.';
  return '<a class="card cd-card" href="' + (n <= 10 ? '#/revision' : '#/examen') + '"><span class="cd-num"><b data-count="' + n + '">' + n + '</b><small>jour' + (n > 1 ? 's' : '') + '</small></span>' +
    '<span class="cd-txt"><span class="small muted">Examen régional · ' + prettyDate(examDate()) + (store.settings().examDate ? '' : ' (date prévue)') + '</span>' +
    '<strong>' + (n === 0 ? 'Jour J' : 'J-' + n + (weeks >= 2 ? ' · ' + weeks + ' semaines' : '')) + '</strong><span class="small">' + msg + '</span></span>' + icon('arrow', 'cd-go') + '</a>';
}
