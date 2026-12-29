// The floating "Prof IA" button, on every page.
// A visitor without an account sees it too, but it answers only once the student has an account (the server refuses too).
// A signed-in student asks anything about the three works, the lessons and the exam method.
import * as store from './store.js';
import { BOOKS } from './data/books.js';
import { esc, toast, dialogOpen, dialogDone, dialogGo, dialogForget, aiLang, aiLangPick } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText } from './ai.js';

const KEY = 'assistant';
const STARTERS = [
  'Comment réussir la question sur les figures de style ?',
  'Résume-moi Antigone en 5 phrases',
  'Quels sont les thèmes du Dernier Jour d’un condamné ?',
  'Comment organiser ma production écrite ?'
];

function plain(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function br(s) { return esc(s).replace(/\n/g, '<br>'); }
function showAr() { return !!store.settings().translation; }

// what the AI knows about the programme: each work, its characters and themes (our own words, never the text)
function context() {
  return BOOKS.filter(function (b) { return b.available; }).map(function (b) {
    const who = (b.personnages || []).slice(0, 10).map(function (p) { return p.nom + ' (' + plain(p.role) + ')'; }).join('; ');
    const themes = (b.themes || []).slice(0, 8).map(function (t) { return plain(t.titre || t.title || ''); }).filter(Boolean).join(', ');
    return b.title + ' — ' + b.author + ', ' + b.year + ', ' + plain(b.genre) + '. ' + plain(b.short) +
      (who ? ' Personnages : ' + who + '.' : '') + (themes ? ' Thèmes : ' + themes + '.' : '');
  }).join('\n').slice(0, 8800);
}

function bubbles(list) {
  return list.map(function (m) {
    return '<div class="ct-msg me"><p>' + br(m.q) + '</p></div>' +
      '<div class="ct-msg ai"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p dir="auto">' + br(m.a) + '</p></div></div>';
  }).join('');
}
function chips(list) {
  return list.map(function (s) { return '<button type="button" class="ct-chip" data-as="suggest">' + esc(s) + '</button>'; }).join('');
}

function panelHtml() {
  const acc = store.account();
  const head = '<div class="as-head"><span class="as-ava">' + icon('cap') + '</span><span class="as-t"><b>Ton prof IA</b>' +
    '<small>' + (acc ? 'Les 3 œuvres, les cours, la méthode de l’examen' : 'Réservé aux élèves inscrits') + '</small></span>' +
    (acc && store.chat(KEY).length ? '<button type="button" class="icon-btn" data-as="clear" aria-label="Effacer la conversation" title="Effacer">' + icon('refresh') + '</button>' : '') +
    '<button type="button" class="icon-btn" data-as="close" aria-label="Fermer">' + icon('close') + '</button></div>';
  if (!acc) {
    return head + '<div class="as-lock"><span class="as-lockico">' + icon('lock') + '</span>' +
      '<h2>Ton prof IA t’attend</h2><p>Il répond à toutes tes questions sur les 3 œuvres, les cours et l’examen, en français ou en arabe, à toute heure.</p>' +
      '<div class="ct-msg me as-demo"><p>Quelle est la différence entre une métaphore et une comparaison ?</p></div>' +
      '<div class="ct-msg ai as-demo"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p class="as-blur">La comparaison utilise un outil (comme, tel…) alors que la métaphore rapproche deux éléments sans outil…</p></div></div>' +
      '<p class="as-note">' + icon('lock') + ' Il répond dès que tu as créé ton compte gratuit.</p>' +
      '<a class="btn btn-gold btn-lg" href="#/compte/creer" data-as="go">' + icon('user') + ' Créer mon compte</a>' +
      '<a class="btn btn-ghost" href="#/connexion" data-as="go">J’ai déjà un compte</a></div>';
  }
  const list = store.chat(KEY);
  return head +
    '<div class="as-body" id="as-body"><div class="ct-log as-log" id="as-log" aria-live="polite">' + (list.length ? bubbles(list) :
      '<div class="ct-msg ai"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p>Salut ' + esc(firstName()) + ' ! Pose-moi une question sur La Boîte à merveilles, Le Dernier Jour d’un condamné, Antigone, un cours ou l’examen.</p></div></div>') + '</div>' +
    '<div class="ct-chips" id="as-chips">' + chips(list.length ? [] : STARTERS) + '</div></div>' + aiLangPick() +
    '<div class="ct-input"><textarea id="as-text" rows="1" maxlength="1500" placeholder="Écris ta question…" aria-label="Ta question"></textarea>' +
      '<button type="button" class="ct-send" data-as="send" aria-label="Envoyer">' + icon('send') + '</button></div>' +
    '<p class="small muted as-foot">Vérifie toujours avec ton livre et ton professeur.</p>';
}
// the messages and the suggestions scroll together inside the panel; the text box stays at the bottom
function toEnd() {
  const b = panel && panel.querySelector('#as-body');
  if (b) b.scrollTop = b.scrollHeight;
}
function firstName() {
  const p = store.profile(), a = store.account();
  return (p && p.prenom) || (a && a.name ? String(a.name).split(' ')[0] : '');
}

let panel = null, busy = false, lastPath = null;
function close(fromBack) {
  if (!panel) return;
  const p = panel; panel = null;
  p.classList.remove('on');
  setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 220);
  document.getElementById('ai-fab').setAttribute('aria-expanded', 'false');
  if (!fromBack) dialogDone();
}
function open() {
  if (panel) { close(); return; }
  panel = document.createElement('div');
  panel.className = 'as-wrap';
  panel.innerHTML = '<div class="as-panel" role="dialog" aria-modal="true" aria-label="Ton prof IA">' + panelHtml() + '</div>';
  document.body.appendChild(panel);
  document.getElementById('ai-fab').setAttribute('aria-expanded', 'true');
  dialogOpen(function () { close(true); });
  requestAnimationFrame(function () { if (panel) panel.classList.add('on'); });
  const ta = panel.querySelector('#as-text');
  if (ta && window.innerWidth >= 768) ta.focus();
  toEnd();
  panel.addEventListener('click', onClick);
  panel.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') close();
    if (ev.key === 'Enter' && !ev.shiftKey && ev.target.id === 'as-text') { ev.preventDefault(); send(ev.target.value); }
  });
}
function repaint() { if (panel) panel.querySelector('.as-panel').innerHTML = panelHtml(); }
function onClick(ev) {
  if (ev.target === panel) { close(); return; }
  const el = ev.target.closest('[data-as]');
  if (!el) return;
  const a = el.getAttribute('data-as');
  if (a === 'close') close();
  else if (a === 'go') { ev.preventDefault(); close(true); dialogGo(el.getAttribute('href')); }
  else if (a === 'clear') { store.clearChat(KEY); repaint(); }
  else if (a === 'suggest') send(el.textContent);
  else if (a === 'send') send(panel.querySelector('#as-text').value);
}

async function send(question) {
  if (!panel || busy) return;
  question = String(question || '').trim();
  if (!question) { toast('Écris ta question d’abord.'); return; }
  const log = panel.querySelector('#as-log'), ta = panel.querySelector('#as-text'), chipBox = panel.querySelector('#as-chips');
  if (!store.chat(KEY).length) log.innerHTML = '';
  log.insertAdjacentHTML('beforeend', '<div class="ct-msg me"><p>' + br(question) + '</p></div>' +
    '<div class="ct-msg ai ct-wait"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><span class="ct-dots"><i></i><i></i><i></i></span></div></div>');
  ta.value = ''; chipBox.innerHTML = '';
  toEnd();
  busy = true;
  const arabic = showAr() || /arabe|[\u0600-\u06FF]/i.test(question);
  const r = await askAI({ task: 'ask', book: 'Programme de français de 1re année Bac (les trois œuvres)', context: context(),
    question: question, history: store.chat(KEY).slice(-4), arabic: arabic, lang: aiLang() });
  busy = false;
  if (!panel) return;
  const wait = log.querySelector('.ct-wait');
  if (r.ok && r.result && r.result.answer) {
    store.addChat(KEY, question, r.result.answer);
    wait.outerHTML = '<div class="ct-msg ai"><span class="ct-ava">' + icon('cap') + '</span><div class="ct-body"><p dir="auto">' + br(r.result.answer) + '</p>' +
      (r.result.explicationAr && arabic ? '<p class="ar" dir="rtl" lang="ar">' + br(r.result.explicationAr) + '</p>' : '') + '</div></div>';
    chipBox.innerHTML = chips(r.result.suivantes || []);
  } else {
    wait.outerHTML = '<div class="ct-msg ai off"><span class="ct-ava">' + icon('offline') + '</span><div class="ct-body"><p>Je ne peux pas répondre maintenant : ' +
      esc(reasonText(r.reason)) + '. Réessaie dans un moment.</p></div></div>';
    ta.value = question;
  }
  toEnd();
}

export function initAssistant() {
  if (document.getElementById('ai-fab')) return;
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'ai-fab'; b.className = 'ai-fab';
  b.setAttribute('aria-label', 'Ton prof IA'); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
  b.innerHTML = '<span class="ai-fab-ico">' + icon('cap') + '</span><span class="ai-fab-t">Prof IA</span>';
  b.addEventListener('click', open);
  document.body.appendChild(b);
}
// after each page: the button hides on the sign-in pages and during a timed exam
export function refreshAssistant(path) {
  const b = document.getElementById('ai-fab');
  if (!b) return;
  b.hidden = /^\/(connexion|compte\/creer|mot-de-passe-oublie|verifier|reinitialiser|inscription)/.test(path || '');
  b.classList.toggle('locked', !store.account());
  if (panel && path !== lastPath) { close(true); dialogForget(); }
  lastPath = path;
}
