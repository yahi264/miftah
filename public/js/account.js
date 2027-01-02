// Online account (#/compte): sign in with Google or an e-mail and a password, the student's classes, homework and
// questions to the teacher, and the security settings. The progress itself is synced by sync.js.
// Home extras: announcements, homework to do and the "protect your progress" card.

import * as store from './store.js';
import { api, serverConfig, errorText, netError } from './api.js';
import { signedIn, syncNow, refreshUser } from './sync.js';
import { esc, view, section, toast } from './ui.js';
import { icon } from './icons.js';
import { myAvatar } from './profile.js';
import { myFeedbackHtml } from './report.js';

const ROLE_FR = { eleve: 'Élève', prof: 'Professeur', admin: 'Administrateur' };
export function roleName(r) { return ROLE_FR[r] || 'Élève'; }
export function role() { const a = store.account(); return a ? a.role : null; }

// ---------------------------------------------------------------- small shared pieces
export function when(ms) {
  if (!ms) return 'jamais';
  const d = new Date(ms), now = new Date();
  const min = Math.round((now - d) / 60000);
  if (min < 1) return 'à l’instant';
  if (min < 60) return 'il y a ' + min + ' min';
  if (min < 24 * 60 && d.getDate() === now.getDate()) return 'aujourd’hui à ' + pad(d.getHours()) + 'h' + pad(d.getMinutes());
  return 'le ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
}
function pad(n) { return (n < 10 ? '0' : '') + n; }
export function dayFr(s) { return s ? String(s).split('-').reverse().join('/') : ''; }
export function busyBtn(btn, on) {
  if (!btn) return;
  btn.disabled = on;
  btn.classList.toggle('is-busy', on);
}
export function formVal(root, name) { const el = root.querySelector('[name="' + name + '"]'); return el ? el.value : ''; }
export function showMsg(root, sel, text, ok) {
  const el = root.querySelector(sel);
  if (!el) return;
  el.textContent = text || '';
  el.hidden = !text;
  el.classList.toggle('ok', !!ok);
}
// where a homework leads in the site
export function workLink(a) {
  const ref = String(a.ref || '');
  if (!/^[\w:-]+$/.test(ref)) return '';
  if (a.kind === 'chapitre') { const p = ref.split(':'); return /^\d+$/.test(p[1] || '') ? '#/livre/' + p[0] + '/chapitre/' + p[1] : ''; }
  if (a.kind === 'lecon') return '#/cours/' + ref;
  if (a.kind === 'examen') return '#/examen/' + ref;
  if (a.kind === 'ecrit') return '#/ecrit/' + ref;
  return '';
}
export const KIND_FR = { chapitre: 'Chapitre', lecon: 'Leçon', examen: 'Examen', ecrit: 'Production écrite', autre: 'Travail' };
const KIND_ICO = { chapitre: 'book-open', lecon: 'cap', examen: 'exam', ecrit: 'pen', autre: 'list' };
export function kindIco(k) { return KIND_ICO[k] || 'list'; }

function pwField(name, label, auto) {
  return '<label class="ac-field"><span>' + label + '</span><span class="ac-pw"><input class="input" type="password" name="' + name + '" autocomplete="' + auto + '" maxlength="200" required>' +
    '<button type="button" class="ac-eye" data-ac="eye" aria-label="Afficher le mot de passe">' + icon('eye') + '</button></span></label>';
}
function textField(name, label, type, auto, ph, max) {
  return '<label class="ac-field"><span>' + label + '</span><input class="input" type="' + type + '" name="' + name + '" autocomplete="' + auto + '" maxlength="' + max + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + ' required></label>';
}

// ---------------------------------------------------------------- #/compte
let space = null, logoutAsk = false;

export function accountView() {
  return {
    title: store.account() ? 'Mon compte' : 'Créer mon compte',
    html: view(['<div id="ac-root" class="ac"><div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Un instant…</p></div></div>']),
    after: function () {
      const root = document.getElementById('ac-root');
      if (!root) return;
      bind(root);
      serverConfig(true).then(function (cfg) {
        if (!root.isConnected) return;
        const acc = store.account();
        if (cfg.accounts && cfg.user && (!acc || acc.id !== cfg.user.id)) { signedIn(cfg.user); }
        else if (cfg.accounts && !cfg.user && acc) store.setAccount(null);
        else if (cfg.user) refreshUser(cfg.user);
        draw(root, cfg);
      });
    }
  };
}

function draw(root, cfg) {
  root._cfg = cfg;
  if (!cfg.accounts) { root.innerHTML = offlineHtml(cfg); return; }
  if (!store.account()) { location.replace('#/connexion'); return; }
  document.title = 'Mon compte · Miftah — Français 1BAC';
  root.innerHTML = mineHtml(cfg);
  loadSpace(root);
}

function offlineHtml(cfg) {
  return '<section class="ac-hero">' + icon('cloud', 'ac-hero-ico') + '<h1>Ton compte Miftah</h1>' +
    '<p>' + (cfg.offline ? 'Pas de connexion internet : reviens quand tu es connecté pour te connecter à ton compte.' :
      'Les comptes en ligne ouvrent bientôt sur cette adresse du site. En attendant, ta progression est enregistrée sur ce téléphone.') + '</p></section>' +
    '<div class="card"><h3>' + icon('shield') + ' Protège ta progression dès maintenant</h3>' +
    '<p class="small">Télécharge une sauvegarde de temps en temps : tu pourras la remettre sur un nouveau téléphone.</p>' +
    '<div class="row"><button type="button" class="btn" data-action="pf-export">' + icon('download') + ' Télécharger ma sauvegarde</button>' +
    '<button type="button" class="btn btn-ghost" data-action="pf-import">' + icon('refresh') + ' Restaurer une sauvegarde</button></div></div>';
}

function mineHtml(cfg) {
  const acc = store.account(), u = cfg.user || acc;
  const isProf = acc.role === 'prof' || acc.role === 'admin';
  return '<section class="ac-me card"><span class="ac-me-av">' + myAvatar() + '</span><span class="ac-me-txt"><b>' + esc(u.name || '') + '</b><small>' + esc(u.email || '') + '</small>' +
      '<span class="ac-role r-' + esc(acc.role) + '">' + roleName(acc.role) + '</span></span></section>' +
    (cfg.mail && cfg.user && !cfg.user.verified ? '<a class="card ac-verify" href="#/verifier">' + icon('mail') + '<span><b>Confirme ton adresse e-mail</b><small>Un code de 6 chiffres, pour pouvoir retrouver ton compte si tu oublies ton mot de passe.</small></span>' + icon('arrow') + '</a>' : '') +
    '<div class="card ac-sync"><span class="ac-sync-ico">' + icon('cloud') + '</span><span class="ac-sync-txt"><b>Progression enregistrée dans ton compte</b>' +
      '<small id="ac-synced">Dernier envoi : ' + when(acc.synced) + '</small></span>' +
      '<button type="button" class="btn btn-soft btn-sm" data-ac="sync">' + icon('refresh') + ' Synchroniser</button></div>' +
    (isProf || acc.role === 'admin' ? '<div class="ac-links">' + (isProf ? '<a class="card ac-link" href="#/prof">' + icon('board') + '<b>Espace professeur</b><small>Classes, devoirs, direct</small></a>' : '') +
      (acc.role === 'admin' ? '<a class="card ac-link" href="#/admin">' + icon('shield') + '<b>Administration</b><small>Utilisateurs, rôles, annonces</small></a>' : '') + '</div>' : '') +
    section('ac-classes', 'users', 'Mes classes', 'Ton professeur te donne un code de 6 lettres.') +
    '<div class="card"><div id="ac-classlist" class="ac-list"><p class="small muted">Chargement…</p></div>' +
      '<form class="ac-inline" data-form="join" novalidate><input class="input ac-code" name="code" maxlength="8" autocomplete="off" placeholder="Code de la classe" aria-label="Code de la classe">' +
      '<button type="submit" class="btn">' + icon('plus') + ' Rejoindre</button></form><p class="ac-msg" data-msg="join" role="alert" hidden></p></div>' +
    section('ac-work', 'list', 'Mes devoirs', 'Le travail demandé par ton professeur. Il se coche tout seul quand tu le fais.') +
    '<div class="card"><div id="ac-worklist" class="ac-list"><p class="small muted">Chargement…</p></div></div>' +
    section('ac-ask', 'message', 'Poser une question au professeur', 'Une question sur une œuvre, un cours ou un examen.') +
    '<div class="card"><form class="ac-form" data-form="ask" novalidate><textarea class="input" name="text" rows="3" maxlength="1000" placeholder="Écris ta question…" aria-label="Ta question"></textarea>' +
      '<div class="ac-row"><select class="input" name="classId" id="ac-askclass" aria-label="À quelle classe"><option value="">Tous les professeurs</option></select>' +
      '<button type="submit" class="btn btn-accent">' + icon('send') + ' Envoyer</button></div><p class="ac-msg" role="alert" hidden></p></form>' +
      '<div id="ac-qlist" class="ac-qlist"></div></div>' +
    section('ac-fb', 'megaphone', 'Mes messages à l’équipe', 'Les problèmes et les idées que tu as envoyés, et les réponses de l’équipe de Miftah.') +
    '<div class="card"><div id="ac-fblist"><p class="small muted">Chargement…</p></div><button type="button" class="btn btn-ghost btn-sm ac-fbnew" data-fb>' + icon('megaphone') + ' Signaler un problème · Proposer une idée</button></div>' +
    (acc.role === 'eleve' ? '<div class="card ac-profreq"><h3>' + icon('board') + ' Vous êtes professeur ?</h3><p class="small">Tapez le code professeur donné par l’administrateur : votre espace s’ouvre tout de suite (classes, devoirs, contenu à projeter).</p>' +
      '<form class="ac-inline" data-form="profcode" novalidate><input class="input" name="code" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Code professeur" aria-label="Code professeur">' +
        '<button type="submit" class="btn">' + icon('check') + ' Valider</button></form><p class="ac-msg" role="alert" hidden></p>' +
      (u.profRequest ? '<p class="small ok-txt">' + icon('clock') + ' Demande envoyée. L’administrateur va la regarder.</p><button type="button" class="link-btn" data-ac="profreq" data-v="0">Annuler la demande</button>' :
        '<p class="small muted">Pas de code ? <button type="button" class="link-btn" data-ac="profreq" data-v="1">Demander l’accès professeur</button></p>') + '</div>' : '') +
    section('ac-sec', 'lock', 'Sécurité') +
    '<div class="card"><details class="ac-det"><summary>' + icon('key') + (u.password === false ? ' Choisir un mot de passe' : ' Changer mon mot de passe') + '</summary>' +
      '<form class="ac-form" data-form="password" novalidate>' + (u.password === false ? '<p class="small muted">Ton compte utilise Google. Un mot de passe te permet aussi de te connecter avec ton e-mail.</p>' : pwField('old', 'Mot de passe actuel', 'current-password')) +
      pwField('password', 'Nouveau mot de passe', 'new-password') + '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn">' + icon('check') + ' Enregistrer</button></form></details>' +
      (logoutAsk ? '<div class="ac-logout"><p><b>Te déconnecter de ce téléphone ?</b></p><p class="small">Ta progression reste dans ton compte. Sur un téléphone partagé, efface-la aussi de ce téléphone.</p>' +
          '<div class="row"><button type="button" class="btn" data-ac="logout" data-v="keep">Garder ma progression ici</button><button type="button" class="btn btn-ghost" data-ac="logout" data-v="wipe">Effacer de ce téléphone</button>' +
          '<button type="button" class="link-btn" data-ac="logout-ask" data-v="0">Annuler</button></div></div>' :
        '<button type="button" class="btn btn-ghost ac-out" data-ac="logout-ask" data-v="1">' + icon('logout') + ' Se déconnecter</button>') +
      '<details class="ac-det ac-danger"><summary>' + icon('trash') + ' Supprimer mon compte</summary><form class="ac-form" data-form="delete" novalidate>' +
        '<p class="small">Ton compte et toute ta progression en ligne seront supprimés. Ce qui est sur ce téléphone reste. On ne peut pas revenir en arrière.</p>' +
        (u.password === false ? textField('confirm', 'Écris SUPPRIMER pour confirmer', 'text', 'off', 'SUPPRIMER', 20) : pwField('password', 'Ton mot de passe pour confirmer', 'current-password')) +
        '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn btn-danger">' + icon('trash') + ' Supprimer définitivement</button></form></details></div>';
}

function loadFeedback(root) {
  api('GET', '/api/my/feedback').then(function (r) {
    const box = root.querySelector('#ac-fblist');
    if (box) box.innerHTML = r.ok ? myFeedbackHtml(r.list) : '<p class="small muted">' + esc(errorText(r)) + '</p>';
  }, function () {});
}
function loadSpace(root) {
  loadFeedback(root);
  api('GET', '/api/my/space').then(function (r) {
    if (!root.isConnected) return;
    if (!r.ok) { if (r.status === 401) { store.setAccount(null); draw(root, Object.assign({}, root._cfg, { user: null })); } return; }
    space = r;
    const cl = root.querySelector('#ac-classlist');
    cl.innerHTML = r.classes.length ? r.classes.map(function (c) {
      return '<div class="ac-item"><span class="ac-ico">' + icon('users') + '</span><span class="ac-itxt"><b>' + esc(c.name) + '</b><small>Prof : ' + esc(c.teacher) + ' · code ' + esc(c.code) + '</small></span>' +
        '<button type="button" class="link-btn" data-ac="leave" data-id="' + c.id + '">Quitter</button></div>';
    }).join('') : '<p class="small muted">Tu n’es dans aucune classe. Entre le code donné par ton professeur.</p>';
    const sel = root.querySelector('#ac-askclass');
    if (sel) sel.innerHTML = '<option value="">Tous les professeurs</option>' + r.classes.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('');
    root.querySelector('#ac-worklist').innerHTML = workList(r.assignments, true);
    root.querySelector('#ac-qlist').innerHTML = r.questions.length ? '<h4>Mes questions</h4>' + r.questions.map(function (q) {
      return '<div class="ac-q"><p class="ac-q-t">' + esc(q.text) + '</p>' + (q.answer ? '<p class="ac-q-a">' + icon('cap') + ' ' + esc(q.answer) + '</p>' : '<p class="small muted">' + icon('clock') + ' En attente de réponse · ' + when(q.created) + '</p>') + '</div>';
    }).join('') : '';
  }, function () {});
}

export function workList(list, mine) {
  if (!list || !list.length) return '<p class="small muted">' + (mine ? 'Aucun devoir pour l’instant.' : 'Aucun devoir donné.') + '</p>';
  const today = store.today();
  return list.map(function (a) {
    const link = workLink(a), late = a.due && a.due < today && a.done === false;
    return '<' + (link ? 'a href="' + link + '"' : 'div') + ' class="ac-item ac-work' + (a.done ? ' done' : '') + '"><span class="ac-ico">' + icon(a.done ? 'check' : kindIco(a.kind)) + '</span>' +
      '<span class="ac-itxt"><b>' + esc(a.title) + '</b><small>' + KIND_FR[a.kind] + (a.due ? ' · pour le ' + dayFr(a.due) : '') + (a.note ? ' · ' + esc(a.note) : '') + '</small></span>' +
      (a.done === true ? '<span class="ac-tag ok">Fait</span>' : a.done === false ? '<span class="ac-tag' + (late ? ' late' : '') + '">' + (late ? 'En retard' : 'À faire') + '</span>' : '') +
      '</' + (link ? 'a' : 'div') + '>';
  }).join('');
}

function bind(root) {
  root.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-ac]');
    if (!el) return;
    const a = el.getAttribute('data-ac');
    if (a === 'eye') {
      const inp = el.parentNode.querySelector('input');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      el.setAttribute('aria-label', show ? 'Cacher le mot de passe' : 'Afficher le mot de passe');
      el.classList.toggle('on', show);
    } else if (a === 'sync') {
      busyBtn(el, true);
      syncNow().then(function () {
        busyBtn(el, false);
        const s = root.querySelector('#ac-synced');
        if (s) s.textContent = 'Dernier envoi : ' + when((store.account() || {}).synced);
        toast('Progression synchronisée.');
      });
    } else if (a === 'leave') {
      if (!window.confirm('Quitter cette classe ?')) return;
      api('DELETE', '/api/classes/' + el.getAttribute('data-id') + '/leave').then(function () { loadSpace(root); });
    } else if (a === 'profreq') {
      api('POST', '/api/me/prof-request', { cancel: el.getAttribute('data-v') === '0' }).then(function (r) {
        if (!r.ok) { toast(errorText(r)); return; }
        serverConfig(true).then(function (cfg) { draw(root, cfg); });
      });
    } else if (a === 'logout-ask') { logoutAsk = el.getAttribute('data-v') === '1'; draw(root, root._cfg); }
    else if (a === 'logout') {
      const wipe = el.getAttribute('data-v') === 'wipe';
      busyBtn(el, true);
      const finish = function () {
        logoutAsk = false;
        store.quiet(function () { store.setAccount(null); if (wipe) store.wipeLocal(); });
        toast(wipe ? 'Déconnecté. Ce téléphone est effacé.' : 'Tu es déconnecté.');
        serverConfig(true);
        location.hash = '#/connexion';
      };
      // send what is waiting before leaving
      syncNow().then(function () { return api('POST', '/api/auth/logout', {}); }).then(finish, finish);
    }
  });

  root.addEventListener('submit', function (ev) {
    const form = ev.target.closest('form[data-form]');
    if (!form) return;
    ev.preventDefault();
    const kind = form.getAttribute('data-form'), btn = form.querySelector('[type="submit"]');
    const msg = function (t, ok) { const m = form.querySelector('.ac-msg') || root.querySelector('[data-msg="' + kind + '"]'); if (m) { m.textContent = t || ''; m.hidden = !t; m.classList.toggle('ok', !!ok); } };
    const go = function (method, path, body, then) {
      msg('');
      busyBtn(btn, true);
      api(method, path, body).then(function (r) {
        busyBtn(btn, false);
        if (!r.ok) { msg(errorText(r)); return; }
        then(r);
      }, function () { busyBtn(btn, false); msg(errorText(netError())); });
    };
    if (kind === 'profcode') {
      go('POST', '/api/me/prof-code', { code: formVal(form, 'code') }, function (r) {
        refreshUser(r.user);
        toast('Votre espace professeur est ouvert.');
        location.hash = '#/prof';
      });
      return;
    }
    if (kind === 'join') {
      const sp = root.querySelector('[data-form="join"]');
      const join = function (t) { const m = root.querySelector('[data-msg="join"]'); m.textContent = t || ''; m.hidden = !t; };
      join('');
      busyBtn(btn, true);
      api('POST', '/api/classes/join', { code: formVal(sp, 'code') }).then(function (r) {
        busyBtn(btn, false);
        if (!r.ok) { join(errorText(r)); return; }
        toast('Tu as rejoint la classe ' + r.class.name + '.');
        sp.reset();
        loadSpace(root);
      }, function () { busyBtn(btn, false); join(errorText(netError())); });
    } else if (kind === 'ask') {
      const text = formVal(form, 'text').trim();
      if (text.length < 5) { msg('Écris ta question (quelques mots au moins).'); return; }
      go('POST', '/api/questions', { text: text, classId: formVal(form, 'classId') || null }, function () {
        form.reset(); toast('Question envoyée. La réponse apparaîtra ici.'); loadSpace(root);
      });
    } else if (kind === 'password') {
      go('POST', '/api/auth/password', { old: formVal(form, 'old'), password: formVal(form, 'password') }, function () {
        form.reset(); msg('Mot de passe enregistré. Tes autres appareils devront se reconnecter.', true);
        serverConfig(true).then(function (cfg) { root._cfg = cfg; });
      });
    } else if (kind === 'delete') {
      if (!window.confirm('Supprimer ton compte et ta progression en ligne ? On ne peut pas revenir en arrière.')) return;
      go('DELETE', '/api/me', { password: formVal(form, 'password'), confirm: formVal(form, 'confirm').trim() }, function () {
        store.quiet(function () { store.setAccount(null); });
        toast('Ton compte est supprimé. Ta progression reste sur ce téléphone.');
        serverConfig(true);
        location.hash = '#/connexion';
      });
    }
  });
}

// ---------------------------------------------------------------- #/reinitialiser/:token (link made by the admin)
export function resetView(token) {
  return {
    title: 'Nouveau mot de passe',
    html: view(['<div id="ac-root" class="ac"><section class="ac-hero">' + icon('key', 'ac-hero-ico') + '<h1>Choisis un nouveau mot de passe</h1><p>Ce lien marche une seule fois. Choisis un mot de passe que tu n’utilises pas ailleurs.</p></section>' +
      '<div class="card ac-box"><form class="ac-form" data-form="reset" novalidate>' + pwField('password', 'Nouveau mot de passe', 'new-password') +
      '<p class="small muted ac-hint">Au moins 8 caractères, avec une lettre et un chiffre.</p><p class="ac-msg" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn-accent btn-lg">' + icon('check') + ' Enregistrer et me connecter</button></form></div></div>']),
    after: function () {
      const root = document.getElementById('ac-root');
      root.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-ac="eye"]');
        if (el) { const i = el.parentNode.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; }
      });
      root.addEventListener('submit', function (ev) {
        ev.preventDefault();
        const form = ev.target, btn = form.querySelector('[type="submit"]');
        busyBtn(btn, true);
        api('POST', '/api/auth/reset', { token: token, password: formVal(form, 'password') }).then(function (r) {
          busyBtn(btn, false);
          if (!r.ok) { showMsg(form, '.ac-msg', errorText(r)); return; }
          signedIn(r.user).then(function () { toast('Mot de passe enregistré. Tu es connecté.'); location.hash = '#/compte'; });
        }, function () { busyBtn(btn, false); showMsg(form, '.ac-msg', errorText(netError())); });
      });
    }
  };
}

// ---------------------------------------------------------------- home page extras
// announcements from the admin, homework to do, and a card that asks to protect the progress
function hasProgress() {
  const d = store.exportData();
  return Object.keys(d.read || {}).length >= 2 || (d.xp || 0) >= 30 || Object.keys(d.exams || {}).length > 0;
}
function protectCard(cfg) {
  if (store.account() || !hasProgress()) return '';
  const s = store.settings();
  if (s.protectHide && s.protectHide > store.today()) return '';
  const standalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  const old = !s.backupAt || (new Date(store.today()) - new Date(s.backupAt)) / 86400000 > 14;
  if (!cfg.accounts && !old && standalone) return '';
  return '<div class="card ac-protect"><span class="ac-protect-ico">' + icon('shield') + '</span><div class="ac-protect-txt"><b>Protège ta progression</b>' +
    '<p class="small">' + (cfg.accounts ? 'Elle est seulement sur ce téléphone : si tu effaces le navigateur ou changes de téléphone, tu la perds. Crée ton compte gratuit pour la garder.' :
      'Elle est enregistrée sur ce téléphone. ' + (!standalone ? 'Installe Miftah sur ton écran d’accueil (menu du navigateur › Ajouter à l’écran d’accueil) et t' : 'T') + 'élécharge une sauvegarde de temps en temps.') + '</p>' +
    '<div class="row">' + (cfg.accounts ? '<a class="btn btn-accent btn-sm" href="#/compte">' + icon('user') + ' Créer mon compte</a>' : '') +
      (old ? '<button type="button" class="btn btn-sm' + (cfg.accounts ? ' btn-ghost' : '') + '" data-action="pf-export">' + icon('download') + ' Ma sauvegarde</button>' : '') +
      '<button type="button" class="link-btn" data-ac-hide="protect">Plus tard</button></div></div></div>';
}

export function homeExtras(el) {
  if (!el) return;
  el.addEventListener('click', function (ev) {
    const h = ev.target.closest('[data-ac-hide]');
    if (!h) return;
    const d = new Date(); d.setDate(d.getDate() + 14);
    store.setSetting('protectHide', d.toISOString().slice(0, 10));
    const card = h.closest('.ac-protect');
    if (card) card.parentNode.removeChild(card);
  });
  serverConfig().then(function (cfg) {
    if (!el.isConnected) return;
    const parts = [protectCard(cfg)];
    if (!cfg.accounts) { el.innerHTML = parts.join(''); return; }
    const jobs = [api('GET', '/api/announcements').catch(function () { return {}; })];
    if (store.account()) jobs.push(api('GET', '/api/my/space').catch(function () { return {}; }));
    Promise.all(jobs).then(function (res) {
      if (!el.isConnected) return;
      const ann = res[0] && res[0].ok ? res[0].list : [];
      const seen = store.settings().annSeen || 0;
      const fresh = ann.filter(function (a) { return a.id > seen; });
      const top = fresh.length ? '<div class="card ac-ann"><span class="ac-ann-ico">' + icon('message') + '</span><div class="ac-ann-txt"><small>Annonce de Miftah</small>' +
        fresh.map(function (a) { return '<p>' + esc(a.text) + '</p>'; }).join('') + '</div><button type="button" class="ac-x" data-ann="' + fresh[0].id + '" aria-label="Fermer l’annonce">' + icon('close') + '</button></div>' : '';
      const sp = res[1] && res[1].ok ? res[1] : null;
      const todo = sp ? sp.assignments.filter(function (a) { return a.done === false; }) : [];
      const work = todo.length ? '<a class="card ac-homework" href="#/compte"><span class="ac-ico">' + icon('list') + '</span><span class="ac-itxt"><b>' + todo.length + ' devoir' + (todo.length > 1 ? 's' : '') + ' à faire</b><small>' +
        esc(todo[0].title) + (todo[0].due ? ' · pour le ' + dayFr(todo[0].due) : '') + '</small></span>' + icon('chevron', 'pf-chev') + '</a>' : '';
      el.innerHTML = top + work + parts.join('');
      const x = el.querySelector('[data-ann]');
      if (x) x.addEventListener('click', function () { store.setSetting('annSeen', parseInt(x.getAttribute('data-ann'), 10)); const c = x.closest('.ac-ann'); c.parentNode.removeChild(c); });
    });
  });
}

// ask the browser to keep Miftah's data (fewer losses, above all on iPhone); once a day at most, only for a real student
export function protectStorage() {
  try {
    if (!navigator.storage || !navigator.storage.persist || !store.profile()) return;
    const s = store.settings();
    if (s.persistAsked === store.today()) return;
    navigator.storage.persisted().then(function (yes) {
      if (yes) return;
      store.quiet(function () { store.setSetting('persistAsked', store.today()); });
      navigator.storage.persist();
    });
  } catch (e) { /* old browser */ }
}
