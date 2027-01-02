// Espace professeur (#/prof, #/prof/classe/:id): classes with a join code, homework that ticks itself when the student
// does it, each student's work, the live lessons (room link) and the students' questions.

import * as store from './store.js';
import { api, serverConfig, errorText, netError } from './api.js';
import { roleName, when, dayFr, busyBtn, formVal, workList, KIND_FR, kindIco } from './account.js';
import { refreshUser } from './sync.js';
import { esc, view, section, toast } from './ui.js';
import { icon } from './icons.js';
import { studentAvatar, normAvatar } from './art.js';
import { BOOKS, getBook } from './data/books.js';
import { LESSONS, MODULES } from './data/lessons.js';
import { EXAMS, examLabel } from './data/exams.js';
import { topics } from './writing.js';
import { moroccoOffset, LIVE } from './data/live.js';

// ---------------------------------------------------------------- Morocco time for the live lessons
export function moroccoParts(ms) {
  const d = new Date(ms + moroccoOffset(new Date(ms)) * 60000);
  const p = function (n) { return (n < 10 ? '0' : '') + n; };
  return { day: d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate()), time: p(d.getUTCHours()) + ':' + p(d.getUTCMinutes()), wd: d.getUTCDay() };
}
const WD = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
export function liveWhen(ms) {
  const m = moroccoParts(ms);
  return WD[m.wd] + ' ' + dayFr(m.day) + ' à ' + m.time.replace(':', 'h');
}
function fromMorocco(day, time) {
  const a = day.split('-'), b = time.split(':');
  const guess = Date.UTC(+a[0], +a[1] - 1, +a[2], +b[0], +b[1]);
  return guess - moroccoOffset(new Date(guess)) * 60000;
}

// pages reserved to teachers: what to show when the visitor is not one
function gate(cfg, need) {
  const acc = store.account();
  if (!cfg.accounts) return '<div class="card center"><h1>' + icon('board') + ' Espace professeur</h1><p class="muted">Les comptes ne sont pas encore ouverts sur cette version du site.</p></div>';
  if (!acc) return '<div class="card center"><h1>' + icon('lock') + ' Connexion nécessaire</h1><p class="muted">Connectez-vous avec votre compte pour ouvrir cet espace.</p><p><a class="btn btn-accent" href="#/compte">Se connecter</a></p></div>';
  const ok = need === 'admin' ? acc.role === 'admin' : acc.role === 'prof' || acc.role === 'admin';
  if (ok) return '';
  return '<div class="card center"><h1>' + icon('shield') + ' Espace réservé</h1><p class="muted">' + (need === 'admin' ? 'Cette page est réservée à l’administrateur.' :
    'Votre compte est un compte ' + roleName(acc.role).toLowerCase() + '. Demandez l’accès professeur depuis votre page compte : l’administrateur l’activera.') + '</p><p><a class="btn" href="#/compte">Mon compte</a></p></div>';
}
export function guarded(root, need, then) {
  const go = function (cfg, fresh) {
    if (!root.isConnected) return;
    if (fresh && cfg.user && store.account() && cfg.user.id === store.account().id) refreshUser(cfg.user);
    const g = gate(cfg, need);
    // the role may have changed since the last visit (the admin just accepted a teacher): ask the server once
    if (g && !fresh) { serverConfig(true).then(function (c) { go(c, true); }); return; }
    if (g) { root.innerHTML = g; return; }
    then(cfg);
  };
  serverConfig().then(function (cfg) { go(cfg, false); });
}
function loading() { return '<div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Chargement…</p></div>'; }
function msgBox(form, text) { const m = form.querySelector('.ac-msg'); if (m) { m.textContent = text || ''; m.hidden = !text; } }
function send(form, method, path, body, then) {
  const btn = form.querySelector('[type="submit"]');
  msgBox(form, '');
  busyBtn(btn, true);
  api(method, path, body).then(function (r) {
    busyBtn(btn, false);
    if (!r.ok) { msgBox(form, errorText(r)); return; }
    then(r);
  }, function () { busyBtn(btn, false); msgBox(form, errorText(netError())); });
}

// ---------------------------------------------------------------- #/prof
export function teachView() {
  return {
    title: 'Espace professeur',
    html: view(['<div id="tc-root" class="ac tc">' + loading() + '</div>']),
    after: function () {
      const root = document.getElementById('tc-root');
      guarded(root, 'prof', function () { drawHub(root); });
      root.addEventListener('submit', function (ev) {
        const form = ev.target.closest('form[data-tc]');
        if (!form) return;
        ev.preventDefault();
        const k = form.getAttribute('data-tc');
        if (k === 'class') send(form, 'POST', '/api/prof/classes', { name: formVal(form, 'name') }, function (r) { toast('Classe créée. Code : ' + r.code); location.hash = '#/prof/classe/' + r.id; });
        else if (k === 'live') {
          const day = formVal(form, 'day'), time = formVal(form, 'time');
          if (!day || !time) { msgBox(form, 'Choisissez le jour et l’heure.'); return; }
          send(form, 'POST', '/api/prof/lives', { title: formVal(form, 'title'), link: formVal(form, 'link'), starts: fromMorocco(day, time),
            minutes: parseInt(formVal(form, 'minutes'), 10) || 90, classId: formVal(form, 'classId') || null }, function () { toast('Séance programmée.'); drawHub(root); });
        } else if (k === 'answer') {
          send(form, 'POST', '/api/prof/questions/' + form.getAttribute('data-id') + '/answer', { answer: formVal(form, 'answer') }, function () { toast('Réponse envoyée.'); drawHub(root); });
        }
      });
      root.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-tcx]');
        if (!el) return;
        const k = el.getAttribute('data-tcx');
        if (k === 'del-live') {
          if (!window.confirm('Supprimer cette séance ?')) return;
          api('DELETE', '/api/prof/lives/' + el.getAttribute('data-id')).then(function () { drawHub(root); });
        } else if (k === 'answered') { hubState.answered = !hubState.answered; drawHub(root); }
        else if (k === 'copy') copyText(el.getAttribute('data-v'));
      });
    }
  };
}
const hubState = { answered: false };

function drawHub(root) {
  Promise.all([api('GET', '/api/prof/classes'), api('GET', '/api/prof/lives'), api('GET', '/api/prof/questions?open=' + (hubState.answered ? '0' : '1'))]).then(function (r) {
    if (!root.isConnected) return;
    const classes = r[0].ok ? r[0].classes : [], lives = r[1].ok ? r[1].lives : [], qs = r[2].ok ? r[2].questions : [];
    const acc = store.account();
    const classOpts = '<option value="">Tous les élèves</option>' + classes.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('');
    const next = moroccoParts(Date.now() + 86400000);
    const works = BOOKS.filter(function (b) { return b.available; }).map(function (b, i) {
      return '<a class="tc-work" href="#/livre/' + b.id + '" style="--bk:' + b.color + ';--i:' + i + '"><span class="tc-w-top"><i></i>' + esc(b.author || '') + '</span><b>' + esc(b.title) + '</b>' +
        '<small>' + b.chapters.length + ' ' + (b.unitLabel === 'Partie' ? 'parties' : 'chapitres') + ' · résumé, explication, mots, quiz, questions d’examen</small><span class="tc-w-go">Expliquer ' + icon('arrow') + '</span></a>';
    }).join('');
    const tools = [
      ['cap', 'Les leçons du programme', 'Énonciation, registres, figures, méthode : avec exercices corrigés.', '#/cours'],
      ['exam', 'Examens et corrigés', 'Les vrais sujets des régions et leurs éléments de correction.', '#/examen'],
      ['pen', 'Production écrite', 'Un tutoriel pour chaque type de texte, à montrer avant la rédaction.', '#/ecrit/apprendre'],
      ['map', 'Carte du programme', 'Tous les chapitres des trois œuvres sur une seule page.', '#/carte']
    ].map(function (t, i) { return '<a class="tc-tool" href="' + t[3] + '" style="--i:' + i + '"><span class="tc-t-ico">' + icon(t[0]) + '</span><span><b>' + t[1] + '</b><small>' + t[2] + '</small></span>' + icon('chevron', 'pf-chev') + '</a>'; }).join('');
    root.innerHTML =
      '<section class="pf-hero tc-hero"><span class="kicker">' + icon('board') + ' ' + roleName(acc.role) + '</span><h1>Bonjour ' + esc(acc.name || '') + '</h1>' +
        '<p>Votre espace est simple : choisissez ce que vous expliquez aujourd’hui, ouvrez la page et projetez-la au tableau. Tout le contenu de Miftah est à vous.</p></section>' +
      section('tc-explain', 'book-open', 'Expliquer le cours', 'Chaque chapitre se présente en 5 étapes : Lire, Comprendre, Mots, Quiz, Examen.') +
      '<div class="tc-works">' + works + '</div>' +
      '<div class="tc-tools">' + tools + '</div>' +
      '<div class="card tc-tip">' + icon('bulb') + '<span><b>En classe :</b> ouvrez un chapitre, puis l’étape « Comprendre » pour expliquer, « Quiz » pour vérifier ensemble, et « Examen » pour une vraie question du régional. Le bouton « Prof IA » répond aussi à vos questions.</span></div>' +
      section('tc-classes', 'users', 'Mes classes · facultatif', 'Seulement si vous voulez suivre vos élèves : créez une classe et donnez son code. Ils l’entrent dans « Mon compte ».') +
      '<div class="card">' + (classes.length ? '<div class="ac-list">' + classes.map(function (c) {
        return '<a class="ac-item" href="#/prof/classe/' + c.id + '"><span class="ac-ico">' + icon('users') + '</span><span class="ac-itxt"><b>' + esc(c.name) + '</b><small>' + c.students + ' élève' + (c.students > 1 ? 's' : '') + ' · code <b class="tc-code-sm">' + esc(c.code) + '</b></small></span>' + icon('chevron', 'pf-chev') + '</a>';
      }).join('') + '</div>' : '<p class="small muted">Aucune classe pour l’instant.</p>') +
        '<form class="ac-inline" data-tc="class" novalidate><input class="input" name="name" maxlength="60" placeholder="Nom de la classe (ex. : 1BAC SM 2)" aria-label="Nom de la classe">' +
        '<button type="submit" class="btn">' + icon('plus') + ' Créer</button></form><p class="ac-msg" role="alert" hidden></p></div>' +
      (!LIVE.open ? section('tc-live', 'video', 'Cours en direct') + '<div class="card tc-soon">' + icon('clock') + '<span><b>Pas encore disponible.</b> Les séances en direct ne sont pas encore ouvertes sur Miftah : les élèves voient « bientôt » sur cette page.</span></div>' :
      section('tc-live', 'video', 'Cours en direct', 'Programmez une séance et collez le lien de la salle (Google Meet, Zoom, Jitsi, YouTube…). Heure du Maroc.') +
      '<div class="card">' + (lives.length ? '<div class="ac-list">' + lives.map(function (l) {
        return '<div class="ac-item"><span class="ac-ico">' + icon('video') + '</span><span class="ac-itxt"><b>' + esc(l.title) + '</b><small>' + liveWhen(l.starts) + ' · ' + l.minutes + ' min · ' + (l.class ? esc(l.class) : 'tous les élèves') + '</small>' +
          '<a class="small tc-link" href="#/direct/seance/' + l.id + '">' + icon('message') + ' Animer la séance et voir les commentaires</a>' + '</span>' +
          '<button type="button" class="icon-btn" data-tcx="del-live" data-id="' + l.id + '" aria-label="Supprimer la séance">' + icon('trash') + '</button></div>';
      }).join('') + '</div>' : '<p class="small muted">Aucune séance prévue.</p>') +
        '<details class="ac-det"><summary>' + icon('plus') + ' Programmer une séance</summary><form class="ac-form tc-grid" data-tc="live" novalidate>' +
          '<label class="ac-field tc-wide"><span>Thème de la séance</span><input class="input" name="title" maxlength="120" placeholder="Ex. : Les figures de style au chapitre 5"></label>' +
          '<label class="ac-field"><span>Jour</span><input class="input" type="date" name="day" value="' + next.day + '"></label>' +
          '<label class="ac-field"><span>Heure (Maroc)</span><input class="input" type="time" name="time" value="22:00"></label>' +
          '<label class="ac-field"><span>Durée</span><select class="input" name="minutes"><option value="45">45 min</option><option value="60">1 h</option><option value="90" selected>1 h 30</option><option value="120">2 h</option></select></label>' +
          '<label class="ac-field"><span>Pour</span><select class="input" name="classId">' + classOpts + '</select></label>' +
          '<label class="ac-field tc-wide"><span>Lien de la salle (https://…)</span><input class="input" type="url" name="link" maxlength="300" placeholder="https://meet.google.com/…"></label>' +
          '<p class="ac-msg tc-wide" role="alert" hidden></p><button type="submit" class="btn btn-accent tc-wide">' + icon('check') + ' Programmer</button></form></details></div>') +
      section('tc-q', 'message', 'Questions des élèves', 'Les questions de vos classes et celles posées à tous les professeurs.') +
      '<div class="card"><div class="ac-row tc-qbar"><b>' + (hubState.answered ? 'Toutes les questions' : qs.length + ' en attente') + '</b><button type="button" class="link-btn" data-tcx="answered">' + (hubState.answered ? 'Voir celles en attente' : 'Voir aussi celles déjà répondues') + '</button></div>' +
        (qs.length ? qs.map(function (q) {
          return '<div class="ac-q"><p class="small muted">' + esc(q.student) + (q.class ? ' · ' + esc(q.class) : ' · tous les professeurs') + ' · ' + when(q.created) + '</p><p class="ac-q-t">' + esc(q.text) + '</p>' +
            (q.answer ? '<p class="ac-q-a">' + icon('cap') + ' ' + esc(q.answer) + '</p>' :
              '<form class="ac-form" data-tc="answer" data-id="' + q.id + '" novalidate><textarea class="input" name="answer" rows="2" maxlength="2000" placeholder="Votre réponse…" aria-label="Votre réponse"></textarea>' +
              '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn btn-sm">' + icon('send') + ' Répondre</button></form>') + '</div>';
        }).join('') : '<p class="small muted">Aucune question en attente.</p>') + '</div>' +
      '<p class="center"><button type="button" class="btn btn-ghost" data-fb="idee">' + icon('megaphone') + ' Une remarque sur l’espace professeur ?</button></p>';
  });
}

function copyText(t) {
  const done = function () { toast('Copié : ' + t); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { window.prompt('Copiez :', t); });
  else window.prompt('Copiez :', t);
}

// ---------------------------------------------------------------- what a homework can point to
function refOptions(kind) {
  if (kind === 'chapitre') {
    return BOOKS.filter(function (b) { return b.available; }).map(function (b) {
      return '<optgroup label="' + esc(b.title) + '">' + b.chapters.map(function (c) {
        return '<option value="' + b.id + ':' + c.n + '">' + (b.unitLabel || 'Chapitre') + ' ' + c.n + ' · ' + esc(c.title || '') + '</option>';
      }).join('') + '</optgroup>';
    }).join('');
  }
  if (kind === 'lecon') {
    return MODULES.map(function (m) {
      return '<optgroup label="' + esc(m.title) + '">' + LESSONS.filter(function (l) { return l.module === m.id; }).map(function (l) { return '<option value="' + l.id + '">' + esc(l.title) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
  }
  if (kind === 'examen') {
    return BOOKS.filter(function (b) { return b.available; }).map(function (b) {
      return '<optgroup label="' + esc(b.title) + '">' + EXAMS.filter(function (e) { return e.book === b.id; }).map(function (e) { return '<option value="' + e.id + '">' + esc(examLabel(e)) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
  }
  if (kind === 'ecrit') return topics().map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.label) + '</option>'; }).join('');
  return '';
}
function refTitle(kind, sel) {
  const o = sel && sel.options[sel.selectedIndex];
  if (!o) return '';
  if (kind === 'chapitre') { const b = getBook(sel.value.split(':')[0]); return 'Lire le ' + o.textContent.split(' · ')[0].toLowerCase() + (b ? ' de « ' + b.title + ' »' : ''); }
  if (kind === 'lecon') return 'Leçon : ' + o.textContent;
  if (kind === 'examen') return 'Faire l’' + o.textContent.charAt(0).toLowerCase() + o.textContent.slice(1);
  if (kind === 'ecrit') return 'Rédiger : ' + o.textContent;
  return '';
}

// ---------------------------------------------------------------- #/prof/classe/:id
export function classView(id) {
  return {
    title: 'Classe',
    html: view(['<div id="tc-root" class="ac tc">' + loading() + '</div>']),
    after: function () {
      const root = document.getElementById('tc-root');
      guarded(root, 'prof', function () { drawClass(root, id); });
      root.addEventListener('change', function (ev) {
        if (ev.target.name === 'kind') {
          const form = ev.target.form, kind = ev.target.value, sel = form.querySelector('[name="ref"]');
          sel.innerHTML = refOptions(kind);
          sel.parentNode.hidden = kind === 'autre';
          form.querySelector('[name="title"]').value = refTitle(kind, sel);
        } else if (ev.target.name === 'ref') {
          const form = ev.target.form;
          form.querySelector('[name="title"]').value = refTitle(formVal(form, 'kind'), ev.target);
        }
      });
      root.addEventListener('submit', function (ev) {
        const form = ev.target.closest('form[data-tc="work"]');
        if (!form) return;
        ev.preventDefault();
        send(form, 'POST', '/api/prof/classes/' + id + '/assignments', { kind: formVal(form, 'kind'), ref: formVal(form, 'ref'), title: formVal(form, 'title'), note: formVal(form, 'note'), due: formVal(form, 'due') || null },
          function () { toast('Devoir donné à la classe.'); drawClass(root, id); });
      });
      root.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-tcx]');
        if (!el) return;
        const k = el.getAttribute('data-tcx');
        if (k === 'copy') copyText(el.getAttribute('data-v'));
        else if (k === 'del-work') { if (window.confirm('Retirer ce devoir ?')) api('DELETE', '/api/prof/assignments/' + el.getAttribute('data-id')).then(function () { drawClass(root, id); }); }
        else if (k === 'kick') { if (window.confirm('Retirer cet élève de la classe ?')) api('DELETE', '/api/prof/classes/' + id + '/members/' + el.getAttribute('data-id')).then(function () { drawClass(root, id); }); }
        else if (k === 'del-class') {
          if (!window.confirm('Supprimer la classe, ses devoirs et ses séances ? Les comptes des élèves restent.')) return;
          api('DELETE', '/api/prof/classes/' + id).then(function (r) { if (r.ok) { toast('Classe supprimée.'); location.hash = '#/prof'; } });
        }
      });
    }
  };
}

const SHORT = { boite: 'Boîte', 'dernier-jour': 'Dernier Jour', antigone: 'Antigone' };
function fmt(n) { return String(n).replace('.', ','); }

function drawClass(root, id) {
  api('GET', '/api/prof/classes/' + id).then(function (r) {
    if (!root.isConnected) return;
    if (!r.ok) { root.innerHTML = '<div class="card center"><p>' + esc(errorText(r)) + '</p><p><a class="btn" href="#/prof">Retour</a></p></div>'; return; }
    document.title = r.class.name + ' · Miftah';
    const n = r.students.length, works = r.assignments;
    const rate = function (i) { let d = 0, t = 0; r.students.forEach(function (s) { if (s.done[i] !== null) { t++; if (s.done[i]) d++; } }); return t ? d + ' / ' + t : '—'; };
    const students = n ? r.students.map(function (s) {
      const sm = s.summary, p = sm.profile;
      const ch = Object.keys(sm.chapters).filter(function (b) { return sm.chapters[b]; }).map(function (b) { return SHORT[b] + ' ' + sm.chapters[b]; }).join(' · ') || '0';
      const doneN = s.done.filter(function (x) { return x === true; }).length, countN = s.done.filter(function (x) { return x !== null; }).length;
      return '<div class="tc-st"><span class="tc-av">' + (p.avatar ? studentAvatar(normAvatar(p.avatar)) : icon('user')) + '</span>' +
        '<div class="tc-st-main"><b>' + esc(s.name) + '</b><small>' + (p.lycee ? esc(p.lycee) + ' · ' : '') + 'vu ' + when(s.lastSeen) + (s.synced ? '' : ' · pas encore synchronisé') + '</small>' +
        '<div class="tc-stats"><span title="Chapitres lus">' + icon('book-open') + ch + '</span><span title="Examens faits">' + icon('exam') + sm.exams + (sm.examAvg !== null ? ' · ' + fmt(sm.examAvg) + '/20' : '') + '</span>' +
          '<span title="Mots appris">' + icon('layers') + sm.words + '</span><span title="Rédactions">' + icon('pen') + sm.essays + (sm.essayAvg !== null ? ' · ' + fmt(sm.essayAvg) + '/10' : '') + '</span>' +
          (countN ? '<span class="' + (doneN === countN ? 'ok' : '') + '" title="Devoirs faits">' + icon('check') + doneN + '/' + countN + '</span>' : '') + '</div></div>' +
        '<button type="button" class="icon-btn" data-tcx="kick" data-id="' + s.id + '" aria-label="Retirer ' + esc(s.name) + ' de la classe">' + icon('close') + '</button></div>';
    }).join('') : '<p class="small muted">Aucun élève pour l’instant. Donnez-leur le code ci-dessus.</p>';
    const kinds = ['chapitre', 'lecon', 'examen', 'ecrit', 'autre'];
    root.innerHTML =
      '<p><a class="link-btn" href="#/prof">‹ Espace professeur</a></p>' +
      '<section class="pf-hero tc-hero"><span class="kicker">' + icon('users') + ' Classe</span><h1>' + esc(r.class.name) + '</h1>' +
        '<div class="tc-codebox"><small>Code à donner aux élèves</small><b>' + esc(r.class.code) + '</b><button type="button" class="btn btn-glass btn-sm" data-tcx="copy" data-v="' + esc(r.class.code) + '">' + icon('copy') + ' Copier</button></div>' +
        '<div class="tc-kpis"><span><b>' + n + '</b>élève' + (n > 1 ? 's' : '') + '</span><span><b>' + works.length + '</b>devoir' + (works.length > 1 ? 's' : '') + '</span></div></section>' +
      section('tc-work', 'list', 'Devoirs', 'Ils se cochent tout seuls quand l’élève lit le chapitre, finit la leçon, l’examen ou la rédaction.') +
      '<div class="card">' + (works.length ? '<div class="ac-list">' + works.map(function (a, i) {
        return '<div class="ac-item"><span class="ac-ico">' + icon(kindIco(a.kind)) + '</span><span class="ac-itxt"><b>' + esc(a.title) + '</b><small>' + KIND_FR[a.kind] + (a.due ? ' · pour le ' + dayFr(a.due) : '') + ' · faits : ' + rate(i) + '</small>' +
          (a.note ? '<small>' + esc(a.note) + '</small>' : '') + '</span><button type="button" class="icon-btn" data-tcx="del-work" data-id="' + a.id + '" aria-label="Retirer ce devoir">' + icon('trash') + '</button></div>';
      }).join('') + '</div>' : '<p class="small muted">Aucun devoir donné.</p>') +
        '<details class="ac-det"' + (works.length ? '' : ' open') + '><summary>' + icon('plus') + ' Donner un devoir</summary><form class="ac-form tc-grid" data-tc="work" novalidate>' +
          '<label class="ac-field"><span>Type</span><select class="input" name="kind">' + kinds.map(function (k) { return '<option value="' + k + '">' + KIND_FR[k] + '</option>'; }).join('') + '</select></label>' +
          '<label class="ac-field"><span>À faire</span><select class="input" name="ref">' + refOptions('chapitre') + '</select></label>' +
          '<label class="ac-field tc-wide"><span>Titre (vu par les élèves)</span><input class="input" name="title" maxlength="120"></label>' +
          '<label class="ac-field"><span>Pour le</span><input class="input" type="date" name="due"></label>' +
          '<label class="ac-field"><span>Consigne <small class="muted">(facultatif)</small></span><input class="input" name="note" maxlength="600" placeholder="Ex. : relevez deux figures de style"></label>' +
          '<p class="ac-msg tc-wide" role="alert" hidden></p><button type="submit" class="btn btn-accent tc-wide">' + icon('check') + ' Donner le devoir</button></form></details></div>' +
      section('tc-students', 'chart', 'Les élèves', 'Leur travail sur Miftah, mis à jour à chaque synchronisation. Jamais leurs notes personnelles.') +
      '<div class="card tc-students">' + students + '</div>' +
      '<p class="center"><button type="button" class="btn btn-ghost btn-danger-ghost" data-tcx="del-class">' + icon('trash') + ' Supprimer la classe</button></p>';
    const form = root.querySelector('form[data-tc="work"]');
    if (form) form.querySelector('[name="title"]').value = refTitle('chapitre', form.querySelector('[name="ref"]'));
  });
}

// ---------------------------------------------------------------- for the students' "Cours en direct" page
export function liveSessions(el) {
  if (!el) return;
  serverConfig().then(function (cfg) {
    if (!cfg.accounts || !el.isConnected) return;
    api('GET', '/api/lives').then(function (r) {
      if (!r.ok || !el.isConnected) return;
      const signed = !!store.account();
      const now = Date.now();
      el.innerHTML = section('lv-next', 'calendar', 'Séances programmées par les professeurs', 'Heure du Maroc.') +
        '<div class="card">' + (r.lives.length ? '<div class="ac-list">' + r.lives.map(function (l) {
          const on = l.starts <= now && now < l.starts + l.minutes * 60000;
          return '<div class="ac-item' + (on ? ' lv-on' : '') + '"><span class="ac-ico">' + icon('video') + '</span><span class="ac-itxt"><b>' + esc(l.title) + '</b><small>' + (on ? 'En direct maintenant' : liveWhen(l.starts)) + ' · ' + l.minutes + ' min · ' + esc(l.teacher) + (l.forClass ? ' · ta classe' : '') + '</small></span>' +
            (signed ? '<a class="btn btn-sm' + (on ? ' btn-accent' : ' btn-ghost') + '" href="#/direct/seance/' + l.id + '">' + (on ? 'Rejoindre' : 'Ouvrir') + '</a>' : '') + '</div>';
        }).join('') + '</div>' : '<p class="small muted">Aucune séance programmée pour l’instant.</p>') +
        (signed ? '<p class="small"><a href="#/compte">' + icon('message') + ' Poser une question au professeur ›</a></p>' :
          '<p class="small"><a href="#/compte">' + icon('lock') + ' Connecte-toi pour voir le lien des salles et poser tes questions ›</a></p>') + '</div>';
    });
  });
}
