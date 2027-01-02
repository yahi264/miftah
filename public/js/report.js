// « Signaler / Suggérer » (report.js): a problem, an idea or a mistake in the content, sent to the admin (table feedback, #/admin/avis)
// and by e-mail to FEEDBACK_EMAIL when the mail service is on. Opened by any [data-fb] (footer of every page, account menu,
// sidebar, Réglages); the page address is added on its own. No personal details are asked: many students are minors.
// The student's own reports and the admin's answers are listed on #/compte (myFeedbackHtml).

import * as store from './store.js';
import { api, errorText, netError } from './api.js';
import { esc, toast, dialogOpen, dialogDone, showAr } from './ui.js';
import { icon } from './icons.js';

export const FB_KINDS = [
  { id: 'bug', ico: 'alert', fr: 'Un problème', ar: 'مشكل', sub: 'Un bouton qui ne marche pas, une page qui bloque…' },
  { id: 'idee', ico: 'bulb', fr: 'Une idée', ar: 'فكرة', sub: 'Ce qui t’aiderait à mieux réviser.' },
  { id: 'contenu', ico: 'book-open', fr: 'Une erreur dans un cours', ar: 'خطأ في المحتوى', sub: 'Un résumé, une réponse ou une traduction à corriger.' },
  { id: 'autre', ico: 'message', fr: 'Autre chose', ar: 'شيء آخر', sub: 'Tout le reste.' }
];
export const FB_STATUS = { new: 'Envoyé', seen: 'Lu par l’équipe', done: 'Réglé' };
const PH = { bug: 'Ce que tu as fait, puis ce qui s’est passé…', idee: 'Ce serait bien si Miftah…', contenu: 'Quelle erreur, et la bonne version si tu la connais…', autre: 'Ton message…' };
const FB = { kind: 'bug' };

function device() {
  const w = window.innerWidth || 0, ua = navigator.userAgent || '';
  const os = /android/i.test(ua) ? 'Android' : /iphone|ipad/i.test(ua) ? 'iPhone' : /windows/i.test(ua) ? 'Windows' : /mac/i.test(ua) ? 'Mac' : /linux/i.test(ua) ? 'Linux' : '';
  return (os ? os + ' · ' : '') + w + ' px' + (store.settings().translation ? ' · arabe' : '');
}
function kindsHtml() {
  return '<div class="fb-kinds" role="radiogroup" aria-label="Ce que tu veux nous dire">' + FB_KINDS.map(function (k, i) {
    const on = k.id === FB.kind;
    return '<button type="button" class="fb-k' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-fbk="' + k.id + '" style="--i:' + i + '">' +
      '<span class="fb-k-ico">' + icon(k.ico) + '</span><span class="fb-k-x"><b>' + k.fr + '</b>' + (showAr() ? '<span class="fb-k-ar" lang="ar">' + k.ar + '</span>' : '') + '<small>' + k.sub + '</small></span></button>';
  }).join('') + '</div>';
}
function bodyHtml(kind) {
  if (kind) FB.kind = kind;
  return '<div class="cm-h"><b>' + icon('megaphone') + ' Aide-nous à améliorer Miftah</b><button type="button" class="icon-btn" data-fbx="close" aria-label="Fermer">' + icon('close') + '</button></div>' +
    (showAr() ? '<p class="fb-ar" lang="ar" dir="rtl">ساعدنا على تحسين مفتاح: أخبرنا بمشكل أو فكرة.</p>' : '') +
    '<p class="small muted fb-lead">Chaque message est lu par l’équipe de Miftah. Merci, c’est comme ça que l’application progresse.</p>' +
    kindsHtml() +
    '<form class="fb-form" novalidate><label class="fb-lab" for="fb-text">Ton message</label>' +
      '<textarea id="fb-text" class="input" rows="4" maxlength="2000" placeholder="' + esc(PH[FB.kind]) + '"></textarea>' +
      '<p class="small muted fb-page">' + icon('link') + ' Page jointe : <b>' + esc(location.hash || '#/') + '</b>. N’écris ni ton numéro de téléphone ni ton adresse.</p>' +
      '<p class="ac-msg" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn-accent btn-lg fb-send">' + icon('send') + ' Envoyer</button></form>';
}
function doneHtml() {
  return '<div class="fb-done"><span class="fb-done-ico">' + icon('check') + '</span><h2>Merci, c’est envoyé !</h2>' +
    '<p class="muted">L’équipe va le lire. ' + (store.account() ? 'Tu verras la réponse dans « Mon compte », rubrique « Mes messages à l’équipe ».' : '') + '</p>' +
    (showAr() ? '<p class="fb-ar" lang="ar" dir="rtl">شكرا! وصلت رسالتك إلى فريق مفتاح.</p>' : '') +
    '<button type="button" class="btn btn-gold" data-fbx="close">' + icon('check') + ' Fermer</button></div>';
}
function removeBox() {
  const m = document.getElementById('fb-modal');
  if (m) m.parentNode.removeChild(m);
}
export function openFeedback(kind) {
  removeBox();
  const m = document.createElement('div');
  m.className = 'cm-modal fb-modal';
  m.id = 'fb-modal';
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-modal', 'true');
  m.setAttribute('aria-label', 'Signaler un problème ou proposer une idée');
  m.innerHTML = '<div class="cm-box fb-box">' + bodyHtml(kind) + '</div>';
  document.body.appendChild(m);
  dialogOpen(removeBox);
  const t = m.querySelector('#fb-text');
  if (t && window.innerWidth > 700) t.focus();
}
function closeBox() { removeBox(); dialogDone(); }

function send(form) {
  const text = form.querySelector('#fb-text').value.trim(), msg = form.querySelector('.ac-msg'), btn = form.querySelector('.fb-send');
  const say = function (t) { msg.textContent = t; msg.hidden = !t; };
  if (text.length < 5) { say('Écris un peu plus pour qu’on comprenne (au moins une phrase).'); return; }
  say('');
  btn.disabled = true;
  btn.classList.add('busy');
  api('POST', '/api/feedback', { kind: FB.kind, text: text, page: (location.hash || '#/').slice(0, 200), device: device() }).then(function (r) {
    btn.disabled = false; btn.classList.remove('busy');
    if (!r.ok) { say(r.error === 'no_server' || r.error === 'accounts_off' ? 'L’envoi n’est pas possible sur cette version du site.' : errorText(r)); return; }
    const box = document.querySelector('#fb-modal .fb-box');
    if (box) box.innerHTML = doneHtml();
  }, function () { btn.disabled = false; btn.classList.remove('busy'); say(errorText(netError())); });
}

document.addEventListener('click', function (ev) {
  if (!ev.target.closest) return;
  const open = ev.target.closest('[data-fb]');
  if (open) { ev.preventDefault(); openFeedback(open.getAttribute('data-fb') || null); return; }
  const k = ev.target.closest('[data-fbk]');
  if (k && document.getElementById('fb-modal')) {
    FB.kind = k.getAttribute('data-fbk');
    const all = document.querySelectorAll('#fb-modal .fb-k');
    for (let i = 0; i < all.length; i++) { const on = all[i] === k; all[i].classList.toggle('on', on); all[i].setAttribute('aria-checked', on); }
    const t = document.getElementById('fb-text');
    if (t) t.setAttribute('placeholder', PH[FB.kind]);
    return;
  }
  const x = ev.target.closest('[data-fbx]');
  if (x && x.getAttribute('data-fbx') === 'close') { closeBox(); return; }
  if (ev.target.id === 'fb-modal') closeBox();
});
document.addEventListener('submit', function (ev) {
  const f = ev.target.closest ? ev.target.closest('#fb-modal .fb-form') : null;
  if (!f) return;
  ev.preventDefault();
  send(f);
});
document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && document.getElementById('fb-modal')) closeBox(); });

// #/compte: the reports this student sent and the team's answers
export function myFeedbackHtml(list) {
  if (!list || !list.length) return '<p class="small muted">Aucun message pour l’instant. <button type="button" class="link-btn" data-fb>Écrire à l’équipe ›</button></p>';
  return '<div class="ac-list">' + list.map(function (f) {
    const k = FB_KINDS.filter(function (x) { return x.id === f.kind; })[0] || FB_KINDS[3];
    return '<div class="ac-item fb-mine"><span class="ac-ico">' + icon(k.ico) + '</span><span class="ac-itxt"><b>' + esc(k.fr) + '</b> <span class="ad-tag' + (f.status === 'done' ? ' ok' : '') + '">' + (FB_STATUS[f.status] || f.status) + '</span>' +
      '<small>' + esc(f.text.length > 140 ? f.text.slice(0, 140) + '…' : f.text) + '</small>' +
      (f.reply ? '<span class="fb-reply">' + icon('message') + ' <b>Réponse de l’équipe :</b> ' + esc(f.reply) + '</span>' : '') + '</span></div>';
  }).join('') + '</div>';
}
