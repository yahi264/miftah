// The map of the characters of each work (book page): who is related to whom, and how.
// Touching a character lights up their links and shows their card. Our own words, from the characters' cards in books.js.
import { esc } from './ui.js';
import { icon } from './icons.js';
import * as store from './store.js';

// When each character comes into the story: the first chapter (part) whose list of characters or summary names
// them, in Miftah's own chapter data. A link shows once both characters are there (the slider under the map).
const ALIAS = {
  boite: { sm: 'Sidi Mohammed', lz: 'Zoubida', sa: 'Abdeslam', ch: 'Chouafa', ar: 'Arafi', fb: 'Bziouya', la: 'Aïcha', ml: 'Moulay Larbi',
    sl: 'Salama', fq: 'fqih', ra: 'Rahma', dr: 'Driss', zi: 'Zineb' },
  'dernier-jour': { co: 'condamné', ma: 'Marie', me: 'mère|femme|épouse', pe: 'Pepa', pr: 'prêtre|aumônier', hu: 'huissier',
    ge: 'geôlier|guichetier|directeur|gardien', bo: 'bourreau|exécuteur', fo: 'foule|peuple', fr: 'friauche', gd: 'gendarme' },
  antigone: { an: 'Antigone', cr: 'Créon', is: 'Ismène', no: 'Nourrice', he: 'Hémon', eu: 'Eurydice', ep: 'Étéocle|Polynice',
    ga: 'garde', ms: 'Messager', pa: 'page', ch: 'Prologue|Chœur' }
};
function firstSeen(b, id) {
  const a = ALIAS[b.id] && ALIAS[b.id][id];
  if (!a || !b.chapters) return 1;
  const re = new RegExp(a, 'i');
  for (let i = 0; i < b.chapters.length; i++) {
    const c = b.chapters[i];
    if ((c.personnages || []).some(function (p) { return re.test(p); }) || re.test([].concat(c.resume || []).join(' '))) return c.n;
  }
  return 1;
}

// for the game « Qui suis-je ? » (games.js): each character of a work with its first chapter and its links
export function charFacts(b) {
  const m = MAPS[b.id];
  if (!m) return [];
  const name = {};
  m.nodes.forEach(function (x) { name[x[0]] = x[1]; });
  return m.nodes.map(function (x) {
    return { id: x[0], name: x[1], first: firstSeen(b, x[0]), links: m.links.filter(function (l) { return l[0] === x[0] || l[1] === x[0]; }).map(function (l) {
      const src = l[0] === x[0];
      return { other: name[src ? l[1] : l[0]], otherId: src ? l[1] : l[0], kind: l[2], label: l[3], src: src };
    }) };
  });
}

const KINDS = {
  famille: ['Famille', '#2a6bb5'],
  amour: ['Amour, amitié', '#23845a'],
  conflit: ['Conflit', '#d14b3d'],
  pouvoir: ['Autorité', '#7a4fb5'],
  lien: ['Autre lien', '#c98a1e']
};

// nodes: [id, name in books.js, label, x, y, main?]; links: [a, b, kind, words]
const MAPS = {
  boite: {
    nodes: [
      ['sm', 'Sidi Mohammed', 'Sidi Mohammed', 200, 175, 1], ['lz', 'Lalla Zoubida', 'Lalla Zoubida', 110, 95], ['sa', 'Sidi Abdeslam', 'Sidi Abdeslam', 290, 95],
      ['ch', 'La Chouafa', 'La Chouafa', 205, 35], ['ar', 'Si El Arafi', 'Si El Arafi', 80, 25], ['fb', 'Fatma Bziouya', 'Fatma Bziouya', 40, 150],
      ['la', 'Lalla Aïcha', 'Lalla Aïcha', 70, 225], ['ml', 'Moulay Larbi', 'Moulay Larbi', 55, 315], ['sl', 'Salama', 'Salama', 150, 300],
      ['fq', 'Le fqih', 'Le fqih', 230, 300], ['ra', 'Rahma', 'Rahma', 330, 215], ['dr', 'Driss El Aouad', 'Driss El Aouad', 345, 135], ['zi', 'Zineb', 'Zineb', 330, 310]
    ],
    links: [
      ['lz', 'sm', 'famille', 'sa mère'], ['sa', 'sm', 'famille', 'son père'], ['lz', 'sa', 'famille', 'mari et femme'],
      ['lz', 'la', 'amour', 'meilleures amies'], ['la', 'ml', 'famille', 'mari et femme'], ['sl', 'ml', 'lien', 'annonce son divorce'],
      ['ra', 'zi', 'famille', 'sa mère'], ['ra', 'dr', 'famille', 'mari et femme'], ['dr', 'sa', 'amour', 'amis'],
      ['lz', 'ra', 'conflit', 'dispute, puis réconciliation'], ['fq', 'sm', 'pouvoir', 'son maître au Msid'],
      ['ch', 'lz', 'lien', 'voisines'], ['fb', 'lz', 'lien', 'voisines du même étage'], ['ar', 'lz', 'lien', 'elle le consulte'],
      ['zi', 'sm', 'lien', 'enfants de la maison']
    ]
  },
  'dernier-jour': {
    ring: true,
    nodes: [
      ['co', 'Le condamné', 'Le condamné', 200, 180, 1], ['ma', 'Marie', 'Marie'], ['me', 'Sa mère et sa femme', 'Mère et épouse'], ['pe', 'Pepa', 'Pepa'],
      ['pr', 'Le prêtre (l’aumônier)', 'Le prêtre'], ['hu', 'L’huissier', 'L’huissier'], ['ge', 'Les geôliers et le directeur', 'Les geôliers'],
      ['bo', 'Le bourreau', 'Le bourreau'], ['fo', 'La foule', 'La foule'], ['fr', 'Le friauche', 'Le friauche'], ['gd', 'Le gendarme', 'Le gendarme']
    ],
    links: [
      ['ma', 'co', 'famille', 'sa fille, qui ne le reconnaît pas'], ['me', 'co', 'famille', 'sa mère et sa femme'], ['pe', 'co', 'amour', 'son amour d’enfance'],
      ['pr', 'co', 'lien', 'des paroles toutes faites'], ['hu', 'co', 'pouvoir', 'lit le rejet du pourvoi'], ['ge', 'co', 'pouvoir', 'le gardent, indifférents'],
      ['bo', 'co', 'conflit', 'va l’exécuter'], ['fo', 'co', 'conflit', 'vient le voir mourir'], ['fr', 'co', 'conflit', 'lui prend sa redingote'],
      ['gd', 'co', 'lien', 'veut des numéros de loterie']
    ]
  },
  antigone: {
    nodes: [
      ['an', 'Antigone', 'Antigone', 130, 175, 1], ['cr', 'Créon', 'Créon', 275, 175, 1], ['is', 'Ismène', 'Ismène', 45, 95], ['no', 'La Nourrice', 'La Nourrice', 45, 255],
      ['he', 'Hémon', 'Hémon', 200, 70], ['eu', 'Eurydice', 'Eurydice', 330, 70], ['ep', 'Étéocle et Polynice', 'Étéocle, Polynice', 110, 305],
      ['ga', 'Les gardes', 'Les gardes', 345, 260], ['ms', 'Le Messager', 'Le Messager', 355, 160], ['pa', 'Le page', 'Le page', 270, 320],
      ['ch', 'Le Prologue et le Chœur', 'Prologue, Chœur', 195, 255]
    ],
    links: [
      ['an', 'cr', 'conflit', 'oncle et nièce : l’affrontement'], ['an', 'is', 'famille', 'sœurs'], ['an', 'he', 'amour', 'fiancés'],
      ['he', 'cr', 'famille', 'fils, qui se révolte'], ['cr', 'eu', 'famille', 'mari et femme'], ['eu', 'he', 'famille', 'sa mère'],
      ['no', 'an', 'amour', 'l’a élevée'], ['no', 'is', 'amour', 'l’a élevée'], ['ep', 'an', 'famille', 'ses frères morts'], ['ep', 'cr', 'conflit', 'un seul est enterré'],
      ['ga', 'cr', 'pouvoir', 'lui obéissent'], ['ga', 'an', 'conflit', 'l’arrêtent'], ['ms', 'cr', 'lien', 'annonce les morts'], ['pa', 'cr', 'pouvoir', 'à son service'],
      ['ch', 'an', 'lien', 'présente et commente'], ['ch', 'cr', 'lien', 'présente et commente']
    ]
  }
};

function placed(m) {
  if (!m.ring) return m.nodes;
  const others = m.nodes.slice(1), n = others.length;
  return [m.nodes[0]].concat(others.map(function (x, i) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [x[0], x[1], x[2], Math.round(200 + 150 * Math.cos(a)), Math.round(180 + 130 * Math.sin(a))];
  }));
}

export function hasCharMap(bookId) { return !!MAPS[bookId]; }

export function charMap(b) {
  const m = MAPS[b.id];
  if (!m) return '';
  const nodes = placed(m), at = {}, from = {};
  nodes.forEach(function (n) { at[n[0]] = n; from[n[0]] = firstSeen(b, n[0]); });
  const lines = m.links.map(function (l, i) {
    const a = at[l[0]], z = at[l[1]], f = Math.max(from[l[0]], from[l[1]]);
    return '<line class="cm-l" data-from="' + f + '" data-a="' + l[0] + '" data-b="' + l[1] + '" x1="' + a[3] + '" y1="' + a[4] + '" x2="' + z[3] + '" y2="' + z[4] + '" stroke="' + KINDS[l[2]][1] + '"' +
      (l[2] === 'lien' ? ' stroke-dasharray="5 5"' : '') + '/>' +
      '<text class="cm-lt" data-from="' + f + '" data-a="' + l[0] + '" data-b="' + l[1] + '" x="' + Math.round((a[3] + z[3]) / 2) + '" y="' + Math.round((a[4] + z[4]) / 2) + '" fill="' + KINDS[l[2]][1] + '">' + esc(l[3]) + '</text>';
  }).join('');
  const dots = nodes.map(function (n) {
    const r = n[5] ? 24 : 17, ini = n[2].replace(/^(Le |La |Les |L’|Si |Sidi |Lalla |Moulay )/, '').charAt(0);
    return '<g class="cm-n' + (n[5] ? ' main' : '') + '" data-from="' + from[n[0]] + '" data-cm="' + n[0] + '" tabindex="0" role="button" aria-label="' + esc(n[2]) + '" transform="translate(' + n[3] + ' ' + n[4] + ')">' +
      '<circle r="' + (r + 8) + '" class="cm-hit"/><circle r="' + r + '" class="cm-c"/><text class="cm-i" y="5">' + esc(ini) + '</text>' +
      '<text class="cm-t" y="' + (r + 15) + '">' + esc(n[2]) + '</text></g>';
  }).join('');
  const legend = Object.keys(KINDS).map(function (k) {
    return '<span><i style="background:' + KINDS[k][1] + '"></i>' + KINDS[k][0] + '</span>';
  }).join('');
  return '<div class="card cm-card" id="charmap" data-book="' + b.id + '" style="--c:' + b.color + '">' +
    '<div class="cm-head">' + icon('network') + '<span><b>La carte des personnages</b><small>Touche un personnage pour voir ses liens.</small></span></div>' +
    '<svg class="cm-svg" viewBox="0 0 400 365" role="group" aria-label="Carte des personnages">' + lines + dots + '</svg>' +
    timeline(b) +
    '<div class="cm-legend">' + legend + '</div><div class="cm-info" id="cm-info" aria-live="polite"></div></div>';
}

// the slider: see the characters and their links appear chapter after chapter
function timeline(b) {
  const total = (b.chapters || []).length;
  if (total < 2) return '';
  const last = store.last();
  const mine = last && last.book === b.id ? last.ch : 0;
  return '<div class="cm-time">' +
    '<button type="button" class="cm-play" id="cm-play" aria-label="Voir les personnages arriver, chapitre après chapitre">' + icon('play') + '</button>' +
    '<span class="cm-range"><input type="range" id="cm-range" min="1" max="' + total + '" step="1" value="' + total + '" aria-label="' + b.unitLabel + ' affiché">' +
    '<span class="cm-ch" id="cm-ch" aria-live="polite">Toute l’œuvre</span></span>' +
    (mine ? '<button type="button" class="btn btn-ghost btn-sm cm-mine" id="cm-mine" data-n="' + mine + '">Jusqu’à mon ' + b.unitLabel.toLowerCase() + ' (' + mine + ')</button>' : '') +
    '</div>';
}
function showUntil(box, b, n) {
  const total = b.chapters.length;
  const els = box.querySelectorAll('[data-from]');
  for (let i = 0; i < els.length; i++) {
    const f = +els[i].getAttribute('data-from');
    els[i].classList.toggle('later', f > n);
    els[i].classList.toggle('fresh', f === n && n < total);
  }
  const c = b.chapters[n - 1];
  const lab = box.querySelector('#cm-ch');
  if (lab) lab.textContent = n >= total ? 'Toute l’œuvre' : b.unitLabel + ' ' + n + ' · ' + (c ? c.title : '');
  const r = box.querySelector('#cm-range');
  if (r) { r.value = n; r.style.setProperty('--p', ((n - 1) / Math.max(1, total - 1) * 100).toFixed(1) + '%'); }
}

// after the page is painted: select the main character and listen to touches
export function bindCharMap(root, b) {
  const box = root.querySelector('#charmap');
  if (!box) return;
  const m = MAPS[b.id], nodes = placed(m), byId = {};
  nodes.forEach(function (n) { byId[n[0]] = n; });
  const person = function (name) { return (b.personnages || []).filter(function (p) { return p.nom === name; })[0]; };
  let picked = nodes[0][0];
  function seenAt(cid) { const g = box.querySelector('[data-cm="' + cid + '"]'); return g ? +g.getAttribute('data-from') : 1; }
  function select(id) {
    const rg = box.querySelector('#cm-range'), upto = rg ? +rg.value : 1e9;
    // a character not yet in the story: back to the main one
    if (seenAt(id) > upto) id = nodes[0][0];
    picked = id;
    const all = box.querySelectorAll('.cm-n');
    for (let i = 0; i < all.length; i++) all[i].classList.remove('on', 'near');
    const ls = box.querySelectorAll('.cm-l, .cm-lt');
    for (let i = 0; i < ls.length; i++) {
      const on = ls[i].getAttribute('data-a') === id || ls[i].getAttribute('data-b') === id;
      ls[i].classList.toggle('on', on);
      if (on) {
        const other = ls[i].getAttribute('data-a') === id ? ls[i].getAttribute('data-b') : ls[i].getAttribute('data-a');
        const g = box.querySelector('[data-cm="' + other + '"]'); if (g) g.classList.add('near');
      }
    }
    box.classList.add('picked');
    // many links: the labels would overlap, the card below lists them
    box.classList.toggle('many', m.links.filter(function (l) { return l[0] === id || l[1] === id; }).length > 4);
    const g = box.querySelector('[data-cm="' + id + '"]'); if (g) g.classList.add('on');
    const n = byId[id], p = person(n[1]);
    const mineL = m.links.filter(function (l) { return l[0] === id || l[1] === id; });
    // only the links already in the story at the chapter shown by the slider
    const now = mineL.filter(function (l) { return Math.max(seenAt(l[0]), seenAt(l[1])) <= upto; });
    const later = mineL.length - now.length;
    const rel = now.map(function (l) {
      const other = byId[l[0] === id ? l[1] : l[0]];
      return '<li><i style="background:' + KINDS[l[2]][1] + '"></i><b>' + esc(other[2]) + '</b> : ' + esc(l[3]) + '</li>';
    }).join('');
    box.querySelector('#cm-info').innerHTML = '<h3>' + esc(n[2]) + (p && p.ar ? ' <span class="ar-inline" lang="ar">' + esc(p.ar) + '</span>' : '') + '</h3>' +
      (p ? '<p class="small">' + p.role + '</p>' : '') + (rel ? '<ul class="cm-rel">' + rel + '</ul>' : '') +
      (later ? '<p class="small muted">' + icon('clock') + ' ' + later + ' autre' + (later > 1 ? 's liens arrivent' : ' lien arrive') + ' plus loin dans l’œuvre.</p>' : '');
  }
  box.addEventListener('click', function (ev) {
    const g = ev.target.closest('[data-cm]');
    if (g) select(g.getAttribute('data-cm'));
  });
  // the slider and the « play » button
  const range = box.querySelector('#cm-range'), play = box.querySelector('#cm-play'), mine = box.querySelector('#cm-mine');
  let timer = null;
  function stop() { if (timer) { clearInterval(timer); timer = null; } if (play) { play.classList.remove('on'); play.innerHTML = icon('play'); } }
  if (range) {
    range.addEventListener('input', function () { stop(); showUntil(box, b, +range.value); select(picked); });
    showUntil(box, b, +range.value);
  }
  if (mine) mine.addEventListener('click', function () { stop(); showUntil(box, b, +mine.getAttribute('data-n')); select(picked); });
  if (play) play.addEventListener('click', function () {
    if (timer) { stop(); return; }
    const total = b.chapters.length;
    let n = 1;
    play.classList.add('on'); play.innerHTML = icon('pause');
    showUntil(box, b, n);
    select(picked);
    timer = setInterval(function () {
      if (!document.body.contains(box)) { stop(); return; }
      n++;
      showUntil(box, b, n);
      select(picked);
      if (n >= total) stop();
    }, Math.max(260, Math.round(12000 / total)));
  });
  box.addEventListener('keydown', function (ev) {
    const g = ev.target.closest('[data-cm]');
    if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); select(g.getAttribute('data-cm')); }
  });
  select(nodes[0][0]);
}
