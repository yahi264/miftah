// Book switcher shown on top of the hubs (cours, examens, production écrite): one chip per work,
// plus "Toutes les œuvres". The same pages per work are listed under each work in the sidebar.
import { BOOKS } from './data/books.js';
import { esc } from './ui.js';

const PAGES = {
  cours: ['#/cours', '/cours'],
  examens: ['#/examen', '/examens'],
  ecrit: ['#/ecrit', '/ecrit']
};

export function bookHref(kind, bookId) {
  return bookId ? '#/livre/' + bookId + PAGES[kind][1] : PAGES[kind][0];
}

export function bookChips(kind, current) {
  const all = '<a class="bk-chip' + (current ? '' : ' on') + '" href="' + bookHref(kind, null) + '"' + (current ? '' : ' aria-current="page"') + '>Toutes les œuvres</a>';
  const chips = BOOKS.map(function (b) {
    const on = b.id === current;
    return '<a class="bk-chip' + (on ? ' on' : '') + (b.available ? '' : ' soon') + '" href="' + bookHref(kind, b.id) + '"' + (on ? ' aria-current="page"' : '') + '>' +
      '<i style="background:' + b.color + '"></i>' + esc(b.title) + (b.available ? '' : '<small>bientôt</small>') + '</a>';
  }).join('');
  return '<nav class="bk-switch" aria-label="Choisir une œuvre">' + all + chips + '</nav>';
}

// a short "coming soon" card for a work whose content is not written yet
export function soonCard(b, what) {
  return '<div class="card bk-soon"><span class="bk-soon-ico" style="background:' + b.color + '"></span>' +
    '<div><strong>' + esc(what) + ' · ' + esc(b.title) + '</strong><p class="small muted">Cette partie est en préparation. En attendant, entraîne-toi avec La Boîte à merveilles : la méthode est la même.</p></div></div>';
}
