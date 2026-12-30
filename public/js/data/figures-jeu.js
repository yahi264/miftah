// « Chasse à la figure » (games.js): 40 sentences written for Miftah (our own words, in the world of the three works;
// « Condamné à mort ! » is Hugo's, public domain). Each one shows ONE figure clearly; `why` says what gives it away.
// The figure names are those of FIGURES in method.js. NEAR lists the figures never offered as a wrong option for
// a sentence of that figure (a gradation is also a list; a personification is a kind of metaphor).
export const NEAR = {
  'Gradation': ['Énumération'], 'Énumération': ['Gradation'],
  'Personnification': ['Métaphore'], 'Métaphore': ['Personnification']
};

export const FIG_SENTENCES = [
  // Comparaison: an image + a comparison word
  { f: 'Comparaison', s: 'Le msid bourdonnait comme une ruche au printemps.', why: 'L’outil « comme » rapproche les élèves des abeilles.' },
  { f: 'Comparaison', s: 'La cellule était froide comme un tombeau.', why: 'L’outil « comme » rapproche la cellule d’un tombeau.' },
  { f: 'Comparaison', s: 'Pareille à une ombre, Antigone sort de la maison avant l’aube.', why: 'L’outil « pareille à » compare Antigone à une ombre.' },
  { f: 'Comparaison', s: 'Les terrasses de Fès montaient telles des marches blanches vers le ciel.', why: 'L’outil « telles » compare les terrasses à des marches.' },
  { f: 'Comparaison', s: 'Le condamné attend l’aube, semblable à un voyageur perdu dans la nuit.', why: 'L’outil « semblable à » rapproche le condamné d’un voyageur perdu.' },
  // Métaphore: the same image, without a comparison word
  { f: 'Métaphore', s: 'Ma boîte était un trésor de roi.', why: 'La boîte est un trésor, sans outil de comparaison.' },
  { f: 'Métaphore', s: 'Cette idée est un poison qui coule dans mes veines.', why: 'L’idée est directement appelée « poison », sans « comme ».' },
  { f: 'Métaphore', s: 'La prison est un tombeau pour les vivants.', why: 'La prison est appelée « tombeau », sans outil de comparaison.' },
  { f: 'Métaphore', s: 'Pour Créon, Thèbes est un navire qu’il faut tenir à la barre.', why: 'La ville devient un navire, sans outil de comparaison.' },
  { f: 'Métaphore', s: 'Le hammam était un nuage de vapeur et de cris.', why: 'Le hammam est appelé « nuage », sans outil de comparaison.' },
  // Personnification: a thing that acts or feels like a person
  { f: 'Personnification', s: 'La vieille maison soupirait dans la nuit.', why: 'Une maison ne soupire pas : on lui donne une action humaine.' },
  { f: 'Personnification', s: 'L’horloge de la prison se moquait de moi à chaque heure.', why: 'Une horloge ne se moque pas : elle agit comme une personne.' },
  { f: 'Personnification', s: 'La pluie pleurait doucement sur les toits de Fès.', why: 'La pluie « pleure » comme un être humain.' },
  { f: 'Personnification', s: 'La ville entière retenait son souffle avant l’exécution.', why: 'Une ville ne respire pas : on lui prête un geste humain.' },
  { f: 'Personnification', s: 'Les murs de Bicêtre écoutaient chacun de mes pas.', why: 'Des murs n’écoutent pas : ils agissent comme des personnes.' },
  // Hyperbole: an exaggeration
  { f: 'Hyperbole', s: 'J’ai pleuré toutes les larmes de mon corps.', why: 'C’est impossible : on exagère pour dire un grand chagrin.' },
  { f: 'Hyperbole', s: 'Les voisines bavardaient sur la terrasse depuis des siècles.', why: '« Depuis des siècles » exagère la durée de la conversation.' },
  { f: 'Hyperbole', s: 'Il y avait un million de personnes sur la place de Grève.', why: '« Un million » exagère la foule.' },
  { f: 'Hyperbole', s: 'Cette dernière nuit a duré une éternité.', why: '« Une éternité » exagère la durée pour montrer l’angoisse.' },
  { f: 'Hyperbole', s: 'Je meurs de faim depuis ce matin.', why: 'On ne meurt pas d’un repas manqué : c’est une exagération.' },
  // Énumération: a list, without growing force
  { f: 'Énumération', s: 'Dans ma boîte, il y avait des boutons, des clous, une bague et des perles de verre.', why: 'Une liste d’objets, sans ordre de force.' },
  { f: 'Énumération', s: 'Au souk, on vendait des épices, des tapis, des babouches et des poteries.', why: 'Une liste de marchandises qui montre l’abondance.' },
  { f: 'Énumération', s: 'Ma cellule contient un lit, une table, une cruche et une lucarne.', why: 'Une liste des objets de la cellule.' },
  { f: 'Énumération', s: 'Créon parle de l’ordre, des lois, du peuple et de la couronne.', why: 'Une liste de mots de même valeur, sans montée en force.' },
  { f: 'Énumération', s: 'Les femmes apportèrent du pain, des dattes, du lait et des œufs.', why: 'Une liste d’aliments qui montre la générosité.' },
  // Gradation: words that grow stronger
  { f: 'Gradation', s: 'Il marcha, courut, vola vers la maison.', why: 'Les verbes vont du plus faible au plus fort : marcher, courir, voler.' },
  { f: 'Gradation', s: 'J’ai peur, je tremble, je suis terrifié.', why: 'La peur grandit à chaque mot.' },
  { f: 'Gradation', s: 'Elle murmura, puis cria, puis hurla.', why: 'La voix monte : murmurer, crier, hurler.' },
  { f: 'Gradation', s: 'C’est un souci, puis une angoisse, puis une torture.', why: 'Chaque mot est plus fort que le précédent.' },
  { f: 'Gradation', s: 'Le bruit grandit : un murmure, une rumeur, un tonnerre.', why: 'Le son devient de plus en plus fort.' },
  // Répétition: the same word again and again
  { f: 'Répétition', s: 'Attendre, attendre encore, attendre toujours.', why: 'Le verbe « attendre » revient trois fois.' },
  { f: 'Répétition', s: 'Condamné à mort ! Condamné à mort ! Ces mots ne me quittent plus.', why: 'La même expression est répétée (Hugo l’emploie souvent).' },
  { f: 'Répétition', s: 'Non, non et non : Antigone refuse de se taire.', why: 'Le mot « non » est répété pour insister sur le refus.' },
  { f: 'Répétition', s: 'Toujours la même cellule, toujours le même mur, toujours la même peur.', why: '« Toujours la même » revient en tête de chaque groupe.' },
  { f: 'Répétition', s: 'Je me souviens de la maison, je me souviens des voisines, je me souviens de ma mère.', why: '« Je me souviens » est répété au début de chaque groupe.' },
  // Antithèse: two opposite ideas side by side
  { f: 'Antithèse', s: 'Dehors, la lumière et la fête ; dedans, la nuit et le silence.', why: 'Deux mondes opposés : dehors / dedans, lumière / nuit.' },
  { f: 'Antithèse', s: 'Antigone est petite et frêle, Créon est grand et puissant.', why: 'Les deux personnages sont opposés trait pour trait.' },
  { f: 'Antithèse', s: 'Les riches dansent, les pauvres pleurent.', why: 'Deux groupes et deux actions opposés.' },
  { f: 'Antithèse', s: 'Hier j’étais libre, aujourd’hui je suis enchaîné.', why: 'Hier / aujourd’hui, libre / enchaîné : deux contraires.' },
  { f: 'Antithèse', s: 'Le jour, il rit avec les autres ; la nuit, il pleure seul.', why: 'Le jour / la nuit, rire / pleurer : des idées opposées.' }
];
