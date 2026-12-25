// Loads the content of one work only when it is opened (chapters, mock and real exams, extras).
// At start the app has only the light index (index.js): titles for the menus and the journey.
// The service worker caches each file the first time it is downloaded, so an opened work also works offline.

import { BOOKS, getBook } from './books.js';
import { addExams } from './exams.js';

// what the reader and the chapter page of La Boîte need besides the chapters
export const EXTRA = { details: {}, recit: {} };

const PACKS = {
  boite: function () {
    return Promise.all([import('./boite-chapters-a.js'), import('./boite-chapters-b.js'), import('./exams-blancs-a.js'),
      import('./exams-blancs-b.js'), import('./exams-reels.js'), import('./boite-details.js'), import('./boite-recit-a.js'), import('./boite-recit-b.js')])
      .then(function (m) {
        return { chapters: m[0].default.concat(m[1].default), blancs: m[2].BLANCS_A.concat(m[3].BLANCS_B), reels: m[4].REAL_EXAMS,
          extra: { details: m[5].default, recit: Object.assign({}, m[6].default, m[7].default) } };
      });
  },
  'dernier-jour': function () {
    return Promise.all([import('./dernier-chapters-a.js'), import('./dernier-chapters-b.js'), import('./dernier-chapters-c.js'),
      import('./exams-dernier.js'), import('./exams-reels-b.js')])
      .then(function (m) { return { chapters: m[0].default.concat(m[1].default, m[2].default), blancs: m[3].BLANCS_DJ, reels: m[4].REAL_EXAMS_B }; });
  },
  antigone: function () {
    return Promise.all([import('./antigone-a.js'), import('./antigone-b.js'), import('./exams-antigone.js'), import('./exams-reels-b.js')])
      .then(function (m) { return { chapters: m[0].default.concat(m[1].default), blancs: m[2].BLANCS_AN, reels: m[3].REAL_EXAMS_B }; });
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
