// Offline feedback used when the AI is not connected (or the phone has no internet).
// It does not "understand" the answer like an AI; it checks the key ideas and the form.

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ');
}

function wordCount(s) {
  const m = String(s || '').trim().match(/\S+/g);
  return m ? m.length : 0;
}

// keys: ["solitude", "Dar Chouafa|maison"] — "a|b" means either word counts.
export function checkAnswer(answer, keys, opts) {
  const o = opts || {};
  const text = norm(answer);
  const points = [];
  const words = wordCount(answer);

  if (words === 0) {
    return { score: 0, scoreMax: 10, resume: 'Écris ta réponse avant de demander une correction.', points: [] };
  }

  const found = [];
  const missing = [];
  (keys || []).forEach(function (k) {
    const variants = k.split('|');
    const ok = variants.some(function (v) { return text.indexOf(norm(v).trim()) !== -1; });
    (ok ? found : missing).push(variants[0]);
  });

  if (found.length) points.push({ type: 'ok', text: 'Idées clés présentes : ' + found.join(', ') + '.' });
  if (missing.length) points.push({ type: 'warn', text: 'Pense aussi à parler de : ' + missing.join(', ') + '.' });

  const trimmed = String(answer).trim();
  if (!/^[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜ«"]/.test(trimmed)) {
    points.push({ type: 'err', text: 'Commence ta phrase par une majuscule.' });
  }
  if (!/[.!?»"]$/.test(trimmed)) {
    points.push({ type: 'err', text: 'Termine ta phrase par un point.' });
  }
  if (words < (o.minWords || 6)) {
    points.push({ type: 'warn', text: 'Ta réponse est très courte : réponds par une phrase complète qui reprend la question.' });
  }
  if (/\b(parceque|apres|tres|ca)\b/.test(String(answer).toLowerCase())) {
    points.push({ type: 'err', text: 'Attention à l’orthographe : « parce que », « après », « très », « ça ».' });
  }

  const total = (keys || []).length || 1;
  const ratio = found.length / total;
  const score = Math.round(ratio * 10);
  let resume;
  if (ratio >= 0.8) resume = 'Très bien ! Ta réponse contient l’essentiel.';
  else if (ratio >= 0.5) resume = 'Bon début. Il manque quelques idées importantes.';
  else resume = 'Ta réponse est incomplète. Relis le résumé du chapitre et compare avec la réponse modèle.';

  return { score: score, scoreMax: 10, resume: resume, points: points };
}

const CONNECTEURS = [
  'tout d abord', 'd abord', 'premierement', 'ensuite', 'de plus', 'en outre', 'par ailleurs', 'enfin',
  'cependant', 'pourtant', 'toutefois', 'mais', 'en revanche', 'neanmoins',
  'car', 'parce que', 'puisque', 'en effet', 'donc', 'ainsi', 'c est pourquoi', 'par consequent',
  'par exemple', 'notamment', 'en conclusion', 'pour conclure', 'en somme', 'bref'
];

export function checkEssay(text) {
  const t = norm(text);
  const words = wordCount(text);
  const paragraphs = String(text || '').split(/\n\s*\n|\n/).filter(function (p) { return p.trim().length > 20; }).length;
  const used = CONNECTEURS.filter(function (c) { return t.indexOf(c) !== -1; });

  if (words === 0) {
    return { score: 0, scoreMax: 6, resume: 'Écris ton texte avant de demander une correction.', points: [] };
  }

  const crit = [
    { ok: words >= 120 && words <= 260, okText: 'Longueur correcte (' + words + ' mots, environ 15 lignes).', koText: 'Longueur : ' + words + ' mots. Vise environ 130 à 200 mots (une quinzaine de lignes).' },
    { ok: paragraphs >= 3, okText: 'Texte organisé en paragraphes (' + paragraphs + ').', koText: 'Organise ton texte en au moins 3 paragraphes : introduction, développement, conclusion.' },
    { ok: used.length >= 4, okText: 'Bons connecteurs logiques : ' + used.slice(0, 6).join(', ') + '.', koText: 'Utilise plus de connecteurs logiques (d’abord, ensuite, de plus, cependant, en conclusion…).' },
    { ok: /\b(je pense|a mon avis|selon moi|je crois|pour ma part|personnellement|j estime)\b/.test(t), okText: 'Tu donnes clairement ton point de vue.', koText: 'Donne clairement ton avis : « À mon avis… », « Je pense que… ».' },
    { ok: /\b(par exemple|comme|ainsi|notamment|prenons)\b/.test(t), okText: 'Tu illustres tes arguments par des exemples.', koText: 'Ajoute des exemples (du roman ou de la vie) pour appuyer tes arguments.' },
    { ok: /\b(en conclusion|pour conclure|en somme|bref|en definitive|finalement)\b/.test(t), okText: 'Ton texte a une conclusion.', koText: 'Termine par une conclusion (« Pour conclure… ») qui résume ta position.' }
  ];

  let score = 0;
  const points = crit.map(function (c) {
    if (c.ok) score++;
    return { type: c.ok ? 'ok' : 'warn', text: c.ok ? c.okText : c.koText };
  });

  const resume = score >= 5 ? 'Ton texte respecte bien la méthode du texte argumentatif.'
    : score >= 3 ? 'Ton texte est sur la bonne voie. Améliore les points signalés.'
      : 'Ton texte ne suit pas encore la méthode. Relis le plan modèle et recommence.';

  return { score: score, scoreMax: 6, resume: resume, points: points, unit: 'critères respectés' };
}

// ---------------------------------------------------------------- production écrite: estimated mark /10
// Same grid as the regional exam: Discours /5 (consigne, cohérence, organisation) + Langue /5.
// Offline we cannot "read" the text like a teacher: we check the method and catch frequent mistakes.

const STOP = ('pensez rediger redigez texte votre point argument arguments exemples exemple precis precises pertinents justifiant ' +
  'justifiez organisez reflexion appuyant developpement argumente exposez quinzaine lignes selon donnez certaines personnes ' +
  'pourquoi encore aujourd societe simplement').split(' ');

// [pattern on the lower-case text, what was written, correction, rule]
const LANG_ERRORS = [
  [/\bparceque\b/, 'parceque', 'parce que', 'S’écrit en deux mots.'],
  [/\bapres\b/, 'apres', 'après', 'Accent grave sur le e.'],
  [/\btres\b/, 'tres', 'très', 'Accent grave sur le e.'],
  [/\bdeja\b/, 'deja', 'déjà', 'Deux accents.'],
  [/\bca\b/, 'ca', 'ça', 'Le pronom prend une cédille.'],
  [/\bmeme\b/, 'meme', 'même', 'Accent circonflexe.'],
  [/\betre\b/, 'etre', 'être', 'Accent circonflexe.'],
  [/\bproblemes?\b/, 'probleme', 'problème', 'Accent grave.'],
  [/\bsociete\b/, 'societe', 'société', 'Deux accents aigus.'],
  [/\beleves?\b/, 'eleve', 'élève', 'Accents aigu puis grave.'],
  [/\becoles?\b/, 'ecole', 'école', 'Accent aigu.'],
  [/\baujourd ?hui\b/, 'aujourdhui', 'aujourd’hui', 'Avec une apostrophe.'],
  [/\bsi ils?\b/, 'si il', 's’il', 'Élision : « si » devient « s’ » devant « il ».'],
  [/\bla plus part\b/, 'la plus part', 'la plupart', 'En un seul mot.'],
  [/\bbeaucoup des\b/, 'beaucoup des', 'beaucoup de', 'Après « beaucoup », on écrit « de ».'],
  [/\bmalgres\b/, 'malgrés', 'malgré', 'Jamais de s.'],
  [/\bplusieur\b/, 'plusieur', 'plusieurs', 'Toujours un s.'],
  [/(^|[.!?]\s+|\s)a mon avis\b/, 'a mon avis', 'à mon avis', 'La préposition « à » prend un accent.'],
  [/\bc est\b/, 'c est', 'c’est', 'Avec une apostrophe.'],
  [/\bon a pas\b/, 'on a pas', 'on n’a pas', 'La négation a deux parties : ne… pas.'],
  [/\bles gens est\b/, 'les gens est', 'les gens sont', '« Les gens » est un pluriel.'],
  [/\bmalheuresement\b/, 'malheuresement', 'malheureusement', 'Orthographe.'],
  [/\benfaite?\b/, 'enfaite', 'en fait', 'En deux mots.'],
  [/\bquelque soit\b/, 'quelque soit', 'quel que soit', 'En trois mots, accordé.'],
  [/\b(apprend|apprennent|apprendre|commence|commencent|aide|aident|continue|continuent|pense|habitue|habitué|réussit|reussit) a [a-zéèêàâîôû]+/, null, function (m) { return m.replace(/ a /, ' à '); }, 'Devant un verbe, la préposition « à » prend un accent.'],
  [/\bil faut que (il|on|nous|vous|ils|je|tu) (va|vont|peut|peuvent|fait|font|est|sont)\b/, 'il faut que … + indicatif', 'il faut que … + subjonctif', 'Après « il faut que », on met le subjonctif (aille, puisse, fasse, soit).']
];
const SMS = /\b(bcp|pk|pq|tjrs?|stp|svp|mdr|slt|cv|jsp|tkt)\b/;
const SMS_FULL = { bcp: 'beaucoup', pk: 'pourquoi', pq: 'pourquoi', tjr: 'toujours', tjrs: 'toujours', stp: 's’il te plaît', svp: 's’il vous plaît', mdr: '(à supprimer)', slt: 'bonjour', cv: 'ça va', jsp: 'je ne sais pas', tkt: 'ne t’inquiète pas' };
const PRETTY = { 'd abord': 'd’abord', 'tout d abord': 'tout d’abord', 'premierement': 'premièrement', 'neanmoins': 'néanmoins', 'c est pourquoi': 'c’est pourquoi', 'par consequent': 'par conséquent', 'en definitive': 'en définitive' };

function round05(x) { return Math.round(x * 2) / 2; }

export function gradeEssay(text, sujet) {
  const raw = String(text || '');
  const words = wordCount(raw);
  if (!words) return { score: 0, scoreMax: 10, discours: 0, langue: 0, resume: 'Écris ton texte avant de demander une correction.', points: [], erreurs: [], criteres: [] };

  const t = norm(raw);
  const low = raw.toLowerCase().replace(/[’']/g, ' ');
  const paras = raw.split(/\n\s*\n|\n/).filter(function (p) { return p.trim().length > 20; });
  const used = CONNECTEURS.filter(function (c) { return t.indexOf(c) !== -1; });
  const opinion = /\b(je pense|a mon avis|selon moi|je crois|pour ma part|personnellement|j estime|je suis convaincu|il me semble)\b/.test(t);
  const example = /\b(par exemple|comme|notamment|prenons|ainsi|tel que|telle que)\b/.test(t);
  const conclusion = /\b(en conclusion|pour conclure|en somme|bref|en definitive|finalement|en fin de compte)\b/.test(t);
  const keys = norm(sujet).match(/[a-z]{6,}/g) || [];
  const topic = keys.filter(function (k, i) { return STOP.indexOf(k) === -1 && keys.indexOf(k) === i; });
  const onTopic = topic.filter(function (k) { return t.indexOf(k.slice(0, Math.max(6, k.length - 2))) !== -1; }).length;

  // Discours /5
  const consigne = Math.min(2, (onTopic >= 2 ? 1 : onTopic ? 0.5 : 0) + (opinion ? 0.5 : 0) + (words >= 100 ? 0.5 : 0));
  const organisation = Math.min(1.5, (paras.length >= 3 ? 1 : paras.length === 2 ? 0.5 : 0) + (conclusion ? 0.5 : 0));
  const coherence = Math.min(1.5, (used.length >= 5 ? 1 : used.length >= 3 ? 0.5 : 0) + (example ? 0.5 : 0));
  let discours = consigne + organisation + coherence;

  // Langue /5
  const erreurs = [];
  LANG_ERRORS.forEach(function (e) {
    const m = low.match(e[0]);
    if (!m) return;
    const found = m[0].trim();
    erreurs.push({ faux: e[1] || found, correct: typeof e[2] === 'function' ? e[2](found) : e[2], regle: e[3] });
  });
  const sentences = raw.split(/[.!?]+/).filter(function (s) { return s.trim(); });
  const lowStart = raw.match(/[.!?]\s+[a-zàâçéèêëîïôûù]/g) || [];
  const avg = words / Math.max(1, sentences.length);
  // Langue /5 = spelling and grammar /3 + capitals and punctuation /1 + vocabulary /1
  const orth = 3 - Math.min(3, erreurs.length * 0.5);
  let ponct = 1;
  const lowWord = raw.match(/[.!?]\s+([a-zàâçéèêëîïôûù][^\s,.;:!?]*)/);
  if (lowWord || !/^[\s«"]*[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜ]/.test(raw)) {
    ponct -= 0.5;
    const w = lowWord ? lowWord[1] : (raw.trim().match(/^\S+/) || [''])[0];
    erreurs.push({ faux: w, correct: w.charAt(0).toUpperCase() + w.slice(1), regle: 'Une phrase commence par une majuscule, au début du texte et après un point.' });
  }
  if (avg > 35) ponct -= 0.5;
  let vocab = 1;
  const sms = low.match(SMS);
  if (sms) { vocab -= 0.5; erreurs.push({ faux: sms[1], correct: SMS_FULL[sms[1]] || 'le mot complet', regle: 'Pas de langage SMS dans une copie.' }); }
  const freq = {};
  (t.match(/[a-z]{5,}/g) || []).forEach(function (w) { freq[w] = (freq[w] || 0) + 1; });
  const repeated = Object.keys(freq).filter(function (w) { return freq[w] >= 5 && topic.indexOf(w) === -1; });
  if (repeated.length) vocab -= 0.5;
  let langue = Math.max(0, orth) + Math.max(0, ponct) + Math.max(0, vocab);
  if (words < 60) langue = Math.min(langue, 2); // too short to show the language
  langue = Math.max(0.5, langue);

  // a text far from the expected length cannot get full marks
  if (words < 90) { const k = Math.max(0.3, words / 90); discours *= k; langue *= k; }
  discours = round05(discours); langue = round05(langue);
  const score = round05(discours + langue);

  const points = [];
  points.push({ type: words >= 130 && words <= 260 ? 'ok' : 'warn', text: words >= 130 && words <= 260 ? 'Bonne longueur : ' + words + ' mots, environ une quinzaine de lignes.' : 'Longueur : ' + words + ' mots. Vise 130 à 220 mots (une quinzaine de lignes).' });
  points.push(onTopic >= 2 ? { type: 'ok', text: 'Tu restes dans le sujet.' } : { type: 'warn', text: 'Reprends les mots clés du sujet pour montrer que tu y réponds bien.' });
  points.push(opinion ? { type: 'ok', text: 'Ton point de vue est clair.' } : { type: 'warn', text: 'Donne clairement ton avis : « À mon avis… », « Je pense que… ».' });
  points.push(paras.length >= 3 ? { type: 'ok', text: 'Texte organisé en ' + paras.length + ' paragraphes.' } : { type: 'warn', text: 'Fais au moins 3 paragraphes : introduction, développement, conclusion (va à la ligne entre chaque).' });
  points.push(used.length >= 4 ? { type: 'ok', text: 'Connecteurs variés : ' + used.slice(0, 5).map(function (c) { return PRETTY[c] || c; }).join(', ') + '.' } : { type: 'warn', text: 'Ajoute des connecteurs : d’abord, ensuite, de plus, cependant, en conclusion…' });
  points.push(example ? { type: 'ok', text: 'Tes arguments sont illustrés par des exemples.' } : { type: 'warn', text: 'Appuie chaque argument par un exemple (du roman ou de la vie).' });
  if (!conclusion) points.push({ type: 'warn', text: 'Termine par une conclusion : « Pour conclure… », qui rappelle ta position.' });
  if (repeated.length) points.push({ type: 'warn', text: 'Mots répétés souvent : ' + repeated.slice(0, 3).join(', ') + '. Cherche des synonymes.' });
  if (avg > 35) points.push({ type: 'warn', text: 'Tes phrases sont très longues : coupe-les avec des points.' });

  const resume = score >= 8 ? 'Très bon texte : il respecte bien la méthode.'
    : score >= 6 ? 'Bon texte. Corrige les points signalés pour gagner des points.'
      : score >= 4 ? 'Texte encore fragile. Suis le plan et ajoute des connecteurs et des exemples.'
        : 'Ton texte ne suit pas encore la méthode. Prépare le plan d’abord, puis rédige.';

  return {
    score: score, scoreMax: 10, discours: discours, langue: langue, resume: resume, points: points, erreurs: erreurs.slice(0, 10),
    criteres: [
      { nom: 'Respect de la consigne', note: round05(consigne), max: 2 },
      { nom: 'Organisation', note: round05(organisation), max: 1.5 },
      { nom: 'Cohérence et arguments', note: round05(coherence), max: 1.5 }
    ],
    criteresLangue: [
      { nom: 'Orthographe et grammaire', note: round05(Math.max(0, orth)), max: 3 },
      { nom: 'Majuscules et ponctuation', note: round05(Math.max(0, ponct)), max: 1 },
      { nom: 'Vocabulaire', note: round05(Math.max(0, vocab)), max: 1 }
    ]
  };
}
