// What the student prepares (store.study): the regional exam (the whole programme, the real exams of the regions) or the
// class tests, « contrôles » (only the chapters the class has seen, one choice per work). Chosen at sign-up (profile.js),
// changed from the pill next to the logo (#mode-btn) or the home card (studyCard), and read by every page:
// isCtrl(), scope(book), inScope(book, n), examShown(e), scopeLabel(b), regionOn().
// The chapter picker (pickerHtml) is a grid: touch a chapter (« jusqu'au chapitre N ») or slide the finger to choose,
// with live counts of what the choice holds. Its clicks and drags are handled here ([data-st], document listeners).
import * as store from './store.js';
import { esc, showAr, toast, dialogOpen, dialogDone } from './ui.js';
import { icon } from './icons.js';
import { BOOKS, getBook } from './data/books.js';
import { EXAMS } from './data/exams.js';
import { loadBook, loadBooks, isLoaded, allBookIds } from './data/load.js';
import { regionOf, REGIONS } from './profile.js';
import { api } from './api.js';

export const MODES = [
  { id: 'regional', ico: 'exam', fr: 'L’examen régional', short: 'Régional', ar: 'الامتحان الجهوي',
    sub: 'Tout le programme des trois œuvres, les examens réels des régions et le compte à rebours.' },
  { id: 'controle', ico: 'timer', fr: 'Mes contrôles en classe', short: 'Contrôle', ar: 'فروض القسم',
    sub: 'Seulement les chapitres vus en classe : quiz, devoirs surveillés et révisions sur ton programme.' }
];
const ISO = /^\d{4}-\d{2}-\d{2}$/;

function works() { return BOOKS.filter(function (b) { return b.available && b.chapters && b.chapters.length; }); }
function unit(b, plural) { return b.unitLabel === 'Partie' ? (plural ? 'parties' : 'partie') : (plural ? 'chapitres' : 'chapitre'); }
function cleanList(v, max) {
  const seen = {}, out = [];
  (Array.isArray(v) ? v : []).forEach(function (n) { n = parseInt(n, 10); if (n >= 1 && n <= max && !seen[n]) { seen[n] = 1; out.push(n); } });
  return out.sort(function (a, b) { return a - b; });
}

// ---------------------------------------------------------------- the choice, read and saved
export function study() {
  const s = store.study() || {};
  const src = s.ch && typeof s.ch === 'object' ? s.ch : {}, ds = s.date && typeof s.date === 'object' ? s.date : {};
  const ch = {}, date = {};
  BOOKS.forEach(function (b) {
    if (Array.isArray(src[b.id])) ch[b.id] = cleanList(src[b.id], b.chapters.length);
    if (typeof ds[b.id] === 'string' && ISO.test(ds[b.id])) date[b.id] = ds[b.id];
  });
  return { mode: s.mode === 'controle' ? 'controle' : 'regional', ch: ch, reg: s.reg === 'mine' ? 'mine' : 'all', rg: typeof s.rg === 'string' && regionOf(s.rg) ? s.rg : '', date: date, chosen: !!store.study() };
}
function save(patch) {
  const s = study();
  delete s.chosen;
  store.setStudy(Object.assign(s, patch));
  refreshPill();
  tellServer();
}
// the admin sees what each student prepares (table student_study): sent 3 s after the last change, numbers only
let sendTimer = null;
function sentAt() { try { return localStorage.getItem('miftah:study-sent') || ''; } catch (e) { return ''; } }
function tellServer() {
  if (!store.account()) return;
  clearTimeout(sendTimer);
  sendTimer = setTimeout(function () {
    const s = study();
    const at = String((store.study() || {}).at || '');
    api('POST', '/api/me/study', { mode: s.mode, scope: s.ch, reg: s.reg, rg: s.rg }).then(function (r) { if (r && r.ok) { try { localStorage.setItem('miftah:study-sent', at); } catch (e) { /* private mode */ } } }, function () {});
  }, 3000);
}
export function mode() { return study().mode; }
export function isCtrl() { return study().mode === 'controle'; }
export function setMode(m) { save({ mode: m === 'controle' ? 'controle' : 'regional' }); }
// the chapters of the contrôle for this work, or null (regional mode, or nothing chosen yet: the whole work)
export function scope(bookId) {
  const s = study();
  if (s.mode !== 'controle') return null;
  const l = s.ch[bookId];
  return l && l.length ? l : null;
}
function chosen(bookId) { return study().ch[bookId] || []; }
export function inScope(bookId, n) { const l = scope(bookId); return !l || l.indexOf(n) !== -1; }
export function setScope(bookId, list) {
  const b = getBook(bookId);
  if (!b) return;
  const ch = study().ch;
  ch[bookId] = cleanList(list, b.chapters.length);
  save({ ch: ch });
}
export function myRegion() { const p = store.profile(); return p ? regionOf(p.region) : null; }
// the region whose real exams are shown with « Une région »: chosen in the sheet, else the student's own region
export function focusRegion() { return regionOf(study().rg) || myRegion(); }
export function regionOn() { return study().reg === 'mine' && !!focusRegion(); }
export function setReg(v) { save({ reg: v === 'mine' ? 'mine' : 'all' }); }
export function setFocusRegion(id) { save({ rg: regionOf(id) ? id : '', reg: 'mine' }); }
export function fromMyRegion(e) { const r = focusRegion(); return !!(r && e && r.match.test(e.region || '')); }
function realCount(r) { let n = 0; EXAMS.forEach(function (e) { if (e.type === 'reel' && r.match.test(e.region || '')) n++; }); return n; }
// an exam fits the choice: with « Ma région » a real exam of another region is left out; in contrôle mode an exam on a
// chapter the class has not seen is left out (the mocks have no region: they stay)
export function examShown(e) {
  if (!e) return false;
  if (e.type === 'reel' && regionOn() && !fromMyRegion(e)) return false;
  const l = e.extrait && scope(e.book);
  return !l || l.indexOf(e.extrait.chapter) !== -1;
}
export function ctrlDate(bookId) { return study().date[bookId] || ''; }
export function setCtrlDate(bookId, iso) {
  const d = study().date;
  if (iso && ISO.test(iso)) d[bookId] = iso; else delete d[bookId];
  save({ date: d });
}
// days to the next contrôle of this work (null without a date, negative once it is past)
export function ctrlDays(bookId) {
  const iso = ctrlDate(bookId);
  if (!iso) return null;
  const p = iso.split('-'), t = store.today().split('-');
  return Math.round((new Date(+p[0], +p[1] - 1, +p[2]) - new Date(+t[0], +t[1] - 1, +t[2])) / 86400000);
}
// the next chapter to study: the first one not read in the contrôle (else its first), or the first not read of the work
export function nextChapter(b) {
  const l = scope(b.id) || b.chapters.map(function (c) { return c.n; });
  for (let i = 0; i < l.length; i++) if (!store.isRead(b.id, l[i])) return b.chapters[l[i] - 1];
  return b.chapters[l[0] - 1] || b.chapters[0];
}
export function furthestRead(b) {
  let n = 0;
  for (let i = 1; i <= b.chapters.length; i++) if (store.isRead(b.id, i)) n = i;
  const last = store.last();
  if (last && last.book === b.id) n = Math.max(n, +last.ch || 0);
  return Math.min(n, b.chapters.length);
}

// « 1 à 4, 7 et 9 à 11 »
export function rangesText(list) {
  const parts = [];
  for (let i = 0; i < list.length; i++) {
    let j = i;
    while (j + 1 < list.length && list[j + 1] === list[j] + 1) j++;
    parts.push(j - i >= 2 ? list[i] + ' à ' + list[j] : j > i ? list[i] + ', ' + list[j] : String(list[i]));
    i = j;
  }
  return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' et ' + parts[parts.length - 1] : parts[0] || '';
}
// « Chapitres 1 à 6 », « Partie 3 », « Toute l'œuvre »
export function scopeLabel(b, list) {
  const l = list || scope(b.id);
  if (!l || !l.length || l.length === b.chapters.length) return 'Toute l’œuvre';
  const U = b.unitLabel === 'Partie' ? 'Partie' : 'Chapitre';
  return (l.length === 1 ? U + ' ' : U + 's ') + rangesText(l);
}

// ---------------------------------------------------------------- the chapter picker
const PK = { book: null, how: 'upto', books: true, drag: null, skip: 0 };
function stats(b, list) {
  const on = {};
  list.forEach(function (n) { on[n] = 1; });
  let q = 0, w = 0;
  b.chapters.forEach(function (c) {
    if (!on[c.n]) return;
    q += (c.quiz || []).length + (c.questions || []).length + (c.questionsPlus || []).length;
    w += (c.vocab || []).length;
  });
  let real = 0, mock = 0;
  EXAMS.forEach(function (e) {
    if (e.book !== b.id || !e.extrait || !on[e.extrait.chapter]) return;
    if (e.type === 'reel') { if (!regionOn() || fromMyRegion(e)) real++; } else mock++;
  });
  const mins = list.length * 25, h = Math.floor(mins / 60), m = mins % 60;
  return { n: list.length, q: q, w: w, real: real, mock: mock, time: !mins ? '0 min' : h ? h + ' h' + (m ? ' ' + m : '') : m + ' min', ready: isLoaded(b.id) };
}
function statsHtml(b, list) {
  const s = stats(b, list);
  const cell = function (k, n, label) { return '<span class="cp-st"><b data-k="' + k + '">' + n + '</b><small>' + label + '</small></span>'; };
  return cell('n', s.n, s.n > 1 ? unit(b, true) : unit(b)) +
    cell('q', s.ready ? s.q : '…', 'questions') +
    cell('real', s.ready ? s.real : '…', 'examens réels') +
    cell('mock', s.ready ? s.mock : '…', 'examens blancs') +
    cell('time', s.time, 'de travail');
}
function partOf(c) { return c && typeof c.part === 'string' ? c.part : ''; }
function tilesHtml(b, list) {
  const on = {};
  list.forEach(function (n) { on[n] = 1; });
  let html = '', part = null;
  b.chapters.forEach(function (c, i) {
    const p = partOf(c);
    if (p && p !== part) { part = p; html += '<span class="cp-part">' + esc(p) + '</span>'; }
    const read = store.isRead(b.id, c.n);
    html += '<button type="button" class="cp-t' + (on[c.n] ? ' on' : '') + (read ? ' read' : '') + '" data-n="' + c.n + '" aria-pressed="' + !!on[c.n] + '" ' +
      'aria-label="' + (b.unitLabel === 'Partie' ? 'Partie ' : 'Chapitre ') + c.n + ' : ' + esc(c.title) + (read ? ', lu' : '') + '" style="--i:' + i + '">' +
      '<span class="cp-fill" aria-hidden="true"></span><b>' + c.n + '</b>' + (read ? '<i class="cp-r" aria-hidden="true">' + icon('check') + '</i>' : '') + '</button>';
  });
  return html;
}
function barHtml(b, list) {
  const on = {};
  list.forEach(function (n) { on[n] = 1; });
  return b.chapters.map(function (c) { return '<i class="' + (on[c.n] ? 'on' : '') + '"></i>'; }).join('');
}
function focusHtml(b, n) {
  const c = b.chapters[n - 1];
  if (!c) return '<span class="muted">' + (PK.how === 'upto' ? 'Touche le dernier ' + unit(b) + ' vu en classe.' : 'Touche les ' + unit(b, true) + ' de ton contrôle, ou glisse le doigt dessus.') + '</span>';
  return '<b>' + (b.unitLabel === 'Partie' ? 'Partie ' : 'Chapitre ') + n + '</b><span>' + esc(c.title) + '</span>';
}

// opts.books: chips to change the work (false at sign-up when only one is shown)
export function pickerHtml(bookId, opts) {
  const list0 = works();
  const b = getBook(bookId) && getBook(bookId).available ? getBook(bookId) : list0[0];
  PK.book = b.id;
  PK.books = !opts || opts.books !== false;
  if (!isLoaded(b.id)) loadBook(b.id).then(function () { redrawPicker(); }, function () {});
  const list = chosen(b.id), fr = furthestRead(b), half = Math.ceil(b.chapters.length / 2);
  const chips = PK.books && list0.length > 1 ? '<div class="cp-books" role="group" aria-label="Choisir l’œuvre">' + list0.map(function (x) {
    const l = chosen(x.id), on = x.id === b.id;
    return '<button type="button" class="bk-chip' + (on ? ' on' : '') + '" data-st="pbook" data-b="' + x.id + '" aria-pressed="' + on + '"><i style="background:' + x.color + '"></i>' + esc(x.title) +
      '<small class="cp-bk-n">' + (l.length ? l.length + '/' + x.chapters.length : '–') + '</small></button>';
  }).join('') + '</div>' : '';
  const seg = '<div class="seg cp-how" role="group" aria-label="Façon de choisir">' +
    '<button type="button" data-st="phow" data-v="upto" class="' + (PK.how === 'upto' ? 'on' : '') + '" aria-pressed="' + (PK.how === 'upto') + '">' + icon('route') + 'Jusqu’au ' + unit(b) + '</button>' +
    '<button type="button" data-st="phow" data-v="pick" class="' + (PK.how === 'pick' ? 'on' : '') + '" aria-pressed="' + (PK.how === 'pick') + '">' + icon('list') + 'Au choix</button></div>';
  const quick = [['all', 'Toute l’œuvre'], ['none', 'Effacer'], fr ? ['read', 'Jusqu’où j’ai lu (' + fr + ')'] : null, ['h1', '1re moitié (1-' + half + ')'], ['h2', '2e moitié (' + (half + 1) + '-' + b.chapters.length + ')']]
    .filter(Boolean).map(function (q) { return '<button type="button" class="chip chip-btn" data-st="pquick" data-v="' + q[0] + '">' + q[1] + '</button>'; }).join('');
  return '<div class="cp" id="cp" data-book="' + b.id + '" style="--bk:' + b.color + '">' + chips + seg +
    '<div class="cp-grid' + (b.chapters.length > 20 ? ' many' : '') + '" id="cp-grid" role="group" aria-label="' + (b.unitLabel === 'Partie' ? 'Parties' : 'Chapitres') + ' de ' + esc(b.title) + '">' + tilesHtml(b, list) + '</div>' +
    '<p class="cp-focus" id="cp-focus" aria-live="polite">' + focusHtml(b, 0) + '</p>' +
    '<div class="cp-bar" id="cp-bar" aria-hidden="true">' + barHtml(b, list) + '</div>' +
    '<div class="cp-sum" id="cp-sum">' + statsHtml(b, list) + '</div>' +
    '<div class="cp-quick chip-row">' + quick + '</div>' +
  '</div>';
}
function redrawPicker() {
  const el = document.getElementById('cp');
  if (!el) return;
  const box = document.createElement('div');
  box.innerHTML = pickerHtml(PK.book, { books: PK.books });
  el.parentNode.replaceChild(box.firstChild, el);
  const lab = document.getElementById('st-scope-lab');
  if (lab) lab.textContent = scopeLabel(getBook(PK.book), chosen(PK.book));
}
// the tiles change in place (a redraw would break a drag): fill, bar, counts
function paintTiles(list, from) {
  const grid = document.getElementById('cp-grid'), b = getBook(PK.book);
  if (!grid || !b) return;
  const on = {};
  list.forEach(function (n) { on[n] = 1; });
  const tiles = grid.querySelectorAll('.cp-t');
  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i], n = +t.getAttribute('data-n'), was = t.classList.contains('on');
    if (was === !!on[n]) continue;
    // the change spreads from the touched tile
    t.style.setProperty('--d', (from ? Math.min(12, Math.abs(n - from)) * 22 : 0) + 'ms');
    t.classList.toggle('on', !!on[n]);
    t.setAttribute('aria-pressed', !!on[n]);
  }
  const bar = document.getElementById('cp-bar');
  if (bar) { const seg = bar.children; for (let j = 0; j < seg.length; j++) seg[j].className = on[j + 1] ? 'on' : ''; }
  const sum = document.getElementById('cp-sum');
  if (sum) {
    const old = {}, cells = sum.querySelectorAll('b[data-k]');
    for (let k = 0; k < cells.length; k++) old[cells[k].getAttribute('data-k')] = cells[k].textContent;
    sum.innerHTML = statsHtml(b, list);
    const now = sum.querySelectorAll('b[data-k]');
    for (let m = 0; m < now.length; m++) if (old[now[m].getAttribute('data-k')] !== now[m].textContent) now[m].classList.add('bump');
  }
  const chip = document.querySelector('.cp-books .bk-chip.on .cp-bk-n');
  if (chip) chip.textContent = list.length ? list.length + '/' + b.chapters.length : '–';
  const lab = document.getElementById('st-scope-lab');
  if (lab) lab.textContent = scopeLabel(b, list);
}
function setList(list, from) { setScope(PK.book, list); paintTiles(chosen(PK.book), from); }
function upto(n) { const l = []; for (let i = 1; i <= n; i++) l.push(i); return l; }
// a touch on one tile: « jusqu'au » selects 1..n, « au choix » turns it on or off
function touchTile(n, value) {
  const b = getBook(PK.book);
  if (!b) return;
  const f = document.getElementById('cp-focus');
  if (f) f.innerHTML = focusHtml(b, n);
  if (PK.how === 'upto') { setList(upto(n), n); return; }
  const l = chosen(PK.book).filter(function (x) { return x !== n; });
  if (value) l.push(n);
  setList(l, n);
}
function tileAt(x, y) {
  const el = document.elementFromPoint(x, y);
  const t = el && el.closest ? el.closest('.cp-t') : null;
  return t && document.getElementById('cp-grid') && document.getElementById('cp-grid').contains(t) ? t : null;
}
// slide the finger across the grid: « jusqu'au » follows the finger, « au choix » paints the tiles it crosses
document.addEventListener('pointerdown', function (ev) {
  const t = ev.target.closest ? ev.target.closest('.cp-t') : null;
  if (!t || (ev.button !== undefined && ev.button > 0)) return;
  PK.drag = { start: +t.getAttribute('data-n'), last: +t.getAttribute('data-n'), value: !t.classList.contains('on'), moved: false };
});
document.addEventListener('pointermove', function (ev) {
  const d = PK.drag;
  if (!d) return;
  const t = tileAt(ev.clientX, ev.clientY);
  if (!t) return;
  const n = +t.getAttribute('data-n');
  if (n === d.last) return;
  if (!d.moved) { d.moved = true; touchTile(d.start, d.value); }
  d.last = n;
  touchTile(n, d.value);
});
function endDrag() {
  if (PK.drag && PK.drag.moved) PK.skip = Date.now(); // the click that follows a drag does nothing
  PK.drag = null;
}
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', endDrag);

// ---------------------------------------------------------------- pieces for the pages
export function modeOf(id) { return MODES[id === 'controle' ? 1 : 0]; }
export function modeCards(cur) {
  return '<div class="st-modes" role="radiogroup" aria-label="Ce que tu prépares">' + MODES.map(function (m) {
    const on = m.id === cur;
    return '<button type="button" class="st-mode' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-st="mode" data-v="' + m.id + '">' +
      '<span class="st-m-ico">' + icon(m.ico) + '</span><span class="st-m-x"><b>' + m.fr + '</b>' + (showAr() ? '<span class="st-m-ar" lang="ar">' + m.ar + '</span>' : '') +
      '<small>' + m.sub + '</small></span><span class="st-m-ok" aria-hidden="true">' + icon('check') + '</span></button>';
  }).join('') + '</div>';
}
const RG = { open: false };
function regionSeg() {
  const s = study(), mine = myRegion(), f = focusRegion(), cur = s.reg === 'mine' && f ? 'mine' : 'all';
  const other = f && mine && f.id !== mine.id;
  const seg = '<div class="seg seg-slide st-reg" role="group" aria-label="Examens réels" style="--pos:' + (cur === 'mine' ? 0 : 1) + '"><span class="seg-ind" aria-hidden="true"></span>' +
    '<button type="button" data-st="reg" data-v="mine" class="' + (cur === 'mine' ? 'on' : '') + '" aria-pressed="' + (cur === 'mine') + '">' + icon('pin') + (f && mine && !other ? 'Ma région' : 'Une région') + '</button>' +
    '<button type="button" data-st="reg" data-v="all" class="' + (cur === 'all' ? 'on' : '') + '" aria-pressed="' + (cur === 'all') + '">' + icon('map') + 'Toutes les régions</button></div>';
  const note = '<p class="small muted st-reg-note" aria-live="polite">' + (cur === 'mine' ? 'Seulement les examens réels de <b>' + esc(f.fr) + '</b> (' + realCount(f) + ' sujet' + (realCount(f) > 1 ? 's' : '') + ') dans les examens, la banque de questions et « Réponds, prouve ». Les examens blancs restent : ils ont le même format.' :
    'Les examens réels des 12 régions' + (mine ? ' ; ceux de ' + esc(mine.fr) + ' restent marqués « Ta région »' : '') + '.') + '</p>';
  const open = RG.open || !f;
  const grid = '<div class="st-rgbox' + (open ? ' open' : '') + '">' +
    '<button type="button" class="st-rg-cur" data-st="rgopen" aria-expanded="' + open + '">' + icon('pin') + '<span><small>Région des examens</small><b>' + (f ? esc(f.fr) : 'Choisis une région') + '</b></span>' +
      '<em>' + (open ? 'Fermer' : 'Changer') + '</em>' + icon('chevron', 'st-rg-chev') + '</button>' +
    (open ? '<div class="st-rgs" role="radiogroup" aria-label="Choisir la région">' + REGIONS.map(function (r, i) {
      const on = f && f.id === r.id, n = realCount(r);
      return '<button type="button" class="st-rg' + (on ? ' on' : '') + (n ? '' : ' none') + '" role="radio" aria-checked="' + !!on + '" data-st="rg" data-v="' + r.id + '" style="--i:' + i + '">' +
        '<b>' + esc(r.fr) + '</b><small>' + (n ? n + ' examen' + (n > 1 ? 's' : '') + ' réel' + (n > 1 ? 's' : '') : 'pas encore d’examen réel') + (mine && mine.id === r.id ? ' · ta région' : '') + '</small>' +
        (on ? '<span class="st-rg-ok">' + icon('check') + '</span>' : '') + '</button>';
    }).join('') + '</div>' +
      (mine ? '' : '<p class="small muted">' + icon('user') + ' Ta région de lycée se règle dans <a href="#/profil/modifier" data-st="go">ton profil</a>.</p>') : '') + '</div>';
  return seg + note + grid;
}
function dateField(b) {
  const d = ctrlDate(b.id), n = ctrlDays(b.id);
  return '<label class="st-date"><span>' + icon('calendar') + 'Date du contrôle <small>(facultatif)</small></span>' +
    '<input type="date" class="input" data-st="date" data-b="' + b.id + '" value="' + esc(d) + '" min="' + store.today() + '"></label>' +
    (n !== null && n >= 0 ? '<p class="small st-days">' + (n === 0 ? 'C’est aujourd’hui : bon courage !' : 'Dans <b>' + n + ' jour' + (n > 1 ? 's' : '') + '</b>.') + '</p>' : '');
}

// the sheet opened from the pill and the home card
let rerenderFn = null;
export function setRerender(fn) { rerenderFn = fn; }
function sheetBody() {
  const s = study(), b = getBook(PK.book) || works()[0];
  return '<div class="cm-h"><b>' + icon('target') + ' Que prépares-tu ?</b><button type="button" class="icon-btn" data-st="close" aria-label="Fermer">' + icon('close') + '</button></div>' +
    (showAr() ? '<p class="st-ar" lang="ar">ماذا تحضّر؟</p>' : '') +
    modeCards(s.mode) +
    (s.mode === 'controle' ? '<div class="st-block st-in"><h3>' + icon('route') + ' Les chapitres de ton contrôle</h3>' +
      '<p class="small muted">Choisis pour chaque œuvre ce que ta classe a déjà vu. Miftah ne te proposera que ces chapitres : parcours, quiz, examens, révisions, jeux.</p>' +
      pickerHtml(b.id) + dateField(getBook(PK.book)) + '</div>' : '') +
    '<div class="st-block"><h3>' + icon('pin') + ' Les examens réels</h3>' + regionSeg() + '</div>' +
    '<div class="st-foot"><button type="button" class="btn btn-gold btn-lg" data-st="close">' + icon('check') + 'C’est noté</button></div>';
}
function removeSheet() {
  const m = document.getElementById('st-sheet');
  if (m) m.parentNode.removeChild(m);
  document.body.classList.remove('st-open');
}
export function openStudySheet(bookId) {
  removeSheet();
  PK.book = bookId || (getBook(store.settings().book) || works()[0]).id;
  RG.open = false;
  // the counts of real exams per region need every work's exams
  loadBooks(allBookIds()).then(function () { redrawSheet(); }, function () {});
  const m = document.createElement('div');
  m.className = 'cm-modal st-sheet';
  m.id = 'st-sheet';
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-modal', 'true');
  m.setAttribute('aria-label', 'Que prépares-tu ?');
  m.innerHTML = '<div class="cm-box st-box st-first">' + sheetBody() + '</div>';
  setTimeout(function () { const b = m.querySelector('.st-box'); if (b) b.classList.remove('st-first'); }, 900);
  document.body.appendChild(m);
  document.body.classList.add('st-open');
  dialogOpen(function () { removeSheet(); if (rerenderFn) rerenderFn(); });
  const first = m.querySelector('.st-mode.on');
  if (first) first.focus();
}
function closeSheet() { removeSheet(); dialogDone(); if (rerenderFn) rerenderFn(); }
// redraw in place; `from` = what changed, so only that part moves (the region indicator slides from its old place)
function redrawSheet(from) {
  const box = document.querySelector('#st-sheet .st-box');
  if (!box) return;
  const top = box.scrollTop, oldSeg = box.querySelector('.st-reg'), oldPos = oldSeg ? oldSeg.style.getPropertyValue('--pos') : null;
  box.innerHTML = sheetBody();
  box.scrollTop = top;
  const seg = box.querySelector('.st-reg');
  if (seg && oldPos !== null && oldPos !== seg.style.getPropertyValue('--pos')) {
    const to = seg.style.getPropertyValue('--pos');
    seg.style.setProperty('--pos', oldPos);
    void seg.offsetWidth;
    seg.style.setProperty('--pos', to);
  }
  if (from) { const el = box.querySelector(from); if (el) el.classList.add('pop'); }
}

// the pill next to the logo: what the student prepares, on every page
export function refreshPill() {
  const el = document.getElementById('mode-btn');
  if (!el) return;
  // a choice made offline or before this version reaches the server once
  const st = store.study();
  if (st && st.at && store.account() && sentAt() !== String(st.at)) tellServer();
  const s = study(), m = modeOf(s.mode), b = getBook(store.settings().book);
  const l = b ? scope(b.id) : null;
  el.innerHTML = icon(m.ico) + '<span class="mp-t">' + m.short + '</span>' + (l && b ? '<span class="mp-s">' + (b.unitLabel === 'Partie' ? 'P. ' : 'ch. ') + rangesText(l).replace(/ et /g, ', ').replace(/ à /g, '-') + '</span>' : '') + icon('chevron', 'mp-chev');
  el.setAttribute('aria-label', 'Je prépare : ' + m.fr + (l && b ? ', ' + scopeLabel(b) : '') + '. Changer');
  el.classList.toggle('ctrl', s.mode === 'controle');
}

// the home card: the choice, and in contrôle mode the chapters of each work
export function studyCard() {
  const s = study(), m = modeOf(s.mode);
  const seg = '<div class="seg st-hseg" role="group" aria-label="Je prépare">' + MODES.map(function (x) {
    return '<button type="button" data-st="mode" data-v="' + x.id + '" class="' + (x.id === s.mode ? 'on' : '') + '" aria-pressed="' + (x.id === s.mode) + '">' + icon(x.ico) + x.short + '</button>';
  }).join('') + '</div>';
  let body = '';
  if (s.mode === 'controle') {
    body = '<ul class="st-works">' + works().map(function (b) {
      const l = s.ch[b.id] || [], n = ctrlDays(b.id);
      return '<li><button type="button" class="st-w" data-st="open" data-b="' + b.id + '" style="--bk:' + b.color + '"><i class="st-w-dot"></i>' +
        '<span class="st-w-x"><b>' + esc(b.title) + '</b><small>' + (l.length ? scopeLabel(b, l) : 'Choisis tes ' + unit(b, true)) + (n !== null && n >= 0 ? ' · contrôle ' + (n === 0 ? 'aujourd’hui' : 'dans ' + n + ' j') : '') + '</small></span>' +
        '<span class="st-w-bar" aria-hidden="true">' + barHtml(b, l) + '</span>' + icon('chevron') + '</button></li>';
    }).join('') + '</ul>';
  } else {
    const r = focusRegion();
    body = '<p class="small st-hsub">' + m.sub + (r ? ' Examens réels : <b>' + (s.reg === 'mine' ? esc(r.fr) + ' seulement' : 'toutes les régions') + '</b>.' : '') + '</p>';
  }
  return '<section class="card st-home' + (s.mode === 'controle' ? ' ctrl' : '') + '"><div class="st-h-top"><span class="st-h-k">' + icon('target') + 'Je prépare</span>' + seg + '</div>' + body +
    '<button type="button" class="link-btn st-h-more" data-st="open">' + icon('gear') + (s.mode === 'controle' ? 'Changer mes chapitres, la date, la région' : 'Choisir ma région, passer en mode contrôle') + ' ›</button></section>';
}

// ---------------------------------------------------------------- clicks and fields of the study pieces
document.addEventListener('click', function (ev) {
  const el = ev.target.closest ? ev.target.closest('[data-st]') : null;
  if (!el) return;
  const a = el.getAttribute('data-st'), inSheet = !!document.getElementById('st-sheet');
  if (a === 'mode') {
    const v = el.getAttribute('data-v');
    if (v === mode()) return;
    setMode(v);
    if (v === 'controle' && !chosen(PK.book || store.settings().book).length) {
      const b = getBook(PK.book || store.settings().book) || works()[0], fr = furthestRead(b);
      if (fr) setScope(b.id, upto(fr));
    }
    toast(v === 'controle' ? 'Mode contrôle : Miftah suit les chapitres vus en classe.' : 'Mode examen régional : tout le programme.');
    if (inSheet) redrawSheet('.st-mode.on');
    else if (document.getElementById('wz-study')) { const w = document.getElementById('wz-study'); w.innerHTML = signupStudyInner(); }
    else if (v === 'controle') openStudySheet();
    else if (rerenderFn) rerenderFn();
  } else if (a === 'open') {
    openStudySheet(el.getAttribute('data-b') || null);
  } else if (a === 'close') {
    closeSheet();
  } else if (a === 'go') {
    ev.preventDefault();
    removeSheet(); dialogDone();
    location.hash = el.getAttribute('href');
  } else if (a === 'pbook') {
    PK.book = el.getAttribute('data-b');
    if (inSheet) redrawSheet(); else redrawPicker();
  } else if (a === 'phow') {
    PK.how = el.getAttribute('data-v') === 'pick' ? 'pick' : 'upto';
    redrawPicker();
  } else if (a === 'pquick') {
    const b = getBook(PK.book), v = el.getAttribute('data-v'), all = upto(b.chapters.length), half = Math.ceil(b.chapters.length / 2);
    setList(v === 'all' ? all : v === 'none' ? [] : v === 'read' ? upto(furthestRead(b)) : v === 'h1' ? upto(half) : all.slice(half), v === 'h2' ? half + 1 : 1);
  } else if (a === 'reg') {
    const v = el.getAttribute('data-v');
    if (v === 'mine' && !focusRegion()) { RG.open = true; if (inSheet) redrawSheet('.st-rgbox'); return; }
    setReg(v);
    if (inSheet) redrawSheet('.st-reg-note'); else if (rerenderFn) rerenderFn();
  } else if (a === 'rgopen') {
    RG.open = !RG.open;
    redrawSheet(RG.open ? null : '.st-rg-cur');
  } else if (a === 'rg') {
    setFocusRegion(el.getAttribute('data-v'));
    RG.open = false;
    const r = focusRegion();
    toast(r ? 'Examens réels : ' + r.fr + '.' : 'Région choisie.');
    if (inSheet) redrawSheet('.st-rg-cur'); else if (rerenderFn) rerenderFn();
  }
});
// a tile is a button: a click (or Enter / Space) that was not the end of a drag
document.addEventListener('click', function (ev) {
  const t = ev.target.closest ? ev.target.closest('.cp-t') : null;
  if (!t || Date.now() - PK.skip < 350) return;
  touchTile(+t.getAttribute('data-n'), !t.classList.contains('on'));
});
document.addEventListener('change', function (ev) {
  const el = ev.target;
  if (!el || el.getAttribute('data-st') !== 'date') return;
  setCtrlDate(el.getAttribute('data-b'), el.value);
  if (document.getElementById('st-sheet')) redrawSheet();
});
document.addEventListener('keydown', function (ev) {
  if (ev.key === 'Escape' && document.getElementById('st-sheet')) closeSheet();
});

// ---------------------------------------------------------------- the sign-up step (profile.js)
export function signupStudyInner() {
  const s = study();
  return modeCards(s.mode) +
    (s.mode === 'controle' ? '<div class="st-block st-in"><h2 class="st-wz-h">' + icon('route') + ' Où en est ta classe ?</h2>' +
      '<p class="small muted">Pour chaque œuvre, touche le dernier chapitre vu en classe. Tu pourras le changer à tout moment avec le bouton à côté du logo Miftah.</p>' +
      pickerHtml(PK.book || store.settings().book) + '</div>' : '');
}
export function signupStudy() { return '<div id="wz-study">' + signupStudyInner() + '</div>'; }
