// Real regional exams (examen régional, 1re année Bac) on La Boîte à merveilles.
// The questions, the points and the writing topic are those of the official exam papers.
// The novel extract is NOT reproduced (copyright): it is described in our own words, with its chapter,
// and any wording quoted from the novel is limited to the short fragments the questions themselves quote.
// Model answers are written for Miftah, from the official "éléments de réponse".

const MM = 'https://moutamadris.ma/wp-content/uploads/2022/';
function moutamadris(month, year, region, session) {
  return MM + month + '/' + encodeURI('الإمتحان-الجهوي-في-اللغة-الفرنسية-' + year + '-جهة-' + region + '-الدورة-' + session + '.pdf');
}
const PROFZIANI = 'https://www.profziani.com/examens-regionaux-1-bac-pdf-selon-la-region-lannee-et-la-branche.html';
const GRILLE_STD = 'Discours 5 pts (consigne, cohérence, organisation) · Langue 5 pts (vocabulaire, syntaxe, ponctuation, orthographe, conjugaison)';

const FICHE = { q: '', pts: 1, keys: ['Boîte à merveilles', 'Sefrioui', 'autobiographique'] };
function fiche(q, extraKey, model) {
  return { q: q, pts: 1, keys: FICHE.keys.concat(extraKey ? [extraKey] : []), model: model };
}

export const REAL_EXAMS = [
  // ------------------------------------------------------------ Drâa-Tafilalet 2022
  {
    id: 'reel-dt-2022', type: 'reel', book: 'boite', title: 'Le pétrole, la bougie et la menthe de Lalla Kanza',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2022, session: 'Session normale', filiere: 'Filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 3, desc: 'Un soir, il n’y a plus de pétrole pour la lampe. Lalla Zoubida refuse les bougies, bonnes selon elle pour les pauvres et les gens « arriérés ». Driss El Aouad rend service et rapporte du pétrole. Lalla Kanza, la voyante du rez-de-chaussée, demande un brin de menthe : l’enfant le lui porte fièrement et reçoit des grains de sésame. Dans l’escalier sombre, il imagine des présences invisibles.' },
    questions: [
      fiche('Recopiez et complétez le tableau : titre de l’œuvre, genre, date de publication, une autre œuvre du même auteur.', 'Chapelet d’ambre|Rêver du Maroc|Maison de servitude',
        'Titre : La Boîte à merveilles ; genre : roman autobiographique ; date : 1954 ; autre œuvre : Le Chapelet d’ambre (1949).'),
      { q: 'Parmi ces événements, lesquels se sont passés AVANT le texte ? a) La haine du narrateur pour le bain maure. b) Abdeslem offre des bijoux à sa femme. c) Zoubida et sa voisine visitent Sidi Ali Boughaleb. d) Abdeslem part en voyage après la perte de son capital.', pts: 1, keys: ['a', 'c'],
        model: 'a) et c) : la visite au hammam (chapitre I) et la visite au sanctuaire de Sidi Ali Boughaleb (chapitre II) ont eu lieu avant. Les bijoux et le départ du père viennent plus tard.' },
      { q: 'Vrai ou faux ? Justifiez. a) Zoubida a besoin de pétrole et le mari de Rahma l’aide. b) L’obscurité effraie le narrateur.', pts: 1, keys: ['vrai', 'faux', 'service|effrayait'],
        model: 'a) Vrai : Driss El Aouad, le mari de Rahma, accepte de rendre service à Lalla Zoubida et rapporte du pétrole. b) Faux : le narrateur affirme que l’obscurité ne l’effraie guère.' },
      { q: 'Relevez deux arguments donnés contre l’usage des bougies.', pts: 1, keys: ['pauvre|argent', 'arriér|peur|fumée|odeur'],
        model: 'Pour Lalla Zoubida, les bougies sont bonnes pour les pauvres qui n’ont pas d’argent, et pour les gens « arriérés » qui ont peur des explosions, de la fumée ou de l’odeur du pétrole.' },
      { q: 'Relevez quatre mots appartenant au champ lexical de la lumière.', pts: 1, keys: ['lampe', 'bougie|chandelle', 'éclair|allum|lumière|refl'],
        model: 'Par exemple : « lampe », « bougie », « éclairer », « refléter » (on accepte aussi « allumer », « lumière »).' },
      { q: '« …toutes ces présences se découvriront à mes yeux de voyant » : a) Identifiez la figure de style. b) Quel trait de caractère du narrateur révèle-t-elle ?', pts: 1, keys: ['métaphore', 'imagination|imaginer|rêve'],
        model: 'a) C’est une métaphore : l’enfant se présente comme un « voyant ». b) Elle révèle sa riche imagination : il est capable d’imaginer des mondes fantastiques.' },
      { q: 'a) Quel sentiment le narrateur éprouve-t-il en portant la menthe à Lalla Kanza ? b) Justifiez par un mot du texte.', pts: 1, keys: ['fierté|fier', 'fièrement'],
        model: 'a) Il éprouve de la fierté. b) Le texte dit qu’il alla « fièrement » offrir la menthe.' },
      { q: 'Que représentait la lampe à pétrole à cette époque ?', pts: 1, keys: ['moderne|modernité', 'richesse|rang|social|luxe'],
        model: 'La lampe à pétrole était un objet moderne : la posséder était un signe de richesse et de rang social.' },
      { q: 'Si votre voisin vous demande un service, quelle serait votre réaction ? Justifiez.', pts: 1, keys: ['je|à mon avis', 'car|parce que'],
        model: 'J’accepterais volontiers, car les voisins doivent s’entraider : comme Driss El Aouad, on peut un jour avoir besoin d’eux à son tour.' },
      { q: 'Que pensez-vous des personnes qui refusent les objets modernes ? Justifiez.', pts: 1, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'À mon avis, refuser tout objet moderne est une erreur, car beaucoup d’inventions facilitent la vie et protègent la santé. Il faut cependant les utiliser avec mesure.' }
    ],
    writing: {
      sujet: 'Certaines personnes pensent qu’il est possible de vivre confortablement sans recourir aux nouvelles technologies. Qu’en pensez-vous ? Rédigez un texte dans lequel vous exprimez votre point de vue en le justifiant par des arguments pertinents et des exemples précis.',
      ar: 'يرى بعض الناس أنه يمكن العيش براحة دون اللجوء إلى التكنولوجيات الحديثة. ما رأيك؟ اكتب نصا تعبر فيه عن وجهة نظرك معللا إياها بحجج وجيهة وأمثلة دقيقة.',
      grille: GRILLE_STD,
      plan: ['Introduction : dans le roman, une simple lampe à pétrole est un luxe ; aujourd’hui la technologie est partout. Peut-on vivre bien sans elle ?',
        'Thèse nuancée 1 : on peut vivre simplement (nos grands-parents, la vie à la campagne, moins de stress).',
        'Thèse 2 (plus forte) : la technologie améliore la santé, les études, la communication (médecine, Internet, téléphone).',
        'Conclusion : la technologie est utile si on la maîtrise ; le vrai confort vient aussi des relations humaines.'],
      model: [
        'Dans La Boîte à merveilles, une lampe à pétrole suffit à faire la fierté d’une famille. Aujourd’hui, nous vivons entourés d’écrans et de machines. Certains pensent pourtant qu’on peut vivre confortablement sans les nouvelles technologies. Qu’en est-il vraiment ?',
        'D’abord, il est vrai qu’une vie simple est possible. Nos grands-parents vivaient sans téléphone ni Internet et ils étaient souvent heureux. De plus, moins d’écrans signifie moins de stress et plus de temps pour la famille.',
        'Cependant, les nouvelles technologies apportent un confort réel. En effet, grâce à elles, on soigne mieux les malades et on apprend à distance. Par exemple, un élève d’un village isolé peut réviser ses cours en ligne.',
        'En conclusion, je pense qu’on ne peut plus vivre vraiment confortablement sans technologie, mais il faut savoir l’utiliser avec modération pour garder l’essentiel : les relations humaines.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Drâa-Tafilalet 2021
  {
    id: 'reel-dt-2021', type: 'reel', book: 'boite', title: 'La querelle de Zoubida et de Rahma',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2021, session: 'Session normale', filiere: 'Filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 1, desc: 'Le soir de la grande dispute pour la terrasse et le lavage du linge : Lalla Zoubida accable Rahma d’insultes sur ses origines modestes et se lamente sur ses nobles ancêtres. Elle sanglote, se frappe les cuisses et boude. Le père mange calmement, sans rien demander, puis finit par l’interroger. L’enfant, pâle de peur, observe la scène.' },
    questions: [
      fiche('Recopiez et complétez le tableau : œuvre, auteur, genre, date de publication.', '1954',
        'Œuvre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; date : 1954.'),
      { q: 'a) De quelle « scène » est-il question dans le texte ? b) À quels « papiers » Zoubida fait-elle allusion ?', pts: 1, keys: ['dispute|querelle', 'Rahma', 'droit|terrasse|linge|lundi'],
        model: 'a) Il s’agit de la scène de la dispute entre Lalla Zoubida et Rahma. b) Ce sont les papiers qui prouvent qui a le droit d’utiliser la terrasse pour faire la lessive le lundi.' },
      { q: 'a) Quel type de discours rapporté domine dans le texte ? b) Quel personnage parle le plus ?', pts: 1, keys: ['direct', 'Zoubida'],
        model: 'a) Le discours direct domine. b) C’est Lalla Zoubida qui parle le plus.' },
      { q: 'a) Relevez deux expressions qui insultent Rahma. b) Déduisez le thème du texte.', pts: 1, keys: ['mendiante|va-nu-pieds|basse extraction', 'dispute|querelle'],
        model: 'a) Par exemple : « mendiante », « va-nu-pieds ». b) Le thème est la querelle, la dispute entre voisines.' },
      { q: 'Vrai ou faux ? a) Zoubida méprise Rahma à cause de sa condition modeste. b) Zoubida est orgueilleuse. c) Zoubida apprécie la réaction de son mari. d) Zoubida veut se réconcilier avec Rahma.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Vrai. c) Faux. d) Faux.' },
      { q: '« Et ton mari ! (…) brait comme un âne ! » : a) Identifiez la figure de style. b) Que veut montrer Zoubida ?', pts: 1, keys: ['comparaison', 'âne', 'dévalor|rabaiss|humili'],
        model: 'a) C’est une comparaison (outil « comme »). b) Zoubida compare le mari de Rahma à un âne pour le dévaloriser et humilier sa voisine.' },
      { q: 'Quels sentiments éprouvent Sidi Mohamed et son père ? Justifiez par le texte.', pts: 1, keys: ['peur|angoisse', 'calme|sérénité|indifférence'],
        model: 'Sidi Mohamed éprouve de l’angoisse et de la peur : il est « pâle » de peur. Le père reste calme, presque indifférent : il se met à manger sans poser de questions.' },
      { q: 'Citez deux moyens utilisés par Zoubida pour faire réagir son mari.', pts: 1, keys: ['insulte|ancêtres|origine|paroles', 'sanglot|larmes|pleur|cuisses'],
        model: 'Elle utilise des moyens verbaux (elle raconte les insultes et rappelle ses nobles ancêtres) et non verbaux (sanglots, larmes, elle se frappe les cuisses).' },
      { q: 'Le père a-t-il raison de ne pas réagir tout de suite ? Justifiez en deux ou trois lignes.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Oui, il a raison : en restant calme, il évite d’aggraver la dispute. Il laisse sa femme se calmer avant de lui parler, ce qui montre sa sagesse.' },
      { q: 'Zoubida a-t-elle de bonnes raisons d’humilier Rahma ? Justifiez.', pts: 1, keys: ['non|oui', 'car|parce que'],
        model: 'Non, car l’origine sociale ne donne aucune valeur à une personne. Humilier quelqu’un à cause de sa pauvreté est injuste, même pendant une dispute.' }
    ],
    writing: {
      sujet: 'Considérée par Zoubida comme étant de « basse extraction », Rahma est victime de discrimination et de harcèlement en raison de sa condition sociale. La discrimination, raciale ou sociale, est-elle justifiable ? Organisez votre réflexion en vous appuyant sur des arguments et des exemples précis.',
      ar: 'تعتبر زبيدة رحمة من «أصل وضيع»، فتكون رحمة ضحية للتمييز والمضايقة بسبب وضعها الاجتماعي. هل يمكن تبرير التمييز، عرقيا كان أو اجتماعيا؟ نظم تفكيرك معتمدا على حجج وأمثلة دقيقة.',
      grille: GRILLE_STD,
      plan: ['Introduction : la dispute de Zoubida et Rahma montre le mépris social. La discrimination peut-elle se justifier ?',
        'Argument 1 : tous les êtres humains sont égaux en dignité (religion, Constitution, droits de l’homme).',
        'Argument 2 : la discrimination blesse, divise la société et prive des talents (exemples : racisme, mépris des pauvres).',
        'Conclusion : rien ne justifie la discrimination ; l’éducation au respect est la solution.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida traite sa voisine Rahma de « mendiante » à cause de son origine modeste. Ce mépris existe encore aujourd’hui. La discrimination, sociale ou raciale, peut-elle être justifiée ?',
        'Tout d’abord, je pense qu’aucune discrimination n’est acceptable, car tous les êtres humains naissent égaux en dignité. Notre religion comme les lois modernes rappellent que personne n’est supérieur aux autres par sa naissance ou sa couleur.',
        'De plus, la discrimination fait souffrir et divise la société. Par exemple, un élève moqué parce qu’il est pauvre peut perdre confiance en lui et abandonner l’école, alors qu’il avait du talent.',
        'En conclusion, la discrimination n’est jamais justifiable. Il faut apprendre dès l’enfance à respecter chacun, quelle que soit son origine.'
      ]
    },
    source: { label: 'moutamadris.ma', url: moutamadris('11', 2021, 'درعة-تافيلالت', 'العادية') }
  },

  // ------------------------------------------------------------ Drâa-Tafilalet 2020
  {
    id: 'reel-dt-2020', type: 'reel', book: 'boite', title: 'Au sanctuaire de Sidi Ali Boughaleb',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2020, session: 'Session normale (octobre)', filiere: 'Filières scientifiques et techniques',
    extrait: { chapter: 2, desc: 'La visite au sanctuaire de Sidi Ali Boughaleb avec Lalla Aïcha : l’eau des grandes jarres, les chats du sanctuaire, le catafalque. Les deux femmes crient, supplient et gémissent dans un pieux délire, puis se calment ; la gardienne leur promet que leurs vœux seront exaucés. L’enfant subit tout avec patience.' },
    questions: [
      { q: 'a) De quelle œuvre ce texte est-il extrait ? b) Choisissez son genre : tragédie, biographie, roman autobiographique.', pts: 1, keys: ['Boîte à merveilles', 'autobiographique'],
        model: 'a) La Boîte à merveilles d’Ahmed Sefrioui. b) C’est un roman autobiographique.' },
      { q: 'Remettez dans l’ordre chronologique : a) le malheur de Lalla Aïcha après le remariage de Moulay Larbi ; b) la visite au sanctuaire de Sidi Ali Boughaleb ; c) le malheur de Lalla Zoubida après le départ du père ; d) la faillite de Moulay Larbi.', pts: 1, keys: ['b', 'd', 'a', 'c'],
        model: 'L’ordre est : b – d – a – c (visite au sanctuaire, faillite de Moulay Larbi, remariage de Moulay Larbi, départ du père).' },
      { q: 'Qui a accompagné Lalla Zoubida au sanctuaire ?', pts: 1, keys: ['Sidi Mohamed|son fils|narrateur', 'Aïcha'],
        model: 'Son fils Sidi Mohamed et son amie Lalla Aïcha.' },
      { q: 'Le narrateur participe passivement à la visite. Relevez une phrase qui le montre.', pts: 1, keys: ['patience|subissais'],
        model: 'Le narrateur dit qu’il subissait tout cela avec sa « patience coutumière ».' },
      { q: 'Quels rituels sont pratiqués au sanctuaire ? Choisissez : a) oraisons, prières, invocations ; b) sacrifice d’animaux ; c) danse ; d) pieux délire, transe.', pts: 1, keys: ['a', 'd'],
        model: 'a) et d) : les prières et invocations, et le pieux délire (la transe) des deux femmes.' },
      { q: 'a) Quelle image le texte donne-t-il du mausolée ? b) Relevez deux termes du champ lexical de la religion.', pts: 1, keys: ['culte|sacré|religieux', 'prière|mausolée|saint|sacré'],
        model: 'a) C’est l’image d’un lieu de culte, sacré et impressionnant. b) Par exemple : « mausolée », « prières » (ou « sacré », « saint »).' },
      { q: '« Au centre trônaient quatre vaisseaux en terre cuite remplis d’eau » : a) Quelle est la figure de style : comparaison, métaphore ou anaphore ? b) Quel est son effet ?', pts: 1, keys: ['métaphore', 'majesté|importance|grandeur'],
        model: 'a) C’est une métaphore (les jarres « trônent » et sont appelées « vaisseaux »). b) Elle souligne la majesté et l’importance de ces objets sacrés.' },
      { q: 'Devant le catafalque : a) relevez deux actions des deux femmes ; b) quel est leur état d’esprit : délire, passivité ou déception ?', pts: 1, keys: ['cri|frapp|gémi|suppli', 'délire'],
        model: 'a) Elles appellent le saint à grands cris, frappent le catafalque, gémissent et supplient. b) Elles sont dans un état de délire.' },
      { q: 'Le comportement des deux femmes vous semble-t-il normal ? Justifiez en deux ou trois lignes.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Non, ce comportement excessif ne me semble pas normal : on peut prier avec sincérité sans crier ni se mettre en transe. Il montre surtout leur grand désespoir.' },
      { q: 'Des malades viennent au mausolée pour guérir. Qu’en pensez-vous ?', pts: 1, keys: ['je pense|à mon avis|selon moi', 'médecin|soign|car'],
        model: 'À mon avis, la foi peut réconforter un malade, mais elle ne remplace pas le médecin : il faut d’abord se soigner à l’hôpital.' }
    ],
    writing: {
      sujet: 'Les parents ont-ils raison d’imposer à leurs enfants ce qu’ils n’aiment pas ou ne comprennent pas ? Pourquoi ? Exposez votre point de vue dans un développement argumenté.',
      ar: 'هل الآباء على حق حين يفرضون على أبنائهم ما لا يحبونه أو لا يفهمونه؟ لماذا؟ اعرض وجهة نظرك في نص حجاجي.',
      grille: GRILLE_STD,
      plan: ['Introduction : Sidi Mohamed suit sa mère au sanctuaire sans comprendre. Faut-il imposer aux enfants ce qu’ils n’aiment pas ?',
        'Argument 1 : parfois oui, pour leur bien (école, santé, règles de politesse).',
        'Argument 2 : mais il faut expliquer et écouter, sinon l’enfant subit et se sent seul (exemple du narrateur).',
        'Conclusion : les parents doivent guider sans tout imposer ; le dialogue est la clé.'],
      model: [
        'Dans La Boîte à merveilles, Sidi Mohamed accompagne sa mère au sanctuaire et subit des rituels qu’il ne comprend pas. Les parents ont-ils raison d’imposer à leurs enfants ce qu’ils n’aiment pas ou ne comprennent pas ?',
        'D’un côté, certaines obligations sont nécessaires. Un enfant n’aime pas toujours aller à l’école ou chez le médecin, mais ses parents doivent l’y obliger car c’est pour son bien.',
        'D’un autre côté, imposer sans expliquer est une erreur. En effet, l’enfant qui ne comprend pas se sent seul et finit par se révolter. Comme le narrateur, il se réfugie dans ses rêves au lieu de parler.',
        'Pour conclure, je pense que les parents peuvent imposer certaines règles, à condition de les expliquer avec patience et d’écouter l’avis de leurs enfants.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Drâa-Tafilalet 2019
  {
    id: 'reel-dt-2019', type: 'reel', book: 'boite', title: 'Les bijoux et les fleurs',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2019, session: 'Session normale (juin)', filiere: 'Toutes les filières',
    extrait: { chapter: 8, desc: 'Le père, qui ne travaille pas ce jour-là (la mère de son ouvrier est morte), annonce qu’il emmènera sa femme et son fils au souk des bijoutiers acheter des bracelets. L’enfant proteste d’abord, car il ne veut pas manquer le Msid. Il compare les bijoux aux fleurs ; ses parents éclatent de rire, ce qu’il trouve déplacé. Il se met à réfléchir aux fleurs et aux bijoux.' },
    questions: [
      fiche('Complétez : auteur, titre de l’œuvre, genre, siècle de publication.', '20|XX',
        'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles ; genre : roman autobiographique ; siècle : XXe siècle.'),
      { q: 'a) Qui accompagnera le père au souk (au moins deux personnes) ? b) Quel malheur lui arrivera ce jour-là ?', pts: 1, keys: ['Zoubida|mère|femme', 'Bziouya|fils|Mohamed', 'capital'],
        model: 'a) Lalla Zoubida, Sidi Mohamed et Fatma Bziouya. b) Il perdra son capital dans la foule du souk.' },
      { q: 'Donnez deux raisons de ce jour de repos inattendu du père.', pts: 1, keys: ['souk|bracelets|emmener', 'ouvrier|enterrement|morte'],
        model: 'Le père voulait emmener sa femme et son fils au souk des bijoux ; de plus, la mère de son ouvrier est morte et l’ouvrier est parti à l’enterrement.' },
      { q: 'Le narrateur a-t-il accepté tout de suite d’accompagner ses parents ? Pourquoi ?', pts: 1, keys: ['non', 'Msid|leçon'],
        model: 'Non, il a d’abord refusé car il ne voulait pas manquer sa leçon au Msid.' },
      { q: 'Vrai ou faux ? a) Le narrateur a une connaissance profonde des bijoux et des fleurs. b) Le narrateur doute de l’intelligence de ses parents.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux. b) Vrai.' },
      { q: '« Les bijoux, c’est comme les fleurs » : a) Identifiez la figure de style. b) Exprime-t-elle une ressemblance ou une différence ?', pts: 1, keys: ['comparaison', 'ressemblance'],
        model: 'a) C’est une comparaison (outil « comme »). b) Elle exprime une ressemblance : pour l’enfant, les bijoux sont aussi beaux que les fleurs.' },
      { q: 'Relevez deux mots du champ lexical des bijoux et deux mots du champ lexical des fleurs.', pts: 1, keys: ['bracelet|or|argent', 'rose|œillet|marguerite|coquelicot'],
        model: 'Bijoux : « bracelets », « or » (ou « argent »). Fleurs : « roses », « marguerites » (ou « coquelicots », « œillet »).' },
      { q: 'a) Comment le narrateur a-t-il pris le rire de ses parents ? b) Relevez un indice.', pts: 1, keys: ['mal|déplacé|vexé', 'déplacée|doute'],
        model: 'a) Il l’a mal pris. b) Il trouve leur réaction déplacée et un doute se glisse en lui.' },
      { q: 'Le narrateur a-t-il raison de trouver ce rire déplacé ? Justifiez.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Oui, car l’enfant exprimait sérieusement une idée poétique ; en riant, ses parents ont montré qu’ils ne prenaient pas ses pensées au sérieux.' },
      { q: 'Que pensez-vous des parents qui ne prennent pas leurs enfants au sérieux ?', pts: 1, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'Je pense qu’ils ont tort, car un enfant qui n’est pas écouté perd confiance en lui et n’ose plus s’exprimer.' }
    ],
    writing: {
      sujet: 'Dans notre société, on constate que plusieurs parents n’écoutent pas suffisamment leurs enfants et n’accordent pas d’importance à ce qu’ils disent ou expriment. Approuvez-vous ce comportement ? Répondez en appuyant votre réflexion par des arguments et des exemples pertinents.',
      ar: 'نلاحظ في مجتمعنا أن كثيرا من الآباء لا يستمعون بما يكفي إلى أبنائهم ولا يولون أهمية لما يقولونه أو يعبرون عنه. هل توافق على هذا السلوك؟ أجب معززا رأيك بحجج وأمثلة مناسبة.',
      grille: GRILLE_STD,
      plan: ['Introduction : les parents du narrateur rient de ses idées. Faut-il écouter davantage les enfants ?',
        'Argument 1 : écouter l’enfant le rend confiant et l’aide à grandir.',
        'Argument 2 : l’enfant non écouté se sent seul ou cherche ailleurs (rue, écrans, mauvaises fréquentations).',
        'Conclusion : je n’approuve pas ce comportement ; le dialogue familial est essentiel.'],
      model: [
        'Dans La Boîte à merveilles, quand Sidi Mohamed compare les bijoux aux fleurs, ses parents se moquent de lui. Aujourd’hui encore, beaucoup de parents n’écoutent pas leurs enfants. Faut-il approuver ce comportement ?',
        'Pour ma part, je ne l’approuve pas. D’abord, un enfant écouté prend confiance en lui. Il ose poser des questions, partager ses idées et ses peurs, ce qui l’aide à grandir.',
        'Ensuite, l’enfant qu’on n’écoute pas souffre de solitude. Comme le narrateur qui se réfugie dans sa boîte, il peut se fermer ou chercher de l’attention ailleurs, parfois auprès de mauvaises fréquentations.',
        'En conclusion, les parents doivent prendre le temps d’écouter leurs enfants. Ce dialogue renforce la famille et prépare des adultes équilibrés.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Meknès-Tafilalet 2015
  {
    id: 'reel-mt-2015', type: 'reel', book: 'boite', title: 'Le gilet de la kissaria',
    region: 'Meknès-Tafilalet', city: 'Meknès · Errachidia', year: 2015, session: 'Session normale (juin)', filiere: 'Toutes les filières',
    extrait: { chapter: 6, desc: 'À la kissaria, Lalla Zoubida essaie un gilet à son fils pour l’Achoura. Elle marchande longuement avec le boutiquier, fait semblant de partir, puis le vendeur la rappelle en vantant les coutures et en l’appelant « chérifa ». Flattée, elle paie sans plus discuter et emporte le paquet.' },
    questions: [
      { q: 'Ahmed Sefrioui est un écrivain marocain. a) Quand et où est-il né ? b) Citez une de ses œuvres autre que La Boîte à merveilles. c) Quand est-il mort ? (Choix : 1905, 1915, 2000, 2004, à Fès, à Rabat, La Maison de servitude, La Civilisation ma mère.)', pts: 1.5, keys: ['1915', 'Fès', 'Maison de servitude', '2004'],
        model: 'a) Il est né en 1915 à Fès. b) La Maison de servitude. c) Il est mort en 2004.' },
      { q: 'Quel est le genre littéraire de La Boîte à merveilles ? Justifiez.', pts: 1, keys: ['autobiographique', 'je|souvenirs|première personne'],
        model: 'C’est un roman autobiographique : l’auteur raconte ses souvenirs d’enfance à la première personne (« je ») ; l’auteur, le narrateur et le personnage principal se confondent.' },
      { q: 'Situez le texte : a) Où se trouvent la mère et son fils ? b) À quelle occasion la mère veut-elle acheter un gilet ?', pts: 1, keys: ['kissaria', 'Achoura'],
        model: 'a) Ils sont à la kissaria. b) Pour la fête de l’Achoura.' },
      { q: 'Relevez deux arguments du boutiquier pour convaincre la mère.', pts: 1, keys: ['rabais|prix|réaux', 'coutures|boutons|qualité|plaît'],
        model: 'Il dit qu’il fait toujours un rabais aux clients sérieux, et il vante la qualité du gilet (le soin des coutures, les boutons).' },
      { q: 'Quel est l’argument principal qui a convaincu la mère ?', pts: 1, keys: ['chérifa|baraka'],
        model: 'Le marchand l’appelle « chérifa » pleine de baraka : flattée, elle accepte de payer.' },
      { q: 'Relevez deux mots ou expressions du champ lexical du commerce.', pts: 1, keys: ['marchand|boutiquier|client', 'prix|marchander|article|réaux'],
        model: 'Par exemple : « marchand », « prix » (ou « clients », « marchander », « article »).' },
      { q: '« …je consens toujours un rabais » veut dire : a) je baisse le prix ; b) je garde le même prix ; c) j’augmente le prix.', pts: 0.5, keys: ['baisse'],
        model: 'a) Je baisse le prix.' },
      { q: '« …mit un temps infini à le déboutonner » : comparaison, hyperbole ou personnification ? Justifiez.', pts: 1, keys: ['hyperbole', 'exagér|infini'],
        model: 'C’est une hyperbole : le narrateur exagère avec l’expression « un temps infini ».' },
      { q: 'À votre avis, qui sait le mieux discuter le prix : la mère ou le boutiquier ? Justifiez.', pts: 1, keys: ['mère|boutiquier', 'car|parce que'],
        model: 'Le boutiquier, car il sait flatter sa cliente et la faire revenir : finalement, elle paie plus qu’elle ne voulait.' },
      { q: 'La mère a-t-elle raison de discuter le prix avec le boutiquier ? Justifiez.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Oui, car marchander est normal au souk et permet d’éviter de payer trop cher, surtout pour une famille modeste.' }
    ],
    writing: {
      sujet: 'Certains parents choisissent tout à la place de leurs filles et de leurs fils (vêtements, amis, études…). Qu’en pensez-vous ? À partir de vos lectures et de votre expérience personnelle, rédigez un texte dans lequel vous exprimez votre point de vue en vous appuyant sur des arguments convaincants.',
      ar: 'يختار بعض الآباء كل شيء بدل أبنائهم وبناتهم (الملابس، الأصدقاء، الدراسة...). ما رأيك؟ انطلاقا من قراءاتك وتجربتك الشخصية، اكتب نصا تعبر فيه عن رأيك معتمدا على حجج مقنعة.',
      grille: 'Respect de la consigne 2 pts · Cohérence textuelle 3 pts · Présentation 1 pt · Correction de la langue 4 pts',
      plan: ['Introduction : Lalla Zoubida choisit le gilet de son fils. Les parents doivent-ils tout choisir ?',
        'Argument 1 : les parents ont l’expérience et protègent leurs enfants (amis dangereux, dépenses).',
        'Argument 2 (plus fort) : l’adolescent doit apprendre à choisir pour devenir responsable (études, goûts).',
        'Conclusion : conseiller oui, imposer non ; décider ensemble.'],
      model: [
        'Dans La Boîte à merveilles, c’est Lalla Zoubida qui choisit le gilet de son fils pour l’Achoura. De nos jours, certains parents choisissent tout pour leurs enfants : vêtements, amis et même études. Est-ce une bonne chose ?',
        'Certes, les parents ont plus d’expérience. Ils savent reconnaître une mauvaise fréquentation ou un achat inutile, et leurs conseils peuvent protéger leurs enfants.',
        'Cependant, choisir tout à leur place les empêche de grandir. En effet, un jeune qui n’a jamais décidé seul aura du mal à assumer ses responsabilités. Par exemple, un élève obligé de suivre une filière qu’il n’aime pas risque d’échouer.',
        'En conclusion, je pense que les parents doivent conseiller sans imposer. Les grandes décisions, comme les études, doivent se prendre ensemble.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Meknès-Tafilalet 2014 rattrapage
  {
    id: 'reel-mt-2014r', type: 'reel', book: 'boite', title: 'Le départ du père',
    region: 'Meknès-Tafilalet', city: 'Meknès · Errachidia', year: 2014, session: 'Session de rattrapage (juillet)', filiere: 'Toutes les filières',
    extrait: { chapter: 9, desc: 'À l’aube, le père, ruiné, part travailler loin de Fès avec sa sacoche, une faucille neuve et des provisions. La mère est accablée ; l’enfant se sent orphelin et perd la protection que représentait son père. Il demande si un mois est long : pour sa mère, ce mois sera une éternité. Il craint la pitié humiliante des voisins.' },
    questions: [
      { q: 'a) Quand et où Ahmed Sefrioui est-il né ? b) Citez une autre de ses œuvres. c) Quand est-il mort ? (Choix : 1910, 1915, 2000, 2004, Fès, Rabat, La Nuit sacrée, Le Chapelet d’ambre.)', pts: 1.5, keys: ['1915', 'Fès', 'Chapelet d’ambre', '2004'],
        model: 'a) Il est né en 1915 à Fès. b) Le Chapelet d’ambre. c) Il est mort en 2004. (La Nuit sacrée est de Tahar Ben Jelloun.)' },
      { q: 'Relevez deux indices qui montrent que La Boîte à merveilles est autobiographique.', pts: 1, keys: ['je|mon|ma|me'],
        model: 'L’emploi de la première personne : les pronoms « je », « me » et les possessifs « mon », « ma » (le narrateur raconte sa propre enfance).' },
      { q: 'a) Pourquoi le père est-il parti ? b) Quel travail va-t-il faire ? Justifiez.', pts: 2, keys: ['capital|ruiné|argent', 'moissonneur|moisson', 'faucille'],
        model: 'a) Il a perdu son capital et part gagner de l’argent loin de Fès. b) Il va travailler comme moissonneur : il emporte une faucille neuve.' },
      { q: 'Que représente le père pour l’enfant ?', pts: 0.5, keys: ['protection|sécurité|force'],
        model: 'Le père représente la force, la sécurité et la protection.' },
      { q: 'a) Quel sentiment éprouve la mère ? b) Quelle sensation éprouve l’enfant ?', pts: 2, keys: ['triste|tristesse|accabl|chagrin', 'abandon|orphelin|seul'],
        model: 'a) La mère est triste et accablée. b) L’enfant se sent abandonné, comme un orphelin.' },
      { q: '« La maison se réveillait peu à peu, saluait le soleil… » : identifiez la figure de style et justifiez.', pts: 1, keys: ['personnification', 'maison|humain'],
        model: 'C’est une personnification : la maison est présentée comme un être humain qui se réveille et salue le soleil.' },
      { q: 'Pourquoi la mère dit-elle que le mois à venir sera « une éternité » ?', pts: 1, keys: ['absence|supporter|long|manque'],
        model: 'Parce qu’elle ne supporte pas l’absence de son mari : sans lui, chaque jour lui paraîtra interminable.' },
      { q: '« Ils manifesteraient à notre égard une pitié ostentatoire plus humiliante que le pire mépris. » L’enfant a-t-il raison ? Justifiez.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Oui, car une pitié affichée devant tout le monde rappelle sans cesse à la famille sa misère ; elle blesse davantage qu’une aide discrète.' }
    ],
    writing: {
      sujet: 'Pour Sidi Mohammed, Maâlem Abdeslem est un papa idéal : il représente la force, l’aventure, la sécurité et la paix. Pour vous, qu’est-ce qu’un bon père ? Rédigez un texte dans lequel vous exposerez votre point de vue sur le sujet.',
      ar: 'بالنسبة لسيدي محمد، المعلم عبد السلام أب مثالي: يمثل القوة والمغامرة والأمان والسلام. في نظرك، ما هو الأب الجيد؟ اكتب نصا تعرض فيه وجهة نظرك حول الموضوع.',
      grille: GRILLE_STD,
      plan: ['Introduction : pour Sidi Mohamed, son père est un modèle. Quelles sont les qualités d’un bon père ?',
        'Qualité 1 : il protège et subvient aux besoins de sa famille (comme Abdeslem qui part travailler).',
        'Qualité 2 : il est présent, écoute et dialogue avec ses enfants.',
        'Qualité 3 : il donne l’exemple (honnêteté, travail, respect de la mère).',
        'Conclusion : un bon père allie autorité et tendresse.'],
      model: [
        'Dans La Boîte à merveilles, Sidi Mohamed admire son père : pour lui, Maâlem Abdeslem est la force et la sécurité. Mais qu’est-ce, pour moi, qu’un bon père ?',
        'D’abord, un bon père protège sa famille et travaille pour elle. Comme Abdeslem, qui part moissonner loin de Fès après sa ruine, il fait des sacrifices pour que les siens ne manquent de rien.',
        'Ensuite, un bon père est présent. Il ne se contente pas d’apporter de l’argent : il écoute ses enfants, s’intéresse à leurs études et les console quand ils ont peur.',
        'Enfin, il est un modèle. Par son honnêteté et son respect envers la mère, il apprend à ses enfants comment se conduire.',
        'En conclusion, un bon père sait être à la fois ferme et tendre. C’est cet équilibre qui donne aux enfants confiance en eux.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Meknès-Tafilalet 2012
  {
    id: 'reel-mt-2012', type: 'reel', book: 'boite', title: 'Le récit de la mère : Zineb retrouvée',
    region: 'Meknès-Tafilalet', city: 'Meknès · Errachidia', year: 2012, session: 'Session normale (juin)', filiere: 'Toutes les filières',
    extrait: { chapter: 3, desc: 'Le soir, pendant le thé, Lalla Zoubida raconte à son mari les événements de la journée : la disparition de Zineb, la visite de Khadija qui a eu un bébé après un pèlerinage au saint Sidi Ali Bou Serghine, et la façon dont Zineb a été retrouvée. Le père, fatigué, finit par l’interrompre.' },
    questions: [
      { q: 'Ahmed Sefrioui : a) né quand et où ? b) une autre œuvre ? c) mort quand ? (Choix : 1910, 1915, 2004, 2010, Tétouan, Fès, Les Misérables, Rêver du Maroc.)', pts: 1, keys: ['1915', 'Fès', 'Rêver du Maroc', '2004'],
        model: 'a) En 1915 à Fès. b) Rêver du Maroc. c) En 2004. (Les Misérables est de Victor Hugo.)' },
      { q: 'Pourquoi Sidi Mohamed s’attendait-il à trouver la maison sens dessus dessous ?', pts: 1, keys: ['Zineb', 'disparu|disparition|perdue'],
        model: 'Parce que Zineb avait disparu : il pensait que toute la maison serait en agitation.' },
      { q: 'a) Relevez deux comparaisons au début du texte. b) Quelle idée expriment-elles ?', pts: 1, keys: ['comme', 'routine|habitude'],
        model: 'a) « L’après-midi se passa comme les autres après-midi » et « comme de coutume ». b) Elles expriment la routine, la répétition des journées.' },
      { q: 'a) Selon Khadija, qu’est-ce qui l’a aidée à avoir un bébé ? b) Partagez-vous cette croyance ? c) Justifiez.', pts: 2, keys: ['saint|Bou Serghine|source', 'oui|non', 'car|parce que'],
        model: 'a) La visite au saint Sidi Ali Bou Serghine et le bain dans sa source. b) Non. c) Avoir un enfant dépend de Dieu et de la médecine, pas d’un bain dans une source.' },
      { q: 'a) Citez deux sentiments de Rahma. b) Quelle est leur origine ?', pts: 1, keys: ['angoisse|inquiétude|tristesse', 'joie|soulagement', 'disparition|retrouvée'],
        model: 'a) L’angoisse et la tristesse, puis la joie. b) La disparition de sa fille, puis son retour.' },
      { q: 'a) Qui a retrouvé Zineb ? b) Que fait Rahma quelques jours plus tard ?', pts: 2, keys: ['Zoubida|Bziouya', 'repas|pauvres|fête'],
        model: 'a) Lalla Zoubida et Fatma Bziouya l’ont retrouvée. b) Rahma offre un repas aux pauvres pour remercier Dieu.' },
      { q: 'Quelle est l’intention du père dans sa dernière réplique ?', pts: 1, keys: ['fatigué|dormir|finir|arrêter'],
        model: 'Il veut que sa femme termine son récit : il est fatigué et c’est l’heure de dormir.' },
      { q: 'a) Y a-t-il un seul narrateur dans ce texte ? b) Justifiez.', pts: 1, keys: ['non', 'mère|Zoubida'],
        model: 'a) Non. b) Sidi Mohamed raconte, mais sa mère devient à son tour narratrice quand elle raconte la journée à son mari.' }
    ],
    writing: {
      sujet: 'Sidi Mohamed, personnage principal de La Boîte à merveilles, a grandi dans une famille traditionnelle. Que pensez-vous de la famille de Sidi Mohamed ? Rédigez un texte dans lequel vous exposerez votre conception d’une bonne famille.',
      ar: 'نشأ سيدي محمد، الشخصية الرئيسية في «صندوق العجائب»، في أسرة تقليدية. ما رأيك في أسرة سيدي محمد؟ اكتب نصا تعرض فيه تصورك للأسرة الجيدة.',
      grille: 'Présentation 2 pts · Respect de la consigne 3 pts · Cohérence 2 pts · Langue 3 pts',
      plan: ['Introduction : la famille de Sidi Mohamed est traditionnelle. Qu’est-ce qu’une bonne famille ?',
        'Ce qui est positif dans sa famille : l’amour, la solidarité, le sacrifice du père.',
        'Ce qui manque : le dialogue avec l’enfant, la place des superstitions.',
        'Ma conception : amour, respect, dialogue et éducation.',
        'Conclusion.'],
      model: [
        'Sidi Mohamed grandit à Fès dans une famille traditionnelle : un père artisan, une mère très présente et un fils unique. Que penser de cette famille, et qu’est-ce qu’une bonne famille ?',
        'D’abord, cette famille a de vraies qualités. Les parents aiment leur fils et restent unis dans les épreuves ; le père part même travailler loin de Fès pour faire vivre les siens.',
        'Cependant, l’enfant y est souvent seul. Ses parents l’écoutent peu, et la mère se tourne vers les voyants et les sanctuaires plutôt que vers la raison.',
        'Pour moi, une bonne famille repose sur l’amour, le respect et le dialogue. Les parents y écoutent leurs enfants et les aident dans leurs études.',
        'En conclusion, la famille de Sidi Mohamed est aimante mais manque de dialogue : c’est ce lien qui fait une famille vraiment heureuse.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Casablanca-Settat 2021
  {
    id: 'reel-casa-2021', type: 'reel', book: 'boite', title: 'Chez le barbier',
    region: 'Casablanca-Settat', city: 'Casablanca', year: 2021, session: 'Session normale', filiere: 'Filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 7, desc: 'Pendant l’Achoura, l’enfant décrit Si Abderrahman, le barbier : il sert aux fêtes, a rasé sa première tête et le circoncira un jour, ce qui l’effraie. Le barbier pratique une saignée avec des ventouses et plaisante sur les jouets de l’enfant. L’arrivée de l’oncle Hammad, homme sec au grand turban, termine le passage.' },
    questions: [
      fiche('Complétez : nom de l’auteur, titre de l’œuvre, genre, une autre œuvre du même auteur.', 'Chapelet d’ambre|Rêver du Maroc|Maison de servitude',
        'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; Le Chapelet d’ambre.'),
      { q: 'Ce passage se situe : a) avant, b) pendant, c) après l’Achoura.', pts: 1, keys: ['pendant'],
        model: 'b) Pendant l’Achoura.' },
      { q: 'Citez deux autres activités de Si Abderrahman.', pts: 1, keys: ['fête|cérémonie|serviteur|repas|invités', 'circonci|conseil'],
        model: 'Il est serviteur lors des cérémonies (il place les invités et sert les repas) ; il pratique aussi la circoncision et donne des conseils.' },
      { q: 'Pourquoi le narrateur n’aime-t-il pas Si Abderrahman ?', pts: 1, keys: ['circonci'],
        model: 'Parce qu’il sait que c’est lui qui le circoncira un jour.' },
      { q: 'Qui est décrit par la phrase soulignée : « un homme sec, avec une barbe de bouc et un turban monumental » ?', pts: 1, keys: ['Hammad|oncle'],
        model: 'L’oncle Hammad.' },
      { q: 'Pourquoi Sidi Mohamed n’a-t-il pas accepté le rire des adultes ?', pts: 1, keys: ['injustifié|bâton|peur|respect'],
        model: 'Parce que ce rire lui semblait injustifié : selon lui, le bâton du fqih devait inspirer la peur et le respect, pas la moquerie.' },
      { q: 'Relevez quatre mots du champ lexical du barbier.', pts: 1, keys: ['rasoir|ciseaux', 'coupe|rasé|barbe|tête'],
        model: 'Par exemple : « rasoir », « ciseaux », « coupe », « barbe ».' },
      { q: '« Je vois, dit-il, que ce jeune homme a été gâté : un tambour, une trompette… » : a) Identifiez la figure de style. b) Quel est son effet ?', pts: 1, keys: ['énumération|accumulation', 'nombre|beaucoup|gâté'],
        model: 'a) C’est une énumération. b) Elle insiste sur le grand nombre de jouets reçus par l’enfant.' },
      { q: 'La boutique du barbier était-elle un lieu de joie pour le narrateur ? Justifiez.', pts: 1, keys: ['non', 'peur|confiance|circonci'],
        model: 'Non : c’était un lieu qui ne lui inspirait aucune confiance, car il y redoutait la circoncision et les saignées.' },
      { q: 'Quelle était la place du barbier dans la vie des hommes à cette époque ?', pts: 1, keys: ['central|importante|conseill|fête|soin'],
        model: 'Une place centrale : il coupait les cheveux, soignait (saignées, circoncisions), organisait les fêtes et servait de conseiller.' }
    ],
    writing: {
      sujet: 'À l’époque d’Ahmed Sefrioui, les barbiers comme d’autres artisans accomplissaient des activités relevant plutôt de la médecine, comme circoncire les enfants, arracher les dents ou pratiquer des saignées. Ces activités, pratiquées par des non-spécialistes, pouvaient avoir des conséquences regrettables. Pensez-vous que, même de nos jours, on doit encore accorder notre confiance à ces artisans ? Développez votre réflexion dans une production argumentée, en vous référant à votre expérience, votre entourage et vos lectures.',
      ar: 'في زمن أحمد الصفريوي كان الحلاقون وغيرهم من الحرفيين يمارسون أعمالا من صميم الطب كختان الأطفال وقلع الأسنان والحجامة، وقد تكون لذلك عواقب مؤسفة. هل ترى أنه ينبغي، حتى في أيامنا، أن نثق في هؤلاء الحرفيين؟ اكتب نصا حجاجيا معتمدا على تجربتك ومحيطك وقراءاتك.',
      grille: 'Respect de la consigne 1 pt · Texte argumentatif cohérent 4 pts · Langue 5 pts',
      plan: ['Introduction : dans le roman, le barbier soigne et circoncit. Peut-on encore confier sa santé à des non-médecins ?',
        'Concession : ces artisans ont de l’expérience et coûtent moins cher, surtout loin des villes.',
        'Argument fort : les risques (infections, erreurs) ; la médecine moderne est formée et contrôlée.',
        'Conclusion : pour la santé, faisons confiance aux professionnels de santé.'],
      model: [
        'Dans La Boîte à merveilles, Si Abderrahman coupe les cheveux, pratique des saignées et circoncit les enfants. Aujourd’hui encore, certains font confiance à des artisans pour se soigner. Est-ce raisonnable ?',
        'Il est vrai que ces artisans ont souvent de l’expérience. De plus, dans certains villages éloignés, ils sont plus proches et moins chers qu’un médecin.',
        'Pourtant, je pense qu’on ne doit plus leur confier notre santé. En effet, sans formation ni matériel stérilisé, ils risquent de provoquer des infections graves. Par exemple, une dent mal arrachée peut causer une maladie sérieuse. Le médecin, lui, a étudié de longues années et il est contrôlé.',
        'En conclusion, respectons le savoir-faire des artisans, mais confions notre santé aux médecins : c’est une question de sécurité.'
      ]
    },
    source: { label: 'moutamadris.ma', url: moutamadris('11', 2021, 'الدار-البيضاء-سطات', 'العادية') }
  },

  // ------------------------------------------------------------ Fès-Meknès 2021
  {
    id: 'reel-fm-2021', type: 'reel', book: 'boite', title: 'Au souk des bijoutiers',
    region: 'Fès-Meknès', city: 'Fès', year: 2021, session: 'Session normale', filiere: 'Filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 8, desc: 'Le père, sa femme, son fils et Fatma Bziouya arrivent au souk des bijoutiers, grouillant de monde. L’enfant est déçu : ces bijoux neufs lui semblent vulgaires, fabriqués sans amour et vendus au poids. Il remarque aussi des gens tristes venus vendre leurs bijoux de famille ; adulte, il comprendra leur humiliation.' },
    questions: [
      fiche('Complétez le tableau : nom de l’auteur, titre de l’œuvre, genre du roman, date de publication.', '1954',
        'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; 1954.'),
      { q: 'D’après votre connaissance de l’œuvre, le père est revenu à la maison pour : a) acheter une trompette à son fils ; b) acheter des cierges au fqih ; c) acheter des bracelets à sa femme ?', pts: 1, keys: ['bracelets'],
        model: 'c) Pour acheter des bracelets à sa femme.' },
      { q: 'a) Relevez la comparaison qui caractérise le souk. b) Analysez-la : comparé, outil, comparant, point commun.', pts: 1.5, keys: ['fourmilière', 'souk', 'ressemblait', 'bousculait|affairait'],
        model: 'a) Le souk des bijoutiers ressemblait à l’entrée d’une fourmilière. b) Comparé : le souk ; outil : « ressemblait à » ; comparant : une fourmilière ; point commun : la foule qui se bouscule et s’affaire dans tous les sens.' },
      { q: 'a) Le narrateur décrit-il les bijoux neufs de façon valorisante ou dévalorisante ? b) Relevez un adjectif qui le prouve.', pts: 0.5, keys: ['dévalorisante', 'vulgaire|prétentieux'],
        model: 'a) De façon dévalorisante. b) « vulgaire » (ou « prétentieux »).' },
      { q: 'Pour quelles deux raisons ces bijoux ne ressemblent-ils pas aux fleurs selon le narrateur ?', pts: 1, keys: ['mystère', 'amour|noblesse'],
        model: 'Aucun mystère ne les entoure, et des mains humaines les ont fabriqués sans amour (ils ont perdu leur noblesse).' },
      { q: '« J’en avais mal au cœur » : le narrateur éprouve-t-il du dégoût, de la pitié ou de l’admiration ?', pts: 0.5, keys: ['dégoût'],
        model: 'Du dégoût.' },
      { q: 'a) Pourquoi certains hommes et femmes se sentent-ils tristes et humiliés ? b) Cette situation crée-t-elle un effet comique, ironique ou pathétique ?', pts: 1.5, keys: ['souvenir|précieux|fête|vendre', 'pathétique'],
        model: 'a) Ils doivent vendre des bijoux chargés de souvenirs, liés à toutes leurs joies familiales. b) L’effet est pathétique.' },
      { q: 'Mettez au discours indirect : « J’ai saisi tout le sens de leur mélancolie. » Commencez par : Le narrateur déclara…', pts: 1, keys: ['qu’il avait saisi|qu il avait saisi'],
        model: 'Le narrateur déclara qu’il avait saisi tout le sens de leur mélancolie.' },
      { q: 'À votre avis, est-il bon d’acheter un objet à très bas prix à une personne obligée de le vendre ? Dites pourquoi.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Non, car profiter du malheur de quelqu’un est injuste : il vaut mieux lui proposer un prix honnête.' },
      { q: 'Aimeriez-vous vendre un objet auquel vous tenez beaucoup ? Justifiez par un argument.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Non, car un objet aimé garde des souvenirs précieux qu’aucun argent ne peut remplacer.' }
    ],
    writing: {
      sujet: 'L’achat en ligne (sur Internet) se développe de plus en plus dans notre pays à travers des sites comme Avito, Jumia, Amazon, etc. Pour acheter quelque chose, préfères-tu le faire en ligne ou plutôt aller sur place ? Rédige un texte dans lequel tu justifies ton choix à l’aide d’arguments variés et d’exemples précis.',
      ar: 'يتطور الشراء عبر الإنترنت في بلادنا بشكل متزايد من خلال مواقع مثل أفيتو وجوميا وأمازون. هل تفضل الشراء عبر الإنترنت أم الذهاب إلى المتجر؟ اكتب نصا تبرر فيه اختيارك بحجج متنوعة وأمثلة دقيقة.',
      grille: 'Respect de la consigne 1 pt · Organisation et cohérence 2 pts · Richesse des arguments 2 pts · Langue 5 pts',
      plan: ['Introduction : du souk des bijoutiers de Fès aux sites d’achat en ligne : où préférer acheter ?',
        'Avantages du magasin : voir, toucher, essayer, marchander, contact humain.',
        'Avantages d’Internet : gain de temps, choix, comparaison des prix.',
        'Mon choix justifié (par exemple : sur place pour les vêtements, en ligne pour les livres).',
        'Conclusion.'],
      model: [
        'Dans La Boîte à merveilles, on achète ses bijoux au souk, au milieu de la foule. Aujourd’hui, on peut tout commander sur Internet. Pour ma part, je préfère acheter sur place, et voici pourquoi.',
        'Tout d’abord, au magasin, on voit et on touche le produit. On peut essayer un vêtement et vérifier sa qualité, alors qu’en ligne la photo est parfois trompeuse.',
        'Ensuite, l’achat sur place crée un lien humain. On discute avec le commerçant, on marchande comme Lalla Zoubida à la kissaria, et on fait vivre les petits commerces du quartier.',
        'Certes, Internet fait gagner du temps et offre plus de choix. Mais les retards de livraison et les arnaques existent aussi.',
        'En conclusion, j’utilise Internet pour comparer les prix, mais je préfère acheter sur place pour être sûr de mon achat.'
      ]
    },
    source: { label: 'moutamadris.ma', url: moutamadris('11', 2021, 'فاس-مكناس', 'العادية') }
  },

  // ------------------------------------------------------------ Souss-Massa 2021
  {
    id: 'reel-sm-2021', type: 'reel', book: 'boite', title: 'Les bijoux de fête et les grandes personnes',
    region: 'Souss-Massa', city: 'Agadir', year: 2021, session: 'Session normale', filiere: 'Filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 8, desc: 'L’enfant explique sa vision des bijoux : ceux de tous les jours, en argent, et ceux des fêtes, qu’il imagine forgés par des génies dans des palais souterrains et nés de l’amour. À six ans, il ne pouvait pas mettre ces idées en mots ; cette impossibilité le rendait mélancolique, et il en voulait aux adultes de ne pas essayer de le comprendre.' },
    questions: [
      fiche('Complétez le tableau : titre de l’œuvre, auteur, genre, siècle.', '20|XX',
        'La Boîte à merveilles ; Ahmed Sefrioui ; roman autobiographique ; XXe siècle.'),
      { q: 'Vrai ou faux ? a) L’œuvre appartient à la littérature maghrébine d’expression française. b) Les événements se déroulent au début de l’époque coloniale. c) Le personnage principal a beaucoup d’amis. d) L’imagination et le rêve occupent une place essentielle dans son monde.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Vrai. c) Faux. d) Vrai.' },
      { q: 'Le texte est-il à dominante injonctive, descriptive, narrative ou argumentative ? Justifiez par deux indices.', pts: 1, keys: ['descriptive', 'imparfait|adjectif'],
        model: 'Il est à dominante descriptive : emploi de l’imparfait et de nombreux adjectifs qualificatifs (« somptueux », « rutilants »…).' },
      { q: 'Le personnage principal a-t-il de larges connaissances sur les bijoux ? Justifiez par une phrase du texte.', pts: 1, keys: ['non', 'moins étendues'],
        model: 'Non : il dit lui-même que ses connaissances en bijoux étaient « moins étendues ».' },
      { q: 'Relevez dans le premier paragraphe quatre mots du champ lexical de la lumière.', pts: 1, keys: ['rutilant', 'miroitement', 'soleil', 'flamme'],
        model: '« rutilants », « miroitement », « soleil », « flammes ».' },
      { q: 'D’après le texte, que reproche l’enfant aux grandes personnes ?', pts: 1, keys: ['comprendre'],
        model: 'Il leur reproche de ne pas essayer de le comprendre.' },
      { q: '« je leur en voulais à mort » : quelle figure de style reconnaissez-vous ?', pts: 1, keys: ['hyperbole'],
        model: 'C’est une hyperbole (une exagération).' },
      { q: 'La tonalité dominante du second paragraphe est : a) tragique ; b) lyrique ; c) comique.', pts: 1, keys: ['lyrique'],
        model: 'b) Lyrique : l’enfant exprime ses sentiments (sa mélancolie).' },
      { q: 'Êtes-vous d’accord avec les parents qui ne donnent aucune importance aux idées de leurs enfants ? Justifiez.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Non, car l’enfant a besoin d’être écouté pour prendre confiance et développer son intelligence.' },
      { q: 'Pourquoi, à votre avis, les jeunes sont-ils souvent mal compris par leurs parents ? Justifiez.', pts: 1, keys: ['génération|époque|temps|dialogue', 'car|parce que'],
        model: 'Parce que les générations sont différentes : les parents ont grandi à une autre époque et manquent souvent de temps pour dialoguer.' }
    ],
    writing: {
      sujet: 'Certains pensent que les enfants d’aujourd’hui sont tellement gâtés (habitués à voir satisfaire leurs moindres désirs) qu’ils deviennent insupportables. Qu’en pensez-vous ? Rédigez un texte argumentatif dans lequel vous présenterez votre point de vue appuyé par des arguments et des exemples précis.',
      ar: 'يرى البعض أن أطفال اليوم مدللون إلى درجة أنهم يصبحون لا يطاقون. ما رأيك؟ اكتب نصا حجاجيا تعرض فيه وجهة نظرك مدعمة بحجج وأمثلة دقيقة.',
      grille: GRILLE_STD,
      plan: ['Introduction : Sidi Mohamed, comblé de jouets à l’Achoura, n’était pas un enfant gâté au sens moderne. Les enfants d’aujourd’hui le sont-ils trop ?',
        'Oui en partie : écrans, cadeaux, caprices ; parents qui cèdent par manque de temps.',
        'Mais il ne faut pas généraliser : beaucoup d’enfants sont responsables ; gâter un peu n’est pas grave.',
        'Conclusion : aimer, c’est aussi savoir dire non.'],
      model: [
        'Dans La Boîte à merveilles, Sidi Mohamed se contente de quelques objets dans sa boîte. Aujourd’hui, on dit souvent que les enfants sont trop gâtés et qu’ils deviennent insupportables. Est-ce vrai ?',
        'Il est vrai que beaucoup d’enfants obtiennent tout ce qu’ils veulent : téléphone, jeux, vêtements de marque. Certains parents, qui travaillent beaucoup, cèdent à tous les caprices pour se faire pardonner leur absence. L’enfant devient alors exigeant et ne supporte plus le refus.',
        'Cependant, il ne faut pas généraliser. Beaucoup d’enfants aident leurs parents et réussissent à l’école. Faire plaisir à un enfant n’est pas un mal, tant qu’on lui apprend aussi la valeur des choses.',
        'En conclusion, je pense que le problème ne vient pas des enfants mais de l’éducation : aimer son enfant, c’est aussi savoir lui dire non.'
      ]
    },
    source: { label: 'moutamadris.ma', url: moutamadris('11', 2021, 'سوس-ماسة', 'العادية') }
  },

  // ------------------------------------------------------------ Guelmim-Oued Noun 2021
  {
    id: 'reel-gon-2021', type: 'reel', book: 'boite', title: 'Solidarité entre voisins : la lampe et la menthe',
    region: 'Guelmim-Oued Noun', city: 'Guelmim', year: 2021, session: 'Session normale', filiere: 'Sciences expérimentales, mathématiques, technologies, arts appliqués, économie',
    extrait: { chapter: 3, desc: 'La lampe n’a plus de pétrole. Driss El Aouad rend service à Lalla Zoubida, qui court chez Rahma récupérer la bouteille. La lampe allumée, on échange des « soirées de bénédiction ». Lalla Kanza, la voyante, demande un brin de menthe : l’enfant le lui porte, imagine des démons dans la pénombre parfumée d’encens et reçoit une poignée de sésame.' },
    questions: [
      fiche('Complétez le tableau : auteur, titre de l’œuvre, genre littéraire, siècle.', '20|XX',
        'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; XXe siècle.'),
      { q: 'A) Qui partage le deuxième étage de Dar Chouafa avec la famille du narrateur ? B) Ce texte se situe-t-il avant, pendant ou après la fête de l’Achoura ?', pts: 1, keys: ['Bziouya', 'avant'],
        model: 'A) Fatma Bziouya (et sa famille). B) Avant la fête de l’Achoura.' },
      { q: 'Pourquoi la mère du narrateur s’est-elle précipitée chez Rahma ?', pts: 1, keys: ['bouteille|pétrole', 'lampe'],
        model: 'Pour récupérer la bouteille de pétrole et allumer sa lampe.' },
      { q: 'A) Quel service Sidi Mohamed a-t-il rendu à Lalla Kanza ? B) Que lui a-t-elle donné pour le remercier ?', pts: 1, keys: ['menthe', 'sésame'],
        model: 'A) Il lui a porté quelques branches de menthe. B) Elle lui a donné une poignée de grains de sésame.' },
      { q: 'Relevez une expression qui montre que le narrateur a une riche imagination.', pts: 1, keys: ['démons|génies|repas mystérieux|sorcière'],
        model: 'Il imagine une assemblée de démons dans la pénombre, ou un repas mystérieux offert aux génies par la sorcière.' },
      { q: 'Relevez deux comportements qui traduisent la solidarité entre voisins.', pts: 1, keys: ['Driss|pétrole', 'menthe|Kanza'],
        model: 'Driss El Aouad va chercher du pétrole pour la mère du narrateur ; la mère donne un brin de menthe à Lalla Kanza.' },
      { q: 'Dans la phrase en gras (« Je pensai que c’était là une part d’un repas mystérieux… ») identifiez : a) la proposition principale ; b) la subordonnée ; c) le mot subordonnant ; d) le type de subordonnée.', pts: 1, keys: ['je pensai', 'que', 'complétive'],
        model: 'a) « Je pensai » ; b) « que c’était là une part d’un repas mystérieux… » ; c) « que » ; d) une subordonnée complétive.' },
      { q: 'Mettez au discours indirect : Lalla Kanza demanda à Lalla Zoubida : « Peux-tu me donner un brin de menthe ? »', pts: 1, keys: ['si elle pouvait lui donner'],
        model: 'Lalla Kanza demanda à Lalla Zoubida si elle pouvait lui donner un brin de menthe.' },
      { q: 'La récompense de Lalla Kanza était-elle importante pour Sidi Mohamed ? Justifiez par un argument.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Oui, car pour lui ces grains de sésame avaient un caractère magique : il pensait recevoir une part du repas des génies.' },
      { q: '« Driss El Aouad demanda s’il n’y avait personne sur son passage » : ce comportement respectueux existe-t-il encore aujourd’hui ? Justifiez.', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Il existe encore, surtout dans les maisons traditionnelles, mais il devient plus rare en ville, où les voisins se connaissent moins.' }
    ],
    writing: {
      sujet: '« Le confinement général de l’année dernière a contribué à renforcer les relations de bon voisinage dans notre pays. » Partagez-vous ce point de vue ? Rédigez un texte argumentatif où vous exposez votre point de vue illustré par des arguments et des exemples pertinents.',
      ar: '«ساهم الحجر الصحي الشامل في السنة الماضية في تقوية علاقات حسن الجوار في بلادنا». هل تشاطر هذا الرأي؟ اكتب نصا حجاجيا تعرض فيه وجهة نظرك مدعمة بحجج وأمثلة مناسبة.',
      grille: GRILLE_STD,
      plan: ['Introduction : à Dar Chouafa, les voisins s’entraident. Le confinement a-t-il renforcé le bon voisinage ?',
        'Oui : entraide pour les courses, partage, attention aux personnes âgées, initiatives solidaires.',
        'Nuance : peur de la contagion, isolement, tensions dues au bruit et à la promiscuité.',
        'Conclusion : la crise a rappelé l’importance des voisins ; il faut garder ces liens.'],
      model: [
        'À Dar Chouafa, Driss El Aouad rapporte du pétrole pour sa voisine et Lalla Zoubida offre de la menthe à Lalla Kanza. Pendant le confinement, on a dit que cette solidarité était revenue. Est-ce vrai ?',
        'Je partage en grande partie ce point de vue. En effet, beaucoup de voisins ont fait les courses des personnes âgées et partagé leurs repas avec les familles qui avaient perdu leur travail. Par exemple, dans mon quartier, des jeunes ont distribué des paniers alimentaires.',
        'Cependant, le confinement a aussi créé de la méfiance : par peur de la maladie, certains n’osaient plus parler à leurs voisins, et le bruit dans les immeubles a provoqué des disputes.',
        'En conclusion, cette épreuve a rappelé la valeur du bon voisinage. Il faut maintenant garder ces liens, même quand la vie redevient normale.'
      ]
    },
    source: { label: 'moutamadris.ma', url: moutamadris('11', 2021, 'كلميم-واد-نون', 'العادية') }
  },

  // ------------------------------------------------------------ Tanger-Tétouan 2014 rattrapage
  {
    id: 'reel-tt-2014r', type: 'reel', book: 'boite', title: 'Le grand nettoyage du Msid',
    region: 'Tanger-Tétouan', city: 'Tanger · Tétouan', year: 2014, session: 'Session de rattrapage (juillet)', filiere: 'Filières littéraires, scientifiques et techniques',
    extrait: { chapter: 6, desc: 'Avant l’Achoura, les élèves du Msid font un grand nettoyage : une vingtaine d’élèves vont chercher l’eau à la fontaine d’une zaouïa, et l’enfant, nommé chef des frotteurs, frotte le sol avec énergie. Cris, bousculades, plaisanteries… Le soir, épuisé mais fier, il se vante de ses exploits devant ses parents ; dans son sommeil, il donne encore des ordres.' },
    questions: [
      { q: 'a) De quelle œuvre ce texte est-il extrait ? b) À quel genre appartient-elle ? c) En quelle année a-t-elle été publiée ? d) Qui en est l’auteur ?', pts: 1, keys: ['Boîte à merveilles', 'autobiographique', '1954', 'Sefrioui'],
        model: 'a) La Boîte à merveilles ; b) roman autobiographique ; c) 1954 ; d) Ahmed Sefrioui.' },
      { q: 'a) À quelle occasion le narrateur et ses camarades nettoient-ils le Msid ? b) Le lendemain, pourquoi le narrateur accompagne-t-il sa mère à la kissaria ?', pts: 1, keys: ['Achoura', 'vêtements|gilet|acheter'],
        model: 'a) À l’occasion de l’Achoura. b) Pour lui acheter des vêtements neufs (un gilet).' },
      { q: 'a) Pourquoi le narrateur se sent-il important ? b) Quel rôle est attribué à son équipe ?', pts: 1, keys: ['chef', 'frott'],
        model: 'a) Parce qu’il a été nommé chef de son équipe (chef des frotteurs). b) Frotter le sol du Msid.' },
      { q: 'a) Quel sentiment éprouvent le narrateur et ses amis en faisant ce travail ? b) Pourquoi ?', pts: 1, keys: ['bonheur|joie|heureux', 'jeu|leçons|récitations'],
        model: 'a) Un sentiment de bonheur. b) Ce travail ressemble à un jeu et leur permet d’échapper aux leçons et aux récitations.' },
      { q: 'De quoi le narrateur voulait-il persuader ses parents ?', pts: 1, keys: ['sans lui|exploits|résultat'],
        model: 'Que sans lui aucun résultat sérieux n’aurait été obtenu : il se vante de ses multiples exploits.' },
      { q: 'Relevez quatre mots du champ lexical du « nettoyage ».', pts: 1, keys: ['frott', 'lavage|balayette|brossage|essuy|propre'],
        model: 'Par exemple : « frotter », « lavage », « balayette », « brossage » (ou « propre », « essuyâmes »).' },
      { q: 'À quoi renvoient les pronoms soulignés « Ils » et « la » dans « Ils allaient la chercher à la fontaine » ?', pts: 1, keys: ['élèves', 'eau'],
        model: '« Ils » : la vingtaine d’élèves ; « la » : l’eau.' },
      { q: '« Le soir, je revins à la maison mort de fatigue » : métonymie, personnification ou hyperbole ?', pts: 1, keys: ['hyperbole'],
        model: 'Une hyperbole : le narrateur exagère sa fatigue.' },
      { q: 'Le narrateur veut donner l’exemple à ses amis. À sa place, auriez-vous fait la même chose ? Justifiez (trois lignes au maximum).', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Oui, car un chef doit montrer l’exemple : ses camarades travaillent mieux quand ils le voient faire des efforts lui-même.' },
      { q: 'Le fqih a confié une responsabilité à chaque équipe. Que pensez-vous de cette méthode ? Justifiez (quatre lignes au maximum).', pts: 1, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'Je pense que c’est une bonne méthode, car chaque élève se sent utile et responsable ; le travail est mieux organisé et plus rapide.' }
    ],
    writing: {
      sujet: 'Certains considèrent que le travail en équipe est plus efficace (plus rentable) que le travail individuel. Que pensez-vous de cette affirmation ? Développez votre point de vue en vous appuyant sur des arguments pertinents et des exemples tirés de votre expérience et de vos lectures.',
      ar: 'يرى البعض أن العمل الجماعي أكثر فعالية (مردودية) من العمل الفردي. ما رأيك في هذا القول؟ اعرض وجهة نظرك معتمدا على حجج وجيهة وأمثلة من تجربتك وقراءاتك.',
      grille: 'Consigne 1 pt · Cohérence 2 pts · Structure 2 pts · Langue 5 pts',
      plan: ['Introduction : au Msid, les équipes de nettoyage font un travail rapide et joyeux. Le travail en équipe est-il plus efficace ?',
        'Argument 1 : on partage les tâches, on va plus vite (exemple du Msid, du sport).',
        'Argument 2 : on apprend des autres et on s’encourage.',
        'Nuance : il faut une bonne organisation ; certains profitent du groupe ; le travail personnel reste nécessaire (réviser seul).',
        'Conclusion.'],
      model: [
        'Dans La Boîte à merveilles, le fqih divise ses élèves en équipes pour nettoyer le Msid, et le travail se fait dans la joie. Le travail en équipe est-il vraiment plus efficace que le travail individuel ?',
        'D’abord, travailler en équipe permet de partager les tâches. Comme au Msid, où certains portent l’eau pendant que d’autres frottent, chacun fait ce qu’il sait faire et le travail avance plus vite.',
        'Ensuite, le groupe motive. On s’encourage, on apprend des autres et on corrige ses erreurs. Par exemple, réviser un exposé à plusieurs aide à mieux comprendre la leçon.',
        'Toutefois, l’équipe ne marche que si elle est bien organisée : sans chef ni règles, certains ne font rien. Et l’effort personnel reste nécessaire, notamment le jour de l’examen.',
        'En conclusion, je pense que le travail en équipe est souvent plus efficace, à condition que chacun prenne ses responsabilités.'
      ]
    },
    source: { label: 'moutamadris.ma', url: moutamadris('04', 2014, 'طنجة-تطوان-الحسيمة', 'الاستدراكية') }
  },

  // ------------------------------------------------------------ Rabat-Salé-Zemmour-Zaër 2013 rattrapage
  {
    id: 'reel-rsz-2013r', type: 'reel', book: 'boite', title: 'Les bracelets de mauvais augure',
    region: 'Rabat-Salé-Zemmour-Zaër', city: 'Rabat · Salé', year: 2013, session: 'Session de rattrapage (juillet)', filiere: 'Filières littéraires, scientifiques et techniques',
    extrait: { chapter: 8, desc: 'Le soir, après la dispute du souk, la mère pleure dans le noir avec son fils. Le père rentre, allume la lampe, la rassure : il a corrigé le courtier malhonnête et rapporte les bracelets. Mais Lalla Zoubida refuse de les regarder : elle sent qu’ils ont fait entrer le malheur dans la maison et veut qu’il les revende.' },
    questions: [
      fiche('Recopiez et complétez le tableau : auteur, titre de l’œuvre, genre littéraire, année d’édition.', '1954',
        'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; 1954.'),
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['souk|bijoutiers', 'bracelets', 'courtier|dellal|dispute'],
        model: 'Lalla Zoubida, son fils et sa voisine ont accompagné le père au souk des bijoutiers pour acheter des bracelets. Pendant la vente, le père s’est disputé avec un courtier malhonnête ; la mère, l’enfant et la voisine sont rentrés seuls, bouleversés.' },
      { q: 'Relevez quatre mots qui se rapportent au champ lexical du malheur.', pts: 1, keys: ['douleur|tristesse', 'soupirs|larmes'],
        model: 'Par exemple : « douleur », « soupirs », « larmes », « tristesse ».' },
      { q: 'Vrai ou faux ? a) Le père est arrivé dans le noir. b) La mère a allumé la lampe. c) L’enfant dormait quand le père est arrivé. d) Le mari a rassuré sa femme.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux (c’est le père qui l’allume). c) Faux. d) Vrai.' },
      { q: '« Son visage ruisselait encore de larmes » : identifiez la figure de style et son effet.', pts: 1, keys: ['hyperbole|exagération', 'malheur|souffrance|douleur'],
        model: 'C’est une hyperbole (exagération) : elle exprime l’intensité de la souffrance de la mère.' },
      { q: 'Reliez chaque phrase à son sens : 1. La voix de mon père troua les ténèbres. 2. Je me mis sur mon séant. 3. J’ai dû vous abandonner. 4. Mon cœur ne ment pas. — a. J’ai été obligé de vous laisser. b. J’ai un pressentiment. c. La famille est heureuse. d. Retour du père. e. Je m’assis.', pts: 1, keys: ['1d|1-d|1 d', '2e|2-e|2 e', '3a|3-a|3 a', '4b|4-b|4 b'],
        model: '1-d ; 2-e ; 3-a ; 4-b.' },
      { q: 'Pour quelle raison Lalla Zoubida demande-t-elle à son mari de revendre les bracelets ?', pts: 1, keys: ['malheur'],
        model: 'Parce qu’elle pense que ces bracelets ont apporté le malheur dans la famille.' },
      { q: 'D’après la suite de l’œuvre, que se passera-t-il ? a) Abdeslem déménagera ; b) il achètera des bracelets ; c) il perdra son capital ; d) il épousera la fille du coiffeur.', pts: 1, keys: ['capital'],
        model: 'c) Maâlem Abdeslem perdra son capital.' },
      { q: 'À votre avis, Si Abdeslem a-t-il raison de corriger le dellal ? Justifiez (deux à trois phrases).', pts: 1, keys: ['oui|non', 'car|parce que'],
        model: 'Il a raison de refuser d’être trompé, mais la violence n’est pas la bonne solution : il aurait pu se plaindre à l’amine des bijoutiers.' },
      { q: 'Que pensez-vous de Lalla Zoubida qui croit que les bracelets sont source de malheur ? Justifiez.', pts: 1, keys: ['superstition|croyance|pressentiment', 'car|parce que'],
        model: 'Je pense que c’est une superstition : un objet ne porte ni bonheur ni malheur. Mais on comprend sa peur, car la journée au souk s’est mal passée.' }
    ],
    writing: {
      sujet: 'Dans Antigone de Jean Anouilh, Antigone ment à sa nourrice en lui disant qu’elle est sortie se promener la nuit ; en revanche, elle dit la vérité à son oncle Créon en avouant qu’elle a recouvert de terre le corps de son frère. En ce qui te concerne, quand tes parents te demandent ce que tu fais, où tu vas et qui tu fréquentes, est-ce que tu leur mens ou, au contraire, tu leur dis la vérité ? Justifie ta réflexion par des arguments variés et des exemples concrets.',
      ar: 'في «أنتيغون» لجون أنوي، تكذب أنتيغون على مربيتها وتقول لها إنها خرجت للتنزه ليلا، لكنها تقول الحقيقة لخالها كريون. وأنت، حين يسألك والداك عما تفعله وأين تذهب ومن تصاحب، هل تكذب عليهما أم تقول الحقيقة؟ علل رأيك بحجج متنوعة وأمثلة ملموسة.',
      grille: 'Consigne 1 pt · Cohérence 2 pts · Structure 2 pts · Vocabulaire, syntaxe, ponctuation, orthographe, conjugaison 1 pt chacun',
      plan: ['Introduction : Antigone ment à sa nourrice mais dit la vérité à Créon. Faut-il mentir à ses parents ?',
        'Pourquoi certains mentent : peur de la punition, besoin de liberté.',
        'Pourquoi dire la vérité : la confiance, la sécurité, le respect.',
        'Conclusion : la vérité est préférable ; les parents doivent aussi savoir écouter.'],
      model: [
        'Dans Antigone, l’héroïne ment à sa nourrice pour la protéger, mais elle dit la vérité à Créon. Moi aussi, mes parents me demandent souvent où je vais et qui je fréquente. Faut-il leur mentir ou leur dire la vérité ?',
        'Il est vrai que certains jeunes mentent par peur d’être punis ou parce qu’ils veulent plus de liberté. Ils pensent qu’un petit mensonge ne fait de mal à personne.',
        'Pourtant, je préfère dire la vérité. D’abord, le mensonge détruit la confiance : un parent trompé une fois ne croit plus son enfant. Ensuite, la vérité me protège : si mes parents savent où je suis, ils peuvent m’aider en cas de problème.',
        'En conclusion, je choisis la franchise. Mais pour que les enfants osent parler, les parents doivent aussi écouter sans juger.'
      ]
    },
    source: { label: 'Index des examens régionaux (profziani.com)', url: PROFZIANI }
  },

  // ------------------------------------------------------------ Oriental 2011
  {
    id: 'reel-or-2011', type: 'reel', book: 'boite', title: 'L’enfant, l’Enfer et le Paradis',
    region: 'Oriental', city: 'Oujda', year: 2011, session: 'Session normale (juin)', filiere: '',
    extrait: { chapter: 1, desc: 'Au début du roman, l’enfant de six ans a peur de l’Enfer décrit par le fqih. Il rêve de mourir pour renaître au Paradis, mais son père lui explique que se tuer est un grand péché. Il attend donc de grandir pour se promener dans le quartier et apprendre des mots magiques. Le vacarme des femmes et des pleurs d’enfants lui rappelle les voix de l’Enfer ; sa mère se moque de ses larmes.' },
    questions: [
      { q: 'a) Placez Sidi Mohammed, Maâlem Abdeslem, Lalla Zoubida, Fatma Bziouya : personnage principal, père, mère, voisine. b) Vrai : le narrateur est fils unique ou il a des frères ? c) Quel est le métier du père ?', pts: 2, keys: ['Mohammed|Mohamed', 'Abdeslem', 'Zoubida', 'Bziouya', 'unique', 'tisserand'],
        model: 'a) Personnage principal : Sidi Mohammed ; père : Maâlem Abdeslem ; mère : Lalla Zoubida ; voisine : Fatma Bziouya. b) Il est fils unique. c) Le père est tisserand.' },
      { q: 'Relevez deux mots ou expressions qui remplacent « Paradis ».', pts: 1, keys: ['royaume', 'Salsabil'],
        model: '« ce royaume » et « le fleuve Salsabil ».' },
      { q: 'a) Quelle autre solution pour aller au Paradis le père a-t-il rejetée ? b) Pourquoi ?', pts: 1, keys: ['tuer|suicide', 'péché'],
        model: 'a) Se tuer. b) Parce que c’est un grand péché qui interdit l’entrée au Paradis.' },
      { q: 'a) Combien de temps faut-il à l’enfant pour devenir « presque un homme » ? b) Que rêve-t-il de faire alors ?', pts: 1, keys: ['quatre|4|dix', 'quartier|marchands|magiques|talismans'],
        model: 'a) Quatre ans (il en aura dix). b) Se promener dans le quartier, parler aux marchands, apprendre des mots magiques et fabriquer des talismans.' },
      { q: 'La description du fqih est-elle valorisante ou dévalorisante ?', pts: 1, keys: ['dévalorisante'],
        model: 'Elle est dévalorisante : le fqih est présenté comme effrayant et sévère.' },
      { q: 'a) Quel bruit l’enfant entend-il ? b) Qu’évoque-t-il pour lui ?', pts: 1, keys: ['voix|cris|pleurs', 'Enfer'],
        model: 'a) Le vacarme des voix de femmes et des pleurs d’enfants. b) Il lui évoque les voix de l’Enfer.' },
      { q: '« …tu trouves le moyen de braire comme un âne » : a) quelle est la figure ? b) Sur quoi la mère insiste-t-elle ?', pts: 1, keys: ['comparaison', 'laid|pleur|cri'],
        model: 'a) Une comparaison. b) Elle insiste sur la laideur des pleurs de son fils.' },
      { q: 'Pourquoi la mère lève-t-elle les yeux au ciel ?', pts: 1, keys: ['exaspér|naïveté|agac'],
        model: 'Elle est exaspérée par la naïveté de son fils.' },
      { q: 'Pourquoi le verbe « attendre » est-il répété ?', pts: 1, keys: ['long|durée|impatience'],
        model: 'La répétition insiste sur la longueur de l’attente et sur l’impatience de l’enfant.' }
    ],
    writing: {
      sujet: 'Vous avez certainement vu dans votre entourage des enfants trembler de peur devant leurs parents. A-t-on vraiment besoin de faire peur aux enfants pour les éduquer ? Rédigez un texte argumentatif pour développer votre point de vue.',
      ar: 'لا شك أنك رأيت في محيطك أطفالا يرتجفون خوفا أمام آبائهم. هل نحتاج حقا إلى تخويف الأطفال لتربيتهم؟ اكتب نصا حجاجيا تعرض فيه وجهة نظرك.',
      grille: GRILLE_STD,
      plan: ['Introduction : Sidi Mohamed tremble devant le fqih et devant l’Enfer. Faut-il faire peur pour éduquer ?',
        'Ce que pensent certains : la peur fait obéir vite.',
        'Mon avis : la peur crée mensonge, angoisse, perte de confiance ; l’enfant obéit sans comprendre.',
        'Alternative : expliquer, encourager, poser des règles claires avec fermeté et tendresse.',
        'Conclusion.'],
      model: [
        'Dans La Boîte à merveilles, l’enfant a peur du fqih et de l’Enfer dont on le menace. Aujourd’hui encore, certains parents pensent qu’il faut faire peur aux enfants pour bien les éduquer. Ont-ils raison ?',
        'Certes, la peur fait obéir rapidement : un enfant menacé arrête souvent ses bêtises. Mais il obéit sans comprendre pourquoi.',
        'Ensuite, la peur a des effets graves. L’enfant devient anxieux, il ment pour éviter la punition et il n’ose plus parler à ses parents. Comme Sidi Mohamed, il se réfugie dans la solitude.',
        'Je pense qu’il vaut mieux expliquer les règles et encourager les efforts. Un parent ferme mais tendre se fait respecter sans se faire craindre.',
        'En conclusion, on n’a pas besoin de faire peur pour éduquer : l’amour et le dialogue sont plus efficaces.'
      ]
    },
    source: { label: 'apprentifrancais.site (transcription du sujet)', url: 'https://www.apprentifrancais.site/2026/08/examen-regional-francais-1er-bac-oujda.html' }
  }
];
