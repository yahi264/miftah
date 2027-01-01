// Everything the student does is saved on their own phone (localStorage), and copied to their online account when
// they have one (sync.js). No account needed. If storage is unavailable (private mode), we keep it in memory.

const KEY = 'miftah:v1';

const DEFAULTS = {
  settings: { onboarded: false, translation: true, size: 'm', anim: true, sound: true, theme: 'auto', book: 'boite' },
  read: {},      // "boite:3" -> true
  quiz: {},      // "boite:3" -> { score, total }
  notes: {},     // "boite:3" | "general" -> text
  exams: {},     // "boite-1" -> { answers: { 0: "..." }, done, score, best, date }; "banque" -> answers by "examId#qi"
  badges: [],    // ids of badges already announced
  revision: null, // 7-day final revision: { start: "YYYY-MM-DD", order: [chapters], done: { 1: true } }
  words: {},     // "boite-3:0" -> { known, box (0 new … 5), due "YYYY-MM-DD", ok, ko }
  xp: 0,         // points earned in the word games
  streak: null,  // { last: "YYYY-MM-DD", days } consecutive days with a word session
  last: null,    // last chapter opened: { book, ch }
  work: null,    // last day the student studied ("YYYY-MM-DD"): no evening reminder that day (push.js)
  writings: {},  // production écrite: topic id -> [{ d: 'YYYY-MM-DD', s: note /10, di: discours /5, la: langue /5, w: words, src }]
  sid: null,     // anonymous random id of this phone, only used for the daily AI budget
  qstats: {},    // how the student does per question type: "figures" -> { n (answers marked), sum (0-1 each) }
  mistakes: {},  // language mistakes found by the AI: "faux|correct" -> { faux, correct, regle, regleAr, n (times), d (last), ok (right answers in drills) }
  chats: {},     // AI teacher conversations: "boite:3" -> [{ q, a }] (last 10)
  examRun: null, // exam in real conditions: { id, end (ms timestamp) }
  games: { rec: {}, n: 0 }, // Pause jeu (games.js): best score per game, games played
  study: null,   // what the student prepares (study.js): { mode: 'regional'|'controle', ch: { book: [chapters] }, reg: 'all'|'mine', date: { book: 'YYYY-MM-DD' }, at }
  mylessons: [], // lessons the student added from photos (mylessons.js): [{ cid, book, title, lesson, src, status, at }]
  devoirs: { cur: null, hist: [] }, // devoir surveillé (devoir.js): the paper being written, then the last 20 results
  install: null, // install card: 'hidden' when the student closed it
  profile: null, // the student's profile: { prenom, nom, avatar: { s, k, c }, region, ville, lycee, filiere, objectif, created, updated }
  account: null  // online account: { id, email, name, role, base (server version), synced (ms) }. null = this phone only
};

export const SCHEMA = 1; // version of the saved data, sent with every export and sync

let state = load();

function load() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return clone(DEFAULTS);
    const data = JSON.parse(raw);
    const merged = clone(DEFAULTS);
    Object.keys(merged).forEach(function (k) {
      if (data[k] !== undefined) {
        merged[k] = (k === 'settings') ? Object.assign(merged.settings, data.settings) : data[k];
      }
    });
    return merged;
  } catch (e) {
    return clone(DEFAULTS);
  }
}

function clone(o) { return JSON.parse(JSON.stringify(o)); }

let onSaveFn = null, quietDepth = 0;
function save() {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  if (onSaveFn && !quietDepth) onSaveFn();
}
// sync.js listens to every change (to send it to the account a few seconds later)
export function onSave(fn) { onSaveFn = fn; }
// changes made by the sync itself are not sent back
export function quiet(fn) { quietDepth++; try { return fn(); } finally { quietDepth--; } }

export function settings() { return state.settings; }
export function setSetting(key, value) { state.settings[key] = value; save(); }

export function isRead(book, ch) { return !!state.read[book + ':' + ch]; }
export function setRead(book, ch, value) {
  if (value) { state.read[book + ':' + ch] = true; state.work = today(); } else delete state.read[book + ':' + ch];
  save();
}
export function readCount(book, total) {
  let n = 0;
  for (let i = 1; i <= total; i++) if (state.read[book + ':' + i]) n++;
  return n;
}

export function quizResult(book, ch) { return state.quiz[book + ':' + ch] || null; }
export function setQuizResult(book, ch, score, total) {
  const prev = state.quiz[book + ':' + ch];
  // keep the best score
  if (!prev || score >= prev.score) state.quiz[book + ':' + ch] = { score: score, total: total };
  state.work = today();
  save();
}

export function note(key) { return state.notes[key] || ''; }
export function setNote(key, text) {
  if (text && text.trim()) state.notes[key] = text; else delete state.notes[key];
  save();
}
export function allNotes() { return state.notes; }

export function examState(id) { return state.exams[id] || { answers: {} }; }
export function setExamAnswer(id, qid, text) {
  const ex = state.exams[id] || { answers: {} };
  ex.answers[qid] = text;
  state.exams[id] = ex;
  state.work = today();
  save();
}

// Finished exams: { done: true, score, date, best } kept with the answers.
export function examDone(id) {
  const ex = state.exams[id];
  return ex && ex.done ? ex : null;
}
export function setExamDone(id, score) {
  const ex = state.exams[id] || { answers: {} };
  ex.done = true;
  ex.score = score;
  ex.best = Math.max(score, ex.best || 0);
  ex.date = new Date().toISOString().slice(0, 10);
  state.exams[id] = ex;
  state.work = today();
  save();
}
// Start again: clear the answers but keep the best score.
export function restartExam(id) {
  const ex = state.exams[id];
  if (!ex) return;
  state.exams[id] = { answers: {}, best: ex.best || ex.score || 0, attempts: (ex.attempts || 0) + (ex.done ? 1 : 0) };
  save();
}
export function examStatus(id) {
  const ex = state.exams[id];
  if (!ex) return 'todo';
  if (ex.done) return 'done';
  if (ex.best) return 'done';
  const a = ex.answers || {};
  for (const k in a) if (a[k] && String(a[k]).trim()) return 'started';
  return 'todo';
}

// Badges already shown to the student (so each one is announced once).
export function seenBadges() { return state.badges; }
export function markBadgesSeen(ids) {
  ids.forEach(function (id) { if (state.badges.indexOf(id) === -1) state.badges.push(id); });
  save();
}

// 7-day final revision plan.
export function revision() { return state.revision; }
export function startRevision(order, book) {
  state.revision = { start: new Date().toISOString().slice(0, 10), order: order, book: book || 'boite', done: {} };
  save();
}
export function setRevisionDay(day, value) {
  if (!state.revision) return;
  if (value) state.revision.done[day] = true; else delete state.revision.done[day];
  save();
}
export function resetRevision() { state.revision = null; save(); }

// ---------------------------------------------------------------- words (spaced repetition, Leitner boxes)
const INTERVAL = [0, 1, 2, 4, 8, 16]; // days before the next review, per box

export function today() { return dayStr(new Date()); }
function dayStr(d) {
  const m = d.getMonth() + 1, j = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (j < 10 ? '0' : '') + j;
}
function inDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); }

export function word(id) { return state.words[id] || null; }
export function wordIds() { return Object.keys(state.words); }
export function setKnown(id, value) {
  const w = state.words[id] || { box: 0, ok: 0, ko: 0 };
  w.known = !!value;
  if (value) { w.box = 5; w.due = inDays(INTERVAL[5]); } else { w.box = 0; w.due = null; }
  state.words[id] = w;
  save();
}
// result of one word at the end of a game: correct every time, or not
export function recordWord(id, correct) {
  const w = state.words[id] || { box: 0, ok: 0, ko: 0, known: false };
  if (correct) { w.ok++; w.box = Math.min(5, w.box + 1); } else { w.ko++; w.box = 1; }
  w.due = inDays(INTERVAL[w.box]);
  state.words[id] = w;
  save();
}
export function addXp(n) {
  state.xp = (state.xp || 0) + n;
  const t = today();
  state.work = t;
  const s = state.streak;
  if (!s) state.streak = { last: t, days: 1 };
  else if (s.last !== t) state.streak = { last: t, days: s.last === inDays(-1) ? s.days + 1 : 1 };
  save();
}
export function xp() { return state.xp || 0; }
// current streak (0 if the last session was before yesterday)
export function streak() {
  const s = state.streak;
  if (!s) return 0;
  return s.last === today() || s.last === inDays(-1) ? s.days : 0;
}
// last day of study: word game, chapter read, quiz, exam answer, writing (streak.last for data saved before this field)
export function lastWork() {
  const a = state.work || '', b = (state.streak && state.streak.last) || '';
  return (a > b ? a : b) || null;
}
export function playedToday() { return !!(state.streak && state.streak.last === today()); }

export function writings(id) { return state.writings[id] || []; }
export function allWritings() { return state.writings; }
export function addWriting(id, rec) {
  const list = state.writings[id] || (state.writings[id] = []);
  list.push(Object.assign({ d: today() }, rec));
  state.work = today();
  if (list.length > 20) list.splice(0, list.length - 20);
  save();
}

export function setLast(book, ch) { state.last = { book: book, ch: ch }; save(); }
export function last() { return state.last; }

export function resetAll() {
  const keepSettings = state.settings, keepSid = state.sid, keepProfile = state.profile, keepAccount = state.account;
  state = clone(DEFAULTS);
  state.settings = keepSettings;
  state.sid = keepSid; // the daily AI budget follows the phone, not its data
  state.profile = keepProfile; // "erase my progress" keeps who the student is
  state.account = keepAccount;
  save();
}

// signing out of a shared phone: everything goes (it stays in the account), except the display settings
export function wipeLocal() {
  const keepSettings = state.settings, keepSid = state.sid;
  state = clone(DEFAULTS);
  state.settings = keepSettings;
  state.sid = keepSid;
  save();
}

// ---- anonymous id for the daily AI budget (no account, no personal data)
export function studentId() {
  if (!state.sid) {
    let s = '';
    const abc = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const rnd = window.crypto && window.crypto.getRandomValues ? window.crypto.getRandomValues(new Uint8Array(20)) : null;
    for (let i = 0; i < 20; i++) s += abc.charAt((rnd ? rnd[i] : Math.floor(Math.random() * 256)) % abc.length);
    state.sid = s;
    save();
  }
  return state.sid;
}

// ---- language mistakes collected from AI corrections
function mkey(e) { return (e.faux + '|' + e.correct).toLowerCase(); }
// ---- results per question type (figures, champ lexical…), from corrections and self-assessment
export function recordQType(type, ratio) {
  if (!type || typeof ratio !== 'number' || !isFinite(ratio)) return;
  const s = state.qstats[type] || { n: 0, sum: 0 };
  s.n++; s.sum += Math.max(0, Math.min(1, ratio)); s.d = today();
  state.qstats[type] = s;
  state.work = today();
  save();
}
export function qstats() { return state.qstats || {}; }

export function addMistakes(list) {
  (list || []).forEach(function (e) {
    if (!e || !e.faux || !e.correct || e.faux.toLowerCase() === e.correct.toLowerCase()) return;
    const k = mkey(e);
    const m = state.mistakes[k] || { faux: e.faux, correct: e.correct, regle: e.regle || '', n: 0, ok: 0 };
    m.n++; m.d = today(); if (e.regle) m.regle = e.regle; if (e.regleAr) m.regleAr = e.regleAr;
    m.ok = Math.max(0, (m.ok || 0) - 1); // made again: not mastered yet
    state.mistakes[k] = m;
  });
  const keys = Object.keys(state.mistakes);
  if (keys.length > 80) {
    keys.sort(function (a, b) { return (state.mistakes[a].d || '') < (state.mistakes[b].d || '') ? -1 : 1; });
    keys.slice(0, keys.length - 80).forEach(function (k) { delete state.mistakes[k]; });
  }
  save();
}
export function mistakes() {
  return Object.keys(state.mistakes).map(function (k) { return Object.assign({ key: k }, state.mistakes[k]); });
}
export function markMistake(key, right) {
  const m = state.mistakes[key];
  if (!m) return;
  m.ok = right ? (m.ok || 0) + 1 : 0;
  save();
}
export function removeMistake(key) { delete state.mistakes[key]; save(); }

// ---- AI teacher conversation per chapter
export function chat(key) { return state.chats[key] || []; }
export function addChat(key, q, a) {
  const list = state.chats[key] || (state.chats[key] = []);
  list.push({ q: q, a: a });
  if (list.length > 10) list.splice(0, list.length - 10);
  save();
}
export function clearChat(key) { delete state.chats[key]; save(); }

// ---- exam in real conditions (survives a reload) and its report
export function examRun() { return state.examRun; }
export function setExamRun(run) { state.examRun = run; save(); }
export function setExamReport(id, report) {
  const ex = state.exams[id] || { answers: {} };
  ex.report = report;
  state.exams[id] = ex;
  save();
}

// devoir surveillé: cur = { id, book, from, to, dur, sup, passage, qs, w, answers, start, end, report }, hist = [{ id, d, book, from, to, sup, total, et, ec }]
function dv() { if (!state.devoirs || typeof state.devoirs !== 'object') state.devoirs = { cur: null, hist: [] }; if (!Array.isArray(state.devoirs.hist)) state.devoirs.hist = []; return state.devoirs; }
export function devoir() { return dv().cur; }
export function setDevoir(d) { dv().cur = d; save(); }
export function devoirHistory() { return dv().hist; }
export function addDevoirResult(r) { const d = dv(); d.hist = d.hist.filter(function (x) { return x.id !== r.id; }).concat([r]).slice(-20); save(); }

// Pause jeu: records per game ('qui', 'sprint', 'figures'); returns true for a new record
function gm() { if (!state.games || typeof state.games !== 'object') state.games = { rec: {}, n: 0 }; if (!state.games.rec || typeof state.games.rec !== 'object') state.games.rec = {}; return state.games; }
export function gameRecord(id) { const r = gm().rec[id]; return typeof r === 'number' && isFinite(r) ? r : 0; }
export function addGameScore(id, score) {
  const g = gm(), best = gameRecord(id) < score;
  if (best) g.rec[id] = score;
  g.n = (+g.n || 0) + 1;
  save();
  return best;
}

export function installState() { return state.install; }
export function setInstallState(v) { state.install = v; save(); }


// ---- what the student prepares, and the lessons they added (study.js, mylessons.js)
export function study() { return state.study && typeof state.study === 'object' && !Array.isArray(state.study) ? state.study : null; }
export function setStudy(s) { state.study = Object.assign({}, s, { at: Date.now() }); save(); return state.study; }
export function myLessons() { return Array.isArray(state.mylessons) ? state.mylessons : []; }
export function setMyLessons(list, keepDay) { state.mylessons = list.slice(-40); if (!keepDay) state.work = today(); save(); }

// ---- profile (kept on this phone until the online accounts exist)
export function profile() { return state.profile; }
export function setProfile(p) {
  const now = new Date().toISOString();
  state.profile = Object.assign({}, state.profile || { created: now }, p, { updated: now });
  save();
  return state.profile;
}
export function account() { return state.account; }
export function setAccount(a) { state.account = a; save(); }

// ---- the whole progress as one object: backup file today, what the server will store tomorrow
const SYNC_KEYS = ['settings', 'read', 'quiz', 'notes', 'exams', 'badges', 'revision', 'words', 'xp', 'streak', 'last', 'writings', 'mistakes', 'qstats', 'profile', 'devoirs', 'games', 'study', 'mylessons'];
export function exportData() {
  const out = { app: 'miftah', schema: SCHEMA, exported: new Date().toISOString() };
  SYNC_KEYS.forEach(function (k) { out[k] = clone(state[k] === undefined ? null : state[k]); });
  return out;
}
// a backup value must have the shape of the default (object, list or number); null defaults accept objects
function sameType(def, v) {
  if (Array.isArray(def)) return Array.isArray(v);
  if (typeof def === 'number') return typeof v === 'number' && isFinite(v);
  return typeof v === 'object' && !Array.isArray(v);
}
// replaces this phone's progress with a backup; returns false if the file is not a Miftah backup
export function importData(data) {
  if (!data || data.app !== 'miftah' || typeof data.schema !== 'number' || data.schema > SCHEMA) return false;
  const next = clone(DEFAULTS);
  Object.keys(next).forEach(function (k) {
    if (SYNC_KEYS.indexOf(k) !== -1 && data[k] !== undefined && data[k] !== null && sameType(next[k], data[k])) {
      next[k] = k === 'settings' ? Object.assign(next.settings, data.settings) : clone(data[k]);
    } else if (SYNC_KEYS.indexOf(k) === -1) next[k] = state[k]; // keep this phone's own keys (sid, install, account…)
  });
  next.settings.onboarded = true;
  state = next;
  save();
  return true;
}
