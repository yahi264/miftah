// Loads the content of one work only when it is opened (chapters, mock and real exams, extras).
// At start the app has only the light index (index.js): titles for the menus and the journey.
// The service worker caches each file the first time it is downloaded, so an opened work also works offline.

import { BOOKS, getBook } from './books.js';
import { addExams } from './exams.js';

// what the reader and the chapter page of La Boîte need besides the chapters
export const EXTRA = { details: {}, recit: {} };

// real exams of 2024-2026 (exams-reels-c.js): each work keeps its own
function mine(list, id) { return list.filter(function (e) { return e.book === id || e.alsoBook === id; }); }

const PACKS = {
  boite: function () {
    return Promise.all([import('./boite-chapters-a.js'), import('./boite-chapters-b.js'), import('./exams-blancs-a.js'),
      import('./exams-blancs-b.js'), import('./exams-reels.js'), import('./boite-details.js'), import('./boite-recit-a.js'), import('./boite-recit-b.js'), import('./boite-plus.js'), import('./exams-reels-c.js'), import('./boite-faits.js')])
      .then(function (m) {
        return { chapters: m[0].default.concat(m[1].default), plus: m[8].default, faits: m[10].default, blancs: m[2].BLANCS_A.concat(m[3].BLANCS_B), reels: m[4].REAL_EXAMS.concat(mine(m[9].REAL_EXAMS_C, 'boite')),
          extra: { details: m[5].default, recit: Object.assign({}, m[6].default, m[7].default) } };
      });
  },
  'dernier-jour': function () {
    return Promise.all([import('./dernier-chapters-a.js'), import('./dernier-chapters-b.js'), import('./dernier-chapters-c.js'),
      import('./exams-dernier.js'), import('./exams-reels-b.js'), import('./dernier-plus.js'), import('./exams-reels-c.js'), import('./dernier-faits.js')])
      .then(function (m) { return { chapters: m[0].default.concat(m[1].default, m[2].default), plus: m[5].default, faits: m[7].default, blancs: m[3].BLANCS_DJ, reels: m[4].REAL_EXAMS_B.concat(mine(m[6].REAL_EXAMS_C, 'dernier-jour')) }; });
  },
  antigone: function () {
    return Promise.all([import('./antigone-a.js'), import('./antigone-b.js'), import('./exams-antigone.js'), import('./exams-reels-b.js'), import('./antigone-plus.js'), import('./exams-reels-c.js'), import('./antigone-faits.js')])
      .then(function (m) { return { chapters: m[0].default.concat(m[1].default), plus: m[4].default, faits: m[6].default, blancs: m[2].BLANCS_AN, reels: m[3].REAL_EXAMS_B.concat(mine(m[5].REAL_EXAMS_C, 'antigone')) }; });
  }
};

const loaded = {};
const pending = {};
const listeners = [];

export function isLoaded(id) { return !!loaded[id] || !PACKS[id]; }
export function onLoaded(fn) { listeners.push(fn); }

export function loadBook(id) {
  const b = getBook(id);
  if (!b || isLoaded(id)) return Promise.resolve();
  if (pending[id]) return pending[id];
  pending[id] = PACKS[id]().then(function (p) {
    // merged into the light chapter objects already in BOOKS
    p.chapters.forEach(function (c, i) {
      if (b.chapters[i]) Object.assign(b.chapters[i], c);
      else b.chapters.push(c);
    });
    // more words (levels 2 and 3) and more exam-type questions, per chapter (files *-plus.js)
    if (p.plus) b.chapters.forEach(function (c) {
      const x = p.plus[c.n];
      if (!x) return;
      c.vocabPlus = (x.vocab || []).concat((x.v || []).map(function (a) { return { w: a[0], d: a[1], a: a[2], lv: a[3] }; }));
      c.questionsPlus = (x.questions || []).concat((x.q || []).map(function (a) { return { q: a[0], pts: a[1], keys: a[2], model: a[3] }; }));
    });
    // « Les détails à retenir » of each chapter (files *-faits.js): [fr, ar] pairs
    if (p.faits) b.chapters.forEach(function (c) { if (p.faits[c.n]) c.faits = p.faits[c.n]; });
    addExams(p.reels, 'reel');
    addExams(p.blancs, 'blanc');
    if (p.extra) Object.keys(p.extra).forEach(function (k) { EXTRA[k] = p.extra[k]; });
    loaded[id] = true;
    delete pending[id];
    listeners.forEach(function (fn) { fn(id); });
  }, function (err) {
    delete pending[id]; // offline or a missing file: the next visit tries again
    throw err;
  });
  return pending[id];
}

export function loadBooks(ids) { return Promise.all(ids.map(loadBook)); }
export function allBookIds() { return BOOKS.filter(function (b) { return b.available; }).map(function (b) { return b.id; }); }
