// The student's profile: sign-up in steps (#/inscription), profile page (#/profil), edit form (#/profil/modifier).
// Everything stays on this phone for now (store.profile). The online account (sign-in, sync between phones) needs the
// back end: see docs/comptes-backend.md. store.exportData() is already the object the server will keep.
import * as store from './store.js';
import { esc, view, showAr, arInline, section, progressBar, toast } from './ui.js';
import { icon } from './icons.js';
import { studentAvatar, normAvatar, vignette } from './art.js';
import { makerHtml, handleMakerAction, picture, validPhoto } from './avatar-maker.js';
import { REELS, EXAMS, getExam, examLabel } from './data/exams.js';
import { getBook, BOOKS } from './data/books.js';
import { LESSONS } from './data/lessons.js';
import { badges } from './progress.js';
import { globalStats } from './wordgame.js';
import { stats as writingStats } from './writing.js';
import { examDate, prettyDate } from './coach.js';
import { api } from './api.js';
import { signupStudy, isCtrl, study as studyNow, scopeLabel, modeOf } from './study.js';

// the 12 regions (académies régionales, AREF). `match` also finds the old region names used on past exam papers.
export const REGIONS = [
  { id: 'tanger', fr: 'Tanger-Tétouan-Al Hoceïma', ar: 'طنجة تطوان الحسيمة', match: /tanger|t[ée]touan|hoce[iï]ma/i },
  { id: 'oriental', fr: 'L’Oriental', ar: 'الشرق', match: /oriental|oujda/i },
  { id: 'fes', fr: 'Fès-Meknès', ar: 'فاس مكناس', match: /f[èe]s|mekn[èe]s/i },
  { id: 'rabat', fr: 'Rabat-Salé-Kénitra', ar: 'الرباط سلا القنيطرة', match: /rabat|sal[ée]|k[ée]nitra|gharb/i },
  { id: 'beni', fr: 'Béni Mellal-Khénifra', ar: 'بني ملال خنيفرة', match: /b[ée]ni.?mellal|kh[ée]nifra|tadla/i },
  { id: 'casa', fr: 'Casablanca-Settat', ar: 'الدار البيضاء سطات', match: /casablanca|settat|chaouia/i },
  { id: 'marrakech', fr: 'Marrakech-Safi', ar: 'مراكش آسفي', match: /marrakech|safi|tensift/i },
  { id: 'draa', fr: 'Drâa-Tafilalet', ar: 'درعة تافيلالت', match: /dr[âa]a|tafilalet|errachidia/i },
  { id: 'souss', fr: 'Souss-Massa', ar: 'سوس ماسة', match: /souss|agadir/i },
  { id: 'guelmim', fr: 'Guelmim-Oued Noun', ar: 'كلميم واد نون', match: /guelmim/i },
  { id: 'laayoune', fr: 'Laâyoune-Sakia El Hamra', ar: 'العيون الساقية الحمراء', match: /la[âa]youne/i },
  { id: 'dakhla', fr: 'Dakhla-Oued Ed-Dahab', ar: 'الداخلة وادي الذهب', match: /dakhla/i }
];
export const FILIERES = [
  { id: 'sex', fr: 'Sciences expérimentales', ar: 'العلوم التجريبية' },
  { id: 'sm', fr: 'Sciences mathématiques', ar: 'العلوم الرياضية' },
  { id: 'ste', fr: 'Sciences et technologies', ar: 'العلوم والتكنولوجيات' },
  { id: 'seg', fr: 'Sciences économiques et gestion', ar: 'العلوم الاقتصادية والتدبير' },
  { id: 'lsh', fr: 'Lettres et sciences humaines', ar: 'الآداب والعلوم الإنسانية' },
  { id: 'arts', fr: 'Arts appliqués', ar: 'الفنون التطبيقية' },
  { id: 'orig', fr: 'Enseignement originel', ar: 'التعليم الأصيل' },
  { id: 'pro', fr: 'Bac professionnel', ar: 'البكالوريا المهنية' },
  { id: 'autre', fr: 'Autre', ar: 'أخرى' }
];
const GOALS = [10, 12, 14, 16, 18];

function find(list, id) { for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
export function regionOf(id) { return find(REGIONS, id); }
export function filiereOf(id) { return find(FILIERES, id); }
// is this exam paper from the student's region?
export function inMyRegion(examRegion) {
  const p = store.profile(), r = p && regionOf(p.region);
  return !!(r && examRegion && r.match.test(examRegion));
}
function bookNow() { const b = getBook(store.settings().book); return b && b.available ? b : getBook('boite'); }
export function firstName() { const p = store.profile(); return p ? p.prenom : ''; }
export function myAvatar(cls) { return picture(store.profile(), cls); }

// ---------------------------------------------------------------- checks on what the student types
const BAD_NAME = /[<>{}\[\]\\\/@#$%^*=+|~`"_0-9]/;
const BAD_TEXT = /[<>{}\[\]\\@#$%^*=+|~`"]/;
function clean(s, max) { return String(s || '').replace(/\s+/g, ' ').trim().slice(0, max); }
function checkName(s, required, label) {
  if (!s) return required ? label + ' : écris-le pour continuer.' : '';
  if (s.length < 2) return label + ' : au moins 2 lettres.';
  if (BAD_NAME.test(s)) return label + ' : utilise seulement des lettres.';
  return '';
}
function checkText(s, label) { return s && BAD_TEXT.test(s) ? label + ' : enlève les symboles spéciaux.' : ''; }

// a profile read from a backup file is checked like a typed one: a file passed around by others may carry anything
function isoOr(s, def) { return typeof s === 'string' && s.length < 40 && !isNaN(new Date(s)) ? new Date(s).toISOString() : def; }
export function cleanProfile(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  const prenom = clean(p.prenom, 30);
  if (checkName(prenom, true, 'x')) return null; // no valid first name: the student signs up again
  let nom = clean(p.nom, 30); if (checkName(nom, false, 'x')) nom = '';
  let ville = clean(p.ville, 40); if (checkText(ville, 'x')) ville = '';
  let lycee = clean(p.lycee, 60); if (checkText(lycee, 'x')) lycee = '';
  const goal = parseInt(p.objectif, 10), now = new Date().toISOString();
  const photo = validPhoto(p.photo) ? p.photo : '';
  return { prenom: prenom, nom: nom, avatar: normAvatar(p.avatar), pic: p.pic === 'photo' && photo ? 'photo' : 'avatar', photo: photo,
    region: regionOf(p.region) ? p.region : '', ville: ville, lycee: lycee, filiere: filiereOf(p.filiere) ? p.filiere : '',
    objectif: GOALS.indexOf(goal) !== -1 ? goal : 14, created: isoOr(p.created, now), updated: isoOr(p.updated, now) };
}

// ---------------------------------------------------------------- pieces shared by the sign-up and the edit form
function ar(text) { return showAr() ? arInline(text) : ''; }
function field(id, label, html, hint) {
  return '<div class="pf-field"><label for="' + id + '">' + label + '</label>' + html + (hint ? '<small class="muted">' + hint + '</small>' : '') + '</div>';
}
function input(id, value, ph, max) {
  return '<input class="input" id="' + id + '" type="text" maxlength="' + max + '" autocomplete="off" value="' + esc(value || '') + '" placeholder="' + esc(ph) + '">';
}
function select(id, list, value, empty) {
  return '<select class="input pf-select" id="' + id + '"><option value="">' + empty + '</option>' + list.map(function (x) {
    return '<option value="' + x.id + '"' + (x.id === value ? ' selected' : '') + '>' + esc(x.fr) + '</option>';
  }).join('') + '</select>';
}
function nameFields(d) {
  return field('pf-prenom', 'Prénom' + ar('الاسم'), input('pf-prenom', d.prenom, 'Ex. : Yassine, Salma…', 30)) +
    field('pf-nom', 'Nom' + ar('النسب'), input('pf-nom', d.nom, 'Ton nom de famille', 30));
}
function schoolFields(d) {
  return field('pf-region', 'Région (académie)' + ar('الجهة'), select('pf-region', REGIONS, d.region, 'Choisis ta région'), 'Pour te montrer d’abord les examens réels de ta région.') +
    field('pf-ville', 'Ville' + ar('المدينة'), input('pf-ville', d.ville, 'Ex. : Errachidia', 40)) +
    field('pf-lycee', 'Lycée' + ar('الثانوية'), input('pf-lycee', d.lycee, 'Ex. : Lycée Moulay Ali Cherif', 60)) +
    field('pf-filiere', 'Filière' + ar('الشعبة'), select('pf-filiere', FILIERES, d.filiere, 'Choisis ta filière'));
}
function goalField(d) {
  return '<div class="pf-goals" role="group" aria-label="Note visée">' + GOALS.map(function (g) {
    return '<button type="button" class="pf-goal' + (d.objectif === g ? ' on' : '') + '" data-action="pf-goal" data-v="' + g + '" aria-pressed="' + (d.objectif === g) + '"><b>' + g + '</b><small>/20</small></button>';
  }).join('') + '</div>';
}
function errBox() { return '<p class="pf-err" id="pf-err" role="alert" hidden></p>'; }
function showErr(msg) {
  const e = document.getElementById('pf-err');
  if (!e) return;
  e.textContent = msg; e.hidden = !msg;
  if (msg) e.scrollIntoView({ block: 'center', behavior: store.settings().anim ? 'smooth' : 'auto' });
}
function val(id) { const el = document.getElementById(id); return el ? el.value : ''; }

// reads the fields on screen into d; returns an error message or ''
function readName(d) {
  d.prenom = clean(val('pf-prenom'), 30); d.nom = clean(val('pf-nom'), 30);
  return checkName(d.prenom, true, 'Prénom') || checkName(d.nom, true, 'Nom');
}
function readSchool(d) {
  d.region = val('pf-region'); d.filiere = val('pf-filiere');
  d.ville = clean(val('pf-ville'), 40); d.lycee = clean(val('pf-lycee'), 60);
  if (d.region && !regionOf(d.region)) d.region = '';
  if (d.filiere && !filiereOf(d.filiere)) d.filiere = '';
  if (!d.region) return 'Région : choisis ton académie.';
  const e = checkName(d.ville, true, 'Ville') || checkText(d.lycee, 'Lycée');
  if (e) return e;
  if (d.lycee.length < 3) return 'Lycée : écris le nom de ton lycée.';
  if (!d.filiere) return 'Filière : choisis ta filière.';
  return '';
}
// contrôle mode needs the chapters of at least one work
function readStudy() {
  if (!isCtrl()) return '';
  const ch = studyNow().ch;
  return BOOKS.some(function (b) { return b.available && (ch[b.id] || []).length; }) ? '' : 'Touche au moins un chapitre vu en classe (tu pourras le changer plus tard).';
}
function blank() { return { prenom: '', nom: '', avatar: normAvatar(null), pic: 'avatar', photo: '', region: '', ville: '', lycee: '', filiere: '', objectif: 14 }; }
// what is saved from the sign-up or the edit form
function toSave(d) {
  const photo = validPhoto(d.photo) ? d.photo : '';
  return { prenom: d.prenom, nom: d.nom, avatar: normAvatar(d.avatar), pic: d.pic === 'photo' && photo ? 'photo' : 'avatar', photo: photo,
    region: d.region, ville: d.ville, lycee: d.lycee, filiere: d.filiere, objectif: d.objectif };
}

// ---------------------------------------------------------------- sign-up in steps
// 0 language (first visit only) · 1 what the student prepares (study.js) · 2 name · 3 avatar · 4 school · 5 goal · 6 done
let wiz = null;
const STEPS = 5;
function startWiz() {
  const p = store.profile();
  wiz = { step: store.settings().onboarded ? 1 : 0, d: Object.assign(blank(), p || {}) };
  wiz.d.avatar = normAvatar(wiz.d.avatar);
  // the names typed when the account was created
  const acc = store.account();
  if (acc && acc.name && !wiz.d.prenom) {
    const parts = String(acc.name).trim().split(/\s+/);
    wiz.d.prenom = clean(parts[0], 30); wiz.d.nom = clean(parts.slice(1).join(' '), 30);
  }
}

export function signupView() {
  if (!wiz) startWiz();
  if (store.profile() && wiz.step !== 6 && store.settings().onboarded) { wiz = null; return profileEditView(); }
  const d = wiz.d, s = wiz.step;
  const dots = s >= 1 && s <= STEPS ? '<div class="pf-steps" aria-label="Étape ' + s + ' sur ' + STEPS + '">' +
    [1, 2, 3, 4, 5].map(function (i) { return '<span class="' + (i < s ? 'done' : i === s ? 'on' : '') + '"></span>'; }).join('') +
    '<small>Étape ' + s + ' / ' + STEPS + '</small></div>' : '';
  const back = s > 1 && s <= STEPS ? '<button type="button" class="btn btn-ghost" data-action="wiz-back">' + icon('arrow', 'flip') + 'Retour</button>' : '';
  let body = '';
  if (s === 0) {
    body = '<div class="pf-wcard pf-welcome">' + studentAvatar({ s: 'f3', k: 1, c: 1 }, 'pf-w1') + studentAvatar({ s: 'g2', k: 0, c: 0 }, 'pf-w2') + studentAvatar({ s: 'f1', k: 2, c: 2 }, 'pf-w3') +
      '<h1>Bienvenue sur Miftah</h1><p class="hero-ar" lang="ar">مرحبا بك في مفتاح</p>' +
      '<p>Les œuvres de 1<sup>re</sup> année Bac expliquées simplement, les cours, des examens corrigés et un prof IA pour réussir l’examen régional.</p>' +
      '<h2>Veux-tu la traduction en arabe ?</h2><p class="ar-inline" lang="ar" style="display:block">هل تريد الترجمة والشرح بالعربية؟</p>' +
      '<div class="choice-grid">' +
        '<button class="choice" data-action="wiz-lang" data-tr="1"><span class="big">' + icon('check') + '</span>Oui<span class="ar-inline" lang="ar">نعم</span></button>' +
        '<button class="choice" data-action="wiz-lang" data-tr="0"><span class="big pf-fr">FR</span>Non, français seulement<span class="ar-inline" lang="ar">لا، بالفرنسية فقط</span></button>' +
      '</div><p class="small muted">Tu pourras changer ce choix à tout moment dans les Réglages.</p></div>';
  } else if (s === 1) {
    body = '<div class="pf-wcard pf-wide">' + dots + '<span class="pf-wico">' + icon('target') + '</span>' +
      '<h1>Que prépares-tu ?</h1><p class="muted">Miftah s’adapte à ton objectif. Tu pourras changer à tout moment avec le bouton à côté du logo.' + ar('ماذا تحضّر؟ الامتحان الجهوي أم فروض القسم؟') + '</p>' +
      signupStudy() + errBox() +
      '<div class="pf-actions"><button type="button" class="btn btn-gold btn-lg" data-action="wiz-next">Continuer' + icon('arrow') + '</button></div>' +
      restoreLink() + '</div>';
  } else if (s === 2) {
    body = '<div class="pf-wcard">' + dots + '<span class="pf-wico">' + icon('user') + '</span>' +
      '<h1>Crée ton profil</h1><p class="muted">Comment tu t’appelles ? Ton prénom s’affiche sur ton espace.' + ar('ما اسمك؟') + '</p>' +
      nameFields(d) + errBox() +
      '<div class="pf-actions">' + back + '<button type="button" class="btn btn-gold btn-lg" data-action="wiz-next">Continuer' + icon('arrow') + '</button></div></div>';
  } else if (s === 3) {
    body = '<div class="pf-wcard">' + dots + '<h1>Ton image</h1><p class="muted">Crée ton avatar, ou mets ta photo.' + ar('اصنع صورتك الرمزية أو ضع صورتك') + '</p>' +
      makerHtml(d) +
      '<div class="pf-actions">' + back + '<button type="button" class="btn btn-gold btn-lg" data-action="wiz-next">Continuer' + icon('arrow') + '</button></div></div>';
  } else if (s === 4) {
    body = '<div class="pf-wcard">' + dots + '<span class="pf-wico">' + icon('cap') + '</span><h1>Ton lycée</h1>' +
      '<p class="muted">Pour te proposer les examens de ta région et suivre ta filière.' + ar('ثانويتك وجهتك') + '</p>' +
      schoolFields(d) + errBox() +
      '<div class="pf-actions">' + back +
        '<button type="button" class="btn btn-gold btn-lg" data-action="wiz-next">Continuer' + icon('arrow') + '</button></div></div>';
  } else if (s === 5) {
    body = '<div class="pf-wcard">' + dots + '<span class="pf-wico">' + icon('target') + '</span><h1>Ton objectif</h1>' +
      '<p class="muted">Quelle note veux-tu ' + (isCtrl() ? 'à tes contrôles' : 'à l’examen régional') + ' de français ?' + ar('ما النقطة التي تطمح إليها؟') + '</p>' +
      goalField(d) +
      '<p class="small muted pf-date">' + icon('calendar') + ' Examen prévu le <b>' + prettyDate(examDate()) + '</b> (modifiable dans les Réglages).</p>' +
      '<div class="pf-actions">' + back + '<button type="button" class="btn btn-gold btn-lg" data-action="wiz-finish">Créer mon profil' + icon('check') + '</button></div></div>';
  } else {
    const p = store.profile() || d;
    body = '<div class="pf-wcard pf-done"><div class="pf-donebadge">' + picture(p, 'pf-av-lg') + '<span>' + icon('check') + '</span></div>' +
      '<h1>Bienvenue, ' + esc(p.prenom) + ' !</h1><p class="muted">Ton profil est prêt. Objectif : <b>' + (parseInt(p.objectif, 10) || 14) + '/20</b>.' + ar('ملفك جاهز') + '</p>' +
      '<p class="pf-mode small">' + icon(modeOf(studyNow().mode).ico) + '<span>Tu prépares <b>' + modeOf(studyNow().mode).fr.replace(/^L’e/, 'l’e').replace(/^Mes/, 'tes') + '</b>' + (isCtrl() ? ' : ' + BOOKS.filter(function (x) { return x.available && (studyNow().ch[x.id] || []).length; }).map(function (x) { return esc(x.title) + ' (' + scopeLabel(x, studyNow().ch[x.id]).toLowerCase() + ')'; }).join(', ') : '') + '.</span></p>' +
      '<div class="pf-next">' +
        '<a class="pf-nx" href="#/">' + icon('key') + '<span><b>Aller à mon accueil</b><small>Ton plan du jour et tout Miftah</small></span></a>' +
        '<a class="pf-nx" href="#/oeuvres">' + icon('library') + '<span><b>Choisir une œuvre</b><small>La Boîte à merveilles, Le Dernier Jour, Antigone</small></span></a>' +
        '<a class="pf-nx" href="#/examen">' + icon('timer') + '<span><b>Voir les examens</b><small>Examens régionaux réels et blancs</small></span></a>' +
      '</div>' + accountNote() + '</div>';
  }
  return { title: s === 0 ? 'Bienvenue' : 'Créer mon profil', html: view(['<div class="pf-wrap">' + body + '</div>']) };
}

// a new phone: bring back the progress saved on the old one
function restoreLink() {
  return '<p class="pf-restore small muted">Tu as déjà utilisé Miftah sur un autre téléphone ? ' +
    '<button type="button" class="link-btn" data-action="pf-import">' + icon('refresh') + 'Restaurer ma sauvegarde</button></p>';
}

function accountNote() {
  return '<p class="pf-acc-note small">' + icon('shield') + '<span>Ta progression est enregistrée <b>dans ton compte</b> : tu la retrouves sur n’importe quel appareil en te connectant. Ta photo, elle, reste sur ce téléphone.</span></p>';
}

// ---------------------------------------------------------------- profile page
function avg(list) { let s = 0; list.forEach(function (x) { s += x; }); return list.length ? s / list.length : 0; }
function fmt(n) { return String(Math.round(n * 4) / 4).replace('.', ','); }
function monthYear(iso) {
  const m = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const d = new Date(iso);
  return isNaN(d) ? '' : m[d.getMonth()] + ' ' + d.getFullYear();
}
function doneExams() {
  const out = [];
  EXAMS.forEach(function (e) {
    const ex = store.examDone(e.id);
    if (ex || store.examStatus(e.id) === 'done') {
      const st = store.examState(e.id);
      out.push({ e: e, score: st.score || st.best || 0, best: st.best || st.score || 0, date: st.date || '', live: !!(st.report && st.report.live) });
    }
  });
  out.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  return out;
}
function statTile(ico, n, label, cls) {
  return '<div class="pf-stat' + (cls ? ' ' + cls : '') + '"><span class="pf-si">' + icon(ico) + '</span><b>' + n + '</b><small>' + label + '</small></div>';
}

export function profileView() {
  const p = store.profile();
  if (!p) {
    return { title: 'Mon profil', html: view(['<div class="card pf-empty center">' + studentAvatar({ s: 'g1', k: 0, c: 0 }, 'pf-av-lg') +
      '<h1>Crée ton profil</h1><p class="muted">Ton prénom, ton avatar, ta région et ton objectif : 1 minute, et ton espace est prêt.</p>' +
      '<a class="btn btn-gold btn-lg" href="#/inscription">' + icon('user') + 'Créer mon profil</a>' + restoreLink() + '</div>']) };
  }
  const reg = regionOf(p.region), fil = filiereOf(p.filiere);
  // every work with content counts: chapters read and quizzes done
  let total = 0, read = 0, quizzes = 0, bd = [];
  BOOKS.forEach(function (bk) {
    if (!bk.available) return;
    total += bk.chapters.length;
    read += store.readCount(bk.id, bk.chapters.length);
    bk.chapters.forEach(function (c) { if (store.quizResult(bk.id, c.n)) quizzes++; });
    // the badges shared by all the works are counted once
    badges(bk.id, bk.chapters.length).forEach(function (x) { if (!bd.some(function (y) { return y.id === x.id; })) bd.push(x); });
  });
  let lessons = 0;
  LESSONS.forEach(function (l) { if (store.isRead('cours', l.id)) lessons++; });
  const exams = doneExams(), mean = avg(exams.map(function (x) { return x.best; }));
  const top = exams.reduce(function (m, x) { return Math.max(m, x.best); }, 0);
  const w = writingStats(), words = globalStats(), earned = bd.filter(function (b) { return b.earned; });
  const goal = parseInt(p.objectif, 10) || 14, reach = exams.length ? Math.min(1, mean / goal) : 0;
  const line = [fil ? esc(fil.fr) : '', p.lycee ? esc(p.lycee) : '', p.ville ? esc(p.ville) : ''].filter(Boolean).join(' · ');
  const filled = ['nom', 'region', 'ville', 'lycee', 'filiere'].filter(function (k) { return p[k]; }).length;

  const hero = '<div class="card pf-hero">' +
    '<a class="pf-hero-av" href="#/profil/modifier" aria-label="Changer mon image">' + picture(p, 'pf-av-xl') + '<span class="pf-edit-dot">' + icon('pen') + '</span></a>' +
    '<div class="pf-hero-txt"><span class="kicker">1re année Bac · Français</span>' +
      '<h1>' + esc(p.prenom) + (p.nom ? ' ' + esc(p.nom) : '') + '</h1>' +
      (line ? '<p class="pf-line">' + line + '</p>' : '<p class="pf-line muted">Ajoute ta filière et ton lycée</p>') +
      '<div class="pf-tags">' + (reg ? '<span class="pf-tag">' + icon('pin') + esc(reg.fr) + '</span>' : '') +
        '<span class="pf-tag">' + icon('calendar') + 'Membre depuis ' + monthYear(p.created) + '</span></div>' +
    '</div>' +
    '<div class="pf-hero-btns"><a class="btn btn-gold" href="#/profil/modifier">' + icon('pen') + 'Modifier mon profil</a>' + (store.account() ? ' <a class="btn btn-ghost pf-out" href="#/connexion" data-action="sign-out">' + icon('logout') + 'Se déconnecter</a>' : '') + '</div></div>';

  const goalCard = '<div class="card pf-goalcard"><div class="pf-gring" style="--p:' + reach.toFixed(3) + '"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg"/></svg>' +
      '<span><b>' + (exams.length ? fmt(mean) : '–') + '</b><small>/ 20</small></span></div>' +
    '<div class="pf-gtxt"><span class="small muted">Mon objectif' + ar('هدفي') + '</span><strong>' + goal + ' / 20 à l’examen régional</strong>' +
      '<p class="small">' + (!exams.length ? 'Termine un examen pour voir ta moyenne ici.' :
        mean >= goal ? 'Bravo : ta moyenne atteint ton objectif. Vise plus haut ?' :
        'Ta moyenne sur ' + exams.length + ' examen' + (exams.length > 1 ? 's' : '') + ' : il te manque ' + fmt(goal - mean) + ' point' + (goal - mean > 1 ? 's' : '') + '.') + '</p>' +
      '<a class="small pf-link" href="#/examen">' + (exams.length ? 'Passer un autre examen' : 'Passer mon premier examen') + ' ›</a></div></div>';

  const statsGrid = '<div class="pf-stats">' +
    statTile('book-open', read + '<small>/' + total + '</small>', 'chapitres lus') +
    statTile('star', quizzes, 'quiz réussis') +
    statTile('cap', lessons + '<small>/' + LESSONS.length + '</small>', 'leçons') +
    statTile('exam', exams.length, 'examens terminés') +
    statTile('trophy', exams.length ? fmt(top) + '<small>/20</small>' : '–', 'meilleure note') +
    statTile('pen', w.best === null ? '–' : fmt(w.best) + '<small>/10</small>', 'meilleur écrit') +
    statTile('layers', words.done, 'mots acquis') +
    statTile('flame', store.streak(), 'jours de suite', store.streak() ? 'hot' : '') +
    statTile('sparkles', store.xp(), 'points XP') +
  '</div>';

  const examList = exams.length ? '<div class="card pf-list">' + exams.slice(0, 5).map(function (x) {
    const e = x.e;
    return '<a class="pf-row" href="#/examen/' + e.id + '"><span class="pf-rthumb">' + vignette(e.extrait.chapter, '', e.book) + '</span>' +
      '<span class="pf-rtxt"><b>' + esc(e.title) + '</b><small>' + (e.type === 'reel' ? esc(e.region) + ' ' + e.year : examLabel(e)) + (x.date ? ' · ' + x.date.split('-').reverse().join('/') : '') + (x.live ? ' · conditions réelles' : '') + '</small></span>' +
      '<span class="pf-score' + (x.best >= 10 ? ' ok' : '') + '">' + fmt(x.best) + '<small>/20</small></span></a>';
  }).join('') + (exams.length > 5 ? '<a class="pf-more small" href="#/examen">Voir tous mes examens ›</a>' : '') + '</div>'
    : '<div class="card pf-none small muted">Aucun examen terminé pour l’instant. <a href="#/examen">Choisir un examen ›</a></div>';

  const mine = reg ? REELS.filter(function (e) { return reg.match.test(e.region || ''); }) : [];
  const regionCard = !reg ? '<div class="card pf-none small">' + icon('pin') + ' <span>Choisis ta région pour voir les examens réels de chez toi. <a href="#/profil/modifier">Ajouter ma région ›</a></span></div>' :
    !mine.length ? '<div class="card pf-none small muted">Pas encore d’examen réel de ' + esc(reg.fr) + ' sur Miftah. Entraîne-toi avec ceux des autres régions : le format est le même. <a href="#/examen">Voir les examens ›</a></div>' :
    '<div class="card pf-list">' + mine.slice(0, 4).map(function (e) {
      const st = store.examStatus(e.id);
      return '<a class="pf-row" href="#/examen/' + e.id + '"><span class="pf-rthumb">' + vignette(e.extrait.chapter, '', e.book) + '</span>' +
        '<span class="pf-rtxt"><b>' + esc(e.title) + '</b><small>' + esc(e.city || e.region) + ' · ' + e.year + ' · ' + (/rattrapage/i.test(e.session) ? 'Rattrapage' : 'Normale') + '</small></span>' +
        '<span class="pf-st ' + st + '">' + (st === 'done' ? icon('check') + 'Fait' : st === 'started' ? 'En cours' : 'À faire') + '</span></a>';
    }).join('') + '</div>';

  const badgeCard = '<a class="card pf-badges" href="#/progres"><div class="pf-bicons">' +
    (earned.length ? earned.slice(-6).map(function (b) { return '<span class="pf-b" title="' + esc(b.title) + '">' + icon(b.ico) + '</span>'; }).join('') :
      '<span class="pf-b off">' + icon('medal') + '</span>') +
    '</div><span class="pf-btxt"><b>' + earned.length + ' / ' + bd.length + ' badges</b><small>' + (earned.length ? 'Dernier : ' + esc(earned[earned.length - 1].title) : 'Lis un chapitre pour gagner le premier') + '</small></span>' + icon('chevron', 'pf-chev') + '</a>';

  const acc = store.account();
  const accountCard = '<div class="card pf-account"><div class="pf-acc-head"><span class="pf-acc-ico">' + icon('shield') + '</span>' +
      '<span><b>Mon compte</b><small>' + (acc ? 'Connecté : ' + esc(acc.email || '') : 'Sur ce téléphone seulement') + '</small></span></div>' +
    '<p class="small">' + (acc ? 'Ta progression est copiée dans ton compte : tu la retrouves sur un autre téléphone ou un ordinateur.' :
      'Crée ton compte (Google ou e-mail) pour ne jamais perdre ta progression et la retrouver sur un autre téléphone.') + '</p>' +
    '<div class="pf-acc-btns"><a class="btn btn-accent" href="#/compte">' + icon('user') + (acc ? 'Mon compte' : 'Créer mon compte') + '</a>' +
      '<button type="button" class="btn" data-action="pf-export">' + icon('download') + 'Télécharger ma sauvegarde</button>' +
      '<button type="button" class="btn btn-ghost" data-action="pf-import">' + icon('refresh') + 'Restaurer une sauvegarde</button></div>' +
    '<p class="small muted pf-privacy">' + icon('lock') + ' ' + (acc ? 'Ton compte garde ta progression. ' : 'Tes données restent sur ce téléphone. ') + 'Ta photo est facultative : elle reste sur ce téléphone et dans ta sauvegarde, jamais sur internet. Miftah ne demande ni date de naissance, ni numéro de téléphone.</p></div>';

  return {
    title: 'Mon profil',
    html: view([
      hero,
      filled < 5 ? '<a class="card pf-complete" href="#/profil/modifier"><span>' + icon('id') + '</span><span class="pf-ctxt"><b>Profil complété à ' + Math.round((filled + 1) / 6 * 100) + ' %</b>' +
        progressBar(filled + 1, 6, '#e9a23b') + '<small>Ajoute ' + ['ton nom', 'ta région', 'ta ville', 'ton lycée', 'ta filière'].filter(function (x, i) { return !p[['nom', 'region', 'ville', 'lycee', 'filiere'][i]]; }).slice(0, 2).join(' et ') + '</small></span>' + icon('chevron', 'pf-chev') + '</a>' : '',
      goalCard,
      section('pf-stats-t', 'chart', 'Ma progression', 'Tout ce que tu as fait sur Miftah.'),
      statsGrid,
      badgeCard,
      section('pf-exams-t', 'trophy', 'Mes derniers examens', ''),
      examList,
      section('pf-region-t', 'pin', reg ? 'Examens réels de ma région' : 'Ma région', reg ? esc(reg.fr) + (showAr() ? ' · ' + reg.ar : '') : ''),
      regionCard,
      accountCard
    ])
  };
}

// ---------------------------------------------------------------- edit form
let edit = null;
export function profileEditView() {
  const p = store.profile();
  if (!p) { startWiz(); return signupView(); }
  if (!edit) { edit = Object.assign(blank(), p); edit.avatar = normAvatar(p.avatar); }
  const d = edit;
  return {
    title: 'Modifier mon profil',
    html: view([
      (profileComplete(p) ? '' : '<p class="au-notice" role="status">' + icon('user') + '<span><b>Complète ton profil pour continuer :</b> ton nom, ta région, ta ville, ton lycée et ta filière. Ils permettent à ton professeur de te reconnaître et à Miftah de te proposer les examens de ta région.</span></p>') +
      '<div class="card pf-form"><h1>Modifier mon profil</h1>' + makerHtml(d) + '</div>',
      '<div class="card pf-form"><h2>' + icon('user') + ' Moi</h2>' + nameFields(d) + '</div>',
      '<div class="card pf-form"><h2>' + icon('cap') + ' Mon lycée</h2>' + schoolFields(d) + '</div>',
      '<div class="card pf-form"><h2>' + icon('target') + ' Mon objectif</h2><p class="small muted">La note que tu veux à l’examen régional.</p>' + goalField(d) + '</div>',
      '<div class="card pf-form pf-savebar">' + errBox() + '<div class="pf-actions"><button type="button" class="btn btn-ghost" data-action="pf-cancel">Annuler</button>' +
        '<button type="button" class="btn btn-gold btn-lg" data-action="pf-save">' + icon('check') + 'Enregistrer</button></div></div>'
    ])
  };
}

// ---------------------------------------------------------------- backup file (until the online account exists)
function exportFile() {
  store.setSetting('backupAt', store.today());
  const data = JSON.stringify(store.exportData(), null, 1);
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'miftah-sauvegarde-' + store.today() + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  toast('Sauvegarde téléchargée. Garde ce fichier précieusement.');
}
function importFile(rerender) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'application/json,.json';
  inp.addEventListener('change', function () {
    const f = inp.files && inp.files[0];
    if (!f) return;
    if (f.size > 3 * 1024 * 1024) { toast('Ce fichier est trop gros pour être une sauvegarde Miftah.'); return; }
    const r = new FileReader();
    r.onload = function () {
      let data = null;
      try { data = JSON.parse(String(r.result)); } catch (e) { data = null; }
      if (!data || data.app !== 'miftah' || typeof data !== 'object') { toast('Ce fichier n’est pas une sauvegarde Miftah.'); return; }
      data.profile = cleanProfile(data.profile);
      const who = data.profile ? ' de ' + data.profile.prenom : '';
      if (!window.confirm('Remplacer la progression de ce téléphone par la sauvegarde' + who + ' du ' + String(data.exported || '').slice(0, 10).split('-').reverse().join('/') + ' ?')) return;
      if (store.importData(data)) {
        wiz = null; edit = null;
        toast('Sauvegarde restaurée' + who + '.');
        if (location.hash !== '#/profil') location.hash = '#/profil'; else rerender();
      }
      else toast('Cette sauvegarde vient d’une version plus récente de Miftah : mets l’application à jour.');
    };
    r.readAsText(f);
  });
  inp.click();
}

// everything the sign-up asks is filled in (a student must finish it before using the site)
export function profileComplete(p) {
  return !!(p && p.prenom && p.nom && p.region && p.ville && p.lycee && p.filiere);
}
// the school details go to the account too: the admin and the student's teachers see them (never the photo)
export function sendInfo(p) {
  if (!p || !store.account()) return;
  api('POST', '/api/me/info', { firstName: p.prenom, lastName: p.nom, region: p.region, city: p.ville, school: p.lycee, filiere: p.filiere }).then(null, function () {});
}

// ---------------------------------------------------------------- clicks (called first by app.js)
function current() { return edit || (wiz && wiz.d); }
export function handleProfileAction(action, el, rerender) {
  if (handleMakerAction(action, el, current())) return true;
  if (action === 'pf-goal') {
    const d2 = current(); if (!d2) return true;
    d2.objectif = parseInt(el.getAttribute('data-v'), 10) || 14;
    const g = document.querySelectorAll('[data-action="pf-goal"]');
    for (let i = 0; i < g.length; i++) { const on = g[i] === el; g[i].classList.toggle('on', on); g[i].setAttribute('aria-pressed', on); }
    return true;
  }
  if (action === 'wiz-lang') {
    store.setSetting('translation', el.getAttribute('data-tr') === '1');
    if (!wiz) startWiz();
    wiz.step = 1; rerender(); return true;
  }
  if (action === 'wiz-next' || action === 'wiz-skip') {
    if (!wiz) return true;
    const err = wiz.step === 1 ? readStudy() : wiz.step === 2 ? readName(wiz.d) : wiz.step === 4 ? readSchool(wiz.d) : '';
    if (err) { showErr(err); return true; }
    wiz.step = Math.min(STEPS, wiz.step + 1); rerender(); return true;
  }
  if (action === 'wiz-back') {
    if (!wiz) return true;
    if (wiz.step === 4) readSchool(wiz.d);
    wiz.step = Math.max(1, wiz.step - 1); rerender(); return true;
  }
  if (action === 'wiz-finish') {
    if (!wiz) return true;
    const d3 = wiz.d;
    // the steps already checked each field; this only catches a draft that skipped one
    if (!profileComplete(d3)) { wiz.step = d3.prenom && d3.nom ? 4 : 2; rerender(); return true; }
    store.setProfile(toSave(d3));
    store.setSetting('onboarded', true);
    sendInfo(store.profile());
    wiz.step = 6;
    if (location.hash !== '#/inscription') location.hash = '#/inscription'; else rerender();
    return true;
  }
  if (action === 'pf-save') {
    if (!edit) return true;
    const err2 = readName(edit) || readSchool(edit);
    if (err2) { showErr(err2); return true; }
    store.setProfile(toSave(edit));
    sendInfo(store.profile());
    edit = null;
    toast('Profil enregistré.');
    location.hash = '#/profil';
    return true;
  }
  if (action === 'pf-cancel') { edit = null; location.hash = '#/profil'; return true; }
  if (action === 'pf-export') { exportFile(); return true; }
  if (action === 'pf-import') { importFile(rerender); return true; }
  return false;
}
// leaving the edit form or the sign-up without saving forgets the draft
export function leaveProfilePages(path) {
  if (edit && path !== '/profil/modifier') edit = null;
  if (wiz && path !== '/inscription') wiz = null;
}

// ---------------------------------------------------------------- small pieces for other pages
export function profilePrompt() {
  if (store.profile()) return '';
  return '<a class="card pf-prompt" href="#/inscription">' + studentAvatar({ s: 'f3', k: 1, c: 1 }, 'pf-pa1') + studentAvatar({ s: 'g3', k: 0, c: 0 }, 'pf-pa2') +
    '<span class="pf-ptxt"><b>Crée ton profil en 1 minute</b><small>Ton prénom, ton avatar, ta région et ton objectif de note.</small></span>' +
    '<span class="btn btn-gold">Créer</span></a>';
}
