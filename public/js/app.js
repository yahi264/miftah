// Miftah — single-page app. Routes use the URL hash so it works on any static host.
import { BOOKS, getBook } from './data/books.js';
import { EXTRA, loadBooks, isLoaded, onLoaded, allBookIds } from './data/load.js';
import { EXAM_BOOK } from './data/index.js';
import { initAssistant, refreshAssistant } from './assistant.js';
import { charMap, bindCharMap } from './charmap.js';
import { revSheetView } from './revsheet.js';
import { duelsView, duelView } from './duels.js';
import { initNotifs, refreshNotifs } from './notifs.js';
import { reminderCard, bindReminder, syncPush } from './push.js';
import { aboutView, privacyView, pageFoot } from './pages.js';
import { designView } from './design.js';
import { xrayPanel, setupXray } from './xray.js';
import { mapView } from './progmap.js';
import { atelierView, themeView } from './atelier.js';
import { darijaView } from './darija.js';
import { prouveView } from './prouve.js';
import { devoirView, devoirBanner } from './devoir.js';
import { gamesView, gameCard } from './games.js';
import { addLessonView, myLessonView, sharedLessonView, coursBlock, coursBlockAfter } from './mylessons.js';
import { isCtrl, scope, inScope, examShown, scopeLabel, studyCard, refreshPill, setRerender, openStudySheet, nextChapter, ctrlDays, regionOn, focusRegion } from './study.js';
import { noteView, noteCard } from './estimate.js';
import { supported as ttsSupported, hasVoice, createReader, splitParagraph, voicesFor, pickVoice, isNatural, preview as voicePreview, onVoices, loadRecordings } from './reader.js';
import { EXAMS, REELS, BLANCS, getExam, examLabel } from './data/exams.js';
import { METHOD, FIGURES, CONNECTEURS, ESSAY_TOPICS } from './data/method.js';
import { MODULES, LESSONS, getLesson } from './data/lessons.js';
import { openHtml, sourcesHtml, handleOpenAction } from './lessonopen.js';
import * as store from './store.js';
import { esc, bi, arInline, section, view, progressBar, animateBars, toast, showAr } from './ui.js';
import { icon } from './icons.js';
import { HERO_STREET, BOOK_ART, HOUSE, HOUSE_INFO, vignette, avatar, BOX_ART, ZELLIGE_BAND } from './art.js';
import { correct, askAI, reasonText, fetchQuota, quotaInfo } from './ai.js';
import { LEVELS, mastery, pips, QTYPES, getQType, qtype, bankQuestions, bankCounts, badges, newBadges } from './progress.js';
import { checkAnswer, checkEssay, gradeEssay } from './feedback.js';
import { writingHubView, writingView, handleWritingAction, getTopic, topics as writingTopics, selfAssessHtml } from './writing.js';
import { learnHubView, learnView } from './writeguide.js';
import { liveView, liveBanner, isLiveNow, liveOpen } from './live.js';
import './report.js';
import { accountView, resetView, homeExtras, protectStorage } from './account.js';
import { teachView, classView } from './teach.js';
import { adminView, adminUserView, adminLessonView } from './admin.js';
import { initSync, sessionEnded, refreshUser } from './sync.js';
import { serverConfig } from './api.js';
import { authView, forgotView, verifyView, rememberNext, profJoinView } from './auth.js';
import { initAccountMenu, initIdle } from './session.js';
import { liveRoomView } from './liveroom.js';
import { bookChips, soonCard } from './booknav.js';
import { quotaHtml, refreshQuota, chatHtml, sendChat, clearChat, photoBanner, photoMoreButton, pickPhoto, usePhoto, closeModal, mistakesView, mistakeCount, startDrill, answerDrill, shareButton, shareResult, installCard, install, hideInstall, countdownHtml, examDate, prettyDate, daysLeft } from './coach.js';
import { signupView, profileView, profileEditView, handleProfileAction, leaveProfilePages, profilePrompt, firstName, myAvatar, inMyRegion, profileComplete, sendInfo } from './profile.js';
import { decks, getDeck, deckStats, globalStats, wordState, STATE_LABEL, mountGame, speak, canSpeak, countUp, resetDecks, vocabLevel, chapterWords, LEVEL_NAMES } from './wordgame.js';

const app = document.getElementById('app');
const backBtn = document.getElementById('back-btn');
let reader = null;

// Le Dernier Jour d’un condamné (Hugo, 1829, public domain): the original text, loaded only when it is needed
let DJ_TEXT = null, djLoading = null;
function loadDJ() {
  if (!djLoading) {
    djLoading = import('./data/dernier-texte.js').then(function (m) { DJ_TEXT = m.default; return DJ_TEXT; })
      .catch(function (e) { djLoading = null; throw e; });
  }
  return djLoading;
}
// what the reader reads for chapter n: [{fr, ar?, h?}], null when there is nothing, undefined while it loads
function readerItems(b, n) {
  if (b.id === 'boite') return EXTRA.recit[n] || null;
  const ch = b.chapters[n - 1];
  if (ch && ch.recit) return ch.recit;
  if (!b.fullText) return null;
  if (!DJ_TEXT) return undefined;
  const t = DJ_TEXT[n];
  return t ? t.map(function (p) { return p.h ? { fr: p.h, h: true } : { fr: p.fr }; }) : null;
}
function hasReader(b, n) { return b.id === 'boite' ? !!EXTRA.recit[n] : !!(b.fullText || (b.chapters[n - 1] && b.chapters[n - 1].recit)); }
// short chapter names for the journey (La Boîte à merveilles has its own), and its key moments
// An exam belongs to its work, and a two-text exam (alsoBook) to the second work too.
function examOf(e, id) { return e.book === id || e.alsoBook === id; }
// Real exams of a work, counted from the index so it is right before the work's data loads.
function realCount(id) {
  const loaded = REELS.filter(function (e) { return examOf(e, id); }).length;
  const indexed = Object.keys(EXAM_BOOK).filter(function (k) { return /^reel-/.test(k) && EXAM_BOOK[k] === id; }).length;
  return Math.max(loaded, indexed);
}
function shortTitle(b, n) { return b.id === 'boite' ? SHORT[n - 1] : b.chapters[n - 1].title; }
const KEY_CH = { boite: [9, 12], 'dernier-jour': [1, 21, 43, 49], antigone: [1, 7, 10, 13] };
function isKey(b, n) { return (KEY_CH[b.id] || []).indexOf(n) !== -1; }
// the work shown on the home page and in the progress pages: the current one if it has content
function curBook() { const b = getBook(navBook); return b && b.available ? b : getBook('boite'); }
const DESKTOP = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : { matches: false };

// characters → avatar style and group
const CAST = {
  'Sidi Mohammed': ['enfant', '#fde7b5', 'famille'], 'Lalla Zoubida': ['femme', '#fbe6dc', 'famille'], 'Sidi Abdeslam': ['homme', '#e3edf9', 'famille'],
  'Lalla Aïcha': ['femme', '#ddf3e8', 'amis'], 'Moulay Larbi': ['homme', '#f4ecdf', 'amis'], 'Salama': ['vieux', '#f4ecdf', 'autres'],
  'Rahma': ['femme', '#e3edf9', 'voisins'], 'Driss El Aouad': ['homme', '#fde7b5', 'voisins'], 'Zineb': ['enfant', '#fbe6dc', 'voisins'],
  'Fatma Bziouya': ['femme', '#fdf0d8', 'voisins'], 'La Chouafa': ['voyante', '#efe6fb', 'voisins'],
  'Le fqih': ['vieux', '#e3edf9', 'autres'], 'Si El Arafi': ['vieux', '#efe6fb', 'autres'],
  // Le Dernier Jour d’un condamné
  'Le condamné': ['homme', '#e9eef2', 'dj-heros'], 'Marie': ['enfant', '#fbe3e0', 'dj-famille'], 'Sa mère et sa femme': ['femme', '#fdf0d8', 'dj-famille'],
  'Le prêtre (l’aumônier)': ['vieux', '#efe6f8', 'dj-prison'], 'L’huissier': ['homme', '#e3edf9', 'dj-prison'], 'Le friauche': ['homme', '#f4ecdf', 'dj-prison'],
  'Le gendarme': ['homme', '#e3edf9', 'dj-prison'], 'Les geôliers et le directeur': ['homme', '#e9eef2', 'dj-prison'], 'Le bourreau': ['homme', '#fbe3e0', 'dj-prison'],
  'Pepa': ['enfant', '#fff3c4', 'dj-famille'], 'La foule': ['femme', '#e9eef2', 'autres'],
  // Antigone
  'Antigone': ['femme', '#efe6f8', 'an-famille'], 'Créon': ['vieux', '#e3edf9', 'an-pouvoir'], 'Ismène': ['femme', '#fff3c4', 'an-famille'],
  'Hémon': ['homme', '#ddf3e8', 'an-famille'], 'La Nourrice': ['vieux', '#fdf0d8', 'an-palais'], 'Eurydice': ['femme', '#fbe3e0', 'an-famille'],
  'Le Prologue et le Chœur': ['homme', '#efe6f8', 'an-theatre'], 'Les gardes': ['homme', '#e9eef2', 'an-pouvoir'], 'Le Messager': ['homme', '#e3edf9', 'an-theatre'],
  'Le page': ['enfant', '#fde7b5', 'an-palais'], 'Étéocle et Polynice': ['homme', '#f4ecdf', 'an-famille']
};
const GROUPS = [['famille', 'La famille'], ['voisins', 'Les voisins de Dar Chouafa'], ['amis', 'Les amis'],
  ['dj-heros', 'Le narrateur'], ['dj-famille', 'Ceux qu’il aime'], ['dj-prison', 'Le monde de la prison et de la justice'],
  ['an-famille', 'La famille d’Œdipe et de Créon'], ['an-pouvoir', 'Le pouvoir'], ['an-palais', 'Le palais'], ['an-theatre', 'Les voix du théâtre'], ['autres', 'Les autres personnages']];

// ---------------------------------------------------------------- settings → page
const DARK_Q = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function isDark() {
  const th = store.settings().theme || 'auto';
  return th === 'dark' || (th === 'auto' && !!DARK_Q && DARK_Q.matches);
}
function applySettings() {
  const s = store.settings();
  const html = document.documentElement;
  html.setAttribute('data-size', s.size || 'm');
  html.classList.toggle('no-anim', !s.anim);
  const dark = isDark();
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#0b1420' : '#173c69');
  const tb = document.getElementById('theme-btn');
  if (tb) {
    const label = dark ? 'Passer en mode clair' : 'Passer en mode sombre';
    tb.setAttribute('aria-label', label);
    tb.setAttribute('title', dark ? 'Mode clair' : 'Mode sombre');
  }
}
if (DARK_Q) {
  const onScheme = function () { if ((store.settings().theme || 'auto') === 'auto') applySettings(); };
  if (DARK_Q.addEventListener) DARK_Q.addEventListener('change', onScheme); else if (DARK_Q.addListener) DARK_Q.addListener(onScheme);
}
document.getElementById('theme-btn').addEventListener('click', function () {
  store.setSetting('theme', isDark() ? 'light' : 'dark');
  applySettings();
  if (/^#\/reglages/.test(location.hash)) render();
});

// ---------------------------------------------------------------- router
const routes = [
  [/^\/$/, homeView, 'home'],
  [/^\/oeuvres$/, worksView, 'book'],
  [/^\/defis$/, duelsView, 'home'],
  [/^\/defi\/([A-Za-z0-9]{4,8})$/, duelView, 'home'],
  [/^\/livre\/([\w-]+)$/, bookView, 'book'],
  [/^\/livre\/([\w-]+)\/fiche$/, revSheetView, 'book'],
  [/^\/livre\/([\w-]+)\/cours$/, coursView, 'cours'],
  [/^\/livre\/([\w-]+)\/examens$/, examHubView, 'exam'],
  [/^\/livre\/([\w-]+)\/ecrit$/, writingHubView, 'ecrit'],
  [/^\/livre\/([\w-]+)\/chapitre\/(\d+)$/, chapterView, 'book'],
  [/^\/livre\/([\w-]+)\/chapitre\/(\d+)\/lire$/, readerView, 'book'],
  [/^\/cours$/, coursView, 'cours'],
  [/^\/cours\/ajouter$/, addLessonView, 'cours'],
  [/^\/cours\/perso\/([a-z0-9]+)$/, myLessonView, 'cours'],
  [/^\/cours\/partage\/(\d+)$/, sharedLessonView, 'cours'],
  [/^\/cours\/([\w-]+)$/, lessonView, 'cours'],
  [/^\/examen$/, examHubView, 'exam'],
  [/^\/examen\/methode$/, methodView, 'exam'],
  [/^\/examen\/ecrit$/, writingHubView, 'ecrit'],
  [/^\/ecrit$/, writingHubView, 'ecrit'],
  [/^\/atelier$/, atelierView, 'ecrit'],
  [/^\/atelier\/([\w-]+)$/, themeView, 'ecrit'],
  [/^\/ecrit\/apprendre$/, learnHubView, 'ecrit'],
  [/^\/ecrit\/apprendre\/([\w-]+)$/, learnView, 'ecrit'],
  [/^\/ecrit\/([\w-]+)$/, writingView, 'ecrit'],
  [/^\/direct$/, liveView, 'direct'],
  [/^\/direct\/seance\/(\d+)$/, liveRoomView, 'direct'],
  [/^\/prof$/, teachView, 'prof'],
  [/^\/prof\/classe\/(\d+)$/, classView, 'prof'],
  [/^\/compte$/, accountView, 'compte'],
  [/^\/connexion$/, function () { return authView('login'); }, 'compte'],
  [/^\/compte\/creer$/, function () { return authView('signup'); }, 'compte'],
  [/^\/mot-de-passe-oublie$/, forgotView, 'compte'],
  [/^\/espace-prof$/, profJoinView, 'compte'],
  [/^\/verifier$/, verifyView, 'compte'],
  [/^\/reinitialiser\/([\w-]+)$/, resetView, 'compte'],
  [/^\/admin(?:\/(comptes|profs|cours|avis|annonces|journal))?$/, adminView, 'admin'],
  [/^\/admin\/utilisateur\/(\d+)$/, adminUserView, 'admin'],
  [/^\/admin\/cours\/(\d+)$/, adminLessonView, 'admin'],
  [/^\/examen\/banque(?:\/([\w-]+))?$/, bankView, 'exam'],
  [/^\/examen\/([\w-]+)$/, examView, 'exam'],
  [/^\/progres(?:\/([\w-]+))?$/, progressView, 'progres'],
  [/^\/revision$/, revisionView, 'revision'],
  [/^\/carte$/, mapView, 'carte'],
  [/^\/mots$/, wordsView, 'mots'],
  [/^\/mots\/([\w-]+)\/jeu$/, gameView, 'mots'],
  [/^\/mots\/([\w-]+)$/, deckView, 'mots'],
  [/^\/fautes$/, mistakesView, 'fautes'],
  [/^\/darija$/, darijaView, 'darija'],
  [/^\/prouve$/, prouveView, 'prouve'],
  [/^\/devoir(?:\/([\w-]+)(?:\/(\d+))?)?$/, devoirView, 'devoir'],
  [/^\/jeux(?:\/([\w-]+))?$/, gamesView, 'jeux'],
  [/^\/note$/, noteView, 'note'],
  [/^\/notes$/, notesView, 'notes'],
  [/^\/inscription$/, signupView, 'profil'],
  [/^\/profil$/, profileView, 'profil'],
  [/^\/profil\/modifier$/, profileEditView, 'profil'],
  [/^\/reglages$/, settingsView, 'settings'],
  [/^\/a-propos$/, aboutView, 'settings'],
  [/^\/confidentialite$/, privacyView, 'settings'],
  [/^\/design$/, designView, 'settings']
];

let quizState = {};

// Each work's content is loaded when it is first needed (data/load.js). Pages that list every work load them all.
const ALL_WORKS = /^\/(atelier(\/[\w-]+)?|prouve|devoir(\/.*)?|jeux(\/.*)?|note|carte|defis|examen|examen\/banque(\/[\w-]+)?|mots(\/.*)?|ecrit(\/.*)?|notes|fautes|prof(\/.*)?)$/;
// without an account: the public home page, the sign-in pages and the legal pages
const OPEN = /^\/(|connexion|compte\/creer|mot-de-passe-oublie|espace-prof|reinitialiser\/[\w-]+|a-propos|confidentialite|design)$/;
const PROFILE_FREE = /^\/(inscription|profil\/modifier|compte|espace-prof|verifier|reglages|a-propos|confidentialite|reinitialiser\/[\w-]+)$/;
function gate(path) {
  const acc = store.account();
  if (acc) {
    if (/^\/(connexion|compte\/creer|mot-de-passe-oublie)$/.test(path)) return '/';
    // a student finishes the sign-up (name, region, city, school, field of study) before using the site
    if (acc.role === 'eleve' && !acc.profRequest && acc.base !== -1 && !profileComplete(store.profile()) && !PROFILE_FREE.test(path)) return '/inscription';
    return null;
  }
  if (OPEN.test(path)) return null;
  rememberNext(path);
  return '/connexion';
}
function worksFor(path, book) { return ALL_WORKS.test(path) ? allBookIds() : [book]; }
let renderToken = 0;
onLoaded(function () { resetDecks(); });

function render() {
  if (reader) { reader.stop(); reader = null; }
  const path = (location.hash || '#/').slice(1) || '/';
  // an account is needed to see the content: without one, only the sign-in pages (and the legal pages) open
  const to = gate(path);
  if (to) { location.replace('#' + to); return; }
  document.body.classList.toggle('auth-only', !store.account());
  refreshAssistant(path);
  refreshNotifs();
  syncPush();
  leaveProfilePages(path);
  navBook = bookForPath(path);
  const need = worksFor(path, navBook).filter(function (id) { return !isLoaded(id); });
  const token = ++renderToken;
  if (need.length) {
    // a short wait shows nothing; a slow phone or network sees a loading card
    const slow = setTimeout(function () {
      if (token === renderToken) paint(view(['<div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Ouverture de l’œuvre…</p></div>']), currentTab, 'Chargement', path !== '/');
    }, 180);
    loadBooks(need).then(function () {
      clearTimeout(slow);
      if (token === renderToken) render();
    }, function () {
      clearTimeout(slow);
      if (token !== renderToken) return;
      paint(view(['<div class="card center">' + icon('offline') + '<h1>Pas de connexion</h1><p class="muted">Cette œuvre n’est pas encore enregistrée sur ton téléphone. Connecte-toi à Internet une fois pour l’ouvrir : elle restera ensuite disponible hors ligne.</p>' +
        '<p><button type="button" class="btn" data-action="retry-load">' + icon('refresh') + ' Réessayer</button> <a class="btn btn-ghost" href="#/">Accueil</a></p></div>']), currentTab, 'Hors ligne', true);
    });
    return;
  }
  for (let i = 0; i < routes.length; i++) {
    const m = path.match(routes[i][0]);
    if (m) {
      const out = routes[i][1].apply(null, m.slice(1));
      document.body.classList.remove('exam-live');
      paint(out.html + pageFoot(path, out.note && out.note.key !== 'general' ? out.note.label : out.title), routes[i][2], out.title, path !== '/', out.note || { key: 'general', label: 'Notes générales' });
      if (out.after) out.after();
      refreshQuota();
      announceBadges();
      return;
    }
  }
  paint(view(['<div class="card center"><h1>Page introuvable</h1><p><a class="btn" href="#/">Retour à l’accueil</a></p></div>']), 'home', 'Introuvable', true);
}

// which work the page belongs to: it opens that work in the sidebar and is remembered
let navBook = 'boite';
function bookForPath(path) {
  let m = path.match(/^\/livre\/([\w-]+)/), id = null;
  if (m) id = m[1];
  else if ((m = path.match(/^\/cours\/([\w-]+)$/))) { const l = getLesson(m[1]); if (l && getBook(l.module)) id = l.module; }
  else if ((m = path.match(/^\/examen\/([\w-]+)$/))) { const e = getExam(m[1]); id = e ? e.book : EXAM_BOOK[m[1]] || null; }
  else if ((m = path.match(/^\/ecrit\/([\w-]+)$/))) { const tp = getTopic(m[1]); if (tp) id = tp.book; }
  if (id && getBook(id)) {
    if (store.settings().book !== id) store.setSetting('book', id);
    return id;
  }
  const saved = store.settings().book;
  return saved && getBook(saved) ? saved : 'boite';
}

const BOOK_ICO = { boite: 'box', 'dernier-jour': 'scale', antigone: 'mask' };
const SUBS = [['book', '', 'book', 'Chapitres'], ['cours', '/cours', 'cap', 'Cours'], ['exam', '/examens', 'exam', 'Examens'], ['ecrit', '/ecrit', 'pen', 'Production écrite']];
function sideLink(href, tab, ico, label, extra) {
  return '<a href="' + href + '" data-tab="' + tab + '"><span class="ni">' + icon(ico) + '</span><span class="nl">' + label + '</span>' + (extra || '') + '</a>';
}
// how many items each page of a work holds, shown at the right of the link
function subCounts(b) {
  return {
    book: b.chapters.length,
    cours: LESSONS.filter(function (l) { return l.module === b.id; }).length,
    exam: EXAMS.filter(function (e) { return examOf(e, b.id); }).length,
    ecrit: writingTopics().filter(function (tp) { return tp.book === b.id; }).length
  };
}
function sideTree() {
  const acc = store.account();
  const books = BOOKS.map(function (b) {
    const open = b.id === navBook;
    const total = b.chapters.length, read = b.available ? store.readCount(b.id, total) : 0;
    const pct = total ? Math.round(read / total * 100) : 0;
    const meta = b.available ? esc(b.author.split(' ').slice(-1)[0]) + ' · ' + pct + '%' : '<span class="sb-soon">Bientôt</span>';
    let subs = '';
    if (open) {
      const n = subCounts(b);
      subs = '<div class="sb-subs">' + SUBS.map(function (s) {
        return '<a href="#/livre/' + b.id + s[1] + '" data-tab="' + s[0] + '" data-book="' + b.id + '"' + (n[s[0]] ? '' : ' class="sb-empty"') + '>' +
          '<span class="ni">' + icon(s[2]) + '</span><span class="nl">' + s[3] + '</span>' + (n[s[0]] ? '<span class="sb-n">' + n[s[0]] + '</span>' : '') + '</a>';
      }).join('') + '</div>';
    }
    return '<div class="sb-book' + (open ? ' open' : '') + (b.available ? '' : ' soon') + '" style="--bk:' + b.color + '">' +
      '<a class="sb-head" href="#/livre/' + b.id + '"' + (open ? ' aria-current="true"' : '') + ' title="' + esc(b.title) + '">' +
        '<span class="sb-cover">' + icon(BOOK_ICO[b.id] || 'book') + '</span>' +
        '<span class="sb-txt"><b>' + esc(b.title) + '</b><small>' + meta + '</small>' +
          (open && b.available ? '<span class="sb-bar"><i style="transform:scaleX(' + (pct / 100).toFixed(3) + ')"></i></span>' : '') + '</span>' +
        '<span class="sb-chev" aria-hidden="true">' + icon('chevron') + '</span></a>' + subs + '</div>';
  }).join('');
  const g = globalStats();
  return sideLink('#/', 'home', 'home', 'Accueil') +
    '<span class="side-label">Mes œuvres</span>' + books +
    '<span class="side-label">Pour toutes les œuvres</span>' +
    sideLink('#/mots', 'mots', 'layers', 'Mots', g.due ? '<b class="nav-badge">' + g.due + '</b>' : '') +
    sideLink('#/revision', 'revision', 'calendar', 'Révision 7 jours') +
    sideLink('#/progres', 'progres', 'target', 'Progrès et badges') +
    sideLink('#/note', 'note', 'scale', 'Ma note estimée') +
    sideLink('#/carte', 'carte', 'map', 'Carte du programme') +
    sideLink('#/prouve', 'prouve', 'check-circle', 'Réponds, prouve') +
    sideLink('#/devoir', 'devoir', 'timer', 'Devoir surveillé') +
    sideLink('#/jeux', 'jeux', 'game', 'Pause jeu') +
    sideLink('#/fautes', 'fautes', 'type', 'Mes fautes', mistakeCount() ? '<b class="nav-badge">' + mistakeCount() + '</b>' : '') +
    (showAr() ? sideLink('#/darija', 'darija', 'chat', 'Du darija au français') : '') +
    '<span class="side-label">En classe</span>' +
    sideLink('#/direct', 'direct', 'video', 'Cours en direct', isLiveNow() ? '<b class="nav-live">Live</b>' : liveOpen() ? '' : '<b class="nav-soon">Bientôt</b>') +
    (acc && (acc.role === 'prof' || acc.role === 'admin') ? sideLink('#/prof', 'prof', 'board', 'Espace professeur') : '') +
    (acc && acc.role === 'admin' ? sideLink('#/admin', 'admin', 'shield', 'Administration') : '') +
    '<span class="side-label">Mon espace</span>' +
    sideLink('#/profil', 'profil', 'user', 'Mon profil') +
    sideLink('#/compte', 'compte', 'cloud', 'Mon compte') +
    sideLink('#/notes', 'notes', 'note', 'Notes') +
    '<button type="button" class="side-fb" data-fb><span class="ni">' + icon('megaphone') + '</span><span class="nl">Signaler · Suggérer</span></button>' +
    (acc ? '<a href="#/connexion" class="side-out" data-action="sign-out"><span class="ni">' + icon('logout') + '</span><span class="nl">Se déconnecter</span></a>' : '');
}

function announceBadges() {
  let fresh = [];
  BOOKS.forEach(function (b) { if (b.available) fresh = fresh.concat(newBadges(b.id, b.chapters.length)); });
  if (!fresh.length) return;
  toast('Nouveau badge : ' + fresh[0].title + (fresh.length > 1 ? ' (+' + (fresh.length - 1) + ')' : ''));
}

function paint(html, tab, title, showBack, note) {
  quizState = {};
  document.body.classList.remove('in-game');
  app.innerHTML = html;
  document.title = (title ? title + ' · ' : '') + 'Miftah — Français 1BAC';
  currentTab = tab;
  updateNav();
  backBtn.hidden = !showBack;
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  animateBars(app);
  animateRings(app);
  setupReveal(app);
  countUp(app);
  centerJourney(false);
  notesContext(note || { key: 'general', label: 'Notes générales' });
}

// sidebar: works with their pages, sliding highlight, badges and the progress card
let currentTab = 'home';
let lastOpenBook = null;
function updateNav() {
  const nav = document.querySelector('.tabbar');
  if (!nav) return;
  const g = globalStats();
  const tree = document.getElementById('side-tree');
  if (tree) {
    tree.innerHTML = sideTree();
    // the pages of a work slide in only when another work is opened
    tree.classList.toggle('sb-anim', lastOpenBook !== null && lastOpenBook !== navBook);
    lastOpenBook = navBook;
  }
  const tabs = nav.querySelectorAll('a[data-tab]');
  for (let i = 0; i < tabs.length; i++) {
    const a = tabs[i], bk = a.getAttribute('data-book');
    const also = (a.getAttribute('data-also') || '').split(' ');
    const on = a.getAttribute('data-tab') === currentTab && (!bk || bk === navBook);
    a.classList.toggle('active', on);
    a.classList.toggle('active-m', also.indexOf(currentTab) !== -1);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  const me = document.getElementById('me-btn');
  if (me) {
    const who = firstName();
    me.innerHTML = myAvatar();
    const acc = store.account();
    me.setAttribute('href', !acc ? '#/connexion' : who ? '#/profil' : '#/inscription');
    me.setAttribute('aria-label', !acc ? 'Se connecter' : who ? 'Mon profil (' + who + ')' : 'Créer mon profil');
    me.classList.toggle('on', currentTab === 'profil');
  }
  const pill = document.getElementById('mode-btn');
  if (pill) {
    pill.hidden = !(store.account() && store.profile());
    document.querySelector('.topbar').classList.toggle('has-mode', !pill.hidden);
    if (!pill.hidden) refreshPill();
  }
  const mobBook = document.getElementById('mob-book');
  if (mobBook) mobBook.setAttribute('href', '#/oeuvres');
  const badges = nav.querySelectorAll('.nb-mots');
  for (let k = 0; k < badges.length; k++) { badges[k].textContent = g.due; badges[k].hidden = !g.due; }
  const card = document.getElementById('side-card');
  if (card) {
    const b = curBook(), total = b.chapters.length, read = store.readCount(b.id, total);
    const st = store.streak(), done = store.playedToday();
    const pct = Math.round(read / total * 100);
    const who = firstName();
    card.innerHTML = '<div class="sc-head"><a class="sc-me" href="' + (who ? '#/profil' : '#/inscription') + '" title="' + (who ? 'Voir mon profil' : 'Créer mon profil') + '">' + myAvatar() +
        '<span><em>' + (who ? esc(who) : 'Mon profil') + '</em><small>' + esc(b.id === 'boite' ? 'La Boîte' : b.id === 'dernier-jour' ? 'Dernier Jour' : b.title) +
        ' · ' + read + '/' + total + ' ch.</small></span></a><b>' + pct + '<small>%</small></b></div>' +
      '<div class="sc-meter"><span style="transform:scaleX(' + (read / total).toFixed(3) + ')"></span></div>' +
      '<div class="sc-chips"><span class="sc-flame' + (st ? ' on' : '') + '" title="Jours de suite">' + icon('flame') + st + '</span>' +
        '<span title="Mots acquis">' + icon('layers') + g.done + '</span><span class="sc-xp" title="Points">' + icon('sparkles') + store.xp() + '</span></div>' +
      '<a class="sc-btn" href="#/mots/jour/jeu">' + icon(done ? 'check' : 'play') + '<span>' + (done ? 'Objectif atteint' : 'Session du jour') + '</span></a>';
  }
  moveIndicator();
}
function moveIndicator() {
  const ind = document.querySelector('.tab-ind');
  const box = document.getElementById('nav-scroll');
  const a = document.querySelector('#side-tree a.active');
  if (!ind || !box) return;
  if (!a || !a.offsetHeight) { ind.style.opacity = '0'; return; }
  const br = box.getBoundingClientRect(), ar = a.getBoundingClientRect();
  const top = ar.top - br.top + box.scrollTop;
  // first placement: no slide from the top of the menu
  const first = !ind.getAttribute('data-placed');
  if (first) { ind.style.transition = 'none'; ind.setAttribute('data-placed', '1'); }
  ind.style.opacity = '1';
  const bookBox = a.closest('.sb-book');
  ind.classList.toggle('ind-sub', !!bookBox);
  if (bookBox) ind.style.setProperty('--ind', bookBox.style.getPropertyValue('--bk'));
  ind.style.left = (ar.left - br.left) + 'px';
  ind.style.width = ar.width + 'px';
  ind.style.height = ar.height + 'px';
  ind.style.transform = 'translateY(' + top + 'px)';
  if (first) { void ind.offsetWidth; ind.style.transition = ''; }
  // keep the current page visible when the list scrolls (short screens)
  if (top < box.scrollTop || top + ar.height > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, top - box.clientHeight / 3);
}
window.addEventListener('resize', moveIndicator);

backBtn.addEventListener('click', function () {
  if (window.history.length > 1) window.history.back(); else location.hash = '#/';
});

// ---------------------------------------------------------------- scroll reveal (cards appear as you scroll)
let observer = null;
function setupReveal(root) {
  if (!('IntersectionObserver' in window) || !store.settings().anim) return;
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(function (entries) {
    let k = 0;
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = (k++ * 70) + 'ms';
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -40px 0px' });
  const items = root.querySelectorAll('.view .card, .view .chapter-item, .view .tile, .view .vitem, .view .section, .view .perso, .view .wr-topic');
  const limit = window.innerHeight;
  for (let i = 0; i < items.length; i++) {
    if (items[i].getBoundingClientRect().top > limit) {
      items[i].classList.add('reveal');
      observer.observe(items[i]);
    }
  }
}

// ---------------------------------------------------------------- micro-interactions: ripple on press, tilt on hover (desktop)
function motionOK() {
  return store.settings().anim && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
const RIPPLE = '.btn, .chip-btn, .tile, .tool, .plan-card, .wg-opt, .wg-pair, .chapter-item, .home-words';
document.addEventListener('pointerdown', function (e) {
  if (!motionOK() || !e.target.closest) return;
  const host = e.target.closest(RIPPLE);
  if (!host || host.disabled) return;
  if (window.getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const r = host.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2.2;
  const wrap = document.createElement('span');
  wrap.className = 'rp-wrap';
  const dot = document.createElement('span');
  dot.className = 'rp';
  dot.style.width = dot.style.height = size + 'px';
  dot.style.left = (e.clientX - r.left - size / 2) + 'px';
  dot.style.top = (e.clientY - r.top - size / 2) + 'px';
  wrap.appendChild(dot);
  host.appendChild(wrap);
  setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 650);
});

// hero parallax: layers of the medina move with the pointer (desktop) or the phone tilt
document.addEventListener('mousemove', function (e) {
  if (!FINE || !FINE.matches || !motionOK()) return;
  const arch = document.getElementById('hh-arch');
  if (!arch) return;
  const r = arch.getBoundingClientRect();
  const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width * 1.5)));
  const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height * 1.5)));
  const layers = arch.querySelectorAll('.px');
  for (let i = 0; i < layers.length; i++) {
    const d = parseFloat(layers[i].getAttribute('data-d')) || 0;
    layers[i].style.transform = 'translate(' + (-nx * d).toFixed(2) + 'px,' + (-ny * d * 0.5).toFixed(2) + 'px)';
  }
});

const TILT = '.plan-card, .tile, .home-words';
const FINE = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
document.addEventListener('mousemove', function (e) {
  if (!FINE || !FINE.matches || !motionOK() || !e.target.closest) return;
  const el = e.target.closest(TILT);
  if (!el) return;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.classList.add('tilt');
  el.style.transform = 'perspective(800px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg) translateY(-3px)';
});
document.addEventListener('mouseout', function (e) {
  if (!e.target.closest) return;
  const el = e.target.closest(TILT);
  if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) el.style.transform = '';
});

function ring(done, total) {
  const r = 32, c = 2 * Math.PI * r;
  const pct = total ? done / total : 0;
  return '<svg class="ring" viewBox="0 0 76 76" aria-hidden="true"><circle class="bg" cx="38" cy="38" r="' + r + '"/>' +
    '<circle class="fg" cx="38" cy="38" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + c.toFixed(1) + '" data-off="' + (c * (1 - pct)).toFixed(1) + '"/>' +
    '<text x="38" y="45" text-anchor="middle">' + Math.round(pct * 100) + '%</text></svg>';
}
function animateRings(root) {
  const rs = root.querySelectorAll('.ring .fg');
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      for (let i = 0; i < rs.length; i++) rs[i].style.strokeDashoffset = rs[i].getAttribute('data-off');
    });
  });
}

// ---------------------------------------------------------------- notes panel (side panel on laptop, sheet on phone)
const panel = document.getElementById('notes-panel');
const npText = document.getElementById('np-text');
const npContext = document.getElementById('np-context');
const npSaved = document.getElementById('np-saved');
const npTabPage = document.getElementById('np-tab-page');
const npTabGeneral = document.getElementById('np-tab-general');
const notesBtn = document.getElementById('notes-btn');
const backdrop = document.getElementById('backdrop');
let pageNote = { key: 'general', label: 'Notes générales' };
let activeNoteKey = 'general';

function notesContext(note) {
  pageNote = note;
  const hasPage = note.key !== 'general';
  npTabPage.hidden = !hasPage;
  selectNoteTab(hasPage ? 'page' : 'general');
}
function selectNoteTab(which) {
  const isPage = which === 'page' && pageNote.key !== 'general';
  activeNoteKey = isPage ? pageNote.key : 'general';
  npTabPage.classList.toggle('on', isPage); npTabPage.setAttribute('aria-selected', String(isPage));
  npTabGeneral.classList.toggle('on', !isPage); npTabGeneral.setAttribute('aria-selected', String(!isPage));
  npContext.textContent = isPage ? pageNote.label : 'Tes notes générales : révisions, citations, idées…';
  npText.value = store.note(activeNoteKey);
}
function openNotes(open) {
  document.body.classList.toggle('notes-open', open);
  setTimeout(moveIndicator, 30);
  panel.setAttribute('aria-hidden', String(!open));
  notesBtn.setAttribute('aria-expanded', String(open));
  backdrop.hidden = !open || DESKTOP.matches;
  if (DESKTOP.matches) store.setSetting('notesOpen', open);
  if (open) setTimeout(function () { npText.focus(); }, 320);
}
notesBtn.addEventListener('click', function () { openNotes(!document.body.classList.contains('notes-open')); });
document.getElementById('notes-close').addEventListener('click', function () { openNotes(false); });
backdrop.addEventListener('click', function () { openNotes(false); });
npTabPage.addEventListener('click', function () { selectNoteTab('page'); });
npTabGeneral.addEventListener('click', function () { selectNoteTab('general'); });
let npTimer = null;
npText.addEventListener('input', function () {
  clearTimeout(npTimer);
  npTimer = setTimeout(function () {
    store.setNote(activeNoteKey, npText.value);
    npSaved.classList.add('show'); setTimeout(function () { npSaved.classList.remove('show'); }, 1200);
  }, 350);
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('notes-open') && !DESKTOP.matches) openNotes(false); });

// ---------------------------------------------------------------- home
const SHORT = ['Dar Chouafa', 'Le sanctuaire', 'Zineb', 'Lalla Aïcha', 'Le deuil', 'La kissaria', 'L’Achoura', 'Les bracelets', 'La ruine', 'Le voyant', 'Le divorce', 'Le retour'];

// the 12 chapters as stations on a journey: a track that fills as the student reads, one illustrated card per chapter
function journey(b) {
  const total = b.chapters.length, sc = scope(b.id);
  let read = 0, current = -1;
  for (let i = 0; i < total; i++) {
    const inS = !sc || sc.indexOf(i + 1) !== -1;
    if (store.isRead(b.id, i + 1)) { if (inS) read++; }
    else if (current < 0 && inS) current = i;
  }
  const goal = sc ? sc.length : total;
  const R = 20, C = 2 * Math.PI * R;
  let st = '';
  for (let i = 0; i < total; i++) {
    const n = i + 1, done = store.isRead(b.id, n), cur = i === current, m = mastery(b.id, n);
    const key = isKey(b, n);
    const pct = m.level / 4;
    const lineDone = done || (current >= 0 && i < current);
    const off = sc && sc.indexOf(n) === -1;
    st += '<li class="jr-st' + (done ? ' done' : '') + (cur ? ' cur' : '') + (lineDone ? ' line' : '') + (key ? ' key' : '') + (off ? ' off' : '') + '" style="--k:' + i + '">' +
      '<a href="#/livre/' + b.id + '/chapitre/' + n + '" aria-label="' + b.unitLabel + ' ' + n + ' : ' + esc(shortTitle(b, n)) + (done ? ', lu' : '') + ', ' + LEVELS[m.level].name + '">' +
        '<span class="jr-rail" aria-hidden="true"><span class="jr-line"></span>' +
          (cur ? '<span class="jr-here">Tu es ici</span>' : '') +
          '<span class="jr-node"><svg viewBox="0 0 48 48"><circle class="bg" cx="24" cy="24" r="' + R + '"/>' +
            (pct ? '<circle class="fg l' + m.level + '" cx="24" cy="24" r="' + R + '" style="stroke-dasharray:' + C.toFixed(1) + ';stroke-dashoffset:' + (C * (1 - pct)).toFixed(1) + '"/>' : '') +
          '</svg><span class="jr-dot">' + (done ? icon('check') : n) + '</span></span></span>' +
        '<span class="jr-card"><span class="jr-art">' + vignette(n, '', b.id) + (off ? '<span class="jr-key jr-offtag">Pas au contrôle</span>' : key ? '<span class="jr-key">' + icon('star') + ' Moment clé</span>' : '') + '</span>' +
          '<span class="jr-body"><span class="jr-num">' + b.unitLabel + ' ' + n + '</span><strong>' + esc(shortTitle(b, n)) + '</strong>' +
          '<span class="jr-lvl">' + pips(m.level) + '<span>' + LEVELS[m.level].name + '</span></span>' +
          (cur ? '<span class="jr-go">' + icon('play') + ' Continuer</span>' : '') + '</span></span>' +
      '</a></li>';
  }
  const pct = Math.round(read / goal * 100);
  return '<div class="journey">' +
    '<div class="jr-head"><div class="jr-sum"><span class="jr-kicker">' + (sc ? 'Ton contrôle · ' + esc(scopeLabel(b, sc).toLowerCase()) : 'Ta progression') + '</span><strong><b data-count="' + read + '">' + read + '</b> / ' + goal + ' ' + (b.unitLabel === 'Partie' ? 'parties lues' : 'chapitres lus') + '</strong></div>' +
      '<span class="jr-pct"><b data-count="' + pct + '">' + pct + '</b>%</span>' +
      '<span class="jr-nav"><button type="button" class="jr-arrow" data-action="jr-scroll" data-dir="-1" aria-label="Chapitres précédents">' + icon('arrow') + '</button>' +
      '<button type="button" class="jr-arrow" data-action="jr-scroll" data-dir="1" aria-label="Chapitres suivants">' + icon('arrow') + '</button></span></div>' +
    '<div class="jr-meter"><span style="transform:scaleX(' + (read / goal).toFixed(3) + ')"></span></div>' +
    '<ol class="jr-track" id="jr-track">' + st + '</ol>' +
  '</div>';
}

function centerJourney(smooth) {
  const tr = document.getElementById('jr-track');
  if (!tr) return;
  const c = tr.querySelector('.jr-st.cur') || tr.querySelector('.jr-st:last-child');
  const x = c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2;
  if (smooth && tr.scrollTo) tr.scrollTo({ left: x, behavior: 'smooth' }); else tr.scrollLeft = x;
}

// home hero: the book floats in light, surrounded by cards that show the student's own progress
function heroStage(b, cur) {
  const m = mastery(b.id, cur), pct = Math.round(m.level / 4 * 100);
  const g = globalStats(), st = store.streak();
  const R = 15, C = 2 * Math.PI * R;
  return '<div class="hh-stage" id="hh-arch" aria-hidden="true">' +
    '<span class="hs-orb o1"></span><span class="hs-orb o2"></span><span class="hs-orb o3"></span>' +
    '<span class="hs-ring r1"></span><span class="hs-ring r2"></span>' +
    '<span class="px hs-book-px" data-d="6"><span class="hs-book-float"><span class="book hs-book">' +
      '<span class="book-front">' + (BOOK_ART[b.id] || BOOK_ART.boite) + '<span class="book-spine"></span><span class="book-shine"></span>' +
      '<span class="book-author">' + esc(b.author) + '</span><span class="book-title">' + esc(b.title) + '</span></span>' +
    '</span></span></span>' +
    '<span class="px hs-card c-exam" data-d="14"><span class="hs-in">' +
      '<span class="hs-ico red">' + icon('timer') + '</span><span class="hs-txt"><b>Examen régional</b><small>' + realCount(b.id) + (realCount(b.id) > 1 ? ' sujets réels corrigés' : ' sujet réel corrigé') + '</small></span>' +
      '<span class="hs-bars"><i style="--h:.35"></i><i style="--h:.55"></i><i style="--h:.48"></i><i style="--h:.8"></i><i style="--h:1"></i></span>' +
    '</span></span>' +
    '<span class="px hs-card c-chap" data-d="20"><span class="hs-in">' +
      '<svg class="hs-ring-svg" viewBox="0 0 36 36"><circle cx="18" cy="18" r="' + R + '" class="bg"/><circle cx="18" cy="18" r="' + R + '" class="fg" style="stroke-dasharray:' + C.toFixed(1) + ';stroke-dashoffset:' + (C * (1 - Math.max(pct, 6) / 100)).toFixed(1) + '"/><text x="18" y="22" text-anchor="middle">' + cur + '</text></svg>' +
      '<span class="hs-txt"><small>' + b.unitLabel + ' ' + cur + ' · ' + LEVELS[m.level].name + '</small><b>' + esc(shortTitle(b, cur)) + '</b></span>' +
    '</span></span>' +
    '<span class="px hs-card c-word" data-d="10"><span class="hs-in">' +
      '<span class="hs-ico blue">' + icon('volume') + '</span><span class="hs-txt">' + heroWord(b, cur) + '</span>' +
    '</span></span>' +
    '<span class="px hs-card c-streak" data-d="17"><span class="hs-in">' +
      '<span class="hs-ico gold">' + icon('flame') + '</span><span class="hs-txt"><b>' + (st ? st + ' jour' + (st > 1 ? 's' : '') + ' de suite' : 'Lance ta série') + '</b><small>' + g.done + ' mots · ' + store.xp() + ' XP</small></span>' +
    '</span></span>' +
    '<span class="px hs-key" data-d="24"><span class="hs-in">' + icon('key') + '</span></span>' +
    '<span class="hs-dust"><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
  '</div>';
}

// the word card of the hero: a word of the current chapter
function heroWord(b, cur) {
  if (b.id === 'boite') return '<b>Le Msid</b><small lang="ar">المسيد</small>';
  const v = (b.chapters[cur - 1].vocab || [])[0];
  return v ? '<b>' + esc(v.w) + '</b><small lang="ar">' + esc(v.a) + '</small>' : '<b>' + esc(b.title) + '</b>';
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? ['Bonjour', 'صباح الخير'] : h < 18 ? ['Bon après-midi', 'طاب يومك'] : ['Bonsoir', 'مساء الخير'];
}

// ---------------------------------------------------------------- the three works, for a signed-in student (home page and #/oeuvres)
// Each work: its cover, progress, the next chapter to open, and its pages (chapters, lessons, exams, writing).
function nextUnit(b) {
  const last = store.last();
  if (last && last.book === b.id && b.chapters[last.ch - 1] && !store.isRead(b.id, last.ch) && inScope(b.id, last.ch)) return { ch: b.chapters[last.ch - 1], resume: true };
  for (let i = 0; i < b.chapters.length; i++) if (!store.isRead(b.id, i + 1) && inScope(b.id, i + 1)) return { ch: b.chapters[i], resume: false };
  const l = scope(b.id);
  return { ch: b.chapters[(l ? l[0] : 1) - 1], resume: false, done: true };
}
// exams of all three works, counted from the index (the works themselves load only when opened)
function examCounts() {
  const ids = Object.keys(EXAM_BOOK), real = ids.filter(function (id) { return /^reel-/.test(id); }).length;
  return { real: real, mocks: ids.length - real };
}
function worksGrid() {
  const cur = curBook().id;
  return '<div class="hw-grid">' + BOOKS.filter(function (b) { return b.available; }).map(function (b) {
    const t = b.chapters.length, d = store.readCount(b.id, t), nx = nextUnit(b), U = b.unitLabel;
    const go = nx.done ? 'Réviser : ' + U.toLowerCase() + ' 1' : (nx.resume ? 'Continuer' : d ? 'Suivant' : 'Commencer') + ' : ' + U.toLowerCase() + ' ' + nx.ch.n;
    const sub = [['#/livre/' + b.id, 'book-open', U === 'Partie' ? 'Parties' : 'Chapitres'], ['#/livre/' + b.id + '/cours', 'cap', 'Cours'],
      ['#/livre/' + b.id + '/examens', 'exam', 'Examens'], ['#/livre/' + b.id + '/ecrit', 'pen', 'Écrit']];
    return '<article class="hw-card' + (b.id === cur ? ' cur' : '') + '" style="--c:' + b.color + '">' +
      '<a class="hw-top" href="#/livre/' + b.id + '/chapitre/' + nx.ch.n + '">' +
        '<span class="book hw-cover"><span class="book-front">' + (BOOK_ART[b.id] || '') +
          '<span class="book-spine" aria-hidden="true"></span><span class="book-shine" aria-hidden="true"></span>' +
          '<span class="book-title">' + esc(b.title) + '</span></span></span>' +
        '<span class="hw-info">' + (b.id === cur ? '<em class="hw-tag">En cours</em>' : '') + '<b>' + esc(b.title) + '</b><small>' + esc(b.author) + ' · ' + b.year + '</small>' +
          progressBar(d, t, b.color) + '<small><b>' + d + '</b> / ' + t + ' ' + (U === 'Partie' ? 'parties lues' : 'chapitres lus') + '</small>' +
          (isCtrl() ? '<small class="hw-ctrl">' + icon('timer') + (scope(b.id) ? 'Contrôle : ' + esc(scopeLabel(b).toLowerCase()) : 'Choisis les chapitres du contrôle') + '</small>' : '') +
          '<span class="hw-go">' + icon('play') + '<span>' + go + '</span></span></span></a>' +
      '<nav class="hw-sub" aria-label="' + esc(b.title) + '">' + sub.map(function (s) { return '<a href="' + s[0] + '">' + icon(s[1]) + '<span>' + s[2] + '</span></a>'; }).join('') + '</nav>' +
    '</article>';
  }).join('') + '</div>';
}
// everything a student can open, on the home page
function quickAccess() {
  return '<div class="tools hq-tools">' + [
    ['cap', 'Tous les cours', '#/cours'], ['timer', 'Examens', '#/examen'], ['pen', 'Production écrite', '#/ecrit'],
    ['layers', 'Banque de questions', '#/examen/banque'], ['target', 'Réponds, prouve', '#/prouve'], ['timer', 'Devoir surveillé', '#/devoir'], ['camera', 'Ajouter un cours', '#/cours/ajouter'], ['game', 'Pause jeu', '#/jeux'], ['type', 'Mes mots', '#/mots'], ['video', 'Direct (bientôt)', '#/direct'],
    ['duel', 'Défis entre élèves', '#/defis'], ['calendar', 'Révision 7 jours', '#/revision'], ['medal', 'Progrès et badges', '#/progres'], ['map', 'Carte du programme', '#/carte'], ['refresh', 'Mes fautes', '#/fautes']].concat(showAr() ? [['chat', 'Darija → français', '#/darija']] : []).concat([['note', 'Mes notes', '#/notes']
  ]).map(function (t) { return '<a class="tool" href="' + t[2] + '"><span class="tool-ico">' + icon(t[0]) + '</span><span>' + t[1] + '</span></a>'; }).join('') + '</div>';
}
function worksView() {
  return {
    title: 'Les œuvres',
    html: view([
      '<div class="card page-head"><span class="kicker">' + icon('library') + ' Programme de 1re année Bac</span><h1>Les trois œuvres</h1>' +
        '<p class="muted">Choisis une œuvre : ses chapitres, ses cours, ses examens et sa production écrite.</p></div>',
      worksGrid()
    ])
  };
}

// ---------------------------------------------------------------- the trial question of the public home page
// Exam-style questions a visitor can answer before having an account: six per work, the student picks the work
// (chips) and goes from one question to the next. `ex` names the real regional exam that asked the same thing.
const TRY_QS = {
  boite: [
    { k: 'Figure de style', q: '« La maison dormait encore quand l’enfant se leva. » Quelle figure de style reconnais-tu ?',
      o: ['Une comparaison', 'Une personnification', 'Une hyperbole', 'Une antithèse'], r: 1,
      why: 'La maison « dort » : on donne à un objet une action humaine. C’est une personnification. À l’examen, nomme la figure, cite-la, puis donne son effet : elle rend le lieu vivant.' },
    { k: 'Fiche de l’œuvre', q: 'La Boîte à merveilles d’Ahmed Sefrioui (1954) est…',
      o: ['un roman autobiographique', 'une tragédie moderne', 'un roman à thèse', 'un recueil de contes'], r: 0,
      why: 'C’est un roman autobiographique : Sefrioui, adulte, raconte à la 1re personne ses souvenirs d’enfant à Fès. Auteur, genre et date : c’est la 1re question de presque chaque examen.' },
    { k: 'Situer l’œuvre', q: 'Dans quelle ville se déroule l’histoire de Sidi Mohammed ?',
      o: ['Marrakech', 'Tanger', 'Fès', 'Rabat'], r: 2, ex: 'Souss-Massa 2024',
      why: 'À Fès, dans la vieille médina, surtout dans la maison Dar Chouafa où plusieurs familles vivent ensemble.' },
    { k: 'Personnages', q: 'Pourquoi le père, Sidi Abdeslam, quitte-t-il Fès pendant un temps ?',
      o: ['Pour un pèlerinage', 'Il a perdu son capital et part travailler aux moissons', 'Pour se remarier', 'Pour soigner son fils'], r: 1, ex: 'Laâyoune 2024',
      why: 'Ruiné après la perte de tout son capital au souk, il part moissonner à la campagne pour gagner de l’argent : c’est le tournant du roman (chapitre 9).' },
    { k: 'Figure de style', q: '« Le soir, je revins à la maison mort de fatigue. » Quelle figure de style ?',
      o: ['Une métaphore', 'Une litote', 'Une hyperbole', 'Une personnification'], r: 2, ex: 'Tanger-Tétouan 2024',
      why: '« Mort de fatigue » exagère pour dire qu’il est épuisé : c’est une hyperbole. Elle met en valeur l’intensité de son état après le nettoyage du msid.' },
    { k: 'Langue', q: '« Il dit à ma mère que je devenais vraiment un homme. » La subordonnée est…',
      o: ['relative', 'circonstancielle de temps', 'complétive', 'circonstancielle de cause'], r: 2, ex: 'Tanger-Tétouan 2024',
      why: 'Introduite par « que » après le verbe « dit », elle est complément d’objet : c’est une subordonnée complétive (conjonctive).' }
  ],
  antigone: [
    { k: 'Fiche de l’œuvre', q: 'Antigone de Jean Anouilh est…',
      o: ['un roman autobiographique', 'une tragédie moderne jouée en 1944', 'un roman à thèse de 1829', 'un recueil de poèmes'], r: 1,
      why: 'Antigone est une tragédie moderne, jouée à Paris en 1944, sous l’Occupation. La fiche d’identité (auteur, genre, date) est presque toujours la 1re question de l’examen.' },
    { k: 'Comprendre la pièce', q: 'Pourquoi Antigone est-elle condamnée à mort ?',
      o: ['Elle a trahi Thèbes', 'Elle a recouvert de terre le corps de Polynice malgré l’interdiction', 'Elle a refusé d’épouser Hémon', 'Elle a menacé Créon'], r: 1, ex: 'Casablanca-Settat 2024',
      why: 'Créon a interdit d’enterrer Polynice, traître à la cité. Antigone recouvre de terre le corps de son frère : elle choisit la loi du cœur contre la loi du roi.' },
    { k: 'Personnages', q: 'Qui raconte à Créon la mort d’Antigone et d’Hémon dans le tombeau ?',
      o: ['Le Garde', 'La Nourrice', 'Le Messager', 'Ismène'], r: 2, ex: 'Drâa-Tafilalet 2024',
      why: 'C’est le Messager. Dans la tragédie, les morts violentes ne sont pas jouées sur scène : on les raconte.' },
    { k: 'Figure de style', q: '« Créon ne peut pas éviter ce regard comme la lame. » Quelle figure de style ?',
      o: ['Une métaphore', 'Une comparaison', 'Une antithèse', 'Une gradation'], r: 1, ex: 'Drâa-Tafilalet 2024',
      why: 'L’outil « comme » rapproche le regard d’Hémon d’une lame : c’est une comparaison. Elle montre un regard haineux qui blesse Créon comme une arme.' },
    { k: 'Situer le passage', q: 'Que donne Antigone au Garde pour qu’il écrive sa lettre à Hémon ?',
      o: ['De l’argent', 'Sa bague en or', 'Son collier', 'Une promesse de grâce'], r: 1, ex: 'Casablanca-Settat 2024',
      why: 'Elle lui offre sa bague en or. Le Garde, qui avait d’abord refusé par peur des ennuis, accepte et écrit dans son carnet.' },
    { k: 'Structure', q: 'Dans Antigone, le Prologue…',
      o: ['présente les personnages et annonce leur destin', 'raconte la mort d’Antigone', 'est un dialogue entre Créon et Hémon', 'n’existe pas'], r: 0,
      why: 'Le Prologue présente chaque personnage et dit dès le début qu’Antigone va mourir : le spectateur sait tout, la tragédie est en marche.' }
  ],
  'dernier-jour': [
    { k: 'Comprendre l’œuvre', q: 'Dans Le Dernier Jour d’un condamné, Victor Hugo veut surtout…',
      o: ['raconter une histoire d’amour', 'décrire Paris au XIXe siècle', 'dénoncer la peine de mort', 'faire rire le lecteur'], r: 2,
      why: 'C’est un roman à thèse : en faisant vivre au lecteur les dernières semaines d’un condamné, Hugo dénonce la peine de mort. Le crime n’est jamais dit, pour que chacun se sente concerné.' },
    { k: 'Fiche de l’œuvre', q: 'Le Dernier Jour d’un condamné a été publié en…',
      o: ['1789', '1829', '1944', '1954'], r: 1, ex: 'Casablanca-Settat 2025',
      why: 'En 1829, par Victor Hugo. 1944 est la date d’Antigone, 1954 celle de La Boîte à merveilles : ne les mélange pas !' },
    { k: 'Lieux', q: 'Dans quelle prison le condamné est-il d’abord enfermé ?',
      o: ['Bicêtre', 'La Bastille', 'Toulon', 'La Grève'], r: 0,
      why: 'À Bicêtre (chapitres 1 à 22), puis à la Conciergerie ; l’exécution a lieu place de Grève, devant l’Hôtel de Ville.' },
    { k: 'Situer le passage', q: 'D’où le condamné regarde-t-il le départ de la chaîne des forçats ?',
      o: ['De sa cellule', 'Du tribunal', 'De la fenêtre de l’infirmerie', 'De la cour'], r: 2, ex: 'Casablanca-Settat 2025',
      why: 'Après son évanouissement, on le porte à l’infirmerie ; de sa fenêtre, il voit partir les forçats vers le bagne de Toulon.' },
    { k: 'Figure de style', q: '« Je vis les coups de bâton pleuvoir au hasard dans les charrettes. » Quelle figure de style ?',
      o: ['Une comparaison', 'Une métaphore', 'Une litote', 'Une antithèse'], r: 1, ex: 'Casablanca-Settat 2025',
      why: 'Les coups « pleuvent » : c’est une métaphore, sans outil de comparaison. Elle montre des coups nombreux, rapides et violents.' },
    { k: 'Point de vue', q: 'Le condamné préfère-t-il le bagne à la guillotine ?',
      o: ['Oui, il veut vivre à tout prix', 'Non : plutôt mille fois la mort que le bagne', 'Il ne sait pas', 'Il veut s’évader'], r: 1, ex: 'Casablanca-Settat 2025',
      why: 'Après avoir vu les forçats, il s’écrie qu’il préfère mille fois la mort, l’échafaud plutôt que le bagne : la tonalité est pathétique.' }
  ]
};
const TRY_ORDER = ['boite', 'antigone', 'dernier-jour'];
const TRY_LABEL = { boite: 'La Boîte à merveilles', antigone: 'Antigone', 'dernier-jour': 'Le Dernier Jour' };
const TRY = { b: TRY_ORDER[Math.floor(Date.now() / 86400000) % 3], i: 0 };
function trialInner() {
  const list = TRY_QS[TRY.b], t = list[TRY.i % list.length];
  const chips = '<div class="lp-try-books" role="tablist">' + TRY_ORDER.map(function (id) {
    const b = getBook(id);
    return '<button type="button" role="tab" class="lp-tb' + (id === TRY.b ? ' on' : '') + '" aria-selected="' + (id === TRY.b) + '" data-action="lp-try-book" data-b="' + id + '" style="--c:' + b.color + '">' + TRY_LABEL[id] + '</button>';
  }).join('') + '</div>';
  return '<div class="lp-try-head"><span class="lp-fico">' + icon('target') + '</span><span class="lp-try-t"><small>Essaie maintenant · ' + t.k + '</small>' +
    '<b>Une vraie question d’examen</b></span><em class="lp-try-n">' + ((TRY.i % list.length) + 1) + ' / ' + list.length + '</em></div>' + chips +
    (t.ex ? '<p class="lp-try-ex">' + icon('exam') + ' Tombée à l’examen régional · ' + t.ex + '</p>' : '') +
    '<p class="lp-q">' + t.q + '</p><div class="lp-opts">' +
    mixed(t.o.length).map(function (j, k) { return '<button type="button" class="lp-opt" data-action="lp-try" data-o="' + j + '"><span>' + 'ABCD'.charAt(k) + '</span>' + t.o[j] + '</button>'; }).join('') +
    '</div><div class="lp-why" id="lp-why" hidden></div>';
}
function trialHtml() { return '<section class="card lp-try" id="lp-try">' + trialInner() + '</section>'; }
function trialRedraw(focusSel) {
  const box = document.getElementById('lp-try');
  if (!box) return;
  box.classList.remove('done');
  box.innerHTML = trialInner();
  const f = box.querySelector(focusSel || '.lp-opt');
  if (f) f.focus();
}
function trialBook(el) { TRY.b = el.getAttribute('data-b'); TRY.i = 0; trialRedraw('.lp-tb.on'); }
function trialNext() { TRY.i++; trialRedraw(); }
function answerTrial(btn) {
  const box = document.getElementById('lp-try');
  if (!box || box.classList.contains('done')) return;
  const list = TRY_QS[TRY.b], t = list[TRY.i % list.length], o = +btn.getAttribute('data-o'), ok = o === t.r;
  box.classList.add('done');
  const all = box.querySelectorAll('.lp-opt');
  for (let k = 0; k < all.length; k++) { all[k].disabled = true; if (+all[k].getAttribute('data-o') === t.r) all[k].classList.add('ok'); }
  if (!ok) btn.classList.add('ko');
  const last = (TRY.i % list.length) === list.length - 1;
  const why = document.getElementById('lp-why');
  why.innerHTML = '<p class="lp-verdict ' + (ok ? 'ok' : 'ko') + '">' + icon(ok ? 'check-circle' : 'refresh') + (ok ? ' Bravo, c’est juste !' : ' Pas tout à fait…') + '</p><p>' + t.why + '</p>' +
    '<p class="lp-more">Dans Miftah, chaque question est corrigée comme celle-ci, avec le prof IA pour t’expliquer.</p>' +
    '<div class="lp-try-act"><button type="button" class="btn btn-ghost" data-action="lp-try-next">' + (last ? icon('refresh') + ' Recommencer' : 'Question suivante ' + icon('arrow')) + '</button>' +
    '<a class="btn btn-gold" href="#/compte/creer">' + icon('user') + ' Crée ton compte pour continuer</a></div>';
  why.hidden = false;
}

// ---------------------------------------------------------------- public home page (a visitor without an account)
// What Miftah is, the three works, what is inside, how to start. Every link to the content opens the sign-in page,
// which remembers the page asked for and opens it once the student is signed in.
// public home: each block marked .lp-rv plays its entrance once it comes into view (lp-wait → lp-go):
// the feature cards rise one after the other, the method rows slide in and their small screens come alive.
function animateFeats() {
  const boxes = app.querySelectorAll('.lp-rv');
  const still = !store.settings().anim || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!boxes.length) return;
  if (still || !('IntersectionObserver' in window)) { for (let i = 0; i < boxes.length; i++) boxes[i].classList.add('lp-go'); return; }
  const io = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.remove('lp-wait'); e.target.classList.add('lp-go');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (b.getBoundingClientRect().top < window.innerHeight - 40) { b.classList.add('lp-go'); continue; }
    b.classList.add('lp-wait');
    io.observe(b);
  }
}

// « La méthode Miftah »: four steps, each with a small drawn screen of the app (aria-hidden: the text says it all).
function demoRead() {
  const b = BOOKS[0], c = b.chapters[0];
  return '<div class="lp-demo lp-d-read" aria-hidden="true"><div class="lp-dh">' + vignette(c.n, 'lp-dvig', b.id) +
    '<span><small>Chapitre ' + c.n + '</small><b>' + esc(c.title) + '</b></span></div>' +
    '<span class="lp-line" style="width:92%"></span><span class="lp-line lp-hl" style="width:78%"></span><span class="lp-line" style="width:86%"></span><span class="lp-line" style="width:60%"></span>' +
    '<div class="lp-audio"><span class="lp-play">' + icon('play') + '</span><span class="lp-wave">' +
    [5, 9, 14, 8, 12, 17, 10, 6, 13, 9, 15, 7, 11, 5].map(function (h, i) { return '<i style="height:' + h + 'px;--w:' + i + '"></i>'; }).join('') +
    '</span><small>Lecture audio</small></div></div>';
}
function demoMap() {
  const n = function (x, y, t, cls) { return '<g class="lp-node ' + (cls || '') + '"><rect x="' + (x - 44) + '" y="' + (y - 15) + '" width="88" height="30" rx="15"/><text x="' + x + '" y="' + (y + 5) + '">' + t + '</text></g>'; };
  const l = function (x1, y1, x2, y2, cls, t, tx, ty, k) { return '<g class="lp-link ' + cls + '" style="--l:' + k + '"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/><text x="' + tx + '" y="' + ty + '">' + t + '</text></g>'; };
  return '<div class="lp-demo lp-d-map" aria-hidden="true"><svg viewBox="0 0 300 160" role="presentation">' +
    l(150, 80, 56, 34, 'fam', 'famille', 84, 70, 0) + l(150, 80, 244, 34, 'con', 'conflit', 216, 70, 1) + l(150, 80, 150, 140, 'amo', 'amour', 178, 116, 2) +
    n(150, 80, 'Antigone', 'main') + n(56, 30, 'Ismène') + n(244, 30, 'Créon') + n(150, 138, 'Hémon') +
    '</svg><div class="lp-chips"><span>La révolte</span><span>Le pouvoir</span><span>Le destin</span></div></div>';
}
function demoWords() {
  return '<div class="lp-demo lp-d-words" aria-hidden="true"><div class="lp-card-back"></div><div class="lp-card-back b2"></div>' +
    '<div class="lp-wcard"><small>Mot de l’œuvre · Antigone</small><b>Le destin</b><span class="lp-war" lang="ar" dir="rtl">القدر</span>' +
    '<p>Ce qui doit arriver, et que personne ne peut changer.</p><div class="lp-wbtn"><span class="ok">' + icon('check') + ' Je connais</span><span>' + icon('refresh') + ' À revoir</span></div></div>' +
    '<div class="lp-box">' + [1, 2, 3, 4, 5].map(function (i) { return '<i class="' + (i <= 3 ? 'on' : '') + '"></i>'; }).join('') + '<small>Boîte 3 sur 5 : on te le redemande dans 4 jours</small></div></div>';
}
function demoExam() {
  const bar = function (t, v, max, k) { return '<div class="lp-bar"><span>' + t + '</span><b>' + String(v).replace('.', ',') + ' / ' + max + '</b><i><em style="--v:' + (v / max) + ';--k:' + k + '"></em></i></div>'; };
  return '<div class="lp-demo lp-d-exam" aria-hidden="true"><div class="lp-dh"><span class="lp-dico">' + icon('exam') + '</span><span><small>Exemple de bulletin · 2 h</small><b>Examen régional corrigé</b></span></div>' +
    '<div class="lp-score"><b>15,5</b><small>/ 20</small><span class="lp-medal">' + icon('medal') + ' Bien</span></div>' +
    bar('Étude de texte', 8.5, 10, 0) + bar('Production écrite', 7, 10, 1) + '</div>';
}
function methodHtml() {
  const rows = [
    ['#2a6bb5', '#7fb0ec', 'Lis', 'Lis le chapitre, ou écoute-le', 'Un résumé clair, puis tout le chapitre raconté. La voix lit avec toi et surligne la phrase lue.', 'اقرأ الفصل أو استمع إليه', demoRead()],
    ['#7048b0', '#b39ae8', 'Comprends', 'Comprends qui fait quoi, et pourquoi', 'La carte des personnages montre la famille, l’amour, les conflits. Chaque chapitre a ses thèmes expliqués.', 'افهم الشخصيات والمواضيع', demoMap()],
    ['#b8740f', '#f0b55a', 'Mémorise', 'Retiens les mots et la fiche de l’œuvre', 'Des cartes avec l’arabe et une astuce. Miftah te redonne chaque mot juste avant que tu l’oublies.', 'احفظ الكلمات والمعلومات الأساسية', demoWords()],
    ['#23845a', '#6fd3a5', 'Entraîne-toi', 'Passe l’examen avant l’examen', 'Les vrais sujets régionaux en 2 h, corrigés question par question, avec une note sur 20.', 'تدرب على امتحانات حقيقية', demoExam()]
  ];
  return '<div class="lp-method">' + rows.map(function (r, i) {
    return '<div class="lp-mrow lp-rv" style="--t:' + r[0] + ';--td:' + r[1] + '"><div class="lp-mtext"><span class="lp-mstep">' + (i + 1) + ' · ' + r[2] + '</span>' +
      '<h3>' + r[3] + '</h3><p>' + r[4] + '</p><p class="lp-mar" lang="ar" dir="rtl">' + r[5] + '</p></div>' + r[6] + '</div>';
  }).join('') + '</div>';
}

// dark band: the days left before the regional exam, and how little a week it takes to see the three works again
function countBand(units) {
  const n = daysLeft();
  if (n < 1) return '';
  const weeks = Math.max(1, Math.floor(n / 7)), perWeek = Math.ceil(units / weeks);
  const sub = n > 14 ? 'Avec ' + perWeek + ' chapitre' + (perWeek > 1 ? 's' : '') + ' par semaine, tu revois les trois œuvres avant le jour J. Dix minutes par jour suffisent.'
    : 'Le jour J approche : revois les fiches des œuvres et fais un examen blanc chaque jour.';
  return '<section class="lp-count lp-rv"><div class="lp-cn"><b data-count="' + n + '">' + n + '</b><small>jour' + (n > 1 ? 's' : '') + '</small></div>' +
    '<div class="lp-ctext"><span class="lp-ck">' + icon('timer') + ' Examen régional · prévu le ' + prettyDate(examDate()) + '</span>' +
    '<h2>Chaque jour compte.</h2><p>' + sub + '</p><a class="btn btn-gold" href="#/compte/creer">' + icon('flame') + ' Je commence aujourd’hui</a></div></section>';
}

// honest answers to what a student (or a parent) asks first
const LP_FAQ = [
  ['Miftah est-il vraiment gratuit ?', 'Oui. Avec ton compte, tout est ouvert : chapitres, cours, examens, production écrite, cours en direct. Le prof IA a une limite de questions par jour, pour rester gratuit pour tout le monde.'],
  ['Est-ce que je dois quand même lire les livres ?', 'Oui, et Miftah t’aide à le faire. Pour La Boîte à merveilles et Antigone, Miftah raconte avec ses propres mots : ce n’est pas le texte de l’auteur, garde ton livre près de toi. Le Dernier Jour d’un condamné, libre de droits, se lit en entier dans Miftah.'],
  ['Le prof IA peut-il se tromper ?', 'Oui, comme tout outil. Il explique et corrige, mais vérifie toujours avec ton livre et ton professeur. Quand il n’est pas disponible, Miftah n’invente pas de note : tu t’évalues avec la grille officielle.'],
  ['Ça marche sur mon téléphone, même sans internet ?', 'Miftah est fait pour les téléphones, même anciens. Une fois connecté, les pages déjà ouvertes restent disponibles sans connexion. Le prof IA, lui, a besoin d’internet.'],
  ['Qui voit mes informations ?', 'Ta photo de profil reste sur ton téléphone. Ton professeur voit ta progression et ton lycée, jamais tes notes personnelles ni tes discussions avec le prof IA. Les autres élèves ne voient ni ton e-mail, ni ton lycée, ni ta ville. <a href="#/confidentialite">Tout lire</a>']
];
function faqHtml() {
  return '<div class="lp-faq">' + LP_FAQ.map(function (f) {
    return '<details class="lp-qa"><summary><span>' + f[0] + '</span><span class="lp-qi" aria-hidden="true">' + icon('plus') + '</span></summary><p>' + f[1] + '</p></details>';
  }).join('') + '</div>';
}

function landingView() {
  const bk = BOOKS[0];
  const real = examCounts().real, mocks = examCounts().mocks;
  let units = 0;
  BOOKS.forEach(function (b) { units += b.chapters.length; });
  const lock = '<span class="lp-lock">' + icon('lock') + ' Avec un compte</span>';

  const hero = '<section class="home-hero lp-hero">' +
    '<div class="hh-text">' +
      '<span class="hh-kicker">' + icon('key') + ' 1re année Bac · Examen régional</span>' +
      '<h1>La clé de ton examen de <em>français</em>.</h1>' +
      '<p class="hh-ar" lang="ar" dir="rtl">مفتاحك للنجاح في الامتحان الجهوي للغة الفرنسية</p>' +
      '<p class="hh-sub">Les trois œuvres du programme expliquées chapitre par chapitre, les cours, des examens réels corrigés, un prof IA et des cours en direct avec ton professeur.</p>' +
      '<div class="hh-cta">' +
        '<a class="btn btn-gold btn-lg" href="#/compte/creer">' + icon('user') + ' Créer mon compte gratuit</a>' +
        '<a class="btn btn-glass btn-lg" href="#/connexion">' + icon('key') + ' Se connecter</a>' +
      '</div>' +
      '<p class="hh-free">' + icon('check') + ' Gratuit · sur téléphone et ordinateur · en français avec l’arabe</p>' +
    '</div>' +
    heroStage(bk, 1) +
  '</section>';

  const nums = '<div class="lp-nums">' + [
    [3, 'œuvres du programme'], [units, 'chapitres et parties expliqués'], [LESSONS.length, 'cours avec exercices'],
    [real, 'examens régionaux réels'], [mocks, 'examens blancs corrigés']
  ].map(function (n) { return '<div class="lp-num"><b data-count="' + n[0] + '">' + n[0] + '</b><small>' + n[1] + '</small></div>'; }).join('') + '</div>';

  const covers = '<div class="lp-books">' + BOOKS.map(function (b) {
    return '<a class="lp-book" href="#/livre/' + b.id + '" style="--c:' + b.color + '">' +
      '<span class="book lp-cover"><span class="book-front">' + (BOOK_ART[b.id] || '') +
        '<span class="book-spine" aria-hidden="true"></span><span class="book-shine" aria-hidden="true"></span>' +
        '<span class="book-author">' + esc(b.author) + '</span><span class="book-title">' + esc(b.title) + '</span></span></span>' +
      '<span class="lp-binfo"><b>' + esc(b.title) + '</b><small>' + esc(b.author) + ' · ' + b.genre + ' · ' + b.year + '</small>' +
        '<small>' + b.chapters.length + ' ' + (b.unitLabel === 'Partie' ? 'parties' : 'chapitres') + ' : résumé, scènes, personnages, mots, quiz et examen</small>' + lock + '</span></a>';
  }).join('') + '</div>';

  // each feature card has its own colour (light, dark)
  const TINTS = [['#2a6bb5', '#7fb0ec'], ['#7048b0', '#b39ae8'], ['#c0392b', '#f08a7c'], ['#b8740f', '#f0b55a'], ['#127f8c', '#6fd0db'], ['#23845a', '#6fd3a5']];
  const feats = [
    ['book-open', 'Chaque chapitre en 5 étapes', 'Lire, comprendre, apprendre les mots, faire le quiz, puis s’entraîner sur une vraie question d’examen. Lecture audio incluse.', '#/livre/boite'],
    ['cap', 'Les cours du programme', 'Énonciation, registres, figures de style, connecteurs, méthode de l’examen : expliqués simplement, avec exercices corrigés.', '#/cours'],
    ['exam', 'Examens réels et blancs', 'Les sujets des examens régionaux, en temps réel (2 h), corrigés question par question avec une note sur 20.', '#/examen'],
    ['pen', 'Production écrite', 'Le plan guidé, puis une note sur 10 avec la grille officielle. Tu peux même prendre ta copie en photo.', '#/ecrit'],
    ['message', 'Un prof IA', 'Pose tes questions sur un chapitre à toute heure, et retrouve tes fautes avec des exercices pour les corriger.', '#/fautes'],
    ['video', 'Cours en direct · bientôt', 'Pas encore disponible : bientôt, un professeur fera des séances en vidéo et répondra à tes questions.', '#/direct']
  ].map(function (f, i) {
    return '<a class="lp-feat" style="--k:' + i + ';--t:' + TINTS[i][0] + ';--td:' + TINTS[i][1] + '" href="' + f[3] + '"><span class="lp-fico">' + icon(f[0]) + '</span><b>' + f[1] + '</b><p>' + f[2] + '</p>' + lock + '</a>';
  }).join('');

  const steps = [
    ['user', 'Crée ton compte', 'En une minute, avec Google ou ton e-mail.'],
    ['target', 'Complète ton profil', 'Ta région, ton lycée et ta filière : Miftah te montre les examens de ta région.'],
    ['flame', 'Révise 10 minutes par jour', 'Ton plan du jour te dit quoi faire : chapitre, mots, question d’examen.']
  ].map(function (s, i) {
    return '<li class="lp-step"><span class="lp-sn">' + (i + 1) + '</span><span class="lp-sico">' + icon(s[0]) + '</span><b>' + s[1] + '</b><p>' + s[2] + '</p></li>';
  }).join('');

  const html = view([
    hero,
    nums,
    trialHtml(),
    section('lp-methode', 'route', 'La méthode Miftah', 'Quatre temps pour chaque chapitre, du premier mot jusqu’à la note sur 20.') + methodHtml(),
    section('lp-oeuvres', 'library', 'Les trois œuvres du programme', 'Tout ce qu’il faut savoir sur chaque œuvre, avec nos propres mots.') + covers,
    section('lp-dedans', 'layers', 'Ce que tu trouves dans Miftah', 'Crée ton compte pour tout ouvrir : c’est gratuit.') + '<div class="lp-feats lp-rv">' + feats + '</div>',
    countBand(units),
    section('lp-comment', 'flame', 'Comment commencer') + '<ol class="lp-steps">' + steps + '</ol>',
    section('lp-faq', 'chat', 'Tes questions') + faqHtml(),
    '<section class="lp-end"><h2>Prêt pour l’examen régional ?</h2><p>Rejoins Miftah et commence par le premier chapitre aujourd’hui.</p>' +
      '<div class="hh-cta"><a class="btn btn-gold btn-lg" href="#/compte/creer">' + icon('user') + ' Créer mon compte gratuit</a>' +
      '<a class="btn btn-ghost btn-lg" href="#/connexion">J’ai déjà un compte</a></div></section>'
  ]);
  return { title: 'Accueil', html: html, after: animateFeats };
}

function homeView() {
  if (!store.account()) return landingView();
  const bk = curBook();
  const total = bk.chapters.length;
  const done = store.readCount(bk.id, total);
  let quizzes = 0;
  bk.chapters.forEach(function (c) { if (store.quizResult(bk.id, c.n)) quizzes++; });
  let lessonsDone = 0, nextLesson = null;
  const myLessons = LESSONS.filter(function (l) { return l.module === bk.id; });
  LESSONS.forEach(function (l) { if (store.isRead('cours', l.id)) lessonsDone++; });
  myLessons.concat(LESSONS).forEach(function (l) { if (!nextLesson && !store.isRead('cours', l.id)) nextLesson = l; });
  if (!nextLesson) nextLesson = myLessons[0] || LESSONS[0];

  let next = null;
  for (let i = 0; i < total; i++) if (!store.isRead(bk.id, i + 1) && inScope(bk.id, i + 1)) { next = bk.chapters[i]; break; }
  if (!next && isCtrl()) next = nextChapter(bk);
  const last = store.last();
  const resumeCh = last && last.book === bk.id && bk.chapters[last.ch - 1] && inScope(bk.id, last.ch) ? bk.chapters[last.ch - 1] : null;
  const goCh = resumeCh || next || bk.chapters[0];
  const g = greeting();
  const signed = !!store.profile();

  const covers = BOOKS.map(function (b, i) {
    const t = b.chapters.length;
    const d = store.readCount(b.id, t);
    return '<a class="cover-card book-card' + (b.available ? '' : ' soon') + '" href="#/livre/' + b.id + '" style="--c:' + b.color + ';--k:' + i + '">' +
      '<span class="book-stage"><span class="book-float"><span class="book">' +
        '<span class="book-front">' + (BOOK_ART[b.id] || '') +
          '<span class="book-spine" aria-hidden="true"></span><span class="book-shine" aria-hidden="true"></span>' +
          '<span class="book-author">' + esc(b.author) + '</span>' +
          '<span class="book-title">' + esc(b.title) + '</span>' +
          (b.available ? '' : '<span class="book-ribbon">' + icon('lock') + ' Bientôt</span>') +
        '</span></span></span><span class="book-shadow" aria-hidden="true"></span></span>' +
      '<span class="book-info"><span class="cover-meta">' + b.genre + ' · ' + b.year + '</span>' +
      (b.available ? '<span class="book-prog">' + progressBar(d, t, b.color) + '<span class="cover-meta"><b>' + d + '</b> / ' + t + ' chapitres lus</span></span>'
        : '<span class="cover-meta soon-txt">Contenu en préparation</span>') +
      '</span></a>';
  }).join('');

  const tools = [
    ['layers', 'Banque de questions', '#/examen/banque'], ['calendar', 'Révision 7 jours', '#/revision'],
    ['medal', 'Progrès et badges', '#/progres'], ['type', 'Mes mots', '#/mots'],
    ['pen', 'Production écrite', '#/ecrit'], ['layers', 'Atelier d’argumentation', '#/atelier'], ['note', 'Mes notes', '#/notes']
  ].map(function (t) {
    return '<a class="tool" href="' + t[2] + '"><span class="tool-ico">' + icon(t[0]) + '</span><span>' + t[1] + '</span></a>';
  }).join('');

  const stars = '<span class="h-star s1"></span><span class="h-star s2"></span><span class="h-star s3"></span><span class="h-star s4"></span><span class="h-star s5"></span>';
  const mine = BOOKS.filter(function (b) { return b.available; });

  // a student with a profile lands on "Aujourd'hui": what to do now, the streak and the countdown on the first screen.
  // A visitor sees the presentation of Miftah and can try everything before signing up.
  const top = signed ? todayHero(bk, goCh, !!resumeCh, g) :
    '<section class="home-hero">' + stars +
      '<div class="hh-text">' +
        '<span class="hh-kicker">' + icon('key') + ' ' + g[0] + ' · 1re année Bac</span>' +
        '<h1>La clé de ton examen de <em>français</em>.</h1>' +
        '<p class="hh-ar" lang="ar" dir="rtl">' + g[1] + ' — مفتاحك للنجاح في الامتحان الجهوي</p>' +
        '<p class="hh-sub">Les œuvres expliquées chapitre par chapitre, les cours du programme, des sujets corrigés et un assistant pour progresser.</p>' +
        '<div class="hh-cta">' +
          '<a class="btn btn-gold btn-lg" href="#/livre/' + bk.id + '/chapitre/' + goCh.n + '">' + icon('play') + ' ' + (resumeCh ? 'Continuer' : 'Commencer') + ' : ' + bk.unitLabel.toLowerCase() + ' ' + goCh.n + ' · 10 min</a>' +
          '<a class="btn btn-glass" href="#/inscription">' + icon('user') + ' Créer mon profil</a>' +
        '</div>' +
        '<p class="hh-free">' + icon('check') + ' Gratuit pour tous les élèves de 1re année Bac. Ta progression est enregistrée dans ton compte.</p>' +
      '</div>' +
      heroStage(bk, goCh.n) +
    '</section>';

  const switcher = mine.length > 1 ? '<div class="home-books" role="group" aria-label="Choisir l’œuvre du parcours">' + mine.map(function (b) {
    const on = b.id === bk.id;
    return '<button type="button" class="bk-chip' + (on ? ' on' : '') + '" data-action="home-book" data-book="' + b.id + '" aria-pressed="' + on + '"><i style="background:' + b.color + '"></i>' + esc(b.title) + '</button>';
  }).join('') + '</div>' : '';

  const parcours = section('parcours', 'route', 'Ton parcours', esc(bk.title) + ' en ' + total + ' étapes. Glisse pour voir les ' + (bk.unitLabel === 'Partie' ? 'parties' : 'chapitres') + ', touche une étape pour l’ouvrir.') +
    switcher + '<div class="card parcours-card">' + journey(bk) +
    '<a class="pc-more" href="#/progres">' + icon('target') + ' Voir ma maîtrise et mes badges ›</a></div>';
  const works = section('oeuvres', 'library', 'Les trois œuvres du programme', 'Choisis l’œuvre à travailler.') + '<div class="cover-row">' + covers + '</div>';

  return {
    title: 'Accueil',
    html: view([
      top,
      signed ? studyCard() : '',
      liveExamBanner(),
      devoirBanner(),
      personalPlan(bk, goCh, !!resumeCh, signed),
      signed ? noteCard() : '',
      signed ? gameCard() : '',
      '<div id="home-extra"></div>',
      '<div id="install-slot">' + installCard(false) + '</div>',
      // a signed-in student sees all of Miftah at once: the three works, then every page
      signed ? section('mes-oeuvres', 'library', 'Mes trois œuvres', 'Reprends chaque œuvre là où tu t’es arrêté.') + worksGrid() : '',
      signed ? '<div class="hp-row"><a class="hp-card hp-duel" href="#/defis"><span class="hp-ico">' + icon('duel') + '</span><span class="hp-x"><b>Défie tes camarades</b>' +
        '<small>5 questions sur un chapitre, un code à partager, un classement.</small></span>' + icon('arrow') + '</a>' +
        '<a class="hp-card hp-sheet" href="#/livre/' + bk.id + '/fiche"><span class="hp-ico">' + icon('print') + '</span><span class="hp-x"><b>Fiche veille d’examen</b>' +
        '<small>' + esc(bk.title) + ' sur une page, à imprimer.</small></span>' + icon('arrow') + '</a></div>' : '',
      signed ? section('acces', 'sparkles', 'Tout Miftah', 'Les cours, les examens et les outils de toutes les œuvres.') + quickAccess() : '',
      signed ? liveBanner() : '',
      signed ? '<a class="exam-banner" href="#/examen"><span class="eb-ico">' + icon('timer') + '</span><span class="eb-text">' +
        '<span class="eb-kicker">Format régional · 2 heures</span><strong>Passe un examen</strong>' +
        '<span>' + examCounts().real + ' examens régionaux réels et ' + examCounts().mocks + ' examens blancs, avec corrigés et note sur 20.</span></span>' + icon('arrow', 'eb-go') + '</a>' : '',
      signed ? parcours : works,
      signed ? '' : '<details class="card home-more"><summary>' + icon('sparkles') + ' Tout Miftah<small>Ton parcours, examens, cours en direct, outils</small></summary>',
      signed ? '' : parcours,
      signed ? '' : liveBanner(),
      signed ? '' : '<a class="exam-banner" href="#/examen"><span class="eb-ico">' + icon('timer') + '</span><span class="eb-text">' +
        '<span class="eb-kicker">Format régional · 2 heures</span><strong>Passe un examen</strong>' +
        '<span>' + examCounts().real + ' examens régionaux réels et ' + examCounts().mocks + ' examens blancs, avec corrigés et note sur 20.</span></span>' + icon('arrow', 'eb-go') + '</a>',
      signed ? '' : section('outils', 'sparkles', 'Boîte à outils'),
      signed ? '' : '<div class="tools">' + tools + '</div></details>',
      '<p class="home-foot">' + icon('key') + ' Miftah · <span lang="ar">مفتاح</span> — fait pour les élèves marocains de 1re année Bac.</p>'
    ]),
    after: function () { homeExtras(document.getElementById('home-extra')); }
  };
}

// ---------------------------------------------------------------- personal plan
// "Il te reste 154 jours et ton point faible est … : fais ceci aujourd'hui." Built from the countdown, the results
// per question type (store.qstats, from corrections and self-assessment) and what the student has not done yet.
const QT_AR = { figures: 'الصور البلاغية', lexique: 'الحقل المعجمي', langue: 'اللغة والنحو', oeuvre: 'المؤلف والمؤلَّف', opinion: 'إبداء الرأي',
  vraifaux: 'صحيح أم خطأ والاختيار', situer: 'موقعة المقطع', comprehension: 'الفهم' };
function weakType() {
  const s = store.qstats();
  let best = null;
  QTYPES.forEach(function (t) {
    const r = s[t.id];
    if (!r || !r.n) return;
    const avg = r.sum / r.n;
    if (avg < 0.7 && (!best || avg < best.avg)) best = { type: t, avg: avg, n: r.n };
  });
  return best;
}
function personalPlan(bk, ch, resuming, signed) {
  if (isCtrl()) return ctrlPlan(bk, ch, resuming, signed);
  const days = daysLeft();
  const weak = weakType();
  const fig = getQType('figures');
  const focus = weak ? weak.type : fig;
  const U = bk.unitLabel.toLowerCase();
  const items = [];
  // the main action (a student with a profile already has it in « Aujourd'hui »)
  if (!signed) items.push(['play', (resuming ? 'Continuer' : 'Commencer') + ' : ' + U + ' ' + ch.n, ch.title, '10 min', '#/livre/' + bk.id + '/chapitre/' + ch.n, true]);
  items.push([focus.ico, (weak ? 'Ton point faible : ' : 'Question n°1 à l’examen : ') + focus.name.toLowerCase(), weak ? Math.round(weak.avg * 100) + ' % de réussite sur ' + weak.n + ' réponse' + (weak.n > 1 ? 's' : '') + ' · 5 questions corrigées' : 'Elle tombe presque chaque année : 5 questions corrigées', '10 min', '#/examen/banque/' + focus.id]);
  const wrote = Object.keys(store.allWritings()).length;
  const mist = mistakeCount();
  if (days >= 0 && days <= 10) items.push(['calendar', 'Révision finale', 'Le plan des 7 derniers jours, les ' + (bk.unitLabel === 'Partie' ? 'parties' : 'chapitres') + ' faibles d’abord', '20 min', '#/revision']);
  else if (mist >= 3) items.push(['refresh', 'Corrige tes fautes', mist + ' fautes de langue à retravailler', '5 min', '#/fautes']);
  else if (!wrote) items.push(['pen', 'Ta première production écrite', 'Un sujet d’examen, un plan guidé, la grille officielle', '20 min', '#/ecrit']);
  else items.push(['type', 'Mots du jour', store.playedToday() ? 'Objectif atteint, bravo' : 'Le vocabulaire de l’œuvre en jeu', '5 min', '#/mots/jour/jeu']);
  const mins = items.reduce(function (s, it) { return s + parseInt(it[3], 10); }, 0);
  const head = (days > 0 ? 'Il te reste <b>' + days + ' jour' + (days > 1 ? 's' : '') + '</b> avant l’examen régional.' : days === 0 ? '<b>C’est le jour J.</b> Relis tes fiches, sans stress.' : 'Prépare l’examen régional.') +
    (weak ? ' Ton point faible : <b>' + esc(weak.type.name.toLowerCase()) + '</b>.' : ' Fais corriger quelques réponses : Miftah trouvera ton point faible.');
  const headAr = (days > 0 ? 'بقي لك ' + days + ' يوما على الامتحان الجهوي.' : 'استعد للامتحان الجهوي.') + (weak ? ' نقطة ضعفك: ' + QT_AR[weak.type.id] + '.' : '');
  return planCard(bk, items, head, headAr);
}
// the plan of a student who prepares the class tests: only the chapters of the contrôle
function ctrlPlan(bk, ch, resuming, signed) {
  const l = scope(bk.id), U = bk.unitLabel.toLowerCase(), n = ctrlDays(bk.id), weak = weakType();
  const items = [];
  if (!signed) items.push(['play', (resuming ? 'Continuer' : 'Commencer') + ' : ' + U + ' ' + ch.n, ch.title, '10 min', '#/livre/' + bk.id + '/chapitre/' + ch.n, true]);
  if (!l) items.push(['route', 'Choisis les ' + (U === 'partie' ? 'parties' : 'chapitres') + ' de ton contrôle', 'Touche le dernier ' + U + ' vu en classe : Miftah s’occupe du reste', '1 min', 'st:' + bk.id]);
  else {
    const w = l.map(function (x) { return { n: x, lv: mastery(bk.id, x).level }; }).sort(function (a, b) { return a.lv - b.lv || a.n - b.n; })[0];
    if (w.n !== ch.n || !signed) items.push(['target', 'Quiz : ' + U + ' ' + w.n, strip(bk.chapters[w.n - 1].title) + ' · ' + LEVELS[w.lv].name, '5 min', '#/livre/' + bk.id + '/chapitre/' + w.n]);
    items.push(['timer', 'Devoir surveillé d’entraînement', scopeLabel(bk) + ' · un sujet nouveau, noté sur 20', '1 h', '#/devoir/' + bk.id]);
  }
  if (weak) items.push([weak.type.ico, 'Ton point faible : ' + weak.type.name.toLowerCase(), Math.round(weak.avg * 100) + ' % de réussite · 5 questions de ton programme', '10 min', '#/examen/banque/' + weak.type.id]);
  else items.push(['camera', 'Un cours de ta classe manque ?', 'Ajoute-le en photos : l’IA en fait une leçon avec exercices', '5 min', '#/cours/ajouter']);
  const readIn = l ? l.filter(function (x) { return store.isRead(bk.id, x); }).length : 0;
  const mins = items.reduce(function (s, it) { return s + (parseInt(it[3], 10) * (/h$/.test(it[3]) ? 60 : 1)); }, 0);
  const head = (n !== null && n > 0 ? 'Ton contrôle sur <b>' + esc(bk.title) + '</b> est dans <b>' + n + ' jour' + (n > 1 ? 's' : '') + '</b>.' : n === 0 ? '<b>Contrôle aujourd’hui</b> : relis l’essentiel de tes chapitres, sans stress.' : 'Tu prépares ton contrôle sur <b>' + esc(bk.title) + '</b>.') +
    (l ? ' Programme : <b>' + esc(scopeLabel(bk).toLowerCase()) + '</b>, ' + readIn + ' / ' + l.length + ' lu' + (readIn > 1 ? 's' : '') + '.' : '');
  const headAr = (n !== null && n > 0 ? 'فرض القسم بعد ' + n + ' يوما.' : 'تستعد لفرض القسم.') + (l ? ' البرنامج: ' + l.length + ' فصول.' : '');
  return planCard(bk, items, head, headAr, mins);
}
function planCard(bk, items, head, headAr, total) {
  const mins = total || items.reduce(function (s, it) { return s + parseInt(it[3], 10); }, 0);
  return '<section class="card pp-card" style="--bk:' + bk.color + '">' +
    '<div class="pp-head"><span class="pp-ico">' + icon('target') + '</span><span class="pp-t"><small>Ton plan du jour · ≈ ' + mins + ' min</small><strong>' + head + '</strong>' +
      (showAr() ? '<span class="pp-ar" lang="ar" dir="rtl">' + headAr + '</span>' : '') + '</span></div>' +
    '<ol class="pp-list">' + items.map(function (it, i) {
      const inner = '<span class="pp-n">' + (i + 1) + '</span>' +
        '<span class="pp-x"><strong>' + esc(it[1]) + '</strong><small>' + esc(it[2]) + '</small></span><span class="pp-min">' + icon('timer') + it[3] + '</span>';
      // « st:<book> » opens the choice of the contrôle's chapters
      return '<li>' + (/^st:/.test(it[4]) ? '<button type="button" class="pp-item" data-st="open" data-b="' + it[4].slice(3) + '">' + inner + '</button>'
        : '<a class="pp-item' + (it[5] ? ' main' : '') + '" href="' + it[4] + '">' + inner + '</a>') + '</li>';
    }).join('') + '</ol></section>';
}

// the date of the next contrôle, or a button to set it
function ctrlChip(bk) {
  const n = ctrlDays(bk.id);
  if (n !== null && n >= 0) return '<a class="td-chip' + (n <= 3 ? ' hot' : '') + '" href="#/devoir/' + bk.id + '">' + icon('calendar') + (n === 0 ? '<b>Contrôle</b> aujourd’hui' : '<b>J-' + n + '</b> contrôle') + '</a>';
  return '<button type="button" class="td-chip" data-st="open" data-b="' + bk.id + '">' + icon('calendar') + 'Date du contrôle ?</button>';
}

// "Aujourd'hui": the first screen of a student who has a profile
function todayHero(bk, ch, resuming, g) {
  const st = store.streak(), played = store.playedToday(), gs = globalStats();
  const days = daysLeft();
  const m = mastery(bk.id, ch.n);
  const steps = stepReached(bk.id + ':' + ch.n);
  const stepTxt = store.isRead(bk.id, ch.n) ? 'Chapitre terminé · révise-le' : resuming && steps ? 'Étape ' + Math.min(steps + 1, 5) + ' sur 5 · ' + STEP_NAMES[Math.min(steps, 4)] : '5 étapes : lire, comprendre, mots, quiz, examen';
  const chips = [
    '<a class="td-chip' + (st ? ' hot' : '') + '" href="#/mots/jour/jeu">' + icon('flame') + '<b>' + st + '</b> jour' + (st > 1 ? 's' : '') + ' de suite</a>',
    isCtrl() ? ctrlChip(bk) : days >= 0 ? '<a class="td-chip" href="' + (days <= 10 ? '#/revision' : '#/examen') + '">' + icon('calendar') + (days === 0 ? '<b>Jour J</b>' : '<b>J-' + days + '</b> examen régional') + '</a>' : '',
    '<a class="td-chip" href="#/mots">' + icon('layers') + (gs.due ? '<b>' + gs.due + '</b> mot' + (gs.due > 1 ? 's' : '') + ' à réviser' : '<b>' + gs.done + '</b> mots acquis') + '</a>',
    '<span class="td-chip">' + icon('sparkles') + '<b>' + store.xp() + '</b> XP</span>'
  ].join('');
  return '<section class="today" style="--bk:' + bk.color + '">' +
    '<div class="td-top"><a class="td-av" href="#/profil" aria-label="Mon profil">' + myAvatar() + '</a>' +
      '<div class="td-hi"><span class="td-hello">' + g[0] + ', ' + esc(firstName()) + '</span><h1>Aujourd’hui</h1>' +
        (showAr() ? '<span class="td-ar" lang="ar">' + g[1] + ' — برنامجك اليوم</span>' : '') + '</div></div>' +
    '<div class="td-chips">' + chips + '</div>' +
    '<a class="td-main" href="#/livre/' + bk.id + '/chapitre/' + ch.n + '">' +
      '<span class="td-art">' + vignette(ch.n, '', bk.id) + '</span>' +
      '<span class="td-body"><small>' + (resuming ? 'Continuer' : bk.unitLabel === 'Partie' ? 'Prochaine partie' : 'Prochain chapitre') + (isCtrl() && scope(bk.id) ? ' du contrôle' : '') + ' · ' + esc(bk.title) + '</small>' +
        '<strong>' + bk.unitLabel + ' ' + ch.n + ' · ' + esc(ch.title) + '</strong>' +
        '<span class="td-step">' + pips(m.level) + '<span>' + stepTxt + '</span></span></span>' +
      '<span class="td-go">' + icon('play') + '</span></a>' +
    '<a class="td-words' + (played ? ' done' : '') + '" href="#/mots/jour/jeu">' + icon(played ? 'check-circle' : 'type') +
      '<span>' + (played ? 'Mots du jour : objectif atteint' : 'Mots du jour · 5 minutes') + '</span>' + icon('arrow') + '</a>' +
  '</section>';
}

function homeWords() {
  const g = globalStats(), st = store.streak(), done = store.playedToday();
  return '<a class="card home-words' + (done ? ' done' : '') + '" href="#/mots/jour/jeu">' +
    '<span class="hw-flame' + (st ? ' on' : '') + '">' + icon('flame') + '<b>' + st + '</b></span>' +
    '<span class="hw-text"><span class="small muted">' + (st ? 'Série de ' + st + ' jour' + (st > 1 ? 's' : '') : 'Commence ta série') + ' · ' + store.xp() + ' XP</span>' +
    '<strong>' + (done ? 'Session du jour terminée' : (g.due ? g.due + ' mot' + (g.due > 1 ? 's' : '') + ' à réviser' : 'Apprends tes mots du jour')) + '</strong>' +
    '<span class="small">' + g.done + ' / ' + g.total + ' mots acquis</span></span>' +
    '<span class="btn btn-gold">' + icon('play') + ' ' + (done ? 'Rejouer' : 'Jouer') + '</span></a>';
}

function tile(href, ico, bg, title, sub) {
  return '<a class="tile" href="' + href + '"><span class="tile-ico" style="background:' + bg + '">' + icon(ico) + '</span><span><h3>' + title + '</h3><p>' + sub + '</p></span></a>';
}

// ---------------------------------------------------------------- book
function bookView(id) {
  const b = getBook(id);
  if (!b) return { title: 'Introuvable', html: view(['<div class="card">Œuvre introuvable.</div>']) };

  const fiche = '<table class="fiche fiche-anim"><tbody>' + b.fiche.map(function (r, i) {
    return '<tr style="--k:' + i + '"><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>';
  }).join('') + '</tbody></table>';

  const intro = (b.intro || []).map(function (s) {
    return '<details class="card"' + (s.open ? ' open' : '') + '><summary>' + icon(s.ico) + ' ' + s.title + '</summary>' + bi(s.fr, s.ar) + '</details>';
  }).join('');

  let persos = '';
  if ((b.personnages || []).length) {
    persos = GROUPS.map(function (g) {
      const list = b.personnages.filter(function (p) { return (CAST[p.nom] || [0, 0, 'autres'])[2] === g[0]; });
      if (!list.length) return '';
      return '<p class="group-title">' + g[1] + '</p><div class="persos">' + list.map(function (p) {
        const c = CAST[p.nom] || ['homme', '#f4ecdf'];
        return '<div class="card perso">' + avatar(c[0], c[1]) + '<div><h3>' + p.nom + (showAr() ? arInline(p.ar) : '') + '</h3><p class="small">' + p.role + '</p>' +
          (showAr() && p.roleAr ? '<p class="small ar-inline" lang="ar" style="display:block;color:#8a5a00">' + p.roleAr + '</p>' : '') + '</div></div>';
      }).join('') + '</div>';
    }).join('');
  }

  const themes = (b.themes || []).map(function (t) {
    return '<details class="card"><summary>' + t.titre + (showAr() ? arInline(t.titreAr) : '') + '</summary>' + bi(t.fr, t.ar) + '</details>';
  }).join('');

  let chapters, house = '', timeline = '';
  if (b.available) {
    chapters = '<ul class="chapter-list">' + b.chapters.map(function (c) {
      const done = store.isRead(b.id, c.n);
      const q = store.quizResult(b.id, c.n);
      // Le Dernier Jour: the three places of the novel separate the chapters
      const part = c.part && (c.n === 1 || b.chapters[c.n - 2].part !== c.part) ? '<li class="ch-part">' + icon('pin') + ' ' + esc(c.part) + '</li>' : '';
      const sc = scope(b.id), inC = sc && sc.indexOf(c.n) !== -1;
      return part + '<li><a class="chapter-item' + (sc && !inC ? ' ch-off' : '') + '" href="#/livre/' + b.id + '/chapitre/' + c.n + '">' +
        '<span class="ch-thumb">' + vignette(c.n, '', b.id) + (done ? '<span class="ch-check">✓</span>' : '') + '</span>' +
        '<span class="ch-text"><span class="ch-meta">' + (inC ? '<em class="ch-ctrl">' + icon('timer') + 'Contrôle</em>' : '') + b.unitLabel + ' ' + c.n + ' · ' + mastery(b.id, c.n).name + (q ? ' · Quiz ' + q.score + '/' + q.total : '') + '</span>' +
        '<strong>' + esc(c.title) + '</strong>' +
        (showAr() ? '<span class="ar-inline small muted" lang="ar">' + c.titleAr + '</span>' : '') +
        '</span>' + pips(mastery(b.id, c.n).level) + '<span class="ch-go" aria-hidden="true">›</span></a></li>';
    }).join('') + '</ul>';

    if (b.id === 'boite') {
      house = section('maison', 'home', 'La maison Dar Chouafa', 'Touche un étage pour savoir qui y habite.') +
        '<div class="card"><div class="house-wrap">' + HOUSE + '<div class="house-info" id="house-info">' + houseInfo(2) + '</div></div>' + memoCta(b.id + '-maison', 'Jeu : qui habite où ?') + '</div>';
    }
    // the story at a glance, right under the title: read chapters, where the student is now
    const lp = store.last(), here = lp && lp.book === b.id && b.chapters[lp.ch - 1] ? lp.ch : 0;
    const cur = here || (b.chapters.filter(function (c) { return !store.isRead(b.id, c.n); })[0] || b.chapters[0]).n;
    const ab = b.unitLabel === 'Partie' ? 'P.' : 'Ch.';
    const readN = store.readCount(b.id, b.chapters.length);
    timeline = '<div class="card tl-card"><div class="tl-head"><span class="tl-title">' + icon('clock') + ' <strong>La frise de l’histoire</strong></span>' +
        '<span class="small muted">' + readN + ' / ' + b.chapters.length + (b.unitLabel === 'Partie' ? ' parties lues' : ' chapitres lus') + '</span></div>' +
      '<div class="tl-wrap"><button type="button" class="tl-nav prev" data-action="tl-scroll" data-d="-1" aria-label="Reculer">‹</button>' +
      '<div class="timeline" id="timeline">' + b.chapters.map(function (c, i) {
        const done = store.isRead(b.id, c.n), now = c.n === cur;
        return '<a class="tl-item' + (done ? ' done' : '') + (now ? ' here' : '') + '" style="--k:' + Math.min(i, 14) + '" href="#/livre/' + b.id + '/chapitre/' + c.n + '">' +
          (now ? '<span class="tl-pin">' + icon('pin') + ' Tu es ici</span>' : '') +
          '<span class="tl-pic">' + vignette(c.n, '', b.id) + (done ? '<span class="tl-ok">' + icon('check') + '</span>' : '') + '</span>' +
          '<b>' + ab + ' ' + c.n + '</b><span>' + esc(c.title) + '</span></a>';
      }).join('') + '</div><button type="button" class="tl-nav next" data-action="tl-scroll" data-d="1" aria-label="Avancer">›</button></div>' +
      memoCta(b.id + '-frise', b.unitLabel === 'Partie' ? 'Jeu : l’ordre des parties' : 'Jeu : l’ordre des chapitres') + '</div>';
  } else {
    chapters = '<div class="card center">' + BOX_ART.replace('class="art box-art"', 'class="art box-art" style="width:120px"') +
      '<h3>Contenu en préparation</h3><p class="muted">Les ' + b.plannedUnits + ' seront ajoutés bientôt, avec le texte, les explications en français et en arabe, les cours, les quiz et les examens corrigés.</p>' +
      (showAr() ? '<div class="ar" dir="rtl" lang="ar">المحتوى قيد الإعداد: سيتم إضافة النص والشروح والدروس والتمارين قريبا.</div>' : '') + '</div>';
  }

  const total = b.chapters.length;
  const done = store.readCount(b.id, total);

  return {
    title: b.title,
    note: { key: 'book:' + b.id, label: b.title },
    html: view([
      '<div class="card chapter-head" style="background:' + b.color + '"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + b.genre + '</span>' +
        '<h1>' + esc(b.title) + '</h1>' +
        '<p class="ar-title" lang="ar">' + b.titleAr + '</p>' +
        '<p style="color:rgba(255,255,255,.85);margin:8px 0 0">' + esc(b.author) + ' · ' + b.year + '</p>' +
        (b.available ? progressBar(done, total, '#e9a23b') + '<span class="small" style="color:rgba(255,255,255,.85)">' + done + ' / ' + total + ' lus</span>' : '') +
      '</div><div class="head-art">' + (b.id === 'boite' ? BOX_ART : vignette(1, '', b.id)) + '</div></div></div>',
      b.fullText ? '<a class="card read-cta" href="#/livre/' + b.id + '/chapitre/1/lire"><span class="rc-ico" aria-hidden="true">' + icon('book-open') + '</span>' +
        '<span class="rc-text"><strong>Le texte intégral est dans Miftah</strong><span>Les ' + b.chapters.length + ' chapitres de ' + esc(b.author) + ', à lire et à écouter, avec l’explication de chaque chapitre.</span></span><span class="ch-go" aria-hidden="true">›</span></a>' : '',
      b.available ? timeline : '',
      '<div class="card"><p>' + b.short + '</p>' + (showAr() && b.shortAr ? '<div class="ar" dir="rtl" lang="ar">' + b.shortAr + '</div>' : '') + '</div>',
      section('fiche', 'id', 'Fiche d’identité', 'La 1re question de l’examen : sache-la par cœur !'),
      b.available ? '<a class="rs-cta" href="#/livre/' + b.id + '/fiche"><span class="rs-ctaico">' + icon('print') + '</span><span><b>Fiche veille d’examen</b><small>Tout ' + esc(b.title) + ' sur une page, à imprimer ou en PDF</small></span>' + icon('arrow') + '</a>' : '',
      '<div class="card fiche-card">' + fiche + memoCta(b.id + '-fiche', 'Mémorise la fiche en jouant') + memoCta('memo-mix', 'Le grand mélange : ne confonds plus les œuvres') + '</div>',
      intro ? section('comprendre', 'bulb', 'Comprendre l’œuvre') : '',
      intro ? '<div>' + intro + '</div>' : '',
      house,
      persos ? section('personnages', 'users', 'Les personnages') : '',
      persos ? '<div>' + charMap(b) + persos + memoCta(b.id + '-persos', 'Jeu : reconnais les personnages', true) + '</div>' : '',
      themes ? section('themes', 'layers', 'Les grands thèmes') : '',
      themes ? '<div>' + themes + memoCta(b.id + '-themes', 'Jeu : retiens les thèmes', true) + '</div>' : '',
      section('chapitres', 'book-open', b.unitLabel === 'Chapitre' ? 'Les chapitres' : 'Le découpage'),
      chapters
    ]),
    after: function () {
      bindCharMap(app, b);
      const f = app.querySelector('.house .floor[data-f="2"]'); if (f) f.classList.add('on');
      // the frise opens on the current chapter
      const tl = document.getElementById('timeline'), h = tl && tl.querySelector('.here');
      if (h) tl.scrollLeft = Math.max(0, h.offsetLeft - tl.clientWidth / 2 + h.offsetWidth / 2);
    }
  };
}

// "Retiens l'œuvre": a small bar under a block, with the progress of its memo game
function memoCta(deckId, label, card) {
  const d = getDeck(deckId);
  if (!d) return '';
  const s = deckStats(d), pct = s.total ? Math.round(s.done / s.total * 100) : 0;
  return '<a class="memo-cta' + (card ? ' card' : '') + (s.done === s.total ? ' all' : '') + '" href="#/mots/' + deckId + '/jeu">' +
    '<span class="mc-ico">' + icon(s.done === s.total ? 'check' : 'target') + '</span>' +
    '<span class="mc-body"><strong>' + label + '</strong><span class="mc-meter"><i style="transform:scaleX(' + (pct / 100).toFixed(2) + ')"></i></span>' +
    '<span class="small muted">' + s.done + ' / ' + s.total + ' retenus' + (s.due ? ' · ' + s.due + ' à revoir' : '') + '</span></span>' +
    '<span class="btn btn-accent btn-sm">' + icon('play') + ' ' + (s.done ? 'Rejouer' : 'Jouer') + '</span></a>';
}

function houseInfo(f) {
  const h = HOUSE_INFO[f];
  return bi(h.fr, h.ar, { label: false });
}

/// The chapter page in 5 steps, one at a time, like a lesson: read, understand, words, quiz, exam question.
// The furthest step reached is kept in settings.chSteps[book:n]; finishing step 5 marks the chapter as read.
const STEP_NAMES = ['Lire', 'Comprendre', 'Mots', 'Quiz', 'Examen'];
const STEP_ICO = ['headphones', 'bulb', 'type', 'target', 'exam'];
function stepReached(key) {
  const v = parseInt((store.settings().chSteps || {})[key], 10);   // a backup file could hold anything
  return v > 0 ? Math.min(v, 4) : 0;
}
function saveStep(key, i) {
  const all = Object.assign({}, store.settings().chSteps || {});
  if ((all[key] || 0) >= i) return;
  all[key] = i;
  store.setSetting('chSteps', all);
}
let chapterOpen = {};   // the step shown for each chapter during this visit

function stepsNav(key, cur, reached, b, n) {
  const quiz = !!store.quizResult(b.id, n), read = store.isRead(b.id, n);
  return '<nav class="steps" id="ch-steps" aria-label="Les étapes du chapitre">' +
    '<div class="st-track" aria-hidden="true"><span id="st-fill" data-to="' + (cur / 4).toFixed(3) + '" style="transform:scaleX(' + (motionOK() ? 0 : cur / 4).toFixed(3) + ')"></span></div>' +
    '<ol>' + STEP_NAMES.map(function (name, i) {
      const done = read || i < reached || (i === 3 && quiz);
      return '<li><button type="button" class="st' + (i === cur ? ' on' : '') + (done ? ' done' : '') + '" data-action="ch-step" data-step="' + i + '"' +
        (i === cur ? ' aria-current="step"' : '') + ' aria-label="Étape ' + (i + 1) + ' : ' + name + (done ? ', faite' : '') + '">' +
        '<span class="st-n">' + (done && i !== cur ? icon('check') : icon(STEP_ICO[i])) + '</span><span class="st-l">' + name + '</span></button></li>';
    }).join('') + '</ol></nav>';
}

// « Les détails à retenir »: the precise facts of a chapter in order, and where it sits (before / after) for « situer le passage »
function faitsHtml(b, n, c) {
  if (!c.faits || !c.faits.length) return '';
  const prev = b.chapters[n - 2], next = b.chapters[n], U = b.unitLabel;
  const place = '<div class="ft-place">' +
    '<span class="ft-side"><small>' + icon('arrow') + ' Avant</small>' + (prev ? U + ' ' + prev.n + ' · ' + esc(prev.title) : 'Début de l’œuvre') + '</span>' +
    '<span class="ft-side ft-after"><small>Après ' + icon('arrow') + '</small>' + (next ? U + ' ' + next.n + ' · ' + esc(next.title) : 'Fin de l’œuvre') + '</span></div>';
  return section('faits', 'list', 'Les détails à retenir', 'Ce qui se passe, dans l’ordre, avec les noms et les lieux. Utile pour situer un passage à l’examen.') +
    '<div class="card ft-card">' + place + '<ol class="ft-list">' + c.faits.map(function (f) {
      return '<li><span class="ft-fr">' + f[0] + '</span>' + (showAr() && f[1] ? '<span class="ft-ar" dir="rtl" lang="ar">' + f[1] + '</span>' : '') + '</li>';
    }).join('') + '</ol></div>';
}

// « Chapitre 3 / 12 » in big letters at the top of a chapter (and of its reader)
function unitNo(b, n) {
  return '<p class="unit-no"><span class="un-l">' + b.unitLabel + '</span><span class="un-n">' + n + '</span><span class="un-t">/ ' + b.chapters.length + '</span></p>';
}
// the next chapter shows only once the student is at the last step, or has finished this one
function nextOpen(b, n, step) { return step >= 4 || store.isRead(b.id, n); }

function stepFoot(i) {
  if (i >= 4) return '';
  return '<div class="st-foot"><button type="button" class="btn btn-gold btn-lg" data-action="ch-step" data-step="' + (i + 1) + '">' +
    'Étape suivante : ' + STEP_NAMES[i + 1] + ' ' + icon('arrow') + '</button></div>';
}

function finishCard(b, n, done) {
  const next = b.chapters[n];
  const exam = EXAMS.filter(function (e) { return e.book === b.id && e.extrait.chapter === n; })[0];
  const U = b.unitLabel, le = U === 'Partie' ? 'la partie' : 'le chapitre';
  if (!done) {
    return '<div class="card st-finish center" id="ch-finish"><p style="margin-top:0"><strong>Tu as fait les cinq étapes ?</strong><br>' +
      '<span class="small muted">Termine ' + le + ' pour avancer sur ton parcours.</span></p>' +
      '<button type="button" class="btn btn-gold btn-lg" data-action="ch-finish" data-book="' + b.id + '" data-ch="' + n + '">' + icon('check-circle') + ' Terminer ' + le + ' ' + n + '</button></div>';
  }
  return '<div class="card st-finish st-won center" id="ch-finish">' +
    '<span class="st-medal">' + icon('trophy') + '</span>' +
    '<h2>' + U + ' ' + n + (U === 'Partie' ? ' terminée' : ' terminé') + ' !</h2>' +
    '<p class="muted" style="margin-top:0">' + store.readCount(b.id, b.chapters.length) + ' / ' + b.chapters.length + (U === 'Partie' ? ' parties lues · ' : ' chapitres lus · ') + mastery(b.id, n).name + '</p>' +
    '<div class="row st-won-row">' +
      (next ? '<a class="btn btn-gold btn-lg" href="#/livre/' + b.id + '/chapitre/' + next.n + '">' + U + ' ' + next.n + ' ' + icon('arrow') + '</a>' : '<a class="btn btn-gold btn-lg" href="#/livre/' + b.id + '/examens">' + icon('exam') + ' Passer un examen</a>') +
      (exam ? '<a class="btn btn-soft" href="#/examen/' + exam.id + '">' + icon('timer') + ' Examen sur ' + (U === 'Partie' ? 'cette partie' : 'ce chapitre') + '</a>' : '') +
    '</div>' +
    '<button type="button" class="btn btn-ghost small" data-action="read" data-book="' + b.id + '" data-ch="' + n + '">Marquer comme non terminé</button></div>';
}

// ---------------------------------------------------------------- chapter
function chapterView(id, nStr) {
  const b = getBook(id);
  const n = parseInt(nStr, 10);
  const c = b && b.chapters[n - 1];
  if (!c) return { title: 'Introuvable', html: view(['<div class="card">Chapitre introuvable.</div>']) };
  store.setLast(b.id, n);

  const key = b.id + ':' + n;
  const done = store.isRead(b.id, n);
  const prev = b.chapters[n - 2];
  const next = b.chapters[n];
  const scenes = (b.id === 'boite' && EXTRA.details[n]) || [];
  const reached = stepReached(key);
  const cur = chapterOpen[key] !== undefined ? chapterOpen[key] : (done ? 0 : Math.min(reached, 4));
  chapterOpen[key] = cur;

  const detail = scenes.length ? '<div class="card"><div class="scenes">' + scenes.map(function (s, i) {
    return '<div class="scene"><h3>Scène ' + (i + 1) + ' · ' + s.t + '</h3><p>' + s.fr + '</p>' +
      (showAr() ? '<div class="ar" dir="rtl" lang="ar">' + s.ar + '</div>' : '') +
      '<p class="what">' + icon('bulb') + ' ' + s.what + '</p></div>';
  }).join('') + '</div></div>' : '';

  const essentiel = c.essentiel.map(function (k, i) {
    return '<div class="keypoint"><span class="kp-num">' + (i + 1) + '</span><div class="kp-body">' + bi(k.fr, k.ar, { label: false }) + '</div></div>';
  }).join('');

  const deck = getDeck(b.id + '-' + n);
  const vocab = deck ? vocabBlock(deck) : '<div class="vocab">' + c.vocab.map(function (v, i) {
    return '<button type="button" class="vcard" data-action="flip" aria-expanded="false" data-i="' + i + '">' +
      '<span class="w">' + v.w + '</span><span class="d" hidden>' + v.d + '</span>' +
      (showAr() ? '<span class="a" lang="ar" hidden>' + v.a + '</span>' : '') +
      '<span class="hint">Touche pour voir le sens</span></button>';
  }).join('') + '</div>';

  const prevQuiz = store.quizResult(b.id, n);

  function qCard(q, qi) {
    const qid = 'q-' + key + '-' + qi;
    return '<div class="card eq">' +
      '<span class="chip chip-blue pts">' + q.pts + ' pt' + (q.pts > 1 ? 's' : '') + '</span>' +
      '<p><strong>' + q.q + '</strong></p>' +
      '<label class="small muted" for="' + qid + '">Ta réponse</label>' +
      '<textarea id="' + qid + '" data-note="ans:' + key + ':' + qi + '" placeholder="Écris une phrase complète…">' + esc(store.note('ans:' + key + ':' + qi)) + '</textarea>' +
      '<div class="row" style="margin-top:10px">' +
        '<button type="button" class="btn" data-action="correct" data-book="' + b.id + '" data-ch="' + n + '" data-qi="' + qi + '" data-target="' + qid + '">' + icon('sparkles') + ' Corriger ma réponse</button>' +
        '<button type="button" class="btn btn-ghost" data-action="model">Voir la réponse modèle</button>' +
      '</div>' +
      '<div class="model" hidden><strong>Réponse modèle :</strong> ' + q.model + '</div>' +
      '<div class="fb-slot"></div>' +
      '</div>';
  }
  const questions = c.questions.map(qCard).join('');
  // more practice: three at first, the others on demand
  const extra = (c.questionsPlus || []).map(function (q, i) { return qCard(q, 'p' + i); });
  const more = extra.length ? section('plus-questions', 'layers', 'Encore ' + extra.length + ' questions pour t’entraîner', 'Mêmes types de questions que le jour de l’examen : repérage, figures, lexique, langue, ton avis.') +
    '<div>' + extra.slice(0, 3).join('') + '</div>' +
    (extra.length > 3 ? '<div class="more-box" hidden>' + extra.slice(3).join('') + '</div><div class="center"><button type="button" class="btn btn-soft" data-action="show-more">' +
      icon('layers') + ' Afficher ' + (extra.length - 3) + ' questions de plus</button></div>' : '') : '';
  // the real questions of the exams (real and mock) on this chapter, as they were asked
  const exOn = EXAMS.filter(function (e) { return e.book === b.id && e.extrait.chapter === n; })
    .sort(function (x, y) { return (x.type === 'reel' ? 0 : 1) - (y.type === 'reel' ? 0 : 1); });
  const savedBank = store.examState('banque').answers;
  const fromExams = exOn.length ? section('tombees', 'exam', 'Tombées aux examens sur ' + (b.unitLabel === 'Partie' ? 'cette partie' : 'ce chapitre'),
      exOn.reduce(function (s, e) { return s + e.questions.length; }, 0) + ' questions de ' + exOn.length + ' examen' + (exOn.length > 1 ? 's' : '') + ', à faire ici. Tes réponses sont aussi gardées dans la banque de questions.') +
    exOn.map(function (e, ei) {
      const cards = e.questions.map(function (q, qi) {
        const k = e.id + '#' + qi, tid = 'tq-' + ei + '-' + qi;
        return '<div class="eq eq-in">' +
          '<span class="chip chip-blue pts">' + String(q.pts).replace('.', ',') + ' pt' + (q.pts > 1 ? 's' : '') + '</span>' +
          '<p><strong>' + q.q + '</strong></p>' +
          '<textarea id="' + tid + '" data-bank="' + k + '" aria-label="Ta réponse" placeholder="Ta réponse…">' + esc(savedBank[k] || '') + '</textarea>' +
          '<div class="row" style="margin-top:10px"><button type="button" class="btn" data-action="correct-exam" data-exam="' + e.id + '" data-qi="' + qi + '" data-target="' + tid + '">' + icon('sparkles') + ' Corriger</button>' +
          '<button type="button" class="btn btn-ghost" data-action="model">Voir le corrigé</button></div>' +
          '<div class="model" hidden>' + modelHtml(e, q) + '</div><div class="fb-slot"></div></div>';
      }).join('');
      return '<details class="card ex-group"' + (ei === 0 ? ' open' : '') + '><summary><span class="exg-tag ' + (e.type === 'reel' ? 'reel' : '') + '">' + (e.type === 'reel' ? 'Examen réel' : 'Examen blanc') + '</span>' +
        '<strong>' + esc(examLabel(e)) + '</strong><span class="small muted">' + e.questions.length + ' questions</span></summary>' +
        '<p class="small exg-desc">' + icon('book') + ' ' + e.extrait.desc + '</p>' +
        (e.extrait.texte ? '<details class="exg-text"><summary>Lire l’extrait</summary><div class="ex-texte">' + [].concat(e.extrait.texte).map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></details>' : '') +
        cards + '<p class="exg-foot"><a class="btn btn-ghost btn-sm" href="#/examen/' + e.id + '">' + icon('timer') + ' Faire cet examen complet en 2 h</a></p></details>';
    }).join('') : '';

  const full = hasReader(b, n);
  const readCta = full ? '<a class="card read-cta" href="#/livre/' + b.id + '/chapitre/' + n + '/lire">' +
      '<span class="rc-ico" aria-hidden="true">' + icon('headphones') + '</span><span class="rc-text"><strong>' +
      (b.fullText ? 'Lire et écouter le texte intégral' : 'Lire et écouter le récit détaillé') + '</strong>' +
      '<span>' + (b.fullText ? 'Le vrai texte de ' + esc(b.author) + ', phrase par phrase · lecture audio' : 'Résumé long, raconté par Miftah' + (showAr() ? ', avec l’arabe' : '') + ' · lecture audio') + '</span>' +
      (b.fullText ? '' : '<em class="rc-own">' + icon('alert') + ' Ce n’est pas le texte original de ' + esc(b.author) + '</em>') + '</span>' +
      '<span class="ch-go" aria-hidden="true">›</span></a>' : '';
  const notice = !b.fullText ? '<div class="notice">' + icon('book') + ' Le texte ' + (b.id === 'antigone' ? 'de la pièce' : 'intégral du roman') + ' est protégé par le droit d’auteur : lis-le dans ton livre, puis utilise ce récit détaillé pour bien comprendre et réviser.</div>' : '';

  function panel(i, inner) {
    return '<section class="step-panel" data-panel="' + i + '"' + (i === cur ? '' : ' hidden') + ' aria-label="Étape ' + (i + 1) + ' : ' + STEP_NAMES[i] + '">' + inner + stepFoot(i) + '</section>';
  }
  const panels =
    panel(0, readCta +
      section('resume', 'book-open', 'Résumé ' + (b.unitLabel === 'Partie' ? 'de la partie' : 'du chapitre'), 'L’essentiel en deux paragraphes' + (showAr() ? ', avec la traduction.' : '.')) +
      '<div class="card">' + bi(c.resume, c.resumeAr) + '</div>' +
      faitsHtml(b, n, c) +
      (detail ? section('detail', 'scenes', 'Le chapitre en détail', 'Scène par scène, ce qui se passe et ce que cela montre.') + detail : '') + notice) +
    panel(1, section('essentiel', 'star', 'L’essentiel à retenir', 'Les idées que l’examen demande le plus souvent.') +
      '<div class="card">' + essentiel +
        '<p class="small muted" style="margin:12px 0 6px">Les personnages du chapitre :</p><div class="row">' + c.personnages.map(function (p) { return '<span class="chip">' + p + '</span>'; }).join('') + '</div></div>') +
    panel(2, section('vocab', 'type', 'Vocabulaire du chapitre', 'Retourne chaque carte. Coche « Je connais » si tu sais déjà le mot.') + vocab) +
    panel(3, section('quiz', 'target', 'Quiz : as-tu bien compris ?', prevQuiz ? 'Ton meilleur score : ' + prevQuiz.score + ' / ' + prevQuiz.total : 'Touche la bonne réponse.') +
      '<div class="card" id="quiz-box" data-scope="chapter">' + quizHtml(c.quiz) + '<div class="quiz-score"></div></div>') +
    panel(4, section('questions', 'exam', 'Questions type examen', 'Comme à l’examen régional. Écris ta réponse et fais-la corriger.') +
      '<div>' + questions + '</div>' + more + fromExams +
      '<a class="card dv-cta" href="#/devoir/' + b.id + '/' + n + '"><span class="dv-cta-ico">' + icon('timer') + '</span><span><b>Un devoir surveillé sur ' + (b.unitLabel === 'Partie' ? 'cette partie' : 'ce chapitre') + '</b><small>1 h chrono, un texte, des questions et une production écrite, noté sur 20.</small></span>' + icon('arrow') + '</a>' +
      finishCard(b, n, done) + gameCard());

  return {
    title: b.unitLabel + ' ' + n,
    note: { key: key, label: b.title + ' · ' + b.unitLabel + ' ' + n + ' : ' + c.title },
    html: view([
      '<div class="card chapter-head" style="background:' + b.color + '"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + esc(b.title) + (c.part ? ' · ' + esc(c.part) : '') + '</span>' +
        unitNo(b, n) +
        '<h1>' + esc(c.title) + '</h1>' +
        '<p class="ar-title" lang="ar">' + c.titleAr + '</p>' +
      '</div><div class="head-art">' + vignette(n, '', b.id) + '</div></div></div>',
      masteryCard(b, n),
      stepsNav(key, cur, reached, b, n),
      '<div class="step-panels" id="step-panels">' + panels + '</div>',
      section('assistant', 'chat', 'Pose ta question', 'Tu n’as pas compris quelque chose ? Ton prof IA te répond tout de suite.'),
      chatHtml(key, b.id, n),
      pager(b,
        prev ? unitCard(b, prev, 'prev', '#/livre/' + b.id + '/chapitre/' + prev.n, 'Précédent')
          : linkCard(b, 'prev', '#/livre/' + b.id, 'list', 'Retour', 'Le sommaire', esc(b.title)),
        (next ? unitCard(b, next, 'next', '#/livre/' + b.id + '/chapitre/' + next.n, 'Suivant')
          : linkCard(b, 'next', '#/livre/' + b.id + '/examens', 'exam', 'Œuvre terminée', 'Les examens', 'Entraîne-toi sur toute l’œuvre'))
          .replace('<a class="pg-card pg-next"', '<a class="pg-card pg-next" id="ch-next"' + (nextOpen(b, n, cur) ? '' : ' hidden')))
    ]),
    // the original text helps the AI teacher: load it in the background
    after: function () {
      if (b.fullText) loadDJ().catch(function () {});
      // the step bar fills up to the current step when the page opens
      const fill = document.getElementById('st-fill');
      if (fill) setTimeout(function () { fill.style.transform = 'scaleX(' + fill.getAttribute('data-to') + ')'; }, 120);
    }
  };
}

// show step i of the open chapter (no new render: answers being typed stay)
function showStep(i, scroll) {
  const m = location.hash.match(/^#\/livre\/([\w-]+)\/chapitre\/(\d+)$/);
  if (!m) return;
  const key = m[1] + ':' + m[2];
  chapterOpen[key] = i;
  saveStep(key, i);
  const panels = app.querySelectorAll('.step-panel');
  for (let k = 0; k < panels.length; k++) {
    const on = k === i;
    panels[k].hidden = !on;
    if (on) { panels[k].classList.remove('st-in'); void panels[k].offsetWidth; panels[k].classList.add('st-in'); }
  }
  const btns = app.querySelectorAll('#ch-steps .st');
  const reached = stepReached(key);
  for (let j = 0; j < btns.length; j++) {
    const on = j === i, was = btns[j].classList.contains('done'), done = j < reached || was;
    if (done && !was) btns[j].classList.add('just-done');
    if (on) { btns[j].classList.remove('st-go'); void btns[j].offsetWidth; btns[j].classList.add('st-go'); }
    btns[j].classList.toggle('on', on);
    btns[j].classList.toggle('done', done);
    if (on) btns[j].setAttribute('aria-current', 'step'); else btns[j].removeAttribute('aria-current');
    btns[j].querySelector('.st-n').innerHTML = done && !on ? icon('check') : icon(STEP_ICO[j]);
  }
  const fill = document.getElementById('st-fill');
  if (fill) fill.style.transform = 'scaleX(' + (i / 4).toFixed(3) + ')';
  const nx = document.getElementById('ch-next');
  if (nx && nx.hidden && nextOpen(getBook(m[1]), parseInt(m[2], 10), i)) { nx.hidden = false; nx.classList.add('pg-unlock'); }
  // bring the top of the new step just under the (sticky) step bar
  const nav = document.getElementById('ch-steps'), box = document.getElementById('step-panels');
  if (scroll && nav && box) {
    // where the bar sits once it sticks (not where it is now, before the page moves)
    const stuck = parseFloat(window.getComputedStyle(nav).top) || 0;
    const under = stuck + nav.offsetHeight + 14, top = box.getBoundingClientRect().top;
    if (top < under || top > window.innerHeight * 0.5) window.scrollTo(0, Math.max(0, window.pageYOffset + top - under));
  }
  const panel = panels[i];
  if (panel) animateBars(panel);
}

// ---------------------------------------------------------------- reader (full chapter + audio)
const PLAY_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';

function readerView(id, nStr) {
  const b = getBook(id);
  const n = parseInt(nStr, 10);
  const c = b && b.chapters[n - 1];
  const items = c ? readerItems(b, n) : null;
  if (c && items === undefined) {
    // Le Dernier Jour: the text arrives in a moment (one file for the whole novel, then kept offline)
    const here = location.hash;
    return {
      title: 'Lecture · ' + b.unitLabel + ' ' + n,
      html: view(['<div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Ouverture du texte de ' + esc(b.author) + '…</p></div>']),
      after: function () {
        loadDJ().then(function () { if (location.hash === here) render(); })
          .catch(function () { toast('Le texte n’a pas pu être chargé. Vérifie ta connexion.'); });
      }
    };
  }
  if (!c || !items) return { title: 'Introuvable', html: view(['<div class="card">Lecture indisponible pour ce chapitre.</div>']) };
  store.setLast(b.id, n);
  const next = b.chapters[n];
  const ok = ttsSupported() || !!window.Audio;
  const hasAr = items.some(function (p) { return !!p.ar; });

  const paras = items.map(function (p, i) {
    const ss = splitParagraph(p.fr).map(function (s, k) { return '<span class="rd-s" data-s="' + k + '">' + esc(s) + '</span>'; }).join(' ');
    return '<div class="rd-p' + (p.h ? ' rd-h' : '') + '" data-i="' + i + '" data-action="rd-from" role="button" tabindex="0" aria-label="Écouter à partir de ce paragraphe">' +
      (p.h ? '<h2 class="rd-fr">' + ss + '</h2>' : '<p class="rd-fr">' + ss + '</p>') + (showAr() && p.ar ? '<p class="rd-ar" lang="ar" dir="rtl">' + p.ar + '</p>' : '') + '</div>';
  }).join('');

  const segs = items.map(function (p, i) { return '<button type="button" class="pl-seg" data-action="rd-seg" data-i="' + i + '" aria-label="Paragraphe ' + (i + 1) + '"><span></span></button>'; }).join('');
  const player = ok ? '<div class="player" id="player" role="region" aria-label="Lecture audio">' +
      '<div class="pl-segs">' + segs + '</div>' +
      '<div class="pl-row">' +
        '<button type="button" class="pl-play" id="pl-play" data-action="rd-play" aria-label="Écouter"><span class="pl-ico">' + PLAY_ICON + '</span></button>' +
        '<span class="pl-info"><strong id="pl-status"><span class="pl-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span id="pl-st">Écouter le chapitre</span></strong><span id="pl-pos">Paragraphe 1 / ' + items.length + '</span></span>' +
        '<button type="button" class="pl-btn" data-action="rd-prev" aria-label="Revenir en arrière"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 5v14M19 5L9 12l10 7z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="pl-btn" data-action="rd-next" aria-label="Paragraphe suivant"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M18 5v14M5 5l10 7-10 7z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>' +
        '<span class="pl-chips">' +
          '<button type="button" class="pl-chip" id="pl-rate" data-action="rd-rate" aria-label="Vitesse de lecture">' + rateLabel(store.settings().rate || 0.95) + '</button>' +
          '<button type="button" class="pl-chip pl-voice" id="pl-voice" data-action="rd-voice" aria-label="Choisir la voix" aria-expanded="false">' + icon('user') + '<span>Voix</span></button>' +
          (hasAr ? '<button type="button" class="pl-chip" id="pl-lang" data-action="rd-lang" aria-label="Langue de la voix">FR</button>' : '') +
        '</span>' +
      '</div>' +
      '<div class="pl-sheet" id="pl-sheet" hidden></div>' +
    '</div>'
    : '<div class="notice">' + icon('mute') + ' La lecture audio n’est pas disponible sur ce navigateur. Essaie avec Google Chrome sur Android.</div>';

  // Le Dernier Jour: the original is in French only, the Arabic summary of the chapter helps to follow it
  const arHelp = !hasAr && showAr() && c.resumeAr ? '<details class="card rd-help"><summary>' + icon('bulb') + ' Le chapitre expliqué en arabe</summary>' +
    '<div class="ar" dir="rtl" lang="ar">' + [].concat(c.resumeAr).join('<br><br>') + '</div></details>' : '';
  const source = b.fullText
    ? '<div class="notice small">' + icon('book') + ' Texte intégral de ' + esc(b.author) + ' (' + b.year + '), œuvre du domaine public, d’après l’édition du Project Gutenberg. ' +
      'Les mots difficiles sont expliqués dans l’étape « Mots » du chapitre.</div>'
    : '<div class="notice small">' + icon('book') + ' Pour les extraits de l’examen, lis aussi ' + (b.id === 'antigone' ? 'la pièce' : 'le roman') + ' dans ton livre : ce récit t’aide à le comprendre, il ne le remplace pas.</div>';
  // a retelling (La Boîte, Antigone) says clearly at the top that it is not the author's text
  const own = b.fullText ? '' : '<div class="rd-own" role="note"><span class="rd-own-ico">' + icon('feather') + '</span><span><strong>Récit raconté par Miftah</strong>' +
    'Ce n’est pas le texte original ' + (b.id === 'antigone' ? 'de Jean Anouilh' : 'd’Ahmed Sefrioui') + ' : c’est un résumé détaillé, écrit avec nos mots, pour t’aider à comprendre ' + (b.unitLabel === 'Partie' ? 'la partie' : 'le chapitre') + '.' +
    (showAr() ? '<span class="ar" dir="rtl" lang="ar">هذا ليس النص الأصلي للمؤلف، بل تلخيص مفصل كتبناه بكلماتنا لمساعدتك على الفهم.</span>' : '') + '</span></div>';

  return {
    title: 'Lecture · ' + b.unitLabel + ' ' + n,
    note: { key: b.id + ':' + n, label: b.title + ' · ' + b.unitLabel + ' ' + n + ' : ' + c.title },
    html: view([
      '<div class="card chapter-head" style="background:' + b.color + '"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + (b.fullText ? 'Texte intégral' : 'Récit détaillé') + '</span>' + unitNo(b, n) +
        '<h1>' + esc(c.title) + '</h1><p class="ar-title" lang="ar">' + c.titleAr + '</p>' +
      '</div><div class="head-art">' + vignette(n, '', b.id) + '</div></div></div>',
      own,
      '<p class="small muted rd-hint">' + icon('headphones') + ' Appuie sur lecture pour écouter, ou touche un paragraphe pour commencer à cet endroit.</p>',
      arHelp,
      b.fullText ? xrayPanel() : '',
      '<article class="card reader' + (b.fullText ? ' reader-orig' : '') + '" lang="fr">' + paras + '</article>',
      source,
      pager(b,
        linkCard(b, 'prev', '#/livre/' + b.id + '/chapitre/' + n, 'route', 'Retour', 'Les étapes ' + (b.unitLabel === 'Partie' ? 'de la partie' : 'du chapitre'), 'Comprendre, mots, quiz, examen'),
        next ? unitCard(b, next, 'next', '#/livre/' + b.id + '/chapitre/' + next.n + '/lire', 'À lire ensuite')
          : linkCard(b, 'next', '#/livre/' + b.id, 'list', 'Œuvre terminée', 'Le sommaire', esc(b.title)))
    ]) + player,
    after: function () {
      if (ok) setupReader(items, n, b.id);
      if (b.fullText) setupXray(app.querySelector('.reader'));
    }
  };
}

function rateLabel(r) { return String(r).replace('.', ',') + '×'; }
function voiceLabel(v) {
  if (!v) return 'voix de l’appareil';
  return String(v.name).replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s*[-–(].*$/, '').replace(/\s*Online.*$/i, '') || v.name;
}

function setupReader(items, chapter, bookId) {
  const paras = app.querySelectorAll('.rd-p');
  const player = document.getElementById('player');
  const status = document.getElementById('pl-st');
  const pos = document.getElementById('pl-pos');
  const play = document.getElementById('pl-play');
  const segs = player.querySelectorAll('.pl-seg span');
  const article = app.querySelector('.reader');
  let lastS = null, lastP = -2;
  function posText(i) {
    if (reader && reader.mode() === 'rec') return 'Paragraphe ' + (i + 1) + ' / ' + items.length + ' · voix naturelle ✦';
    const v = pickVoice(reader ? reader.state.lang : 'fr');
    return 'Paragraphe ' + (i + 1) + ' / ' + items.length + ' · ' + voiceLabel(v) + (v && isNatural(v) ? ' ✦' : '');
  }
  reader = createReader(items, function (i, playing, s, count) {
    player.classList.toggle('playing', playing);
    if (article) article.classList.toggle('live', playing);
    if (i !== lastP) for (let k = 0; k < paras.length; k++) paras[k].classList.toggle('reading', k === i && i >= 0);
    if (lastS) lastS.classList.remove('on');
    lastS = null;
    if (i >= 0 && reader && reader.state.lang === 'fr') {
      lastS = paras[i].querySelector('.rd-s[data-s="' + s + '"]');
      if (lastS && (playing || s > 0)) lastS.classList.add('on'); else lastS = null;
    }
    play.querySelector('.pl-ico').innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    play.setAttribute('aria-label', playing ? 'Pause' : 'Écouter');
    const shown = i < 0 ? 0 : i;
    status.textContent = i < 0 ? 'Chapitre terminé' : (playing ? 'Lecture en cours' : (s || i ? 'En pause' : 'Écouter le chapitre'));
    pos.textContent = posText(shown);
    for (let k = 0; k < segs.length; k++) {
      const f = i < 0 ? 1 : k < i ? 1 : k > i ? 0 : (count ? (s + (playing ? 1 : 0)) / count : 0);
      segs[k].style.transform = 'scaleX(' + f.toFixed(3) + ')';
    }
    if (i >= 0 && playing) {
      const target = lastS || paras[i];
      const r = target.getBoundingClientRect();
      if (r.top < 90 || r.bottom > window.innerHeight - 170) {
        target.scrollIntoView({ behavior: store.settings().anim ? 'smooth' : 'auto', block: 'center' });
      }
    }
    lastP = i;
  }, function (code) {
    player.classList.remove('playing');
    status.textContent = 'Lecture impossible';
    toast(code === 'not-allowed' ? 'Touche le bouton lecture pour commencer.' : code === 'no-audio' ? 'Ce navigateur ne peut pas lire à voix haute. Ouvre Miftah dans Google Chrome.' : 'La voix n’a pas pu démarrer. Vérifie la synthèse vocale de ton téléphone.');
  });
  pos.textContent = posText(0);
  // recorded Google voice for this chapter, when tools/make-audio.mjs has made it
  const myReader = reader;
  // (only La Boîte à merveilles has recordings so far)
  if (bookId === 'boite') loadRecordings().then(function (m) {
    if (!m || !m.chapters || !m.chapters[chapter] || reader !== myReader) return;
    reader.setRecordings(m.chapters[chapter], m.rate);
  });
  // voices often arrive a moment after the page: refresh the name shown
  onVoices(function () { if (document.body.contains(pos) && reader) pos.textContent = posText(reader.state.idx); });
}

// the voice picker: every voice of this device for the current language, the most natural first
function voiceSheet() {
  const sheet = document.getElementById('pl-sheet');
  if (!sheet || !reader) return;
  const lang = reader.state.lang;
  const list = voicesFor(lang);
  const curV = pickVoice(lang);
  const hasRec = reader.hasRecording(lang);
  const recOn = hasRec && store.settings().recorded !== false;
  const anyNatural = hasRec || list.some(isNatural);
  sheet.innerHTML = '<div class="pls-head"><strong>Choisis ta voix</strong><button type="button" class="pls-close" data-action="rd-voice" aria-label="Fermer">' + icon('close') + '</button></div>' +
    (hasRec ? '<ul class="pls-list rec"><li><button type="button" class="pls-v' + (recOn ? ' on' : '') + '" data-action="rd-pick" data-name="__rec">' +
      '<span class="pls-radio"></span><span class="pls-name"><b>Voix naturelle (enregistrée)</b><small>Google · fonctionne aussi hors ligne</small></span>' +
      '<span class="pls-tag">Naturelle</span></button></li></ul>' + (list.length ? '<p class="pls-sep">Voix de ton appareil</p>' : '') : '') +
    (list.length ? '<ul class="pls-list">' + list.map(function (v, i) {
      const on = !recOn && curV && v.name === curV.name;
      return '<li><button type="button" class="pls-v' + (on ? ' on' : '') + '" data-action="rd-pick" data-name="' + esc(v.name) + '">' +
        '<span class="pls-radio"></span><span class="pls-name"><b>' + esc(voiceLabel(v)) + '</b><small>' + esc(v.lang) + (v.localService ? ' · hors ligne' : ' · en ligne') + '</small></span>' +
        (isNatural(v) ? '<span class="pls-tag">Naturelle</span>' : (i === 0 ? '<span class="pls-tag soft">Recommandée</span>' : '')) +
        '<span class="pls-test" data-action="rd-test" data-name="' + esc(v.name) + '" role="button" aria-label="Écouter un essai">' + icon('volume') + '</span></button></li>';
    }).join('') + '</ul>' : '<p class="small">Aucune voix ' + (lang === 'ar' ? 'arabe' : 'française') + ' sur cet appareil.</p>') +
    (anyNatural ? '' : '<p class="pls-tip">' + icon('bulb') + ' Ton appareil n’a que des voix « robot ». Pour une voix plus naturelle : ouvre Miftah dans <b>Google Chrome</b> ou <b>Microsoft Edge</b>, ou installe <b>Speech Services by Google</b> sur Android.</p>');
}

// Questions and options come in a new order each time: in the chapter data the right answer is
// most often the second one. data-q / data-o keep the original indexes, so marking is unchanged.
// « Aucun », « Les deux »… stay last.
function mixed(n) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
const LAST_OPT = /^(aucun|aucune|les deux|les trois|tous|toutes|a et b)\b/i;
// the quiz shown in a #quiz-box: a lesson's or the current chapter's
function quizOf(box) {
  if (box.getAttribute('data-scope') === 'lesson') return getLesson(box.getAttribute('data-lesson')).quiz;
  const m = location.hash.match(/^#\/livre\/([\w-]+)\/chapitre\/(\d+)/);
  return m ? getBook(m[1]).chapters[parseInt(m[2], 10) - 1].quiz : null;
}
function quizHtml(quiz) {
  return mixed(quiz.length).map(function (qi, pos) {
    const q = quiz[qi];
    const order = mixed(q.o.length).sort(function (x, y) { return (LAST_OPT.test(q.o[x]) ? 1 : 0) - (LAST_OPT.test(q.o[y]) ? 1 : 0); });
    return '<div class="quiz-q" data-q="' + qi + '" style="--k:' + pos + '"><p>' + (pos + 1) + '. ' + q.q + '</p>' +
      order.map(function (oi, k) {
        return '<button type="button" class="opt" data-action="answer" data-q="' + qi + '" data-o="' + oi + '" style="--k:' + k + '"><span class="opt-k" aria-hidden="true">' + 'ABCD'.charAt(k) + '</span><span class="opt-t">' + q.o[oi] + '</span></button>';
      }).join('') + '<div class="why" hidden></div></div>';
  }).join('');
}

// ---------------------------------------------------------------- courses
function coursView(bookId) {
  const book = bookId ? getBook(bookId) : null;
  // a work shows its own module first, then the lessons shared by all works
  const shown = book ? MODULES.filter(function (m) { return m.id === book.id; }).concat(MODULES.filter(function (m) { return m.id === 'langue' || m.id === 'ecrit'; })) : MODULES;
  const mods = shown.map(function (m, k) {
    const list = LESSONS.filter(function (l) { return l.module === m.id; });
    const items = m.available && list.length ? '<ul class="chapter-list">' + list.map(function (l, i) {
      const doneL = store.isRead('cours', l.id);
      return '<li><a class="chapter-item" href="#/cours/' + l.id + '"><span class="ch-num" style="background:' + m.color + ';color:#fff">' + icon(doneL ? 'check' : l.ico) + '</span>' +
        '<span class="ch-text"><span class="ch-meta">Leçon ' + (i + 1) + '</span><strong>' + l.title + '</strong>' +
        (showAr() ? '<span class="ar-inline small muted" lang="ar">' + l.titleAr + '</span>' : '') + '</span><span class="ch-go" aria-hidden="true">›</span></a></li>';
    }).join('') + '</ul>' : '<div class="card muted small">' + icon('hourglass') + ' Leçons en préparation.</div>';
    const shared = book && k === 1 ? '<p class="bk-shared">' + icon('layers') + ' Pour toutes les œuvres</p>' : '';
    return shared + '<div class="mod-head"><span class="ico" style="background:' + m.color + '">' + icon(m.ico) + '</span><div><h2>' + m.title + '</h2><p>' + m.sub + '</p></div></div>' + items;
  }).join('');

  return {
    title: 'Cours',
    html: view([
      '<div class="card chapter-head lesson-head"' + (book ? ' style="background:' + book.color + ';background-image:linear-gradient(135deg,' + book.color + ',' + book.color + 'cc)"' : '') + '><div class="head-flex"><div class="head-text"><span class="kicker">' + (book ? esc(book.title) : 'Programme de 1re année Bac') + '</span><h1>Les cours</h1>' +
        '<p class="ar-title" lang="ar">دروس المقرر</p><p style="color:rgba(255,255,255,.88);margin:8px 0 0">Les leçons étudiées en classe, expliquées simplement, avec des exemples tirés de l’œuvre et des exercices.</p></div>' +
        '<div class="head-art head-ico">' + icon('cap') + '</div></div></div>',
      bookChips('cours', book ? book.id : null),
      coursBlock(book ? book.id : null),
      '<div>' + mods + '</div>'
    ]),
    after: function () { coursBlockAfter(book ? book.id : null); }
  };
}

function lessonView(id) {
  const l = getLesson(id);
  if (!l) return { title: 'Introuvable', html: view(['<div class="card">Leçon introuvable.</div>']) };
  const m = MODULES.filter(function (x) { return x.id === l.module; })[0];
  const siblings = LESSONS.filter(function (x) { return x.module === l.module; });
  const idx = siblings.indexOf(l);
  const prev = siblings[idx - 1], next = siblings[idx + 1];
  const done = store.isRead('cours', l.id);

  const steps = l.steps.map(function (s) {
    return '<div class="lesson-step"><h3>' + s.title + '</h3>' + (s.def ? '<p class="def">' + icon('pin') + ' ' + s.def + '</p>' : '') + bi(s.fr, s.ar) + '</div>';
  }).join('');

  const schema = l.schema ? '<div class="card"><h3>' + icon('chart') + ' Le schéma de La Boîte à merveilles</h3><div class="schema">' +
    l.schema.map(function (s) { return '<div><strong>' + s[0] + '</strong>' + s[1] + '</div>'; }).join('') + '</div></div>' : '';

  return {
    title: l.title,
    note: { key: 'cours:' + l.id, label: 'Cours : ' + l.title },
    html: view([
      '<div class="card chapter-head" style="background:' + m.color + ';background-image:linear-gradient(135deg,' + m.color + ',' + m.color + 'cc)"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + m.title + ' · Leçon ' + (idx + 1) + ' / ' + siblings.length + '</span><h1>' + l.title + '</h1>' +
        '<p class="ar-title" lang="ar">' + l.titleAr + '</p></div><div class="head-art head-ico">' + icon(l.ico) + '</div></div></div>',
      '<div class="card"><h3>Objectifs</h3><ul class="objectifs">' + l.objectifs.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul></div>',
      section('cours', 'library', 'Le cours'),
      '<div class="card">' + steps + '</div>',
      schema,
      '<div class="card exemple"><h3>' + icon('pen') + ' ' + l.exemple.title + '</h3>' + l.exemple.fr.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>',
      '<div class="card retenir"><h3>' + icon('check-circle') + ' À retenir</h3><ul>' + l.retenir.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>',
      l.astuce ? '<div class="card lesson-trick"><h3>' + icon('bulb') + ' L’astuce pour retenir</h3>' + bi([l.astuce[0]], [l.astuce[1]]) + '</div>' : '',
      l.exos ? section('appliquer', 'feather', 'Je m’entraîne', 'Réponds au brouillon, puis ouvre la correction.') : '',
      l.exos ? '<div class="card lesson-exos">' + l.exos.map(function (e, i) {
        return '<div class="lx"><p class="lx-q"><span class="lx-n">' + (i + 1) + '</span>' + e.q + '</p>' +
          '<details class="lx-r"><summary>' + icon('check') + ' Voir la correction</summary><p>' + e.r + '</p></details></div>';
      }).join('') + '</div>' : '',
      l.open ? section('rediger', 'pen', 'Questions à rédiger', 'Comme à l’examen : écris ta réponse, puis fais-la corriger. ' + l.open.length + ' questions.') : '',
      openHtml(l),
      section('exercice', 'target', 'Quiz', 'Vérifie que tu as compris : ' + l.quiz.length + ' questions.'),
      '<div class="card" id="quiz-box" data-scope="lesson" data-lesson="' + l.id + '">' + quizHtml(l.quiz) + '<div class="quiz-score"></div></div>',
      '<div class="card center"><div class="row" style="justify-content:center">' +
        '<button type="button" class="btn ' + (done ? 'btn-soft' : 'btn-accent') + '" data-action="lesson-done" data-lesson="' + l.id + '">' + (done ? '✓ Leçon apprise (annuler)' : 'J’ai appris cette leçon') + '</button>' +
        '<button type="button" class="btn btn-ghost" data-action="open-notes">' + icon('pen') + ' Mes notes</button></div></div>',
      '<div class="pager">' +
        (prev ? '<a class="btn btn-ghost" href="#/cours/' + prev.id + '">‹ ' + prev.title + '</a>' : '<a class="btn btn-ghost" href="#/cours">‹ Tous les cours</a>') +
        (next ? '<a class="btn" href="#/cours/' + next.id + '">' + next.title + ' ›</a>' : '<a class="btn" href="#/cours">Tous les cours ›</a>') +
      '</div>',
      sourcesHtml(l)
    ])
  };
}

// ---------------------------------------------------------------- exam hub
let examFilter = { kind: 'all', region: '' };

function examItem(e) {
  const b = getBook(e.book);
  const st = store.examStatus(e.id);
  const ex = store.examState(e.id);
  const best = ex.best || ex.score || 0;
  const meta = e.type === 'reel'
    ? e.region + ' · ' + e.year + ' · ' + (/rattrapage/i.test(e.session) ? 'Rattrapage' : 'Normale')
    : examLabel(e) + ' · ' + b.unitLabel + ' ' + e.extrait.chapter;
  const sub = e.type === 'reel' ? (e.city ? e.city + ' · ' : '') + (e.alsoBook ? 'Deux œuvres · ' : '') + b.unitLabel + ' ' + e.extrait.chapter : esc(b.title);
  const here = e.type === 'reel' && inMyRegion(e.region) ? '<span class="ex-here">' + icon('pin') + 'Ta région</span>' : '';
  const badge = here + (e.corrige ? '<span class="ex-off">' + icon('check') + 'Corrigé officiel</span>' : '') + (st === 'done' ? '<span class="ex-badge done">' + icon('check') + 'Terminé<b>' + fmtNote(best) + '/20</b></span>'
    : st === 'started' ? '<span class="ex-badge started">En cours</span>' : '');
  return '<a class="chapter-item exam-item" href="#/examen/' + e.id + '" data-kind="' + e.type + '" data-status="' + st + '" data-region="' + esc(e.region || '') + '">' +
    '<span class="ch-thumb">' + vignette(e.extrait.chapter, '', e.book) + (st === 'done' ? '<span class="ch-check">' + icon('check') + '</span>' : '') + '</span>' +
    '<span class="ch-text"><span class="ch-meta">' + meta + '</span><strong>' + e.title + '</strong><span class="small muted">' + sub + '</span>' + badge + '</span>' +
    '<span class="ch-go" aria-hidden="true">›</span></a>';
}

// the answer key of an exam question; says when it follows the official answer key (e.corrige, exams-reels-c.js)
function modelHtml(e, q) {
  return '<strong>Corrigé' + (e.corrige ? ' <span class="off-tag">' + icon('check') + 'officiel</span>' : '') + ' :</strong> ' + q.model +
    (e.corrige && q.libre ? '<span class="off-free">Le corrigé officiel accepte toute réponse bien justifiée : ceci est un exemple.</span>' : '');
}

function fmtNote(n) { return String(Math.round(n * 2) / 2).replace('.', ','); }

// the exam pages follow what the student prepares (study.js): the chapters of the contrôle, their region
function filterOn() { return regionOn() || (isCtrl() && BOOKS.some(function (b) { return !!scope(b.id); })); }
function filterBar(book) {
  if (!filterOn()) return '';
  const parts = [];
  if (isCtrl()) BOOKS.forEach(function (b) { const l = scope(b.id); if (l && (!book || book.id === b.id)) parts.push('<b>' + esc(b.title) + '</b> : ' + esc(scopeLabel(b, l).toLowerCase())); });
  if (regionOn()) parts.push('examens réels de <b>' + esc(focusRegion().fr) + '</b>');
  return '<div class="card st-filter"><span class="st-f-ico">' + icon(isCtrl() ? 'timer' : 'pin') + '</span><span class="st-f-x"><small>' + (isCtrl() ? 'Seulement ton contrôle' : 'Seulement ta région') + '</small><span>' + (parts.join(' · ') || 'Toute l’œuvre') + '</span></span>' +
    '<button type="button" class="btn btn-ghost btn-sm" data-st="open"' + (book ? ' data-b="' + book.id + '"' : '') + '>' + icon('gear') + 'Changer</button></div>';
}

function examHubView(bookId) {
  const book = bookId ? getBook(bookId) : null;
  const mine = function (e) { return (!book || examOf(e, book.id)) && examShown(e); };
  const all = EXAMS.filter(function (e) { return !book || examOf(e, book.id); }).length;
  const exams = EXAMS.filter(mine), reels = REELS.filter(mine), blancs = BLANCS.filter(mine);
  let done = 0, sum = 0;
  exams.forEach(function (e) {
    if (store.examStatus(e.id) === 'done') { done++; const ex = store.examState(e.id); sum += ex.best || ex.score || 0; }
  });
  const avg = done ? sum / done : 0;

  const regions = [];
  reels.forEach(function (e) { if (regions.indexOf(e.region) === -1) regions.push(e.region); });
  regions.sort();
  const regionSelect = regionOn() ? '' : '<label class="small muted" for="ex-region">Région</label>' +
    '<select id="ex-region" class="ex-select" data-action="exam-region"><option value="">Toutes les régions</option>' +
    regions.map(function (r) {
      return '<option value="' + esc(r) + '"' + (examFilter.region === r ? ' selected' : '') + '>' + esc(r) + (r === 'Drâa-Tafilalet' ? ' (Errachidia)' : '') + '</option>';
    }).join('') + '</select>';

  const filters = [['all', 'Tous'], ['reel', 'Examens réels'], ['blanc', 'Examens blancs'], ['todo', 'À faire'], ['done', 'Terminés']];
  const chips = filters.map(function (f) {
    return '<button type="button" class="chip chip-btn' + (examFilter.kind === f[0] ? ' on' : '') + '" data-action="exam-filter" data-f="' + f[0] + '" aria-pressed="' + (examFilter.kind === f[0]) + '">' + f[1] + '</button>';
  }).join('');

  return {
    title: 'Examen',
    html: view([
      '<div class="card chapter-head" style="background:#7a2e2e;background-image:linear-gradient(135deg,#7a2e2e,#c8553d)"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + (book ? esc(book.title) : 'Examen régional · 1re année Bac') + '</span><h1>Prépare l’examen</h1>' +
        '<p style="color:rgba(255,255,255,.9);margin:0">Étude de texte (10 pts) + production écrite (10 pts).</p>' +
        (showAr() ? '<p class="ar-title" lang="ar">دراسة نص (10 نقط) + إنتاج كتابي (10 نقط)</p>' : '') +
      '</div><div class="head-art head-ico">' + icon('exam') + '</div></div></div>',
      bookChips('examens', book ? book.id : null),
      filterBar(book),
      exams.length ? '' : all ? '<div class="card center small muted">' + icon('search') + ' Aucun examen ne correspond à ton choix (' + (regionOn() ? 'ta région' : '') + (regionOn() && isCtrl() ? ', ' : '') + (isCtrl() ? 'les chapitres de ton contrôle' : '') + '). <button type="button" class="link-btn" data-st="open">Élargir mon choix ›</button></div>' : soonCard(book, 'Examens'),
      exams.length ? '<div class="card ex-progress"><div class="row"><strong class="spacer">' + icon('trophy') + ' Ta progression</strong>' +
        '<span class="fb-score">' + done + ' / ' + exams.length + '</span></div>' +
        progressBar(done, exams.length, '#c8553d') +
        '<p class="small muted" style="margin:8px 0 0">' + (done ? 'Examens terminés · moyenne estimée : <strong>' + fmtNote(avg) + ' / 20</strong>' : 'Termine un examen pour voir ta note estimée ici.') + '</p></div>' : '',
      '<div class="grid grid-2">' +
        (isCtrl() ? tile(book ? '#/devoir/' + book.id : '#/devoir', 'timer', '#e2eef7', 'Devoir surveillé', 'Ton contrôle en vrai : 1 h, sur tes chapitres') +
          tile('#/cours/ajouter', 'camera', '#fdf0d8', 'Ajouter un cours', 'Un cours de ta classe qui manque : en photos, l’IA en fait une leçon') : '') +
        tile('#/examen/methode', 'compass', '#ddf3e8', 'Méthode & exemples', 'Chaque type de question, avec un exemple corrigé') +
        tile(book ? '#/livre/' + book.id + '/ecrit' : '#/ecrit', 'pen', '#fdf0d8', 'Production écrite', 'Sujets, plans, textes modèles, correction') +
        tile('#/examen/banque', 'layers', '#e6eefb', 'Banque de questions', 'Toutes les questions classées par type') +
        tile('#/prouve', 'check-circle', '#ece6f6', 'Réponds, prouve', 'La compréhension : reprendre, répondre, citer le texte') +
        (isCtrl() ? '' : tile(book ? '#/devoir/' + book.id : '#/devoir', 'timer', '#e2eef7', 'Devoir surveillé', 'Le contrôle en classe : 1 h, sur les chapitres déjà vus')) +
        tile('#/atelier', 'pen', '#fbe7e2', 'Atelier d’argumentation', 'Arguments pour et contre, par thème, avec les œuvres') +
        tile('#/revision', 'calendar', '#fdf0d8', 'Révision finale', 'Un planning de 7 jours avant l’examen') +
      '</div>',
      exams.length ? '<div class="card ex-filters"><div class="chip-row" role="group" aria-label="Filtrer les examens">' + chips + '</div>' + regionSelect + '</div>' : '',
      reels.length ? '<div class="ex-group" data-group="reel">' +
        section('reels', 'calendar', regionOn() ? 'Examens réels · ' + esc(focusRegion().fr) : 'Examens régionaux réels', reels.length + ' sujet' + (reels.length > 1 ? 's' : '') + ' officiel' + (reels.length > 1 ? 's' : '') + (regionOn() ? ' de ' + esc(focusRegion().fr) : ' des années passées') + ', avec le barème officiel et un corrigé.') +
        '<div>' + reels.slice().sort(function (a, b) { return (inMyRegion(b.region) ? 1 : 0) - (inMyRegion(a.region) ? 1 : 0); }).map(examItem).join('') + '</div></div>' : '',
      regionOn() && !reels.length && exams.length ? '<p class="card small muted">' + icon('pin') + ' Pas encore d’examen réel de ' + esc(focusRegion().fr) + (isCtrl() ? ' sur les chapitres de ton contrôle' : '') + '. Les examens blancs ci-dessous ont le même format. <button type="button" class="link-btn" data-st="open">Voir toutes les régions ›</button></p>' : '',
      blancs.length ? '<div class="ex-group" data-group="blanc">' +
        section('blancs', 'note', 'Examens blancs', (book && book.unitLabel === 'Partie' ? 'Un sujet par partie' : 'Un sujet par chapitre') + ', au format de l’examen, avec corrigés.') +
        '<div>' + blancs.map(examItem).join('') + '</div></div>' : '',
      '<p class="card center small muted ex-empty" hidden>Aucun examen ne correspond à ce filtre.</p>'
    ]),
    after: applyExamFilter
  };
}

function applyExamFilter() {
  const f = examFilter.kind, r = examFilter.region;
  const items = app.querySelectorAll('.exam-item');
  let shown = 0;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const kind = it.getAttribute('data-kind'), st = it.getAttribute('data-status');
    let ok = (f === 'all') || (f === kind) || (f === 'done' && st === 'done') || (f === 'todo' && st !== 'done');
    if (ok && r) ok = kind === 'reel' && it.getAttribute('data-region') === r;
    it.hidden = !ok;
    if (ok) shown++;
  }
  const groups = app.querySelectorAll('.ex-group');
  for (let j = 0; j < groups.length; j++) groups[j].hidden = !groups[j].querySelector('.exam-item:not([hidden])');
  const empty = app.querySelector('.ex-empty');
  if (empty) empty.hidden = shown > 0 || !items.length;
  const btns = app.querySelectorAll('[data-action="exam-filter"]');
  for (let k = 0; k < btns.length; k++) {
    const on = btns[k].getAttribute('data-f') === f;
    btns[k].classList.toggle('on', on);
    btns[k].setAttribute('aria-pressed', on);
  }
}

// Offline estimate of the mark: key ideas found in each answer (weighted by its points) + essay criteria.
function estimateExam(e, answers) {
  let etude = 0, answered = 0;
  e.questions.forEach(function (q, i) {
    const a = answers[i];
    if (a && String(a).trim()) { answered++; etude += q.pts * checkAnswer(a, q.keys).score / 10; }
  });
  let ecrit = 0;
  if (answers.w && String(answers.w).trim()) {
    const r = checkEssay(answers.w);
    const words = (String(answers.w).match(/\S+/g) || []).length;
    ecrit = r.score / r.scoreMax * 10 * Math.min(1, words / 120); // a short text cannot get full marks
  }
  etude = Math.round(etude * 2) / 2; ecrit = Math.round(ecrit * 2) / 2;
  return { etude: etude, ecrit: ecrit, total: etude + ecrit, answered: answered, essay: !!(answers.w && String(answers.w).trim()) };
}

// ---------------------------------------------------------------- mastery card (chapter page)
function masteryCard(b, n) {
  const m = mastery(b.id, n);
  const exams = EXAMS.filter(function (e) { return e.book === b.id && e.extrait.chapter === n; });
  const links = exams.map(function (e) {
    const st = store.examStatus(e.id);
    return '<a class="chip' + (st === 'done' ? ' chip-green' : '') + '" href="#/examen/' + e.id + '">' + (st === 'done' ? icon('check') + ' ' : '') +
      (e.type === 'reel' ? esc(e.region) + ' ' + e.year : 'Examen blanc ' + e.num) + '</a>';
  }).join('');
  const U = b.unitLabel === 'Partie';
  // four steps to master a chapter: the filled ones grow one after the other, the next one shines
  const segs = MC_STEPS.map(function (s, i) {
    const on = i < m.level, nxt = i === m.level;
    return '<li class="mc-seg' + (on ? ' on' : '') + (nxt ? ' next' : '') + '" style="--k:' + i + '"><span class="mc-bar"><i></i></span>' +
      '<span class="mc-lab">' + icon(on ? 'check' : s[0]) + s[1] + '</span></li>';
  }).join('');
  return '<div class="card mastery-card lvl-' + m.level + '" id="mastery-card" data-level="' + m.level + '">' +
    '<div class="mc-top"><span class="mc-badge" aria-hidden="true">' + icon(MC_ICO[m.level]) + '</span>' +
      '<span class="mc-txt"><span class="small muted">Ta maîtrise ' + (U ? 'de la partie' : 'du chapitre') + '</span>' +
      '<strong class="m-name">' + m.name + (showAr() ? ' <span class="ar-inline small muted" lang="ar">' + m.ar + '</span>' : '') + '</strong></span>' +
      '<span class="mc-pct" aria-label="Niveau ' + m.level + ' sur 4"><b data-count="' + m.level * 25 + '">' + m.level * 25 + '</b>%</span></div>' +
    '<ol class="mc-track" aria-label="Les 4 niveaux">' + segs + '</ol>' +
    '<p class="mc-tip">' + icon(m.level >= 4 ? 'trophy' : 'target') + '<span>' + m.tip + '</span></p>' +
    (links ? '<p class="small muted" style="margin:10px 0 4px">Examens sur ' + (U ? 'cette partie' : 'ce chapitre') + ' :</p><div>' + links + '</div>' : '') + '</div>';
}
const MC_STEPS = [['book-open', 'Lu'], ['target', 'Quiz 50 %'], ['star', 'Quiz 80 %'], ['exam', 'Examen 10/20']];
const MC_ICO = ['compass', 'book-open', 'bulb', 'star', 'trophy'];

// after a quiz or « Terminer », the card changes in place: a level gained is celebrated
function refreshMastery(b, n) {
  const old = document.getElementById('mastery-card');
  if (!old) return;
  const before = parseInt(old.getAttribute('data-level'), 10) || 0;
  const box = document.createElement('div');
  box.innerHTML = masteryCard(b, n);
  const card = box.firstChild;
  card.classList.add('mc-again');
  if (mastery(b.id, n).level > before) {
    card.classList.add('mc-up');
    const segs = card.querySelectorAll('.mc-seg');
    for (let i = 0; i < segs.length; i++) if (i < before) segs[i].classList.add('was');
  }
  old.parentNode.replaceChild(card, old);
  countUp(card);
}

// ---------------------------------------------------------------- progress & badges page
function bookSwitch(base, current) {
  const mine = BOOKS.filter(function (x) { return x.available; });
  if (mine.length < 2) return '';
  return '<nav class="bk-switch" aria-label="Choisir une œuvre">' + mine.map(function (x) {
    const on = x.id === current;
    return '<a class="bk-chip' + (on ? ' on' : '') + '" href="' + base + '/' + x.id + '"' + (on ? ' aria-current="page"' : '') + '><i style="background:' + x.color + '"></i>' + esc(x.title) + '</a>';
  }).join('') + '</nav>';
}

function progressView(bookId) {
  const asked = bookId ? getBook(bookId) : null;
  const b = asked && asked.available ? asked : curBook();
  const total = b.chapters.length;
  const counts = [0, 0, 0, 0, 0];
  const rows = b.chapters.map(function (c) {
    const m = mastery(b.id, c.n);
    counts[m.level]++;
    return '<a class="chapter-item m-row" href="#/livre/' + b.id + '/chapitre/' + c.n + '">' +
      '<span class="ch-thumb">' + vignette(c.n, '', b.id) + '</span>' +
      '<span class="ch-text"><span class="ch-meta">' + b.unitLabel + ' ' + c.n + ' · ' + m.name + '</span><strong>' + esc(c.title) + '</strong>' +
      '<span class="small muted">' + m.tip + '</span></span>' + pips(m.level) + '</a>';
  }).join('');

  const summary = LEVELS.slice(1).map(function (l, i) {
    return '<span class="m-sum lvl-' + (i + 1) + '"><b>' + counts[i + 1] + '</b>' + l.name + '</span>';
  }).join('');

  const list = badges(b.id, total);
  const earned = list.filter(function (x) { return x.earned; }).length;
  const grid = list.map(function (x) {
    return '<div class="badge' + (x.earned ? ' earned' : '') + '"><span class="badge-ico">' + icon(x.ico) + '</span>' +
      '<strong>' + x.title + '</strong><span class="small">' + x.desc + '</span>' +
      (x.earned ? '<span class="badge-ok">' + icon('check') + ' Obtenu</span>' : progressBar(x.cur, x.goal, '#e9a23b') + '<span class="small muted">' + x.cur + ' / ' + x.goal + '</span>') + '</div>';
  }).join('');

  return {
    title: 'Mes progrès',
    html: view([
      '<div class="card chapter-head" style="background:#1d6f6f;background-image:linear-gradient(135deg,#17565a,#23845a)"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + esc(b.title) + '</span><h1>Mes progrès</h1>' +
        '<p style="color:rgba(255,255,255,.9);margin:0">' + counts[4] + ' / ' + total + ' chapitres maîtrisés · ' + earned + ' / ' + list.length + ' badges</p>' +
        (showAr() ? '<p class="ar-title" lang="ar">تقدمي</p>' : '') +
      '</div><div class="head-art head-ico">' + icon('target') + '</div></div></div>',
      bookSwitch('#/progres', b.id),
      noteCard(),
      '<div class="grid grid-2">' +
        tile('#/revision', 'calendar', '#fdf0d8', 'Révision finale', 'Un programme de 7 jours avant l’examen') +
        tile('#/examen/banque', 'layers', '#e6eefb', 'Banque de questions', 'S’entraîner par type de question') +
        tile('#/carte', 'map', '#e3f4ec', 'Carte du programme', 'Les trois œuvres d’un coup d’œil') +
      '</div>',
      section('maitrise', 'target', 'Maîtrise des chapitres', 'Quatre niveaux : lis le chapitre, réussis le quiz, puis termine un examen sur ce chapitre.'),
      '<div class="card m-summary">' + summary + '</div>',
      '<div>' + rows + '</div>',
      section('badges', 'medal', 'Mes badges', earned + ' obtenu' + (earned > 1 ? 's' : '') + ' sur ' + list.length + '.'),
      '<div class="badge-grid">' + grid + '</div>'
    ])
  };
}

// ---------------------------------------------------------------- question bank
let bankLimit = 10, bankShuffle = null;

let bankLastType = null;
function bankView(type) {
  if (type !== bankLastType) { bankLastType = type; bankLimit = 10; }
  const counts = bankCounts(examShown);
  const t = getQType(type || '') || null;
  const chips = QTYPES.map(function (x) {
    return '<a class="chip chip-btn' + (t && t.id === x.id ? ' on' : '') + '" href="#/examen/banque/' + x.id + '">' + x.name + ' <b>' + counts[x.id] + '</b></a>';
  }).join('');

  let body = '';
  if (!t) {
    body = '<div class="grid grid-2">' + QTYPES.map(function (x) {
      return tile('#/examen/banque/' + x.id, x.ico, '#e6eefb', x.name, counts[x.id] + ' questions · ' + x.tip.split('.')[0] + '.');
    }).join('') + '</div>';
  } else {
    let items = bankQuestions(t.id, examShown);
    if (bankShuffle && bankShuffle.type === t.id) items = bankShuffle.order.map(function (i) { return items[i]; });
    const saved = store.examState('banque').answers;
    const cards = items.slice(0, bankLimit).map(function (it, i) {
      const e = it.exam, key = e.id + '#' + it.qi, tid = 'bk-' + i;
      return '<div class="card eq">' +
        '<span class="chip chip-blue pts">' + String(it.q.pts).replace('.', ',') + ' pt' + (it.q.pts > 1 ? 's' : '') + '</span>' +
        '<p class="small muted" style="margin:0 0 6px"><a href="#/examen/' + e.id + '">' + esc(examLabel(e)) + '</a> · ' + getBook(e.book).unitLabel + ' ' + e.extrait.chapter + '</p>' +
        '<p class="small" style="margin:0 0 8px">' + e.extrait.desc + '</p>' +
        '<p><strong>' + it.q.q + '</strong></p>' +
        '<textarea id="' + tid + '" data-bank="' + key + '" aria-label="Ta réponse" placeholder="Ta réponse…">' + esc(saved[key] || '') + '</textarea>' +
        '<div class="row" style="margin-top:10px">' +
          '<button type="button" class="btn" data-action="correct-exam" data-exam="' + e.id + '" data-qi="' + it.qi + '" data-target="' + tid + '">' + icon('sparkles') + ' Corriger</button>' +
          '<button type="button" class="btn btn-ghost" data-action="model">Voir le corrigé</button>' +
        '</div>' +
        '<div class="model" hidden>' + modelHtml(e, it.q) + '</div>' +
        '<div class="fb-slot"></div></div>';
    }).join('');
    body = '<div class="card bank-tip"><strong>' + icon(t.ico) + ' Méthode</strong><p style="margin:6px 0 10px">' + t.tip + '</p>' +
        '<div class="row"><button type="button" class="btn btn-soft" data-action="bank-shuffle" data-type="' + t.id + '">' + icon('shuffle') + ' Mélanger</button>' +
        '<a class="btn btn-ghost" href="#/examen/methode">Voir la méthode complète</a></div></div>' +
      '<div>' + cards + '</div>' +
      (items.length > bankLimit ? '<div class="center"><button type="button" class="btn btn-soft" data-action="bank-more">Afficher 10 questions de plus (' + (items.length - bankLimit) + ' restantes)</button></div>' : '');
  }

  return {
    title: 'Banque de questions',
    note: { key: 'banque', label: 'Banque de questions' },
    html: view([
      '<div class="card chapter-head" style="background:#173c69;background-image:linear-gradient(135deg,#173c69,#2a6bb5)"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + (filterOn() ? 'Ton programme · ' + EXAMS.filter(examShown).length + ' examens' : 'Les ' + EXAMS.length + ' examens réunis') + '</span><h1>Banque de questions</h1>' +
        '<p style="color:rgba(255,255,255,.9);margin:0">' + (t ? t.name + ' · ' + counts[t.id] + ' questions' : 'Entraîne-toi sur un seul type de question à la fois.') + '</p>' +
        (showAr() ? '<p class="ar-title" lang="ar">بنك الأسئلة حسب النوع</p>' : '') +
      '</div><div class="head-art head-ico">' + icon('layers') + '</div></div></div>',
      filterBar(),
      '<div class="card chip-row bank-chips">' + chips + '</div>',
      body
    ])
  };
}

// ---------------------------------------------------------------- 7-day final revision
const REV_TYPES = ['situer', 'figures', 'lexique', 'comprehension', 'langue', 'opinion'];

function addDays(iso, n) {
  const p = iso.split('-');
  const d = new Date(+p[0], +p[1] - 1, +p[2] + n);
  return d;
}
function dayLabel(d) {
  const J = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  return J[d.getDay()] + ' ' + d.getDate() + ' ' + M[d.getMonth()];
}

// Weakest chapters first.
function revisionOrder(b) {
  return b.chapters.filter(function (c) { return inScope(b.id, c.n); }).map(function (c) { return { n: c.n, l: mastery(b.id, c.n).level }; })
    .sort(function (x, y) { return x.l - y.l || x.n - y.n; })
    .map(function (x) { return x.n; });
}

function revisionDays(order, b) {
  const days = [];
  const per = Math.ceil(order.length / 6);
  for (let d = 0; d < 6; d++) {
    const chs = order.slice(d * per, d * per + per).sort(function (x, y) { return x - y; });
    if (!chs.length) continue;
    const qt = getQType(REV_TYPES[d]);
    const ex = EXAMS.filter(function (e) { return e.book === b.id && chs.indexOf(e.extrait.chapter) !== -1 && store.examStatus(e.id) !== 'done' && examShown(e); })[0];
    // up to three chapters one by one, then the others together
    const tasks = chs.slice(0, 3).map(function (n) {
      return ['book-open', 'Revoir le chapitre ' + n + ' : ' + esc(b.chapters[n - 1].title), 'Relis le résumé et l’essentiel, puis refais le quiz.', '#/livre/' + b.id + '/chapitre/' + n];
    });
    if (chs.length > 3) tasks.push(['layers', 'Et aussi les chapitres ' + chs.slice(3).join(', '), 'Leur résumé et leur quiz : quelques minutes chacun.', '#/livre/' + b.id + '/chapitre/' + chs[3]]);
    tasks.push([qt.ico, 'Banque : ' + qt.name, qt.tip, '#/examen/banque/' + qt.id]);
    if (d === 2 || d === 5) tasks.push(['pen', 'Production écrite', 'Écris un texte argumentatif complet et fais-le corriger.', '#/ecrit']);
    else if (ex) tasks.push(['exam', 'Examen : ' + esc(examLabel(ex)), 'Fais au moins l’étude de texte de ce sujet.', '#/examen/' + ex.id]);
    const range = chs.length > 2 && chs[chs.length - 1] - chs[0] === chs.length - 1;
    const U = b.unitLabel, Us = U === 'Partie' ? 'Parties ' : 'Chapitres ';
    days.push({ title: chs.length === 1 ? U + ' ' + chs[0] : range ? Us + chs[0] + ' à ' + chs[chs.length - 1] :
      Us + chs.slice(0, -1).join(', ') + ' et ' + chs[chs.length - 1], tasks: tasks });
  }
  let pool = REELS.filter(function (e) { return e.book === b.id; }).concat(BLANCS.filter(function (e) { return e.book === b.id; }));
  if (pool.filter(examShown).length) pool = pool.filter(examShown);
  const finalExam = pool.filter(function (e) { return store.examStatus(e.id) !== 'done'; })[0] || pool[0] || REELS[0];
  days.push({ title: 'Examen blanc final', tasks: [
    ['timer', 'Examen complet en 2 heures : ' + esc(examLabel(finalExam)), 'Lance le chronomètre et fais tout le sujet, puis termine l’examen.', '#/examen/' + finalExam.id],
    ['palette', 'Relire les figures de style', 'Le nom de chaque figure et son effet.', '#/examen/methode'],
    ['moon', 'Repos', 'Dors bien la veille de l’examen : c’est aussi une révision.', '']
  ] });
  return days;
}

function revisionView() {
  const rev = store.revision();
  const rb = rev ? (getBook(rev.book || 'boite') || getBook('boite')) : curBook();
  const order = rev ? rev.order : revisionOrder(rb);
  const days = revisionDays(order, rb);
  let today = 0, doneCount = 0;
  if (rev) {
    const start = addDays(rev.start, 0);
    const now = new Date(); now.setHours(0, 0, 0, 0);
    today = Math.min(7, Math.max(1, Math.floor((now - start) / 86400000) + 1));
    for (let i = 1; i <= 7; i++) if (rev.done[i]) doneCount++;
  }

  const cards = days.map(function (d, i) {
    const n = i + 1, isDone = rev && rev.done[n], isToday = rev && n === today;
    const tasks = d.tasks.map(function (t) {
      const inner = '<span class="rt-ico">' + icon(t[0]) + '</span><span class="rt-text"><strong>' + t[1] + '</strong><span class="small muted">' + t[2] + '</span></span>';
      return t[3] ? '<a class="rev-task" href="' + t[3] + '">' + inner + '<span class="ch-go" aria-hidden="true">›</span></a>' : '<div class="rev-task">' + inner + '</div>';
    }).join('');
    return '<div class="card rev-day' + (isDone ? ' done' : '') + (isToday ? ' today' : '') + '" id="jour-' + n + '">' +
      '<div class="row"><span class="rev-num">' + (isDone ? icon('check') : n) + '</span><span class="spacer"><span class="small muted">Jour ' + n +
        (rev ? ' · ' + dayLabel(addDays(rev.start, i)) : '') + (isToday ? ' · <b>aujourd’hui</b>' : '') + '</span><br><strong>' + d.title + '</strong></span></div>' +
      tasks +
      (rev ? '<button type="button" class="btn ' + (isDone ? 'btn-ghost' : 'btn-soft') + ' btn-block" style="margin-top:10px" data-action="rev-day" data-day="' + n + '">' +
        (isDone ? 'Jour terminé (annuler)' : icon('check-circle') + ' J’ai fini le jour ' + n) + '</button>' : '') + '</div>';
  }).join('');

  const intro = rev
    ? '<div class="card"><div class="row"><strong class="spacer">' + icon('calendar') + ' Jour ' + today + ' sur 7</strong><span class="fb-score">' + doneCount + ' / 7</span></div>' +
        progressBar(doneCount, 7, '#e9a23b') +
        '<div class="row" style="margin-top:10px"><a class="btn" href="#jour-' + today + '" data-action="jump">Voir le programme du jour</a>' +
        '<button type="button" class="btn btn-ghost" data-action="rev-reset">Recommencer le programme</button></div></div>'
    : '<div class="card"><p style="margin-top:0"><strong>' + esc(rb.title) + '.</strong> Ce programme répartit toute l’œuvre sur 7 jours. Il commence par <strong>les chapitres que tu maîtrises le moins</strong>, ajoute chaque jour un type de question à travailler, et se termine par un examen réel complet en 2 heures.</p>' +
        '<button type="button" class="btn btn-gold btn-lg" data-action="rev-start">' + icon('play') + ' Commencer mes 7 jours</button></div>';

  return {
    title: 'Révision finale',
    note: { key: 'revision', label: 'Révision finale' },
    html: view([
      '<div class="card chapter-head" style="background:#8a5a00;background-image:linear-gradient(135deg,#7a4a00,#d08a22)"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">7 jours avant l’examen · ' + esc(rb.title) + '</span><h1>Révision finale</h1>' +
        '<p style="color:rgba(255,255,255,.92);margin:0">Un planning simple, jour par jour, pour arriver prêt.</p>' +
        (showAr() ? '<p class="ar-title" lang="ar">مراجعة نهائية في 7 أيام</p>' : '') +
      '</div><div class="head-art head-ico">' + icon('calendar') + '</div></div></div>',
      intro,
      cards
    ])
  };
}

// ---------------------------------------------------------------- vocabulary: flip cards with "Je connais"
let leveledFrom = 0;   // the words of a level just added get a short animation
function vocabItem(w) {
  const st = wordState(w.id), known = st === 'known';
  return '<div class="vitem' + (known ? ' is-known' : '') + (leveledFrom && w.lv > leveledFrom ? ' vl-new' : '') + '" data-wid="' + w.id + '">' +
    '<button type="button" class="vcard flip3d" data-action="flip" aria-expanded="false" aria-label="' + esc(w.w) + ' : touche pour voir le sens">' +
      '<span class="vc-inner">' +
        '<span class="vc-face vc-front">' + (w.lv > 1 ? '<span class="vl-tag l' + w.lv + '">' + LEVEL_NAMES[w.lv] + '</span>' : '') + '<span class="w">' + esc(w.w) + '</span><span class="hint">' + icon('arrow') + ' Touche pour voir le sens</span></span>' +
        '<span class="vc-face vc-back" aria-hidden="true"><span class="w-sm">' + esc(w.w) + '</span><span class="d">' + esc(w.d) + '</span>' +
          (showAr() && w.a ? '<span class="a" lang="ar">' + esc(w.a) + '</span>' : '') + '</span>' +
      '</span></button>' +
    '<div class="vrow">' +
      '<label class="vknow"><input type="checkbox" data-word="' + w.id + '"' + (known ? ' checked' : '') + '><span class="box" aria-hidden="true">' + icon('check') + '</span><span>Je connais</span></label>' +
      '<span class="wstate s-' + st + '">' + STATE_LABEL[st] + '</span>' +
      (canSpeak() ? '<button type="button" class="icon-btn vsay" data-action="say" data-text="' + esc(w.w) + '" aria-label="Écouter « ' + esc(w.w) + ' »">' + icon('volume') + '</button>' : '') +
    '</div></div>';
}

// How many words: Essentiel (the chapter's base list), Plus, Expert. One choice for every chapter,
// and once all the words of a level are known, the next level is offered.
function levelPick(deck) {
  if (!deck.ch) return '';
  const b = getBook(deck.book), c = b && b.chapters[deck.ch - 1];
  if (!c) return '';
  const n = [1, 2, 3].map(function (l) { return chapterWords(b, c, l).length; });
  if (n[2] <= n[0]) return '';
  const cur = vocabLevel(), s = deckStats(deck);
  const seg = [1, 2, 3].map(function (l) {
    return '<button type="button" class="vl-opt' + (l === cur ? ' on' : '') + '" data-action="vocab-level" data-lv="' + l + '" aria-pressed="' + (l === cur) + '">' +
      '<span class="vl-dots" aria-hidden="true">' + '<i></i><i></i><i></i>'.slice(0, l * 7) + '</span><b>' + LEVEL_NAMES[l] + '</b><span>' + n[l - 1] + ' mots</span></button>';
  }).join('');
  const up = !s.toLearn && cur < 3 && n[cur] > n[cur - 1]
    ? '<div class="vl-up">' + icon('trophy') + '<span><strong>Tu connais tous les mots « ' + LEVEL_NAMES[cur] + ' » !</strong>Passe au niveau ' + LEVEL_NAMES[cur + 1] + ' : ' + (n[cur] - n[cur - 1]) + ' mots de plus.</span>' +
      '<button type="button" class="btn btn-gold btn-sm" data-action="vocab-level" data-lv="' + (cur + 1) + '">' + icon('arrow') + ' Niveau ' + LEVEL_NAMES[cur + 1] + '</button></div>' : '';
  return '<div class="card vl-pick"><p class="vl-q">' + icon('layers') + ' <span><strong>Combien de mots veux-tu apprendre ?</strong><span class="small muted">Ton choix vaut pour tous les chapitres. Commence par l’essentiel, puis va plus loin.</span></span></p>' +
    '<div class="vl-seg" role="group" aria-label="Niveau de vocabulaire">' + seg + '</div>' + up + '</div>';
}

function vocabBlock(deck) {
  const s = deckStats(deck);
  return levelPick(deck) + '<div class="vocab">' + deck.words.map(vocabItem).join('') + '</div>' +
    '<div class="card learn-cta" id="learn-' + deck.id + '">' + learnCta(deck, s) + '</div>';
}

function learnCta(deck, s) {
  return '<span class="lc-ico">' + icon('target') + '</span><span class="lc-text">' +
    (s.toLearn ? '<strong>Mémorise ' + (s.toLearn > 1 ? 'les ' + s.toLearn + ' mots' : 'le mot') + ' à apprendre</strong><span>Petits jeux : sens, écoute, écriture, paires. Les mots reviennent au bon moment pour ne pas les oublier.</span>'
      : '<strong>Tu connais tous ces mots</strong><span>Tu peux quand même les réviser en jouant.</span>') +
    '</span><a class="btn btn-accent" href="#/mots/' + deck.id + '/jeu">' + icon('play') + ' ' + (s.toLearn ? 'Apprendre' : 'Réviser') + '</a>';
}

// ---------------------------------------------------------------- "Mes mots" (all decks)
function wordsView() {
  const g = globalStats();
  const st = store.streak(), done = store.playedToday();
  const toReview = g.due, fresh = g.new;
  const seg = function (n, cls) { return n ? '<span class="' + cls + '" style="width:' + (n / g.total * 100).toFixed(1) + '%"></span>' : ''; };
  let lastGroup = null;
  const groupName = function (d) { if (d.mix) return 'Les œuvres mélangées'; const bk = d.book && getBook(d.book); return bk ? bk.title : 'Méthode et production écrite'; };
  const list = decks().map(function (d) {
    const s = deckStats(d);
    const thumb = d.ch ? vignette(d.ch, '', d.book) : '<span class="deck-ico">' + icon(d.ico) + '</span>';
    const gname = groupName(d), head = gname !== lastGroup ? '<li class="deck-group">' + esc(gname) + '</li>' : '';
    lastGroup = gname;
    return head + '<li><a class="chapter-item" href="#/mots/' + d.id + '"><span class="ch-thumb">' + thumb + (s.toLearn === 0 ? '<span class="ch-check">' + icon('check') + '</span>' : '') + '</span>' +
      '<span class="ch-text"><span class="ch-meta">' + d.kicker + ' · ' + s.total + ' mots' + (s.due ? ' · ' + s.due + ' à réviser' : '') + '</span><strong>' + esc(d.title) + '</strong>' +
      progressBar(s.done, s.total, '#23845a') + '</span><span class="ch-go" aria-hidden="true">›</span></a></li>';
  }).join('');
  return {
    title: 'Mes mots',
    html: view([
      '<div class="card chapter-head words-head"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">Vocabulaire · figures · connecteurs</span><h1>Mes mots</h1>' +
        '<p class="wh-sub">Apprends un peu chaque jour : les mots reviennent juste avant que tu les oublies.</p>' +
        (showAr() ? '<p class="ar-title" lang="ar">كلماتي — تعلّم قليلاً كل يوم</p>' : '') +
      '</div><div class="head-art head-ico streak-ico' + (st ? ' on' : '') + '">' + icon('flame') + '</div></div>' +
      '<div class="wh-stats"><span><b data-count="' + st + '">' + st + '</b> jour' + (st > 1 ? 's' : '') + ' de suite</span><span><b data-count="' + store.xp() + '">' + store.xp() + '</b> XP</span><span><b data-count="' + g.done + '">' + g.done + '</b> / ' + g.total + ' mots acquis</span></div></div>',
      '<div class="card daily' + (done ? ' done' : '') + '">' +
        '<div class="row"><span class="daily-ico">' + icon(done ? 'check-circle' : 'calendar') + '</span><span class="spacer"><span class="small muted">Session du jour</span><br><strong>' +
          (done ? 'Objectif du jour atteint, bravo !' : (toReview ? toReview + ' mot' + (toReview > 1 ? 's' : '') + ' à réviser' : 'Aucun mot à réviser') + (fresh ? ' · ' + Math.min(4, fresh) + ' nouveaux' : '')) + '</strong></span></div>' +
        '<a class="btn btn-gold btn-lg btn-block" href="#/mots/jour/jeu">' + icon('play') + ' ' + (done ? 'Rejouer une session' : 'Commencer la session') + '</a>' +
      '</div>',
      '<div class="card"><div class="wbar">' + seg(g.known, 'k') + seg(g.memo, 'm') + seg(g.learn + g.due, 'l') + '</div>' +
        '<div class="wlegend"><span><i class="k"></i>Je connais ' + g.known + '</span><span><i class="m"></i>Mémorisés ' + g.memo + '</span><span><i class="l"></i>En cours ' + (g.learn + g.due) + '</span><span><i></i>Nouveaux ' + g.new + '</span></div></div>',
      section('paquets', 'layers', 'Les paquets de mots', 'Touche un paquet pour voir ses mots, coche ceux que tu connais et entraîne-toi sur les autres.'),
      '<ul class="chapter-list">' + list + '</ul>'
    ])
  };
}

function deckView(id) {
  const d = getDeck(id);
  if (!d) return { title: 'Introuvable', html: view(['<div class="card">Paquet introuvable.</div>']) };
  const s = deckStats(d);
  return {
    title: d.title,
    html: view([
      '<div class="card chapter-head words-head"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + d.kicker + ' · ' + s.total + (d.memo ? ' éléments' : ' mots') + '</span><h1>' + esc(d.title) + '</h1>' +
        '<p class="wh-sub">' + s.done + ' acquis sur ' + s.total + (s.due ? ' · ' + s.due + ' à réviser aujourd’hui' : '') + '</p>' +
      '</div><div class="head-art' + (d.ch ? '' : ' head-ico') + '">' + (d.ch ? vignette(d.ch, '', d.book) : icon(d.ico)) + '</div></div></div>',
      '<div class="row">' + (d.ch ? '<a class="btn btn-ghost" href="#/livre/' + d.book + '/chapitre/' + d.ch + '">' + icon('book-open') + ' Voir le chapitre</a>' : '') +
        (d.memo ? '<a class="btn btn-ghost" href="#/livre/' + d.book + '">' + icon('book-open') + ' Voir l’œuvre</a>' : '') +
        '<a class="btn btn-ghost" href="#/mots">' + icon('layers') + ' Tous mes mots</a></div>',
      section('mots', d.memo ? 'target' : 'type', d.memo ? 'À retenir' : 'Les mots', 'Touche une carte pour la retourner. Coche « Je connais » si tu le sais déjà.'),
      vocabBlock(d)
    ])
  };
}

function gameView(id) {
  const d = id === 'jour' ? { title: 'Session du jour' } : getDeck(id);
  return {
    title: (d ? d.title : 'Mots') + ' · Jeu',
    html: '<div id="game" class="game-root"></div>',
    after: function () {
      mountGame(document.getElementById('game'), id, function () {
        if (window.history.length > 1) window.history.back(); else location.hash = id === 'jour' ? '#/mots' : '#/mots/' + id;
      });
    }
  };
}

function refreshWordUI(wid) {
  const item = document.querySelector('.vitem[data-wid="' + wid + '"]');
  if (item) {
    const st = wordState(wid);
    item.classList.toggle('is-known', st === 'known');
    const b = item.querySelector('.wstate');
    b.className = 'wstate s-' + st; b.textContent = STATE_LABEL[st];
    item.classList.remove('bump'); item.getBoundingClientRect(); item.classList.add('bump');
  }
  const deck = getDeck(wid.split(':')[0]);
  const cta = deck && document.getElementById('learn-' + deck.id);
  if (cta) cta.innerHTML = learnCta(deck, deckStats(deck));
}
// ---------------------------------------------------------------- method & examples
function methodView() {
  const types = METHOD.map(function (m) {
    return '<details class="card"><summary>' + icon(m.ico) + ' ' + m.title + '</summary>' +
      bi(m.how, m.howAr) +
      '<div class="model"><strong>Exemple de question :</strong> ' + m.example.q + '<br><strong>Exemple de réponse :</strong> ' + m.example.a + '</div>' +
      (m.trap ? '<p class="notice" style="margin-top:10px">' + icon('alert') + ' ' + m.trap + '</p>' : '') + '</details>';
  }).join('');

  const figures = '<div class="card">' + FIGURES.map(function (f) {
    return '<div class="figure-row"><strong>' + f.nom + '</strong>' + (showAr() ? arInline(f.ar) : '') +
      '<br><span class="small">' + f.def + '</span><br><span class="small muted">Ex. : ' + f.ex + '</span><br><span class="small"><em>Effet :</em> ' + f.effet + '</span></div>';
  }).join('') + '</div>';

  return {
    title: 'Méthode',
    note: { key: 'methode', label: 'Méthode de l’examen' },
    html: view([
      '<div class="card chapter-head" style="background:#23845a;background-image:linear-gradient(135deg,#1d6f6f,#23845a)"><div class="head-flex"><div class="head-text"><span class="kicker">Examen régional</span><h1>Méthode & exemples</h1><p class="ar-title" lang="ar">منهجية الإجابة مع أمثلة</p></div><div class="head-art head-ico">' + icon('compass') + '</div></div></div>',
      '<div class="card"><table class="fiche"><tbody>' +
        '<tr><th scope="row">Partie I</th><td><strong>Étude de texte</strong> (10 pts) : une dizaine de questions sur un extrait de l’œuvre.</td></tr>' +
        '<tr><th scope="row">Partie II</th><td><strong>Production écrite</strong> (10 pts) : un texte argumentatif d’une quinzaine de lignes.</td></tr>' +
        '<tr><th scope="row">Conseil</th><td>Lis toutes les questions avant de répondre. Réponds toujours par des phrases complètes.</td></tr>' +
      '</tbody></table></div>',
      section('types', 'compass', 'Les types de questions', 'Touche une question pour voir la méthode et un exemple.'),
      '<div>' + types + '</div>',
      section('figures', 'palette', 'Les figures de style', 'Donne toujours le nom de la figure ET son effet.'),
      figures
    ])
  };
}

// ---------------------------------------------------------------- one mock exam
function examView(id) {
  const e = getExam(id);
  if (!e) return { title: 'Introuvable', html: view(['<div class="card">Examen introuvable.</div>']) };
  const b = getBook(e.book);
  const st = store.examState(e.id);
  const done = store.examDone(e.id);
  const reel = e.type === 'reel';
  const label = examLabel(e);
  const run = liveRun(e.id);
  const report = done && st.report ? st.report : null;

  const qs = e.questions.map(function (q, qi) {
    const mk = report && report.notes[qi];
    const tid = 'ex-' + e.id + '-' + qi;
    return '<div class="card eq">' +
      '<span class="chip chip-blue pts">' + String(q.pts).replace('.', ',') + ' pt' + (q.pts > 1 ? 's' : '') + '</span>' +
      '<p><strong>' + (qi + 1) + '. ' + q.q + '</strong></p>' +
      '<textarea id="' + tid + '" data-exam="' + e.id + '" data-qid="' + qi + '" aria-label="Réponse à la question ' + (qi + 1) + '" placeholder="Ta réponse…">' + esc(st.answers[qi] || '') + '</textarea>' +
      (mk ? '<p class="eq-mark"><b>' + fmtQ(mk.note) + ' / ' + fmtQ(mk.max) + '</b>' + (mk.c ? esc(mk.c) : '') + '</p>' : '') +
      '<div class="row ex-tools" style="margin-top:10px">' +
        '<button type="button" class="btn" data-action="correct-exam" data-exam="' + e.id + '" data-qi="' + qi + '" data-target="' + tid + '">' + icon('sparkles') + ' Corriger</button>' +
        '<button type="button" class="btn btn-ghost" data-action="model">' + (done ? 'Masquer le corrigé' : 'Corrigé') + '</button>' +
      '</div>' +
      '<div class="model"' + (done ? '' : ' hidden') + '>' + modelHtml(e, q) + '</div>' +
      '<div class="fb-slot"></div></div>';
  }).join('');

  const w = e.writing;
  const wid = 'ex-' + e.id + '-w';

  const info = reel
    ? '<div class="card"><table class="fiche"><tbody>' +
        '<tr><th scope="row">Académie</th><td>' + esc(e.region) + (e.city ? ' <span class="muted">(' + esc(e.city) + ')</span>' : '') + '</td></tr>' +
        '<tr><th scope="row">Session</th><td>' + esc(e.session) + ' ' + e.year + '</td></tr>' +
        (e.filiere ? '<tr><th scope="row">Filières</th><td>' + esc(e.filiere) + '</td></tr>' : '') +
        '<tr><th scope="row">Durée</th><td>2 heures · /20</td></tr>' +
      '</tbody></table>' +
      (e.corrige ? '<p class="off-card">' + icon('check') + '<span><b>Corrigé officiel intégré.</b> Les réponses suivent les éléments de réponse officiels de l’AREF ' + esc(e.region) + ' (' + e.year + '), reformulés par Miftah. <a href="' + e.corrige.url + '" target="_blank" rel="noopener">Voir le document officiel</a>' + (showAr() ? '<span class="off-ar" lang="ar" dir="rtl">التصحيح هنا مطابق لعناصر الإجابة الرسمية للأكاديمية.</span>' : '') + '</span></p>' : '') +
      '<p class="small muted" style="margin:10px 0 0">Questions, barème et sujet d’écriture : sujet officiel. ' + (e.corrige ? 'Corrigé : éléments de réponse officiels. ' : 'Corrigé rédigé par Miftah (pas de corrigé officiel trouvé pour ce sujet). ') +
        'Source : <a href="' + e.source.url + '" target="_blank" rel="noopener">' + esc(e.source.label) + '</a></p></div>'
    : '';

  let result = '';
  if (report) result = bulletinHtml(e, done, report);
  else if (done) {
    const est = estimateExam(e, st.answers);
    result = '<div class="card ex-result" id="resultat"><div class="ex-result-top">' +
      '<span class="ex-result-ico">' + icon('trophy') + '</span>' +
      '<span class="ex-result-txt"><span class="kicker">Examen terminé · ' + formatDate(done.date) + '</span>' +
      '<strong>' + fmtNote(done.score) + ' / 20</strong><span>note estimée' + (done.best > done.score ? ' · meilleure note : ' + fmtNote(done.best) + ' / 20' : '') + '</span></span></div>' +
      '<div class="ex-split"><span><b>' + fmtNote(est.etude) + '</b>/10 Étude de texte</span><span><b>' + fmtNote(est.ecrit) + '</b>/10 Production écrite</span></div>' +
      '<p class="small" style="margin:10px 0 0">Les corrigés sont maintenant affichés sous chaque question : compare-les avec tes réponses. ' +
        'La note est une estimation automatique (idées clés trouvées et méthode du texte argumentatif) ; utilise « Corriger » pour une correction détaillée.</p>' +
      '<div class="row" style="margin-top:12px"><button type="button" class="btn btn-soft" data-action="restart-exam" data-exam="' + e.id + '">' + icon('route') + ' Refaire l’examen</button>' +
        '<a class="btn btn-ghost" href="#/examen">Autres examens</a></div></div>';
  }

  const finish = '<div class="card ex-finish center">' +
    '<p style="margin-top:0"><strong>' + (done ? 'Tu as modifié tes réponses ?' : 'Tu as fini ?') + '</strong><br><span class="small muted">' +
    (done ? 'Termine à nouveau pour recalculer ta note.' : 'Termine l’examen pour obtenir ta note estimée sur 20, voir tous les corrigés et le marquer comme terminé.') + '</span></p>' +
    '<button type="button" class="btn btn-gold btn-lg" data-action="finish-exam" data-exam="' + e.id + '">' + icon('check-circle') + (run ? ' Rendre ma copie' : ' Terminer et obtenir mon bulletin') + '</button>' +
    '<p class="small muted" style="margin:10px 0 0">' + icon('sparkles') + ' L’IA corrige toute ta copie : chaque question et ta production écrite.</p></div>';

  return {
    title: e.title,
    note: { key: 'exam:' + e.id, label: label + ' : ' + e.title },
    html: view([
      '<div class="card chapter-head" style="background:' + (reel ? '#7a2e2e;background-image:linear-gradient(135deg,#5c1f2a,#b4412f)' : b.color) + '"><div class="head-flex"><div class="head-text">' +
        '<span class="kicker">' + esc(label) + '</span>' +
        '<h1>' + e.title + '</h1>' +
        '<p style="color:rgba(255,255,255,.85);margin:0">' + esc(b.title) + ' · Étude de texte (10 pts) + Production écrite (10 pts)</p>' +
        (done ? '<span class="ex-badge done on-dark">' + icon('check') + 'Terminé<b>' + fmtNote(done.best || done.score) + '/20</b></span>' : '') +
      '</div><div class="head-art">' + vignette(e.extrait.chapter, '', e.book) + '</div></div></div>',
      result,
      info,
      run ? '<div class="ex-live-bar"><span class="elb-dot"></span><span class="elb-t"><small>Examen en cours · conditions réelles</small><b id="live-clock">' + fmt(liveLeft(run)) + '</b></span>' +
          '<button type="button" class="btn btn-gold" data-action="finish-exam" data-exam="' + e.id + '">Rendre ma copie</button>' +
          '<button type="button" class="icon-btn elb-x" data-action="exam-live-stop" aria-label="Arrêter le mode examen" title="Arrêter">' + icon('close') + '</button></div>'
        : (!done ? '<div class="card ex-live-card"><span class="elc-ico">' + icon('timer') + '</span><span class="elc-txt"><b>Passe-le en conditions réelles</b>' +
          '<small>2 heures chrono, sans corrigé ni aide, comme le jour J. À la fin, l’IA corrige toute ta copie et te donne un bulletin sur 20.</small></span>' +
          '<button type="button" class="btn btn-gold" data-action="exam-live-start" data-exam="' + e.id + '">' + icon('play') + ' Commencer</button></div>' : ''),
      section('texte', 'note', 'Le texte', 'Ouvre ton livre à ce passage.'),
      '<div class="card"><p><span class="chip chip-gold">' + b.unitLabel + ' ' + e.extrait.chapter + '</span> <a class="small" href="#/livre/' + b.id + '/chapitre/' + e.extrait.chapter + '">Revoir ' + (b.unitLabel === 'Partie' ? 'la partie' : 'le chapitre') + ' ›</a></p>' +
        '<p>' + e.extrait.desc + '</p>' +
        (e.extrait.texte ? '<blockquote class="ex-texte" lang="fr">' + e.extrait.texte.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
          '<footer>' + (e.extrait.source ? esc(e.extrait.source) : esc(b.author) + ', ' + esc(b.title) + ', chapitre ' + e.extrait.chapter + ' (' + b.year + ').') + '</footer></blockquote>' +
          (e.extrait.protege ? '<p class="notice">' + icon('book') + ' ' + e.extrait.protege + '</p>' : '')
        : '<p class="notice">' + icon('book') + ' L’extrait n’est pas reproduit ici car ' + (b.id === 'antigone' ? 'la pièce est protégée' : 'le roman est protégé') + ' par le droit d’auteur. Lis-le dans ton livre, puis réponds aux questions.</p>') + '</div>',
      section('etude', 'search', 'I. Étude de texte', '10 points'),
      '<div>' + qs + '</div>',
      section('ecrit', 'pen', 'II. Production écrite', '10 points'),
      '<div class="card eq"><p><strong>' + w.sujet + '</strong></p>' +
        (showAr() && w.ar ? '<div class="ar" dir="rtl" lang="ar">' + w.ar + '</div>' : '') +
        (w.grille ? '<p class="small muted">' + icon('check') + ' Barème : ' + w.grille + '</p>' : '') +
        photoBanner(wid) +
        '<textarea id="' + wid + '" style="min-height:220px" data-exam="' + e.id + '" data-qid="w" aria-label="Production écrite" placeholder="Introduction…\n\nDéveloppement…\n\nConclusion…">' + esc(st.answers.w || '') + '</textarea>' +
        '<div class="row" style="margin-top:10px">' + photoMoreButton(wid) + '</div>' +
        '<div class="row ex-tools" style="margin-top:10px">' +
          '<button type="button" class="btn" data-action="essay-exam" data-exam="' + e.id + '" data-target="' + wid + '">' + icon('sparkles') + ' Corriger mon texte</button>' +
          '<button type="button" class="btn btn-ghost" data-action="model">' + (done ? 'Masquer le plan et le texte modèles' : 'Plan et texte modèles') + '</button>' +
        '</div>' +
        '<div class="model"' + (done ? '' : ' hidden') + '><strong>Plan :</strong><ol>' + w.plan.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol>' +
          '<strong>Texte modèle :</strong>' + w.model.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        '<div class="fb-slot"></div></div>',
      finish
    ]),
    after: function () {
      timerReset();
      document.body.classList.toggle('exam-live', !!run);
      if (run) startLiveTick(e.id);
      if (scrollToResult) {
        scrollToResult = false;
        const r = document.getElementById('resultat');
        if (r) r.scrollIntoView();
      }
    }
  };
}

let scrollToResult = false;

// what the AI teacher knows about a chapter: summary, then the scenes of the detailed retelling
function strip(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function chapterCtx(b, n) {
  const c = b.chapters[n - 1];
  const scenes = (b.id === 'boite' && EXTRA.details[n]) || [];
  const orig = b.fullText && DJ_TEXT && DJ_TEXT[n] ? ' Texte original du chapitre : ' + DJ_TEXT[n].map(function (p) { return p.fr || p.h; }).join(' ') : '';
  const ctx = strip(c.resume.join(' ')) + orig + (scenes.length ? ' Scènes : ' + scenes.map(function (s, i) { return (i + 1) + '. ' + strip(s.t) + ' : ' + strip(s.fr) + ' (' + strip(s.what) + ')'; }).join(' ') : '');
  return { book: b.title, chapter: n, chapterTitle: c.title, context: ctx.slice(0, 8800) };
}

// ---------------------------------------------------------------- exam in real conditions
let liveTimer = null;
function liveRun(id) { const r = store.examRun(); return r && r.id === id ? r : null; }
function liveLeft(run) { return Math.max(0, Math.round((run.end - Date.now()) / 1000)); }
function startLiveTick(id) {
  clearInterval(liveTimer);
  const tick = function () {
    const run = liveRun(id), el = document.getElementById('live-clock');
    if (!run || !el) { clearInterval(liveTimer); liveTimer = null; return; }
    const left = liveLeft(run);
    el.textContent = fmt(left);
    el.parentNode.parentNode.classList.toggle('late', left < 600);
    if (!left) { clearInterval(liveTimer); liveTimer = null; toast('Temps écoulé : ta copie est ramassée.'); finishExam(id, true); }
  };
  tick();
  liveTimer = setInterval(tick, 1000);
}
window.addEventListener('hashchange', function () { clearInterval(liveTimer); liveTimer = null; });

function liveExamBanner() {
  const run = store.examRun();
  if (!run) return '';
  const e = getExam(run.id);
  if (!e) return '';
  const left = liveLeft(run);
  return '<a class="card ex-live-home" href="#/examen/' + e.id + '"><span class="elb-dot"></span><span class="elh-t"><small>Examen en cours</small><b>' + esc(examLabel(e)) + '</b></span>' +
    '<span class="elh-left">' + (left ? fmt(left) : 'Temps écoulé') + '</span>' + icon('arrow') + '</a>';
}

function fmtQ(n) { return String(Math.round(n * 4) / 4).replace('.', ','); }
function mention(n) { return n >= 16 ? 'Très bien' : n >= 14 ? 'Bien' : n >= 12 ? 'Assez bien' : n >= 10 ? 'Passable' : 'À retravailler'; }

function bulletinHtml(e, done, rep) {
  const b = getBook(e.book);
  const C = 2 * Math.PI * 52, s = rep.total;
  const ring = '<svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="52"/>' +
    '<circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="' + (C * s / 20).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 60 60)"/></svg>';
  const tone = s >= 14 ? 'good' : s >= 10 ? 'mid' : 'low';
  const bar = function (name, v, src) {
    return '<div class="wr-axis"><div class="wr-axis-h"><b>' + name + '</b><span><b>' + fmtQ(v) + '</b> / 10</span></div>' +
      '<div class="wr-axis-m"><span style="transform:scaleX(' + Math.min(1, v / 10).toFixed(3) + ')"></span></div>' +
      '<small class="eb-src">' + (src === 'ai' ? icon('sparkles') + ' corrigé par l’IA' : src === 'none' ? 'pas de réponse' : icon('offline') + ' note estimée hors ligne') + '</small></div>';
  };
  const qs = (rep.notes || []).map(function (n, i) {
    const q = e.questions[i];
    return '<li><span class="eb-n eb-' + (n.note >= n.max * 0.75 ? 'good' : n.note >= n.max * 0.4 ? 'mid' : 'low') + '">' + fmtQ(n.note) + '<small>/' + fmtQ(n.max) + '</small></span>' +
      '<span class="eb-q"><b>Question ' + (i + 1) + '</b>' + (n.c ? esc(n.c) : (q ? '<span class="muted">' + strip(q.q).slice(0, 90) + '…</span>' : '')) + '</span></li>';
  }).join('');
  const list = function (title, items, cls) {
    return items && items.length ? '<div class="eb-list ' + cls + '"><b>' + title + '</b><ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '';
  };
  const used = rep.used ? Math.round(rep.used / 60) : 0;
  return '<div class="card ex-bulletin" id="resultat">' +
    '<div class="eb-top"><div class="wr-ring-box eb-ring wr-' + tone + '">' + ring + '<span class="wr-ring-n"><b>' + fmtQ(s) + '</b>/20</span></div>' +
      '<div class="eb-head"><span class="kicker">Bulletin · ' + formatDate(rep.d) + (rep.live ? ' · conditions réelles' + (used ? ', ' + used + ' min' : '') : '') + '</span>' +
        '<strong>' + mention(s) + '</strong>' + (rep.resume ? '<p>' + esc(rep.resume) + '</p>' : '') +
        (done.best > s ? '<span class="small muted">Meilleure note : ' + fmtNote(done.best) + ' / 20</span>' : '') + '</div></div>' +
    '<div class="wr-axes">' + bar('Étude de texte', rep.etude, rep.srcEt) + bar('Production écrite', rep.ecrit, rep.srcEc) + '</div>' +
    (qs ? '<h3 class="wr-h3">Étude de texte, question par question</h3><ol class="eb-qs">' + qs + '</ol>' : '') +
    (rep.essay ? '<h3 class="wr-h3">Production écrite</h3><p class="eb-essay"><span class="chip">Discours ' + fmtQ(rep.essay.discours) + ' / 5</span> <span class="chip">Langue ' + fmtQ(rep.essay.langue) + ' / 5</span></p>' +
      (rep.essay.resume ? '<p class="small">' + esc(rep.essay.resume) + '</p>' : '') : '') +
    '<div class="eb-lists">' + list('Tes points forts', rep.forts, 'ok') + list('À travailler', rep.travail, 'todo') + '</div>' +
    (rep.ar && showAr() ? '<div class="ar" dir="rtl" lang="ar">' + esc(rep.ar) + '</div>' : '') +
    (rep.srcEt === 'local' || rep.srcEc === 'local' ? '<div class="eb-self">' + icon('offline') + '<span><b>Sans l’IA, cette note n’est qu’une estimation.</b> Corrige-toi pour de vrai : sous chaque question, lis le corrigé, puis appuie sur « Corriger » pour t’auto-évaluer. Pour la production écrite, utilise la grille officielle.</span></div>' :
      '<p class="small muted">Les corrigés sont maintenant affichés sous chaque question : compare-les avec tes réponses.</p>') +
    '<div class="row eb-actions">' +
      shareButton({ kind: 'Examen ' + (e.type === 'reel' ? 'régional' : 'blanc'), title: examLabel(e), score: s, max: 20, sub: mention(s) + ' · ' + b.title, color: e.type === 'reel' ? '#b4412f' : b.color }) +
      '<a class="btn btn-soft" href="#/livre/' + b.id + '/chapitre/' + e.extrait.chapter + '">' + icon('book') + ' Revoir ' + (b.unitLabel === 'Partie' ? 'la partie ' : 'le chapitre ') + e.extrait.chapter + '</a>' +
      (rep.nErr ? '<a class="btn btn-soft" href="#/fautes">' + icon('type') + ' Mes fautes (' + rep.nErr + ')</a>' : '') +
      '<button type="button" class="btn btn-ghost" data-action="restart-exam" data-exam="' + e.id + '">' + icon('route') + ' Refaire</button></div></div>';
}

// marks the whole copy: the AI grades the text questions in one request and the essay in another
async function finishExam(id, timeUp) {
  const e = getExam(id);
  const boxes = app.querySelectorAll('textarea[data-exam="' + id + '"]');
  for (let i = 0; i < boxes.length; i++) store.setExamAnswer(id, boxes[i].getAttribute('data-qid'), boxes[i].value);
  const answers = store.examState(id).answers;
  const est = estimateExam(e, answers);
  const run = liveRun(id);
  if (!est.answered && !est.essay) {
    if (timeUp) { store.setExamRun(null); render(); toast('Temps écoulé, et aucune réponse écrite.'); return; }
    toast('Réponds d’abord à au moins une question.'); return;
  }
  const missing = e.questions.length - est.answered;
  if (!timeUp && (missing > 0 || !est.essay) && !window.confirm('Il te reste ' + (missing > 0 ? missing + ' question(s) sans réponse' : '') +
      (missing > 0 && !est.essay ? ' et ' : '') + (!est.essay ? 'la production écrite' : '') + '. Rendre ta copie quand même ?')) return;
  if (run) { clearInterval(liveTimer); liveTimer = null; }
  const card = app.querySelector('.ex-finish');
  if (card) card.innerHTML = '<div class="ex-grading"><span class="spinner dark" aria-hidden="true"></span><b>Correction de ta copie…</b>' +
    '<ul><li id="g-et">' + icon('search') + ' Étude de texte</li><li id="g-ec">' + icon('pen') + ' Production écrite</li></ul><small class="muted">Environ 10 secondes.</small></div>';
  const tick = function (idEl) { return function (r) { const li = document.getElementById(idEl); if (li) li.classList.add('ok'); return r; }; };
  const b = getBook(e.book), ch = b.chapters[e.extrait.chapter - 1];
  const pEt = est.answered ? askAI({ task: 'exam', book: b.title, chapter: e.extrait.chapter, chapterTitle: ch.title,
    context: strip(e.extrait.desc + ' ' + ch.resume.join(' ')).slice(0, 8800), arabic: showAr(),
    items: e.questions.map(function (q, i) { return { q: strip(q.q), pts: q.pts, model: strip(q.model), answer: String(answers[i] || '') }; }) }).then(tick('g-et')) : Promise.resolve(null).then(tick('g-et'));
  const pEc = est.essay ? askAI({ task: 'essay', sujet: strip(e.writing.sujet), answer: answers.w, arabic: showAr() }).then(tick('g-ec')) : Promise.resolve(null).then(tick('g-ec'));
  const res = await Promise.all([pEt, pEc]);
  const rEt = res[0], rEc = res[1];

  const report = { d: store.today(), live: !!run, used: run ? Math.round((Math.min(Date.now(), run.end) - run.start) / 1000) : 0, notes: [] };
  // text questions: AI mark when there is one, else the offline estimate of that question
  const aiNotes = rEt && rEt.ok && rEt.result.notes ? rEt.result.notes : null;
  let etude = 0;
  e.questions.forEach(function (q, i) {
    const a = String(answers[i] || '').trim();
    let n = null;
    if (aiNotes) for (let k = 0; k < aiNotes.length; k++) if (aiNotes[k].i === i) n = aiNotes[k];
    const note = !a ? 0 : n ? n.note : Math.round(q.pts * checkAnswer(a, q.keys).score / 10 * 4) / 4;
    etude += note;
    report.notes.push({ note: note, max: q.pts, c: !a ? 'Pas de réponse.' : n ? n.commentaire : '' });
  });
  report.etude = Math.round(etude * 4) / 4;
  report.srcEt = !est.answered ? 'none' : aiNotes ? 'ai' : 'local';
  if (aiNotes) { report.resume = rEt.result.resume || ''; report.forts = rEt.result.pointsForts || []; report.travail = rEt.result.aTravailler || []; report.ar = rEt.result.explicationAr || ''; }
  else if (rEt) report.reasonEt = rEt.reason;
  if (rEc && rEc.ok && typeof rEc.result.score === 'number') {
    report.ecrit = rEc.result.score; report.srcEc = 'ai';
    report.essay = { discours: rEc.result.discours || 0, langue: rEc.result.langue || 0, resume: rEc.result.resume || '' };
    if (rEc.result.erreurs && rEc.result.erreurs.length) { store.addMistakes(rEc.result.erreurs); report.nErr = rEc.result.erreurs.length; }
  } else { report.ecrit = est.ecrit; report.srcEc = est.essay ? 'local' : 'none'; if (rEc) report.reasonEc = rEc.reason; }
  report.total = Math.round((report.etude + report.ecrit) * 4) / 4;
  store.setExamDone(id, report.total);
  store.setExamReport(id, report);
  if (run) store.setExamRun(null);
  scrollToResult = true;
  render();
  toast('Copie corrigée : ' + fmtQ(report.total) + ' / 20');
}

function formatDate(iso) {
  if (!iso) return '';
  const p = iso.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}

// ---------------------------------------------------------------- notes page
function noteLabel(k) {
  let m;
  if (k === 'general') return ['Notes générales', '#/notes', 'folder'];
  if (/^(essay|plan):/.test(k)) return null; // drafts live in Production écrite
  if ((m = k.match(/^([\w-]+):(\d+)$/))) { const b = getBook(m[1]); return [(b ? b.title : m[1]) + ' · Ch. ' + m[2], '#/livre/' + m[1] + '/chapitre/' + m[2], 'book-open']; }
  if ((m = k.match(/^cours:([\w-]+)$/))) { const l = getLesson(m[1]); return ['Cours : ' + (l ? l.title : m[1]), '#/cours/' + m[1], 'cap']; }
  if ((m = k.match(/^exam:([\w-]+)$/))) { const e = getExam(m[1]); return [(e ? examLabel(e) : m[1]), '#/examen/' + m[1], 'exam']; }
  if ((m = k.match(/^book:([\w-]+)$/))) { const b2 = getBook(m[1]); return [(b2 ? b2.title : m[1]), '#/livre/' + m[1], 'library']; }
  if (k === 'methode') return ['Méthode', '#/examen/methode', 'compass'];
  if (k === 'ecrit') return ['Production écrite', '#/ecrit', 'pen'];
  if (k === 'banque') return ['Banque de questions', '#/examen/banque', 'layers'];
  if (k === 'revision') return ['Révision finale', '#/revision', 'calendar'];
  return null;
}

function notesView() {
  const all = store.allNotes();
  const items = Object.keys(all).filter(function (k) { return k !== 'general'; }).map(function (k) {
    const lab = noteLabel(k);
    if (!lab) return '';
    return '<a class="card" href="' + lab[1] + '" style="display:block;text-decoration:none;color:inherit">' +
      '<span class="chip chip-blue">' + icon(lab[2]) + ' ' + esc(lab[0]) + '</span>' +
      '<p class="note-preview">' + esc(all[k].length > 240 ? all[k].slice(0, 240) + '…' : all[k]) + '</p></a>';
  }).join('');

  return {
    title: 'Mes notes',
    html: view([
      '<div class="card chapter-head" style="background:#b8860b;background-image:linear-gradient(135deg,#8a5a00,#d9643a)"><div class="head-flex"><div class="head-text"><span class="kicker">Ton carnet</span><h1>Mes notes</h1><p class="ar-title" lang="ar">ملاحظاتي</p>' +
        '<p style="color:rgba(255,255,255,.9);margin:8px 0 0">Sur n’importe quelle page, touche « Mes notes » en haut : ton carnet s’ouvre ' + (DESKTOP.matches ? 'sur le côté' : 'en bas de l’écran') + ', à côté de ce que tu lis.</p></div>' +
        '<div class="head-art head-ico">' + icon('pen') + '</div></div></div>',
      '<div class="card"><label class="small muted" for="note-general">Notes générales (révisions, citations, idées…)</label>' +
        '<textarea id="note-general" data-note="general" style="min-height:180px" placeholder="Écris ici ce que tu veux retenir…">' + esc(store.note('general')) + '</textarea>' +
        '<span class="saved" aria-live="polite">✓ Enregistré</span></div>',
      section('par-page', 'book-open', 'Notes par page'),
      items ? '<div>' + items + '</div>' : '<div class="card muted">Tu n’as pas encore pris de notes sur les chapitres ou les cours. Ouvre un chapitre et touche « Mes notes » en haut de l’écran.</div>'
    ])
  };
}

// ---------------------------------------------------------------- settings
function seg(key, options) {
  const cur = store.settings()[key];
  return '<div class="seg" role="group">' + options.map(function (o) {
    const on = String(cur) === String(o[0]);
    return '<button type="button" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-action="set" data-key="' + key + '" data-value="' + o[0] + '">' + o[1] + '</button>';
  }).join('') + '</div>';
}

// ---------------------------------------------------------------- end of a chapter: where you come from, where you go next
function pager(b, left, right) {
  return '<nav class="pager pg" style="--bk:' + b.color + '" aria-label="' + (b.unitLabel === 'Partie' ? 'Parties' : 'Chapitres') + '">' + left + right + '</nav>';
}
function pagerCard(side, href, pic, kicker, title, sub) {
  return '<a class="pg-card pg-' + side + '" href="' + href + '"><span class="pg-go">' + icon('arrow') + '</span>' +
    '<span class="pg-pic">' + pic + '</span><span class="pg-x"><span class="pg-k">' + kicker + '</span><b>' + title + '</b>' +
    (sub ? '<small>' + sub + '</small>' : '') + '</span></a>';
}
function unitCard(b, c, side, href, word) {
  const read = store.isRead(b.id, c.n);
  return pagerCard(side, href, vignette(c.n, 'pg-vig', b.id), word + ' · ' + b.unitLabel + ' ' + c.n, esc(c.title),
    read ? icon('check') + ' Déjà lu' : (side === 'next' ? '≈ 10 min · résumé, mots, quiz' : ''));
}
function linkCard(b, side, href, ico, kicker, title, sub) {
  return pagerCard(side, href, icon(ico), kicker, title, sub);
}

function settingsView() {
  return {
    title: 'Réglages',
    html: view([
      '<div class="card chapter-head"><span class="kicker">Personnaliser</span><h1>Réglages</h1><p class="ar-title" lang="ar">الإعدادات</p></div>',
      reminderCard(),
      '<div class="card">' +
        '<div class="setting"><span class="label">Traduction et explications en arabe <span class="ar-inline" lang="ar">الترجمة بالعربية</span></span>' + seg('translation', [[true, 'Oui'], [false, 'Non']]) + '</div>' +
        '<div class="setting"><span class="label">Apparence</span>' + seg('theme', [['light', 'Clair'], ['dark', 'Sombre'], ['auto', 'Automatique']]) +
          '<p class="small muted" style="margin-top:6px">« Automatique » suit le réglage de ton téléphone ou de ton ordinateur.</p></div>' +
        '<div class="setting"><span class="label">Taille du texte</span>' + seg('size', [['s', 'A−'], ['m', 'A'], ['l', 'A+'], ['xl', 'A++']]) + '</div>' +
        '<div class="setting"><span class="label">Animations</span>' + seg('anim', [[true, 'Activées'], [false, 'Désactivées']]) +
          '<p class="small muted" style="margin-top:6px">Désactive-les si ton téléphone est lent.</p></div>' +
        '<div class="setting"><span class="label">Sons des jeux de mots</span>' + seg('sound', [[true, 'Activés'], [false, 'Désactivés']]) + '</div>' +
        '<div class="setting"><label class="label" for="set-exam-date">Date de mon examen régional</label>' +
          '<input type="date" id="set-exam-date" class="input set-date" value="' + examDate() + '">' +
          '<p class="small muted" style="margin-top:6px">' + (store.settings().examDate ? 'Date choisie : ' : 'Date prévue par le ministère (à vérifier avec ton lycée) : ') + prettyDate(examDate()) + '. Elle sert au compte à rebours de l’accueil.</p></div>' +
      '</div>',
      '<div id="install-slot">' + installCard(true) + '</div>',
      '<div class="card"><h3>Mes données</h3><p class="small muted">Ta progression, tes notes et tes réponses sont enregistrées uniquement sur cet appareil.</p>' +
        '<button type="button" class="btn btn-ghost" data-action="reset">Effacer ma progression et mes notes</button></div>',
      '<div class="card small muted">Les résumés, récits détaillés et cours sont rédigés pour Miftah. Vérifie toujours les détails avec ton livre et ton professeur.</div>'
    ]),
    after: function () { bindReminder(app); }
  };
}

// ---------------------------------------------------------------- feedback rendering
// self-correction of one question: hints from the offline check, the model answer, three honest buttons
function selfCheckHtml(p, r) {
  const qt = qtype({ q: p.question });
  const pts = (r.points || []).map(function (x) { return '<li class="' + (x.type === 'ok' ? 'ok' : x.type === 'err' ? 'err' : 'warn') + '">' + esc(x.text) + '</li>'; }).join('');
  const how = qt === 'figures' ? 'J’ai donné le nom de la figure ET son effet' : qt === 'lexique' ? 'J’ai recopié des mots exacts du texte, entre guillemets' :
    qt === 'opinion' ? 'J’ai donné mon avis puis un argument et un exemple' : qt === 'langue' ? 'J’ai appliqué la règle (pronoms, temps, que / si)' : 'J’ai justifié avec le texte ou l’œuvre';
  const checks = ['J’ai les idées de la réponse modèle', 'Je réponds par une phrase complète qui reprend la question', how];
  return '<div class="feedback fb-self"><h4>' + icon('check-circle') + ' Corrige-toi toi-même</h4>' +
    '<p class="small">La correction par l’IA n’est pas disponible (' + esc(reasonText(r.reason)) + '). Compare ta réponse avec la réponse modèle.</p>' +
    (showAr() ? '<p class="small ar" dir="rtl" lang="ar">التصحيح الآلي غير متاح الآن: قارن جوابك بالجواب النموذجي وقيّم نفسك.</p>' : '') +
    '<div class="model"><strong>Réponse modèle :</strong> ' + p.model + '</div>' +
    '<ul class="fb-checks">' + checks.map(function (c) { return '<li><label><input type="checkbox"> ' + c + '</label></li>'; }).join('') + '</ul>' +
    (pts ? '<details class="fb-hints"><summary>Ce que Miftah a repéré</summary><ul class="fb-list">' + pts + '</ul></details>' : '') +
    '<div class="fb-self-q"><span>Alors, ma réponse est…</span><span class="fb-self-btns">' +
      '<button type="button" class="btn btn-sm" data-action="self-q" data-v="1" data-qt="' + qt + '">Juste</button>' +
      '<button type="button" class="btn btn-sm btn-soft" data-action="self-q" data-v="0.5" data-qt="' + qt + '">En partie</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-action="self-q" data-v="0" data-qt="' + qt + '">À revoir</button></span></div></div>';
}

function feedbackHtml(r) {
  const pts = (r.points || []).map(function (p) {
    const t = p.type === 'ok' || p.type === 'warn' || p.type === 'err' ? p.type : 'warn';
    return '<li class="' + t + '">' + esc(p.text) + '</li>';
  }).join('');
  const score = (typeof r.score === 'number' && r.scoreMax)
    ? '<span class="fb-score">' + r.score + ' / ' + r.scoreMax + '</span> <span class="small muted">' + esc(r.unit || '') + '</span>' : '';
  const corr = r.correction ? '<div class="model"><strong>Proposition corrigée :</strong> ' + esc(r.correction) + '</div>' : '';
  const ar = r.explicationAr && showAr() ? '<div class="ar" dir="rtl" lang="ar">' + esc(r.explicationAr) + '</div>' : '';
  const src = r.source === 'ai'
    ? icon('sparkles') + ' Correction par l’assistant IA.'
    : icon('offline') + ' Correction automatique hors ligne (' + reasonText(r.reason) + '). Compare aussi avec la réponse modèle.';
  return '<div class="feedback"><h4>Correction ' + score + '</h4><p>' + esc(r.resume || '') + '</p><ul class="fb-list">' + pts + '</ul>' + corr + ar +
    '<p class="fb-source">' + src + '</p></div>';
}

function busy(btn, on) {
  if (on) {
    btn.setAttribute('data-label', btn.innerHTML);
    btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Correction…';
    btn.disabled = true;
  } else {
    btn.innerHTML = btn.getAttribute('data-label');
    btn.disabled = false;
  }
}

function slotFor(btn) {
  const card = btn.closest('.card');
  return card ? card.querySelector('.fb-slot') : null;
}

function confetti(box) {
  if (!store.settings().anim) return;
  const colors = ['#e9a23b', '#d9643a', '#1d4e89', '#23845a', '#5b3f8c'];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.style.left = (10 + Math.random() * 80) + '%';
    s.style.background = colors[i % colors.length];
    s.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
    s.style.animationDelay = (Math.random() * .3) + 's';
    box.appendChild(s);
  }
}

// ---------------------------------------------------------------- timer (mock exam)
let timerId = null;
let remaining = 7200;
function fmt(s) {
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  return h + ':' + (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
}
function timerReset() {
  clearInterval(timerId); timerId = null; remaining = 7200;
  const el = document.getElementById('timer'); if (el) el.textContent = fmt(remaining);
}
window.addEventListener('hashchange', function () { clearInterval(timerId); timerId = null; });

// ---------------------------------------------------------------- events
let noteTimers = {};
app.addEventListener('input', function (ev) {
  const t = ev.target;
  if (t.hasAttribute('data-note')) {
    const k = t.getAttribute('data-note');
    clearTimeout(noteTimers[k]);
    noteTimers[k] = setTimeout(function () {
      store.setNote(k, t.value);
      if (k === activeNoteKey) npText.value = t.value;
      const s = t.parentNode.querySelector('.saved');
      if (s) { s.classList.add('show'); setTimeout(function () { s.classList.remove('show'); }, 1200); }
    }, 400);
  } else if (t.hasAttribute('data-bank')) {
    const bk = t.getAttribute('data-bank');
    clearTimeout(noteTimers['bank' + bk]);
    noteTimers['bank' + bk] = setTimeout(function () { store.setExamAnswer('banque', bk, t.value); }, 400);
  } else if (t.hasAttribute('data-exam')) {
    const id = t.getAttribute('data-exam'), q = t.getAttribute('data-qid');
    clearTimeout(noteTimers[id + q]);
    noteTimers[id + q] = setTimeout(function () { store.setExamAnswer(id, q, t.value); }, 400);
  }
});

app.addEventListener('change', function (ev) {
  const t = ev.target;
  if (t.hasAttribute && t.hasAttribute('data-word')) {
    const wid = t.getAttribute('data-word');
    store.setKnown(wid, t.checked);
    refreshWordUI(wid);
    toast(t.checked ? 'Mot marqué comme connu' : 'Le mot revient dans tes mots à apprendre');
    announceBadges();
    return;
  }
  if (t.id === 'set-exam-date') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(t.value)) { store.setSetting('examDate', t.value); toast('Date enregistrée : ' + prettyDate(t.value)); render(); }
    else if (!t.value) { store.setSetting('examDate', ''); toast('Date prévue rétablie : ' + prettyDate(examDate())); render(); }
    return;
  }
  if (t.getAttribute && t.getAttribute('data-action') === 'exam-region') {
    examFilter.region = t.value;
    applyExamFilter();
  }
});

app.addEventListener('keydown', function (ev) {
  if (ev.target.id === 'ct-text' && ev.key === 'Enter' && !ev.shiftKey) {
    ev.preventDefault();
    const send = app.querySelector('[data-action="chat-send"]');
    if (send) send.click();
    return;
  }
  const rp = ev.target.closest && ev.target.closest('[data-action="rd-from"]');
  if (rp && reader && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); reader.playFrom(parseInt(rp.getAttribute('data-i'), 10)); return; }
  const f = ev.target.closest && ev.target.closest('[data-action="floor"]');
  if (f && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); selectFloor(f); }
});

function selectFloor(el) {
  const floors = app.querySelectorAll('.house .floor');
  for (let i = 0; i < floors.length; i++) floors[i].classList.remove('on');
  el.classList.add('on');
  const info = document.getElementById('house-info');
  if (info) {
    info.innerHTML = houseInfo(el.getAttribute('data-f'));
    info.classList.remove('flash'); void info.offsetWidth; info.classList.add('flash');
  }
}

app.addEventListener('click', async function (ev) {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.getAttribute('data-action');
  if (handleWritingAction(action, el)) return;
  if (handleOpenAction(action, el)) return;

  if (handleProfileAction(action, el, render)) return;

  if (action === 'jump') {
    ev.preventDefault();
    const target = document.getElementById(el.getAttribute('href').slice(1));
    // stop under the top bar, not behind it
    const bar = document.querySelector('.topbar');
    const top = target ? target.getBoundingClientRect().top + window.pageYOffset - ((bar ? bar.offsetHeight : 60) + 12) : 0;
    if (target) { try { window.scrollTo({ top: top, behavior: motionOK() ? 'smooth' : 'auto' }); } catch (e) { window.scrollTo(0, top); } }
  }
  else if (action === 'show-more') {
    const box = el.parentNode.previousElementSibling;
    if (box) { box.hidden = false; box.classList.add('st-in'); }
    el.parentNode.parentNode.removeChild(el.parentNode);
  }
  else if (action === 'vocab-level') {
    const lv = parseInt(el.getAttribute('data-lv'), 10), was = vocabLevel();
    leveledFrom = lv > was ? was : 0;
    store.setSetting('vocabLevel', lv);
    resetDecks();
    const y = window.pageYOffset;
    render();
    window.scrollTo(0, y);
    if (lv > was) toast('Niveau ' + LEVEL_NAMES[lv] + ' : les nouveaux mots sont ajoutés.');
    setTimeout(function () { leveledFrom = 0; }, 2000);
  }
  else if (action === 'tl-scroll') {
    const tl = el.parentNode.querySelector('.timeline');
    if (tl) { const d = parseInt(el.getAttribute('data-d'), 10) * tl.clientWidth * 0.8; try { tl.scrollBy({ left: d, behavior: motionOK() ? 'smooth' : 'auto' }); } catch (e) { tl.scrollLeft += d; } }
  }

  else if (action === 'floor') { selectFloor(el); }
  else if (action === 'ch-step') { showStep(parseInt(el.getAttribute('data-step'), 10), true); }
  else if (action === 'ch-finish') {
    const fb = getBook(el.getAttribute('data-book')), fn = parseInt(el.getAttribute('data-ch'), 10);
    store.setRead(fb.id, fn, true);
    saveStep(fb.id + ':' + fn, 4);
    const box = document.getElementById('ch-finish');
    if (box) {
      box.outerHTML = finishCard(fb, fn, true);
      const won = document.getElementById('ch-finish');
      confetti(won);
      updateNav();
    }
    const btns = app.querySelectorAll('#ch-steps .st');
    for (let j = 0; j < btns.length; j++) {
      if (!btns[j].classList.contains('done')) btns[j].classList.add('done', 'just-done');
      if (!btns[j].classList.contains('on')) btns[j].querySelector('.st-n').innerHTML = icon('check');
    }
    refreshMastery(fb, fn);
    const nx = document.getElementById('ch-next');
    if (nx && nx.hidden) { nx.hidden = false; nx.classList.add('pg-unlock'); }
    toast(fb.unitLabel + ' ' + fn + (fb.unitLabel === 'Partie' ? ' terminée' : ' terminé') + ', bravo !');
    announceBadges();
  }
  else if (action === 'home-book') {
    store.setSetting('book', el.getAttribute('data-book'));
    const y = window.pageYOffset;
    render();
    window.scrollTo(0, y);
  }

  else if (action === 'jr-scroll') {
    const tr = document.getElementById('jr-track');
    if (tr) {
      const d = parseInt(el.getAttribute('data-dir'), 10) * tr.clientWidth * 0.8;
      if (tr.scrollBy && motionOK()) tr.scrollBy({ left: d, behavior: 'smooth' }); else tr.scrollLeft += d;
    }
  }
  else if (action === 'rd-play' && reader) { reader.toggle(); }
  else if (action === 'rd-next' && reader) { reader.next(); }
  else if (action === 'rd-prev' && reader) { reader.prev(); }
  else if (action === 'rd-from' && reader) {
    const sEl = ev.target.closest && ev.target.closest('.rd-s');
    reader.playFrom(parseInt(el.getAttribute('data-i'), 10), sEl ? parseInt(sEl.getAttribute('data-s'), 10) : 0);
  }
  else if (action === 'rd-seg' && reader) { reader.playFrom(parseInt(el.getAttribute('data-i'), 10), 0); }
  else if (action === 'rd-rate' && reader) {
    const rates = [0.8, 0.95, 1.1, 1.25];
    let k = rates.indexOf(reader.state.rate);
    const r = rates[(k + 1) % rates.length];
    reader.setRate(r);
    el.textContent = rateLabel(r);
    toast('Vitesse ' + rateLabel(r));
  }
  else if (action === 'rd-voice' && reader) {
    const sheet = document.getElementById('pl-sheet');
    const open = sheet.hidden;
    if (open) voiceSheet();
    sheet.hidden = !open;
    document.getElementById('pl-voice').setAttribute('aria-expanded', String(open));
  }
  else if (action === 'rd-test') {
    const v = voicesFor(reader ? reader.state.lang : 'fr').filter(function (x) { return x.name === el.getAttribute('data-name'); })[0];
    voicePreview(v, reader && reader.state.lang === 'ar' ? 'مرحبا، أنا الصوت الذي سيقرأ لك الفصل.' : 'Bonjour ! Je suis la voix qui va te lire le chapitre.');
  }
  else if (action === 'rd-pick' && reader && el.getAttribute('data-name') === '__rec') {
    store.setSetting('recorded', true);
    voiceSheet();
    reader.restart();
  }
  else if (action === 'rd-pick' && reader) {
    const name = el.getAttribute('data-name');
    store.setSetting('recorded', false);
    store.setSetting(reader.state.lang === 'ar' ? 'voiceAr' : 'voice', name);
    voiceSheet();
    const pos = document.getElementById('pl-pos');
    if (pos) pos.textContent = pos.textContent.replace(/ · .*$/, ' · ' + voiceLabel(pickVoice(reader.state.lang)));
    if (reader.state.playing) reader.restart();
    else voicePreview(pickVoice(reader.state.lang), reader.state.lang === 'ar' ? 'مرحبا.' : 'Bonjour !');
  }
  else if (action === 'rd-lang' && reader) {
    const l = reader.state.lang === 'fr' ? 'ar' : 'fr';
    if (hasVoice(l) === false) toast(l === 'ar' ? 'Aucune voix arabe sur cet appareil : installe-la dans les réglages de synthèse vocale.' : 'Aucune voix française sur cet appareil.');
    reader.setLang(l);
    el.textContent = l === 'ar' ? 'ع' : 'FR';
    toast(l === 'ar' ? 'Voix arabe' : 'Voix française');
  }

  else if (action === 'open-notes') { openNotes(true); }

  else if (action === 'flip') {
    const open = !el.classList.contains('open');
    el.classList.toggle('open', open);
    el.setAttribute('aria-expanded', String(open));
    if (el.classList.contains('flip3d')) {
      el.querySelector('.vc-back').setAttribute('aria-hidden', String(!open));
      el.querySelector('.vc-front').setAttribute('aria-hidden', String(open));
      if (open) speak(el.querySelector('.vc-front .w').textContent);
    } else {
      const parts = el.querySelectorAll('.d, .a');
      for (let i = 0; i < parts.length; i++) parts[i].hidden = !open;
    }
  }

  else if (action === 'say') {
    speak(el.getAttribute('data-text'));
    el.classList.remove('bump'); el.getBoundingClientRect(); el.classList.add('bump');
  }

  else if (action === 'answer') {
    const box = document.getElementById('quiz-box');
    let quiz, saveScore;
    if (box.getAttribute('data-scope') === 'lesson') {
      quiz = getLesson(box.getAttribute('data-lesson')).quiz;
      saveScore = function () {};
    } else {
      const m = location.hash.match(/^#\/livre\/([\w-]+)\/chapitre\/(\d+)/);
      if (!m) return;
      const b = getBook(m[1]), n = parseInt(m[2], 10);
      quiz = b.chapters[n - 1].quiz;
      saveScore = function (s, t) { store.setQuizResult(b.id, n, s, t); };
    }
    const qi = parseInt(el.getAttribute('data-q'), 10), oi = parseInt(el.getAttribute('data-o'), 10);
    if (quizState[qi] !== undefined) return;
    const q = quiz[qi];
    const ok = oi === q.a;
    quizState[qi] = ok;
    const qbox = el.parentNode;
    const opts = qbox.querySelectorAll('.opt');
    for (let i = 0; i < opts.length; i++) {
      opts[i].disabled = true;
      // buttons are mixed: data-o is the option's place in the data
      if (parseInt(opts[i].getAttribute('data-o'), 10) === q.a) { opts[i].classList.add('correct'); if (!ok) opts[i].classList.add('show-right'); }
    }
    if (!ok) el.classList.add('wrong');
    if (motionOK() && navigator.vibrate) { try { navigator.vibrate(ok ? 12 : [30, 50, 30]); } catch (e) { /* not allowed */ } }
    const why = qbox.querySelector('.why');
    why.innerHTML = (ok ? '<strong>Bravo !</strong> ' : '<strong>Pas tout à fait.</strong> ') + q.why;
    why.hidden = false;
    if (Object.keys(quizState).length === quiz.length) {
      const score = Object.keys(quizState).filter(function (k) { return quizState[k]; }).length;
      saveScore(score, quiz.length);
      const perfect = score === quiz.length;
      const msg = perfect ? 'Parfait !' : score >= quiz.length / 2 ? 'Bien joué ! Relis les explications.' : 'Relis le cours et réessaie.';
      const slot = box.querySelector('.quiz-score');
      const chapterQuiz = box.getAttribute('data-scope') === 'chapter';
      slot.innerHTML = '<div class="score-box"><strong>' + score + ' / ' + quiz.length + '</strong>' + msg +
        '<div class="row" style="margin-top:10px;justify-content:center"><button type="button" class="btn btn-soft" data-action="retry">Recommencer</button>' +
        (chapterQuiz ? '<button type="button" class="btn btn-gold" data-action="ch-step" data-step="4">Étape suivante : Examen ' + icon('arrow') + '</button>' : '') + '</div></div>';
      if (chapterQuiz) {
        const sb = app.querySelector('#ch-steps .st[data-step="3"]'); if (sb) sb.classList.add('done');
        const mq = location.hash.match(/^#\/livre\/([\w-]+)\/chapitre\/(\d+)/);
        if (mq) refreshMastery(getBook(mq[1]), parseInt(mq[2], 10));
      }
      if (perfect) confetti(slot.firstChild);
    }
  }

  else if (action === 'retry') {
    quizState = {};
    const box = document.getElementById('quiz-box');
    // a new try: the questions and the options come in another order
    const quiz = quizOf(box);
    if (quiz) box.innerHTML = quizHtml(quiz) + '<div class="quiz-score"></div>';
    box.scrollIntoView({ block: 'start' });
  }

  else if (action === 'bank-more') {
    bankLimit += 10;
    const y = window.pageYOffset;
    render();
    window.scrollTo(0, y);
  }

  else if (action === 'bank-shuffle') {
    const type = el.getAttribute('data-type');
    const n = bankQuestions(type).length, order = [];
    for (let i = 0; i < n; i++) order.push(i);
    for (let j = n - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); const tmp = order[j]; order[j] = order[r]; order[r] = tmp; }
    bankShuffle = { type: type, order: order };
    bankLimit = 10;
    render();
    toast('Questions mélangées');
  }

  else if (action === 'rev-start') {
    store.startRevision(revisionOrder(curBook()), curBook().id);
    render();
    toast('C’est parti : jour 1 sur 7 !');
  }

  else if (action === 'rev-day') {
    const day = el.getAttribute('data-day');
    const r = store.revision();
    store.setRevisionDay(day, !(r && r.done[day]));
    const y = window.pageYOffset;
    render();
    window.scrollTo(0, y);
  }

  else if (action === 'rev-reset') {
    if (!window.confirm('Recommencer le programme de 7 jours ? Il sera recalculé selon ta maîtrise actuelle.')) return;
    store.resetRevision();
    render();
  }

  else if (action === 'exam-filter') {
    examFilter.kind = el.getAttribute('data-f');
    applyExamFilter();
  }

  else if (action === 'finish-exam') await finishExam(el.getAttribute('data-exam'), false);

  else if (action === 'restart-exam') {
    if (!window.confirm('Effacer tes réponses et recommencer cet examen ? Ta meilleure note est conservée.')) return;
    store.restartExam(el.getAttribute('data-exam'));
    render();
    window.scrollTo(0, 0);
  }

  else if (action === 'model') {
    const card = el.closest('.card');
    const model = card && card.querySelector('.model');
    if (model) {
      model.hidden = !model.hidden;
      el.textContent = model.hidden ? el.textContent.replace('Masquer', 'Voir') : el.textContent.replace('Voir', 'Masquer');
    }
  }

  else if (action === 'retry-load') render();
  else if (action === 'print') window.print();
  else if (action === 'lp-try') answerTrial(el);
  else if (action === 'lp-try-book') trialBook(el);
  else if (action === 'lp-try-next') trialNext();
  else if (action === 'self-q') {
    const v = parseFloat(el.getAttribute('data-v'));
    store.recordQType(el.getAttribute('data-qt'), v);
    const row = el.closest('.fb-self-q');
    if (row) row.innerHTML = '<span>' + icon(v === 1 ? 'check-circle' : 'target') + ' ' + (v === 1 ? 'Bravo ! Noté dans ton plan du jour.' : v ? 'Relis la réponse modèle et réécris ta réponse : c’est comme ça qu’on progresse.' : 'Pas grave : Miftah te proposera ce type de question dans ton plan du jour.') + '</span>';
  }
  else if (action === 'correct') {
    const b = getBook(el.getAttribute('data-book'));
    const n = parseInt(el.getAttribute('data-ch'), 10);
    const qs = String(el.getAttribute('data-qi'));
    const q = qs.charAt(0) === 'p' ? (b.chapters[n - 1].questionsPlus || [])[parseInt(qs.slice(1), 10)] : b.chapters[n - 1].questions[parseInt(qs, 10)];
    if (!q) return;
    const answer = document.getElementById(el.getAttribute('data-target')).value;
    await runCorrection(el, {
      task: 'correct', book: b.title, chapter: n, chapterTitle: b.chapters[n - 1].title,
      context: b.chapters[n - 1].resume.join(' '), question: q.q, model: q.model, answer: answer, arabic: showAr()
    }, function () { return checkAnswer(answer, q.keys); });
  }

  else if (action === 'correct-exam') {
    const e = getExam(el.getAttribute('data-exam'));
    const b = getBook(e.book);
    const q = e.questions[parseInt(el.getAttribute('data-qi'), 10)];
    const answer = document.getElementById(el.getAttribute('data-target')).value;
    await runCorrection(el, {
      task: 'correct', book: b.title, chapter: e.extrait.chapter, chapterTitle: b.chapters[e.extrait.chapter - 1].title,
      context: e.extrait.desc + ' ' + b.chapters[e.extrait.chapter - 1].resume.join(' '), question: q.q, model: q.model, answer: answer, arabic: showAr()
    }, function () { return checkAnswer(answer, q.keys); });
  }

  else if (action === 'essay' || action === 'essay-exam') {
    let sujet;
    if (action === 'essay') sujet = ESSAY_TOPICS[parseInt(el.getAttribute('data-ti'), 10)].sujet;
    else sujet = getExam(el.getAttribute('data-exam')).writing.sujet;
    const text = document.getElementById(el.getAttribute('data-target')).value;
    const topicId = action === 'essay' ? 'e' + el.getAttribute('data-ti') : el.getAttribute('data-exam');
    await runCorrection(el, { task: 'essay', sujet: sujet, answer: text, arabic: showAr() }, function () { return gradeEssay(text, sujet); }, topicId);
  }

  else if (action === 'chat-send' || action === 'chat-suggest') {
    const box = document.getElementById('ct');
    const b = getBook(box.getAttribute('data-book')), n = parseInt(box.getAttribute('data-ch'), 10);
    const q = action === 'chat-send' ? document.getElementById('ct-text').value : el.textContent;
    await sendChat(q, chapterCtx(b, n));
  }
  else if (action === 'chat-clear') clearChat();

  else if (action === 'photo') pickPhoto(el);
  else if (action === 'mf-drill') await startDrill(el);
  else if (action === 'mf-answer') answerDrill(el);
  else if (action === 'mf-remove') { store.removeMistake(el.getAttribute('data-key')); const y = window.pageYOffset; render(); window.scrollTo(0, y); }
  else if (action === 'share') shareResult(el);
  else if (action === 'install') await install();
  else if (action === 'install-hide') hideInstall();
  else if (action === 'exam-live-start') {
    const id = el.getAttribute('data-exam');
    if (!window.confirm('Tu vas passer l’examen en conditions réelles : 2 heures, sans corrigé ni bouton « Corriger ». Prêt ?')) return;
    store.setExamRun({ id: id, end: Date.now() + 7200 * 1000, start: Date.now() });
    render();
    window.scrollTo(0, 0);
    toast('C’est parti ! Bon courage.');
  }
  else if (action === 'exam-live-stop') {
    if (!window.confirm('Arrêter le mode examen ? Tes réponses sont gardées, mais le chrono s’arrête.')) return;
    store.setExamRun(null);
    render();
  }

  else if (action === 'read' || action === 'lesson-done') {
    const isLesson = action === 'lesson-done';
    const id = isLesson ? 'cours' : el.getAttribute('data-book');
    const n = isLesson ? el.getAttribute('data-lesson') : parseInt(el.getAttribute('data-ch'), 10);
    const now = !store.isRead(id, n);
    store.setRead(id, n, now);
    toast(now ? (isLesson ? 'Leçon apprise !' : 'Chapitre terminé !') : 'Marqué comme non terminé');
    el.classList.toggle('btn-soft', now); el.classList.toggle('btn-accent', !now);
    el.textContent = isLesson ? (now ? '✓ Leçon apprise (annuler)' : 'J’ai appris cette leçon') : (now ? '✓ Chapitre terminé (annuler)' : 'J’ai terminé ce chapitre');
    if (now) { el.style.animation = 'pop .4s ease'; }
  }

  else if (action === 'set') {
    const key = el.getAttribute('data-key');
    let v = el.getAttribute('data-value');
    if (v === 'true') v = true; else if (v === 'false') v = false;
    store.setSetting(key, v);
    applySettings();
    render();
    toast('Réglage enregistré');
  }

  else if (action === 'reset') {
    if (window.confirm('Effacer toute ta progression, tes notes et tes réponses ? Cette action est définitive.')) {
      store.resetAll();
      toast('Données effacées');
      render();
    }
  }

  else if (action === 'timer') {
    if (timerId) {
      clearInterval(timerId); timerId = null; el.textContent = 'Reprendre';
    } else {
      el.textContent = 'Pause';
      timerId = setInterval(function () {
        remaining = Math.max(0, remaining - 1);
        const t = document.getElementById('timer');
        if (t) t.textContent = fmt(remaining);
        if (remaining === 0) { clearInterval(timerId); timerId = null; toast('Temps écoulé !'); }
      }, 1000);
    }
  }

  else if (action === 'timer-reset') {
    timerReset();
    const startBtn = app.querySelector('[data-action="timer"]');
    if (startBtn) startBtn.textContent = 'Démarrer';
  }
});

async function runCorrection(btn, payload, offline, topicId) {
  const slot = slotFor(btn);
  if (!payload.answer || !payload.answer.trim()) { toast('Écris ta réponse d’abord.'); return; }
  busy(btn, true);
  const r = await correct(payload, offline);
  busy(btn, false);
  // no AI (no server, quota used up, offline): no invented mark, the student corrects themself with the model answer
  if (r.source !== 'ai' && slot) {
    if (payload.task === 'correct') { slot.innerHTML = selfCheckHtml(payload, r); return; }
    if (payload.task === 'essay' && topicId && getTopic(topicId)) { slot.innerHTML = selfAssessHtml(topicId, r, payload.answer); return; }
  }
  if (payload.task === 'essay' && r.source === 'ai') store.addMistakes(r.erreurs);
  if (payload.task === 'correct' && payload.question && r.scoreMax) store.recordQType(qtype({ q: payload.question }), r.score / r.scoreMax);
  if (slot) slot.innerHTML = feedbackHtml(r);
}

// the photo window is outside #app
document.addEventListener('click', function (ev) {
  const m = document.getElementById('cm-modal');
  if (!m || !m.contains(ev.target)) return;
  if (ev.target === m) { closeModal(); return; }
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const a = el.getAttribute('data-action');
  if (a === 'modal-close') closeModal();
  else if (a === 'photo-use') usePhoto(el);
  else if (a === 'photo') { closeModal(); pickPhoto(el); }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById('cm-modal')) closeModal(); });

// ---------------------------------------------------------------- start
applySettings();
window.addEventListener('hashchange', render);
// before showing the content, ask the server that the session is still open (at most 2.5 s: offline, the phone decides)
(function boot() {
  const acc = store.account();
  if (!acc || navigator.onLine === false) { render(); return; }
  let done = false;
  const go = function () { if (!done) { done = true; render(); } };
  const slow = setTimeout(go, 2500);
  serverConfig(true).then(function (cfg) {
    clearTimeout(slow);
    const now = store.account();
    if (cfg.accounts && now) {
      if (!cfg.user || cfg.user.id !== now.id) sessionEnded();
      else refreshUser(cfg.user);
    }
    if (done) render(); else go();
  });
})();
// the account's copy of the progress: when another phone added work, show it (unless the student is typing or in an exam)
initSync(function () {
  const a = document.activeElement;
  if (document.body.classList.contains('exam-live') || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  render();
});
protectStorage();
setRerender(function () { render(); });
document.getElementById('mode-btn').addEventListener('click', function () { openStudySheet(navBook); });
initAccountMenu();
initIdle();
initAssistant();
initNotifs();
// accounts made before the school details were kept online: send them once
if (store.account() && profileComplete(store.profile()) && !store.settings().infoSent) { sendInfo(store.profile()); store.setSetting('infoSent', true); }
if (DESKTOP.matches && store.settings().notesOpen) openNotes(true);

// a new version of the site: a page left open takes it at once (when the student is not typing, in an exam or listening)
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  let hadWorker = !!navigator.serviceWorker.controller, reloading = false;
  const safeReload = function () {
    const a = document.activeElement;
    const busy = document.body.classList.contains('exam-live') || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) ||
      (window.speechSynthesis && window.speechSynthesis.speaking) || document.querySelector('.cm-modal');
    if (busy) { setTimeout(safeReload, 20000); return; }
    if (!reloading) { reloading = true; location.reload(); }
  };
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!hadWorker) { hadWorker = true; return; }   // first visit: nothing to refresh
    safeReload();
  });
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      // look for a new version when the student comes back to the page, and every 30 minutes
      const check = function () { if (navigator.onLine !== false) reg.update().catch(function () {}); };
      document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
      setInterval(check, 30 * 60000);
    }).catch(function () {});
  });
}
