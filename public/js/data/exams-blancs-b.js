// Mock exams 5 to 12: one for each chapter not covered by exams 1 to 4, so every chapter has a mock exam.
// Same format as the regional exam. The extract is referenced by chapter, never copied (copyright).
// Sentences given for the figure-of-speech questions are practice sentences written for Miftah, not quotes.

const FICHE_KEYS = ['Boîte à merveilles', 'Sefrioui', 'autobiographique', '1954'];
const FICHE_MODEL = 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; date : 1954.';

export const BLANCS_B = [
  {
    id: 'boite-5', num: 5, book: 'boite', title: 'Lalla Aïcha et le sanctuaire',
    extrait: { chapter: 2, desc: 'Le passage du chapitre II où Lalla Aïcha rend visite à Lalla Zoubida : longues salutations, bénédictions, puis décision d’aller ensemble, avec l’enfant, au sanctuaire de Sidi Ali Boughaleb.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Situez le passage : que s’est-il passé juste avant, et que va-t-il se passer ensuite ?', pts: 1, keys: ['dispute|Rahma|hammam', 'sanctuaire|Boughaleb'],
        model: 'Avant, le chapitre I a présenté Dar Chouafa, le hammam et la dispute avec Rahma. Ensuite, les deux amies vont au sanctuaire de Sidi Ali Boughaleb avec l’enfant.' },
      { q: 'Qui est Lalla Aïcha pour Lalla Zoubida ?', pts: 1, keys: ['amie', 'voisine'],
        model: 'C’est son ancienne voisine et sa meilleure amie.' },
      { q: 'Pourquoi visite-t-on le sanctuaire de Sidi Ali Boughaleb ?', pts: 1.5, keys: ['guéri|malade', 'protection|protéger|bénédiction'],
        model: 'On le visite pour demander la guérison des malades et la protection du saint : la mère y prie pour son fils et pour le bonheur de la famille.' },
      { q: 'Vrai ou faux ? a) Les deux femmes se parlent avec beaucoup de formules de politesse. b) L’enfant reste seul à la maison pendant la visite au sanctuaire.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : l’enfant accompagne les deux femmes.' },
      { q: 'Relevez quatre mots du champ lexical de la religion populaire présents dans ce chapitre.', pts: 1, keys: ['saint|sanctuaire', 'prière|prier|bénédiction|vœu'],
        model: 'Par exemple : « saint », « sanctuaire », « prières », « bénédictions ».' },
      { q: 'Phrase d’entraînement : « Les salutations des deux femmes coulaient comme une rivière sans fin. » Identifiez la figure et son effet.', pts: 1, keys: ['comparaison', 'long|interminable|abondant'],
        model: 'C’est une comparaison (outil « comme ») : elle souligne la longueur interminable des salutations.' },
      { q: 'Que ressent l’enfant dans le sanctuaire ? Justifiez.', pts: 0.5, keys: ['impressionn|peur|curios|fascin'],
        model: 'Il est impressionné, à la fois curieux et un peu effrayé par cette foule de femmes, de malades et de mendiants.' },
      { q: 'Que pensez-vous de la visite des sanctuaires pour régler ses problèmes ? Justifiez en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'À mon avis, prier peut réconforter, mais on ne doit pas attendre d’un saint la solution de tous ses problèmes. Il faut aussi agir : consulter un médecin, travailler, chercher des solutions concrètes.' }
    ],
    writing: {
      sujet: 'L’amitié de Lalla Zoubida et de Lalla Aïcha résiste au temps et aux malheurs. Selon vous, qu’est-ce qu’un véritable ami ? Rédigez un texte argumentatif en vous appuyant sur des exemples précis.',
      ar: 'تصمد صداقة لالة زبيدة ولالة عائشة أمام الزمن والمصائب. في رأيك، ما هو الصديق الحقيقي؟ اكتب نصا حجاجيا معتمدا على أمثلة دقيقة.',
      plan: ['Introduction : l’amitié des deux femmes dans le roman ; qu’est-ce qu’un vrai ami ?',
        'Qualité 1 : la fidélité dans les difficultés (Lalla Aïcha soutenue pendant ses malheurs).',
        'Qualité 2 : la sincérité et la confiance (se confier, dire la vérité).',
        'Conclusion : un vrai ami est rare et précieux.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida et Lalla Aïcha restent amies malgré la distance et les malheurs. Mais qu’est-ce qu’un véritable ami ?',
        'D’abord, un véritable ami est fidèle. Il reste présent quand tout va mal : Lalla Zoubida soutient son amie quand Moulay Larbi est ruiné puis prend une seconde épouse.',
        'Ensuite, un vrai ami est sincère. On peut lui confier ses secrets sans crainte, et il ose nous dire la vérité, même quand elle n’est pas agréable.',
        'En conclusion, l’amitié véritable repose sur la fidélité et la confiance. Un tel ami est rare : il faut savoir le garder.'
      ]
    }
  },
  {
    id: 'boite-6', num: 6, book: 'boite', title: 'Visite chez Lalla Aïcha',
    extrait: { chapter: 4, desc: 'Le passage du chapitre IV où la mère et l’enfant rendent visite à Lalla Aïcha : thé, longues conversations, révélation des problèmes d’argent de Moulay Larbi, trompé par son associé Abdelkader, et ennui de l’enfant.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['Zineb|lampe', 'coiffeur|mort'],
        model: 'Le passage se situe après la disparition de Zineb et l’épisode de la lampe (chapitre III), et avant la mort du coiffeur (chapitre V).' },
      { q: 'Qui est Moulay Larbi et quel malheur le frappe ?', pts: 1.5, keys: ['mari', 'Aïcha', 'associé|Abdelkader|trompé|argent'],
        model: 'Moulay Larbi est le mari de Lalla Aïcha. Son associé, Abdelkader, l’a trompé : il a de graves problèmes d’argent.' },
      { q: 'Comment l’enfant vit-il cette visite ? Relevez le sentiment dominant.', pts: 1, keys: ['ennui|ennuie', 'rêve|rêverie|seul'],
        model: 'Il s’ennuie : personne ne s’occupe de lui, alors il s’évade dans ses rêveries.' },
      { q: 'Vrai ou faux ? a) La visite se passe à Dar Chouafa. b) Lalla Aïcha est inquiète pour l’avenir.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : elle se passe chez Lalla Aïcha. b) Vrai.' },
      { q: 'Relevez deux mots du champ lexical de l’argent et deux mots du champ lexical de l’inquiétude.', pts: 1, keys: ['argent|associé|dette|ruine', 'inquiet|souci|peur|angoisse'],
        model: 'Argent : « associé », « dettes ». Inquiétude : « soucis », « angoisse ».' },
      { q: 'Phrase d’entraînement : « Les paroles des deux femmes formaient un fleuve qui emportait l’enfant loin d’elles. » Identifiez la figure et son effet.', pts: 1, keys: ['métaphore', 'ennui|abondan|long|rêve'],
        model: 'C’est une métaphore (les paroles = un fleuve, sans outil de comparaison) : elle traduit l’abondance des paroles et l’ennui qui fait rêver l’enfant.' },
      { q: 'Quel rôle ce chapitre joue-t-il dans la suite du roman ?', pts: 0.5, keys: ['annonce|prépare', 'malheur|difficultés|seconde épouse'],
        model: 'Il annonce les malheurs du couple : plus tard, Moulay Larbi prendra une seconde épouse.' },
      { q: 'Faut-il s’associer avec quelqu’un pour faire du commerce ? Donnez votre avis en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que|confiance|contrat'],
        model: 'À mon avis, une association peut réussir, mais seulement avec une personne de confiance et un contrat écrit, car l’histoire de Moulay Larbi montre qu’un associé malhonnête peut tout faire perdre.' }
    ],
    writing: {
      sujet: 'Dans le roman, l’enfant s’ennuie souvent au milieu des conversations des adultes. Pensez-vous que les enfants doivent assister aux discussions des grandes personnes ? Justifiez votre point de vue par des arguments et des exemples.',
      ar: 'في الرواية، يشعر الطفل بالملل وسط أحاديث الكبار. هل ترى أن على الأطفال حضور نقاشات الكبار؟ علل رأيك بحجج وأمثلة.',
      plan: ['Introduction : l’enfant s’ennuie chez Lalla Aïcha. Les enfants doivent-ils assister aux discussions des adultes ?',
        'Pour : on apprend la vie, la politesse, les problèmes de la famille.',
        'Contre : certains sujets (argent, disputes, mariage) les inquiètent ou ne sont pas de leur âge.',
        'Conclusion : oui, mais avec mesure et en leur parlant aussi.'],
      model: [
        'Chez Lalla Aïcha, Sidi Mohamed écoute pendant des heures des conversations d’adultes qu’il ne comprend pas. Faut-il que les enfants assistent aux discussions des grandes personnes ?',
        'D’un côté, ces moments sont utiles : l’enfant apprend la politesse, les coutumes et découvre la vie de sa famille et de son quartier.',
        'De l’autre, certains sujets ne sont pas de son âge. Entendre parler de dettes ou de disputes peut l’inquiéter, comme l’enfant du roman qui finit par se réfugier dans ses rêves.',
        'En conclusion, je pense que les enfants peuvent être présents, à condition que les adultes choisissent leurs sujets et prennent aussi le temps de s’adresser à eux.'
      ]
    }
  },
  {
    id: 'boite-7', num: 7, book: 'boite', title: 'La mort du coiffeur',
    extrait: { chapter: 5, desc: 'Le passage du chapitre V où l’enfant apprend la mort du coiffeur du quartier, assiste aux lamentations et aux funérailles, puis fait des cauchemars.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['Aïcha|Moulay Larbi', 'Achoura'],
        model: 'Avant, Lalla Zoubida a raconté aux voisines les malheurs de Lalla Aïcha. Après, viendront les préparatifs de l’Achoura (chapitre VI).' },
      { q: 'Quel événement bouleverse le quartier ? Comment les gens réagissent-ils ?', pts: 1.5, keys: ['mort|meurt', 'coiffeur', 'cris|pleurs|lamentations'],
        model: 'Le coiffeur du quartier meurt. Les gens réagissent par des cris, des pleurs et des lamentations, et tout le quartier se rassemble autour de la famille.' },
      { q: 'Citez deux rites funéraires auxquels assiste l’enfant.', pts: 1, keys: ['toilette|lavage', 'prière|cortège|enterrement'],
        model: 'La toilette du mort et les prières (ou le cortège funèbre).' },
      { q: 'Vrai ou faux ? a) L’enfant avait déjà vu la mort de près. b) Après les funérailles, l’enfant dort mal.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : c’est sa première rencontre avec la mort. b) Vrai : il fait des cauchemars.' },
      { q: 'Relevez quatre mots du champ lexical de la mort.', pts: 1, keys: ['mort|défunt', 'funérailles|deuil|cortège|enterrement'],
        model: 'Par exemple : « mort », « funérailles », « deuil », « cortège ».' },
      { q: 'Phrase d’entraînement : « La nouvelle tomba sur le quartier comme un coup de tonnerre. » Identifiez la figure et son effet.', pts: 1, keys: ['comparaison', 'brutal|soudain|choc'],
        model: 'C’est une comparaison : elle montre que la nouvelle est brutale et inattendue.' },
      { q: 'Quelle valeur de la société traditionnelle ce chapitre met-il en avant ?', pts: 0.5, keys: ['solidarité|entraide'],
        model: 'La solidarité du quartier dans le deuil.' },
      { q: 'Faut-il, selon vous, laisser les enfants assister aux funérailles ? Justifiez en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'Je pense qu’il vaut mieux les y préparer et leur expliquer ce qui se passe, car un enfant laissé seul face à la mort peut, comme le narrateur, être terrifié et faire des cauchemars.' }
    ],
    writing: {
      sujet: 'À Dar Chouafa, tout le quartier se mobilise lors d’un deuil. De nos jours, la solidarité entre voisins est-elle en train de disparaître ? Exprimez votre point de vue dans un texte argumentatif.',
      ar: 'في دار الشوافة يتجند الحي كله عند الوفاة. هل التضامن بين الجيران في طريقه إلى الزوال في أيامنا؟ عبر عن رأيك في نص حجاجي.',
      plan: ['Introduction : la solidarité du quartier au chapitre V ; existe-t-elle encore ?',
        'Oui, elle recule : grandes villes, immeubles, travail, réseaux sociaux.',
        'Mais elle survit : deuils, mariages, Ramadan, catastrophes (exemples).',
        'Conclusion : elle change de forme, à nous de la faire vivre.'],
      model: [
        'Quand le coiffeur meurt, tout le quartier de Sidi Mohamed se rassemble autour de sa famille. Aujourd’hui, on entend souvent dire que cette solidarité disparaît. Est-ce vrai ?',
        'Il est vrai que la vie moderne éloigne les voisins. Dans les grands immeubles, on ne connaît plus toujours ceux qui habitent à côté, et chacun est pris par son travail.',
        'Pourtant, la solidarité n’a pas disparu. Lors d’un décès ou d’un mariage, les voisins aident encore à préparer les repas. Pendant le Ramadan ou après un tremblement de terre, beaucoup de Marocains se sont mobilisés pour aider.',
        'En conclusion, je pense que la solidarité change de forme mais reste vivante. C’est à chacun de nous de la garder.'
      ]
    }
  },
  {
    id: 'boite-8', num: 8, book: 'boite', title: 'Les préparatifs de l’Achoura',
    extrait: { chapter: 6, desc: 'Le passage du chapitre VI où le fqih annonce l’Achoura, où les élèves nettoient le Msid, puis où Lalla Zoubida emmène son fils à la kissaria pour lui acheter des vêtements neufs.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Qu’est-ce que l’Achoura pour les enfants de Fès ?', pts: 1, keys: ['fête', 'enfants'],
        model: 'C’est la fête des enfants : on leur offre des habits neufs et des jouets, et on chante au Msid et dans les rues.' },
      { q: 'Citez deux préparatifs de la fête évoqués dans le chapitre.', pts: 1.5, keys: ['nettoy|Msid', 'kissaria|vêtements|gilet|babouches'],
        model: 'Les élèves nettoient et décorent le Msid ; Lalla Zoubida achète à son fils des vêtements neufs (un gilet et des babouches) à la kissaria.' },
      { q: 'Qu’est-ce que la kissaria ?', pts: 1, keys: ['marché|souk', 'tissus|vêtements'],
        model: 'C’est le marché des tissus et des vêtements.' },
      { q: 'Vrai ou faux ? a) L’enfant participe au nettoyage avec fierté. b) Pendant ces jours, l’enfant se sent plus seul que jamais.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : pour une fois, il partage la joie de tous et oublie sa solitude.' },
      { q: 'Relevez quatre mots du champ lexical de la fête.', pts: 1, keys: ['fête|Achoura', 'joie|chants|habits neufs|jouets'],
        model: 'Par exemple : « fête », « joie », « chants », « habits neufs ».' },
      { q: 'Phrase d’entraînement : « J’attendais la fête depuis mille ans. » Identifiez la figure et son effet.', pts: 1, keys: ['hyperbole', 'impatience|exagér'],
        model: 'C’est une hyperbole : l’exagération exprime la grande impatience de l’enfant.' },
      { q: 'Quel trait de caractère de Lalla Zoubida apparaît à la kissaria ?', pts: 0.5, keys: ['marchand|économe|négoci|fierté'],
        model: 'Elle sait marchander avec obstination (et elle est sensible aux compliments sur sa noblesse).' },
      { q: 'Les fêtes traditionnelles ont-elles encore de l’importance pour les jeunes d’aujourd’hui ? Justifiez en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'Je pense que oui, car elles rassemblent la famille et transmettent notre culture, même si les jeunes les vivent aujourd’hui un peu différemment, avec leur téléphone et les réseaux sociaux.' }
    ],
    writing: {
      sujet: 'Pour les fêtes, beaucoup de familles dépensent beaucoup d’argent en vêtements et en cadeaux. Selon vous, la valeur d’une fête dépend-elle de l’argent dépensé ? Rédigez un texte argumentatif d’une quinzaine de lignes.',
      ar: 'في الأعياد، تنفق أسر كثيرة أموالا كبيرة على الملابس والهدايا. في رأيك، هل تتوقف قيمة العيد على المال المنفق؟ اكتب نصا حجاجيا من حوالي خمسة عشر سطرا.',
      plan: ['Introduction : l’Achoura et les habits neufs ; la valeur d’une fête dépend-elle de l’argent ?',
        'Concession : cadeaux et habits font plaisir aux enfants, c’est une tradition.',
        'Thèse : la vraie valeur d’une fête est la joie partagée, la famille, la solidarité avec les pauvres.',
        'Conclusion.'],
      model: [
        'Pour l’Achoura, Lalla Zoubida achète à son fils un gilet neuf, et l’enfant est fou de joie. Aujourd’hui, certaines familles s’endettent pour les fêtes. La valeur d’une fête dépend-elle de l’argent dépensé ?',
        'Certes, les cadeaux et les habits neufs font partie de la tradition et rendent les enfants heureux.',
        'Cependant, l’essentiel est ailleurs. Une fête est d’abord un moment de partage : se retrouver en famille, chanter, rendre visite aux voisins. De plus, on peut aider les plus pauvres au lieu de dépenser pour paraître.',
        'En conclusion, je pense que la valeur d’une fête ne se mesure pas à l’argent, mais à la joie et à la générosité qu’on partage.'
      ]
    }
  },
  {
    id: 'boite-9', num: 9, book: 'boite', title: 'Le jour de l’Achoura',
    extrait: { chapter: 7, desc: 'Le passage du chapitre VII où le père emmène son fils chez le barbier, lui achète des jouets, puis où toute la ville célèbre l’Achoura dans la musique et les chants.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['kissaria|préparatifs|gilet', 'bijoux|bracelets'],
        model: 'Avant, l’enfant a préparé la fête (nettoyage du Msid, achat du gilet). Après, le père emmènera la famille au souk des bijoux (chapitre VIII).' },
      { q: 'Pourquoi le père emmène-t-il son fils chez le barbier ? Comment l’enfant vit-il ce moment ?', pts: 1.5, keys: ['raser|tête|tradition', 'apprécie pas|peur|déplaisant'],
        model: 'Pour lui raser la tête avant la fête, comme le veut la tradition. L’enfant n’apprécie pas ce moment.' },
      { q: 'Quelle image du père ce chapitre donne-t-il ?', pts: 1, keys: ['tendre|généreux'],
        model: 'L’image d’un père tendre et généreux, qui gâte son fils.' },
      { q: 'Vrai ou faux ? a) L’enfant est fier de marcher à côté de son père. b) Le jour de la fête, la ville reste silencieuse.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : la ville résonne de chants et de tambours.' },
      { q: 'Relevez deux mots du champ lexical de la musique et deux mots du champ lexical des jouets.', pts: 1, keys: ['chant|tambour|musique', 'trompette|jouet|tambour'],
        model: 'Musique : « chants », « tambours ». Jouets : « trompette », « tambour » (on accepte d’autres jouets cités).' },
      { q: 'Phrase d’entraînement : « La ville entière chantait. » Identifiez la figure et son effet.', pts: 1, keys: ['personnification|métonymie', 'joie|tout le monde|collective'],
        model: 'C’est une métonymie (la ville pour ses habitants), qu’on peut aussi lire comme une personnification : elle montre que la joie est collective.' },
      { q: 'Quel sentiment domine chez l’enfant ce jour-là ?', pts: 0.5, keys: ['bonheur|joie'],
        model: 'Un bonheur intense : sa solitude semble oubliée.' },
      { q: 'Les cadeaux rendent-ils vraiment un enfant heureux ? Justifiez en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'À mon avis, les cadeaux font plaisir, mais ce qui rend l’enfant heureux, c’est surtout l’attention de ses parents : Sidi Mohamed est fier d’abord de marcher à côté de son père.' }
    ],
    writing: {
      sujet: 'Certains pensent que les traditions comme l’Achoura doivent être préservées, d’autres qu’elles sont dépassées. Qu’en pensez-vous ? Rédigez un texte argumentatif en vous appuyant sur des exemples précis.',
      ar: 'يرى البعض أنه يجب الحفاظ على التقاليد مثل عاشوراء، ويرى آخرون أنها أصبحت متجاوزة. ما رأيك؟ اكتب نصا حجاجيا معتمدا على أمثلة دقيقة.',
      plan: ['Introduction : l’Achoura dans le roman ; les traditions doivent-elles être préservées ?',
        'Pour : identité, lien entre générations, joie collective.',
        'Nuance : abandonner les pratiques dangereuses (pétards, feu, superstitions).',
        'Conclusion : préserver l’esprit des traditions en les adaptant.'],
      model: [
        'Dans La Boîte à merveilles, l’Achoura remplit la ville de chants et rend l’enfant heureux. Aujourd’hui, certains pensent que ces traditions sont dépassées. Faut-il les préserver ?',
        'Je pense qu’il faut les garder, car elles font partie de notre identité. Elles relient les générations : les grands-parents transmettent leurs chants et leurs coutumes aux plus jeunes.',
        'De plus, les fêtes créent une joie collective. Ce jour-là, riches et pauvres partagent le même bonheur, comme les enfants du Msid.',
        'Cependant, certaines pratiques doivent changer, comme les pétards dangereux. En conclusion, préservons l’esprit des traditions, en abandonnant ce qui peut nuire.'
      ]
    }
  },
  {
    id: 'boite-10', num: 10, book: 'boite', title: 'Chez le voyant Si El Arafi',
    extrait: { chapter: 10, desc: 'Le passage du chapitre X où Lalla Zoubida, Lalla Aïcha et l’enfant vont discrètement consulter Si El Arafi, un voyant aveugle, puis où un messager arrive de la part du père.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Situez le passage : pourquoi les deux femmes vont-elles voir un voyant ?', pts: 1.5, keys: ['père|Abdeslem|mari', 'parti|départ|absence', 'Moulay Larbi|seconde épouse'],
        model: 'Le père est parti travailler loin de Fès après sa ruine, et Moulay Larbi a pris une seconde épouse : les deux femmes, inquiètes, cherchent à être rassurées.' },
      { q: 'Qui est Si El Arafi ? Que dit-il aux deux femmes ?', pts: 1, keys: ['voyant|aveugle', 'rassur|malheurs|passer'],
        model: 'C’est un voyant aveugle. Il les rassure, les bénit et leur annonce que leurs malheurs vont passer.' },
      { q: 'Pourquoi la visite se fait-elle « discrètement » ?', pts: 1, keys: ['secret|cacher|honte|voisins|qu’en-dira-t-on'],
        model: 'Parce que les femmes ne veulent pas que les voisins le sachent : consulter un voyant reste une démarche qu’on préfère cacher.' },
      { q: 'Vrai ou faux ? a) L’enfant a peur de Si El Arafi et refuse d’entrer. b) Après la visite, un messager apporte de l’argent et des provisions.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il est fasciné par cet homme mystérieux. b) Vrai.' },
      { q: 'Relevez deux mots du champ lexical du mystère et deux mots du champ lexical de l’espoir.', pts: 1, keys: ['mystère|mystérieux|voyant|secret', 'espoir|joie|rassur'],
        model: 'Mystère : « voyant », « mystérieux ». Espoir : « espoir », « rassurer ».' },
      { q: 'Pourquoi le monde du voyant rappelle-t-il à l’enfant sa boîte à merveilles ?', pts: 1, keys: ['rêve|imaginaire|mystère|merveilleux'],
        model: 'Parce que cet homme aveugle vit, comme lui, dans un monde intérieur fait de mystère et d’imagination.' },
      { q: 'Pensez-vous que l’arrivée du messager prouve que le voyant avait raison ? Justifiez en deux phrases.', pts: 2.5, keys: ['non|oui', 'hasard|coïncidence|père|travail', 'car|parce que'],
        model: 'Non : c’est une coïncidence. Le père travaillait et pensait à sa famille ; l’argent est le fruit de son travail, pas des paroles du voyant.' }
    ],
    writing: {
      sujet: 'De nos jours encore, certaines personnes consultent des voyants pour connaître leur avenir. Que pensez-vous de ce comportement ? Rédigez un texte argumentatif en vous appuyant sur des exemples précis.',
      ar: 'ما زال بعض الناس في أيامنا يزورون العرافين لمعرفة مستقبلهم. ما رأيك في هذا السلوك؟ اكتب نصا حجاجيا معتمدا على أمثلة دقيقة.',
      plan: ['Introduction : la visite à Si El Arafi ; pourquoi consulte-t-on encore des voyants ?',
        'Explication : l’angoisse, le besoin d’être rassuré, la tradition.',
        'Critique : charlatanisme, perte d’argent, dépendance, religion qui l’interdit.',
        'Conclusion : affronter l’avenir par le travail, la raison et la foi.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida et Lalla Aïcha consultent en secret Si El Arafi pour être rassurées. Aujourd’hui encore, certains vont chez des voyants. Que penser de ce comportement ?',
        'On peut comprendre ces personnes : quand on a peur de l’avenir, on cherche quelqu’un qui nous rassure.',
        'Pourtant, ce comportement est dangereux. D’abord, beaucoup de voyants sont des charlatans qui profitent de la détresse pour prendre de l’argent. Ensuite, on finit par ne plus rien décider seul. Dans le roman, c’est le travail du père, et non le voyant, qui sauve la famille.',
        'En conclusion, je pense qu’il ne faut pas consulter les voyants : l’avenir se construit par l’effort, la raison et la foi.'
      ]
    }
  },
  {
    id: 'boite-11', num: 11, book: 'boite', title: 'L’annonce de Salama',
    extrait: { chapter: 11, desc: 'Le passage du chapitre XI où, chez Lalla Aïcha, la vieille marieuse Salama annonce que Moulay Larbi a divorcé de sa seconde épouse, et où les femmes commentent longuement la nouvelle.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Situez le passage dans l’œuvre.', pts: 1, keys: ['voyant|Arafi|messager', 'retour'],
        model: 'Avant, les femmes ont consulté le voyant Si El Arafi et un messager du père est venu. Après, le père reviendra (chapitre XII).' },
      { q: 'Qui est Salama et quelle nouvelle apporte-t-elle ?', pts: 1.5, keys: ['marieuse', 'divorc', 'Moulay Larbi'],
        model: 'Salama est une vieille marieuse. Elle annonce que Moulay Larbi a divorcé de sa seconde épouse.' },
      { q: 'Pourquoi cette nouvelle est-elle importante pour Lalla Aïcha ?', pts: 1, keys: ['revanche|soulag|joie|humili'],
        model: 'C’est une revanche pour elle : elle avait été humiliée par ce second mariage, et le divorce la soulage.' },
      { q: 'Vrai ou faux ? a) L’enfant comprend tout ce que disent les femmes. b) Les femmes commentent la nouvelle pendant longtemps.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il ne comprend pas tout et s’ennuie. b) Vrai.' },
      { q: 'Relevez quatre mots du champ lexical du mariage.', pts: 1, keys: ['mariage|épouse|mari', 'divorce|marieuse|noce'],
        model: 'Par exemple : « mariage », « épouse », « divorce », « marieuse ».' },
      { q: 'Phrase d’entraînement : « Les langues des femmes allaient bon train. » Identifiez la figure et son effet.', pts: 1, keys: ['métonymie|métaphore', 'bavard|commérage|parl'],
        model: 'C’est une métonymie (les langues pour les femmes qui parlent) : elle insiste sur l’abondance des commérages.' },
      { q: 'Quel aspect de la société traditionnelle ce chapitre montre-t-il ?', pts: 0.5, keys: ['commérage|nouvelles|femmes|polygamie'],
        model: 'L’importance des commérages : les nouvelles circulent très vite entre les femmes.' },
      { q: 'Que pensez-vous de la polygamie ? Justifiez votre point de vue en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'À mon avis, la polygamie fait souvent souffrir la première épouse et les enfants, comme Lalla Aïcha dans le roman. C’est pourquoi la loi marocaine l’encadre strictement aujourd’hui.' }
    ],
    writing: {
      sujet: 'Dans le roman, les nouvelles circulent très vite grâce aux conversations des femmes. Aujourd’hui, ce sont les réseaux sociaux qui diffusent les nouvelles. Selon vous, présentent-ils plus d’avantages que d’inconvénients ? Justifiez votre point de vue.',
      ar: 'في الرواية تنتشر الأخبار بسرعة عبر أحاديث النساء، واليوم تنشرها شبكات التواصل الاجتماعي. في رأيك، هل لها إيجابيات أكثر من السلبيات؟ علل رأيك.',
      plan: ['Introduction : de Salama aux réseaux sociaux ; avantages ou inconvénients ?',
        'Avantages : information rapide, rester en contact, apprendre.',
        'Inconvénients : fausses nouvelles, rumeurs, atteinte à la vie privée, dépendance.',
        'Conclusion : utiles si on les utilise avec esprit critique.'],
      model: [
        'Dans La Boîte à merveilles, la marieuse Salama répand la nouvelle du divorce de Moulay Larbi. Aujourd’hui, les réseaux sociaux jouent ce rôle, mais à une vitesse incroyable. Ont-ils plus d’avantages que d’inconvénients ?',
        'D’un côté, ils sont très utiles : on reste en contact avec sa famille, on s’informe rapidement et on peut même apprendre ses leçons en ligne.',
        'D’un autre côté, ils répandent aussi des rumeurs et des fausses nouvelles. Comme les commérages du roman, ils peuvent salir la réputation d’une personne en quelques minutes.',
        'En conclusion, je pense que les réseaux sociaux sont utiles si on vérifie les informations et si on respecte la vie privée des autres.'
      ]
    }
  },
  {
    id: 'boite-12', num: 12, book: 'boite', title: 'Le retour du père',
    extrait: { chapter: 12, desc: 'Le passage du chapitre XII où Sidi Abdeslam revient enfin, accueilli dans la joie, où l’enfant lui raconte tout, puis où, la nuit, il se retrouve seul avec sa boîte à merveilles.' },
    questions: [
      { q: 'Recopiez et complétez : titre, auteur, genre, date de publication.', pts: 1, keys: FICHE_KEYS, model: FICHE_MODEL },
      { q: 'Pourquoi le père était-il parti ? Combien de temps a duré son absence d’après le roman ?', pts: 1, keys: ['capital|ruine|travail|moissonneur', 'mois|semaines'],
        model: 'Il était parti travailler comme moissonneur après avoir perdu son capital ; son absence a duré plusieurs semaines (on parlait d’un mois).' },
      { q: 'Comment la famille et les habitants de Dar Chouafa accueillent-ils le père ?', pts: 1, keys: ['joie|heureux'],
        model: 'Ils l’accueillent avec une grande joie.' },
      { q: 'Que raconte l’enfant à son père ? De quoi parlent les hommes ensuite ?', pts: 1.5, keys: ['absence|tout|passé', 'Driss|divorce|Moulay Larbi'],
        model: 'L’enfant lui raconte tout ce qui s’est passé pendant son absence. Ensuite, Driss El Aouad vient saluer le père et les hommes parlent des nouvelles, dont le divorce de Moulay Larbi.' },
      { q: 'Vrai ou faux ? a) Le roman se termine par une fête dans tout le quartier. b) La dernière nuit, l’enfant ouvre sa boîte à merveilles.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il se termine sur la solitude de l’enfant. b) Vrai.' },
      { q: 'Montrez que la fin du roman rejoint son début.', pts: 1.5, keys: ['solitude|seul', 'rêve|boîte|début'],
        model: 'Le roman commence et se termine par la solitude : au début, l’adulte seul se souvient ; à la fin, l’enfant seul se réfugie dans sa boîte et dans ses rêves. C’est une structure circulaire.' },
      { q: 'Phrase d’entraînement : « Ma boîte était un royaume où je régnais seul. » Identifiez la figure et son effet.', pts: 1, keys: ['métaphore', 'refuge|imaginaire|monde|rêve'],
        model: 'C’est une métaphore (la boîte = un royaume) : elle montre que la boîte est un monde imaginaire, un refuge où l’enfant est libre.' },
      { q: 'L’imagination est-elle, selon vous, un bon refuge contre la solitude ? Justifiez en deux phrases.', pts: 2, keys: ['je pense|à mon avis|selon moi', 'car|parce que'],
        model: 'Je pense que l’imagination aide à supporter la solitude, car elle console et développe la créativité. Mais elle ne doit pas remplacer les relations avec les autres.' }
    ],
    writing: {
      sujet: 'Sidi Mohamed, fils unique, se sent souvent seul et se réfugie dans ses rêves. Selon vous, la solitude est-elle toujours négative ? Rédigez un texte argumentatif en vous appuyant sur des arguments et des exemples précis.',
      ar: 'يشعر سيدي محمد، الابن الوحيد، بالوحدة كثيرا فيلجأ إلى أحلامه. في رأيك، هل الوحدة سلبية دائما؟ اكتب نصا حجاجيا معتمدا على حجج وأمثلة دقيقة.',
      plan: ['Introduction : la solitude de Sidi Mohamed du début à la fin du roman ; est-elle toujours négative ?',
        'Aspects négatifs : tristesse, manque d’affection, isolement, timidité.',
        'Aspects positifs : réflexion, création, connaissance de soi (l’enfant invente un monde, l’adulte écrit un roman).',
        'Conclusion : une solitude choisie peut être riche ; une solitude subie fait souffrir.'],
      model: [
        'Du début à la fin de La Boîte à merveilles, Sidi Mohamed est un enfant solitaire qui se réfugie dans ses rêves. La solitude est-elle toujours une mauvaise chose ?',
        'Certes, la solitude peut faire souffrir. Un enfant sans frères ni amis se sent incompris et triste, comme le narrateur qui en veut aux adultes de ne pas le comprendre.',
        'Pourtant, elle a aussi des aspects positifs. Seul, on réfléchit, on imagine et on crée. C’est grâce à sa solitude que l’enfant invente le monde merveilleux de sa boîte, et c’est l’adulte solitaire qui écrit ses souvenirs.',
        'En conclusion, je pense qu’une solitude choisie peut enrichir, mais qu’une solitude subie fait souffrir. L’important est de garder un équilibre entre moments seul et moments avec les autres.'
      ]
    }
  }
];
