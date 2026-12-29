// All exams, filled work by work when a work is opened (data/load.js calls addExams).
// Mock exams: exams-blancs-a.js (1-4) and exams-blancs-b.js (5-12) on La Boîte, exams-dernier.js, exams-antigone.js.
// Real past exams: exams-reels.js (La Boîte), exams-reels-b.js (Le Dernier Jour and Antigone), exams-reels-c.js (2023-2026, all works).
// The arrays keep their identity: modules that imported them see the new exams.

const ORDER = ['boite', 'dernier-jour', 'antigone'];
const byId = {};
const blancsByBook = {};

// Real exams first (newest first), then mock exams work by work, in order.
export const REELS = [];
export const BLANCS = [];
export const EXAMS = [];

export function addExams(list, type) {
  (list || []).forEach(function (e) {
    if (byId[e.id]) return;
    if (type === 'blanc') e.type = 'blanc';
    byId[e.id] = e;
    if (e.type === 'reel') REELS.push(e);
    else (blancsByBook[e.book] = blancsByBook[e.book] || []).push(e);
  });
  REELS.sort(function (a, b) { return b.year - a.year || (a.id < b.id ? -1 : 1); });
  BLANCS.length = 0;
  ORDER.forEach(function (id) { (blancsByBook[id] || []).forEach(function (e) { BLANCS.push(e); }); });
  EXAMS.length = 0;
  REELS.concat(BLANCS).forEach(function (e) { EXAMS.push(e); });
}

// "Examen régional · Drâa-Tafilalet 2022" or "Examen blanc 3"
export function examLabel(e) {
  return e.type === 'reel' ? 'Examen régional · ' + e.region + ' ' + e.year : 'Examen blanc ' + e.num + (e.book === 'dernier-jour' ? ' · Dernier Jour' : e.book === 'antigone' ? ' · Antigone' : '');
}

export function getExam(id) {
  for (let i = 0; i < EXAMS.length; i++) if (EXAMS[i].id === id) return EXAMS[i];
  return null;
}
