// Cours en direct (#/direct) and Espace professeur (#/prof).
// Timetable only for now: the video room, the questions and the teacher sign-in arrive with the back end.

import { view, section, showAr } from './ui.js';
import { icon } from './icons.js';
import { LIVE, DAY_FR, DAY_AR, liveStatus, hhmm, nextLabel } from './data/live.js';
import { liveSessions } from './teach.js';

const SLOT = hhmm(LIVE.start) + ' – ' + hhmm(LIVE.start + LIVE.length);
const DAYS_TXT = LIVE.days.map(function (d) { return DAY_FR[d].toLowerCase(); }).join(', ').replace(/, ([^,]*)$/, ' et $1');

function countdown(st) {
  if (st.live) return '<div class="lv-count lv-now"><b>' + Math.ceil(st.left) + '</b> min restantes</div>';
  const m = Math.ceil(st.until), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mn = m % 60;
  const box = function (n, l) { return '<span class="lv-box"><b>' + n + '</b><small>' + l + '</small></span>'; };
  return '<div class="lv-count">' + (d ? box(d, d > 1 ? 'jours' : 'jour') : '') + box(h, 'h') + box(mn, 'min') + '</div>';
}

function heroInner(st) {
  return '<span class="lv-pill' + (st.live ? ' on' : '') + '"><i></i>' + (st.live ? 'En direct maintenant' : 'Prochain cours') + '</span>' +
    '<h1>' + (st.live ? 'Le cours a commencé' : 'Rendez-vous ' + nextLabel(st)) + '</h1>' + countdown(st);
}

// small banner for the home page
export function liveBanner() {
  if (!LIVE.open) return '';
  const st = liveStatus();
  const soon = !st.live && st.until <= 6 * 60;
  return '<a class="lv-banner' + (st.live ? ' on' : soon ? ' soon' : '') + '" href="#/direct">' +
    '<span class="lv-b-ico">' + icon('video') + (st.live ? '<i></i>' : '') + '</span>' +
    '<span class="lv-b-t"><small>' + (st.live ? 'En direct maintenant' : 'Cours en direct avec le professeur') + '</small>' +
      '<strong>' + (st.live ? 'Rejoins la salle' : 'Prochain cours ' + nextLabel(st)) + '</strong>' +
      '<span>' + DAYS_TXT.charAt(0).toUpperCase() + DAYS_TXT.slice(1) + ' · ' + SLOT + '</span></span>' + icon('arrow', 'lv-b-go') + '</a>';
}

export function isLiveNow() { return LIVE.open && liveStatus().live; }
export function liveOpen() { return !!LIVE.open; }

// until the live lessons start: say so plainly, and what to use meanwhile
function soonView() {
  const next = [
    ['sparkles', 'Le Prof IA', 'Pose ta question sur un chapitre à toute heure : le bouton « Prof IA » en bas de chaque page.', '#/livre/boite'],
    ['exam', 'Les examens corrigés', 'Les vrais sujets des régions, en 2 h, avec une note sur 20.', '#/examen'],
    ['timer', 'Le devoir surveillé', 'Le contrôle de ta classe, sur les chapitres que tu as vus.', '#/devoir'],
    ['pen', 'La production écrite', 'Un tutoriel pour chaque type de texte, puis ta copie notée.', '#/ecrit']
  ].map(function (n, i) {
    return '<a class="lv-soon-n" href="' + n[3] + '" style="--i:' + i + '"><span class="lv-how-ico">' + icon(n[0]) + '</span><b>' + n[1] + '</b><span>' + n[2] + '</span></a>';
  }).join('');
  return {
    title: 'Cours en direct',
    html: view([
      '<section class="lv-hero lv-soon"><span class="lv-orb o1"></span><span class="lv-orb o2"></span>' +
        '<div class="lv-hero-text"><span class="kicker">' + icon('video') + ' Cours en direct</span>' +
          '<span class="lv-pill"><i></i>Pas encore disponible</span>' +
          '<h1>Les cours en direct arrivent bientôt</h1>' +
          '<p class="lv-when">Pour le moment, il n’y a pas de cours en direct sur Miftah. Dès qu’un professeur ouvrira les séances, tu les verras ici et sur la page d’accueil.</p>' +
          (showAr() ? '<p class="ar" dir="rtl" lang="ar">الحصص المباشرة غير متوفرة حاليا على مفتاح. ستظهر هنا عندما يفتحها أستاذ.</p>' : '') +
        '</div>' +
        '<svg class="lv-art" viewBox="0 0 160 130" aria-hidden="true"><rect x="10" y="12" width="140" height="88" rx="12" fill="#ffffff" opacity=".12"/>' +
          '<rect x="18" y="20" width="124" height="72" rx="8" fill="#0f2a4d"/><circle class="lv-play" cx="80" cy="56" r="16" fill="none" stroke="#ffd47a" stroke-width="3"/>' +
          '<path d="M80 47v10l6 4" stroke="#ffd47a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<path d="M60 100l-8 18h56l-8-18" fill="#ffffff" opacity=".12"/></svg>' +
      '</section>',
      section('enattendant', 'compass', 'En attendant, pour travailler avec un « prof »'),
      '<div class="lv-soon-grid">' + next + '</div>',
      '<p class="center"><button type="button" class="btn btn-ghost" data-fb="idee">' + icon('megaphone') + ' Dis-nous ce que tu attends des cours en direct</button></p>'
    ])
  };
}

// ---------------------------------------------------------------- student page
export function liveView() {
  if (!LIVE.open) return soonView();
  const st = liveStatus();
  const week = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
    const on = LIVE.days.indexOf(d) !== -1;
    const cls = (on ? ' on' : '') + (d === st.today ? ' today' : '') + (!st.live && d === st.nextDow ? ' next' : '') + (st.live && d === st.today ? ' live' : '');
    return '<li class="lv-day' + cls + '"><b>' + DAY_FR[d].slice(0, 3) + '</b>' + (on ? '<span>' + hhmm(LIVE.start) + '</span>' : '<span>–</span>') +
      (d === st.today ? '<small>Aujourd’hui</small>' : '') + '</li>';
  }).join('');

  const how = [
    ['board', 'Le professeur explique', 'Une leçon du programme ou un chapitre de l’œuvre, avec des exemples.'],
    ['message', 'Tu poses tes questions', 'Écris ta question pendant le cours, le professeur y répond en direct.'],
    ['pen', 'On s’entraîne ensemble', 'Une question d’examen ou une production écrite corrigée en classe.']
  ].map(function (h) {
    return '<li class="lv-how"><span class="lv-how-ico">' + icon(h[0]) + '</span><b>' + h[1] + '</b><span>' + h[2] + '</span></li>';
  }).join('');

  return {
    title: 'Cours en direct',
    html: view([
      '<section class="lv-hero" id="lv-hero"><span class="lv-orb o1"></span><span class="lv-orb o2"></span>' +
        '<div class="lv-hero-text"><span class="kicker">' + icon('video') + ' Cours en direct · avec un professeur</span>' +
          '<div id="lv-live">' + heroInner(st) + '</div>' +
          '<p class="lv-when">' + icon('calendar') + ' Chaque ' + DAYS_TXT + ' · ' + SLOT + ' <span>(heure du Maroc)</span></p>' +
          (showAr() ? '<p class="ar" dir="rtl" lang="ar">حصص مباشرة مع الأستاذ أيام ' + LIVE.days.map(function (d) { return DAY_AR[d]; }).join(' و') + ' من العاشرة ليلا إلى الحادية عشرة والنصف.</p>' : '') +
          '<a class="btn btn-gold btn-lg" href="#salle" data-action="jump">' + icon('play') + ' ' + (st.live ? 'Rejoindre la salle' : 'Voir la salle') + '</a>' +
        '</div>' +
        '<svg class="lv-art" viewBox="0 0 160 130" aria-hidden="true"><rect x="10" y="12" width="140" height="88" rx="12" fill="#ffffff" opacity=".12"/>' +
          '<rect x="18" y="20" width="124" height="72" rx="8" fill="#0f2a4d"/><path class="lv-play" d="M72 42v28l24-14z" fill="#ffd47a"/>' +
          '<path class="lv-wave w1" d="M112 34a14 14 0 0 1 0 20" stroke="#ffd47a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<path class="lv-wave w2" d="M118 28a22 22 0 0 1 0 32" stroke="#ffd47a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
          '<path d="M60 100l-8 18h56l-8-18" fill="#ffffff" opacity=".12"/></svg>' +
      '</section>',
      section('semaine', 'calendar', 'Cette semaine'),
      '<ol class="lv-week">' + week + '</ol>',
      section('salle', 'video', 'La salle de classe', 'Le cours s’affiche ici à ' + hhmm(LIVE.start) + '.'),
      '<div class="lv-room"><div class="lv-stage"><div class="lv-stage-in">' + icon('video') +
          '<strong>' + (st.live ? 'Le professeur va ouvrir la salle' : 'La salle ouvre ' + nextLabel(st)) + '</strong>' +
          '<span>Garde cette page ouverte : la vidéo du professeur apparaîtra ici.</span></div>' +
          '<span class="lv-tag">' + icon('lock') + ' Bientôt disponible</span></div>' +
        '<div class="lv-chat"><div class="lv-chat-h">' + icon('message') + ' Questions au professeur</div>' +
          '<p class="lv-chat-empty">Pendant le direct, tes questions et les réponses du professeur s’affichent ici.</p>' +
          '<div class="lv-chat-in"><input type="text" disabled placeholder="Ta question (pendant le cours)" aria-label="Ta question"><button type="button" disabled aria-label="Envoyer">' + icon('send') + '</button></div></div></div>',
      '<div id="lv-sessions"></div>',
      section('deroule', 'list', 'Comment se passe un cours'),
      '<ol class="lv-hows">' + how + '</ol>',
      '<div class="card lv-prep">' + icon('cap') + '<div><b>Prépare la prochaine séance</b><p>Relis la leçon du jour dans les cours pour profiter du direct.</p></div><a class="btn btn-ghost btn-sm" href="#/cours">Les cours ›</a></div>',
      '<a class="lv-prof-link" href="#/prof">' + icon('shield') + '<span><b>Vous êtes professeur ?</b> Entrer dans l’espace professeur</span>' + icon('arrow') + '</a>'
    ]),
    after: function () { tickLive(); liveSessions(document.getElementById('lv-sessions')); }
  };
}

let liveTimer = null;
function tickLive() {
  clearInterval(liveTimer);
  liveTimer = setInterval(function () {
    const box = document.getElementById('lv-live');
    if (!box) { clearInterval(liveTimer); liveTimer = null; return; }
    box.innerHTML = heroInner(liveStatus());
  }, 30000);
}


