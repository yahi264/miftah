// « Radiographie » of an original text (Le Dernier Jour, public domain): highlights what exam questions ask about
// (lexical fields, the narrator's « je », connectors, comparisons, direct speech, exclamations and questions) and
// counts it for the chapter. Marks are added on the text nodes, so the audio reader's sentence spans stay as they are.
// These are clues found automatically: the panel says so, the student checks each word in its context.
import { icon } from './icons.js';
import { CONNECTEURS } from './data/method.js';

// word lists (written for Miftah). A trailing * = the word and its endings (mort* : mort, morte, mortel…)
export const FIELDS = [
  { id: 'mort', label: 'La mort (et la vie)', ar: 'الموت', ask: 'Relève le champ lexical de la mort.',
    w: ['mort*', 'mourir', 'meur*', 'mourra*', 'mourant*', 'tuer', 'tué*', 'tue', 'guillotin*', 'échafaud*', 'couperet', 'couteau', 'exécut*',
      'bourreau*', 'supplic*', 'sang', 'sanglant*', 'sanguin*', 'cadavre*', 'tombe*', 'tombeau*', 'cercueil*', 'agonie', 'agonis*', 'condamn*', 'peine de mort',
      'décapit*', 'cimetière*', 'deuil', 'funèbre*', 'linceul', 'fosse', 'tête*', 'cou', 'vie', 'vivre', 'vivant*'] },
  { id: 'prison', label: 'L’enfermement', ar: 'السجن', ask: 'Relève le champ lexical de la prison (de l’enfermement).',
    w: ['prison*', 'cachot*', 'cellule*', 'cabanon*', 'Bicêtre', 'Conciergerie', 'geôlier*', 'guichetier*', 'gardien*', 'verrou*', 'grille*',
      'barreau*', 'mur', 'murs', 'muraille*', 'fers', 'chaîne*', 'cadenas', 'serrure*', 'clef*', 'clé*', 'captif*', 'captivité', 'enferm*',
      'bagne*', 'forçat*', 'galérien*', 'préau', 'camisole', 'gendarme*', 'détenu*', 'cage', 'enfermé*'] },
  { id: 'temps', label: 'Le temps qui passe', ar: 'الزمن', ask: 'Montre que le temps obsède le narrateur.',
    w: ['heure*', 'minute*', 'seconde*', 'jour', 'jours', 'journée*', 'nuit*', 'semaine*', 'mois', 'an', 'ans', 'année*', 'demain', 'aujourd’hui',
      'aujourd\'hui', 'hier', 'horloge*', 'temps', 'instant*', 'moment*', 'matin*', 'soir*', 'midi', 'bientôt', 'déjà', 'toujours', 'jamais',
      'attente', 'attend*', 'dernier', 'dernière*', 'derniers'] },
  { id: 'peur', label: 'La peur et la souffrance', ar: 'الخوف والألم', ask: 'Relève le champ lexical de la peur (ou de la souffrance).',
    w: ['peur*', 'terreur*', 'terrible*', 'effroi', 'effray*', 'angoiss*', 'horreur*', 'horribl*', 'épouvant*', 'désespoir', 'désespér*',
      'frisson*', 'trembl*', 'larme*', 'pleur*', 'sanglot*', 'souffr*', 'douleur*', 'douloureu*', 'misère*', 'misérabl*', 'pitié', 'honte',
      'rage', 'cri', 'cris', 'crier', 'crie', 'criait', 'crient', 'hurl*', 'affreu*', 'malheur*', 'malheureu*', 'torture*', 'angoisse*', 'agonie'] },
  { id: 'je', label: 'Le narrateur (« je »)', ar: 'السارد', ask: 'Qui parle ? Le récit est à la 1re personne : point de vue interne.',
    w: ['je', 'j’', 'j\'', 'me', 'm’', 'm\'', 'moi', 'mon', 'ma', 'mes', 'moi-même'] },
  { id: 'conn', label: 'Les connecteurs', ar: 'أدوات الربط', ask: 'Relève les connecteurs et donne leur valeur (opposition, cause…).',
    w: [] },
  { id: 'comp', label: 'Les comparaisons', ar: 'التشبيه', ask: 'Relève une comparaison : le comparé, l’outil, le comparant.',
    w: ['comme', 'tel que', 'telle que', 'tels que', 'telles que', 'pareil à', 'pareille à', 'semblable à', 'semblables à', 'ainsi que',
      'de même que', 'on dirait', 'ressembl*'] }
];
// connectors from the method page, without « comme » (a comparison here) and with a few frequent ones
CONNECTEURS.forEach(function (g) { g.mots.forEach(function (m) { if (m !== 'comme' && m !== 'ainsi') FIELDS[5].w.push(m); }); });
['puis', 'alors', 'néanmoins', 'd’ailleurs', 'or', 'aussi', 'enfin', 'pourtant'].forEach(function (m) { if (FIELDS[5].w.indexOf(m) === -1) FIELDS[5].w.push(m); });

const SENT = [
  { id: 'dlg', label: 'Les paroles rapportées', ar: 'الحوار', ask: 'Repère le discours direct : guillemets, tirets, verbes de parole.' },
  { id: 'excl', label: 'Exclamations et questions', ar: 'التعجب والاستفهام', ask: 'Quel est l’effet des phrases exclamatives et interrogatives ? (registre pathétique, angoisse)' }
];

const L = 'A-Za-zÀ-ÖØ-öø-ÿŒœ';
function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function termRe(t) {
  const star = /\*$/.test(t), base = esc(t.replace(/\*$/, '')).replace(/['’]/g, '[\'’]').replace(/ /g, '\\s+');
  return base + (star ? '[' + L + ']*' : '');
}
// one regex per field: (start or not-a-letter)(the word)(not-a-letter or end), no look-behind (old phones)
const RE = {};
FIELDS.forEach(function (f) {
  const terms = f.w.slice().sort(function (a, b) { return b.length - a.length; }).map(termRe);
  const apos = f.id === 'je';
  RE[f.id] = new RegExp('(^|[^' + L + '])(' + terms.join('|') + ')' + (apos ? '(?=[^' + L + ']|$)|(^|[^' + L + '])([jm][\'’])' : '(?=[^' + L + ']|$)'), 'gi');
});

export function xrayPanel() {
  const chips = FIELDS.concat(SENT).map(function (f) {
    return '<button type="button" class="xr-chip xr-c-' + f.id + '" data-xr="' + f.id + '" aria-pressed="false"><span class="xr-dot"></span>' + f.label +
      '<b class="xr-n" data-xr-n="' + f.id + '"></b></button>';
  }).join('');
  return '<details class="card xr" id="xr"><summary><span class="xr-ico">' + icon('search') + '</span><span><strong>Radiographie du texte</strong>' +
    '<small>Surligne ce que demandent les questions d’examen</small></span></summary>' +
    '<div class="xr-chips">' + chips + '</div><p class="xr-ask" id="xr-ask" aria-live="polite"></p>' +
    '<p class="xr-warn">' + icon('alert') + ' Repères trouvés automatiquement : vérifie chaque mot dans sa phrase avant de l’écrire sur ta copie.</p></details>';
}

function unmark(root, id) {
  const ms = root.querySelectorAll('mark.xr-' + id);
  for (let i = 0; i < ms.length; i++) {
    const m = ms[i], p = m.parentNode;
    p.replaceChild(document.createTextNode(m.textContent), m);
    p.normalize();
  }
}
function markField(root, f) {
  const re = RE[f.id];
  let count = 0;
  const holders = root.querySelectorAll('.rd-fr');
  for (let h = 0; h < holders.length; h++) {
    const walker = document.createTreeWalker(holders[h], NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    while (walker.nextNode()) { if (!walker.currentNode.parentNode.closest('mark')) nodes.push(walker.currentNode); }
    nodes.forEach(function (node) {
      const text = node.nodeValue;
      re.lastIndex = 0;
      if (!re.test(text)) return;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      while ((m = re.exec(text))) {
        const pre = m[1] !== undefined ? m[1] : (m[3] || '');
        const word = m[2] !== undefined ? m[2] : m[4];
        if (!word) { re.lastIndex++; continue; }
        const start = m.index + pre.length;
        if (start > last) frag.appendChild(document.createTextNode(text.slice(last, start)));
        const mk = document.createElement('mark');
        mk.className = 'xr-m xr-' + f.id;
        mk.textContent = word;
        frag.appendChild(mk);
        last = start + word.length;
        re.lastIndex = last;
        count++;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }
  return count;
}
// sentences: a paragraph of direct speech (opens with a dash or holds « … »), a sentence ending with ! or ?
function markSentences(root, id, on) {
  let count = 0;
  if (id === 'dlg') {
    const ps = root.querySelectorAll('.rd-p');
    for (let i = 0; i < ps.length; i++) {
      const t = ps[i].textContent.trim();
      const yes = /^[—–-]/.test(t) || /«[^»]{2,}»/.test(t);
      ps[i].classList.toggle('xr-dlg', on && yes);
      if (yes) count++;
    }
  } else {
    const ss = root.querySelectorAll('.rd-s');
    for (let j = 0; j < ss.length; j++) {
      const yes = /[!?][»”"’)\s]*$/.test(ss[j].textContent.trim());
      ss[j].classList.toggle('xr-excl', on && yes);
      if (yes) count++;
    }
  }
  return count;
}

export function setupXray(reader) {
  const box = document.getElementById('xr');
  if (!box || !reader) return;
  const on = {};
  const all = FIELDS.concat(SENT);
  function find(id) { for (let i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }
  function setCount(id, n) {
    const el = box.querySelector('[data-xr-n="' + id + '"]');
    if (el) el.textContent = n ? String(n) : '0';
  }
  box.addEventListener('click', function (e) {
    const chip = e.target.closest('[data-xr]');
    if (!chip) return;
    const id = chip.getAttribute('data-xr'), f = find(id);
    on[id] = !on[id];
    chip.setAttribute('aria-pressed', on[id] ? 'true' : 'false');
    chip.classList.toggle('on', on[id]);
    let n;
    if (id === 'dlg' || id === 'excl') n = markSentences(reader, id, on[id]);
    else if (on[id]) n = markField(reader, f);
    else { unmark(reader, id); n = null; }
    if (n !== null) setCount(id, n);
    const ask = document.getElementById('xr-ask');
    if (ask) ask.innerHTML = on[id] ? icon('exam') + ' <b>À l’examen :</b> ' + f.ask + ' <span lang="ar" dir="rtl">' + f.ar + '</span>' : '';
  });
}
