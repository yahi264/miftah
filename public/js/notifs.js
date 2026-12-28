// The bell in the top bar: advice and proposals for the student, made on the phone from their own progress
// (streak, words to review, weak question type, countdown, works not started…), the admin's announcements and
// the class challenges waiting for them. Seen ids are kept in settings.notifSeen (synced with the account).
import * as store from './store.js';
import { BOOKS } from './data/books.js';
import { QTYPES } from './progress.js';
import { globalStats } from './wordgame.js';
import { daysLeft } from './coach.js';
import { api } from './api.js';
import { pushOffer, pushStatus } from './push.js';
import { esc, dialogOpen, dialogDone, dialogGo, dialogForget } from './ui.js';
import { icon } from './icons.js';

// one piece of advice per day, in turn
const TIPS = [
  ['bulb', 'Astuce : la question sur les figures', 'Nomme la figure, cite le passage, puis explique son effet. Les trois parties rapportent des points.', '#/cours'],
  ['bulb', 'Astuce : situer un passage', 'Dis qui parle, où, quand, et ce qui vient juste avant et juste après le passage.', '#/examen/banque'],
  ['bulb', 'Astuce : la production écrite', 'Un plan en 3 parties (introduction, développement en 2 arguments, conclusion) vaut mieux qu’un long texte sans ordre.', '#/ecrit'],
  ['bulb', 'Astuce : les connecteurs', 'D’abord, ensuite, de plus, cependant, enfin : un connecteur par paragraphe rend ton texte clair.', '#/mots'],
  ['bulb', 'Astuce : relis-toi 5 minutes', 'Garde 5 minutes à la fin de l’examen pour les accords et la ponctuation : ce sont des points faciles.', '#/fautes'],
  ['bulb', 'Astuce : le vocabulaire', '5 mots par jour pendant un mois, c’est 150 mots de plus pour tes réponses.', '#/mots/jour/jeu'],
  ['bulb', 'Astuce : le temps de l’examen', 'Environ 1 h pour les questions, 50 min pour l’écrit, 10 min pour relire.', '#/examen']
];

function today() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function seen() { return store.settings().notifSeen || []; }

let remote = { ann: [], duel: [] };
export function setRemote(key, list) { remote[key] = list || []; paintBadge(); }

function build() {
  const out = [], t = today(), acc = store.account();
  if (!acc) return out;
  const tip = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];
  remote.duel.forEach(function (n) { out.push(n); });
  if (pushOffer()) out.push({ id: 'push-offer', ico: 'bell', t: 'Reçois un rappel chaque soir', x: 'Un message à l’heure de ton choix, même quand Miftah est fermé. Jamais les jours où tu as déjà révisé.', href: '#/reglages', kind: 'hot' });
  remote.ann.forEach(function (a) { out.push({ id: 'ann-' + a.id, ico: 'bell', t: 'Annonce de Miftah', x: a.text, href: '#/', kind: 'info' }); });
  const st = store.streak(), played = store.playedToday();
  if (st > 0 && !played) out.push({ id: 'streak-' + t, ico: 'flame', t: 'Ta série de ' + st + ' jour' + (st > 1 ? 's' : '') + ' t’attend', x: '5 minutes de mots aujourd’hui pour la garder.', href: '#/mots/jour/jeu', kind: 'hot' });
  const g = globalStats();
  if (g.due > 0) out.push({ id: 'due-' + t, ico: 'layers', t: g.due + ' mot' + (g.due > 1 ? 's' : '') + ' à réviser', x: 'C’est le bon moment pour les revoir avant de les oublier.', href: '#/mots/jour/jeu' });
  const s = store.qstats();
  let weak = null;
  QTYPES.forEach(function (q) { const r = s[q.id]; if (r && r.n >= 2 && r.sum / r.n < 0.6 && (!weak || r.sum / r.n < weak.v)) weak = { q: q, v: r.sum / r.n }; });
  if (weak) out.push({ id: 'weak-' + weak.q.id + '-' + t, ico: 'target', t: 'À travailler : ' + weak.q.name.toLowerCase(), x: Math.round(weak.v * 100) + ' % de réussite. 5 questions corrigées t’attendent.', href: '#/examen/banque/' + weak.q.id });
  const d = daysLeft();
  [100, 60, 30, 14, 7, 3, 1].forEach(function (m) {
    if (d === m) out.push({ id: 'jj-' + m, ico: 'calendar', t: 'J-' + m + ' avant l’examen régional', x: m <= 14 ? 'Passe au plan de révision : les chapitres faibles d’abord.' : 'Un examen blanc cette semaine ?', href: m <= 14 ? '#/revision' : '#/examen', kind: 'hot' });
  });
  BOOKS.forEach(function (b) {
    if (b.available && !store.readCount(b.id, b.chapters.length)) {
      out.push({ id: 'start-' + b.id, ico: 'book-open', t: 'Découvre ' + b.title, x: 'Commence par ' + (b.unitLabel === 'Partie' ? 'la partie' : 'le chapitre') + ' 1 : 10 minutes avec le résumé et le quiz.', href: '#/livre/' + b.id + '/chapitre/1' });
    }
  });
  if (!Object.keys(store.allWritings()).length) out.push({ id: 'ecrit-1', ico: 'pen', t: 'Ta première production écrite', x: 'Choisis un sujet d’examen et suis le plan guidé.', href: '#/ecrit' });
  out.push({ id: 'tip-' + t, ico: tip[0], t: tip[1], x: tip[2], href: tip[3] });
  out.push({ id: 'welcome', ico: 'key', t: 'Bienvenue sur Miftah', x: 'Les 3 œuvres, les cours, les examens et ton prof IA (le bouton en bas de l’écran).', href: '#/oeuvres' });
  return out.slice(0, 9);
}

function paintBadge() {
  const b = document.getElementById('bell-btn');
  if (!b) return;
  const s = seen(), n = build().filter(function (x) { return s.indexOf(x.id) === -1; }).length;
  const dot = b.querySelector('.bell-n');
  dot.textContent = n > 9 ? '9+' : n;
  dot.hidden = !n;
  b.setAttribute('aria-label', n ? 'Notifications (' + n + ' nouvelles)' : 'Notifications');
}

let menu = null;
function closeMenu(fromBack) {
  if (!menu) return;
  menu.parentNode.removeChild(menu); menu = null;
  document.getElementById('bell-btn').setAttribute('aria-expanded', 'false');
  document.removeEventListener('click', outside, true);
  if (!fromBack) dialogDone();
}
function outside(ev) {
  if (!menu || menu.contains(ev.target) || ev.target.closest('#bell-btn')) return;
  // a link elsewhere: let it open its page
  if (ev.target.closest('a')) { closeMenu(true); dialogForget(); } else closeMenu();
}
function openMenu() {
  if (menu) { closeMenu(); return; }
  const list = build(), s = seen();
  menu = document.createElement('div');
  menu.className = 'acct-menu nt-menu';
  menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', 'Notifications');
  menu.innerHTML = '<div class="nt-head"><b>' + icon('bell') + ' Pour toi</b><small>Conseils et propositions</small></div>' +
    (list.length ? '<ul class="nt-list">' + list.map(function (n) {
      return '<li><a class="nt-item' + (s.indexOf(n.id) === -1 ? ' new' : '') + (n.kind ? ' ' + n.kind : '') + '" href="' + esc(n.href) + '">' +
        '<span class="nt-ico">' + icon(n.ico) + '</span><span class="nt-x"><b>' + esc(n.t) + '</b><small>' + esc(n.x) + '</small></span></a></li>';
    }).join('') + '</ul>' : '<p class="muted nt-empty">Rien de nouveau pour l’instant.</p>');
  document.body.appendChild(menu);
  document.getElementById('bell-btn').setAttribute('aria-expanded', 'true');
  dialogOpen(function () { closeMenu(true); });
  setTimeout(function () { document.addEventListener('click', outside, true); }, 0);
  menu.addEventListener('click', function (ev) {
    const a = ev.target.closest('a');
    if (!a) return;
    ev.preventDefault(); closeMenu(true); dialogGo(a.getAttribute('href'));
  });
  menu.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeMenu(); });
  // opening marks them seen (keep the last 80 ids)
  const ids = s.concat(list.map(function (n) { return n.id; }).filter(function (id) { return s.indexOf(id) === -1; })).slice(-80);
  store.setSetting('notifSeen', ids);
  paintBadge();
}

let lastFetch = 0;
function fetchRemote() {
  if (!store.account() || Date.now() - lastFetch < 10 * 60000) return;
  lastFetch = Date.now();
  api('GET', '/api/announcements').then(function (r) { if (r && r.ok && r.list) setRemote('ann', r.list); }, function () { /* offline */ });
  // challenges of the student's class not played yet
  api('GET', '/api/my/duels').then(function (r) {
    if (!r || !r.ok) return;
    setRemote('duel', (r.classe || []).filter(function (d) { return d.myscore === null || d.myscore === undefined; }).slice(0, 3).map(function (d) {
      return { id: 'duel-' + d.code, ico: 'duel', t: 'Nouveau défi de ta classe', x: d.title + ' · lancé par ' + d.by, href: '#/defi/' + d.code, kind: 'hot' };
    }));
  }, function () { /* offline */ });
}

export function initNotifs() {
  if (document.getElementById('bell-btn')) return;
  const me = document.getElementById('me-btn');
  if (!me) return;
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'bell-btn'; b.className = 'icon-btn bell-btn';
  b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Notifications');
  b.innerHTML = icon('bell') + '<span class="bell-n" hidden></span>';
  b.addEventListener('click', openMenu);
  me.parentNode.insertBefore(b, me);
}
export function refreshNotifs() {
  const b = document.getElementById('bell-btn');
  if (!b) return;
  b.hidden = !store.account();
  if (menu) { closeMenu(true); dialogForget(); }
  fetchRemote();
  paintBadge();
  // the reminder offer needs the server's key: known once, then the badge is drawn again
  if (store.account() && !pushChecked) { pushChecked = true; pushStatus().then(paintBadge, function () { pushChecked = false; }); }
}
let pushChecked = false;
