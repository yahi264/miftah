// « Ajouter un cours » (#/cours/ajouter): a lesson of the student's class that Miftah lacks, made from photos of the notebook.
// Each photo is read by the AI (task scan, 2 credits) and then forgotten; the student checks the text, then the AI writes a lesson
// from it (task lesson, 2 credits): summary, key points, parts, examples, a trick, a quiz and exercises, in its own words.
// The lesson stays on the phone (store.mylessons, synced) and goes to the server (POST /api/lessons): the admin sees every lesson
// added, checks it, may leave a note, and may share it with all students (#/cours/partage/:id). Without the AI, the student's
// notes are kept as they are. A deleted lesson stays as { cid, deleted, at } so the other phones forget it too.
import * as store from './store.js';
import { esc, toast, view, showAr, loadImage } from './ui.js';
import { icon } from './icons.js';
import { askAI, reasonText } from './ai.js';
import { api } from './api.js';
import { getBook } from './data/books.js';
import { shrink } from './coach.js';

const WORKS = [['boite', 'La Boîte à merveilles'], ['dernier-jour', 'Le Dernier Jour d’un condamné'], ['antigone', 'Antigone'], ['langue', 'Langue et méthode']];
const LANGUE_COLOR = '#2f7d6b';
const MAX_PHOTOS = 4, MAX_LESSONS = 20, SRC_KEEP = 6000, MIN_TEXT = 40;
const STATUS = {
  new: ['hourglass', 'En attente de vérification par Miftah'],
  ok: ['check-circle', 'Vérifié par Miftah'],
  shared: ['users', 'Vérifié et partagé avec tous les élèves'],
  hidden: ['alert', 'Non retenu par Miftah']
};

let D = null;          // the lesson being added: { book, title, photos: [{ url, st, why }], text, step, err }
let reading = false;   // one photo read at a time
let SHARED = null;     // lessons shared with everyone, from GET /api/lessons
let quizState = {};

function workName(id) { const w = WORKS.filter(function (x) { return x[0] === id; })[0]; return w ? w[1] : 'Langue et méthode'; }
function workColor(id) { const b = getBook(id); return b ? b.color : LANGUE_COLOR; }
function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
function paras(s) { return esc(s).split(/\n{2,}/).map(function (p) { return '<p>' + p.replace(/\n/g, '<br>') + '</p>'; }).join(''); }
function day(t) { try { return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }); } catch (e) { return ''; } }
function fresh() {
  const b = store.settings().book;
  return { book: WORKS.some(function (w) { return w[0] === b; }) ? b : 'boite', title: '', photos: [], text: '', step: 1, err: '' };
}
// the lessons kept on the phone, without the deleted ones and checked (they may come from a backup file)
export function myCourses() {
  return store.myLessons().filter(function (x) { return x && !x.deleted && typeof x.cid === 'string' && typeof x.title === 'string'; });
}
function findMine(cid) { return myCourses().filter(function (x) { return x.cid === cid; })[0] || null; }
function update(cid, fn, keepDay) {
  store.setMyLessons(store.myLessons().map(function (x) { return x && x.cid === cid ? fn(Object.assign({}, x)) : x; }), keepDay);
}

// ---------------------------------------------------------------- the page « Ajouter un cours »
export function addLessonView() {
  if (!D) D = fresh();
  return {
    title: 'Ajouter un cours',
    html: view([
      '<div class="card chapter-head lesson-head ml-head"><div class="head-flex"><div class="head-text"><span class="kicker">Les cours de ta classe</span><h1>Ajouter un cours</h1>' +
        '<p class="ar-title" lang="ar">أضف درسًا من قسمك</p><p style="color:rgba(255,255,255,.9);margin:8px 0 0">Ton professeur a fait un cours qui n’est pas sur Miftah ? Prends-le en photo : ' +
        'l’IA le lit, puis en fait une leçon claire avec un quiz et des exercices corrigés.</p></div><div class="head-art head-ico">' + icon('camera') + '</div></div></div>',
      '<div class="card ml-card" id="ml-root">' + draftHtml() + '</div>',
      '<div id="ml-mine">' + mineHtml() + '</div>',
      '<div id="ml-shared"></div>'
    ]),
    after: function () { resend(); loadShared(null, 'ml-shared'); }
  };
}

function stepsBar() {
  const names = ['Le cours', 'Les pages', 'La leçon'];
  return '<ol class="ml-steps">' + names.map(function (n, i) {
    const k = i + 1;
    return '<li class="' + (k < D.step ? 'done' : k === D.step ? 'on' : '') + '"><span>' + (k < D.step ? icon('check') : k) + '</span>' + n + '</li>';
  }).join('') + '</ol>';
}

function draftHtml() {
  if (D.step === 3) return stepsBar() + buildHtml();
  if (D.step === 2) return stepsBar() + pagesHtml();
  return stepsBar() +
    '<h2 class="ml-h">' + icon('book-open') + ' Quel cours veux-tu ajouter ?</h2>' +
    '<p class="small muted ml-lbl">L’œuvre ou le domaine</p>' +
    '<div class="ml-works" role="radiogroup">' + WORKS.map(function (w) {
      const on = D.book === w[0];
      return '<button type="button" class="ml-work' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-ml="book" data-b="' + w[0] + '" style="--bk:' + workColor(w[0]) + '">' +
        '<i aria-hidden="true"></i>' + esc(w[1]) + '</button>';
    }).join('') + '</div>' +
    '<label class="ml-lbl" for="ml-title">Le titre du cours</label>' +
    '<input id="ml-title" class="input" maxlength="120" autocomplete="off" placeholder="Ex. : Le discours rapporté, le schéma narratif…" value="' + esc(D.title) + '">' +
    (D.err ? '<p class="form-err">' + esc(D.err) + '</p>' : '') +
    '<div class="ml-foot"><button type="button" class="btn" data-ml="to2">Continuer ' + icon('arrow') + '</button></div>';
}

function photoTile(p, i) {
  const state = p.st === 'read' ? '<span class="ml-scan" aria-hidden="true"></span><span class="ml-ph-st">' + '<span class="spinner" aria-hidden="true"></span> Lecture…</span>' :
    p.st === 'ok' ? '<span class="ml-ph-st ok">' + icon('check') + ' Lue</span>' :
    p.st === 'fail' ? '<span class="ml-ph-st bad">' + icon('alert') + ' Pas lue</span>' :
    '<span class="ml-ph-st">' + icon('hourglass') + ' En attente</span>';
  return '<li class="ml-ph ' + p.st + '"><img src="' + p.url + '" alt="Page ' + (i + 1) + ' du cours">' + state +
    '<span class="ml-ph-n">' + (i + 1) + '</span>' +
    (p.st === 'read' ? '' : '<button type="button" class="ml-ph-x" data-ml="rm" data-i="' + i + '" aria-label="Retirer la page ' + (i + 1) + '">' + icon('close') + '</button>') +
    (p.st === 'fail' ? '<button type="button" class="ml-ph-retry" data-ml="retry" data-i="' + i + '">' + icon('refresh') + ' Relire</button>' : '') + '</li>';
}
function photosHtml() {
  return '<ul class="ml-photos">' + D.photos.map(photoTile).join('') +
    (D.photos.length < MAX_PHOTOS ? '<li><button type="button" class="ml-add" data-ml="add">' + icon('camera') + '<b>' + (D.photos.length ? 'Une autre page' : 'Photographier le cours') + '</b>' +
      '<small>' + (MAX_PHOTOS - D.photos.length) + ' page' + (MAX_PHOTOS - D.photos.length > 1 ? 's' : '') + ' au plus</small></button></li>' : '') + '</ul>' +
    D.photos.filter(function (p) { return p.why; }).map(function (p) { return '<p class="small muted ml-why">' + icon('alert') + ' Page ' + (D.photos.indexOf(p) + 1) + ' : ' + esc(p.why) + '</p>'; }).join('');
}
function pagesHtml() {
  const n = D.text.trim().length;
  return '<h2 class="ml-h">' + icon('camera') + ' ' + esc(D.title) + '</h2>' +
    '<p class="small muted">' + esc(workName(D.book)) + ' · <button type="button" class="link-btn" data-ml="to1">changer</button></p>' +
    '<p class="ml-tip">' + icon('bulb') + ' Pose la feuille bien à plat, à la lumière du jour, et prends toute la page. Ne photographie ni ton nom ni ton visage.</p>' +
    '<div id="ml-pics">' + photosHtml() + '</div>' +
    '<label class="ml-lbl" for="ml-text">Le texte du cours</label>' +
    '<p class="small muted ml-sub">Le texte lu sur tes photos arrive ici. Corrige les mots mal lus (marqués [?]). Tu peux aussi taper ou coller ton cours.</p>' +
    '<textarea id="ml-text" class="ml-text" placeholder="Le texte de ton cours…">' + esc(D.text) + '</textarea>' +
    '<p class="small muted ml-count" id="ml-count">' + n + ' caractères' + (n < MIN_TEXT ? ' · au moins ' + MIN_TEXT + ' pour faire une leçon' : '') + '</p>' +
    (D.err ? '<p class="form-err">' + esc(D.err) + '</p>' : '') +
    '<div class="ml-foot"><button type="button" class="btn btn-accent" data-ml="make"' + (n < MIN_TEXT ? ' disabled' : '') + '>' + icon('sparkles') + ' Créer ma leçon</button>' +
      '<button type="button" class="link-btn" data-ml="plain"' + (n < MIN_TEXT ? ' disabled' : '') + '>Garder mes notes sans l’IA</button></div>' +
    '<p class="small muted ml-priv">' + icon('shield') + ' Chaque page lue coûte 2 crédits IA, la leçon 2 crédits. Les photos sont lues par l’IA puis oubliées : Miftah garde seulement le texte. ' +
      'L’équipe Miftah relit les cours ajoutés.</p>';
}
function buildHtml() {
  const lines = ['Je lis tes notes', 'Je repère les notions importantes', 'J’explique avec des mots simples', 'Je prépare le quiz et les exercices'];
  return '<div class="ml-build" role="status"><div class="ml-build-ico">' + icon('sparkles') + '</div><h2>Ta leçon se prépare…</h2>' +
    '<ul>' + lines.map(function (l, i) { return '<li style="--i:' + i + '">' + icon('check') + ' ' + l + '</li>'; }).join('') + '</ul>' +
    '<p class="small muted">Cela prend souvent 20 à 40 secondes. Tu peux rester sur cette page.</p></div>';
}

function paint() { const el = document.getElementById('ml-root'); if (el && D) el.innerHTML = draftHtml(); }
// only the pages are redrawn, so the text being typed keeps its cursor
function paintPhotos() { const el = document.getElementById('ml-pics'); if (el && D) el.innerHTML = photosHtml(); }
function setText(t) {
  D.text = t;
  const ta = document.getElementById('ml-text');
  if (ta) ta.value = t;
  count();
}
function count() {
  const n = D.text.trim().length;
  const c = document.getElementById('ml-count');
  if (c) c.textContent = n + ' caractères' + (n < MIN_TEXT ? ' · au moins ' + MIN_TEXT + ' pour faire une leçon' : '');
  const btns = document.querySelectorAll('[data-ml="make"], [data-ml="plain"]');
  for (let i = 0; i < btns.length; i++) btns[i].disabled = n < MIN_TEXT;
}

function addPhotos() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.multiple = true;
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', async function () {
    const files = Array.prototype.slice.call(input.files || [], 0, MAX_PHOTOS - D.photos.length);
    input.parentNode.removeChild(input);
    for (let i = 0; i < files.length; i++) {
      try { D.photos.push({ url: shrink(await loadImage(files[i])), st: 'wait', why: '' }); }
      catch (e) { toast('Impossible d’ouvrir cette image.'); }
    }
    paintPhotos();
    readNext();
  });
  input.click();
}
async function readNext() {
  if (reading || !D) return;
  const p = D.photos.filter(function (x) { return x.st === 'wait'; })[0];
  if (!p) return;
  reading = true;
  p.st = 'read'; p.why = '';
  paintPhotos();
  const r = await askAI({ task: 'scan', image: p.url }, 70000);
  reading = false;
  if (!D || D.photos.indexOf(p) === -1) { readNext(); return; } // removed meanwhile
  const t = r.ok && r.result && typeof r.result.text === 'string' ? r.result.text.trim() : '';
  if (t) {
    p.st = 'ok';
    p.why = r.result.remarque ? String(r.result.remarque).slice(0, 200) : '';
    setText(D.text.trim() ? D.text.replace(/\s+$/, '') + '\n\n' + t : t);
  } else {
    p.st = 'fail';
    p.why = r.ok ? (r.result && r.result.remarque ? String(r.result.remarque).slice(0, 200) : 'aucun texte lisible sur cette page') : reasonText(r.reason);
    if (!r.ok && (r.reason === 'daily_limit' || r.reason === 'offline' || r.reason === 'sign_in')) {
      // no use trying the next pages now
      D.photos.forEach(function (x) { if (x.st === 'wait') { x.st = 'fail'; x.why = reasonText(r.reason); } });
    }
  }
  paintPhotos();
  readNext();
}

function newId() { return (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)).slice(0, 12); }
function keep(lesson, ai) {
  const item = { cid: newId(), book: D.book, title: D.title, lesson: lesson, src: D.text.trim().slice(0, SRC_KEEP), ai: !!ai, status: 'new', note: '', sent: false, at: Date.now() };
  store.setMyLessons(store.myLessons().concat([item]));
  send(item, D.text.trim());
  return item.cid;
}
async function make() {
  const text = D.text.trim();
  if (text.length < MIN_TEXT) return;
  D.step = 3; D.err = '';
  paint();
  const r = await askAI({ task: 'lesson', sujet: D.title, notes: text.slice(0, 14000), book: workName(D.book), arabic: showAr() }, 100000);
  if (!D) return;
  const L = r.ok ? r.result : null;
  if (L && ((L.parties && L.parties.length) || (L.essentiel && L.essentiel.length))) {
    const cid = keep(L, true);
    D = null;
    toast('Ta leçon est prête. Elle est aussi envoyée à l’équipe Miftah pour vérification.');
    if (/^#\/cours\/ajouter/.test(location.hash)) location.hash = '#/cours/perso/' + cid;
    return;
  }
  D.step = 2;
  D.err = r.ok ? 'L’IA n’a pas réussi à faire une leçon avec ce texte. Vérifie que c’est bien le texte d’un cours, puis réessaie.' : cap(reasonText(r.reason)) + '. Tu peux garder tes notes sans l’IA et refaire la leçon plus tard.';
  paint();
}
function plain() {
  const text = D.text.trim();
  if (text.length < MIN_TEXT) return;
  const cid = keep({ titre: D.title, notes: text.slice(0, 14000) }, false);
  D = null;
  toast('Tes notes sont gardées. Tu pourras en faire une leçon avec l’IA plus tard.');
  location.hash = '#/cours/perso/' + cid;
}

// ---------------------------------------------------------------- with the server
function send(item, source) {
  if (!store.account()) return;
  api('POST', '/api/lessons', { cid: item.cid, book: item.book, title: item.title, lesson: item.lesson, source: source || item.src || '', ai: !!item.ai }).then(function (r) {
    if (r && r.ok) store.quiet(function () { update(item.cid, function (x) { x.sent = true; return x; }, true); });
  }, function () { /* offline: sent on the next visit */ });
}
function resend() { myCourses().forEach(function (x) { if (!x.sent) send(x); }); }
// the state of my lessons (checked, note of the admin), and the shared ones
function fetchLessons() {
  if (!store.account()) return Promise.resolve(null);
  return api('GET', '/api/lessons').then(function (r) {
    if (!r || !r.ok) return null;
    SHARED = Array.isArray(r.shared) ? r.shared : [];
    const st = {};
    (r.mine || []).forEach(function (m) { st[m.cid] = m; });
    let changed = false;
    const list = store.myLessons().map(function (x) {
      const s = x && st[x.cid];
      if (!s || (s.status === x.status && (s.note || '') === (x.note || ''))) return x;
      changed = true;
      return Object.assign({}, x, { status: STATUS[s.status] ? s.status : 'new', note: String(s.note || '').slice(0, 400), sent: true });
    });
    if (changed) store.quiet(function () { store.setMyLessons(list, true); });
    return r;
  }, function () { return null; });
}

// ---------------------------------------------------------------- lists
function itemHtml(x, href, by) {
  const s = STATUS[x.status] || STATUS.new;
  return '<li><a class="chapter-item ml-item" href="' + href + '" style="--bk:' + workColor(x.book) + '">' +
    '<span class="ch-num" style="background:' + workColor(x.book) + ';color:#fff">' + icon(x.ai === false ? 'pen' : 'sparkles') + '</span>' +
    '<span class="ch-text"><span class="ch-meta">' + esc(workName(x.book)) + (by ? ' · ' + esc(by) : '') + '</span><strong>' + esc(x.title) + '</strong>' +
    (by ? '' : '<span class="ml-st ' + (x.status || 'new') + '">' + icon(s[0]) + ' ' + s[1] + '</span>') + '</span><span class="ch-go" aria-hidden="true">›</span></a></li>';
}
function mineHtml(bookId) {
  const list = myCourses().filter(function (x) { return !bookId || x.book === bookId || x.book === 'langue'; }).slice().reverse();
  if (!list.length) return '';
  return '<div class="ml-list"><h2 class="ml-h">' + icon('folder') + ' Mes cours ajoutés <small>' + list.length + '</small></h2>' +
    '<ul class="chapter-list">' + list.map(function (x) { return itemHtml(x, '#/cours/perso/' + x.cid); }).join('') + '</ul></div>';
}
function sharedHtml(bookId) {
  const list = (SHARED || []).filter(function (x) { return !x.mine && (!bookId || x.book === bookId || x.book === 'langue'); });
  if (!list.length) return '';
  return '<div class="ml-list"><h2 class="ml-h">' + icon('users') + ' Cours partagés par des élèves <small>vérifiés par Miftah</small></h2>' +
    '<ul class="chapter-list">' + list.slice(0, 12).map(function (x) { return itemHtml(x, '#/cours/partage/' + x.id, x.by); }).join('') + '</ul></div>';
}
function loadShared(bookId, slotId) {
  fetchLessons().then(function () {
    const el = document.getElementById(slotId);
    if (el) el.innerHTML = sharedHtml(bookId);
    const mine = document.getElementById('ml-mine');
    if (mine) mine.innerHTML = mineHtml(bookId);
  });
}

// on the lessons page (#/cours, #/livre/:id/cours): the student's own lessons and the button to add one
export function coursBlock(bookId) {
  return '<div class="card ml-cta"><span class="ml-cta-ico">' + icon('camera') + '</span><div class="ml-cta-x"><b>Il manque un cours de ta classe ?</b>' +
    '<small>Prends-le en photo : l’IA en fait une leçon avec quiz et exercices.</small></div>' +
    '<a class="btn btn-sm" href="#/cours/ajouter">' + icon('plus') + ' Ajouter</a></div>' +
    '<div id="ml-mine">' + mineHtml(bookId) + '</div><div id="ml-shared"></div>';
}
export function coursBlockAfter(bookId) { resend(); loadShared(bookId, 'ml-shared'); }

// ---------------------------------------------------------------- one lesson
function quizHtml(quiz) {
  quizState = {};
  return quiz.map(function (q, qi) {
    const order = q.o.map(function (o, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    return '<div class="quiz-q" data-q="' + qi + '" style="--k:' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
      order.map(function (oi, k) {
        return '<button type="button" class="opt" data-ml="ans" data-q="' + qi + '" data-o="' + oi + '" style="--k:' + k + '"><span class="opt-k" aria-hidden="true">' + 'ABCDE'.charAt(k) + '</span><span class="opt-t">' + esc(q.o[oi]) + '</span></button>';
      }).join('') + '<div class="why" hidden></div></div>';
  }).join('');
}
// admin = the admin's review page: no state, no buttons, the quiz with its answers shown
function lessonHtml(x, shared, admin) {
  const L = x.lesson && typeof x.lesson === 'object' ? x.lesson : {};
  const color = workColor(x.book);
  const list = function (v) { return Array.isArray(v) ? v.filter(function (s) { return typeof s === 'string' && s.trim(); }) : []; };
  const parts = Array.isArray(L.parties) ? L.parties.filter(function (p) { return p && typeof p.p === 'string'; }) : [];
  const quiz = Array.isArray(L.quiz) ? L.quiz.filter(function (q) { return q && Array.isArray(q.o) && q.o.length >= 2 && typeof q.a === 'number' && q.a >= 0 && q.a < q.o.length; }) : [];
  const exos = Array.isArray(L.exos) ? L.exos.filter(function (e) { return e && typeof e.q === 'string'; }) : [];
  const s = STATUS[x.status] || STATUS.new;
  return [
    '<div class="card chapter-head" style="background:' + color + ';background-image:linear-gradient(135deg,' + color + ',' + color + 'cc)"><div class="head-flex"><div class="head-text">' +
      '<span class="kicker">' + esc(workName(x.book)) + ' · ' + (shared ? 'Cours partagé' : 'Cours de ta classe') + '</span><h1>' + esc(L.titre || x.title) + '</h1>' +
      '<p class="ml-badge">' + (x.ai === false ? icon('pen') + ' Tes notes de cours' : icon('sparkles') + ' Écrit par l’IA à partir ' + (shared ? 'des photos d’un élève' : 'de tes photos')) + '</p></div>' +
      '<div class="head-art head-ico">' + icon(x.ai === false ? 'pen' : 'cap') + '</div></div></div>',
    admin ? '' : shared ? '<div class="card ml-state ok small">' + icon('users') + ' Proposé par ' + esc(x.by || 'un élève') + ', vérifié par l’équipe Miftah.</div>' :
      '<div class="card ml-state ' + (x.status || 'new') + ' small">' + icon(s[0]) + ' <b>' + s[1] + '</b>' +
        (x.note ? '<span class="ml-note">Mot de Miftah : ' + esc(x.note) + '</span>' : '') + '</div>',
    L.verifier ? '<div class="card ml-check">' + icon('alert') + ' <b>À vérifier avec ton professeur :</b> ' + esc(L.verifier) + '</div>' : '',
    L.resume ? '<div class="card"><h3>' + icon('bulb') + ' En bref</h3>' + paras(L.resume) + (L.resumeAr && showAr() ? '<p class="ar" dir="rtl" lang="ar">' + esc(L.resumeAr) + '</p>' : '') + '</div>' : '',
    list(L.essentiel).length ? '<div class="card retenir"><h3>' + icon('check-circle') + ' L’essentiel à retenir</h3><ul>' + list(L.essentiel).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></div>' : '',
    parts.length ? '<div class="card">' + parts.map(function (p) { return '<div class="lesson-step">' + (p.h ? '<h3>' + esc(p.h) + '</h3>' : '') + paras(p.p) + '</div>'; }).join('') + '</div>' : '',
    list(L.exemples).length ? '<div class="card exemple"><h3>' + icon('pen') + ' Exemples</h3><ul>' + list(L.exemples).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></div>' : '',
    L.astuce ? '<div class="card lesson-trick"><h3>' + icon('bulb') + ' L’astuce pour retenir</h3><p>' + esc(L.astuce) + '</p></div>' : '',
    L.notes ? '<div class="card ml-notes"><h3>' + icon('pen') + ' Mes notes</h3>' + paras(L.notes) + '</div>' : '',
    exos.length ? '<div class="card lesson-exos"><h3>' + icon('feather') + ' Je m’entraîne</h3>' + exos.map(function (e, i) {
      return '<div class="lx"><p class="lx-q"><span class="lx-n">' + (i + 1) + '</span>' + esc(e.q) + '</p>' +
        (e.r ? '<details class="lx-r"><summary>' + icon('check') + ' Voir la correction</summary>' + paras(e.r) + '</details>' : '') + '</div>';
    }).join('') + '</div>' : '',
    quiz.length && admin ? '<div class="card"><h3>' + icon('target') + ' Quiz · ' + quiz.length + ' questions</h3><ol class="ml-aq">' + quiz.map(function (q) {
      return '<li><b>' + esc(q.q) + '</b><ul>' + q.o.map(function (o, i) { return '<li' + (i === q.a ? ' class="ok"' : '') + '>' + (i === q.a ? icon('check') + ' ' : '') + esc(o) + '</li>'; }).join('') + '</ul>' + (q.why ? '<small>' + esc(q.why) + '</small>' : '') + '</li>';
    }).join('') + '</ol></div>' : '',
    quiz.length && !admin ? '<div class="card" id="ml-quiz"><h3>' + icon('target') + ' Quiz · ' + quiz.length + ' questions</h3>' + quizHtml(quiz) + '<div class="quiz-score"></div></div>' : '',
    !shared && x.src && L.notes === undefined ? '<details class="card ml-src"><summary>' + icon('eye') + ' Le texte lu sur tes photos</summary><div class="ml-src-t">' + paras(x.src) + '</div></details>' : '',
    admin ? '' : '<p class="small muted center ml-warn">' + icon('shield') + ' Une leçon écrite par l’IA peut contenir des erreurs : compare-la toujours à ton cahier.</p>',
    admin ? '' : shared ? '<div class="pager"><a class="btn btn-ghost" href="#/cours">‹ Les cours</a><a class="btn" href="#/cours/ajouter">' + icon('plus') + ' Ajouter un cours</a></div>' :
      '<div class="card center ml-acts"><div class="row" style="justify-content:center">' +
        (x.src ? '<button type="button" class="btn btn-soft" data-ml="redo" data-c="' + esc(x.cid) + '">' + icon('sparkles') + (x.ai === false ? ' Faire la leçon avec l’IA' : ' Refaire la leçon') + '</button>' : '') +
        '<button type="button" class="btn btn-ghost" data-ml="del" data-c="' + esc(x.cid) + '">' + icon('trash') + ' Supprimer</button></div></div>' +
      '<div class="pager"><a class="btn btn-ghost" href="#/cours/ajouter">‹ Mes cours ajoutés</a><a class="btn" href="#/cours">Tous les cours ›</a></div>'
  ].join('');
}

export function lessonPreview(x) { return lessonHtml(x, true, true); }
export { workName, STATUS as LESSON_STATUS };

export function myLessonView(cid) {
  const x = findMine(cid);
  if (!x) return { title: 'Cours introuvable', html: view(['<div class="card">Ce cours n’est plus sur ce téléphone. <a href="#/cours/ajouter">Mes cours ajoutés ›</a></div>']) };
  return { title: x.title, note: { key: 'cours:perso-' + x.cid, label: 'Cours : ' + x.title }, html: view(['<div id="ml-one">' + lessonHtml(x, false) + '</div>']), after: function () { if (!x.sent) send(x); } };
}
export function sharedLessonView(id) {
  const show = function () {
    const el = document.getElementById('ml-one');
    if (!el) return;
    const x = (SHARED || []).filter(function (s) { return String(s.id) === String(id); })[0];
    el.innerHTML = x ? lessonHtml(x, true) : '<div class="card">Ce cours n’est plus partagé. <a href="#/cours">Les cours ›</a></div>';
  };
  return {
    title: 'Cours partagé',
    html: view(['<div id="ml-one"><div class="card center"><span class="spinner dark" aria-hidden="true"></span> Chargement du cours…</div></div>']),
    after: function () { if (SHARED) show(); fetchLessons().then(show); }
  };
}

async function redo(cid, btn) {
  const x = findMine(cid);
  if (!x || !x.src) return;
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> L’IA écrit ta leçon…';
  const r = await askAI({ task: 'lesson', sujet: x.title, notes: x.src, book: workName(x.book), arabic: showAr() }, 100000);
  const L = r.ok ? r.result : null;
  if (L && ((L.parties && L.parties.length) || (L.essentiel && L.essentiel.length))) {
    update(cid, function (y) { y.lesson = L; y.ai = true; y.status = y.status === 'hidden' ? 'hidden' : 'new'; y.sent = false; y.at = Date.now(); return y; });
    const y = findMine(cid);
    send(y);
    const el = document.getElementById('ml-one');
    if (el) el.innerHTML = lessonHtml(y, false);
    toast('Ta leçon est prête.');
    return;
  }
  btn.disabled = false;
  btn.innerHTML = icon('sparkles') + ' Réessayer';
  toast(r.ok ? 'L’IA n’a pas réussi à faire une leçon avec ce texte.' : cap(reasonText(r.reason)) + '.');
}
function del(cid, btn) {
  if (!btn.classList.contains('sure')) {
    btn.classList.add('sure');
    btn.innerHTML = icon('trash') + ' Confirmer la suppression';
    return;
  }
  store.setMyLessons(store.myLessons().map(function (x) { return x && x.cid === cid ? { cid: cid, deleted: true, at: Date.now() } : x; }));
  if (store.account()) api('DELETE', '/api/lessons/' + cid).then(function () {}, function () {});
  toast('Cours supprimé.');
  location.hash = '#/cours/ajouter';
}
function answer(btn) {
  const qi = parseInt(btn.getAttribute('data-q'), 10), oi = parseInt(btn.getAttribute('data-o'), 10);
  if (quizState[qi] !== undefined) return;
  const m = location.hash.match(/^#\/cours\/(perso|partage)\/(\w+)/);
  if (!m) return;
  const x = m[1] === 'perso' ? findMine(m[2]) : (SHARED || []).filter(function (s) { return String(s.id) === m[2]; })[0];
  const quiz = x && x.lesson && Array.isArray(x.lesson.quiz) ? x.lesson.quiz.filter(function (q) { return q && Array.isArray(q.o) && q.o.length >= 2 && typeof q.a === 'number' && q.a >= 0 && q.a < q.o.length; }) : [];
  const q = quiz[qi];
  if (!q) return;
  const ok = oi === q.a;
  quizState[qi] = ok;
  const box = btn.parentNode;
  const opts = box.querySelectorAll('.opt');
  for (let i = 0; i < opts.length; i++) {
    opts[i].disabled = true;
    if (parseInt(opts[i].getAttribute('data-o'), 10) === q.a) { opts[i].classList.add('correct'); if (!ok) opts[i].classList.add('show-right'); }
  }
  if (!ok) btn.classList.add('wrong');
  const why = box.querySelector('.why');
  why.innerHTML = (ok ? '<strong>Bravo !</strong> ' : '<strong>Pas tout à fait.</strong> ') + esc(q.why || '');
  why.hidden = false;
  if (Object.keys(quizState).length === quiz.length) {
    const score = Object.keys(quizState).filter(function (k) { return quizState[k]; }).length;
    const slot = document.querySelector('#ml-quiz .quiz-score');
    if (slot) slot.innerHTML = '<div class="score-box"><strong>' + score + ' / ' + quiz.length + '</strong>' +
      (score === quiz.length ? 'Parfait !' : score >= quiz.length / 2 ? 'Bien joué ! Relis les explications.' : 'Relis la leçon et réessaie.') +
      '<div class="row" style="margin-top:10px;justify-content:center"><button type="button" class="btn btn-soft" data-ml="again">Recommencer</button></div></div>';
  }
}

// ---------------------------------------------------------------- events (the page is redrawn, so listen on the document)
document.addEventListener('click', function (e) {
  const t = e.target.closest ? e.target.closest('[data-ml]') : null;
  if (!t || t.disabled) return;
  const k = t.getAttribute('data-ml');
  if (k === 'ans') { answer(t); return; }
  if (k === 'again') {
    const box = document.getElementById('ml-quiz');
    const m = location.hash.match(/^#\/cours\/(perso|partage)\/(\w+)/);
    const x = m ? (m[1] === 'perso' ? findMine(m[2]) : (SHARED || []).filter(function (s) { return String(s.id) === m[2]; })[0]) : null;
    if (box && x) box.outerHTML = '<div class="card" id="ml-quiz"><h3>' + icon('target') + ' Quiz</h3>' + quizHtml(x.lesson.quiz.filter(function (q) { return q && Array.isArray(q.o) && typeof q.a === 'number' && q.a >= 0 && q.a < q.o.length; })) + '<div class="quiz-score"></div></div>';
    return;
  }
  if (k === 'redo') { redo(t.getAttribute('data-c'), t); return; }
  if (k === 'del') { del(t.getAttribute('data-c'), t); return; }
  if (!D) return;
  if (k === 'book') { D.book = t.getAttribute('data-b'); paint(); }
  else if (k === 'to1') { D.step = 1; D.err = ''; paint(); }
  else if (k === 'to2') {
    const v = document.getElementById('ml-title');
    D.title = v ? v.value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120) : D.title;
    if (D.title.length < 3) { D.err = 'Écris le titre du cours (au moins 3 lettres).'; paint(); const f = document.getElementById('ml-title'); if (f) f.focus(); return; }
    if (myCourses().length >= MAX_LESSONS) { D.err = 'Tu as déjà ' + MAX_LESSONS + ' cours ajoutés : supprimes-en un pour en ajouter un autre.'; paint(); return; }
    D.step = 2; D.err = ''; paint();
  }
  else if (k === 'add') addPhotos();
  else if (k === 'rm') { D.photos.splice(parseInt(t.getAttribute('data-i'), 10), 1); paintPhotos(); }
  else if (k === 'retry') { const p = D.photos[parseInt(t.getAttribute('data-i'), 10)]; if (p) { p.st = 'wait'; p.why = ''; readNext(); paintPhotos(); } }
  else if (k === 'make') make();
  else if (k === 'plain') plain();
});
document.addEventListener('input', function (e) {
  if (!D || !e.target) return;
  if (e.target.id === 'ml-text') { D.text = e.target.value.slice(0, 14000); count(); }
  else if (e.target.id === 'ml-title') D.title = e.target.value.slice(0, 120);
});
