// Mock exams in the regional-exam format (étude de texte /10 + production écrite /10).
// The extract is referenced by chapter, never copied (the novel is under copyright).
// Question types follow past regional exams; questions and answers are written for Miftah.
// Mock exams 5-12 are in exams-blancs-b.js, real past exams in exams-reels.js.

import { BLANCS_B } from './exams-blancs-b.js';
import { REAL_EXAMS } from './exams-reels.js';
import { BLANCS_DJ } from './exams-dernier.js';

const BLANCS_A = [
  {
    id: 'boite-1', num: 1, book: 'boite', title: 'La séance de la voyante',
    extrait: { chapter: 1, desc: 'Le passage du chapitre I où l’enfant assiste à la séance de la Chouafa : musique, encens et femmes venues la consulter.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, date de publication.', pts: 1, keys: ['Boîte à merveilles', 'Sefrioui', 'autobiographique', '1954'],
        model: 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; date : 1954.' },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['début|premier chapitre|chapitre I', 'Dar Chouafa', 'voyante|Chouafa'],
        model: 'Le passage se situe au début du roman (chapitre I) : après avoir présenté Dar Chouafa et ses habitants, le narrateur décrit la séance de la voyante, avant d’accompagner sa mère au hammam.' },
      { q: 'Relevez deux mots du champ lexical de la fête et deux mots du champ lexical de la superstition.', pts: 1, keys: ['musique|chant|danse', 'voyante|encens|benjoin'],
        model: 'Fête : « musique », « chants ». Superstition : « voyante », « encens ».' },
      { q: 'Vrai ou faux ? Corrigez les affirmations fausses. a) La voyante habite au dernier étage. b) Les clientes de la voyante sont des femmes.', pts: 1, keys: ['faux', 'rez-de-chaussée', 'vrai'],
        model: 'a) Faux : la voyante habite au rez-de-chaussée. b) Vrai.' },
      { q: 'Quel sentiment l’enfant éprouve-t-il pendant la séance ? Justifiez.', pts: 1.5, keys: ['peur|crainte|fascination|curiosité', 'car|parce que'],
        model: 'L’enfant éprouve à la fois de la peur et de la fascination, car la musique, l’encens et les cris créent une atmosphère étrange et mystérieuse.' },
      { q: 'Pourquoi la maison s’appelle-t-elle « Dar Chouafa » ?', pts: 1, keys: ['voyante|Chouafa', 'rez-de-chaussée|habite'],
        model: 'Elle s’appelle « Dar Chouafa », c’est-à-dire « la maison de la voyante », parce qu’une voyante habite au rez-de-chaussée.' },
      { q: 'Identifiez la figure de style dans : « La maison vibrait comme un tambour. » Quel est son effet ?', pts: 1.5, keys: ['comparaison', 'comme', 'bruit|intensité|vivant'],
        model: 'C’est une comparaison (outil « comme ») : elle souligne l’intensité du bruit qui envahit toute la maison.' },
      { q: 'Que pensez-vous des pratiques superstitieuses ? Justifiez votre réponse en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'À mon avis, ces pratiques sont dangereuses car elles exploitent la peur et la naïveté des gens. Il vaut mieux se fier à la raison, à la science et à la foi sincère.' }
    ],
    writing: {
      sujet: 'Selon vous, les superstitions ont-elles encore une place dans la société d’aujourd’hui ? Rédigez un texte argumentatif d’une quinzaine de lignes en vous appuyant sur des exemples précis.',
      ar: 'هل ما زال للخرافات مكان في مجتمع اليوم؟ اكتب نصا حجاجيا من حوالي خمسة عشر سطرا مع أمثلة دقيقة.',
      plan: ['Introduction : dans le roman, Lalla Zoubida consulte voyantes et sanctuaires ; aujourd’hui encore, les superstitions existent. Faut-il leur laisser une place ?',
        'Argument 1 : certaines croyances rassurent les personnes inquiètes (exemple : les femmes qui consultent Si El Arafi).',
        'Argument 2 (opposé, plus fort) : elles trompent les plus fragiles, coûtent de l’argent et peuvent empêcher de se soigner.',
        'Conclusion : l’éducation et la science doivent remplacer la superstition, tout en respectant les traditions positives.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida consulte voyantes et sanctuaires pour régler ses problèmes. Aujourd’hui encore, beaucoup de gens croient au mauvais œil ou aux porte-bonheur. Les superstitions ont-elles encore leur place dans notre société ?',
        'D’abord, il faut reconnaître que certaines croyances rassurent. Par exemple, quand le père part, la visite chez Si El Arafi calme l’angoisse des deux femmes.',
        'Cependant, les superstitions présentent de graves dangers. En effet, des charlatans profitent de la peur des gens pour leur prendre de l’argent. De plus, certains malades préfèrent un voyant au médecin, ce qui peut aggraver leur état.',
        'Pour conclure, je pense que les superstitions n’ont plus leur place aujourd’hui. C’est l’école et la science qui doivent nous aider à affronter les difficultés avec raison.'
      ]
    }
  },
  {
    id: 'boite-2', num: 2, book: 'boite', title: 'La disparition de Zineb',
    extrait: { chapter: 3, desc: 'Le passage du chapitre III où Zineb disparaît et où les voisines, Lalla Zoubida comprise, se mobilisent pour aider Rahma.' },
    questions: [
      { q: 'Recopiez et complétez : l’œuvre est un ……… écrit par ……… et publié en ………', pts: 1, keys: ['roman autobiographique', 'Sefrioui', '1954'],
        model: 'L’œuvre est un roman autobiographique écrit par Ahmed Sefrioui et publié en 1954.' },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['dispute|disputé', 'Zineb', 'réconcili'],
        model: 'Avant ce passage, Lalla Zoubida et Rahma se sont violemment disputées. Ici, Zineb disparaît et toute la maison s’inquiète. Ensuite, l’enfant est retrouvé et les deux femmes se réconcilient.' },
      { q: 'Qui est Zineb ? Qui sont ses parents ?', pts: 1, keys: ['fille', 'Rahma', 'Driss'],
        model: 'Zineb est la fille de Rahma et de Driss El Aouad, voisins du narrateur à Dar Chouafa.' },
      { q: 'Comment Lalla Zoubida réagit-elle à la disparition de Zineb ? Qu’est-ce que cela montre ?', pts: 1.5, keys: ['oublie|soutient|aide', 'solidarité|générosité|bon cœur'],
        model: 'Lalla Zoubida oublie sa dispute avec Rahma et la soutient : cela montre sa générosité et la solidarité entre voisins.' },
      { q: 'Relevez quatre mots du champ lexical de l’inquiétude.', pts: 1, keys: ['peur|angoisse', 'inquiet|inquiétude', 'pleurs|cris|larmes'],
        model: 'Par exemple : « inquiétude », « angoisse », « pleurs », « cris ».' },
      { q: 'Pourquoi Rahma organise-t-elle un repas pour les pauvres ?', pts: 1, keys: ['remercier|reconnaissance', 'Dieu', 'retrouvée|Zineb'],
        model: 'Rahma organise un repas pour les pauvres afin de remercier Dieu d’avoir retrouvé sa fille.' },
      { q: 'Choisissez la bonne réponse : l’expression « Rahma s’arrachait les cheveux » est a) une métaphore b) une hyperbole c) une comparaison. Justifiez.', pts: 1.5, keys: ['hyperbole', 'exagération|désespoir'],
        model: 'b) C’est une hyperbole : l’exagération exprime l’intensité du désespoir de Rahma.' },
      { q: 'Pensez-vous que la solidarité entre voisins existe encore aujourd’hui ? Justifiez.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que|par exemple'],
        model: 'À mon avis, elle existe encore, surtout dans les quartiers populaires et les villages, car les gens s’entraident lors des mariages ou des décès. Mais dans les grandes villes, elle diminue à cause de l’individualisme.' }
    ],
    writing: {
      sujet: 'La solidarité entre voisins a-t-elle disparu dans les grandes villes ? Donnez votre point de vue dans un texte argumentatif d’une quinzaine de lignes.',
      ar: 'هل اختفى التضامن بين الجيران في المدن الكبرى؟ أبد رأيك في نص حجاجي من حوالي خمسة عشر سطرا.',
      plan: ['Introduction : à Dar Chouafa, les voisins s’entraident ; qu’en est-il aujourd’hui dans les villes ?',
        'Thèse : la solidarité recule (immeubles, rythme de vie, individualisme).',
        'Antithèse : elle existe encore sous d’autres formes (associations, entraide lors des fêtes et des malheurs, réseaux sociaux).',
        'Conclusion : la solidarité n’a pas disparu, elle change ; chacun peut la faire vivre.'],
      model: [
        'Dans La Boîte à merveilles, quand Zineb disparaît, toutes les voisines de Dar Chouafa se mobilisent. Aujourd’hui, dans les grandes villes, beaucoup pensent que cette solidarité a disparu. Est-ce vraiment le cas ?',
        'Il est vrai que la vie moderne isole les gens. En effet, dans les immeubles, on connaît à peine ses voisins, et le travail laisse peu de temps pour les autres.',
        'Pourtant, la solidarité n’a pas disparu. Par exemple, lors d’un décès ou d’un mariage, les voisins viennent encore aider. De plus, de nombreuses associations organisent des actions pour les plus pauvres.',
        'En conclusion, je pense que la solidarité existe toujours, mais sous des formes nouvelles. C’est à chacun de nous de la faire vivre.'
      ]
    }
  },
  {
    id: 'boite-3', num: 3, book: 'boite', title: 'Les bracelets et la seconde épouse',
    extrait: { chapter: 8, desc: 'Le passage du chapitre VIII où Lalla Aïcha annonce que son mari, Moulay Larbi, prend une seconde épouse.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre, auteur, genre, date de publication.', pts: 1, keys: ['Boîte à merveilles', 'Sefrioui', 'autobiographique', '1954'],
        model: 'La Boîte à merveilles ; Ahmed Sefrioui ; roman autobiographique ; 1954.' },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['bracelets', 'seconde épouse|remariage', 'ruine|capital|malheur'],
        model: 'Avant ce passage, le père a offert des bracelets à Lalla Zoubida, qui croit qu’ils portent malheur. Ici, Lalla Aïcha annonce que Moulay Larbi prend une seconde épouse. Ensuite, le père perdra son capital et partira.' },
      { q: 'Qui est Moulay Larbi ? Quels malheurs a-t-il connus avant ce passage ?', pts: 2, keys: ['mari|époux', 'Lalla Aïcha', 'associé|argent'],
        model: 'Moulay Larbi est le mari de Lalla Aïcha ; avant ce passage, il a été trompé par son associé et a eu de graves problèmes d’argent.' },
      { q: 'Quels sentiments éprouve Lalla Aïcha ? Relevez deux mots qui les expriment.', pts: 2, keys: ['tristesse|désespoir|douleur', 'colère|humiliation|jalousie'],
        model: 'Lalla Aïcha éprouve du désespoir et de la colère ; on peut relever par exemple « larmes » et « malheur ».' },
      { q: 'Pourquoi Lalla Zoubida pense-t-elle que les bracelets portent malheur ?', pts: 1, keys: ['superstitieuse|superstition', 'malheur|Lalla Aïcha'],
        model: 'Lalla Zoubida est superstitieuse : elle relie l’achat des bracelets aux malheurs qui arrivent juste après, comme celui de Lalla Aïcha.' },
      { q: 'Relevez quatre mots du champ lexical du mariage.', pts: 1, keys: ['mariage|épouse', 'mari|époux', 'noce|marieuse|dot'],
        model: 'Par exemple : « mariage », « épouse », « mari », « noce ».' },
      { q: 'Que pensez-vous de la polygamie ? Justifiez votre réponse.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'À mon avis, la polygamie fait souffrir la première épouse, car elle se sent trahie et abandonnée, comme Lalla Aïcha. Le mariage doit reposer sur l’égalité et le respect.' }
    ],
    writing: {
      sujet: 'La polygamie est-elle encore acceptable aujourd’hui ? Rédigez un texte argumentatif d’une quinzaine de lignes.',
      ar: 'هل ما زال تعدد الزوجات مقبولا اليوم؟ اكتب نصا حجاجيا من حوالي خمسة عشر سطرا.',
      plan: ['Introduction : Moulay Larbi prend une seconde épouse et Lalla Aïcha souffre ; la polygamie est-elle acceptable aujourd’hui ?',
        'Arguments de ceux qui l’acceptent : tradition, désir d’enfants (cas de Moulay Larbi).',
        'Arguments contre : souffrance de la femme, inégalité, problèmes pour les enfants ; la loi (Moudawana) l’encadre strictement.',
        'Conclusion : position personnelle argumentée.'],
      model: [
        'Dans La Boîte à merveilles, Moulay Larbi épouse une seconde femme, ce qui plonge Lalla Aïcha dans le désespoir. Aujourd’hui encore, la polygamie fait débat. Est-elle toujours acceptable ?',
        'Certains la défendent au nom de la tradition ou du désir d’avoir des enfants. C’est d’ailleurs l’une des raisons qui poussent Moulay Larbi à se remarier.',
        'Cependant, la polygamie fait souvent souffrir la première épouse, qui se sent trahie. De plus, elle crée des conflits et des injustices entre les femmes et entre les enfants. C’est pourquoi la loi marocaine l’encadre de manière très stricte.',
        'Pour conclure, je pense que la polygamie n’est plus adaptée à notre époque : un couple heureux repose sur l’égalité, la confiance et le respect mutuel.'
      ]
    }
  },
  {
    id: 'boite-4', num: 4, book: 'boite', title: 'Le départ du père',
    extrait: { chapter: 9, desc: 'Le passage du chapitre IX où le père, ruiné, part travailler comme moissonneur, et où la mère et l’enfant attendent son retour.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre, auteur, genre, date de publication.', pts: 1, keys: ['Boîte à merveilles', 'Sefrioui', 'autobiographique', '1954'],
        model: 'La Boîte à merveilles ; Ahmed Sefrioui ; roman autobiographique ; 1954.' },
      { q: 'Pourquoi le père quitte-t-il la maison ? Que compte-t-il faire ?', pts: 1.5, keys: ['capital|ruiné|argent', 'moissonneur|campagne'],
        model: 'Le père quitte la maison parce qu’il a perdu tout son capital ; il compte travailler comme moissonneur à la campagne.' },
      { q: 'Comment réagissent les voisins au départ du père ? Pourquoi ?', pts: 1.5, keys: ['pitié|compassion', 'seule|seuls|inquiète|départ'],
        model: 'Les voisins expriment leur pitié, car ils voient la mère et l’enfant seuls et inquiets après le départ du père.' },
      { q: 'Que représente le père pour le narrateur et sa mère ?', pts: 1, keys: ['sécurité|protection|protecteur'],
        model: 'Le père représente la sécurité et la protection de la famille.' },
      { q: 'Relevez quatre mots du champ lexical du temps.', pts: 1, keys: ['jour|journée', 'heure|nuit|matin', 'semaine|temps|attente'],
        model: 'Par exemple : « jours », « heures », « nuit », « semaines ».' },
      { q: 'Identifiez la figure de style dans : « Ces jours d’attente duraient des siècles. » Quelle est son intention ?', pts: 1, keys: ['hyperbole', 'long|attente|lenteur'],
        model: 'C’est une hyperbole : elle exprime que l’attente du père semble interminable.' },
      { q: 'Relevez deux indices qui montrent que le temps passe lentement pour le narrateur.', pts: 1, keys: ['ennui|attente', 'long|lent'],
        model: 'L’enfant s’ennuie sans son père et il compte les jours ; tout lui paraît long et vide.' },
      { q: '« Les parents représentent la sécurité de l’enfant. » Partagez-vous cet avis ? Justifiez.', pts: 2, keys: ['je pense|à mon avis|selon moi|je partage', 'car|parce que'],
        model: 'Je partage cet avis, car les parents protègent l’enfant, le nourrissent et le rassurent. Le roman le montre : sans son père, Sidi Mohammed se sent perdu.' }
    ],
    writing: {
      sujet: 'Selon vous, qui joue le rôle le plus important dans l’éducation de l’enfant : le père ou la mère ? Rédigez un texte argumentatif d’une quinzaine de lignes.',
      ar: 'في رأيك، من يلعب الدور الأهم في تربية الطفل: الأب أم الأم؟ اكتب نصا حجاجيا من حوالي خمسة عشر سطرا.',
      plan: ['Introduction : dans le roman, le départ du père bouleverse la famille ; qui compte le plus dans l’éducation ?',
        'Le rôle de la mère : présence quotidienne, affection, transmission des valeurs (Lalla Zoubida).',
        'Le rôle du père : sécurité, autorité, modèle (Sidi Abdeslam).',
        'Conclusion : les deux rôles sont complémentaires.'],
      model: [
        'Dans La Boîte à merveilles, lorsque le père part travailler, l’enfant et sa mère se sentent perdus. Ce roman pose une question importante : qui, du père ou de la mère, joue le rôle principal dans l’éducation ?',
        'D’abord, la mère est souvent la plus présente. C’est elle qui s’occupe de l’enfant au quotidien, comme Lalla Zoubida qui emmène son fils partout et lui transmet ses croyances.',
        'Ensuite, le père apporte la sécurité et l’autorité. Par exemple, Sidi Abdeslam rassure toute la famille, et son absence laisse un grand vide.',
        'En conclusion, je pense que le père et la mère sont complémentaires : l’enfant a besoin de la tendresse de l’une et de la protection de l’autre pour grandir en équilibre.'
      ]
    }
  }
];

BLANCS_A.concat(BLANCS_B, BLANCS_DJ).forEach(function (e) { e.type = 'blanc'; });

// Real exams first (newest first), then mock exams in order.
export const REELS = REAL_EXAMS.slice().sort(function (a, b) { return b.year - a.year; });
export const BLANCS = BLANCS_A.concat(BLANCS_B, BLANCS_DJ);
export const EXAMS = REELS.concat(BLANCS);

// "Examen régional · Drâa-Tafilalet 2022" or "Examen blanc 3"
export function examLabel(e) {
  return e.type === 'reel' ? 'Examen régional · ' + e.region + ' ' + e.year : 'Examen blanc ' + e.num + (e.book === 'dernier-jour' ? ' · Dernier Jour' : '');
}

export function getExam(id) {
  for (let i = 0; i < EXAMS.length; i++) if (EXAMS[i].id === id) return EXAMS[i];
  return null;
}
