// #/design — the living style guide: every token and the main components, in the current theme.
// Open to anyone (no student data), not linked in the menus. Check a change here at 360px and on a laptop,
// in light and in dark, before it reaches the pages.
import { icon, iconNames } from './icons.js';
import { view } from './ui.js';

const BRAND = [
  ['--brand-blue', '#1d4e89', 'Bleu Miftah'], ['--brand-blue-2', '#2a6bb5', 'Bleu clair'], ['--brand-navy', '#173c69', 'Bleu nuit'],
  ['--brand-gold', '#e9a23b', 'Or'], ['--brand-orange', '#d9643a', 'Orange'], ['--brand-green', '#23845a', 'Vert'],
  ['--brand-red', '#c0392b', 'Rouge'], ['--brand-plum', '#5b3f8c', 'Prune'], ['--brand-ink', '#1f2933', 'Encre']
];
const THEME = [
  ['--bg', 'Fond'], ['--surface', 'Carte'], ['--surface-2', 'Carte 2'], ['--line', 'Trait'], ['--ink', 'Texte'], ['--muted', 'Texte doux'],
  ['--primary', 'Principal'], ['--primary-soft', 'Principal doux'], ['--accent', 'Accent'], ['--accent-soft', 'Accent doux'],
  ['--gold-soft', 'Or doux'], ['--green', 'Succès'], ['--green-soft', 'Succès doux'], ['--red', 'Erreur'], ['--red-soft', 'Erreur doux'], ['--plum', 'Prune']
];
const TYPE = [
  ['--t-5xl', 2.4], ['--t-4xl', 1.9], ['--t-3xl', 1.7], ['--t-2xl', 1.5], ['--t-xl', 1.3], ['--t-lg-plus', 1.15], ['--t-lg', 1.1],
  ['--t-md-plus', 1.05], ['--t-md', 1], ['--t-md-minus', .95], ['--t-sm-plus', .9], ['--t-sm', .85], ['--t-xs', .78], ['--t-2xs', .7], ['--t-3xs', .62]
];
const RADII = [['--r-xs', '8px'], ['--r-sm', '12px'], ['--r-md', '16px'], ['--radius', '18px'], ['--r-lg', '20px'], ['--r-xl', '24px'], ['--r-pill', 'pilule']];
const ELEV = [['--e-1', 'Carte'], ['--e-2', 'Soulevée'], ['--e-3', 'Flottante'], ['--e-press', 'Bord 3D']];
const SPACE = ['--sp-1', '--sp-2', '--sp-3', '--sp-4', '--sp-5', '--sp-6', '--sp-8', '--sp-10'];
const MOTION = [['--ease-out', 'Sortie douce : entrées, glissements'], ['--ease-spring', 'Ressort : réponses, badges'], ['--ease-soft', 'Très doux : grands blocs']];
const RULES = [
  'Couleurs : un jeton (var(--…)), jamais une couleur écrite à la main. Une couleur de thème a sa version sombre.',
  'Texte : une taille de l’échelle --t-*, en em (le réglage « taille du texte » continue de marcher).',
  'Animation : seulement transform et opacity, durées --dur-*, courbes --ease-*. Toujours respecter le réglage Animations et prefers-reduced-motion.',
  'Vieux téléphones : pas de ?. ni de ??, pas de gap en flex, pas de flou (filter: blur).',
  'Toucher : 44 px minimum pour tout ce qui se touche. Contraste du texte : 4,5:1 au moins.',
  'Icônes : icon(nom), jamais d’emoji. Tout texte tapé passe par esc().'
];

function sw(name, label, value) {
  return '<div class="dz-sw"><span class="dz-chip" style="background:var(' + name + ')"></span><b>' + label + '</b><code>' + name + '</code>' +
    '<small data-dz-val="' + name + '">' + (value || '') + '</small></div>';
}
function block(title, body) { return '<section class="card dz-block"><h2 class="dz-h">' + title + '</h2>' + body + '</section>'; }

export function designView() {
  const brand = '<div class="dz-grid">' + BRAND.map(function (c) { return sw(c[0], c[2], c[1]); }).join('') + '</div>';
  const theme = '<p class="dz-note">Ces couleurs changent avec le thème : bascule en clair ou en sombre pour comparer.</p>' +
    '<div class="dz-grid">' + THEME.map(function (c) { return sw(c[0], c[1]); }).join('') + '</div>';
  const type = '<div class="dz-type">' + TYPE.map(function (t) {
    return '<div class="dz-trow"><code>' + t[0] + ' · ' + t[1] + 'em</code><span style="font-size:var(' + t[0] + ')">La clé de ton examen</span></div>';
  }).join('') + '</div>' +
    '<div class="dz-fonts"><p class="dz-f1">Titre — La Boîte à merveilles</p><p class="dz-f2">Texte courant — Le narrateur se souvient de son enfance à Fès.</p>' +
    '<p class="dz-f3" lang="ar" dir="rtl">مفتاح النجاح في الامتحان الجهوي</p></div>';
  const shape = '<div class="dz-row">' + RADII.map(function (r) {
    return '<div class="dz-shape"><span style="border-radius:var(' + r[0] + ')"></span><code>' + r[0] + '</code><small>' + r[1] + '</small></div>';
  }).join('') + '</div><div class="dz-row">' + ELEV.map(function (e) {
    return '<div class="dz-shape"><span class="dz-elev" style="box-shadow:var(' + e[0] + ')"></span><code>' + e[0] + '</code><small>' + e[1] + '</small></div>';
  }).join('') + '</div><div class="dz-space">' + SPACE.map(function (s) {
    return '<div><i style="width:var(' + s + ')"></i><code>' + s + '</code></div>';
  }).join('') + '</div>';
  const motion = '<div class="dz-motion">' + MOTION.map(function (m) {
    return '<div class="dz-track"><span class="dz-ball" style="transition-timing-function:var(' + m[0] + ')"></span><code>' + m[0] + '</code><small>' + m[1] + '</small></div>';
  }).join('') + '</div><button type="button" class="btn btn-soft btn-sm" id="dz-play">' + icon('play') + ' Jouer les courbes</button>';
  const buttons = '<div class="dz-row dz-btns">' +
    '<button type="button" class="btn">Principal</button><button type="button" class="btn btn-gold">Or</button>' +
    '<button type="button" class="btn btn-accent">Accent</button><button type="button" class="btn btn-soft">Doux</button>' +
    '<button type="button" class="btn btn-ghost">Fantôme</button><button type="button" class="btn btn-danger">Danger</button>' +
    '<button type="button" class="btn btn-sm">Petit</button><button type="button" class="btn" disabled>Désactivé</button></div>' +
    '<div class="dz-row"><span class="chip">Puce</span><span class="chip chip-blue">Bleue</span><span class="chip chip-gold">Or</span></div>' +
    '<p class="notice">' + icon('bulb') + ' Une remarque : ce bloc sert aux astuces et aux avertissements doux.</p>';
  const quiz = '<div class="dz-cols"><div><p class="dz-sub">Quiz de chapitre</p>' +
    '<button type="button" class="opt" disabled><span class="opt-k">A</span><span class="opt-t">Une option</span></button>' +
    '<button type="button" class="opt correct" disabled><span class="opt-k">B</span><span class="opt-t">La bonne réponse</span></button>' +
    '<button type="button" class="opt wrong" disabled><span class="opt-k">C</span><span class="opt-t">La réponse choisie, fausse</span></button>' +
    '<div class="why">Pas tout à fait. L’explication arrive ici, sous la question.</div></div>' +
    '<div><p class="dz-sub">Jeu de mots</p><div class="wg-opts long">' +
    '<button type="button" class="wg-opt" style="--k:0"><span class="k"><b>1</b></span><span class="t">Une option</span></button>' +
    '<button type="button" class="wg-opt sel" style="--k:1"><span class="k"><b>2</b></span><span class="t">Choisie</span></button>' +
    '<button type="button" class="wg-opt right" disabled style="--k:2"><span class="k">' + icon('check') + '</span><span class="t">Juste</span></button>' +
    '<button type="button" class="wg-opt wrong" disabled style="--k:3"><span class="k">' + icon('close') + '</span><span class="t">Fausse</span></button>' +
    '</div></div></div>' +
    '<div class="dz-cols dz-fbs"><div class="wg-fb ok"><div class="wg-fb-row"><span class="wg-fb-badge"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7.5 7.5L37.5 19"/></svg></span>' +
    '<div class="wg-fb-text"><strong class="wg-fb-title">Bravo !</strong><span class="wg-fb-sub">+10 XP</span></div></div></div>' +
    '<div class="wg-fb ko"><div class="wg-fb-row"><span class="wg-fb-badge"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M18 18l16 16M34 18L18 34"/></svg></span>' +
    '<div class="wg-fb-text"><strong class="wg-fb-title">Pas tout à fait…</strong><span class="wg-fb-sub">La bonne réponse :</span></div></div></div></div>';
  const icons = '<div class="dz-icons">' + iconNames().sort().map(function (n) {
    return '<div class="dz-ico">' + icon(n) + '<code>' + n + '</code></div>';
  }).join('') + '</div>';
  return {
    title: 'Design',
    html: view([
      '<section class="card dz-head"><p class="dz-kick">' + icon('layers') + ' Système de design</p><h1>Le guide de Miftah</h1>' +
        '<p>Les jetons (couleurs, texte, coins, ombres, mouvement) et les composants, dans le thème actuel. Tout nouveau bloc part de là.</p>' +
        '<div class="seg dz-theme" role="group" aria-label="Thème de l’aperçu"><button type="button" data-dz-theme="light">' + icon('sun') + ' Clair</button>' +
        '<button type="button" data-dz-theme="dark">' + icon('moon') + ' Sombre</button></div></section>',
      block('Couleurs de la marque', '<p class="dz-note">Les mêmes en clair et en sombre.</p>' + brand),
      block('Couleurs du thème', theme),
      block('Texte', type),
      block('Coins, ombres, espaces', shape),
      block('Mouvement', motion),
      block('Boutons, puces, remarques', buttons),
      block('Réponses et corrections', quiz),
      block('Icônes (' + iconNames().length + ')', icons),
      block('Les règles', '<ul class="dz-rules">' + RULES.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>')
    ]),
    after: function () {
      const root = document.getElementById('app') || document;
      function values() {
        const cs = getComputedStyle(document.documentElement);
        const els = root.querySelectorAll('[data-dz-val]');
        for (let i = 0; i < els.length; i++) els[i].textContent = cs.getPropertyValue(els[i].getAttribute('data-dz-val')).trim();
        const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const bs = root.querySelectorAll('[data-dz-theme]');
        for (let j = 0; j < bs.length; j++) bs[j].classList.toggle('on', bs[j].getAttribute('data-dz-theme') === cur);
      }
      values();
      const tb = root.querySelectorAll('[data-dz-theme]');
      for (let i = 0; i < tb.length; i++) tb[i].addEventListener('click', function () {
        // preview only: the saved setting is applied again on the next page
        document.documentElement.setAttribute('data-theme', this.getAttribute('data-dz-theme'));
        values();
      });
      const play = document.getElementById('dz-play');
      if (play) play.addEventListener('click', function () {
        const balls = root.querySelectorAll('.dz-ball');
        for (let i = 0; i < balls.length; i++) balls[i].classList.toggle('go');
      });
    }
  };
}
