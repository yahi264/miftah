// Administration (#/admin, #/admin/utilisateur/:id): figures, teacher requests, every account (role, suspension,
// password reset link, deletion), announcements on the home page, every class, and the log of admin actions.
// The admin sees the work of each student (numbers), never their private notes, AI chats or photo.

import * as store from './store.js';
import { api, errorText } from './api.js';
import { roleName, when } from './account.js';
import { guarded } from './teach.js';
import { esc, view, section, toast } from './ui.js';
import { icon } from './icons.js';
import { studentAvatar, normAvatar } from './art.js';
import { REGIONS, FILIERES, filiereOf } from './profile.js';
import { liveWhen } from './teach.js';
import { lessonPreview, workName, LESSON_STATUS } from './mylessons.js';
import { rangesText } from './study.js';

const ACTION_FR = { 'role:eleve': 'rôle → élève', 'role:prof': 'rôle → professeur', 'role:admin': 'rôle → administrateur', 'prof-refused': 'demande prof refusée',
  disable: 'compte suspendu', enable: 'compte réactivé', 'reset-link': 'lien de mot de passe', 'logout-all': 'déconnecté partout', delete: 'compte supprimé',
  announce: 'annonce publiée', 'announce-delete': 'annonce supprimée', verified: 'e-mail marqué vérifié', unverified: 'e-mail marqué non vérifié', 'info-edit': 'scolarité corrigée' };
const METHOD_ICO = { google: 'user', 'mot de passe': 'lock', inscription: 'plus', lien: 'key' };
function loginRow(l, withUser) {
  return '<li>' + icon(METHOD_ICO[l.method] || 'lock') + (withUser ? '<a href="#/admin/utilisateur/' + l.id + '"><b>' + esc(l.name) + '</b></a> ' + verifiedTag(l.verified) + ' · ' : '') +
    esc(l.method === 'inscription' ? 'création du compte' : l.method === 'lien' ? 'lien de mot de passe' : l.method) + ' <small>' + when(l.created) + '</small></li>';
}
function verifiedTag(v) { return v ? '<span class="ad-tag ok">' + icon('check') + ' vérifié</span>' : '<span class="ad-tag">non vérifié</span>'; }
const ad = { q: '', role: '', page: 0, filiere: '', region: '', active: '' };
const ACTIVE = [['', 'Toute activité'], ['online', 'En ligne maintenant'], ['day', 'Actifs aujourd’hui'], ['week', 'Actifs cette semaine'], ['month', 'Actifs ce mois'], ['inactive', 'Inactifs depuis 30 j']];
function opts(list, cur, all) { return '<option value="">' + all + '</option>' + list.map(function (x) { return '<option value="' + x.id + '"' + (cur === x.id ? ' selected' : '') + '>' + esc(x.fr) + '</option>'; }).join(''); }

function loading() { return '<div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Chargement…</p></div>'; }
function kpi(n, label, ico, act) {
  const inner = '<span class="ad-kpi-ico">' + icon(ico) + '</span><b data-count="' + n + '">' + n + '</b><small>' + label + '</small>';
  // an activity number opens the list of those accounts
  return act != null ? '<button type="button" class="ad-kpi ad-kpi-go" data-adx="act" data-v="' + act + '" aria-label="Voir : ' + label + '">' + inner + '</button>' : '<div class="ad-kpi">' + inner + '</div>';
}

export function adminView() {
  return {
    title: 'Administration',
    html: view(['<div id="ad-root" class="ac ad">' + loading() + '</div>']),
    after: function () {
      const root = document.getElementById('ad-root');
      guarded(root, 'admin', function () { drawAdmin(root); });
      root.addEventListener('submit', function (ev) {
        const form = ev.target.closest('form[data-ad]');
        if (!form) return;
        ev.preventDefault();
        const k = form.getAttribute('data-ad');
        if (k === 'search') {
          ad.q = form.querySelector('[name="q"]').value; ad.role = form.querySelector('[name="role"]').value;
          ad.filiere = form.querySelector('[name="filiere"]').value; ad.region = form.querySelector('[name="region"]').value;
          ad.active = form.querySelector('[name="active"]').value;
          ad.page = 0; drawUsers(root);
        }
        else if (k === 'announce') {
          const t = form.querySelector('[name="text"]').value.trim();
          if (t.length < 3) return;
          api('POST', '/api/admin/announcements', { text: t }).then(function (r) { if (!r.ok) { toast(errorText(r)); return; } toast('Annonce publiée sur la page d’accueil.'); drawAdmin(root); });
        }
      });
      root.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-adx]');
        if (!el) return;
        const k = el.getAttribute('data-adx'), id = el.getAttribute('data-id');
        if (k === 'accept' || k === 'refuse') {
          api('PATCH', '/api/admin/users/' + id, k === 'accept' ? { role: 'prof' } : { refuseProf: true }).then(function (r) {
            if (!r.ok) { toast(errorText(r)); return; }
            toast(k === 'accept' ? 'Accès professeur activé.' : 'Demande refusée.'); drawAdmin(root);
          });
        } else if (k === 'more') { ad.page++; drawUsers(root, true); }
        else if (k === 'act') {
          ad.active = el.getAttribute('data-v'); ad.page = 0;
          const sel = root.querySelector('.ad-search [name="active"]');
          if (sel) sel.value = ad.active;
          drawUsers(root);
          const box = root.querySelector('#ad-users');
          if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        else if (k === 'ann-toggle') api('PATCH', '/api/admin/announcements/' + id, { active: el.getAttribute('data-v') === '1' }).then(function () { drawAdmin(root); });
        else if (k === 'ann-del') { if (window.confirm('Supprimer cette annonce ?')) api('DELETE', '/api/admin/announcements/' + id).then(function () { drawAdmin(root); }); }
        else if (k === 'live-del') {
          if (window.confirm('Supprimer cette séance et tous ses commentaires ?')) api('DELETE', '/api/prof/lives/' + id).then(function (r) { if (!r.ok) { toast(errorText(r)); return; } toast('Séance supprimée.'); drawAdmin(root); });
        }
      });
    }
  };
}

function drawAdmin(root) {
  Promise.all([api('GET', '/api/admin/stats'), api('GET', '/api/admin/announcements'), api('GET', '/api/admin/audit'), api('GET', '/api/prof/classes?all=1'), api('GET', '/api/admin/lives'), api('GET', '/api/admin/lessons')]).then(function (r) {
    if (!root.isConnected) return;
    if (!r[0].ok) { root.innerHTML = '<div class="card center"><p>' + esc(errorText(r[0])) + '</p></div>'; return; }
    const s = r[0], anns = r[1].ok ? r[1].list : [], log = r[2].ok ? r[2].list : [], classes = r[3].ok ? r[3].classes : [], lives = r[4].ok ? r[4].lives : [], lessons = r[5].ok ? r[5].list : [];
    root.innerHTML =
      '<section class="pf-hero ad-hero"><span class="kicker">' + icon('shield') + ' Administration</span><h1>Miftah en chiffres</h1><p>Tout le site d’un coup d’œil : comptes, activité, classes et questions.</p></section>' +
      '<div class="ad-kpis">' + kpi(s.users, 'comptes', 'users', '') + kpi(s.online || 0, 'en ligne maintenant', 'pulse', 'online') + kpi(s.activeDay, 'actifs aujourd’hui', 'flame', 'day') + kpi(s.activeWeek, 'actifs cette semaine', 'chart', 'week') + kpi(s.activeMonth || 0, 'actifs ce mois', 'calendar', 'month') + kpi(Math.max(0, s.users - (s.activeMonth || 0)), 'inactifs (30 j)', 'clock', 'inactive') +
        kpi(s.newWeek, 'nouveaux (7 j)', 'plus') + kpi(s.loginsDay, 'connexions (24 h)', 'lock') + kpi(s.verified, 'e-mails vérifiés', 'mail') + kpi(s.roles.prof, 'professeurs', 'cap') + kpi(s.classes, 'classes', 'board') + kpi(s.synced, 'progressions en ligne', 'cloud') + kpi(s.questionsOpen, 'questions sans réponse', 'message') +
        kpi(s.lessonsNew || 0, 'cours à vérifier', 'camera') + kpi(s.studyRegional || 0, 'préparent le régional', 'exam') + kpi(s.studyCtrl || 0, 'préparent leurs contrôles', 'timer') + kpi(s.studyRegion || 0, 'filtrent sur leur région', 'pin') + '</div>' +
      (!s.mail ? '<div class="card ad-note">' + icon('mail') + '<span><b>Envoi d’e-mails éteint.</b> « Mot de passe oublié » et le code de vérification seront actifs dès que la clé RESEND_API_KEY et l’adresse MAIL_FROM seront ajoutées (il faut un nom de domaine). En attendant, créez un lien de mot de passe depuis la fiche de l’élève.</span></div>' : '') +
      section('ad-online', 'pulse', 'En ligne maintenant', (s.online || 0) + ' personne' + (s.online > 1 ? 's' : '') + ' avec une session ouverte (une action dans les 40 dernières minutes).') +
      '<div class="card">' + (s.onlineList && s.onlineList.length ? '<div class="ac-list">' + s.onlineList.map(function (u) {
        return '<a class="ac-item" href="#/admin/utilisateur/' + u.id + '"><span class="ac-ico ad-on">' + icon(u.role === 'admin' ? 'shield' : u.role === 'prof' ? 'cap' : 'user') + '</span><span class="ac-itxt"><b>' + esc(u.name) + '</b><small>' + roleName(u.role) + (u.school || u.city ? ' · ' + [u.school, u.city].filter(Boolean).map(esc).join(' · ') : '') + ' · vu ' + when(u.last_seen) + '</small></span>' + icon('chevron', 'pf-chev') + '</a>';
      }).join('') + '</div>' : '<p class="small muted">Personne en ce moment.</p>') + '</div>' +
      section('ad-logins', 'lock', 'Dernières connexions', s.loginsWeek + ' personne' + (s.loginsWeek > 1 ? 's' : '') + ' connectée' + (s.loginsWeek > 1 ? 's' : '') + ' cette semaine.') +
      '<div class="card">' + (s.recent && s.recent.length ? '<ul class="ad-log ad-logins">' + s.recent.map(function (l) { return loginRow(l, true); }).join('') + '</ul>' : '<p class="small muted">Aucune connexion pour l’instant.</p>') + '</div>' +
      (s.profRequests.length ? section('ad-req', 'cap', 'Demandes d’accès professeur', 'Vérifiez qu’il s’agit bien d’un professeur avant d’accepter.') +
        '<div class="card"><div class="ac-list">' + s.profRequests.map(function (u) {
          return '<div class="ac-item"><span class="ac-ico">' + icon('user') + '</span><span class="ac-itxt"><b>' + esc(u.name) + '</b><small>' + esc(u.email) + ' · inscrit ' + when(u.created) + '</small></span>' +
            '<span class="ad-btns"><button type="button" class="btn btn-sm btn-accent" data-adx="accept" data-id="' + u.id + '">Accepter</button><button type="button" class="btn btn-sm btn-ghost" data-adx="refuse" data-id="' + u.id + '">Refuser</button></span></div>';
        }).join('') + '</div></div>' : '') +
      section('ad-lessons', 'camera', 'Cours ajoutés par les élèves', (s.lessonsAll || 0) + ' cours ajouté' + (s.lessonsAll > 1 ? 's' : '') + ' à partir de photos, dont ' + (s.lessonsNew || 0) + ' à vérifier. Relisez-les, puis partagez les bons avec tous les élèves.') +
      '<div class="card">' + (lessons.length ? '<div class="ac-list">' + lessons.slice(0, 30).map(lessonRow).join('') + '</div>' : '<p class="small muted">Aucun cours ajouté pour l’instant.</p>') + '</div>' +
      section('ad-users', 'users', 'Comptes', 'Cherchez un élève, un professeur ou un administrateur.') +
      '<div class="card"><form class="ac-inline ad-search" data-ad="search" novalidate><input class="input" name="q" maxlength="60" placeholder="Nom, e-mail, ville ou lycée" value="' + esc(ad.q) + '" aria-label="Chercher">' +
        '<select class="input" name="filiere" aria-label="Filière">' + opts(FILIERES, ad.filiere, 'Toutes les filières') + '</select>' +
        '<select class="input" name="region" aria-label="Région">' + opts(REGIONS, ad.region, 'Toutes les régions') + '</select>' +
        '<select class="input" name="active" aria-label="Activité">' + ACTIVE.map(function (a) { return '<option value="' + a[0] + '"' + (ad.active === a[0] ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select>' +
        '<select class="input" name="role" aria-label="Rôle"><option value="">Tous</option><option value="eleve"' + (ad.role === 'eleve' ? ' selected' : '') + '>Élèves</option><option value="prof"' + (ad.role === 'prof' ? ' selected' : '') + '>Professeurs</option><option value="admin"' + (ad.role === 'admin' ? ' selected' : '') + '>Admins</option><option value="unverified"' + (ad.role === 'unverified' ? ' selected' : '') + '>E-mail non vérifié</option></select>' +
        '<button type="submit" class="btn">' + icon('search') + '</button></form><div id="ad-userlist" class="ac-list"><p class="small muted">Chargement…</p></div></div>' +
      section('ad-ann', 'message', 'Annonces', 'Affichées en haut de la page d’accueil de tous les visiteurs (les 3 dernières actives).') +
      '<div class="card"><form class="ac-form" data-ad="announce" novalidate><textarea class="input" name="text" rows="2" maxlength="400" placeholder="Ex. : Examen blanc en direct samedi à 15h !" aria-label="Texte de l’annonce"></textarea>' +
        '<button type="submit" class="btn btn-accent">' + icon('send') + ' Publier</button></form>' +
        (anns.length ? '<div class="ac-list">' + anns.map(function (a) {
          return '<div class="ac-item' + (a.active ? '' : ' off') + '"><span class="ac-ico">' + icon('message') + '</span><span class="ac-itxt"><b>' + esc(a.text) + '</b><small>' + (a.active ? 'Visible' : 'Cachée') + ' · ' + esc(a.author || '') + ' · ' + when(a.created) + '</small></span>' +
            '<span class="ad-btns"><button type="button" class="link-btn" data-adx="ann-toggle" data-id="' + a.id + '" data-v="' + (a.active ? '0' : '1') + '">' + (a.active ? 'Cacher' : 'Afficher') + '</button>' +
            '<button type="button" class="icon-btn" data-adx="ann-del" data-id="' + a.id + '" aria-label="Supprimer">' + icon('trash') + '</button></span></div>';
        }).join('') + '</div>' : '') + '</div>' +
      section('ad-classes', 'board', 'Toutes les classes') +
      '<div class="card">' + (classes.length ? '<div class="ac-list">' + classes.map(function (c) {
        return '<a class="ac-item" href="#/prof/classe/' + c.id + '"><span class="ac-ico">' + icon('users') + '</span><span class="ac-itxt"><b>' + esc(c.name) + '</b><small>' + esc(c.teacher) + ' · ' + c.students + ' élève' + (c.students > 1 ? 's' : '') + ' · code ' + esc(c.code) + '</small></span>' + icon('chevron', 'pf-chev') + '</a>';
      }).join('') + '</div>' : '<p class="small muted">Aucune classe.</p>') + '</div>' +
      section('ad-lives', 'video', 'Séances en direct', 'Toutes les séances des professeurs : ouvrez-en une pour lire et modérer les commentaires.') +
      '<div class="card">' + (lives.length ? '<div class="ac-list">' + lives.map(function (l) {
        const past = l.starts + l.minutes * 60000 < Date.now();
        return '<div class="ac-item' + (past ? ' off' : '') + '"><span class="ac-ico">' + icon('video') + '</span><span class="ac-itxt"><b>' + esc(l.title) + '</b><small>' + liveWhen(l.starts) + ' · ' + esc(l.teacher) + ' · ' + (l.class ? esc(l.class) : 'tous les élèves') +
          ' · ' + l.comments + ' commentaire' + (l.comments > 1 ? 's' : '') + ' · ' + l.people + ' élève' + (l.people > 1 ? 's' : '') + '</small></span>' +
          '<span class="ad-btns"><a class="btn btn-sm btn-ghost" href="#/direct/seance/' + l.id + '">Ouvrir</a><button type="button" class="icon-btn" data-adx="live-del" data-id="' + l.id + '" aria-label="Supprimer la séance">' + icon('trash') + '</button></span></div>';
      }).join('') + '</div>' : '<p class="small muted">Aucune séance programmée.</p>') + '</div>' +
      section('ad-log', 'list', 'Journal des actions', 'Chaque action d’un administrateur est gardée ici.') +
      '<div class="card">' + (log.length ? '<ul class="ad-log">' + log.slice(0, 40).map(function (l) {
        return '<li><b>' + esc(l.actor || '?') + '</b> · ' + esc(ACTION_FR[l.action] || l.action) + (l.target ? ' · ' + esc(l.target) : '') + ' <small>' + when(l.created) + '</small></li>';
      }).join('') + '</ul>' : '<p class="small muted">Rien pour l’instant.</p>') + '</div>';
    drawUsers(root);
  });
}

function drawUsers(root, append) {
  const qs = 'q=' + encodeURIComponent(ad.q) + (ad.role === 'unverified' ? '&unverified=1' : '&role=' + encodeURIComponent(ad.role)) + '&filiere=' + encodeURIComponent(ad.filiere) + '&region=' + encodeURIComponent(ad.region) + '&active=' + encodeURIComponent(ad.active) + '&page=' + ad.page;
  api('GET', '/api/admin/users?' + qs).then(function (r) {
    const box = root.querySelector('#ad-userlist');
    if (!box || !r.ok) return;
    const old = box.querySelector('.ad-more');
    if (old) old.parentNode.removeChild(old);
    const rows = r.users.map(function (u) {
      return '<a class="ac-item' + (u.disabled ? ' off' : '') + '" href="#/admin/utilisateur/' + u.id + '"><span class="ac-ico">' + icon(u.role === 'admin' ? 'shield' : u.role === 'prof' ? 'cap' : 'user') + '</span>' +
        '<span class="ac-itxt"><b>' + esc(u.name) + (u.disabled ? ' · suspendu' : '') + '</b> ' + verifiedTag(u.verified) + '<small>' + esc(u.email) + ' · ' + roleName(u.role) + (u.google ? ' · Google' : '') + (u.prof_request ? ' · demande prof' : '') + ' · vu ' + when(u.last_seen) + '</small>' +
          (u.school || u.city || u.filiere ? '<small class="ad-school">' + icon('pin') + ' ' + [u.school, u.city, u.filiere && filiereOf(u.filiere) ? filiereOf(u.filiere).fr : ''].filter(Boolean).map(esc).join(' · ') + '</small>' : '') + '</span>' + icon('chevron', 'pf-chev') + '</a>';
    }).join('');
    const more = (r.page + 1) * 50 < r.total ? '<button type="button" class="btn btn-ghost ad-more" data-adx="more">Voir plus (' + (r.total - (r.page + 1) * 50) + ')</button>' : '';
    const actName = ad.active ? ACTIVE.filter(function (a) { return a[0] === ad.active; })[0] : null;
    const head = '<p class="small muted ad-total">' + r.total + ' compte' + (r.total > 1 ? 's' : '') + (actName ? ' · ' + actName[1].toLowerCase() : '') + '</p>';
    if (append) box.insertAdjacentHTML('beforeend', rows + more);
    else box.innerHTML = r.total ? head + rows + more : '<p class="small muted">Aucun compte trouvé.</p>';
  });
}

// the school details of a student, editable by the admin
function infoForm(i, p) {
  const fv = function (a, b) { return esc(a || b || ''); };
  const inp = function (n, label, val, max) { return '<label class="ac-field"><span>' + label + '</span><input class="input" name="' + n + '" maxlength="' + max + '" value="' + val + '"></label>'; };
  const sel = function (n, label, list, cur) { return '<label class="ac-field"><span>' + label + '</span><select class="input" name="' + n + '">' + opts(list, cur, '—') + '</select></label>'; };
  return '<div class="card ad-info"><div class="ad-infogrid">' +
    inp('firstName', 'Prénom', fv(i.first_name, p.prenom), 30) + inp('lastName', 'Nom', fv(i.last_name, p.nom), 30) +
    sel('region', 'Région', REGIONS, i.region || p.region || '') + inp('city', 'Ville', fv(i.city, p.ville), 40) +
    inp('school', 'Lycée', fv(i.school, p.lycee), 60) + sel('filiere', 'Filière', FILIERES, i.filiere || p.filiere || '') + '</div>' +
    '<p class="small muted">' + (i.updated ? 'Mis à jour ' + when(i.updated) : 'Pas encore envoyé par l’élève.') + '</p>' +
    '<button type="button" class="btn" data-adx="info">' + icon('check') + ' Enregistrer</button></div>';
}

// ---------------------------------------------------------------- one account
const SHORT = { boite: 'La Boîte à merveilles', 'dernier-jour': 'Le Dernier Jour', antigone: 'Antigone' };
// what the student prepares (study.js) and the lessons they added
function studyCard(st, lessons) {
  const mode = st ? (st.mode === 'controle' ? 'ses contrôles en classe' : 'l’examen régional') : 'pas encore choisi';
  const sc = st && st.scope && typeof st.scope === 'object' ? st.scope : {};
  const scope = Object.keys(SHORT).filter(function (b) { return Array.isArray(sc[b]) && sc[b].length; }).map(function (b) { return '<p><b>' + SHORT[b] + '</b> ' + (sc[b].length === 1 ? 'chapitre ' : 'chapitres ') + esc(rangesText(sc[b])) + '</p>'; }).join('');
  return section('ad-study', 'target', 'Ce que l’élève prépare') +
    '<div class="card ad-facts"><p><b>Objectif</b> ' + mode + (st ? ' · choisi ' + when(st.updated) : '') + '</p>' + (st && st.mode === 'controle' ? scope || '<p class="small muted">Aucun chapitre choisi.</p>' : '') +
      (st ? '<p><b>Examens réels</b> ' + (st.reg === 'mine' ? 'seulement sa région' : 'toutes les régions') + '</p>' : '') +
      (lessons.length ? '<p><b>Cours ajoutés</b> ' + lessons.map(function (l) { return '<a href="#/admin/cours/' + l.id + '">' + esc(l.title) + '</a> (' + (L_FR[l.status] || l.status) + ')'; }).join(', ') + '</p>' : '') + '</div>';
}
// ---------------------------------------------------------------- lessons added by students
const L_ICO = { new: 'hourglass', ok: 'check-circle', shared: 'users', hidden: 'alert' };
const L_FR = { new: 'à vérifier', ok: 'vérifié', shared: 'partagé avec tous', hidden: 'refusé' };
function lessonRow(l) {
  return '<a class="ac-item' + (l.status === 'hidden' ? ' off' : '') + '" href="#/admin/cours/' + l.id + '"><span class="ac-ico' + (l.status === 'new' ? ' ad-new' : '') + '">' + icon(L_ICO[l.status] || 'hourglass') + '</span>' +
    '<span class="ac-itxt"><b>' + esc(l.title) + '</b><small>' + esc(workName(l.book)) + ' · ' + esc(l.name || '') + (l.school || l.city ? ' · ' + [l.school, l.city].filter(Boolean).map(esc).join(', ') : '') +
    ' · ' + (l.ai ? 'leçon IA' : 'notes seules') + ' · ' + when(l.updated) + '</small></span><span class="ad-tag' + (l.status === 'shared' || l.status === 'ok' ? ' ok' : '') + '">' + (L_FR[l.status] || l.status) + '</span>' + icon('chevron', 'pf-chev') + '</a>';
}
export function adminLessonView(id) {
  return {
    title: 'Cours ajouté',
    html: view(['<div id="ad-root" class="ac ad">' + loading() + '</div>']),
    after: function () {
      const root = document.getElementById('ad-root');
      guarded(root, 'admin', function () { drawLesson(root, id); });
      root.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-adx]');
        if (!el) return;
        const k = el.getAttribute('data-adx');
        const patch = function (body, msg) { api('PATCH', '/api/admin/lessons/' + id, body).then(function (r) { if (!r.ok) { toast(errorText(r)); return; } toast(msg); drawLesson(root, id); }); };
        if (k === 'l-status') patch({ status: el.getAttribute('data-v') }, el.getAttribute('data-v') === 'shared' ? 'Cours partagé avec tous les élèves.' : 'Enregistré.');
        else if (k === 'l-note') patch({ note: root.querySelector('[name="note"]').value, title: root.querySelector('[name="title"]').value }, 'Mot enregistré : l’élève le verra sur son cours.');
        else if (k === 'l-del') {
          if (!window.confirm('Supprimer ce cours du serveur ? L’élève le garde sur son téléphone, mais il ne sera plus partagé.')) return;
          api('DELETE', '/api/admin/lessons/' + id).then(function (r) { if (!r.ok) { toast(errorText(r)); return; } toast('Cours supprimé.'); location.hash = '#/admin'; });
        }
      });
    }
  };
}
function drawLesson(root, id) {
  api('GET', '/api/admin/lessons/' + id).then(function (r) {
    if (!root.isConnected) return;
    if (!r.ok) { root.innerHTML = '<div class="card center"><p>' + esc(errorText(r)) + '</p><p><a class="btn" href="#/admin">Retour</a></p></div>'; return; }
    const l = r.lesson;
    const btn = function (v, label, ico, cls) { return '<button type="button" class="btn btn-sm ' + (l.status === v ? 'btn-accent' : cls || 'btn-ghost') + '" data-adx="l-status" data-v="' + v + '"' + (l.status === v ? ' aria-pressed="true"' : '') + '>' + icon(ico) + ' ' + label + '</button>'; };
    root.innerHTML =
      '<p><a class="link-btn" href="#/admin">‹ Administration</a></p>' +
      '<div class="card ad-facts"><p><b>Élève</b> <a href="#/admin/utilisateur/' + l.user_id + '">' + esc(l.name) + '</a> · ' + esc(l.email) + '</p>' +
        (l.school || l.city ? '<p><b>Lycée</b> ' + [l.school, l.city, l.filiere ? (filiereOf(l.filiere) || { fr: l.filiere }).fr : ''].filter(Boolean).map(esc).join(' · ') + '</p>' : '') +
        '<p><b>Œuvre</b> ' + esc(workName(l.book)) + '</p><p><b>Ajouté</b> ' + when(l.created) + (l.updated - l.created > 120000 ? ' · modifié ' + when(l.updated) : '') + '</p>' +
        '<p><b>Fait</b> ' + (l.ai ? 'leçon écrite par l’IA à partir des photos' : 'notes de l’élève, sans IA') + '</p>' +
        '<p><b>État</b> <span class="ad-tag' + (l.status === 'shared' || l.status === 'ok' ? ' ok' : '') + '">' + (L_FR[l.status] || l.status) + '</span></p></div>' +
      section('ad-l-act', 'shield', 'Votre décision', 'Comparez la leçon au texte lu sur les photos. Un cours partagé est visible par tous les élèves (seulement « Prénom N. » de l’auteur).') +
      '<div class="card ad-actions"><div class="ad-btnrow ad-lbtns">' + btn('ok', 'Vérifié', 'check') + btn('shared', 'Partager avec tous', 'users') + btn('hidden', 'Refuser', 'alert') + btn('new', 'Remettre à vérifier', 'hourglass') + '</div>' +
        '<label class="ac-field"><span>Titre</span><input class="input" name="title" maxlength="120" value="' + esc(l.title) + '"></label>' +
        '<label class="ac-field"><span>Mot pour l’élève (il le voit sur son cours)</span><textarea class="input" name="note" rows="2" maxlength="400" placeholder="Ex. : Très bon cours ! Attention, la partie 2 confond discours direct et indirect.">' + esc(l.note || '') + '</textarea></label>' +
        '<div class="ad-btnrow"><button type="button" class="btn" data-adx="l-note">' + icon('check') + ' Enregistrer</button><button type="button" class="btn btn-danger" data-adx="l-del">' + icon('trash') + ' Supprimer</button></div></div>' +
      section('ad-l-view', 'eye', 'La leçon', 'Ce que l’élève voit.') +
      '<div class="ad-lesson">' + lessonPreview({ book: l.book, title: l.title, lesson: l.lesson, ai: !!l.ai, by: '' }) + '</div>' +
      section('ad-l-src', 'camera', 'Le texte lu sur les photos', l.source ? l.source.length + ' caractères. Les photos ne sont jamais gardées.' : 'Aucun texte reçu.') +
      '<div class="card ad-src">' + (l.source ? esc(l.source).replace(/\n/g, '<br>') : '<p class="small muted">—</p>') + '</div>';
  });
}

export function adminUserView(id) {
  return {
    title: 'Compte',
    html: view(['<div id="ad-root" class="ac ad">' + loading() + '</div>']),
    after: function () {
      const root = document.getElementById('ad-root');
      guarded(root, 'admin', function () { drawUser(root, id); });
      root.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-adx]');
        if (!el) return;
        const k = el.getAttribute('data-adx');
        const patch = function (body, msg) { api('PATCH', '/api/admin/users/' + id, body).then(function (r) { if (!r.ok) { toast(errorText(r)); return; } toast(msg); drawUser(root, id); }); };
        if (k === 'role') {
          const v = root.querySelector('[name="role"]').value;
          if (v === 'admin' && !window.confirm('Donner tous les droits d’administrateur à ce compte ?')) return;
          patch({ role: v }, 'Rôle enregistré.');
        } else if (k === 'disable') { if (window.confirm('Suspendre ce compte ? La personne est déconnectée et ne peut plus se connecter.')) patch({ disabled: true }, 'Compte suspendu.'); }
        else if (k === 'enable') patch({ disabled: false }, 'Compte réactivé.');
        else if (k === 'verify') patch({ verified: el.getAttribute('data-v') === '1' }, 'Enregistré.');
        else if (k === 'info') {
          const f = root.querySelector('.ad-info');
          const v = function (n) { return f.querySelector('[name="' + n + '"]').value.trim(); };
          if (v('firstName').length < 2) { toast('Écrivez au moins un prénom.'); return; }
          patch({ info: { firstName: v('firstName'), lastName: v('lastName'), region: v('region'), city: v('city'), school: v('school'), filiere: v('filiere') } }, 'Informations enregistrées.');
        }
        else if (k === 'reset') {
          api('POST', '/api/admin/users/' + id + '/reset', {}).then(function (r) {
            if (!r.ok) { toast(errorText(r)); return; }
            const link = location.href.split('#')[0] + '#/reinitialiser/' + r.token;
            const box = root.querySelector('#ad-resetbox');
            box.hidden = false;
            box.innerHTML = '<p class="small"><b>Lien valable ' + r.hours + ' h, une seule fois.</b> Donnez-le à la personne en main propre ou par message privé, jamais en public.</p>' +
              '<input class="input" readonly value="' + esc(link) + '" aria-label="Lien de réinitialisation"><button type="button" class="btn btn-sm" data-adx="copy">' + icon('copy') + ' Copier le lien</button>';
          });
        } else if (k === 'copy') {
          const inp = root.querySelector('#ad-resetbox input');
          inp.select();
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(function () { toast('Lien copié.'); });
        } else if (k === 'logout') { api('POST', '/api/admin/users/' + id + '/logout', {}).then(function () { toast('Déconnecté de tous ses appareils.'); drawUser(root, id); }); }
        else if (k === 'delete') {
          if (!window.confirm('Supprimer définitivement ce compte et sa progression en ligne ? On ne peut pas revenir en arrière.')) return;
          api('DELETE', '/api/admin/users/' + id).then(function (r) { if (!r.ok) { toast(errorText(r)); return; } toast('Compte supprimé.'); location.hash = '#/admin'; });
        }
      });
    }
  };
}

function drawUser(root, id) {
  api('GET', '/api/admin/users/' + id).then(function (r) {
    if (!root.isConnected) return;
    if (!r.ok) { root.innerHTML = '<div class="card center"><p>' + esc(errorText(r)) + '</p><p><a class="btn" href="#/admin">Retour</a></p></div>'; return; }
    const u = r.user, sm = r.summary, p = sm.profile, me = store.account() && store.account().id === u.id;
    const fmt = function (n) { return String(n).replace('.', ','); };
    root.innerHTML =
      '<p><a class="link-btn" href="#/admin">‹ Administration</a></p>' +
      '<section class="card ac-me"><span class="ac-me-av">' + (p.avatar ? studentAvatar(normAvatar(p.avatar)) : icon('user')) + '</span><span class="ac-me-txt"><b>' + esc(u.name) + '</b><small>' + esc(u.email) + '</small>' +
        '<span class="ac-role r-' + esc(u.role) + '">' + roleName(u.role) + '</span>' + (u.disabled ? ' <span class="ac-role r-off">Suspendu</span>' : '') + '</span></section>' +
      '<div class="card ad-facts"><p><b>Inscrit</b> ' + when(u.created) + '</p><p><b>Dernière visite</b> ' + when(u.last_seen) + '</p><p><b>Connexion</b> ' + [u.password ? 'mot de passe' : '', u.google ? 'Google' : ''].filter(Boolean).join(' + ') + '</p>' +
        '<p><b>E-mail</b> ' + verifiedTag(u.verified) + ' <button type="button" class="link-btn" data-adx="verify" data-v="' + (u.verified ? '0' : '1') + '">' + (u.verified ? 'Marquer non vérifié' : 'Marquer vérifié') + '</button></p>' +
        '<p><b>Connexions</b> ' + (r.loginCount || 0) + '</p>' +
        '<p><b>Appareils connectés</b> ' + r.sessions + '</p><p><b>Progression en ligne</b> ' + (r.synced ? 'envoyée ' + when(r.synced) : 'jamais envoyée') + '</p>' +

        (r.classes.length ? '<p><b>Classes</b> ' + r.classes.map(function (c) { return esc(c.name) + ' (' + esc(c.teacher) + ')'; }).join(', ') + '</p>' : '') +
        (r.teaches.length ? '<p><b>Enseigne</b> ' + r.teaches.map(function (c) { return '<a href="#/prof/classe/' + c.id + '">' + esc(c.name) + '</a>'; }).join(', ') + '</p>' : '') + '</div>' +
      studyCard(r.study, r.lessons || []) +
      section('ad-info', 'cap', 'Scolarité', 'Rempli par l’élève à l’inscription. Vous pouvez corriger une erreur.') +
      infoForm(u.info || {}, p) +
      section('ad-work', 'chart', 'Son travail') +
      '<div class="ad-kpis">' + Object.keys(sm.chapters).map(function (b) { return kpi(sm.chapters[b], SHORT[b], 'book-open'); }).join('') +
        kpi(sm.lessons, 'leçons apprises', 'cap') + kpi(sm.exams, 'examens' + (sm.examAvg !== null ? ' · ' + fmt(sm.examAvg) + '/20' : ''), 'exam') +
        kpi(sm.words, 'mots appris', 'layers') + kpi(sm.essays, 'rédactions' + (sm.essayAvg !== null ? ' · ' + fmt(sm.essayAvg) + '/10' : ''), 'pen') + kpi(sm.xp, 'XP', 'star') + '</div>' +
      section('ad-act', 'gear', 'Actions') +
      '<div class="card ad-actions"><div class="ac-row"><label class="ac-field"><span>Rôle</span><select class="input" name="role"' + (me ? ' disabled' : '') + '>' +
        ['eleve', 'prof', 'admin'].map(function (x) { return '<option value="' + x + '"' + (u.role === x ? ' selected' : '') + '>' + roleName(x) + '</option>'; }).join('') + '</select></label>' +
        (me ? '<p class="small muted">C’est votre compte.</p>' : '<button type="button" class="btn" data-adx="role">' + icon('check') + ' Enregistrer le rôle</button>') + '</div>' +
        '<div class="ad-btnrow"><button type="button" class="btn btn-ghost" data-adx="reset">' + icon('key') + ' Lien pour un nouveau mot de passe</button>' +
          '<button type="button" class="btn btn-ghost" data-adx="logout">' + icon('logout') + ' Déconnecter partout</button>' +
          (me ? '' : u.disabled ? '<button type="button" class="btn btn-ghost" data-adx="enable">' + icon('check') + ' Réactiver</button>' : '<button type="button" class="btn btn-ghost" data-adx="disable">' + icon('lock') + ' Suspendre</button>') +
          (me ? '' : '<button type="button" class="btn btn-danger" data-adx="delete">' + icon('trash') + ' Supprimer le compte</button>') + '</div>' +
        '<div id="ad-resetbox" class="ad-reset" hidden></div></div>' +
      section('ad-ulog', 'lock', 'Historique des connexions', 'Les 10 dernières : quand et comment (aucune adresse IP n’est gardée).') +
      '<div class="card">' + (r.logins && r.logins.length ? '<ul class="ad-log ad-logins">' + r.logins.map(function (l) { return loginRow(l, false); }).join('') + '</ul>' : '<p class="small muted">Aucune connexion enregistrée.</p>') + '</div>';
  });
}
