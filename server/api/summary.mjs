// What a teacher or the admin sees of a student: numbers worked out from the synced progress.
// Never the private notes, AI chats or the photo: only the work done.

const BOOKS = ['boite', 'dernier-jour', 'antigone'];

function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }

export function summarize(data) {
  const d = obj(data);
  const read = obj(d.read), exams = obj(d.exams), words = obj(d.words), writings = obj(d.writings);
  const chapters = {};
  BOOKS.forEach(function (b) { chapters[b] = 0; });
  let lessons = 0;
  Object.keys(read).forEach(function (k) {
    if (!read[k]) return;
    const b = k.split(':')[0];
    if (b === 'cours') lessons++;
    else if (chapters[b] !== undefined) chapters[b]++;
  });
  let examsDone = 0, examSum = 0;
  Object.keys(exams).forEach(function (k) {
    const e = obj(exams[k]);
    if (k === 'banque' || !(e.done || e.best)) return;
    examsDone++; examSum += Math.max(num(e.best), num(e.score));
  });
  let learned = 0;
  Object.keys(words).forEach(function (k) { const w = obj(words[k]); if (w.known || num(w.box) >= 3) learned++; });
  let essays = 0, essaySum = 0;
  Object.keys(writings).forEach(function (k) {
    (Array.isArray(writings[k]) ? writings[k] : []).forEach(function (w) { essays++; essaySum += num(obj(w).s); });
  });
  const st = obj(d.streak), p = obj(d.profile);
  return {
    chapters: chapters,
    lessons: lessons,
    exams: examsDone,
    examAvg: examsDone ? Math.round(examSum / examsDone * 10) / 10 : null,
    words: learned,
    xp: num(d.xp),
    streak: typeof st.last === 'string' ? { last: st.last.slice(0, 10), days: num(st.days) } : null,
    essays: essays,
    essayAvg: essays ? Math.round(essaySum / essays * 10) / 10 : null,
    profile: {
      prenom: typeof p.prenom === 'string' ? p.prenom.slice(0, 30) : '',
      region: typeof p.region === 'string' ? p.region.slice(0, 20) : '',
      lycee: typeof p.lycee === 'string' ? p.lycee.slice(0, 60) : '',
      filiere: typeof p.filiere === 'string' ? p.filiere.slice(0, 20) : '',
      objectif: num(p.objectif) || null,
      avatar: p.avatar && typeof p.avatar === 'object' ? p.avatar : null
    }
  };
}

// is a homework done, judged from the student's own progress?
export function assignmentDone(a, data) {
  const d = obj(data);
  if (a.kind === 'chapitre') return !!obj(d.read)[a.ref];
  if (a.kind === 'lecon') return !!obj(d.read)['cours:' + a.ref];
  if (a.kind === 'examen') { const e = obj(obj(d.exams)[a.ref]); return !!(e.done || e.best); }
  if (a.kind === 'ecrit') { const w = obj(d.writings)[a.ref]; return Array.isArray(w) && w.length > 0; }
  return null; // "autre": the teacher checks it by hand
}
