// Calls to the Miftah server (/api/...). On a host without the server (GitHub Pages) the accounts are simply off.

let configP = null;

// what the server offers: { accounts, google (client id or null), user }; accounts false when there is no server
export function serverConfig(force) {
  if (!configP || force) {
    configP = api('GET', '/api/config').then(function (r) {
      return r.ok ? r : { accounts: false, google: null, user: null };
    }, function () { configP = null; return { accounts: false, google: null, user: null, offline: true }; });
  }
  return configP;
}

// returns the JSON answer ({ ok: true, ... } or { ok: false, error, status }); rejects only when the network fails
export function api(method, path, body) {
  const opts = { method: method, credentials: 'same-origin', headers: { 'X-Miftah': '1' } };
  if (body !== undefined) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
  return fetch(path, opts).then(function (res) {
    return res.json().then(function (j) {
      if (j && typeof j === 'object') { j.status = res.status; return j; }
      return { ok: false, error: 'bad_answer', status: res.status };
    }, function () { return { ok: false, error: res.status === 404 ? 'no_server' : 'bad_answer', status: res.status }; });
  });
}

// what to tell the student for each error code of the server
const MSG = {
  password_short: 'Le mot de passe doit avoir au moins 8 caractères.',
  password_long: 'Ce mot de passe est trop long.',
  password_weak: 'Mets au moins une lettre et un chiffre dans le mot de passe.',
  bad_email: 'Cette adresse e-mail n’est pas valide.',
  bad_name: 'Écris ton prénom (au moins 2 lettres).',
  email_taken: 'Un compte existe déjà avec cette adresse. Connecte-toi.',
  bad_login: 'E-mail ou mot de passe incorrect.',
  use_google: 'Ce compte a été créé avec Google : utilise le bouton « Continuer avec Google ».',
  disabled: 'Ce compte est suspendu. Contacte l’administrateur de Miftah.',
  too_many: 'Trop d’essais. Attends quelques minutes puis réessaie.',
  chat_closed: 'Les commentaires sont fermés pour l’instant.',
  too_short: 'Écris quelque chose avant d’envoyer.',
  bad_password: 'Mot de passe actuel incorrect.',
  bad_reset: 'Ce lien n’est plus valable. Demande un nouveau lien.',
  bad_google: 'La connexion avec Google a échoué. Réessaie.',
  google_off: 'La connexion avec Google n’est pas encore activée.',
  google_down: 'Google ne répond pas. Réessaie dans un moment.',
  bad_code: 'Ce code de classe n’existe pas. Vérifie-le avec ton professeur.',
  wrong_code: 'Ce code n’est pas le bon. Vérifie les 6 chiffres reçus par e-mail.',
  code_expired: 'Ce code n’est plus valable. Touche « Renvoyer le code ».',
  mail_off: 'L’envoi d’e-mails n’est pas encore activé sur Miftah.',
  mail_failed: 'L’e-mail n’a pas pu partir. Réessaie dans un moment.',
  too_short: 'Écris un peu plus.',
  bad_link: 'Le lien doit commencer par https://',
  bad_title: 'Écris un titre.',
  bad_ref: 'Choisis ce qu’il faut faire.',
  bad_date: 'Choisis une date valable.',
  last_admin: 'Il faut garder au moins un administrateur.',
  self: 'Tu ne peux pas faire ça sur ton propre compte.',
  confirm: 'Écris SUPPRIMER pour confirmer.',
  login_required: 'Connecte-toi d’abord.',
  bad_prof_code: 'Ce code professeur n’est pas le bon. Demandez-le à l’administrateur de Miftah.',
  no_code: 'Créez d’abord un code professeur.',
  forbidden: 'Cette page est réservée.',
  too_large: 'Trop de données à envoyer.',
  accounts_off: 'Les comptes ne sont pas encore ouverts sur cette version du site.',
  no_server: 'Les comptes ne sont pas encore ouverts sur cette version du site.',
  network: 'Pas de connexion internet. Réessaie quand tu es connecté.'
};
export function errorText(r) {
  const code = r && r.error;
  let m = MSG[code] || 'Une erreur est survenue. Réessaie.';
  if (code === 'too_many' && r.retry) m = 'Trop d’essais. Réessaie dans ' + r.retry + ' min.';
  return m;
}
export function netError() { return { ok: false, error: 'network' }; }
