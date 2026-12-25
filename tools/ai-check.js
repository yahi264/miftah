// npm run ai:check — tells whether the AI is connected: providers found in .env, model chosen,
// and one small test correction (uses one request of the free quota).
'use strict';
const path = require('path');
const fs = require('fs');

// same .env reader as server.js
try {
  fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach(function (line) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch (e) { console.log('Pas de fichier .env : copie .env.example en .env.'); }

const ai = require('../server/ai');

(async function () {
  const p = ai.getProvider();
  if (!p) {
    console.log('\nAucune IA connectée. Dans .env : AI_PROVIDER=groq (ou gemini…) et la clé, par ex. GROQ_API_KEY=…');
    process.exit(1);
  }
  console.log('\nOrdre des IA : ' + p.name);
  const v = ai.validate({
    task: 'essay',
    sujet: 'La solitude peut-elle être une richesse pour un enfant ?',
    answer: 'Dans le roman, Sidi Mohammed est souvent seul. la solitude peut elle être une richesse ?\n\nD’abord, être seul aide a rêver parceque on invente des histoires.\n\nCependant, un enfant a besoin des autres.\n\nPour conclure, un peu de solitude est utile.'
  });
  const t0 = Date.now();
  try {
    const r = await ai.run(p, v.payload);
    console.log('Modèles : ' + p.status().map(function (s) { return s.provider + ' = ' + (s.model || '—') + (s.paused ? ' (en pause)' : ''); }).join(', '));
    console.log('Test réussi en ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s : note ' + r.score + '/10 (Discours ' + r.discours + ', Langue ' + r.langue + ')');
    console.log('Bilan : ' + (r.resume || ''));
    (r.erreurs || []).slice(0, 4).forEach(function (e) { console.log('  • ' + e.faux + ' → ' + e.correct); });
  } catch (e) {
    console.log('Échec : ' + e.message + '. Regarde les messages [ai] ci-dessus (clé fausse, quota atteint, modèle inconnu…).');
    process.exit(1);
  }
})();
