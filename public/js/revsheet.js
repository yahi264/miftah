// « Fiche veille d'examen » (#/livre/:id/fiche): everything to know about one work on one page, to read or print.
// Our own words for La Boîte à merveilles and Antigone; short quotes only from Le Dernier Jour (public domain, checked in dernier-texte.js).
import { getBook } from './data/books.js';
import { REELS } from './data/exams.js';
import { FIGURES } from './data/method.js';
import { BOOK_ART } from './art.js';
import { esc, view } from './ui.js';
import { icon } from './icons.js';

const QUOTES = {
  'dernier-jour': [
    ['I', 'Condamné à mort ! Voilà cinq semaines que j’habite avec cette pensée, toujours seul avec elle, toujours glacé de sa présence, toujours courbé sous son poids !', 'L’idée fixe : la mort est déjà là, dès la première ligne.'],
    ['III', 'Les hommes sont tous condamnés à mort avec des sursis indéfinis.', 'Une réflexion sur la condition humaine : tout homme va mourir, seule la date change.'],
    ['IX', 'Je viens de faire mon testament. À quoi bon ?', 'Le désespoir et la pensée de sa famille, qui restera sans rien.'],
    ['XLIX', 'Ah ! les misérables ! il me semble qu’on monte l’escalier… QUATRE HEURES.', 'La fin brutale : le récit s’arrête à l’heure de l’exécution.']
  ]
};

function plain(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function firstSentence(s) { const t = plain(s); const m = t.match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : t; }

export function revSheetView(id) {
  const b = getBook(id);
  if (!b || !b.available) return { title: 'Introuvable', html: view(['<div class="card center"><h1>Œuvre introuvable</h1><p><a class="btn" href="#/oeuvres">Les œuvres</a></p></div>']) };
  const U = b.unitLabel === 'Partie' ? 'Les parties' : 'Les chapitres';
  const exams = REELS.filter(function (e) { return e.book === b.id || e.alsoBook === b.id; });
  const block = function (ico, title, inner, cls) { return '<section class="rs-block' + (cls ? ' ' + cls : '') + '"><h2>' + icon(ico) + ' ' + title + '</h2>' + inner + '</section>'; };

  const html = view([
    '<div class="rs-tools no-print"><a class="btn btn-ghost" href="#/livre/' + b.id + '">' + icon('arrow') + ' L’œuvre</a>' +
      '<button type="button" class="btn btn-gold" data-action="print">' + icon('print') + ' Imprimer ou enregistrer en PDF</button></div>',
    '<article class="rs-sheet" style="--c:' + b.color + '">' +
      '<header class="rs-top"><span class="book rs-cover"><span class="book-front">' + (BOOK_ART[b.id] || '') + '<span class="book-title">' + esc(b.title) + '</span></span></span>' +
        '<div><span class="rs-kick">' + icon('key') + ' Fiche veille d’examen · Miftah</span><h1>' + esc(b.title) + '</h1>' +
        '<p class="rs-sub">' + esc(b.author) + ' · ' + plain(b.genre) + ' · ' + b.year + '</p></div></header>' +
      '<div class="rs-cols">' +
        block('id', 'Fiche d’identité', '<dl class="rs-fiche">' + (b.fiche || []).map(function (f) { return '<dt>' + f[0] + '</dt><dd>' + f[1] + '</dd>'; }).join('') + '</dl>') +
        block('book-open', 'L’histoire en bref', '<p>' + b.short + '</p>') +
        block('users', 'Les personnages', '<ul class="rs-list">' + (b.personnages || []).map(function (p) { return '<li><b>' + esc(p.nom) + '</b> : ' + plain(p.role) + '</li>'; }).join('') + '</ul>') +
        block('layers', 'Les thèmes', '<ul class="rs-list">' + (b.themes || []).map(function (t) { return '<li><b>' + plain(t.titre) + '</b> : ' + esc(firstSentence((t.fr || [])[0])) + '</li>'; }).join('') + '</ul>') +
        block('route', U + ' en une ligne', '<ol class="rs-ch">' + b.chapters.map(function (c) { return '<li><b>' + c.n + '.</b> ' + esc(c.title) + '</li>'; }).join('') + '</ol>', 'wide') +
        (QUOTES[b.id] ? block('chat', 'Citations à connaître', '<ul class="rs-q">' + QUOTES[b.id].map(function (q) {
          return '<li><q>' + esc(q[1]) + '</q><small>Chapitre ' + q[0] + ' · ' + esc(q[2]) + '</small></li>'; }).join('') + '</ul>', 'wide') : '') +
        block('sparkles', 'Les figures qui tombent souvent', '<ul class="rs-list">' + FIGURES.slice(0, 6).map(function (f) { return '<li><b>' + esc(f.nom) + '</b> : ' + esc(f.def) + '</li>'; }).join('') + '</ul>') +
        block('exam', 'Déjà tombé aux examens régionaux', exams.length ? '<ul class="rs-list">' + exams.map(function (e) {
          return '<li><b>' + esc(e.region || '') + ' ' + (e.year || '') + '</b> : ' + esc(e.title || '') + (e.extrait && e.extrait.chapter ? ' (' + b.unitLabel.toLowerCase() + ' ' + e.extrait.chapter + ')' : '') +
            (e.writing && e.writing.sujet ? '<br><small>Écrit : ' + esc(e.writing.sujet.length > 150 ? e.writing.sujet.slice(0, 147) + '…' : e.writing.sujet) + '</small>' : '') + '</li>';
        }).join('') + '</ul>' : '<p class="muted">Pas encore d’examen réel dans Miftah pour cette œuvre : entraîne-toi avec les examens blancs.</p>') +
        block('check', 'Le jour J', '<ul class="rs-list"><li>Lis les questions avant le texte.</li><li>Environ 1 h pour les questions, 50 min pour l’écrit, 10 min pour relire.</li>' +
          '<li>Figure de style : nomme-la, cite le passage, explique son effet.</li><li>Écrit : introduction, 2 arguments avec exemples, conclusion, des connecteurs.</li>' +
          '<li>Relis les accords, la conjugaison et la ponctuation.</li></ul>') +
      '</div>' +
      '<p class="rs-foot">' + (b.fullText ? 'Les citations viennent du texte de Victor Hugo (domaine public).' : 'Résumé écrit par Miftah avec ses propres mots : ce n’est pas le texte de l’œuvre.') + ' · miftah.miftah-1bac.workers.dev</p>' +
    '</article>'
  ]);
  return { title: 'Fiche veille d’examen · ' + b.title, html: html };
}
