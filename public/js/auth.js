// Sign-in pages, needed before any content: #/connexion, #/compte/creer (Google or e-mail + password),
// #/mot-de-passe-oublie (link by e-mail), #/verifier (6-digit code by e-mail). `gate()` in app.js sends here
// any visitor without an account and remembers the page they wanted (sessionStorage 'miftah:next').

import * as store from './store.js';
import { api, serverConfig, errorText, netError } from './api.js';
import { signedIn } from './sync.js';
import { busyBtn, formVal } from './account.js';
import { esc, view, toast } from './ui.js';
import { icon } from './icons.js';
import { pendingSignOut, signOutReason, IDLE_MIN } from './session.js';

// the Cloudflare address, where accounts work (GitHub Pages has no server)
export const SITE = 'https://miftah.miftah-1bac.workers.dev';
const NEXT = 'miftah:next';

export function rememberNext(path) {
  try { if (path && !/^\/(connexion|compte\/creer|mot-de-passe-oublie|verifier|reinitialiser)/.test(path)) sessionStorage.setItem(NEXT, '#' + path); } catch (e) { /* private mode */ }
}
function takeNext(role) {
  let n = role === 'prof' ? '#/prof' : '#/';
  try { n = sessionStorage.getItem(NEXT) || '#/'; sessionStorage.removeItem(NEXT); } catch (e) { /* private mode */ }
  return /^#\/[\w\/:.-]*$/.test(n) ? n : '#/';
}

// after any sign-in: keep the account, bring both copies of the progress together, then go on
export function finishSignIn(user, isNew, cfg) {
  return signedIn(user).then(function () {
    serverConfig(true);
    toast(isNew ? 'Bienvenue ' + user.name + ' ! Ton compte est créé.' : 'Bon retour, ' + user.name + ' !');
    if (isNew && cfg && cfg.mail && !user.verified) { location.hash = '#/verifier'; return; }
    if (!store.profile() && user.role === 'eleve') { location.hash = '#/inscription'; return; }
    location.hash = takeNext(user.role);
  });
}

// ---------------------------------------------------------------- Google sign-in (Google Identity Services)
let gsiP = null;
function loadGsi() {
  if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
  if (gsiP) return gsiP;
  gsiP = new Promise(function (ok, ko) {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client?hl=fr';
    s.async = true;
    s.onload = function () { ok(); };
    s.onerror = function () { gsiP = null; ko(); };
    document.head.appendChild(s);
  });
  return gsiP;
}
function googleButton(el, cfg, signup) {
  loadGsi().then(function () {
    if (!el.isConnected) return;
    window.google.accounts.id.initialize({
      client_id: cfg.google, ux_mode: 'popup', auto_select: false, cancel_on_tap_outside: true,
      callback: function (resp) {
        el.classList.add('is-busy');
        api('POST', '/api/auth/google', { credential: resp.credential }).then(function (r) {
          el.classList.remove('is-busy');
          if (!r.ok) { toast(errorText(r)); return; }
          finishSignIn(r.user, false, cfg);
        }, function () { el.classList.remove('is-busy'); toast(errorText(netError())); });
      }
    });
    el.innerHTML = '';
    window.google.accounts.id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', text: signup ? 'signup_with' : 'signin_with', locale: 'fr',
      width: Math.max(220, Math.min(380, el.offsetWidth || 320)) });
  }, function () { el.innerHTML = '<p class="small muted">Google ne répond pas pour l’instant. Utilise ton e-mail, ou réessaie plus tard.</p>'; });
}

// ---------------------------------------------------------------- pieces
function pwField(name, label, auto, extra) {
  return '<label class="ac-field"><span>' + label + '</span><span class="ac-pw"><input class="input" type="password" name="' + name + '" autocomplete="' + auto + '" maxlength="200" required' + (extra || '') + '>' +
    '<button type="button" class="ac-eye" data-au="eye" aria-label="Afficher le mot de passe">' + icon('eye') + '</button></span>' +
    '<small class="au-caps" hidden>' + icon('alert') + ' Majuscules activées</small></label>';
}
function field(name, label, type, auto, ph, max) {
  return '<label class="ac-field"><span>' + label + '</span><input class="input" type="' + type + '" name="' + name + '" autocomplete="' + auto + '" maxlength="' + max + '"' +
    (ph ? ' placeholder="' + esc(ph) + '"' : '') + (type === 'email' ? ' inputmode="email" autocapitalize="off" spellcheck="false"' : '') + ' required></label>';
}
const RULES = [['len', '8 caractères ou plus'], ['let', 'une lettre'], ['dig', 'un chiffre']];
function strength(p) {
  const ok = { len: p.length >= 8, let: /[a-zA-Z]/.test(p), dig: /\d/.test(p) };
  let s = (ok.len ? 1 : 0) + (ok.let ? 1 : 0) + (ok.dig ? 1 : 0);
  if (s === 3 && p.length >= 12 && /[^a-zA-Z0-9]/.test(p)) s = 4;
  return { ok: ok, score: p ? s : 0 };
}
const LEVEL = ['', 'Trop faible', 'Faible', 'Correct', 'Solide'];

function shell(inner, aside) {
  return '<div id="au-root" class="au">' +
    '<section class="au-side"><a class="au-brand" href="#/">' + icon('key') + '<b>Miftah</b><span lang="ar">مفتاح</span></a>' + (aside || '') + '</section>' +
    '<section class="au-main">' + inner + '</section></div>';
}
function perks() {
  return '<h2>Ta clé pour l’examen régional de français</h2>' +
    '<ul class="au-perks">' +
      '<li>' + icon('book-open') + '<span><b>Les 3 œuvres</b> expliquées chapitre par chapitre</span></li>' +
      '<li>' + icon('exam') + '<span><b>Examens corrigés</b> et note sur 20</span></li>' +
      '<li>' + icon('sparkles') + '<span><b>Un prof IA</b> qui corrige tes réponses</span></li>' +
      '<li>' + icon('cloud') + '<span><b>Ta progression</b> sur téléphone et ordinateur</span></li>' +
    '</ul><p class="au-free">' + icon('check') + ' Gratuit pour tous les élèves de 1<sup>re</sup> année Bac</p>';
}
function loading() { return '<div class="card center rd-loading"><span class="rd-spin" aria-hidden="true"></span><p>Un instant…</p></div>'; }

// without a server: offline, or the old GitHub Pages address
function noServer(cfg) {
  if (cfg.offline) {
    return '<div class="card au-card"><h1>' + icon('offline') + ' Pas de connexion</h1><p>Pour te connecter ou créer ton compte, Miftah a besoin d’Internet. Une fois connecté, tu pourras réviser hors ligne.</p>' +
      '<button type="button" class="btn btn-accent" data-au="retry">' + icon('refresh') + ' Réessayer</button></div>';
  }
  return '<div class="card au-card"><h1>' + icon('link') + ' Miftah a une nouvelle adresse</h1>' +
    '<p>Les comptes, le prof IA et les classes sont sur la nouvelle adresse du site. Ouvre-la et crée ton compte : si tu as déjà travaillé ici, télécharge d’abord ta sauvegarde (Mon profil) pour la remettre là-bas.</p>' +
    '<p><a class="btn btn-accent btn-lg" href="' + SITE + '">' + icon('arrow') + ' Aller sur la nouvelle adresse</a></p>' +
    '<p class="small muted">' + esc(SITE.replace('https://', '')) + '</p>' +
    '<button type="button" class="btn btn-ghost btn-sm" data-action="pf-export">' + icon('download') + ' Télécharger ma sauvegarde</button></div>';
}

// ---------------------------------------------------------------- #/connexion and #/compte/creer
export function authView(mode) {
  const signup = mode === 'signup';
  return {
    title: signup ? 'Créer mon compte' : 'Se connecter',
    html: shell('<div id="au-box">' + loading() + '</div>', perks()),
    after: function () {
      const box = document.getElementById('au-box');
      bindCommon(document.getElementById('au-root'));
      const why = signOutReason();
      pendingSignOut().then(function () { return serverConfig(true); }).then(function (cfg) {
        if (!box.isConnected) return;
        if (cfg.user) { finishSignIn(cfg.user, false, cfg); return; }   // the cookie is still valid
        if (!cfg.accounts) { box.innerHTML = noServer(cfg); return; }
        const NOTE = {
          idle: [icon('clock'), 'Tu as été déconnecté après ' + IDLE_MIN + ' minutes sans activité. Ta progression est enregistrée : reconnecte-toi pour continuer.'],
          expired: [icon('lock'), 'Ta session est terminée (' + IDLE_MIN + ' minutes sans activité, ou déconnexion depuis un autre appareil). Reconnecte-toi : ton travail est gardé.'],
          kept: [icon('offline'), 'Tu es déconnecté. Ton dernier travail n’a pas pu être envoyé (pas d’Internet) : il reste sur cet appareil et sera envoyé quand tu te reconnecteras ici.']
        };
        box.innerHTML = (NOTE[why] ? '<p class="au-notice" role="status">' + NOTE[why][0] + '<span>' + NOTE[why][1] + '</span></p>' : '') +
          formHtml(signup, cfg);
        const g = box.querySelector('#au-google');
        if (g) googleButton(g, cfg, signup);
        bindForm(box, signup, cfg);
        const first = box.querySelector('input');
        if (first && window.matchMedia && window.matchMedia('(min-width: 768px)').matches) first.focus();
      });
    }
  };
}

function formHtml(signup, cfg) {
  return '<div class="card au-card">' +
    '<h1>' + (signup ? 'Crée ton compte' : 'Connecte-toi') + '</h1>' +
    '<p class="muted au-lead">' + (signup ? 'En 30 secondes. Ta progression est gardée dans ton compte.' : 'Retrouve ta progression, tes classes et ton prof IA.') + '</p>' +
    (cfg.google ? '<div id="au-google" class="ac-google"></div><p class="ac-or"><span>ou avec ton e-mail</span></p>' : '') +
    '<form class="ac-form" data-form="' + (signup ? 'signup' : 'login') + '" novalidate>' +
      (signup ? '<div class="au-two">' + field('first', 'Prénom', 'text', 'given-name', 'Ex. : Salma', 30) + field('last', 'Nom', 'text', 'family-name', 'Ex. : Benali', 30) + '</div>' : '') +
      field('email', 'Adresse e-mail', 'email', signup ? 'email' : 'username', 'toi@exemple.com', 200) +
      pwField('password', 'Mot de passe', signup ? 'new-password' : 'current-password') +
      (signup ? '<div class="au-meter" aria-live="polite"><span class="au-bar"><i></i></span><b class="au-level"></b></div>' +
        '<ul class="au-rules">' + RULES.map(function (r) { return '<li data-r="' + r[0] + '">' + icon('check') + r[1] + '</li>'; }).join('') + '</ul>' +
        '<label class="au-check"><input type="checkbox" name="ok" required> <span>J’accepte la <a href="#/confidentialite" target="_blank" rel="noopener">politique de confidentialité</a>. Si j’ai moins de 18 ans, mes parents sont d’accord.</span></label>'
        : '<p class="au-forgot"><a href="#/mot-de-passe-oublie">Mot de passe oublié ?</a></p>') +
      '<p class="ac-msg" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn-accent btn-lg ac-submit">' + (signup ? icon('user') + ' Créer mon compte' : icon('lock') + ' Se connecter') + '</button>' +
    '</form>' +
    '<p class="au-switch">' + (signup ? 'Tu as déjà un compte ? <a href="#/connexion">Se connecter</a>' : 'Pas encore de compte ? <a href="#/compte/creer">Créer un compte</a>') + '</p></div>' +
    '<a class="au-prof-link" href="#/espace-prof">' + icon('board') + '<span><b>Vous êtes professeur ?</b> Entrez avec votre code professeur</span>' + icon('arrow') + '</a>' +
    '<p class="small muted au-privacy">' + icon('lock') + ' Ta photo reste sur ton téléphone. Ton professeur voit seulement ton travail, jamais tes notes personnelles.</p>';
}

function msgOf(form) {
  return function (t, ok) { const m = form.querySelector('.ac-msg'); if (!m) return; m.textContent = t || ''; m.hidden = !t; m.classList.toggle('ok', !!ok); };
}

function bindCommon(root) {
  if (!root) return;
  root.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-au]');
    if (!el) return;
    const a = el.getAttribute('data-au');
    if (a === 'eye') {
      const inp = el.parentNode.querySelector('input');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      el.setAttribute('aria-label', show ? 'Cacher le mot de passe' : 'Afficher le mot de passe');
      el.classList.toggle('on', show);
    } else if (a === 'retry') { serverConfig(true).then(function () { window.dispatchEvent(new HashChangeEvent('hashchange')); }); }
  });
  // warn when Caps Lock is on (a common reason for "wrong password")
  root.addEventListener('keyup', function (ev) {
    if (ev.target.type !== 'password' && !(ev.target.closest && ev.target.closest('.ac-pw'))) return;
    const w = ev.target.closest('.ac-field') && ev.target.closest('.ac-field').querySelector('.au-caps');
    if (w && ev.getModifierState) w.hidden = !ev.getModifierState('CapsLock');
  });
}

function bindForm(box, signup, cfg) {
  const form = box.querySelector('form');
  const msg = msgOf(form), btn = form.querySelector('[type="submit"]');
  if (signup) {
    const pw = form.querySelector('[name="password"]');
    pw.addEventListener('input', function () {
      const s = strength(pw.value);
      form.querySelector('.au-meter').className = 'au-meter s' + s.score;
      form.querySelector('.au-level').textContent = LEVEL[s.score];
      RULES.forEach(function (r) { form.querySelector('[data-r="' + r[0] + '"]').classList.toggle('ok', s.ok[r[0]]); });
    });
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const body = { email: formVal(form, 'email').trim(), password: formVal(form, 'password') };
    if (signup) {
      body.firstName = formVal(form, 'first').trim(); body.lastName = formVal(form, 'last').trim();
      if (body.firstName.length < 2) { msg('Écris ton prénom.'); return; }
      if (body.lastName.length < 2) { msg('Écris ton nom de famille.'); return; }
      if (/[<>@\d]/.test(body.firstName + body.lastName)) { msg('Le prénom et le nom ne contiennent que des lettres.'); return; }
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) { msg('Vérifie ton adresse e-mail (exemple : salma@gmail.com).'); return; }
    if (!body.password) { msg('Écris ton mot de passe.'); return; }
    if (signup && strength(body.password).score < 3) { msg('Ton mot de passe doit avoir au moins 8 caractères, avec une lettre et un chiffre.'); return; }
    if (signup && !form.querySelector('[name="ok"]').checked) { msg('Coche la case pour accepter la politique de confidentialité.'); return; }
    msg('');
    busyBtn(btn, true);
    api('POST', signup ? '/api/auth/register' : '/api/auth/login', body).then(function (r) {
      busyBtn(btn, false);
      if (!r.ok) {
        msg(errorText(r));
        if (r.error === 'email_taken') form.querySelector('.ac-msg').insertAdjacentHTML('beforeend', ' <a href="#/connexion">Se connecter</a>');
        return;
      }
      finishSignIn(r.user, signup, cfg);
    }, function () { busyBtn(btn, false); msg(errorText(netError())); });
  });
}

// ---------------------------------------------------------------- #/mot-de-passe-oublie
export function forgotView() {
  return {
    title: 'Mot de passe oublié',
    html: shell('<div id="au-box">' + loading() + '</div>', perks()),
    after: function () {
      const box = document.getElementById('au-box');
      bindCommon(document.getElementById('au-root'));
      serverConfig().then(function (cfg) {
        if (!box.isConnected) return;
        if (!cfg.accounts) { box.innerHTML = noServer(cfg); return; }
        if (!cfg.mail) {
          box.innerHTML = '<div class="card au-card"><h1>' + icon('key') + ' Mot de passe oublié</h1>' +
            '<p>Demande à ton professeur ou à l’administrateur de Miftah un lien pour choisir un nouveau mot de passe. Il marche 24 heures, une seule fois.</p>' +
            (cfg.google ? '<p>Si ton compte a été créé avec Google, utilise simplement le bouton Google.</p>' : '') +
            '<p class="small muted">Bientôt : le lien arrivera directement dans ta boîte e-mail.</p>' +
            '<p class="au-switch"><a href="#/connexion">‹ Retour à la connexion</a></p></div>';
          return;
        }
        box.innerHTML = '<div class="card au-card"><h1>' + icon('key') + ' Mot de passe oublié</h1>' +
          '<p class="muted au-lead">Écris l’adresse e-mail de ton compte : on t’envoie un lien pour choisir un nouveau mot de passe.</p>' +
          '<form class="ac-form" novalidate>' + field('email', 'Adresse e-mail', 'email', 'email', 'toi@exemple.com', 200) +
          '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn btn-accent btn-lg ac-submit">' + icon('mail') + ' Envoyer le lien</button></form>' +
          '<p class="au-switch"><a href="#/connexion">‹ Retour à la connexion</a></p></div>';
        const form = box.querySelector('form'), msg = msgOf(form), btn = form.querySelector('[type="submit"]');
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          const email = formVal(form, 'email').trim();
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg('Vérifie ton adresse e-mail.'); return; }
          busyBtn(btn, true);
          api('POST', '/api/auth/forgot', { email: email }).then(function (r) {
            busyBtn(btn, false);
            if (!r.ok) { msg(errorText(r)); return; }
            form.innerHTML = '<p class="ac-msg ok">' + icon('check') + ' Si un compte existe avec cette adresse, un e-mail vient de partir. Ouvre-le et touche le lien (il marche 1 heure). Pense à regarder dans les spams.</p>';
          }, function () { busyBtn(btn, false); msg(errorText(netError())); });
        });
      });
    }
  };
}

// ---------------------------------------------------------------- #/verifier (6-digit code)
export function verifyView() {
  return {
    title: 'Confirmer mon e-mail',
    html: shell('<div id="au-box">' + loading() + '</div>', perks()),
    after: function () {
      const box = document.getElementById('au-box');
      bindCommon(document.getElementById('au-root'));
      serverConfig(true).then(function (cfg) {
        if (!box.isConnected) return;
        if (!cfg.user) { location.replace('#/connexion'); return; }
        if (!cfg.mail || cfg.user.verified) { location.hash = takeNext(); return; }
        box.innerHTML = '<div class="card au-card"><h1>' + icon('mail') + ' Confirme ton e-mail</h1>' +
          '<p class="muted au-lead">On a envoyé un code de 6 chiffres à <b>' + esc(cfg.user.email) + '</b>. Il marche 30 minutes.</p>' +
          '<form class="ac-form" novalidate><label class="ac-field"><span>Code reçu</span><input class="input au-code" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" required></label>' +
          '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn btn-accent btn-lg ac-submit">' + icon('check') + ' Confirmer</button></form>' +
          '<p class="au-switch"><button type="button" class="link-btn" data-v="send">Renvoyer le code</button> · <button type="button" class="link-btn" data-v="later">Plus tard</button></p>' +
          '<p class="small muted">Pas reçu ? Regarde dans les spams, ou vérifie l’adresse.</p></div>';
        const form = box.querySelector('form'), msg = msgOf(form), btn = form.querySelector('[type="submit"]');
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          busyBtn(btn, true);
          api('POST', '/api/auth/verify', { code: formVal(form, 'code') }).then(function (r) {
            busyBtn(btn, false);
            if (!r.ok) { msg(errorText(r)); return; }
            serverConfig(true);
            toast('Adresse e-mail confirmée.');
            if (!store.profile() && r.user.role === 'eleve') location.hash = '#/inscription'; else location.hash = takeNext();
          }, function () { busyBtn(btn, false); msg(errorText(netError())); });
        });
        box.addEventListener('click', function (ev) {
          const el = ev.target.closest('[data-v]');
          if (!el) return;
          if (el.getAttribute('data-v') === 'later') { if (!store.profile()) location.hash = '#/inscription'; else location.hash = takeNext(); return; }
          busyBtn(el, true);
          api('POST', '/api/auth/verify/send', {}).then(function (r) {
            busyBtn(el, false);
            if (r.ok) msg('Nouveau code envoyé.', true); else msg(errorText(r));
          }, function () { busyBtn(el, false); msg(errorText(netError())); });
        });
      });
    }
  };
}

// ---------------------------------------------------------------- #/espace-prof: a teacher enters with the teacher code
// The admin gives the code (#/admin/profs). A new teacher creates the account with it; a teacher who already has an account
// signs in, then types the code. No student steps: the teacher goes straight to #/prof.
function profPerks() {
  return '<h2>L’espace professeur de Miftah</h2>' +
    '<ul class="au-perks">' +
      '<li>' + icon('book-open') + '<span><b>Expliquer le cours</b> : les 3 œuvres chapitre par chapitre, à projeter en classe</span></li>' +
      '<li>' + icon('cap') + '<span><b>Les leçons du programme</b> avec exercices corrigés</span></li>' +
      '<li>' + icon('exam') + '<span><b>Les examens régionaux</b> et leurs éléments de correction</span></li>' +
      '<li>' + icon('users') + '<span><b>Vos classes</b> (facultatif) : devoirs et suivi des élèves</span></li>' +
    '</ul><p class="au-free">' + icon('lock') + ' Accès avec le code professeur donné par l’administrateur</p>';
}
const PJ = { tab: 'new' };
function profCodeField() {
  return '<label class="ac-field pj-code"><span>' + icon('key') + ' Code professeur</span><input class="input" name="code" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX" required></label>';
}
function profForms(cfg) {
  const signed = !!cfg.user;
  if (signed) {
    return '<div class="card au-card pj-card"><h1>' + icon('board') + ' Espace professeur</h1>' +
      '<p class="muted au-lead">Vous êtes connecté avec <b>' + esc(cfg.user.email) + '</b>. Tapez le code professeur pour ouvrir votre espace.</p>' +
      '<form class="ac-form" data-pj="code" novalidate>' + profCodeField() + '<p class="ac-msg" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn-accent btn-lg ac-submit">' + icon('check') + ' Ouvrir mon espace</button></form></div>';
  }
  const tab = function (id, label) { return '<button type="button" data-pj="tab" data-v="' + id + '" class="' + (PJ.tab === id ? 'on' : '') + '" aria-pressed="' + (PJ.tab === id) + '">' + label + '</button>'; };
  return '<div class="card au-card pj-card"><h1>' + icon('board') + ' Espace professeur</h1>' +
    '<p class="muted au-lead">Une seule fois : votre code professeur. Ensuite, vous vous connectez comme d’habitude.</p>' +
    '<div class="seg pj-tabs" role="group" aria-label="Votre situation">' + tab('new', 'Je n’ai pas de compte') + tab('old', 'J’ai déjà un compte') + '</div>' +
    (PJ.tab === 'new' ?
      '<form class="ac-form pj-in" data-pj="new" novalidate>' +
        '<div class="au-two">' + field('first', 'Prénom', 'text', 'given-name', '', 30) + field('last', 'Nom', 'text', 'family-name', '', 30) + '</div>' +
        field('email', 'Adresse e-mail', 'email', 'email', 'vous@exemple.com', 200) + pwField('password', 'Mot de passe (8 caractères, une lettre, un chiffre)', 'new-password') +
        profCodeField() +
        '<label class="au-check"><input type="checkbox" name="ok" required> <span>J’accepte la <a href="#/confidentialite" target="_blank" rel="noopener">politique de confidentialité</a>.</span></label>' +
        '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn btn-accent btn-lg ac-submit">' + icon('check') + ' Créer mon espace professeur</button></form>' :
      '<form class="ac-form pj-in" data-pj="old" novalidate>' + field('email', 'Adresse e-mail', 'email', 'username', 'vous@exemple.com', 200) +
        pwField('password', 'Mot de passe', 'current-password') + profCodeField() +
        '<p class="ac-msg" role="alert" hidden></p><button type="submit" class="btn btn-accent btn-lg ac-submit">' + icon('lock') + ' Me connecter et ouvrir mon espace</button>' +
        '<p class="au-forgot"><a href="#/mot-de-passe-oublie">Mot de passe oublié ?</a> · Compte Google : connectez-vous sur <a href="#/connexion">la page de connexion</a>, puis revenez ici.</p></form>') +
    '</div><p class="small muted au-privacy">' + icon('shield') + ' Pas de code ? Demandez-le à l’administrateur de Miftah (bouton « Signaler · Suggérer » en bas de page).</p>';
}
export function profJoinView() {
  return {
    title: 'Espace professeur',
    html: shell('<div id="au-box">' + loading() + '</div>', profPerks()),
    after: function () {
      const box = document.getElementById('au-box'), root = document.getElementById('au-root');
      bindCommon(root);
      let cfg = null;
      const paint = function () { box.innerHTML = profForms(cfg); };
      serverConfig(true).then(function (c) {
        if (!box.isConnected) return;
        cfg = c;
        if (!c.accounts) { box.innerHTML = noServer(c); return; }
        if (c.user && (c.user.role === 'prof' || c.user.role === 'admin')) { location.hash = '#/prof'; return; }
        paint();
      });
      box.addEventListener('click', function (ev) {
        const t = ev.target.closest('[data-pj="tab"]');
        if (!t) return;
        PJ.tab = t.getAttribute('data-v'); paint();
      });
      box.addEventListener('submit', function (ev) {
        const form = ev.target.closest('form[data-pj]');
        if (!form) return;
        ev.preventDefault();
        const k = form.getAttribute('data-pj'), msg = msgOf(form), btn = form.querySelector('[type="submit"]');
        const code = formVal(form, 'code').trim();
        if (code.replace(/[^a-z0-9]/gi, '').length < 6) { msg('Tapez le code professeur (8 lettres et chiffres).'); return; }
        const fail = function (r) { busyBtn(btn, false); msg(errorText(r)); };
        const enter = function (user) {
          signedIn(user).then(function () {
            serverConfig(true);
            toast('Bienvenue dans votre espace professeur' + (user.name ? ', ' + user.name : '') + ' !');
            location.hash = '#/prof';
          });
        };
        const withCode = function () {
          return api('POST', '/api/me/prof-code', { code: code }).then(function (r) { if (!r.ok) { fail(r); return; } enter(r.user); }, function () { fail(netError()); });
        };
        msg(''); busyBtn(btn, true);
        if (k === 'code') { withCode(); return; }
        const body = { email: formVal(form, 'email').trim(), password: formVal(form, 'password') };
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) { busyBtn(btn, false); msg('Vérifiez l’adresse e-mail.'); return; }
        if (k === 'new') {
          body.firstName = formVal(form, 'first').trim(); body.lastName = formVal(form, 'last').trim(); body.profCode = code;
          if (body.firstName.length < 2 || body.lastName.length < 2) { busyBtn(btn, false); msg('Écrivez votre prénom et votre nom.'); return; }
          if (strength(body.password).score < 3) { busyBtn(btn, false); msg('Le mot de passe doit avoir au moins 8 caractères, avec une lettre et un chiffre.'); return; }
          if (!form.querySelector('[name="ok"]').checked) { busyBtn(btn, false); msg('Cochez la case pour accepter la politique de confidentialité.'); return; }
          api('POST', '/api/auth/register', body).then(function (r) { if (!r.ok) { fail(r); return; } enter(r.user); }, function () { fail(netError()); });
        } else {
          api('POST', '/api/auth/login', body).then(function (r) {
            if (!r.ok) { fail(r); return; }
            if (r.user.role === 'prof' || r.user.role === 'admin') { enter(r.user); return; }
            withCode();
          }, function () { fail(netError()); });
        }
      });
    }
  };
}
