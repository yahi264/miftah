// Student progress computed from what is saved on the phone: mastery level per chapter,
// badges, and the question types used by the question bank and the 7-day revision.

import * as store from './store.js';
import { EXAMS, REELS } from './data/exams.js';
import { LESSONS } from './data/lessons.js';
import { globalStats } from './wordgame.js';

// ---------------------------------------------------------------- mastery (Khan Academy style, 4 levels)
export const LEVELS = [
  { name: 'À découvrir', ar: 'لم يكتشف بعد' },
  { name: 'Découvert', ar: 'مكتشف' },
  { name: 'Compris', ar: 'مفهوم' },
  { name: 'Solide', ar: 'متين' },
  { name: 'Maîtrisé', ar: 'متقن' }
];

function examsOf(book, n) {
  return EXAMS.filter(function (e) { return e.book === book && e.extrait.chapter === n; });
}

// Best finished-exam mark (/20) on this chapter, or -1.
function bestExam(book, n) {
  let best = -1;
  examsOf(book, n).forEach(function (e) {
    if (store.examStatus(e.id) === 'done') {
      const ex = store.examState(e.id);
      best = Math.max(best, ex.best || ex.score || 0);
    }
  });
  // a devoir surveillé whose text came from this chapter counts too
  store.devoirHistory().forEach(function (d) { if (d.book === book && d.sup === n && typeof d.total === 'number') best = Math.max(best, d.total); });
  return best;
}

export function mastery(book, n) {
  const read = store.isRead(book, n);
  const q = store.quizResult(book, n);
  const pct = q && q.total ? q.score / q.total : -1;
  const exam = bestExam(book, n);
  const started = examsOf(book, n).some(function (e) { return store.examStatus(e.id) !== 'todo'; });

  let level = 0;
  if (read || q || started) level = 1;
  if (level >= 1 && pct >= 0.5) level = 2;
  if (level >= 2 && pct >= 0.8) level = 3;
  if (level >= 3 && exam >= 10) level = 4;

  const tips = [
    'Lis le chapitre et marque-le comme lu.',
    'Fais le quiz du chapitre et obtiens au moins la moitié des points.',
    'Refais le quiz pour atteindre 80 %.',
    'Termine un examen ou un devoir surveillé sur ce chapitre avec au moins 10/20.',
    'Bravo, ce chapitre est maîtrisé. Garde-le en tête avec la révision finale.'
  ];
  return { level: level, name: LEVELS[level].name, ar: LEVELS[level].ar, tip: tips[level], quiz: q, exam: exam, exams: examsOf(book, n).length };
}

// Four small pips: filled up to the level.
export function pips(level, cls) {
  let h = '<span class="pips' + (cls ? ' ' + cls : '') + '" aria-hidden="true">';
  for (let i = 1; i <= 4; i++) h += '<i class="' + (i <= level ? 'on l' + level : '') + '"></i>';
  return h + '</span>';
}

export function masteryCount(book, total, min) {
  let n = 0;
  for (let i = 1; i <= total; i++) if (mastery(book, i).level >= min) n++;
  return n;
}

// ---------------------------------------------------------------- question types (question bank)
export const QTYPES = [
  { id: 'figures', name: 'Figures de style', ico: 'palette', test: /figure|comparaison|métaphore|hyperbole|personnification|énumération|anaphore/i,
    tip: 'Donne toujours le nom de la figure ET son effet. « Comme » = comparaison ; sans outil = métaphore ; exagération = hyperbole.' },
  { id: 'lexique', name: 'Champ lexical', ico: 'layers', test: /champ lexical/i,
    tip: 'Recopie les mots exacts du texte, entre guillemets, autant que demandé.' },
  { id: 'langue', name: 'Langue et grammaire', ico: 'type', test: /discours (in)?direct|subordonn|pronom|proposition|discours rapporté/i,
    tip: 'Discours indirect : verbe introducteur + que / si, changement des pronoms et des temps (présent → imparfait, passé composé → plus-que-parfait).' },
  { id: 'oeuvre', name: 'L’œuvre et l’auteur', ico: 'book', test: /tableau|auteur|titre de l|genre|siècle|est-il né|est un écrivain|de quelle œuvre|recopiez et complétez/i,
    tip: 'Apprends par cœur la fiche : La Boîte à merveilles, Ahmed Sefrioui (né à Fès en 1915, mort en 2004), roman autobiographique, 1954, XXe siècle. Le Dernier Jour d’un condamné, Victor Hugo (1802-1885), roman à thèse, 1829, XIXe siècle, romantisme.' },
  { id: 'opinion', name: 'Ton avis', ico: 'chat', test: /votre avis|ton avis|pensez-vous|en pensez|selon vous|auriez-vous|aimeriez|êtes-vous d|a-t-il raison|a-t-elle raison|ont-ils raison|si votre voisin|vous semble|partagez-vous|faut-il/i,
    tip: 'Prends position (oui / non, à mon avis…), puis justifie par un argument et un exemple, en deux ou trois phrases.' },
  { id: 'vraifaux', name: 'Vrai/faux et choix', ico: 'check-circle', test: /vrai ou faux|choisissez|bonne réponse|reliez|recopiez la bonne/i,
    tip: 'Pour un « faux », corrige la phrase ou justifie avec un passage du texte.' },
  { id: 'situer', name: 'Situer le passage', ico: 'route', test: /situe|chronolog|ordre|avant le texte|suite de l|se passera|lesquels se sont passés/i,
    tip: 'Dis ce qui se passe juste avant le passage, ce qu’il raconte, et ce qui vient après.' },
  { id: 'comprehension', name: 'Compréhension', ico: 'search', test: /./,
    tip: 'Réponds par une phrase complète qui reprend les mots de la question, puis justifie par le texte.' }
];

export function qtype(q) {
  for (let i = 0; i < QTYPES.length; i++) if (QTYPES[i].test.test(q.q)) return QTYPES[i].id;
  return 'comprehension';
}

export function getQType(id) {
  for (let i = 0; i < QTYPES.length; i++) if (QTYPES[i].id === id) return QTYPES[i];
  return null;
}

// All exam questions of one type: [{ exam, qi, q }]
// keep(e): an optional filter (study.js examShown: the chapters of the contrôle, the student's region)
export function bankQuestions(type, keep) {
  const out = [];
  EXAMS.forEach(function (e) {
    if (keep && !keep(e)) return;
    e.questions.forEach(function (q, qi) { if (qtype(q) === type) out.push({ exam: e, qi: qi, q: q }); });
  });
  return out;
}

export function bankCounts(keep) {
  const c = {};
  QTYPES.forEach(function (t) { c[t.id] = 0; });
  EXAMS.forEach(function (e) { if (keep && !keep(e)) return; e.questions.forEach(function (q) { c[qtype(q)]++; }); });
  return c;
}

function bankAnswered() {
  const a = store.examState('banque').answers || {};
  let n = 0;
  for (const k in a) if (a[k] && String(a[k]).trim()) n++;
  return n;
}

// ---------------------------------------------------------------- badges
export function badges(book, total) {
  const read = store.readCount(book, total);
  let perfect = false;
  for (let i = 1; i <= total; i++) { const q = store.quizResult(book, i); if (q && q.total && q.score === q.total) perfect = true; }
  let examsDone = 0, reelsDone = 0, top = 0;
  EXAMS.forEach(function (e) {
    if (store.examStatus(e.id) === 'done') {
      examsDone++;
      if (e.type === 'reel') reelsDone++;
      const ex = store.examState(e.id);
      top = Math.max(top, ex.best || ex.score || 0);
    }
  });
  const mastered = masteryCount(book, total, 4);
  let lessons = 0;
  LESSONS.forEach(function (l) { if (store.isRead('cours', l.id)) lessons++; });
  const rev = store.revision();
  let revDays = 0;
  if (rev) for (let d = 1; d <= 7; d++) if (rev.done[d]) revDays++;
  const bank = bankAnswered();

  // La Boîte à merveilles keeps its old ids; the badges of another work start with its id
  const pre = book === 'boite' ? '' : book + ':';
  const own = { 'lecture-1': 1, 'lecture-6': 1, 'lecture-12': 1, 'quiz-parfait': 1, 'maitrise-1': 1, 'maitrise-12': 1 };
  const short = book === 'boite' ? '' : book === 'dernier-jour' ? ' (Dernier Jour)' : book === 'antigone' ? ' (Antigone)' : '';
  function b(id, ico, title, desc, cur, goal) {
    return { id: (own[id] ? pre : '') + id, ico: ico, title: title + (own[id] ? short : ''), desc: desc, cur: Math.min(cur, goal), goal: goal, earned: goal > 0 && cur >= goal };
  }
  const play = book === 'antigone', unit = play ? 'parties' : 'chapitres';
  return [
    b('lecture-1', 'book-open', 'Premiers pas', play ? 'Lire une première partie' : 'Lire un premier chapitre', read, 1),
    b('lecture-6', 'book-open', 'À mi-chemin', 'Lire ' + Math.ceil(total / 2) + ' ' + unit, read, Math.ceil(total / 2)),
    b('lecture-12', 'library', play ? 'Pièce terminée' : 'Roman terminé', 'Lire les ' + total + ' ' + unit, read, total),
    b('mots-10', 'type', 'Vocabulaire riche', 'Acquérir 10 mots (connus ou mémorisés)', globalStats().done, 10),
    b('serie-3', 'flame', 'En feu', 'Jouer aux mots 3 jours de suite', store.streak(), 3),
    b('quiz-parfait', 'star', 'Sans faute', 'Réussir un quiz sans aucune erreur', perfect ? 1 : 0, 1),
    b('cours-5', 'cap', 'Bon élève', 'Terminer 5 leçons du cours', lessons, 5),
    b('banque-10', 'layers', 'Entraînement ciblé', 'Répondre à 10 questions de la banque', bank, 10),
    b('examen-1', 'exam', 'Premier examen', 'Terminer un examen', examsDone, 1),
    b('reels-5', 'calendar', 'Comme le jour J', 'Terminer 5 examens régionaux réels', reelsDone, 5),
    b('reels-tous', 'trophy', 'Toutes les régions', 'Terminer les ' + REELS.length + ' examens réels', reelsDone, REELS.length),
    b('note-15', 'flame', 'Excellente note', 'Obtenir au moins 15/20 à un examen', top >= 15 ? 1 : 0, 1),
    b('maitrise-1', 'target', play ? 'Première partie maîtrisée' : 'Premier chapitre maîtrisé', 'Atteindre le niveau « Maîtrisé » sur ' + (play ? 'une partie' : 'un chapitre'), mastered, 1),
    b('maitrise-12', 'key', play ? 'Maître de la pièce' : 'Maître du roman', 'Maîtriser les ' + total + ' ' + unit, mastered, total),
    b('revision', 'medal', 'Prêt pour l’examen', 'Finir les 7 jours de la révision finale', revDays, 7)
  ];
}

// Badges earned since last time: announce them once.
export function newBadges(book, total) {
  const seen = store.seenBadges();
  const fresh = badges(book, total).filter(function (x) { return x.earned && seen.indexOf(x.id) === -1; });
  if (fresh.length) store.markBadgesSeen(fresh.map(function (x) { return x.id; }));
  return fresh;
}
