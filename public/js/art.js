// Hand-drawn SVG illustrations (light: no images to download, sharp on every screen).
// Animated parts use CSS classes defined in style.css (.sway, .fly, .glow, .twinkle).

const ARCH = 'M8 90 V40 a32 32 0 0 1 64 0 V90 Z';

// ------------------------------------------------------------------ hero: a street of the Fès medina
export const HERO_STREET =
'<svg class="art hero-street" viewBox="0 0 400 230" role="img" aria-label="Une ruelle de la médina de Fès au coucher du soleil">' +
'<defs>' +
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173c69"/><stop offset=".55" stop-color="#c8553d"/><stop offset="1" stop-color="#f2a541"/></linearGradient>' +
  '<radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1c9"/><stop offset=".6" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
  '<pattern id="zl" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 0l3 5 5 3-5 3-3 5-3-5-5-3 5-3z" fill="#1d4e89" opacity=".35"/></pattern>' +
'</defs>' +
'<rect width="400" height="230" fill="url(#sky)"/>' +
'<circle class="glow" cx="200" cy="150" r="70" fill="url(#sun)"/>' +
'<g class="twinkle-all" fill="#fff"><circle cx="40" cy="22" r="1.4"/><circle cx="120" cy="12" r="1"/><circle cx="300" cy="20" r="1.3"/><circle cx="360" cy="40" r="1"/><circle cx="250" cy="8" r="1"/></g>' +
// distant skyline: domes and minaret
'<g fill="#5b2a3a" opacity=".55">' +
  '<rect x="150" y="96" width="20" height="70"/><rect x="146" y="90" width="28" height="8"/><rect x="154" y="78" width="12" height="12"/><path d="M160 66 l6 12 h-12z"/>' +
  '<path d="M190 166 v-26 a22 22 0 0 1 44 0 v26z"/><path d="M240 166 v-14 a14 14 0 0 1 28 0 v14z"/>' +
  '<rect x="270" y="120" width="60" height="46"/><rect x="100" y="126" width="50" height="40"/>' +
'</g>' +
'<g class="fly"><path d="M70 60 q5 -5 10 0 q5 -5 10 0" stroke="#2b1d2a" stroke-width="2" fill="none"/><path d="M96 48 q4 -4 8 0 q4 -4 8 0" stroke="#2b1d2a" stroke-width="1.6" fill="none"/></g>' +
// left house
'<path d="M0 40 h110 v190 H0z" fill="#e8c39e"/>' +
'<rect x="0" y="34" width="116" height="10" fill="#c8553d"/>' +
'<path d="M26 230 v-64 a26 26 0 0 1 52 0 v64z" fill="#7a2e2e"/><path d="M32 230 v-62 a20 20 0 0 1 40 0 v62z" fill="#a8432f"/>' +
'<circle cx="64" cy="200" r="2.5" fill="#f2a541"/>' +
'<rect x="20" y="70" width="28" height="34" rx="3" fill="#1d4e89"/><path d="M20 79h28M20 88h28M20 97h28M29 70v34M39 70v34" stroke="#e8c39e" stroke-width="1.5"/>' +
'<rect x="66" y="70" width="28" height="34" rx="3" fill="#1d4e89"/><path d="M66 79h28M66 88h28M66 97h28M75 70v34M85 70v34" stroke="#e8c39e" stroke-width="1.5"/>' +
'<rect x="0" y="120" width="110" height="10" fill="url(#zl)"/>' +
// right house
'<path d="M290 30 h110 v200 H290z" fill="#f3e3cc"/>' +
'<rect x="284" y="24" width="116" height="10" fill="#1d4e89"/>' +
'<path d="M320 230 v-70 a28 28 0 0 1 56 0 v70z" fill="#1d4e89"/><path d="M327 230 v-68 a21 21 0 0 1 42 0 v68z" fill="#2a6bb5"/>' +
'<path d="M327 196h42M348 162v68" stroke="#173c69" stroke-width="2"/>' +
'<rect x="306" y="60" width="30" height="40" rx="15" fill="#c8553d"/><rect x="354" y="60" width="30" height="40" rx="15" fill="#c8553d"/>' +
'<rect x="290" y="112" width="110" height="10" fill="url(#zl)"/>' +
// rope + lanterns
'<path d="M110 52 Q200 86 290 46" stroke="#2b1d2a" stroke-width="1.5" fill="none"/>' +
lantern(150, 66) + lantern(200, 73) + lantern(250, 64) +
// ground
'<path d="M110 230 L150 176 H250 L290 230Z" fill="#d9b48a"/>' +
'<path d="M150 176 H250" stroke="#b98d60" stroke-width="2"/>' +
// the child with his box
'<g class="kid">' +
  '<ellipse cx="200" cy="222" rx="18" ry="3" fill="#000" opacity=".15"/>' +
  '<path d="M188 222 l6 -34 h12 l6 34z" fill="#fbf6ee"/>' +
  '<circle cx="200" cy="181" r="8" fill="#b9825a"/>' +
  '<path d="M191 179 a9 9 0 0 1 18 0 z" fill="#c8553d"/>' +
  '<rect x="192" y="198" width="16" height="11" rx="2" fill="#e9a23b"/><rect x="192" y="198" width="16" height="3" fill="#d9643a"/>' +
  '<path class="twinkle" d="M211 190 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z" fill="#fff"/>' +
'</g>' +
'</svg>';

function lantern(x, y) {
  return '<g class="sway" style="transform-origin:' + x + 'px ' + (y - 10) + 'px">' +
    '<path d="M' + x + ' ' + (y - 10) + ' v6" stroke="#2b1d2a" stroke-width="1.5"/>' +
    '<path d="M' + (x - 7) + ' ' + (y - 2) + ' h14 l-3 -4 h-8z" fill="#7a5a1d"/>' +
    '<path d="M' + (x - 7) + ' ' + (y - 2) + ' q7 22 14 0z" fill="#f2a541"/>' +
    '<path d="M' + (x - 7) + ' ' + (y - 2) + ' q7 22 14 0z" fill="#fff1c9" class="flicker" opacity=".5"/>' +
    '<path d="M' + (x - 3) + ' ' + (y + 9) + ' h6 l-3 4z" fill="#7a5a1d"/></g>';
}

// ------------------------------------------------------------------ Dar Chouafa, interactive cut-away
export const HOUSE =
'<svg class="art house" viewBox="0 0 360 330" role="img" aria-label="Coupe de la maison Dar Chouafa : qui habite à chaque étage">' +
'<defs><pattern id="tile" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#1d4e89"/><path d="M6 0l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#e9a23b"/></pattern></defs>' +
'<rect x="30" y="20" width="300" height="300" rx="6" fill="#e8c39e"/>' +
// terrace parapet
'<path d="M30 20 h300 v18 H30z" fill="#c8553d"/>' +
'<g fill="#c8553d">' + crenels() + '</g>' +
floor(3, 38, 'Terrasse', 'Linge, discussions… et disputes', '#f6e7cf') +
floor(2, 98, '2ᵉ étage', ['Sidi Mohammed et ses parents', 'et la voisine Fatma Bziouya'], '#fde7b5') +
floor(1, 168, '1ᵉʳ étage', 'Driss El Aouad, Rahma et Zineb', '#e3edf9') +
floor(0, 238, 'Rez-de-chaussée', 'La Chouafa, la voyante', '#f5d6cc') +
'<rect x="30" y="306" width="300" height="14" fill="url(#tile)"/>' +
// little symbols
'<g pointer-events="none">' +
  '<rect x="282" y="120" width="22" height="15" rx="2" fill="#e9a23b"/><rect x="282" y="120" width="22" height="4" fill="#d9643a"/>' +
  '<circle cx="292" cy="199" r="9" fill="#2a6bb5"/><circle cx="292" cy="196" r="3.5" fill="#fff"/>' +
  '<path d="M292 258 l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#c8553d"/>' +
  '<path d="M280 70 q12 -14 24 0" stroke="#2a6bb5" stroke-width="2" fill="none"/><path d="M280 70 v-8 M292 66 v-10 M304 70 v-8" stroke="#2a6bb5" stroke-width="2"/>' +
'</g>' +
'</svg>';

function crenels() {
  let s = '';
  for (let x = 30; x < 330; x += 20) s += '<rect x="' + x + '" y="10" width="12" height="12"/>';
  return s;
}

function floor(id, y, label, who, color) {
  const h = id === 3 ? 58 : 68;
  const lines = [].concat(who), x = id < 3 ? 94 : 58, two = lines.length > 1;
  return '<g class="floor" data-action="floor" data-f="' + id + '" tabindex="0" role="button" aria-label="' + label + ' : ' + lines.join(' ') + '" style="--k:' + (3 - id) + '">' +
    '<rect x="42" y="' + (y + 4) + '" width="276" height="' + (h - 8) + '" rx="6" fill="' + color + '" stroke="#b98d60" stroke-width="1.5"/>' +
    (id < 3 ? '<path d="M58 ' + (y + h - 4) + ' v-26 a12 12 0 0 1 24 0 v26z" fill="#7a2e2e" opacity=".85"/>' : '') +
    '<text x="' + x + '" y="' + (y + (two ? 25 : 28)) + '" font-size="15" font-weight="800" fill="#1f2933">' + label + '</text>' +
    lines.map(function (l, i) { return '<text x="' + x + '" y="' + (y + (two ? 41 + i * 14 : 47)) + '" font-size="11.5" fill="#5f6b7a">' + l + '</text>'; }).join('') +
  '</g>';
}

export const HOUSE_INFO = {
  3: { fr: 'La <strong>terrasse</strong> est partagée par toutes les familles : on y étend le linge, on y parle… et on s’y dispute, comme Lalla Zoubida et Rahma au chapitre I.', ar: '<strong>السطح</strong> مشترك بين كل الأسر: يُنشر فيه الغسيل ويُتحدث فيه... ويُتشاجر فيه، كما فعلت لالة زبيدة ورحمة في الفصل الأول.' },
  2: { fr: 'Au <strong>2ᵉ étage</strong> vivent le narrateur et ses parents, Lalla Zoubida et Sidi Abdeslam. Fatma Bziouya habite au même étage.', ar: 'في <strong>الطابق الثاني</strong> يعيش السارد ووالداه لالة زبيدة وسيدي عبد السلام. وتسكن فاطمة البزيوية في الطابق نفسه.' },
  1: { fr: 'Au <strong>1ᵉʳ étage</strong> vivent Driss El Aouad, sa femme Rahma et leur fille Zineb.', ar: 'في <strong>الطابق الأول</strong> يعيش إدريس العواد وزوجته رحمة وابنتهما زينب.' },
  0: { fr: 'Au <strong>rez-de-chaussée</strong> habite la Chouafa, une voyante. C’est elle qui donne son nom à la maison : « Dar Chouafa », la maison de la voyante.', ar: 'في <strong>الطابق الأرضي</strong> تسكن الشوافة، وهي عرّافة. منها أخذت الدار اسمها: «دار الشوافة».' }
};

// ------------------------------------------------------------------ chapter vignettes (arch window + emblem)
const SKIES = ['#1d4e89', '#23845a', '#2a6bb5', '#7a2e2e', '#3b3355', '#c8553d', '#d9643a', '#b8860b', '#8a5a00', '#5b3f8c', '#1d6f6f', '#173c69'];

const EMBLEMS = {
  // 1 — the house at night, the child alone
  1: '<rect x="24" y="52" width="32" height="34" fill="#e8c39e"/><path d="M34 86 v-12 a6 6 0 0 1 12 0 v12z" fill="#7a2e2e"/><rect x="28" y="58" width="8" height="8" fill="#ffd27a"/><circle cx="56" cy="26" r="7" fill="#fff1c9"/><circle cx="59" cy="24" r="6" fill="#1d4e89"/>',
  // 2 — the sanctuary dome
  2: '<rect x="22" y="58" width="36" height="28" fill="#f3e3cc"/><path d="M22 58 a18 18 0 0 1 36 0z" fill="#3fa36b"/><path d="M40 40 v-8" stroke="#ffd27a" stroke-width="2"/><circle cx="40" cy="30" r="2.5" fill="#ffd27a"/><path d="M34 86 v-12 a6 6 0 0 1 12 0 v12z" fill="#7a2e2e"/>',
  // 3 — the oil lamp
  3: '<path d="M30 80 h20 l-3 6 h-14z" fill="#7a5a1d"/><path d="M28 80 q12 -30 24 0z" fill="#e9a23b"/><path d="M36 50 q4 -8 8 0 q-4 6 -8 0z" fill="#fff1c9" class="flicker"/><path d="M40 52 q2 -4 0 -10" stroke="#ffd27a" stroke-width="2" fill="none"/>',
  // 4 — tea for two friends
  4: '<path d="M26 66 q14 -14 28 0 v8 a14 8 0 0 1 -28 0z" fill="#d9d9d9"/><path d="M54 68 q8 -2 6 8" stroke="#d9d9d9" stroke-width="3" fill="none"/><path d="M40 52 v-6" stroke="#d9d9d9" stroke-width="3"/><rect x="20" y="80" width="8" height="8" rx="1" fill="#7fd1a8" opacity=".8"/><rect x="52" y="80" width="8" height="8" rx="1" fill="#7fd1a8" opacity=".8"/><path d="M34 42 q3 -6 0 -12 M44 42 q3 -6 0 -12" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>',
  // 5 — mourning: cypress and crescent
  5: '<path d="M40 86 q-12 -30 0 -54 q12 24 0 54z" fill="#2f5d3a"/><path d="M58 30 a10 10 0 1 0 0 16 a8 8 0 1 1 0 -16z" fill="#fff1c9"/>',
  // 6 — new babouches
  6: '<path d="M18 80 q4 -12 18 -10 q8 2 8 10 z" fill="#ffd27a"/><path d="M38 84 q4 -12 18 -10 q8 2 8 10 z" fill="#e9a23b"/><path d="M28 52 l12 -10 12 10 v14 h-24z" fill="#fbf6ee"/>',
  // 7 — Achoura drum (taarija)
  7: '<path d="M28 50 h24 l-4 30 h-16z" fill="#c8553d"/><ellipse cx="40" cy="50" rx="12" ry="4" fill="#f3e3cc"/><path d="M30 60 h20 M31 70 h18" stroke="#e9a23b" stroke-width="2"/><path d="M58 40 l6 -6 M60 46 l8 -2 M56 36 l2 -8" stroke="#ffd27a" stroke-width="2" stroke-linecap="round"/>',
  // 8 — golden bracelets
  8: '<ellipse cx="34" cy="66" rx="12" ry="12" fill="none" stroke="#ffd27a" stroke-width="5"/><ellipse cx="48" cy="72" rx="12" ry="12" fill="none" stroke="#e9a23b" stroke-width="5"/><path d="M58 40 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#fff"/>',
  // 9 — wheat and sickle: the father leaves to harvest
  9: '<path d="M40 86 V44" stroke="#ffd27a" stroke-width="3"/><path d="M40 50 l-8 -6 M40 58 l-8 -6 M40 66 l-8 -6 M40 50 l8 -6 M40 58 l8 -6 M40 66 l8 -6" stroke="#ffd27a" stroke-width="3" stroke-linecap="round"/><path d="M24 80 a14 14 0 1 1 12 -22" stroke="#d9d9d9" stroke-width="3" fill="none"/>',
  // 10 — the blind seer's prayer beads
  10: '<circle cx="40" cy="62" r="16" fill="none" stroke="#e9a23b" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M40 78 v8" stroke="#e9a23b" stroke-width="3"/><circle cx="40" cy="88" r="3" fill="#c8553d"/><path d="M34 44 q6 -6 12 0" stroke="#fff" stroke-width="2" fill="none"/>',
  // 11 — gossip: two speech bubbles
  11: '<path d="M16 46 h28 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-16 l-8 6 v-6 a6 6 0 0 1 -4 -6 v-10 a6 6 0 0 1 6 -6z" fill="#fbf6ee"/><path d="M38 64 h22 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-4 v6 l-8 -6 h-10 a6 6 0 0 1 -6 -6 v-8 a6 6 0 0 1 6 -6z" fill="#ffd27a"/>',
  // 12 — the open box of wonders
  12: '<rect x="22" y="64" width="36" height="22" rx="3" fill="#e9a23b"/><path d="M20 60 l38 -14 2 6 -38 14z" fill="#d9643a"/><path d="M32 46 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z M50 36 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z" fill="#fff" class="twinkle"/>'
};

// Le Dernier Jour d’un condamné: the same arch window, with prison bars, coloured by the three places of the novel
const DJ_SKY = { b: '#33415c', c: '#6b2a2a', h: '#2b1d2a' };
const DJ_EMBLEMS = {
  bars: '<circle cx="54" cy="34" r="7" fill="#fff1c9"/><circle cx="57" cy="32" r="6" fill="currentColor"/><path d="M24 30 V90 M34 26 V90 M46 26 V90 M56 30 V90" stroke="#9aa6b8" stroke-width="3"/><path d="M14 58 H66" stroke="#9aa6b8" stroke-width="3"/>',
  quill: '<path d="M26 82 L54 34 q8 -6 6 6 L32 84z" fill="#fbf6ee"/><path d="M30 80 L52 42" stroke="#9aa6b8" stroke-width="1.5"/><rect x="22" y="84" width="36" height="4" rx="1" fill="#ffd27a"/>',
  chain: '<ellipse cx="26" cy="58" rx="8" ry="5" fill="none" stroke="#c9ced8" stroke-width="3.5"/><ellipse cx="40" cy="64" rx="8" ry="5" fill="none" stroke="#9aa6b8" stroke-width="3.5"/><ellipse cx="54" cy="70" rx="8" ry="5" fill="none" stroke="#c9ced8" stroke-width="3.5"/><path d="M40 30 q-2 8 0 12" stroke="#fff" stroke-width="1.5" opacity=".5" fill="none"/>',
  scale: '<path d="M40 34 V82 M28 86 h24 M22 44 h36" stroke="#ffd27a" stroke-width="3" stroke-linecap="round"/><path d="M22 44 l-7 16 h14z M58 44 l-7 16 h14z" fill="#ffd27a" opacity=".85"/>',
  child: '<circle cx="40" cy="52" r="10" fill="#f3c9a4"/><path d="M30 50 a10 10 0 0 1 20 0 q-10 -6 -20 0z" fill="#4a2f1e"/><path d="M24 86 q16 -26 32 0z" fill="#fbe3e0"/><path d="M56 34 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#ffd27a"/>',
  towers: '<rect x="20" y="44" width="14" height="44" fill="#e8dcc6"/><rect x="46" y="44" width="14" height="44" fill="#e8dcc6"/><path d="M20 44 l7 -12 7 12z M46 44 l7 -12 7 12z" fill="#9aa6b8"/><rect x="34" y="60" width="12" height="28" fill="#cbbfa8"/><path d="M24 52 h6 M50 52 h6" stroke="#6b5a45" stroke-width="2"/>',
  clock: '<circle cx="40" cy="56" r="17" fill="#fbf6ee"/><circle cx="40" cy="56" r="17" fill="none" stroke="#ffd27a" stroke-width="2.5"/><path d="M40 56 V44 M40 56 l9 5" stroke="#2b1d2a" stroke-width="2.5" stroke-linecap="round"/><path d="M40 40 v2 M40 70 v2 M24 56 h2 M54 56 h2" stroke="#2b1d2a" stroke-width="2"/>',
  blade: '<path d="M26 32 V90 M54 32 V90" stroke="#c8553d" stroke-width="4"/><path d="M24 30 h32" stroke="#c8553d" stroke-width="4"/><path d="M28 40 h24 v8 L28 58z" fill="#c9ced8"/><path d="M22 90 h36" stroke="#6b5a45" stroke-width="4"/>',
  flower: '<path d="M40 86 V58" stroke="#3fa36b" stroke-width="3"/><path d="M40 62 q-10 -2 -12 8 q10 0 12 -8z" fill="#3fa36b"/><circle cx="34" cy="48" r="6" fill="#ffd27a"/><circle cx="46" cy="48" r="6" fill="#ffd27a"/><circle cx="40" cy="40" r="6" fill="#ffd27a"/><circle cx="40" cy="54" r="6" fill="#ffd27a"/><circle cx="40" cy="47" r="4" fill="#e9a23b"/>',
  crown: '<path d="M22 70 l4 -24 10 12 4 -16 4 16 10 -12 4 24z" fill="#ffd27a"/><rect x="22" y="72" width="36" height="6" rx="1" fill="#e9a23b"/>',
  cross: '<path d="M40 34 V86 M28 48 h24" stroke="#ffd27a" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="48" r="20" fill="none" stroke="#fff" stroke-width="1" opacity=".35"/>',
  dream: '<path d="M54 30 a12 12 0 1 0 0 20 a10 10 0 1 1 0 -20z" fill="#fff1c9"/><circle cx="34" cy="64" r="9" fill="none" stroke="#c9ced8" stroke-width="2"/><circle cx="34" cy="64" r="2.5" fill="#c8553d"/><path d="M22 86 q18 -16 36 0" stroke="#9aa6b8" stroke-width="2" fill="none"/>',
  crowd: '<circle cx="22" cy="70" r="6" fill="#9aa6b8"/><circle cx="36" cy="66" r="7" fill="#c9ced8"/><circle cx="50" cy="70" r="6" fill="#9aa6b8"/><circle cx="62" cy="68" r="5" fill="#c9ced8"/><path d="M12 90 q10 -16 20 0 q12 -18 24 0 q10 -16 20 0z" fill="#6b5a45"/>'
};
const DJ_BY_CH = {
  2: 'scale', 6: 'quill', 7: 'quill', 8: 'scale', 9: 'child', 13: 'chain', 14: 'chain', 16: 'flower', 18: 'clock', 19: 'clock',
  21: 'scale', 22: 'towers', 23: 'chain', 26: 'child', 27: 'blade', 28: 'blade', 30: 'cross', 33: 'flower', 35: 'crowd', 36: 'towers',
  37: 'clock', 38: 'clock', 39: 'blade', 40: 'crown', 41: 'cross', 42: 'dream', 43: 'child', 45: 'crowd', 46: 'quill', 47: 'quill', 48: 'blade', 49: 'clock'
};
function djVignette(n, cls) {
  const part = n <= 21 ? 'b' : n <= 47 ? 'c' : 'h';
  return '<svg class="art vignette ' + (cls || '') + '" viewBox="0 0 80 96" aria-hidden="true" style="color:' + DJ_SKY[part] + '">' +
    '<path d="M2 96 V40 a38 38 0 0 1 76 0 V96 Z" fill="#fbf6ee" opacity=".18"/>' +
    '<path d="' + ARCH + '" fill="' + DJ_SKY[part] + '"/>' +
    '<g>' + DJ_EMBLEMS[DJ_BY_CH[n] || (part === 'h' ? 'clock' : 'bars')] + '</g>' +
    '<path d="' + ARCH + '" fill="none" stroke="#c9ced8" stroke-width="2.5"/>' +
    '</svg>';
}

// Antigone: a Greek stage under a violet sky, one emblem per part
const AN_SKY = ['#4b3a78', '#5b3f8c', '#3d2f63'];
const AN_EMBLEMS = {
  mask: '<path d="M24 40 h32 v14 a16 16 0 0 1 -32 0z" fill="#fbf6ee"/><path d="M31 48 h5 M44 48 h5" stroke="#2b1d2a" stroke-width="2.5" stroke-linecap="round"/><path d="M33 60 q7 -5 14 0" stroke="#2b1d2a" stroke-width="2" fill="none"/><path d="M20 86 h40 M26 86 V74 M54 86 V74" stroke="#ffd27a" stroke-width="3"/>',
  dawn: '<path d="M14 76 a26 26 0 0 1 52 0z" fill="#ffd27a" opacity=".85"/><path d="M40 44 v-8 M24 52 l-6 -5 M56 52 l6 -5" stroke="#ffd27a" stroke-width="2.5" stroke-linecap="round"/><path d="M10 76 h60" stroke="#fbf6ee" stroke-width="2"/><path d="M30 88 q10 -8 20 0" stroke="#9aa6b8" stroke-width="2" fill="none"/>',
  sisters: '<circle cx="30" cy="48" r="8" fill="#d9a27a"/><path d="M22 46 a8 8 0 0 1 16 0 v10 h-16z" fill="#2b1d2a" opacity=".9"/><circle cx="30" cy="50" r="6" fill="#d9a27a"/><path d="M18 88 q12 -26 24 0z" fill="#2b1d2a"/><circle cx="52" cy="48" r="8" fill="#fbd9bd"/><path d="M43 48 a9 9 0 0 1 18 0 q2 8 -2 10 q-1 -10 -7 -12 q-6 2 -7 12 q-4 -2 -2 -10z" fill="#d9a54a"/><path d="M40 88 q12 -26 24 0z" fill="#fbe3e0"/>',
  dog: '<path d="M22 74 q2 -14 16 -14 h14 l6 -8 4 2 -2 8 q4 4 2 10 h-6 v10 h-4 v-10 h-18 v10 h-4 v-10 q-6 0 -8 -8z" fill="#e8dcc6"/><circle cx="58" cy="56" r="1.6" fill="#2b1d2a"/><path d="M50 30 q6 -6 10 0 q4 -6 10 0 q0 8 -10 14 q-10 -6 -10 -14z" fill="#c8553d"/>',
  ring: '<circle cx="40" cy="62" r="14" fill="none" stroke="#ffd27a" stroke-width="4"/><path d="M34 46 l6 -8 6 8z" fill="#fbf6ee"/><path d="M22 34 q4 -5 8 0 q4 -5 8 0 q0 6 -8 11 q-8 -5 -8 -11z" fill="#c8553d" opacity=".9"/>',
  shovel: '<path d="M46 32 L34 66" stroke="#8a6a4a" stroke-width="4" stroke-linecap="round"/><path d="M28 62 l12 4 -4 14 q-10 2 -14 -6z" fill="#c9ced8"/><path d="M14 88 q26 -14 52 0z" fill="#8a6a4a"/><circle cx="30" cy="74" r="1.5" fill="#c8553d"/>',
  spring: '<path d="M40 32 c14 2 14 8 0 10 c-14 2 -14 8 0 10 c14 2 14 8 0 10 c-14 2 -14 8 0 10 c14 2 14 8 0 10" fill="none" stroke="#ffd27a" stroke-width="3"/><path d="M24 88 h32" stroke="#fbf6ee" stroke-width="3"/>',
  hands: '<path d="M26 70 q-2 -14 6 -18 l4 12 M54 70 q2 -14 -6 -18 l-4 12" stroke="#d9a27a" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="40" cy="72" rx="16" ry="5" fill="none" stroke="#c9ced8" stroke-width="3"/><path d="M24 84 q16 -6 32 0" stroke="#8a6a4a" stroke-width="4" fill="none"/>',
  ship: '<path d="M18 70 h44 l-8 12 h-28z" fill="#e8dcc6"/><path d="M40 30 V70" stroke="#fbf6ee" stroke-width="2.5"/><path d="M42 34 q14 14 0 32z" fill="#fbf6ee" opacity=".9"/><path d="M10 86 q8 -6 16 0 t16 0 t16 0 t16 0" stroke="#9aa6b8" stroke-width="2.5" fill="none"/>',
  paperflower: '<path d="M40 88 V60" stroke="#3fa36b" stroke-width="3"/><path d="M40 36 l8 10 12 -2 -6 10 6 10 -12 -2 -8 10 -8 -10 -12 2 6 -10 -6 -10 12 2z" fill="#fbe3e0"/><circle cx="40" cy="54" r="5" fill="#c8553d"/>',
  sword: '<path d="M40 30 V74" stroke="#c9ced8" stroke-width="5" stroke-linecap="round"/><path d="M28 74 h24" stroke="#ffd27a" stroke-width="4" stroke-linecap="round"/><path d="M40 76 v10" stroke="#8a6a4a" stroke-width="5" stroke-linecap="round"/>',
  letter: '<rect x="20" y="44" width="40" height="30" rx="2" fill="#fbf6ee"/><path d="M20 46 l20 16 20 -16" stroke="#9aa6b8" stroke-width="2" fill="none"/><path d="M46 30 L30 80" stroke="#ffd27a" stroke-width="2" opacity=".9"/><path d="M34 84 q6 -4 12 0" stroke="#c8553d" stroke-width="2" fill="none"/>',
  cave: '<path d="M10 90 V62 q30 -34 60 0 V90z" fill="#2b1d2a" opacity=".75"/><path d="M24 90 V72 q16 -18 32 0 V90z" fill="#120c1a"/><rect x="16" y="80" width="12" height="8" rx="2" fill="#9aa6b8"/><rect x="52" y="78" width="12" height="10" rx="2" fill="#9aa6b8"/><path d="M38 76 v10 M42 76 v10" stroke="#c8553d" stroke-width="1.5"/>'
};
const AN_BY_PART = { 1: 'mask', 2: 'dawn', 3: 'sisters', 4: 'dog', 5: 'ring', 6: 'shovel', 7: 'spring', 8: 'hands', 9: 'ship', 10: 'paperflower', 11: 'sword', 12: 'letter', 13: 'cave' };
function anVignette(n, cls) {
  const sky = AN_SKY[n <= 5 ? 0 : n <= 11 ? 1 : 2];
  return '<svg class="art vignette ' + (cls || '') + '" viewBox="0 0 80 96" aria-hidden="true">' +
    '<path d="M2 96 V40 a38 38 0 0 1 76 0 V96 Z" fill="#fbf6ee" opacity=".18"/>' +
    '<path d="' + ARCH + '" fill="' + sky + '"/>' +
    '<path d="M16 90 V46 M64 90 V46" stroke="#fbf6ee" stroke-width="2" opacity=".25"/>' +
    '<g>' + (AN_EMBLEMS[AN_BY_PART[n]] || AN_EMBLEMS.mask) + '</g>' +
    '<path d="' + ARCH + '" fill="none" stroke="#d8c4f0" stroke-width="2.5"/>' +
    '</svg>';
}

// the picture of chapter n of a work (book id optional: La Boîte à merveilles by default)
export function vignette(n, cls, bookId) {
  if (bookId === 'dernier-jour') return djVignette(n, cls);
  if (bookId === 'antigone') return anVignette(n, cls);
  const sky = SKIES[(n - 1) % SKIES.length];
  return '<svg class="art vignette ' + (cls || '') + '" viewBox="0 0 80 96" aria-hidden="true">' +
    '<path d="M2 96 V40 a38 38 0 0 1 76 0 V96 Z" fill="#fbf6ee" opacity=".18"/>' +
    '<path d="' + ARCH + '" fill="' + sky + '"/>' +
    '<g>' + (EMBLEMS[n] || EMBLEMS[12]) + '</g>' +
    '<path d="' + ARCH + '" fill="none" stroke="#ffd27a" stroke-width="2.5"/>' +
    '</svg>';
}

// ------------------------------------------------------------------ character avatars
const SKIN = '#c08a5e';
const AVATARS = {
  enfant: '<circle cx="32" cy="34" r="13" fill="' + SKIN + '"/><path d="M19 32 a13 13 0 0 1 26 0 q-6 -6 -13 -5 q-7 -1 -13 5z" fill="#2b1d2a"/><path d="M14 64 q18 -22 36 0z" fill="#fbf6ee"/>',
  femme: '<path d="M14 40 a18 18 0 0 1 36 0 v24 h-36z" fill="#c8553d"/><circle cx="32" cy="35" r="11" fill="' + SKIN + '"/><path d="M14 64 q18 -20 36 0z" fill="#d9643a"/>',
  homme: '<circle cx="32" cy="35" r="12" fill="' + SKIN + '"/><rect x="21" y="18" width="22" height="10" rx="2" fill="#a8432f"/><path d="M40 18 q6 0 6 10" stroke="#2b1d2a" stroke-width="1.5" fill="none"/><path d="M24 42 q8 8 16 0 v4 q-8 8 -16 0z" fill="#2b1d2a"/><path d="M12 64 q20 -22 40 0z" fill="#e8c39e"/>',
  vieux: '<circle cx="32" cy="33" r="12" fill="' + SKIN + '"/><path d="M19 30 a13 13 0 0 1 26 0 q-13 -6 -26 0z" fill="#fbf6ee"/><path d="M22 40 q10 18 20 0 q-2 12 -10 14 q-8 -2 -10 -14z" fill="#fbf6ee"/><path d="M26 33 h4 M34 33 h4" stroke="#2b1d2a" stroke-width="2"/><path d="M12 64 q20 -22 40 0z" fill="#8a7a66"/>',
  voyante: '<path d="M12 42 a20 20 0 0 1 40 0 v22 h-40z" fill="#5b3f8c"/><circle cx="32" cy="36" r="11" fill="' + SKIN + '"/><path d="M32 16 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#ffd27a"/><path d="M12 64 q20 -20 40 0z" fill="#3b3355"/>'
};

export function avatar(kind, bg) {
  return '<svg class="avatar" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="' + (bg || '#e3edf9') + '"/>' +
    (AVATARS[kind] || AVATARS.homme) + '</svg>';
}

// ------------------------------------------------------------------ student avatars (profile)
// Built part by part by the student: { v: 2, sk, hair, hc, brows, eyes, mouth, extra, acc, top, tc, bg }.
// Old avatars { s, k, c } (8 ready-made styles) still draw: they are converted by fromPreset().
export const AV_SKINS = ['#fbd9bd', '#f3c9a4', '#d9a27a', '#b57a52', '#8a5537'];
export const AV_HAIRC = ['#2b1d2a', '#4a2f1e', '#7a4a2a', '#a5512e', '#d9a54a', '#9a9a9a'];
export const AV_FABRIC = ['#1d4e89', '#2a6bb5', '#c8553d', '#5b3f8c', '#23845a', '#e9a23b', '#2b1d2a', '#e8dcc6'];
export const AV_BGS = ['#e3edf9', '#fdf0d8', '#ddf3e8', '#efe6f8', '#fbe3e0', '#e9eef2', '#fff3c4', '#d8f0f2'];
export const AV_PARTS = {
  hair: [['court', 'Court'], ['frange', 'Mèche'], ['herisse', 'En pointes'], ['boucle', 'Bouclés'], ['rase', 'Ras'], ['long', 'Longs'],
    ['queue', 'Queue de cheval'], ['chignon', 'Chignon'], ['hijab', 'Hijab'], ['aucun', 'Sans']],
  brows: [['doux', 'Doux'], ['hauts', 'Levés'], ['epais', 'Épais'], ['aucun', 'Sans']],
  eyes: [['rond', 'Ronds'], ['grand', 'Grands'], ['joie', 'Rieurs'], ['clin', 'Clin d’œil']],
  mouth: [['sourire', 'Sourire'], ['rire', 'Rire'], ['calme', 'Calme'], ['surpris', 'Surpris']],
  extra: [['aucun', 'Rien'], ['taches', 'Taches de rousseur'], ['moustache', 'Moustache'], ['barbe', 'Barbe']],
  acc: [['aucun', 'Rien'], ['lunettes', 'Lunettes rondes'], ['lunettes2', 'Lunettes carrées'], ['casquette', 'Casquette'], ['casque', 'Casque audio']],
  top: [['tshirt', 'T-shirt'], ['chemise', 'Chemise'], ['sweat', 'Sweat']]
};
const AV_INK = '#2b1d2a';
export const AV_DEFAULT = { v: 2, sk: 1, hair: 'court', hc: 0, brows: 'doux', eyes: 'rond', mouth: 'sourire', extra: 'aucun', acc: 'aucun', top: 'tshirt', tc: 0, bg: 0 };
// the 8 old ready-made avatars, now starting points of the maker
const PRESETS = {
  g1: { hair: 'court', hc: 0, top: 'tshirt', tc: 1 },
  g2: { hair: 'boucle', hc: 1, top: 'tshirt', tc: 4 },
  g3: { hair: 'court', hc: 0, acc: 'casquette', top: 'sweat', tc: 2 },
  g4: { hair: 'herisse', hc: 1, acc: 'lunettes', top: 'chemise', tc: 3 },
  f1: { hair: 'long', hc: 0, top: 'tshirt', tc: 2 },
  f2: { hair: 'chignon', hc: 1, acc: 'lunettes', top: 'tshirt', tc: 5 },
  f3: { hair: 'hijab', hc: 1, top: 'tshirt', tc: 0 },
  f4: { hair: 'hijab', hc: 2, acc: 'lunettes', top: 'tshirt', tc: 3 }
};
export const AV_STYLES = ['g1', 'g2', 'g3', 'g4', 'f1', 'f2', 'f3', 'f4'];
export function fromPreset(s, k, c) {
  return Object.assign({}, AV_DEFAULT, PRESETS[s] || PRESETS.g1, { sk: [1, 2, 3][k] === undefined ? 1 : [1, 2, 3][k], bg: c || 0 });
}
function ok(list, v, def) { for (let i = 0; i < list.length; i++) if (list[i][0] === v) return v; return def; }
function idx(n, len, def) { n = parseInt(n, 10); return n >= 0 && n < len ? n : def; }
// any stored value → a valid v2 avatar (also protects against a damaged backup file)
export function normAvatar(a) {
  if (!a || typeof a !== 'object') return Object.assign({}, AV_DEFAULT);
  if (a.v !== 2) return fromPreset(a.s, a.k, a.c);
  const P = AV_PARTS, d = AV_DEFAULT;
  return { v: 2, sk: idx(a.sk, AV_SKINS.length, d.sk), hair: ok(P.hair, a.hair, d.hair), hc: idx(a.hc, 8, 0), brows: ok(P.brows, a.brows, d.brows),
    eyes: ok(P.eyes, a.eyes, d.eyes), mouth: ok(P.mouth, a.mouth, d.mouth), extra: ok(P.extra, a.extra, d.extra), acc: ok(P.acc, a.acc, d.acc),
    top: ok(P.top, a.top, d.top), tc: idx(a.tc, AV_FABRIC.length, 0), bg: idx(a.bg, AV_BGS.length, 0) };
}
export function randomAvatar() {
  const r = function (n) { return Math.floor(Math.random() * n); };
  const pick = function (l) { return l[r(l.length)][0]; };
  const P = AV_PARTS, hair = pick(P.hair);
  return { v: 2, sk: r(AV_SKINS.length), hair: hair, hc: r(hair === 'hijab' ? AV_FABRIC.length : AV_HAIRC.length), brows: pick(P.brows), eyes: pick(P.eyes),
    mouth: pick(P.mouth), extra: hair === 'hijab' ? 'aucun' : pick(P.extra), acc: hair === 'hijab' ? ['aucun', 'lunettes', 'lunettes2'][r(3)] : pick(P.acc),
    top: pick(P.top), tc: r(AV_FABRIC.length), bg: r(AV_BGS.length) };
}
export function hairColors(a) { return a.hair === 'hijab' ? AV_FABRIC : AV_HAIRC; }

function shade(hex, f) { // darker (f < 1) or lighter (f > 1) version of a colour
  const n = parseInt(hex.slice(1), 16);
  const ch = function (v) { return Math.max(0, Math.min(255, Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)))); };
  return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) { const s = ch(v).toString(16); return s.length < 2 ? '0' + s : s; }).join('');
}
function backHair(a, hc) {
  if (a.hair === 'long') return '<path d="M18 30 q0 -16 14 -16 q14 0 14 16 v15 q-4 3 -8 1 v-10 h-12 v10 q-4 2 -8 -1z" fill="' + hc + '"/>';
  if (a.hair === 'queue') return '<path d="M42 22 q9 2 8 14 q-1 9 -6 12 q2 -8 -1 -13 q-2 -4 -4 -5z" fill="' + hc + '"/>';
  return '';
}
function body(a, skin) {
  const c = AV_FABRIC[a.tc] || AV_FABRIC[0], dk = shade(c, 0.78);
  let s = '<rect x="28" y="38" width="8" height="9" fill="' + shade(skin, 0.9) + '"/><path d="M11 64 q3 -18 21 -18 q18 0 21 18z" fill="' + c + '"/>';
  if (a.top === 'tshirt') s += '<path d="M27 46.3 q5 5.5 10 0" stroke="' + dk + '" stroke-width="2" fill="none"/>';
  if (a.top === 'chemise') s += '<path d="M25.5 46 l6.5 7 l6.5 -7 l-3 -1 l-3.5 3.5 l-3.5 -3.5z" fill="#fbf6ee"/><circle cx="32" cy="57" r="1" fill="' + dk + '"/><circle cx="32" cy="61" r="1" fill="' + dk + '"/>';
  if (a.top === 'sweat') s += '<path d="M21 49 q11 9 22 0" stroke="' + dk + '" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M29 52 v6 M35 52 v6" stroke="#fbf6ee" stroke-width="1.4" stroke-linecap="round"/>';
  return s;
}
function frontHair(a, hc) {
  switch (a.hair) {
    case 'court': return '<path d="M19.5 29 q-1 -14 12.5 -14 q13.5 0 12.5 14 q-2 -8 -12.5 -8 q-10.5 0 -12.5 8z" fill="' + hc + '"/>';
    case 'rase': return '<path d="M20 28 q0 -12 12 -12 q12 0 12 12 q-3 -6 -12 -6 q-9 0 -12 6z" fill="' + hc + '" opacity=".55"/>';
    case 'frange': return '<path d="M19.6 30 q-1 -15 12.4 -15 q12 0 12.4 12 q-7 -6 -16 -3 q-4 1.5 -8.8 6z" fill="' + hc + '"/>';
    case 'herisse': return '<path d="M20 28 l0.5 -8 3.5 3 1.5 -6.5 3.5 4.5 3 -6.5 3 5.5 3.5 -4.5 1.5 6.5 3.5 -2.5 -0.5 8.5 q-5 -6 -11.5 -6 q-6.5 0 -11.5 5.5z" fill="' + hc + '"/>';
    case 'boucle': return '<g fill="' + hc + '"><circle cx="21.5" cy="25" r="5"/><circle cx="26" cy="19.5" r="5.2"/><circle cx="32" cy="17.3" r="5.4"/><circle cx="38" cy="19.5" r="5.2"/><circle cx="42.5" cy="25" r="5"/></g>';
    case 'long': return '<path d="M20 28 q2 -11 12 -11 q10 0 12 11 q-5 -6 -12 -6 q-7 0 -12 6z" fill="' + hc + '"/>';
    case 'queue': return '<path d="M19.6 29 q0 -14 12.4 -14 q12.4 0 12.4 14 q-3 -7.5 -12.4 -7.5 q-9.4 0 -12.4 7.5z" fill="' + hc + '"/>';
    case 'chignon': return '<circle cx="32" cy="13.5" r="6" fill="' + hc + '"/><path d="M19.6 29 q0 -13.5 12.4 -13.5 q12.4 0 12.4 13.5 q-3 -7 -12.4 -7.5 q-9.4 0.5 -12.4 7.5z" fill="' + hc + '"/>';
  }
  return '';
}
function face(a) {
  const brow = shade(AV_HAIRC[a.hair === 'hijab' ? 1 : a.hc] || AV_INK, 0.85);
  let s = '';
  if (a.brows !== 'aucun') {
    const y = a.brows === 'hauts' ? 25 : 26.5, w = a.brows === 'epais' ? 2.3 : 1.4;
    s += '<path d="M24.8 ' + y + ' q2.6 -1.4 5.2 0 M34 ' + y + ' q2.6 -1.4 5.2 0" stroke="' + brow + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/>';
  }
  const eye = function (x, kind) {
    if (kind === 'joie') return '<path d="M' + (x - 2.2) + ' 31.6 q2.2 -2.6 4.4 0" stroke="' + AV_INK + '" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
    if (kind === 'grand') return '<ellipse cx="' + x + '" cy="31" rx="2.6" ry="2.9" fill="#fff"/><circle cx="' + x + '" cy="31.3" r="1.6" fill="' + AV_INK + '"/><circle cx="' + (x + 0.6) + '" cy="30.6" r=".55" fill="#fff"/>';
    return '<circle cx="' + x + '" cy="31" r="1.55" fill="' + AV_INK + '"/>';
  };
  s += a.eyes === 'clin' ? eye(27.5, 'rond') + eye(36.5, 'joie') : eye(27.5, a.eyes) + eye(36.5, a.eyes);
  s += '<circle cx="24.5" cy="35" r="2" fill="#e8846b" opacity=".25"/><circle cx="39.5" cy="35" r="2" fill="#e8846b" opacity=".25"/>';
  const hc = AV_HAIRC[a.hc] || AV_INK;
  if (a.extra === 'taches') s += '<g fill="#9c5a3c" opacity=".45"><circle cx="24" cy="34" r=".7"/><circle cx="26" cy="35.3" r=".7"/><circle cx="24.6" cy="36.4" r=".6"/><circle cx="40" cy="34" r=".7"/><circle cx="38" cy="35.3" r=".7"/><circle cx="39.4" cy="36.4" r=".6"/></g>';
  if (a.extra === 'barbe') s += '<path d="M20.5 31 q0.5 12.5 11.5 13.5 q11 -1 11.5 -13.5 q-1.5 7 -6 8.5 q-5.5 -3 -11 0 q-4.5 -1.5 -6 -8.5z" fill="' + hc + '" opacity=".9"/>';
  if (a.extra === 'moustache' || a.extra === 'barbe') s += '<path d="M27.5 34.6 q4.5 -2.4 9 0 q-4.5 1.6 -9 0z" fill="' + hc + '"/>';
  if (a.mouth === 'rire') s += '<path d="M28 35.8 h8 q0 5.2 -4 5.2 q-4 0 -4 -5.2z" fill="#7a2e2e"/><path d="M28.6 36.2 h6.8 v1.2 h-6.8z" fill="#fff"/>';
  else if (a.mouth === 'calme') s += '<path d="M29.4 37.3 h5.2" stroke="' + AV_INK + '" stroke-width="1.6" stroke-linecap="round"/>';
  else if (a.mouth === 'surpris') s += '<ellipse cx="32" cy="37.6" rx="1.8" ry="2.2" fill="#7a2e2e"/>';
  else s += '<path d="M28.5 36 q3.5 3 7 0" stroke="' + AV_INK + '" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
  return s;
}
function accessory(a) {
  const c = AV_FABRIC[a.tc] || AV_FABRIC[0];
  if (a.acc === 'lunettes') return '<g fill="none" stroke="#1d4e89" stroke-width="1.6"><circle cx="27.5" cy="31" r="3.8"/><circle cx="36.5" cy="31" r="3.8"/><path d="M31.3 31 h1.4 M23.7 30.5 l-3 -1 M40.3 30.5 l3 -1"/></g>';
  if (a.acc === 'lunettes2') return '<g fill="none" stroke="' + AV_INK + '" stroke-width="1.8"><rect x="23.4" y="28.2" width="8" height="5.8" rx="1.4"/><rect x="32.6" y="28.2" width="8" height="5.8" rx="1.4"/><path d="M31.4 30.6 h1.2 M23.4 30 l-2.6 -1 M40.6 30 l2.6 -1"/></g>';
  if (a.hair === 'hijab') return '';
  if (a.acc === 'casquette') return '<path d="M19.5 27 q0.5 -12 12.5 -12 q12 0 12.5 12z" fill="' + c + '"/><path d="M32 26 h17 q2 0.5 0.5 2.6 h-17.5z" fill="' + shade(c, 0.75) + '"/><circle cx="32" cy="15.5" r="1.6" fill="#e9a23b"/>';
  if (a.acc === 'casque') return '<path d="M18.5 31 q0 -18 13.5 -18 q13.5 0 13.5 18" stroke="' + AV_INK + '" stroke-width="2.6" fill="none"/><rect x="15.5" y="27.5" width="5.5" height="9" rx="2.6" fill="' + c + '"/><rect x="43" y="27.5" width="5.5" height="9" rx="2.6" fill="' + c + '"/>';
  return '';
}
let avUid = 0;
// crop = true: zoom on the face (to compare eyes, mouth, glasses in the maker)
export function studentAvatar(a, cls, crop) {
  a = normAvatar(a);
  const skin = AV_SKINS[a.sk], bg = AV_BGS[a.bg], hc = hairColors(a)[a.hc] || hairColors(a)[0];
  const id = 'avc' + (++avUid);
  let g = '<circle cx="32" cy="32" r="32" fill="' + bg + '"/>' + backHair(a, hc) + body(a, skin);
  if (a.hair === 'hijab') {
    g += '<path d="M13 64 q1 -19 19 -20 q18 1 19 20z" fill="' + shade(hc, 0.86) + '"/><circle cx="32" cy="30" r="15.5" fill="' + hc + '"/>' +
      '<ellipse cx="32" cy="31.5" rx="9.6" ry="10.8" fill="' + skin + '"/><path d="M22.5 27 q9.5 -9 19 0 q-1 -9 -9.5 -9.5 q-8.5 0.5 -9.5 9.5z" fill="' + hc + '"/>';
  } else {
    g += '<circle cx="20.3" cy="31.5" r="2.6" fill="' + shade(skin, 0.93) + '"/><circle cx="43.7" cy="31.5" r="2.6" fill="' + shade(skin, 0.93) + '"/><circle cx="32" cy="30" r="12" fill="' + skin + '"/>' + frontHair(a, hc);
  }
  g += face(a) + accessory(a);
  return '<svg class="avatar st-av' + (cls ? ' ' + cls : '') + '" viewBox="' + (crop ? '13 11 38 38' : '0 0 64 64') + '" aria-hidden="true"><clipPath id="' + id + '"><circle cx="32" cy="32" r="32"/></clipPath>' +
    '<g clip-path="url(#' + id + ')">' + g + '</g></svg>';
}

// ------------------------------------------------------------------ small decorative pieces
export const ZELLIGE_BAND = '<div class="zellige-band" aria-hidden="true"></div>';

export const BOX_ART =
  '<svg class="art box-art" viewBox="0 0 120 110" aria-hidden="true">' +
  '<g class="body">' +
  '<rect x="18" y="52" width="84" height="48" rx="6" fill="#e9a23b"/>' +
  '<rect x="18" y="52" width="84" height="12" fill="#d98e22"/>' +
  '<path d="M30 70h60M30 84h60" stroke="#d98e22" stroke-width="2"/>' +
  '<rect x="54" y="60" width="12" height="14" rx="3" fill="#fff3d6"/>' +
  '<g class="lid"><rect x="14" y="40" width="92" height="14" rx="5" fill="#d9643a"/></g>' +
  '</g>' +
  '<path class="spark" d="M30 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/>' +
  '<path class="spark" d="M92 10l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fde7b5"/>' +
  '<path class="spark" d="M64 22l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fff"/>' +
  '</svg>';

// ------------------------------------------------------------------ home hero: the medina of Fès at dusk (layered, parallax)
function hmLantern(x, y, d) {
  return '<g class="hm-sway" style="transform-origin:' + x + 'px ' + y + 'px;animation-delay:' + d + 's">' +
    '<circle class="hm-lampglow" cx="' + x + '" cy="' + (y + 18) + '" r="26" fill="url(#hm-lamp)"/>' +
    '<path d="M' + x + ' ' + y + 'v7" stroke="#2b1d2a" stroke-width="1.2"/>' +
    '<path d="M' + (x - 6) + ' ' + (y + 10) + 'h12l-2.5-3.5h-7z" fill="#7a5a1d"/>' +
    '<path d="M' + (x - 7) + ' ' + (y + 10) + 'Q' + x + ' ' + (y + 34) + ' ' + (x + 7) + ' ' + (y + 10) + 'z" fill="#f2a541"/>' +
    '<path class="hm-flick" d="M' + (x - 4) + ' ' + (y + 11) + 'Q' + x + ' ' + (y + 27) + ' ' + (x + 4) + ' ' + (y + 11) + 'z" fill="#fff4cf"/>' +
    '<path d="M' + (x - 2.5) + ' ' + (y + 21) + 'h5l-2.5 4z" fill="#7a5a1d"/></g>';
}
function hmMerlons() {
  let s = '';
  for (let i = 0; i < 11; i++) s += '<rect x="' + (42 + i * 20) + '" y="162" width="12" height="12" rx="1.5"/>';
  return s;
}

export const HERO_MEDINA =
'<svg class="art hero-medina" viewBox="0 0 300 380" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Une ruelle de la médina de Fès au crépuscule, devant la porte Bab Boujloud : un enfant tient sa boîte à merveilles qui brille">' +
'<defs>' +
  '<linearGradient id="hm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a36"/><stop offset=".3" stop-color="#23305f"/><stop offset=".55" stop-color="#7a3552"/><stop offset=".72" stop-color="#d9643a"/><stop offset="1" stop-color="#f7b45a"/></linearGradient>' +
  '<radialGradient id="hm-moon"><stop offset="0" stop-color="#fff3d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="hm-sun"><stop offset="0" stop-color="#fff6d8"/><stop offset=".35" stop-color="#ffc66e" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="hm-lamp"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffb347" stop-opacity=".4"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="hm-box"><stop offset="0" stop-color="#fff7d6"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="hm-gate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6bb5"/><stop offset="1" stop-color="#173f74"/></linearGradient>' +
  '<linearGradient id="hm-wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f5636"/><stop offset="1" stop-color="#e2a873"/></linearGradient>' +
  '<linearGradient id="hm-wr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6ad74"/><stop offset="1" stop-color="#8a5132"/></linearGradient>' +
  '<linearGradient id="hm-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efc08a"/><stop offset="1" stop-color="#8c5b3a"/></linearGradient>' +
  '<radialGradient id="hm-vig" cx=".5" cy=".58" r=".75"><stop offset=".55" stop-color="#081024" stop-opacity="0"/><stop offset="1" stop-color="#081024" stop-opacity=".6"/></radialGradient>' +
  '<linearGradient id="hm-ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff1c4" stop-opacity=".8"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></linearGradient>' +
  '<clipPath id="hm-door"><path d="M118 302V258A38 38 0 1 1 182 258V302z"/></clipPath>' +
  '<mask id="hm-cres"><rect width="300" height="380" fill="#fff"/><circle cx="229" cy="56" r="11.5" fill="#000"/></mask>' +
'</defs>' +
'<rect width="300" height="380" fill="url(#hm-sky)"/>' +
'<g class="hm-tw" fill="#fff"><circle cx="34" cy="34" r="1.2"/><circle cx="96" cy="18" r=".9"/><circle cx="160" cy="44" r="1"/><circle cx="270" cy="96" r=".9"/><circle cx="190" cy="14" r="1.1"/></g>' +
'<g class="px" data-d="2"><circle cx="222" cy="62" r="34" fill="url(#hm-moon)" opacity=".55"/><circle cx="222" cy="62" r="13" fill="#fff3d6" mask="url(#hm-cres)"/></g>' +
'<g class="hm-drift" fill="#f8cfa6" opacity=".22"><ellipse cx="62" cy="112" rx="42" ry="7"/><ellipse cx="96" cy="105" rx="24" ry="5"/><ellipse cx="232" cy="132" rx="48" ry="7"/></g>' +
// far skyline
'<g class="px" data-d="4">' +
  '<g fill="#5a2d4a" opacity=".9">' +
    '<rect x="0" y="228" width="300" height="60"/><rect x="8" y="210" width="44" height="22"/><rect x="54" y="220" width="30" height="12"/>' +
    '<rect x="196" y="204" width="48" height="28"/><rect x="248" y="214" width="52" height="18"/>' +
    '<rect x="120" y="150" width="22" height="82"/><rect x="117" y="145" width="28" height="7"/><rect x="125" y="131" width="12" height="14"/>' +
    '<path d="M125 131q6-11 12 0z"/><path d="M131 113v8" stroke="#5a2d4a" stroke-width="1.6"/>' +
    '<path d="M160 232v-12a18 18 0 0 1 36 0v12z"/>' +
  '</g>' +
  '<g fill="#2f6b4f"><rect x="120" y="156" width="22" height="5"/><path d="M196 204l24-12 24 12z"/><path d="M8 210l22-10 22 10z"/><path d="M125 131q6-11 12 0z" opacity=".8"/></g>' +
  '<g class="hm-win" fill="#ffd27a"><rect x="128" y="172" width="3" height="6" rx="1.5"/><rect x="134" y="190" width="3" height="6" rx="1.5"/><rect x="22" y="219" width="3" height="4"/><rect x="214" y="214" width="3" height="5"/><rect x="264" y="222" width="3" height="4"/><rect x="62" y="225" width="3" height="3"/></g>' +
  '<rect x="0" y="212" width="300" height="46" fill="#f3a35a" opacity=".2"/>' +
'</g>' +
// Bab Boujloud: blue gate with a horseshoe arch
'<g class="px" data-d="7">' +
  '<rect x="40" y="172" width="220" height="132" fill="url(#hm-gate)"/>' +
  '<g fill="#1a467f">' + hmMerlons() + '</g>' +
  '<rect x="40" y="172" width="220" height="8" fill="#163a68"/>' +
  '<path d="M40 186h220M40 192h220" stroke="#5f97d6" stroke-width=".8" opacity=".5"/>' +
  '<rect x="92" y="184" width="116" height="120" fill="none" stroke="#e9a23b" stroke-width="2.2"/>' +
  '<rect x="97" y="189" width="106" height="115" fill="none" stroke="#f3d9a6" stroke-width=".9" stroke-dasharray="2 3"/>' +
  '<g clip-path="url(#hm-door)"><rect x="100" y="190" width="100" height="120" fill="#ffd690"/>' +
    '<circle cx="150" cy="268" r="44" fill="#fff4d0"/><rect x="104" y="280" width="92" height="24" fill="#e8935a"/>' +
    '<rect x="160" y="246" width="8" height="38" fill="#e8935a"/><rect x="158" y="242" width="12" height="5" fill="#e8935a"/><path d="M112 284v-8a9 9 0 0 1 18 0v8z" fill="#e8935a"/></g>' +
  '<path d="M112 304V258A44 44 0 1 1 188 258V304" fill="none" stroke="#e9a23b" stroke-width="3"/>' +
  '<path d="M106 304V258A49 49 0 1 1 194 258V304" fill="none" stroke="#f3d9a6" stroke-width="1.4" stroke-dasharray="3 3"/>' +
'</g>' +
'<circle class="hm-sunglow" cx="150" cy="266" r="78" fill="url(#hm-sun)"/>' +
// alley floor
'<path d="M78 302H222L300 380H0z" fill="url(#hm-floor)"/>' +
'<g fill="none" stroke="#7d4f31" stroke-width="1" opacity=".35"><path d="M66 314Q150 308 234 314M46 334Q150 326 254 334M20 358Q150 348 280 358M150 302V380M120 302L84 380M180 302L216 380M98 302L36 380M202 302L264 380"/></g>' +
'<ellipse cx="150" cy="312" rx="62" ry="10" fill="#ffe2a8" opacity=".5"/>' +
// side walls
'<g class="px" data-d="12">' +
  '<path d="M0 84L80 186V302L0 380z" fill="url(#hm-wl)"/>' +
  '<path d="M300 74L220 186V302L300 380z" fill="url(#hm-wr)"/>' +
  '<path d="M0 80L84 184M300 70L216 184" stroke="#2f6b4f" stroke-width="7" stroke-linecap="round"/>' +
  '<path d="M0 89L82 190M300 79L218 190" stroke="#1f4a36" stroke-width="2"/>' +
  // carved wooden window (mashrabiya)
  '<path d="M18 150L54 190V236L18 208z" fill="#6b4226"/>' +
  '<path d="M27 160V215M36 170V222M45 180V229M18 170L54 207M18 189L54 223" stroke="#d6a86f" stroke-width="1.1"/>' +
  '<path d="M18 150L54 190V236L18 208z" fill="none" stroke="#3e2414" stroke-width="2"/>' +
  // wooden ledge and the cat
  '<path d="M4 236L44 262V267L4 241z" fill="#7d4f31"/>' +
  '<g fill="#22171f"><ellipse cx="25" cy="240" rx="7" ry="8"/><circle cx="22" cy="230" r="5.2"/><path d="M17.5 227l.8-5.5 3.4 3.2zM23.5 225.5l3.4-4.2.9 5.4z"/></g>' +
  '<path class="hm-tail" d="M31 245q10 1 8-10" fill="none" stroke="#22171f" stroke-width="2.6" stroke-linecap="round"/>' +
  '<g class="hm-blink" fill="#ffd27a"><circle cx="20.4" cy="230" r=".95"/><circle cx="24.3" cy="230" r=".95"/></g>' +
  // rug hanging on the wall
  '<path d="M6 270L36 292V340L6 318z" fill="#a8322e"/>' +
  '<path d="M6 284L36 306M6 302L36 324" stroke="#e9a23b" stroke-width="2.2"/><path d="M6 293L36 315" stroke="#1d4e89" stroke-width="2.2"/>' +
  '<path d="M6 318L36 340" stroke="#f3d9a6" stroke-width="1.4" stroke-dasharray="1.5 2.5"/>' +
  // right: arched window with warm light, blue door, plants, wall lamp
  '<path d="M250 160V186L270 168V144Q258 138 250 160z" fill="#173c69"/>' +
  '<path class="hm-win" d="M253 162V180L267 167V149Q258 145 253 162z" fill="#ffd27a" opacity=".85"/>' +
  '<path d="M240 318V248Q249 228 262 238V334z" fill="#1d4e89"/><path d="M244 314V251Q250 238 258 244V328z" fill="#2a6bb5"/>' +
  '<circle cx="253" cy="290" r="1.8" fill="#e9a23b"/>' +
  '<path d="M226 296h14l-2 13h-10z" fill="#c8553d"/><g fill="#2f8a5b"><ellipse cx="230" cy="291" rx="3" ry="7" transform="rotate(-25 230 291)"/><ellipse cx="236" cy="290" rx="3" ry="7" transform="rotate(20 236 290)"/><ellipse cx="233" cy="287" rx="2.6" ry="8"/></g>' +
  '<path d="M224 208h12" stroke="#3e2414" stroke-width="2"/>' +
'</g>' +
'<g class="px" data-d="12">' + hmLantern(230, 208, -0.6) + '</g>' +
// rope with lanterns
'<g class="px" data-d="10">' +
  '<path d="M0 120Q150 170 300 112" stroke="#2b1d2a" stroke-width="1.4" fill="none"/>' +
  hmLantern(75, 138, 0) + hmLantern(150, 143, -1.2) + hmLantern(225, 134, -2.1) +
'</g>' +
// pigeons
'<g class="hm-birds"><g class="hm-flap"><path d="M0 0q5-5 10 0q5-5 10 0" stroke="#2b1d2a" stroke-width="1.8" fill="none"/></g>' +
  '<g class="hm-flap" style="animation-delay:-.25s"><path d="M24 -10q4-4 8 0q4-4 8 0" stroke="#2b1d2a" stroke-width="1.5" fill="none"/></g></g>' +
// the child and his box of wonders
'<g class="px" data-d="16"><g class="hm-kid">' +
  '<ellipse cx="150" cy="369" rx="21" ry="4" fill="#000" opacity=".22"/>' +
  '<circle class="hm-boxglow" cx="150" cy="332" r="30" fill="url(#hm-box)"/>' +
  '<path class="hm-rays" d="M143 336L130 292H170L157 336z" fill="url(#hm-ray)"/>' +
  '<path d="M135 367L141 326Q150 318 159 326L165 367z" fill="#f6efe1"/>' +
  '<path d="M150 327V366" stroke="#e0d3bc" stroke-width="1.4"/><path d="M135 366H165" stroke="#c8553d" stroke-width="2.2"/>' +
  '<path d="M141 326Q150 316 159 326Q150 331 141 326z" fill="#e8dcc6"/>' +
  '<path d="M140 336L138 328L160 326L161 336z" fill="#d9643a"/>' +
  '<rect x="140" y="336" width="21" height="14" rx="2" fill="#e9a23b" stroke="#b9741f" stroke-width="1"/>' +
  '<path d="M140 341h21" stroke="#b9741f" stroke-width="1"/>' +
  '<circle cx="140.5" cy="344" r="2.7" fill="#b9825a"/><circle cx="160.5" cy="344" r="2.7" fill="#b9825a"/>' +
  '<circle cx="150" cy="313" r="8.6" fill="#c08a60"/>' +
  '<path d="M141.5 309.5Q141.5 300 150 300Q158.5 300 158.5 309.5z" fill="#c0392b"/>' +
  '<path d="M156 302q4.5 2 3.4 7.4" stroke="#1f1f1f" stroke-width="1" fill="none"/>' +
  '<circle cx="146.8" cy="314" r="1.05" fill="#2b1d2a"/><circle cx="153.2" cy="314" r="1.05" fill="#2b1d2a"/>' +
  '<path d="M147.4 317.6q2.6 2 5.2 0" stroke="#6b3a22" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
  '<g class="hm-sparks" fill="#fff3c4"><circle cx="145" cy="330" r="1.6"/><circle cx="151" cy="328" r="1.2"/><circle cx="157" cy="331" r="1.7"/><circle cx="148" cy="333" r="1.1"/><circle cx="154" cy="326" r="1.4"/><circle cx="142" cy="327" r="1"/></g>' +
'</g></g>' +
'<rect width="300" height="380" fill="url(#hm-vig)" pointer-events="none"/>' +
'</svg>';

// ------------------------------------------------------------------ book covers (front art of the 3D books)
const COVER_OPEN = '<svg class="cover-svg" viewBox="0 0 140 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
export const BOOK_ART = {
  // La Boîte à merveilles: the open box glowing in the arch of Dar Chouafa
  boite: COVER_OPEN +
    '<defs><linearGradient id="cv-b-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10284a"/><stop offset="1" stop-color="#2a5f9e"/></linearGradient>' +
    '<radialGradient id="cv-b-glow"><stop offset="0" stop-color="#fff2c2"/><stop offset=".45" stop-color="#ffc861" stop-opacity=".55"/><stop offset="1" stop-color="#ffc861" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="cv-b-ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe7a6" stop-opacity=".75"/><stop offset="1" stop-color="#ffe7a6" stop-opacity="0"/></linearGradient></defs>' +
    '<rect width="140" height="200" fill="url(#cv-b-bg)"/>' +
    '<path d="M28 150V84A42 42 0 0 1 112 84V150z" fill="#0c1f3b"/>' +
    '<path d="M28 150V84A42 42 0 0 1 112 84V150" fill="none" stroke="#e9a23b" stroke-width="2.2"/>' +
    '<path d="M33 150V85A37 37 0 0 1 107 85V150" fill="none" stroke="#f3d9a6" stroke-width=".8" stroke-dasharray="2 2.5"/>' +
    '<path d="M64 44q4-6 8 0q-4 6-8 0" fill="#f3d9a6" opacity=".8"/>' +
    '<path class="cv-rays" d="M58 124L36 64H104L82 124z" fill="url(#cv-b-ray)"/>' +
    '<circle class="cv-glow" cx="70" cy="124" r="30" fill="url(#cv-b-glow)"/>' +
    '<path d="M55 126L52 116L86 113L85 126z" fill="#d9643a"/>' +
    '<rect x="54" y="126" width="32" height="18" rx="2.5" fill="#e9a23b" stroke="#b9741f"/>' +
    '<path d="M54 132h32" stroke="#b9741f"/><circle cx="70" cy="137" r="2" fill="#7a4a12"/>' +
    '<g class="cv-sparks" fill="#fff3c4"><circle cx="62" cy="118" r="1.6"/><circle cx="70" cy="114" r="1.2"/><circle cx="78" cy="118" r="1.8"/><circle cx="66" cy="110" r="1"/><circle cx="75" cy="108" r="1.3"/></g>' +
    '<path d="M28 150H112" stroke="#e9a23b" stroke-width="2.2"/>' +
    '<rect x="7" y="7" width="126" height="186" rx="5" fill="none" stroke="#e9a23b" stroke-opacity=".55"/>' +
    '</svg>',
  // Le Dernier Jour d'un condamné: a barred cell window, moonlight, the quill and the hourglass
  'dernier-jour': COVER_OPEN +
    '<defs><linearGradient id="cv-d-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d0a0f"/><stop offset="1" stop-color="#6d2228"/></linearGradient>' +
    '<linearGradient id="cv-d-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1a33"/><stop offset="1" stop-color="#34507f"/></linearGradient>' +
    '<linearGradient id="cv-d-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e3c0" stop-opacity=".35"/><stop offset="1" stop-color="#f3e3c0" stop-opacity="0"/></linearGradient></defs>' +
    '<rect width="140" height="200" fill="url(#cv-d-bg)"/>' +
    '<path class="cv-beam" d="M44 104H96L132 176H8z" fill="url(#cv-d-beam)"/>' +
    '<rect x="40" y="36" width="60" height="70" rx="3" fill="#120609" stroke="#4a2a2a" stroke-width="5"/>' +
    '<rect x="43" y="39" width="54" height="64" fill="url(#cv-d-sky)"/>' +
    '<circle cx="82" cy="56" r="8" fill="#f3e3c0"/><circle cx="82" cy="56" r="14" fill="#f3e3c0" opacity=".15"/>' +
    '<path d="M52 39v64M61 39v64M70 39v64M79 39v64M88 39v64M43 72h54" stroke="#241417" stroke-width="3"/>' +
    '<path d="M30 150l34-6 6 16-34 6z" fill="#efe4cf"/><path d="M36 152l22-4M38 157l22-4" stroke="#b9a785" stroke-width=".8"/>' +
    '<path d="M64 160Q86 132 104 120Q94 140 70 162z" fill="#f6f1e6" stroke="#c9b99a" stroke-width=".8"/><path d="M66 161L98 125" stroke="#c9b99a" stroke-width=".6"/>' +
    '<g transform="translate(106 140)"><path d="M-8-12h16M-8 12h16" stroke="#c99a52" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M-6-11Q0 0-6 11h12Q0 0 6-11z" fill="#f3e3c0" opacity=".25" stroke="#c99a52"/>' +
      '<path d="M-3 9h6l-3-5z" fill="#e9b56a"/><circle class="cv-sand" cx="0" cy="0" r=".9" fill="#e9b56a"/></g>' +
    '<rect x="7" y="7" width="126" height="186" rx="5" fill="none" stroke="#c99a52" stroke-opacity=".5"/>' +
    '</svg>',
  // Antigone: Thebes, a Greek temple under the sun, the theatre mask and the olive branch
  antigone: COVER_OPEN +
    '<defs><linearGradient id="cv-a-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#211640"/><stop offset="1" stop-color="#6a4ba0"/></linearGradient>' +
    '<radialGradient id="cv-a-sun"><stop offset="0" stop-color="#ffd58a"/><stop offset=".6" stop-color="#e9a23b" stop-opacity=".5"/><stop offset="1" stop-color="#e9a23b" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="140" height="200" fill="url(#cv-a-bg)"/>' +
    '<circle class="cv-glow" cx="70" cy="70" r="44" fill="url(#cv-a-sun)"/>' +
    '<circle cx="70" cy="70" r="17" fill="#f6c46a" opacity=".85"/>' +
    '<path d="M24 98L70 72L116 98z" fill="#eee3cf"/><path d="M34 95L70 76L106 95z" fill="none" stroke="#c8b796" stroke-width=".8"/>' +
    '<rect x="24" y="98" width="92" height="7" fill="#e2d4bb"/>' +
    '<g fill="#f3eadb"><rect x="30" y="106" width="9" height="44"/><rect x="50" y="106" width="9" height="44"/><rect x="81" y="106" width="9" height="44"/><rect x="101" y="106" width="9" height="44"/></g>' +
    '<path d="M33 108v40M36 108v40M53 108v40M56 108v40M84 108v40M87 108v40M104 108v40M107 108v40" stroke="#d3c4a6" stroke-width=".7"/>' +
    '<rect x="20" y="150" width="100" height="6" fill="#e2d4bb"/><rect x="14" y="156" width="112" height="5" fill="#cdbc9c"/>' +
    '<g transform="translate(70 128)"><path d="M-9-10Q0-15 9-10Q11 2 0 10Q-11 2-9-10z" fill="#f6f1e6"/>' +
      '<path d="M-6-4q2.5-2 5 0M1-4q2.5-2 5 0" stroke="#3a2a55" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M-3 4q3 2.5 6 0" stroke="#3a2a55" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>' +
    '<path d="M38 176Q70 164 102 176" stroke="#8fae64" stroke-width="1.4" fill="none"/>' +
    '<g fill="#9bb86f"><ellipse cx="48" cy="171" rx="5" ry="2" transform="rotate(-25 48 171)"/><ellipse cx="60" cy="167" rx="5" ry="2" transform="rotate(-12 60 167)"/><ellipse cx="80" cy="167" rx="5" ry="2" transform="rotate(12 80 167)"/><ellipse cx="92" cy="171" rx="5" ry="2" transform="rotate(25 92 171)"/></g>' +
    '<rect x="7" y="7" width="126" height="186" rx="5" fill="none" stroke="#e9a23b" stroke-opacity=".5"/>' +
    '</svg>'
};
