// Real regional exams (examen régional, 1re année Bac), 2021-2026, from the scanned papers published on jihawi.page.
// Each exam keeps the official structure: what each question asks, its points, the writing topic and the grid.
// The questions are written in our own words (same meaning, same points), and the extracts of La Boîte à merveilles
// and Antigone (under copyright) are described, never copied: questions keep only the short fragments they quote.
// Le Dernier Jour d’un condamné (1829) is public domain: its extract is printed from Hugo’s text.
// Model answers are written for Miftah.

const JIHAWI = 'https://jihawi.page/annales/francais/';
const src = function (slug) { return { label: 'Sujet officiel scanné (jihawi.page)', url: JIHAWI + slug }; };
const GRILLE = 'Discours 5 pts (respect de la consigne, cohérence des idées, organisation du texte) · Langue 5 pts (vocabulaire, syntaxe, ponctuation, orthographe, conjugaison)';
const AVIS = ['je pense|à mon avis|selon moi|je crois|oui|non', 'car|parce que|en effet|puisque'];
const SCI = 'Filières scientifiques, littéraires et techniques';

const BAM = ['Boîte à merveilles', 'Sefrioui', 'autobiograph'];
const DJ = ['Dernier Jour', 'Hugo', 'thèse'];
const AN = ['Antigone', 'Anouilh', 'tragédie'];

export const REAL_EXAMS_C = [
  // ------------------------------------------------------------ Drâa-Tafilalet 2026 · La Boîte à merveilles
  {
    id: 'reel-dt-2026', type: 'reel', book: 'boite', title: 'Le capital perdu au souk des haïks',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2026, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 9, desc: 'Le soir, Maâlem Abdeslem refuse le thé et demande à sa femme de ne plus gaspiller le sucre : à partir de demain, sucre et thé seront rares. Lalla Zoubida pâlit, pressent un malheur, puis se griffe le visage et se tire les cheveux en silence avant de s’écrouler. Le père la retient et lui explique calmement qu’il a perdu tout leur maigre capital, rangé dans un mouchoir, dans la cohue des enchères aux haïks. Il lui demande d’avoir confiance en Dieu et de le louer en toutes circonstances.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, siècle.', pts: 1, keys: BAM.concat(['XX|20']),
        model: 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; siècle : XXe siècle (1954).' },
      { q: 'D’après votre lecture de l’œuvre, vrai ou faux ? a) Après ce passage, le père devient marchand de sucre et de thé. b) La scène suit la perte du capital du père au souk des enchères aux haïks. c) Cette nouvelle va pousser le père à partir travailler comme moissonneur. d) La scène se passe le lendemain du retour du père de La Mecque.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il part moissonner. b) Vrai. c) Vrai : il part travailler aux moissons, loin de Fès. d) Faux : la scène a lieu le soir même de la perte, avant son départ.' },
      { q: 'Quel changement la situation financière de la famille connaît-elle ? Justifiez à partir du texte.', pts: 1, keys: ['pauvre|ruin|difficile|misère', 'sucre|thé|capital|perdu'],
        model: 'La famille passe d’une vie modeste mais tranquille à la pauvreté : le père annonce qu’il sera difficile d’avoir du sucre et du thé tous les jours, car il a perdu tout son capital.' },
      { q: 'Comment qualifier la réaction de la mère devant cette nouvelle ? Relevez une expression du texte qui le montre.', pts: 1, keys: ['excessiv|violent|désespoir|douleur', 'griff|cheveux|joues|écroul'],
        model: 'Sa réaction est violente et désespérée : elle se frappe les joues, se griffe le visage, se tire les cheveux et s’écroule face contre terre.' },
      { q: 'Comment le père parvient-il à calmer sa femme ? Justifiez par deux expressions du texte.', pts: 1, keys: ['Dieu|foi|religi|confiance', 'calme|doucement|miséricorde'],
        model: 'Il la calme par la foi et la douceur : il lui parle « doucement », lui demande d’avoir confiance en la miséricorde de Dieu et rappelle que « le croyant est souvent éprouvé ».' },
      { q: 'Complétez le tableau : trouvez un énoncé du texte qui exprime la confiance en Dieu, puis la valeur religieuse de « Nous devons louer Dieu en toutes circonstances ».', pts: 1, keys: ['confiance|miséricorde|abandonnera', 'gratitude|patience|résignation|acceptation|louange'],
        model: 'Confiance en Dieu : « Aie confiance en sa miséricorde. Dieu ne nous abandonnera pas. » La phrase « Nous devons louer Dieu en toutes circonstances » exprime la gratitude et la patience du croyant, qui accepte l’épreuve.' },
      { q: '« Elle s’assit à même le sol, s’acharna sur son visage, se griffa, se tira les cheveux… » a) Identifiez la figure de style. b) Quel est son effet ?', pts: 1, keys: ['accumulation|gradation|énumération', 'douleur|désespoir|intensité|violence'],
        model: 'a) C’est une accumulation (une gradation) de verbes d’action. b) Elle montre l’intensité de la douleur et du désespoir de la mère.' },
      { q: '« Pourquoi se lamenter ? Nous devons louer Dieu en toutes circonstances. » S’agit-il d’un récit ou d’un discours ? Justifiez.', pts: 1, keys: ['discours', 'présent|nous|interrog|paroles'],
        model: 'C’est un discours : ce sont les paroles du père, au présent, avec le pronom « nous » et une question adressée à sa femme.' },
      { q: 'Selon vous, la réaction de la mère est-elle excessive ou compréhensible ? Justifiez.', pts: 1, keys: AVIS,
        model: 'À mon avis, elle est compréhensible mais excessive : la mère a peur de la misère pour sa famille, mais se faire du mal ne change rien ; il faut garder son calme pour trouver une solution.' },
      { q: 'Maâlem Abdeslem a gardé tout son capital dans un mouchoir. Est-il responsable du malheur de sa famille ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Oui, en partie : il a été imprudent de garder tout son argent dans un simple mouchoir au milieu de la foule. Mais il est surtout victime d’un accident, et il assume avec courage en partant travailler.' }
    ],
    writing: {
      sujet: 'La vie n’est pas toujours facile : chacun connaît des échecs (à l’école, dans le sport, perte d’argent ou d’emploi…). Face à l’échec, certains redoublent d’efforts, d’autres baissent les bras. Selon vous, l’échec est-il une impasse ou une occasion d’avancer ? Rédigez un texte argumentatif où vous défendez votre point de vue avec des arguments et des exemples tirés de vos lectures ou de votre expérience.',
      ar: 'الحياة ليست سهلة دائما: يعرف كل واحد إخفاقات (في الدراسة، في الرياضة، فقدان المال أو العمل...). أمام الفشل، يضاعف البعض جهوده بينما يستسلم آخرون. في رأيك، هل الفشل طريق مسدود أم فرصة للتقدم؟ اكتب نصا حجاجيا تدافع فيه عن رأيك بحجج وأمثلة من قراءاتك أو تجربتك.',
      grille: GRILLE,
      plan: ['Introduction : le père de Sidi Mohamed perd tout son capital, mais il ne baisse pas les bras. L’échec est-il une impasse ou une chance ?',
        'L’échec peut décourager : honte, perte de confiance, peur de recommencer.',
        'Mais il apprend beaucoup : on comprend ses erreurs, on devient plus fort (exemples : un élève qui redouble et réussit, des sportifs, des inventeurs).',
        'Comme Abdeslem, il faut agir : partir travailler, chercher une autre voie.',
        'Conclusion : l’échec n’est une impasse que si on renonce.'],
      model: [
        'Dans La Boîte à merveilles, Maâlem Abdeslem perd en un instant tout son capital. Au lieu de se lamenter, il part travailler aux moissons. Face à l’échec, tout le monde ne réagit pas ainsi : certains abandonnent. L’échec est-il alors une impasse ou une occasion d’avancer ?',
        'Certes, l’échec fait mal. Un élève qui rate son examen peut perdre confiance en lui et avoir peur de recommencer.',
        'Pourtant, je pense que l’échec est surtout une leçon. En effet, il montre nos erreurs et nous oblige à changer de méthode. Par exemple, beaucoup d’élèves qui ont redoublé ont ensuite obtenu leur baccalauréat avec mention, car ils avaient appris à mieux s’organiser.',
        'En conclusion, l’échec n’est une impasse que pour celui qui baisse les bras. Pour les autres, comme le père du narrateur, c’est un nouveau départ.'
      ]
    },
    source: src('draa-tafilalet-2026')
  },

  // ------------------------------------------------------------ Oriental 2025 · La Boîte à merveilles
  {
    id: 'reel-or-2025', type: 'reel', book: 'boite', title: 'Zineb perdue dans la foule',
    region: 'Oriental', city: 'Oujda', year: 2025, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 3, desc: 'Le soir, au thé, Lalla Zoubida raconte à son mari la journée terrible de Rahma. Allal le fournier et Khadija désiraient un enfant : après les guérisseurs, les fqihs et les chouafas, un pèlerinage à Sidi Ali Bou Serghine a exaucé leur vœu. Rahma, invitée au baptême, est partie avec sa fille Zineb, habillée de neuf ; dans la cohue de Rsif, Zineb a disparu. Zoubida et Fatma Bziouya sont allées prier à Moulay Idriss ; une vieille femme les a menées à Dar Kitoun, l’asile des enfants perdus, où elles ont retrouvé Zineb.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, personnage principal.', pts: 1, keys: BAM.concat(['Sidi Mohamed|narrateur|enfant']),
        model: 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; personnage principal : Sidi Mohamed, l’enfant narrateur.' },
      { q: 'D’après votre lecture de l’œuvre, Lalla Zoubida et Fatma Bziouya sont : a) des sœurs ; b) des cousines ; c) des voisines. Recopiez la bonne réponse.', pts: 1, keys: ['voisines|c'],
        model: 'c) Des voisines : elles habitent toutes les deux Dar Chouafa.' },
      { q: 'Pour avoir un enfant, Allal et Khadija ont essayé plusieurs moyens. Citez-en deux.', pts: 1, keys: ['guérisseur|fqih|sorcier|chouafa', 'pèlerinage|Sidi Ali|saint|agneau|source'],
        model: 'Ils ont consulté les guérisseurs, les fqihs, les sorciers et les chouafas, puis ils ont fait un pèlerinage à Sidi Ali Bou Serghine, où Khadija s’est baignée dans la source et a promis un agneau au saint.' },
      { q: 'Pourquoi Rahma habille-t-elle sa fille Zineb de neuf et part-elle tôt ?', pts: 1, keys: ['baptême|nom|fête|cérémonie'],
        model: 'Parce qu’elle est invitée au baptême du bébé d’Allal et de Khadija, à la cérémonie du Nom : c’est une fête.' },
      { q: 'a) Quel événement bouleverse Rahma ? (0,5 pt) b) Comment réagit-elle ? (0,5 pt)', pts: 1, keys: ['disparition|perd|disparu', 'cri|appel|larmes|pleur'],
        model: 'a) La disparition de sa fille Zineb dans la foule. b) Elle appelle, crie et revient à la maison tout en larmes.' },
      { q: 'Zoubida et Fatma Bziouya partagent la douleur de Rahma. a) Qu’ont-elles fait pour l’aider ? (0,5 pt) b) Ont-elles réussi ? Justifiez par le texte. (0,5 pt)', pts: 1, keys: ['Moulay Idriss|prier|saint', 'oui|retrouv|Dar Kitoun'],
        model: 'a) Elles sont allées prier au sanctuaire de Moulay Idriss. b) Oui : une vieille femme les a conduites à Dar Kitoun, où elles ont retrouvé Zineb, et Rahma a retrouvé sa gaieté.' },
      { q: 'Relevez quatre mots ou expressions du champ lexical de la tristesse.', pts: 1, keys: ['angoisse|bouleversé', 'pleur|larmes', 'compassion|affligée|cœur gros|douleur'],
        model: 'Par exemple : « les affres de l’angoisse », « bouleversées », « pleurer », « en larmes », « affligée », « j’avais le cœur gros », « douleur ».' },
      { q: '« Rahma a passé une journée dans les affres de l’angoisse », affirma Lalla Zoubida. Réécrivez cet énoncé au discours indirect.', pts: 1, keys: ['affirma que|a affirmé que', 'avait passé'],
        model: 'Lalla Zoubida affirma que Rahma avait passé une journée dans les affres de l’angoisse.' },
      { q: 'Tous les gens viennent au secours de Rahma. Dites en une ou deux phrases ce que vous en pensez.', pts: 1, keys: AVIS,
        model: 'Je trouve cette solidarité admirable : dans les moments difficiles, l’aide des voisins réconforte et permet souvent de résoudre le problème plus vite.' },
      { q: 'Selon Lalla Zoubida, dans les moments difficiles, il faut recourir à Dieu et aussi à ses Saints. Qu’en pensez-vous, en une ou deux phrases ?', pts: 1, keys: AVIS,
        model: 'À mon avis, la prière donne du courage et de l’espoir, mais il faut surtout agir : chercher l’enfant, prévenir les autorités. On doit compter sur Dieu en agissant soi-même.' }
    ],
    writing: {
      sujet: 'Comme Allal et Khadija, certaines personnes ont recours aux sorciers, aux chouafas ou aux guérisseurs pour réaliser leurs vœux ou leurs projets. Selon vous, ont-elles raison d’agir ainsi ? Rédigez un texte où vous développez votre point de vue à l’aide d’arguments et d’exemples.',
      ar: 'مثل علال وخديجة، يلجأ بعض الناس إلى السحرة والشوافات والمعالجين التقليديين لتحقيق أمانيهم أو مشاريعهم. في رأيك، هل هم على حق؟ اكتب نصا تعرض فيه وجهة نظرك بحجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : dans le roman, Khadija consulte chouafas et sorciers pour avoir un enfant. Faut-il croire à ces pratiques ?',
        'Pourquoi certains y vont : désespoir, tradition, manque d’information, coût de la médecine.',
        'Mon avis : ces pratiques coûtent cher, n’ont aucune preuve, peuvent être dangereuses ; elles exploitent la détresse.',
        'Solutions : la médecine, l’effort personnel, la foi sans superstition.',
        'Conclusion.'],
      model: [
        'Dans La Boîte à merveilles, Allal et Khadija consultent les guérisseurs, les fqihs et les chouafas pour avoir un enfant. Aujourd’hui encore, certaines personnes ont recours à ces pratiques. Ont-elles raison ?',
        'On peut comprendre ces personnes : quand on est désespéré, on est prêt à tout essayer. De plus, ces pratiques font partie de la tradition de certaines familles.',
        'Cependant, je pense qu’elles ont tort. D’abord, les sorciers et les chouafas profitent souvent de la détresse des gens pour leur prendre de l’argent. Ensuite, certains « remèdes » sont dangereux pour la santé. Par exemple, un couple qui veut un enfant devrait consulter un médecin, qui peut vraiment l’aider.',
        'En conclusion, pour réaliser ses vœux, il vaut mieux compter sur la science, sur son travail et sur une foi sincère que sur la superstition.'
      ]
    },
    source: src('oriental-2025')
  },

// ------------------------------------------------------------ Casablanca-Settat 2025 · Le Dernier Jour
  {
    id: 'reel-cs-2025', type: 'reel', book: 'dernier-jour', title: 'Le départ des forçats',
    region: 'Casablanca-Settat', city: 'Casablanca', year: 2025, session: 'Session normale (juin)', filiere: 'Filières scientifiques, littéraires, arts appliqués, sciences économiques et technologies',
    extrait: { chapter: 14, desc: 'Revenu à lui à l’infirmerie, le condamné regarde par la fenêtre le départ de la chaîne des forçats : les coups de bâton rétablissent « l’ordre », les cinq charrettes quittent Bicêtre sous les huées du peuple, et le condamné se dit qu’il préfère mille fois la mort au bagne.',
      texte: [
        'Il s’était établi entre la foule et les charrettes je ne sais quel horrible dialogue ; injures d’un côté, bravades de l’autre, imprécations des deux parts ; mais, à un signe du capitaine, je vis les coups de bâton pleuvoir au hasard dans les charrettes, sur les épaules ou sur les têtes, et tout rentra dans cette espèce de calme extérieur qu’on appelle l’ordre. Mais les yeux étaient pleins de vengeance, et les poings des misérables se crispaient sur leurs genoux.',
        'Les cinq charrettes, escortées de gendarmes à cheval et d’argousins à pied, disparurent successivement sous la haute porte cintrée de Bicêtre ; une sixième les suivit, dans laquelle ballottaient pêle-mêle les chaudières, les gamelles de cuivre et les chaînes de rechange. Quelques gardes-chiourme qui s’étaient attardés à la cantine sortirent en courant pour rejoindre leur escouade. La foule s’écoula. Tout ce spectacle s’évanouit comme une fantasmagorie. On entendit s’affaiblir par degrés dans l’air le bruit lourd des roues et des pieds des chevaux sur la route pavée de Fontainebleau, le claquement des fouets, le cliquetis des chaînes, et les hurlements du peuple qui souhaitait malheur au voyage des galériens.',
        'Et c’est là pour eux le commencement !',
        'Que me disait-il donc, l’avocat ? Les galères ! Ah ! oui, plutôt mille fois la mort, plutôt l’échafaud que le bagne, plutôt le néant que l’enfer ; plutôt livrer mon cou au couteau de Guillotin qu’au carcan de la chiourme ! Les galères, juste ciel !'
      ] },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, auteur, genre, date de parution. (0,25 × 4)', pts: 1, keys: DJ.concat(['1829']),
        model: 'Titre : Le Dernier Jour d’un condamné ; auteur : Victor Hugo ; genre : roman à thèse ; date : 1829.' },
      { q: 'Pour situer l’extrait : le narrateur se trouve-t-il dans sa cellule, au tribunal ou à l’infirmerie ?', pts: 1, keys: ['infirmerie'],
        model: 'À l’infirmerie : après son évanouissement, on l’y a transporté, et il regarde le départ des forçats par la fenêtre.' },
      { q: 'Que transportait-on dans les charrettes du texte ?', pts: 1, keys: ['forçat|galérien|condamné', 'chaudière|gamelle|chaîne'],
        model: 'Les cinq premières transportaient les forçats (les galériens) ; la sixième, les chaudières, les gamelles de cuivre et les chaînes de rechange.' },
      { q: 'Par quelle intervention des gardes l’ordre a-t-il été rétabli ? Justifiez par le texte. (0,5 × 2)', pts: 1, keys: ['bâton|coups|frapp', 'pleuvoir'],
        model: 'Par la violence : ils frappent les forçats à coups de bâton. Le texte dit : « je vis les coups de bâton pleuvoir au hasard dans les charrettes ».' },
      { q: 'Qui a donné l’ordre aux soldats d’intervenir ? Justifiez par le texte. (0,5 × 2)', pts: 1, keys: ['capitaine', 'signe'],
        model: 'Le capitaine : « à un signe du capitaine ».' },
      { q: 'Le narrateur préfère-t-il les galères à la guillotine ? Justifiez par le texte. (0,5 × 2)', pts: 1, keys: ['non|guillotine|mort', 'plutôt mille fois la mort|plutôt l’échafaud'],
        model: 'Non : il préfère la mort. Il s’écrie : « plutôt mille fois la mort, plutôt l’échafaud que le bagne ».' },
      { q: 'Quelle est la tonalité du dernier paragraphe ? Justifiez. (0,5 × 2)', pts: 1, keys: ['tragique|pathétique|lyrique', 'exclamation|!|Ah|juste ciel'],
        model: 'La tonalité est pathétique (et tragique) : les phrases exclamatives (« Ah ! », « Les galères, juste ciel ! ») et les répétitions de « plutôt » expriment le désespoir du condamné.' },
      { q: '« Je vis les coups de bâton pleuvoir au hasard dans les charrettes » : quelle figure de style ? Quel effet ? (0,5 + 0,5)', pts: 1, keys: ['métaphore', 'nombreux|violence|abondance|brutal'],
        model: 'C’est une métaphore (les coups « pleuvent ») : elle montre que les coups sont nombreux, rapides et violents, comme une pluie.' },
      { q: 'Dans l’extrait, les galériens sont maltraités par les gardiens et par le peuple. Approuvez-vous cette conduite ? Justifiez. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'Non, je ne l’approuve pas : même un criminel garde sa dignité d’être humain. La punition est la prison ; la violence et les insultes ne font qu’augmenter la haine et l’envie de vengeance.' },
      { q: 'Le voyage des galériens est présenté comme un spectacle pour la foule. Trouvez-vous normal de se distraire de la souffrance des autres ? Justifiez. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'Non : faire de la souffrance un spectacle est cruel et inhumain. Hugo dénonce justement ce peuple qui s’amuse de la misère des condamnés au lieu d’avoir pitié.' }
    ],
    writing: {
      sujet: 'Certaines personnes pensent qu’il faut des jugements et des peines plus sévères pour faire reculer la délinquance et la criminalité. Qu’en pensez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue à l’aide d’arguments et d’exemples précis.',
      ar: 'يرى بعض الناس أنه يجب تشديد الأحكام والعقوبات للحد من الجنوح والجريمة. ما رأيك؟ اكتب نصا حجاجيا تعرض فيه وجهة نظرك بحجج وأمثلة دقيقة.',
      grille: 'Respect de la consigne 1 pt · Texte argumentatif cohérent et bien structuré 4 pts · Langue 5 pts (vocabulaire, syntaxe, orthographe, conjugaison, ponctuation)',
      plan: ['Introduction : Hugo montre des forçats battus et humiliés ; la sévérité rend-elle la société plus sûre ?',
        'Ce que pensent les partisans : la peur de la punition dissuade, la société doit être protégée.',
        'Mes arguments : la dureté seule ne suffit pas (récidive, prisons pleines, haine) ; il faut éduquer, réinsérer, prévenir (école, travail).',
        'Conclusion : une justice ferme mais juste et humaine.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, les forçats quittent Bicêtre sous les coups et les insultes, les yeux « pleins de vengeance ». Aujourd’hui, certains pensent qu’il faut des peines plus dures pour réduire la criminalité. Ont-ils raison ?',
        'Il est vrai que la société doit se protéger : une peine ferme montre que la loi est respectée, et la peur de la sanction peut faire hésiter un délinquant.',
        'Cependant, je pense que la sévérité seule ne suffit pas. En effet, beaucoup de prisonniers sortent de prison plus violents qu’ils n’y sont entrés, comme les forçats humiliés du roman. Il vaut mieux prévenir le crime par l’école, le travail et l’aide aux jeunes, et préparer la réinsertion des détenus.',
        'En conclusion, une justice efficace doit être ferme, mais aussi juste et humaine : c’est en éduquant qu’on fait vraiment reculer la criminalité.'
      ]
    },
    source: src('casablanca-settat-2025')
  },

  // ------------------------------------------------------------ Drâa-Tafilalet 2024 · Antigone
  {
    id: 'reel-dt-2024', type: 'reel', book: 'antigone', title: 'Le récit du Messager',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2024, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 13, desc: 'Le Messager raconte la fin : Antigone vient d’être emmurée quand on entend des plaintes au fond du tombeau. Ce n’est pas sa voix, mais celle d’Hémon. Créon fait enlever les pierres et descend : Antigone s’est pendue avec sa ceinture, et Hémon la tient dans ses bras. Créon le supplie ; Hémon le regarde avec haine, lui crache au visage, tire son épée contre lui puis se la plonge dans le ventre, et meurt en serrant Antigone.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : auteur, titre de l’œuvre, genre littéraire, personnage principal.', pts: 1, keys: AN,
        model: 'Auteur : Jean Anouilh ; titre : Antigone ; genre : tragédie moderne (théâtre) ; personnage principal : Antigone.' },
      { q: 'Pour situer le passage : a) À qui Antigone a-t-elle adressé la lettre écrite par un des gardes ? b) Quel objet Antigone a-t-elle offert au garde pour qu’il accepte ?', pts: 1, keys: ['Hémon', 'bague'],
        model: 'a) À Hémon. b) Une bague.' },
      { q: 'Quel personnage pousse des plaintes au fond du trou ?', pts: 1, keys: ['Hémon'],
        model: 'C’est Hémon, qui est descendu rejoindre Antigone dans le tombeau.' },
      { q: 'Comment Créon réagit-il en entendant les cris au fond du tombeau ?', pts: 1, keys: ['pierre|enlever|esclaves', 'hurl|crie|ordonne'],
        model: 'Il comprend que c’est la voix de son fils, hurle comme un fou et ordonne aux esclaves d’enlever les pierres.' },
      { q: 'Pour quelle raison Créon descend-il au fond de la tombe ?', pts: 1, keys: ['Hémon|fils', 'sortir|sauver|relever|supplier'],
        model: 'Pour faire sortir Hémon de la tombe : il veut sauver son fils et le supplie de revenir.' },
      { q: 'Relevez une phrase qui montre qu’Hémon manque de respect envers son père.', pts: 1, keys: ['crache'],
        model: '« Il lui crache au visage. »' },
      { q: '« Créon ne peut pas éviter ce regard comme la lame. » a) Quelle figure de style ? b) Quel effet : le regard est méchant et haineux / doux et agréable / passionné et intéressé ?', pts: 1, keys: ['comparaison', 'méchant|haineux'],
        model: 'a) Une comparaison (« comme la lame »). b) Elle montre que le regard d’Hémon est méchant et haineux : il blesse Créon comme une arme.' },
      { q: 'Relevez deux mots du champ lexical de la souffrance.', pts: 1, keys: ['plainte|gémit|supplie|saignent|cri|trembl'],
        model: 'Par exemple : « plaintes », « gémit », « saignent », « supplie », « tremblant ».' },
      { q: 'Créon a fait emmurer Antigone dans un trou. Que pensez-vous de cette punition ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS, libre: true,
        model: 'Je la trouve cruelle et inhumaine : Antigone n’a fait qu’enterrer son frère. Une punition doit être juste et proportionnée, pas une mort lente dans le noir.' },
      { q: 'Le Messager raconte une scène terrible. Pensez-vous qu’il faudrait la jouer sur scène ? Pourquoi ?', pts: 1, keys: AVIS, libre: true,
        model: 'Non : dans la tragédie, la mort violente n’est pas montrée par bienséance ; le récit du Messager laisse le spectateur imaginer l’horreur, ce qui la rend encore plus forte.' }
    ],
    writing: {
      sujet: 'De nos jours, certaines personnes manquent d’indulgence envers les personnes âgées : elles ne leur pardonnent pas facilement leurs erreurs. Qu’en pensez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue à l’aide d’arguments et d’exemples pertinents.',
      ar: 'في أيامنا هذه، يفتقر بعض الناس إلى التسامح مع كبار السن: فلا يغفرون لهم أخطاءهم بسهولة. ما رأيك؟ اكتب نصا حجاجيا تعرض فيه وجهة نظرك بحجج وأمثلة وجيهة.',
      grille: 'Discours 5 pts (respect de la consigne 1 · cohérence des idées 2 · organisation du texte 2) · Langue 5 pts (syntaxe 2 · orthographe 1 · vocabulaire 1 · conjugaison 1)',
      plan: ['Introduction : Hémon ne pardonne pas à son vieux père. Faut-il être indulgent avec les personnes âgées ?',
        'Pourquoi certains ne pardonnent pas : l’erreur a fait du mal, l’âge n’excuse pas tout.',
        'Mon avis : il faut être indulgent : l’âge, la fatigue, l’expérience d’une autre époque, ce qu’ils nous ont donné ; le respect est une valeur de notre culture.',
        'Conclusion : pardonner n’empêche pas de dire ce qui ne va pas, avec respect.'],
      model: [
        'À la fin d’Antigone, Hémon crache au visage de son vieux père et refuse de lui pardonner. Aujourd’hui aussi, certaines personnes jugent durement les erreurs des personnes âgées. Est-ce juste ?',
        'Certes, l’âge n’excuse pas tout : une erreur grave peut blesser profondément, et il est normal d’être en colère.',
        'Mais je pense qu’il faut être indulgent. D’abord, nos parents et nos grands-parents nous ont élevés et ont beaucoup sacrifié pour nous. Ensuite, avec l’âge, on se fatigue, on oublie, et on vit selon les idées d’une autre époque. Par exemple, un grand-père qui ne comprend pas les nouvelles technologies mérite de la patience, pas des moqueries.',
        'En conclusion, pardonner aux personnes âgées, c’est les respecter. On peut leur dire ce qui ne va pas, mais toujours avec douceur.'
      ]
    },
    source: src('draa-tafilalet-2024'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2017/11/%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2024-%D8%AC%D9%87%D8%A9-%D8%AF%D8%B1%D8%B9%D8%A9-%D8%AA%D8%A7%D9%81%D9%8A%D9%84%D8%A7%D9%84%D8%AA-%D8%A7%D9%84%D8%AF%D9%88%D8%B1%D8%A9-%D8%A7%D9%84%D8%B9%D8%A7%D8%AF%D9%8A%D8%A9.pdf' }
  },

// ------------------------------------------------------------ Laâyoune-Sakia El Hamra 2024 · La Boîte à merveilles
  {
    id: 'reel-lay-2024', type: 'reel', book: 'boite', title: 'Le matin qui suit le départ du père',
    region: 'Laâyoune-Sakia El Hamra', city: 'Laâyoune', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes filières (lettres, sciences, technologies, économie)',
    extrait: { chapter: 9, desc: 'Le matin où le père est parti travailler loin de Fès : Rahma, accoudée à sa fenêtre, échange des vœux avec Lalla Zoubida et dit que les temps sont durs pour les pauvres. Un voisin éternue bruyamment et l’enfant éclate de rire. Encore faible, il est renvoyé sur son matelas par sa mère, qui lui demande de réciter des versets du Coran. Il n’en a pas envie : tout lui semble sombre, il n’écoute plus les bavardages des femmes, et le déjeuner est pauvre.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : auteur, titre de l’œuvre, genre, siècle. (0,25 × 4)', pts: 1, keys: BAM.concat(['XX|20']),
        model: 'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles ; genre : roman autobiographique ; siècle : XXe siècle (1954).' },
      { q: 'Pour situer l’extrait, vrai ou faux ? a) Après avoir perdu ses économies, Maâlem Abdeslem est obligé de quitter sa famille pour aller travailler. b) Le jour du départ de son père, Sidi Mohammed était en bonne santé. (0,5 × 2)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai : ruiné, il part travailler à la campagne. b) Faux : l’enfant est encore faible, sa mère l’oblige à rester couché.' },
      { q: 'a) Dans cet extrait, qui parle le premier, et à qui ? b) Où se déroule ce dialogue ? (0,5 × 2)', pts: 1, keys: ['mère|Zoubida', 'Rahma', 'maison|fenêtre|Dar'],
        model: 'a) C’est la mère, Lalla Zoubida, qui répond la première à Rahma. b) Le dialogue a lieu dans la maison (Dar Chouafa) : Rahma parle depuis sa fenêtre, la mère depuis sa cuisine.' },
      { q: 'Quel conseil la mère donne-t-elle à son enfant ? Pourquoi ? (0,5 × 2)', pts: 1, keys: ['allonger|lit|matelas|couché', 'fort|faible|malade'],
        model: 'Elle lui conseille de s’allonger et de rester au lit, parce qu’il n’est pas encore assez fort : il sort de maladie.' },
      { q: 'a) Pourquoi la mère demande-t-elle à son enfant de réciter des versets du Coran ? b) Accepte-t-il cette recommandation ? Justifiez par une phrase du texte. (0,5 + 0,5)', pts: 1, keys: ['oublier|bénédiction|père', 'non|pas envie'],
        model: 'a) Pour qu’il n’oublie pas ce qu’il a appris et pour attirer la bénédiction sur la maison et sur son père parti. b) Non : il dit qu’il n’a pas envie de réciter des versets, qu’il n’a plus envie de rien.' },
      { q: 'Le narrateur ne fait plus attention à la conversation des femmes. Relevez l’expression qui le montre.', pts: 1, keys: ['oreille distraite|aucune attention'],
        model: '« J’écoutais d’une oreille distraite les papotages » (ou : « Je ne prêtais aucune attention à leurs propos »).' },
      { q: 'a) Quelle émotion le narrateur éprouve-t-il dans le dernier paragraphe ? b) Qu’est-ce qui en est la cause ? (0,5 × 2)', pts: 1, keys: ['tristesse|dégoût|mélancolie|ennui|chagrin', 'départ|absence|père'],
        model: 'a) Il éprouve de la tristesse et du dégoût : tout lui paraît sombre, même au soleil. b) La cause est le départ de son père, parti vers l’inconnu.' },
      { q: '« J’éclatai d’un rire joyeux. » a) Quelle est la figure de style : la métaphore, l’hyperbole ou l’énumération ? b) Quel sentiment exprime-t-elle ? (0,5 × 2)', pts: 1, keys: ['hyperbole', 'joie|amus|gaieté'],
        model: 'a) C’est une hyperbole (le rire « éclate »). b) Elle exprime une joie soudaine et vive, un court moment d’amusement dans la tristesse.' },
      { q: 'Selon vous, faut-il consacrer des moments aux révisions et aux devoirs après l’école ? Justifiez votre point de vue.', pts: 1, keys: AVIS,
        model: 'Oui : réviser chaque jour un peu permet de retenir les leçons et d’arriver prêt à l’examen, au lieu de tout apprendre à la dernière minute.' },
      { q: 'En l’absence de son mari, la mère veille sur la santé de son fils. Que pensez-vous de son comportement ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Je l’approuve : seule, elle reste responsable et attentive. Elle protège son fils malade et pense à son éducation, ce qui montre son amour maternel.' }
    ],
    writing: {
      sujet: 'Pour réviser leurs leçons ou faire leurs devoirs à la maison, certains élèves préfèrent s’isoler quelques heures, loin de leurs proches (parents, petits frères et sœurs…). Que pensez-vous de ce comportement ? Rédigez un texte argumentatif où vous exprimez votre point de vue en vous appuyant sur des arguments pertinents et des exemples précis.',
      ar: 'لمراجعة دروسهم أو إنجاز فروضهم في البيت، يفضل بعض التلاميذ الانعزال لبضع ساعات بعيدا عن أقاربهم (الوالدين، الإخوة الصغار...). ما رأيك في هذا السلوك؟ اكتب نصا حجاجيا تعبر فيه عن رأيك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: 'Langue 5 pts (vocabulaire, syntaxe, ponctuation, orthographe, conjugaison) · Discours 5 pts (conformité à la consigne 2 pts, cohérence et organisation des idées)',
      plan: ['Introduction : l’enfant du roman doit réciter seul ses versets ; faut-il s’isoler pour travailler ?',
        'Avantages : le calme, la concentration, un travail plus rapide et mieux retenu.',
        'Limites : ne pas se couper de la famille ; demander de l’aide, garder des moments partagés.',
        'Conclusion : s’isoler pour travailler, oui, mais quelques heures et pas toute la journée.'],
      model: [
        'Dans La Boîte à merveilles, l’enfant reste seul sur son matelas pour réciter ses versets. De nos jours aussi, beaucoup d’élèves préfèrent s’isoler pour réviser. Est-ce une bonne habitude ?',
        'Je pense que oui. D’abord, le calme aide à se concentrer : dans une pièce bruyante, avec la télévision et les petits frères qui jouent, on relit dix fois la même phrase. Ensuite, en travaillant seul, on finit plus vite et on retient mieux.',
        'Cependant, il ne faut pas se couper de sa famille. Les parents peuvent aider, expliquer une leçon ou encourager, et les repas partagés sont des moments importants.',
        'En conclusion, s’isoler quelques heures pour travailler est utile, à condition de garder du temps pour ses proches.'
      ]
    },
    source: src('laayoune-sakia-el-hamra-2024')
  },

// ------------------------------------------------------------ Souss-Massa 2024 · La Boîte à merveilles
  {
    id: 'reel-sm-2024', type: 'reel', book: 'boite', title: 'La guerre aux punaises après l’Achoura',
    region: 'Souss-Massa', city: 'Agadir', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes filières (lettres, sciences, technologies, arts appliqués, économie)',
    extrait: { chapter: 8, desc: 'Le début du chapitre : après la fête de l’Achoura, la vie redevient grise et monotone. Avec la chaleur, les mouches envahissent la maison et les punaises sortent des vieilles boiseries. Lalla Zoubida leur déclare une guerre totale (chaux vive, talismans, poudres achetées chez un faiseur de miracles, invocations) : il ne reste que quelques punaises. Elle chasse les mouches à coups de torchon chaque matin, puis enlève la natte de jonc et la cache derrière le lit.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre littéraire, ville où se déroule l’histoire.', pts: 1, keys: BAM.concat(['Fès|Fez']),
        model: 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; ville : Fès.' },
      { q: 'D’après votre lecture de l’œuvre, vrai ou faux ? a) L’auteur est un écrivain marocain d’expression arabe. b) Les événements se déroulent après l’indépendance du Maroc. c) Le narrateur est aussi le personnage principal. d) Le personnage principal passe la plupart de son temps avec les femmes.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il écrit en français. b) Faux : l’histoire se passe avant, dans les années 1920-1930. c) Vrai : c’est Sidi Mohammed, l’enfant qui raconte. d) Vrai : il vit surtout avec sa mère et les voisines.' },
      { q: 'L’ambiance de fête a-t-elle continué après l’Achoura ? Justifiez par le texte. (0,5 + 0,5)', pts: 1, keys: ['non', 'grisaille|monotonie|cours normal'],
        model: 'Non : la vie « reprit son cours normal », elle « retomba dans sa grisaille » et « retrouva sa monotonie ».' },
      { q: 'La mère a-t-elle réussi à réduire le nombre de punaises ? Justifiez par le texte. (0,5 + 0,5)', pts: 1, keys: ['oui', 'quelques familles|massacre'],
        model: 'Oui : « seules quelques familles avaient résisté au massacre ».' },
      { q: 'a) Le mot « cependant » exprime-t-il la simultanéité, l’opposition, la cause ou la conséquence ? b) Donnez un mot qui exprime le même rapport. (0,5 + 0,5)', pts: 1, keys: ['opposition', 'mais|pourtant|toutefois|néanmoins|en revanche'],
        model: 'a) L’opposition : les punaises disparaissent, mais les mouches, elles, prospèrent. b) Par exemple : « pourtant », « toutefois », « néanmoins », « mais ».' },
      { q: 'Parmi ces mots : chassait, massacre, monotonie, envahirent, prospéraient, grands coups, relevez les deux intrus du champ lexical de la guerre.', pts: 1, keys: ['monotonie', 'prospéraient'],
        model: 'Les intrus sont « monotonie » et « prospéraient ».' },
      { q: '« Elle employa des méthodes brutales : chaux vive, talismans, poudres diverses…, invocations. » a) Quelle figure de style ? b) Met-elle en valeur la détermination de la mère à éliminer, à préserver ou à favoriser ces bestioles ? (0,5 + 0,5)', pts: 1, keys: ['énumération|accumulation', 'éliminer'],
        model: 'a) Une énumération (accumulation) des moyens employés. b) Elle montre la détermination de la mère à éliminer ces bestioles.' },
      { q: '« Ma mère enleva la natte de jonc, la roula et la cacha derrière le lit. » Le passé simple exprime-t-il ici la durée, la succession ou la répétition des actions ?', pts: 1, keys: ['succession'],
        model: 'La succession des actions : elles se suivent l’une après l’autre.' },
      { q: 'Proposez un titre convenable au texte.', pts: 1, keys: ['guerre|punaise|mouche|chaleur|insecte|bestiole'],
        model: 'Par exemple : « La guerre de Lalla Zoubida contre les insectes » ou « La maison envahie par les bestioles ».' },
      { q: 'Pour combattre les punaises, la mère utilise des talismans et des invocations. Approuvez-vous ce comportement superstitieux ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Non : les talismans n’ont aucun effet réel. Ce qui chasse les insectes, c’est l’hygiène et un produit efficace ; la superstition fait perdre de l’argent et du temps.' }
    ],
    writing: {
      sujet: 'Certains pensent que les vacances d’été sont l’occasion pour les élèves de se reposer et de s’amuser pleinement. Rédigez un texte argumentatif où vous développez ce point de vue tout en vous demandant si les vacances ne sont pas aussi le meilleur moment pour se préparer, avec plaisir, à l’année suivante (lectures, écriture, révisions…).',
      ar: 'يرى البعض أن العطلة الصيفية فرصة للتلاميذ للراحة والاستمتاع بشكل كامل. اكتب نصا حجاجيا تطور فيه وجهة النظر هذه، متسائلا في الوقت نفسه عما إذا لم تكن العطلة أيضا الوقت المناسب للاستعداد بمتعة للسنة الدراسية المقبلة (قراءة، كتابة، مراجعة...).',
      grille: GRILLE,
      plan: ['Introduction : après l’Achoura, la vie de l’enfant devient monotone ; que faire des longues vacances d’été ?',
        'Thèse : les vacances servent à se reposer, voyager, jouer, voir la famille et reprendre des forces.',
        'Antithèse / nuance : c’est aussi un bon moment pour lire, écrire et réviser sans pression, avec plaisir.',
        'Conclusion : partager ses vacances entre repos et un peu de travail choisi.'],
      model: [
        'Après une longue année d’efforts, l’été arrive enfin. Beaucoup pensent que les vacances doivent servir seulement au repos et aux loisirs. Mais ne sont-elles pas aussi le bon moment pour se préparer à l’année suivante ?',
        'Il est vrai que le repos est nécessaire. Un élève fatigué apprend mal : les vacances lui permettent de dormir, de jouer, de voyager et de passer du temps avec sa famille. Il revient en septembre avec plus d’énergie.',
        'Pourtant, les vacances peuvent aussi être utiles. Sans contrôle ni note, on peut lire un roman, écrire un journal ou revoir une leçon difficile, simplement pour le plaisir. Par exemple, lire une œuvre au programme pendant l’été rend la 1re année Bac beaucoup plus facile.',
        'En conclusion, les meilleures vacances mêlent repos et un peu de travail choisi : une heure de lecture par jour suffit pour bien commencer l’année.'
      ]
    },
    source: src('souss-massa-2024')
  },

// ------------------------------------------------------------ Dakhla-Oued Ed-Dahab 2024 · La Boîte à merveilles
  {
    id: 'reel-dod-2024', type: 'reel', book: 'boite', title: 'Le tambour sur la terrasse, le soir de l’Achoura',
    region: 'Dakhla-Oued Ed-Dahab', city: 'Dakhla', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, littéraires et techniques',
    extrait: { chapter: 7, desc: 'Le jour de l’Achoura, la mère envoie l’enfant jouer du tambour sur la terrasse pour parler en secret avec Lalla Aïcha. Seul, il tape avec rage sur son tambour pendant que les deux femmes bavardent. Le soir, les terrasses se remplissent de femmes bien habillées, de chants et de tambourins ; au coucher du soleil, Lalla Aïcha s’en va. À la lumière de la lampe, l’enfant, sans entrain, est dégoûté de ses jouets, remet ses vieux vêtements et ouvre sa Boîte à merveilles pour fuir le bruit qui résonne encore dans sa tête.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : auteur, titre de l’œuvre, genre, siècle. (0,25 × 4)', pts: 1, keys: BAM.concat(['XX|20']),
        model: 'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles ; genre : roman autobiographique ; siècle : XXe siècle.' },
      { q: 'D’après votre lecture de l’œuvre, vrai ou faux ? a) La famille du narrateur habite à Meknès. b) Le mari de Rahma est jardinier. c) Le narrateur a six ans. d) Abdallah est le père du narrateur. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : elle habite à Fès. b) Faux : son mari est Driss El Aouad ; le jardinier, c’est Mohammed, le mari de Fatma Bziouya. c) Vrai. d) Faux : son père s’appelle Sidi Abdeslam.' },
      { q: 'Que fait le narrateur sur la terrasse ?', pts: 1, keys: ['tambour|tape|rythme|joue'],
        model: 'Il joue du tambour : il tape sur son tambour de poterie avec une baguette et invente des rythmes.' },
      { q: 'La description des femmes sur les terrasses est-elle péjorative ou méliorative ? Justifiez. (0,5 × 2)', pts: 1, keys: ['méliorative', 'bouquets|richement|ornaient'],
        model: 'Méliorative : ce sont des « bouquets de femmes richement vêtues » qui « ornaient » les terrasses.' },
      { q: 'Quel sentiment le narrateur éprouve-t-il envers ses jouets à la tombée de la nuit ?', pts: 1, keys: ['dégoût|dégoûté|lassitude|ennui'],
        model: 'Le dégoût : ses jouets gisent sur un matelas, et il dit qu’il en est dégoûté.' },
      { q: 'Pourquoi le narrateur décide-t-il d’ouvrir sa Boîte à merveilles ?', pts: 1, keys: ['échapper|fuir', 'bruit|tambour'],
        model: 'Pour échapper au bruit des tambours qui résonne encore dans sa tête : la boîte lui permet de se réfugier dans le rêve.' },
      { q: '« Lalla Aïcha et ma mère… papotaient » : a) À quel registre de langue appartient le verbe « papoter » ? b) Donnez son synonyme en registre courant. (0,5 × 2)', pts: 1, keys: ['familier', 'bavarder|discuter|parler'],
        model: 'a) Au registre familier. b) « Bavarder ».' },
      { q: '« Le soleil en robe d’or s’attardait à l’horizon. » a) Quelle figure de style ? b) Quel est l’effet recherché ? (0,5 × 2)', pts: 1, keys: ['personnification|métaphore', 'beauté|beau|embellir|poétique|fête'],
        model: 'a) Une personnification (le soleil porte une robe et « s’attarde » comme une personne). b) Elle rend le coucher du soleil beau et poétique, en accord avec la fête.' },
      { q: '« Je compris que les deux femmes avaient des secrets… et craignaient mes oreilles indiscrètes. » Pensez-vous que les adultes ne doivent pas parler de certaines choses devant les enfants ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Oui, pour certains sujets : les problèmes graves des adultes (argent, disputes) peuvent inquiéter un enfant qui ne peut pas les comprendre. Mais il faut aussi lui expliquer simplement ce qui le concerne.' },
      { q: 'Lalla Aïcha part dès l’apparition de la première étoile, car une femme devait rentrer chez elle avant la nuit. Êtes-vous d’accord avec cette idée ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Non : la sécurité concerne tout le monde, hommes et femmes. Aujourd’hui, une femme peut sortir le soir pour travailler ou étudier ; ce qui compte, c’est la prudence, pas l’interdiction.' }
    ],
    writing: {
      sujet: 'Les rôles de la femme ne se limitent plus aux tâches ménagères et au foyer : ils ont changé avec la culture, la société et l’économie d’aujourd’hui. Pourtant, la société continue de débattre de la place de la femme et de ses droits. Êtes-vous d’accord avec les défis que représentent ces changements pour notre pays ? Rédigez un texte argumentatif où vous défendez votre point de vue avec des arguments et des exemples concrets.',
      ar: 'لم تعد أدوار المرأة مقتصرة على الأعمال المنزلية والبيت، بل تغيرت مع التحولات الثقافية والاجتماعية والاقتصادية المعاصرة. ومع ذلك، ما يزال المجتمع يناقش مكانة المرأة وحقوقها. هل توافق على التحديات التي تمثلها هذه التغيرات لبلادنا؟ اكتب نصا حجاجيا تدافع فيه عن رأيك بحجج وأمثلة ملموسة.',
      grille: 'Respect de la consigne 1 pt · Texte argumentatif cohérent 4 pts · Langue 5 pts (vocabulaire, syntaxe, orthographe, conjugaison, ponctuation)',
      plan: ['Introduction : dans le roman, les femmes vivent entre la maison et les terrasses ; aujourd’hui, leur rôle a changé.',
        'Argument 1 : l’école et le travail des femmes font avancer l’économie et la famille.',
        'Argument 2 : l’égalité est une question de justice et de droits (exemples : médecins, enseignantes, élues).',
        'Les défis : partager les tâches à la maison, changer les mentalités. Conclusion : un progrès pour tout le pays.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida et ses voisines passent leurs journées entre la cuisine et la terrasse. Aujourd’hui, la femme marocaine est aussi médecin, enseignante, ingénieure ou élue. Ces changements sont-ils une chance pour notre pays ?',
        'Je pense que oui. D’abord, quand les filles vont à l’école puis travaillent, toute la famille en profite : il y a deux salaires, et une mère instruite aide mieux ses enfants à réussir.',
        'Ensuite, c’est une question de justice : une femme a les mêmes capacités et doit avoir les mêmes droits qu’un homme. Le pays a besoin de toutes ses compétences.',
        'Bien sûr, ces changements posent des défis : il faut partager les tâches de la maison et faire évoluer certaines mentalités. Mais en conclusion, donner sa vraie place à la femme, c’est faire avancer toute la société.'
      ]
    },
    source: src('dakhla-oued-ed-dahab-2024')
  },

// ------------------------------------------------------------ Casablanca-Settat 2024 · Antigone
  {
    id: 'reel-cs-2024', type: 'reel', book: 'antigone', title: 'La lettre dictée au Garde',
    region: 'Casablanca-Settat', city: 'Casablanca', year: 2024, session: 'Session normale (juin)', filiere: 'Lettres, sciences, économie, technologies, arts appliqués',
    extrait: { chapter: 12, desc: 'Dans sa prison, peu avant sa mort, Antigone demande au Garde de remettre une lettre à quelqu’un. Il refuse d’abord, par peur des ennuis, puis accepte quand elle lui offre sa bague en or ; il écrira dans son carnet. Antigone dicte une lettre d’amour à Hémon : elle craint qu’il ne l’aime plus, avoue que Créon avait raison et qu’elle ne sait plus pourquoi elle meurt. Le Garde, lent, répète chaque phrase de sa grosse voix et l’oblige à s’arrêter.' },
    questions: [
      { q: 'D’après votre connaissance de l’œuvre, complétez le tableau : titre, auteur, genre, siècle. (0,25 × 4)', pts: 1, keys: AN.concat(['XX|20']),
        model: 'Titre : Antigone ; auteur : Jean Anouilh ; genre : tragédie moderne ; siècle : XXe siècle (1944).' },
      { q: 'Pour situer le passage : a) Pourquoi les gardes ont-ils arrêté Antigone ? b) À qui est destinée la lettre qu’elle fait écrire ? (0,5 × 2)', pts: 1, keys: ['enterr|recouvr|terre|Polynice', 'Hémon'],
        model: 'a) Parce qu’elle a recouvert de terre le corps de son frère Polynice, malgré l’interdiction de Créon. b) À Hémon, son fiancé.' },
      { q: 'Vrai ou faux ? Antigone voulait : a) exprimer son amour à Hémon ; b) avouer qu’elle aurait aimé vivre ; c) dire pardon à Créon ; d) demander à Hémon d’épouser Ismène après sa mort. (0,25 × 4)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Vrai : elle comprend « combien c’était simple de vivre ». c) Faux : elle reconnaît que Créon avait raison, mais ne lui demande pas pardon. d) Faux.' },
      { q: 'Le Garde a-t-il vite accepté la demande d’Antigone ? Justifiez. (0,5 × 2)', pts: 1, keys: ['non', 'risque|histoires|bague|or|anneau'],
        model: 'Non : il refuse d’abord (« Ah ! ça non ! Pas d’histoires ! »), car il a peur de risquer gros ; il n’accepte qu’en échange de la bague en or.' },
      { q: 'Antigone pense-t-elle qu’elle ne va plus être aimée ? Justifiez. (0,5 × 2)', pts: 1, keys: ['oui', 'plus m’aimer|peut-être'],
        model: 'Oui, elle le craint : « tu ne vas peut-être plus m’aimer ».' },
      { q: '« Oh ! Hémon, notre petit garçon. Je le comprends seulement maintenant combien c’était simple de vivre… » Quel sentiment Antigone exprime-t-elle ? Que reflète ce sentiment ? (0,5 + 0,5)', pts: 1, keys: ['regret|nostalgie|tristesse', 'vie|vivre|amour|bonheur|humaine'],
        model: 'Elle exprime le regret (la nostalgie) : elle pense au bonheur simple qu’elle aurait pu avoir avec Hémon. Cela montre qu’elle aimait la vie et qu’elle reste une jeune fille fragile et humaine.' },
      { q: '« Le Garde, répète lentement de sa grosse voix en écrivant. » Ces répétitions donnent-elles à la scène une tonalité comique, tragique ou satirique ?', pts: 1, keys: ['comique'],
        model: 'Une tonalité comique : le Garde, lent et maladroit, répète mot à mot les paroles d’amour d’Antigone, ce qui crée un décalage presque grotesque avec la gravité du moment.' },
      { q: '« Je ne sais plus pourquoi je meurs » est répété deux fois. Quelle est cette figure de style ? Que veut-elle nous apprendre sur Antigone ? (0,5 + 0,5)', pts: 1, keys: ['répétition|anaphore', 'doute|perdue|désarroi|seule|peur'],
        model: 'C’est une répétition (une anaphore). Elle montre le doute d’Antigone : seule face à la mort, elle a peur, elle regrette et trouve son sacrifice absurde.' },
      { q: 'Antigone dit : « Et Créon avait raison… ». Pensez-vous qu’elle a changé d’avis ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS, libre: true,
        model: 'Elle doute, mais elle ne change pas vraiment d’avis : elle fait effacer cette phrase de la lettre et va jusqu’au bout de son refus. Ce moment de faiblesse la rend plus humaine.' },
      { q: 'Antigone a toujours dit « non » à Créon. Comment la trouvez-vous dans ce passage ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS, libre: true,
        model: 'Je la trouve fragile et touchante : l’héroïne révoltée devient une jeune fille qui a peur, qui aime et qui regrette la vie. Elle reste pourtant courageuse, puisqu’elle accepte sa mort.' }
    ],
    writing: {
      sujet: 'Dans Antigone de Jean Anouilh, personne n’a réussi à convaincre l’héroïne de renoncer à ses idées. Pensez-vous que nous devons nous accrocher aveuglément à nos idées et à nos convictions, ou plutôt faire des concessions ? Rédigez un texte argumentatif où vous développez votre point de vue en vous appuyant sur des arguments et des exemples précis.',
      ar: 'في مسرحية «أنتيغون» لجان أنوي، لم ينجح أحد في إقناع البطلة بالتخلي عن أفكارها. هل ترى أنه يجب أن نتشبث بأفكارنا وقناعاتنا تشبثا أعمى، أم أن نقدم تنازلات؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك معتمدا على حجج وأمثلة دقيقة.',
      grille: 'Respect de la consigne 1 pt · Texte argumentatif cohérent et bien structuré 4 pts · Langue 5 pts (vocabulaire, syntaxe, orthographe, conjugaison, ponctuation)',
      plan: ['Introduction : Antigone refuse tout compromis jusqu’à la mort. Faut-il toujours garder ses idées ?',
        'Garder ses convictions : les valeurs essentielles (justice, honnêteté, dignité) ne se négocient pas.',
        'Faire des concessions : écouter l’autre, reconnaître ses erreurs, vivre ensemble (famille, amis, travail).',
        'Conclusion : être ferme sur l’essentiel et souple sur le reste ; l’entêtement aveugle détruit.'],
      model: [
        'Antigone dit « non » à Créon jusqu’au bout, même quand elle ne sait plus pourquoi elle meurt. Son refus est admirable, mais il la conduit à la mort et entraîne Hémon. Faut-il s’accrocher aveuglément à ses idées, ou savoir faire des concessions ?',
        'Certes, il y a des convictions qu’on ne doit jamais abandonner : la justice, l’honnêteté, le respect des autres. Celui qui renonce à tout pour plaire perd sa dignité.',
        'Cependant, s’accrocher aveuglément à ses idées est dangereux. On peut se tromper, et écouter l’autre permet d’apprendre. Dans une famille ou entre amis, chacun doit faire un pas : sans concessions, les disputes ne finissent jamais.',
        'En conclusion, il faut être ferme sur l’essentiel mais souple sur le reste : la sagesse, c’est de savoir faire la différence.'
      ]
    },
    source: src('casablanca-settat-2024'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2017/11/%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2024-%D8%AC%D9%87%D8%A9-%D8%A8%D9%86%D9%8A-%D8%A7%D9%84%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D8%A8%D9%8A%D8%B6%D8%A7%D8%A1-%D8%B3%D8%B7%D8%A7%D8%AA.pdf' }
  },

// ------------------------------------------------------------ Béni Mellal-Khénifra 2024 · La Boîte à merveilles
  {
    id: 'reel-bmk-2024', type: 'reel', book: 'boite', title: 'Les grenades du pont de Bin Lamdoun',
    region: 'Béni Mellal-Khénifra', city: 'Béni Mellal', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et littéraires',
    extrait: { chapter: 10, desc: 'Au retour de chez le voyant Si El Arafi, l’enfant s’arrête devant un marchand de grenades encore vertes et en réclame une pour goûter. Sa mère refuse sèchement et l’entraîne par le bras ; il pleurniche puis oublie vite son chagrin. De retour à Dar Chouafa, la mère ne dit rien aux voisines de cette visite : elle n’a aucune confiance dans les pratiques coûteuses de Kanza, la chouafa de la maison, et craint de voir ses secrets répandus.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, genre littéraire, auteur, date de publication.', pts: 1, keys: BAM.concat(['1954']),
        model: 'Titre : La Boîte à merveilles ; genre : roman autobiographique ; auteur : Ahmed Sefrioui ; date : 1954.' },
      { q: 'Au moment de ces événements, le père du narrateur : a) passe la journée comme d’habitude dans son atelier ; b) est à la campagne en train de travailler aux moissons. Recopiez la bonne réponse.', pts: 1, keys: ['campagne|moisson'],
        model: 'b) Il est à la campagne, en train de travailler aux moissons.' },
      { q: 'a) Que demande le narrateur à sa mère ? b) Réagit-elle favorablement ou défavorablement ? (0,5 × 2)', pts: 1, keys: ['grenade', 'défavorablement|refuse'],
        model: 'a) Il demande une grenade, une seule, pour goûter. b) Défavorablement : elle refuse, les grenades sont encore vertes.' },
      { q: '« Tu peux prendre racine à cet endroit. » a) Identifiez la figure de style. b) Met-elle en valeur la détermination ou la souplesse de la mère ? (0,5 × 2)', pts: 1, keys: ['métaphore|hyperbole', 'détermination'],
        model: 'a) Une métaphore (l’enfant comparé à un arbre qui prend racine), avec une exagération. b) La détermination de la mère : elle ne cédera pas.' },
      { q: 'Relevez deux mots qui montrent le sentiment de Sidi Mohammed face à la réaction de sa mère.', pts: 1, keys: ['pleurnich|reniflement|chagrin|résistance'],
        model: '« pleurnicher », « reniflements » (ou « chagrin »).' },
      { q: 'Vrai ou faux ? a) La mère ne raconte pas aux voisines la visite chez Si El Arafi. b) La mère croit aux talents de Kanza la voyante. (0,5 × 2)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai : elle « ne souffla mot » aux voisines. b) Faux : elle n’a aucune confiance en ses talents.' },
      { q: 'a) Le narrateur est-il d’accord avec les rituels de Kanza la voyante ? b) Relevez un indice qui le justifie. (0,5 × 2)', pts: 1, keys: ['non', 'tacitement|démoniaque|son avis'],
        model: 'a) Non, il partage l’avis de sa mère. b) « J’étais tacitement de son avis » ; il dit aussi que ces pratiques relèvent du « domaine démoniaque ».' },
      { q: 'a) Dans la fin du texte, la mère paraît-elle indifférente ou prudente ? b) Relevez ce qui le justifie. (0,5 × 2)', pts: 1, keys: ['prudente', 'méfiance|secrets|divulgu'],
        model: 'a) Prudente. b) Le texte parle de la « méfiance » de la mère et de sa peur de voir ses pauvres secrets divulgués.' },
      { q: 'La peur de la mère de voir ses secrets divulgués vous semble-t-elle justifiée ? Pourquoi ?', pts: 1, keys: AVIS, libre: true,
        model: 'Oui : dans une maison où vivent plusieurs familles, tout se sait vite et les voisines aiment bavarder. Protéger sa vie privée, surtout dans un moment difficile, est normal.' },
      { q: '« Elle me saisit par le bras et m’entraîna malgré ma résistance. » Trouvez-vous ce comportement de la mère normal ou déplacé face au désir de son enfant ? Justifiez.', pts: 1, keys: AVIS, libre: true,
        model: 'Normal : les grenades étaient vertes et pouvaient le rendre malade, et la famille n’avait pas d’argent à gaspiller. Elle aurait pu cependant lui expliquer son refus plus doucement.' }
    ],
    writing: {
      sujet: 'Aujourd’hui, de plus en plus de jeunes ont des demandes qui dépassent les moyens financiers de leurs parents : smartphones, vêtements de marque, argent de poche exagéré… Que pensez-vous de l’attitude de ces jeunes ? Rédigez un texte où vous donnez votre point de vue en l’appuyant par des arguments et des exemples pertinents.',
      ar: 'اليوم، يتزايد عدد الشباب الذين لديهم مطالب تفوق القدرة الشرائية لآبائهم: هواتف ذكية، ملابس من علامات تجارية، مصروف جيب مبالغ فيه... ما رأيك في موقف هؤلاء الشباب؟ اكتب نصا تعبر فيه عن وجهة نظرك معززا إياها بحجج وأمثلة وجيهة.',
      grille: 'Discours 5 pts (conformité à la consigne 3 · cohérence de l’argumentation 1 · structure du texte 1) · Langue 5 pts (syntaxe, vocabulaire, orthographe, conjugaison, ponctuation : 1 pt chacun)',
      plan: ['Introduction : Sidi Mohammed réclame une grenade que sa mère ne peut pas lui offrir ; aujourd’hui, les demandes des jeunes sont plus coûteuses.',
        'Pourquoi ils demandent : la publicité, les réseaux sociaux, le regard des camarades.',
        'Pourquoi c’est une mauvaise attitude : les sacrifices et les dettes des parents, la valeur de l’effort, ce qui compte vraiment.',
        'Conclusion : demander raisonnablement, comprendre les moyens de sa famille.'],
      model: [
        'Dans La Boîte à merveilles, la mère refuse à son fils une simple grenade, car la famille est pauvre. Aujourd’hui, beaucoup de jeunes réclament des smartphones chers ou des vêtements de marque que leurs parents ne peuvent pas payer. Que penser de cette attitude ?',
        'On peut comprendre ces jeunes : la publicité et les réseaux sociaux leur montrent sans cesse de nouveaux produits, et ils ont peur d’être moqués par leurs camarades.',
        'Pourtant, je pense que cette attitude est égoïste. Les parents travaillent dur et certains s’endettent pour satisfaire ces demandes. De plus, la valeur d’une personne ne dépend pas de la marque de ses habits. Un élève qui réussit grâce à son travail mérite plus de respect qu’un élève qui porte un téléphone dernier cri.',
        'En conclusion, un jeune doit apprendre à demander raisonnablement et à respecter les moyens de sa famille : c’est une preuve de maturité.'
      ]
    },
    source: src('beni-mellal-khenifra-2024'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2017/11/%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2024-%D8%AC%D9%87%D8%A9-%D8%A8%D9%86%D9%8A-%D9%85%D9%84%D8%A7%D9%84-%D8%AE%D9%86%D9%8A%D9%81%D8%B1%D8%A9.pdf' }
  },

// ------------------------------------------------------------ Rabat-Salé-Kénitra 2024 · La Boîte à merveilles
  {
    id: 'reel-rsk-2024', type: 'reel', book: 'boite', title: 'Salama raconte le secret de Moulay Larbi',
    region: 'Rabat-Salé-Kénitra', city: 'Rabat', year: 2024, session: 'Session normale (juin)', filiere: 'Filières littéraires, scientifiques et techniques',
    extrait: { chapter: 11, desc: 'Chez Lalla Aïcha, la marieuse Salama raconte comment tout a commencé : au souk des épices, où elle achetait du henné, Moulay Larbi l’a abordée, l’air tourmenté. Riche, il souffre de ne pas avoir d’enfant et ne croit ni aux médecins ni aux remèdes : il lui demande de lui trouver une seconde épouse. Salama refuse d’abord, par affection pour Lalla Aïcha ; il insiste, lui demande de garder le secret pour ne pas blesser sa femme, et lui glisse une pièce d’argent.' },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, auteur, genre littéraire, date de parution. (0,25 × 4)', pts: 1, keys: BAM.concat(['1954']),
        model: 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; date : 1954.' },
      { q: 'Pour situer le passage, vrai ou faux ? a) L’action se déroule au printemps. b) Le narrateur et sa mère ont été invités chez Lalla Aïcha. c) Poussées par leur malheur, Lalla Aïcha et Lalla Zoubida ont consulté le voyant Si El Arafi. d) Moulay Larbi est un tisserand. (0,25 × 4)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Faux. b) Vrai : ils sont reçus chez Lalla Aïcha, où Salama arrive. c) Vrai : elles sont allées ensemble chez Si El Arafi (chapitre 10). d) Faux.' },
      { q: 'Que comptait faire Salama avant de rencontrer Moulay Larbi ?', pts: 1, keys: ['henné', 'Kebira|souk|épices|acheter'],
        model: 'Elle allait au souk des épices acheter du henné pour Kebira, la fille de son maître Moulay Abdeslem.' },
      { q: 'Moulay Larbi demande un « remède » à Salama. a) Lequel ? b) Quelle en est la raison principale ? (0,5 × 2)', pts: 1, keys: ['seconde épouse|deuxième femme', 'enfant|héritier'],
        model: 'a) Une seconde épouse. b) Il n’a pas d’enfant, pas d’héritier, et c’est la grande douleur de sa vie.' },
      { q: 'Relevez un indice pour chaque affirmation : a) Moulay Larbi veut rester discret pour ne pas offenser sa femme. b) Salama hésite à l’aider. (0,5 × 2)', pts: 1, keys: ['secrète|amour-propre|au courant', 'ne peux|aime trop'],
        model: 'a) Il lui demande de « tenir secrète » leur conversation, pour ne pas blesser l’amour-propre de Lalla Aïcha. b) Elle répond qu’elle ne peut pas faire cela, car elle aime trop Lalla Aïcha.' },
      { q: 'Pour persuader Salama, Moulay Larbi avance plusieurs arguments. Relevez-en deux. (0,5 × 2)', pts: 1, keys: ['enfant|héritier|père', 'prospère|ménages|argent|chagrin|souhaite'],
        model: 'Il gagne assez pour faire vivre plusieurs ménages ; il ne peut pas envisager l’avenir sans héritier ; Lalla Aïcha elle-même souhaiterait le voir père d’un enfant. (Il lui glisse aussi une pièce d’argent.)' },
      { q: 'Relevez quatre mots du champ lexical des sentiments.', pts: 1, keys: ['tourment|douleur|chagrin|souriant|estime|aime|sérénité|intrigu|affable|respecte'],
        model: '« chagrin », « douleur », « tourmenté », « souriant » (on accepte aussi « estime », « aime », « sérénité »).' },
      { q: 'Mettez au discours indirect : Moulay Larbi poursuit : « Le remède consiste à me trouver une seconde épouse. »', pts: 1, keys: ['poursuit que', 'lui trouver|consistait|consiste'],
        model: 'Moulay Larbi poursuit que le remède consiste à lui trouver une seconde épouse.' },
      { q: 'Moulay Larbi trouve normal de ne rien dire à sa femme de son projet. Lui donneriez-vous raison ? Justifiez par un argument.', pts: 1, keys: AVIS, libre: true,
        model: 'Non : dans un couple, une décision aussi grave doit être discutée. Cacher ce projet, c’est trahir la confiance de sa femme, qui sera encore plus blessée en l’apprenant par d’autres.' },
      { q: 'Vu la raison principale de Moulay Larbi, pensez-vous que Lalla Aïcha puisse approuver sa décision ? Justifiez par un argument.', pts: 1, keys: AVIS, libre: true,
        model: 'Non : même si elle comprend son désir d’enfant, elle ne peut pas accepter de partager son mari. Dans le roman, ce mariage la rend malheureuse et humiliée.' }
    ],
    writing: {
      sujet: 'Dans La Boîte à merveilles, les parents de Zineb lui ont adopté un chat, et Sidi Mohammed rêve d’attraper un moineau pour en faire son compagnon. De nos jours, certaines familles permettent à l’un de leurs membres d’avoir un animal de compagnie. Approuvez-vous ce choix ? Développez votre réflexion en l’appuyant sur des arguments pertinents et des exemples précis.',
      ar: 'في رواية «العلبة العجيبة»، تبنى والدا زينب قطا لها، ويحلم سيدي محمد باصطياد عصفور ليكون رفيقه. واليوم، تسمح بعض الأسر لأحد أفرادها باقتناء حيوان أليف. هل توافق على هذا الاختيار؟ طور تفكيرك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: 'Respect de la consigne 1 pt · Cohérence de l’argumentation 2 pts · Structure argumentative du texte 2 pts · Langue 5 pts (vocabulaire, syntaxe, orthographe, conjugaison, ponctuation)',
      plan: ['Introduction : le chat de Zineb, le moineau rêvé par l’enfant ; faut-il un animal de compagnie à la maison ?',
        'Avantages : compagnie contre la solitude, sens des responsabilités, joie et calme.',
        'Limites : coût, soins, hygiène, temps, appartement petit ; l’animal n’est pas un jouet.',
        'Conclusion : oui, si toute la famille est d’accord et peut s’en occuper.'],
      model: [
        'Sidi Mohammed, enfant solitaire, rêve d’un moineau pour lui tenir compagnie, et Zineb a son chat. Aujourd’hui encore, beaucoup de familles adoptent un animal. Est-ce un bon choix ?',
        'Je l’approuve. D’abord, un animal tient compagnie : il aide un enfant seul ou une personne âgée à se sentir moins isolé. Ensuite, s’occuper d’un chat ou d’un oiseau apprend la responsabilité : il faut le nourrir, le soigner et le respecter.',
        'Pourtant, ce choix demande réflexion. Un animal coûte de l’argent (nourriture, vétérinaire) et prend du temps. Dans un petit appartement, il peut gêner, et certains enfants l’abandonnent quand ils s’en lassent.',
        'En conclusion, avoir un animal de compagnie est une belle expérience, à condition que toute la famille soit prête à s’en occuper : un animal n’est pas un jouet.'
      ]
    },
    source: src('rabat-sale-kenitra-2024'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2017/11/%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2024-%D8%AC%D9%87%D8%A9-%D8%A7%D9%84%D8%B1%D8%A8%D8%A7%D8%B7-%D8%B3%D9%84%D8%A7-%D8%A7%D9%84%D9%82%D9%86%D9%8A%D8%B7%D8%B1%D8%A9.pdf' }
  },

// ------------------------------------------------------------ Fès-Meknès 2024 · La Boîte à merveilles
  {
    id: 'reel-fm-2024', type: 'reel', book: 'boite', title: 'Fier de sa journée, avant la kissaria',
    region: 'Fès-Meknès', city: 'Fès', year: 2024, session: 'Session normale (juin)', filiere: 'Lettres, sciences humaines, économie, sciences et technologies, arts appliqués',
    extrait: { chapter: 6, desc: 'Après la grande journée de nettoyage du msid pour l’Achoura, l’enfant rentre épuisé mais fier : il se vante de ses exploits devant ses parents, et son père dit qu’il devient un homme. La nuit, il crie des ordres dans son sommeil. Le lendemain, sa mère le garde à la maison pour aller à la kissaria, le marché des tissus, lui acheter ses habits de fête : il demande une chemise neuve et un gilet à soutaches, bombe le torse et esquisse une danse, sous le rire de Fatma Bziouya.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : nom de l’auteur, titre de l’œuvre, date de publication, nom du narrateur. (0,25 × 4)', pts: 1, keys: BAM.concat(['1954', 'Mohammed']),
        model: 'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles (roman autobiographique) ; date : 1954 ; narrateur : Sidi Mohammed.' },
      { q: 'Pour situer le texte : a) De quelle activité le fqih avait-il chargé ses élèves pour préparer l’Achoura ? b) Quel rôle avait-il donné au narrateur ? (0,5 × 2)', pts: 1, keys: ['nettoy|laver|lavage|msid|école|blanchi', 'chef|frotteur|diriger|responsable'],
        model: 'a) Nettoyer le msid (l’école coranique) pour la fête. b) Il l’avait nommé chef des frotteurs : il dirigeait l’équipe qui lavait le sol à la balayette.' },
      { q: 'a) Dans quel état physique est le narrateur à son retour ? b) Quelle figure de style met en valeur l’intensité de cet état ? (0,5 × 2)', pts: 1, keys: ['fatigu|épuisé', 'hyperbole'],
        model: 'a) Il est épuisé : « mort de fatigue ». b) Une hyperbole.' },
      { q: 'Reliez les deux propositions avec « bien que » : Le petit enfant est épuisé ; il est très content de sa journée.', pts: 1, keys: ['bien qu', 'soit'],
        model: 'Bien que le petit enfant soit épuisé, il est très content de sa journée.' },
      { q: 'Complétez : sentiment / raison / geste. a) Fierté : quelle raison ? (geste : « hurle des ordres » ou « distribue des injures »). b) Quel sentiment, quand on lui annonce l’achat de nouveaux vêtements ? Quel geste l’exprime ? (0,5 × 3)', pts: 1, keys: ['exploit|nettoyage|msid|journée|homme', 'joie|enthousiasme|bonheur', 'applaudi|bombai|danse|torse'],
        model: 'a) Fierté : il a participé au nettoyage du msid comme chef des frotteurs. b) Joie, enthousiasme : « J’applaudis avec enthousiasme » (ou il bombe le torse, esquisse une danse).' },
      { q: 'Mettez au discours indirect : L’enfant demanda à sa mère : « Est-ce que je porterai un gilet avec des soutaches ? »', pts: 1, keys: ['demanda à sa mère s', 'porterait'],
        model: 'L’enfant demanda à sa mère s’il porterait un gilet avec des soutaches.' },
      { q: 'a) Relevez l’équivalent en français du mot marocain « kissaria ». b) À quel lecteur le narrateur s’adresse-t-il en donnant cet équivalent ? (0,5 × 2)', pts: 1, keys: ['marché des tissus', 'étranger|français|occidental|non marocain'],
        model: 'a) « le marché des tissus ». b) À un lecteur étranger (français, occidental) qui ne connaît pas Fès.' },
      { q: 'Quelle est la tonalité (le registre) qui domine dans ce texte ?', pts: 1, keys: ['lyrique'],
        model: 'La tonalité lyrique : le narrateur exprime ses sentiments personnels, sa fierté, sa joie et son enthousiasme. (Les scènes où l’enfant se vante font aussi sourire, mais le corrigé officiel attend « lyrique ».)' },
      { q: 'L’enfant se livre à des comportements que sa mère juge indignes. A-t-elle raison de le rappeler à l’ordre ? Justifiez par un argument. (0,5 + 0,5)', pts: 1, keys: AVIS, libre: true,
        model: 'Oui, mais avec mesure : une mère doit apprendre à son fils à se tenir devant les autres. Cependant, sa joie est naturelle à son âge et ne fait de mal à personne.' },
      { q: 'Comme le père du narrateur, aimez-vous être félicité(e) et valorisé(e) par vos parents ? Justifiez par un argument personnel. (0,5 + 0,5)', pts: 1, keys: AVIS, libre: true,
        model: 'Oui : les félicitations de mes parents me donnent confiance en moi et me poussent à faire encore plus d’efforts.' }
    ],
    writing: {
      sujet: 'Aujourd’hui, certains lycéens se plaignent de l’école et s’y ennuient : programmes trop chargés, activités d’épanouissement et de créativité rares ou absentes, contrôles trop nombreux… Ils rêvent d’une école qui réponde à leurs besoins, à leurs attentes et à leurs espoirs. Partagez-vous l’avis de ces élèves ? Rédigez un texte où vous justifiez votre point de vue par des arguments pertinents et des exemples précis.',
      ar: 'اليوم، يشتكي بعض التلاميذ من المدرسة ويشعرون فيها بالملل: برامج مثقلة، أنشطة التفتح والإبداع نادرة أو غائبة، فروض كثيرة ومرهقة... ويحلمون بمدرسة تستجيب لحاجاتهم وتطلعاتهم وآمالهم. هل تشاطر هؤلاء التلاميذ رأيهم؟ اكتب نصا تبرر فيه وجهة نظرك بحجج وجيهة وأمثلة دقيقة.',
      grille: 'Discours 5 pts (consigne 1 pt, cohérence et connecteurs 1 pt, structure et progression 3 pts) · Langue 5 pts (vocabulaire, syntaxe, ponctuation, orthographe, conjugaison)',
      plan: ['Introduction : le msid de Sidi Mohammed était dur et ennuyeux ; l’école d’aujourd’hui ennuie-t-elle encore ?',
        'Je comprends ces élèves : programmes lourds, contrôles nombreux, peu de clubs, de sport, d’art.',
        'Mais l’école apporte beaucoup : savoir, amis, avenir ; l’effort de l’élève compte aussi.',
        'Conclusion : une école plus vivante (activités, projets) et des élèves plus engagés.'],
      model: [
        'Au msid, Sidi Mohammed s’ennuyait souvent et craignait la baguette du fqih. Aujourd’hui encore, beaucoup de lycéens disent s’ennuyer à l’école. Ont-ils raison ?',
        'En partie, oui. Les programmes sont lourds et les contrôles se suivent sans pause, ce qui laisse peu de place à la créativité. Dans beaucoup de lycées, il n’y a ni club de théâtre ni atelier d’art, alors que ces activités donnent envie d’apprendre.',
        'Pourtant, l’école reste une chance : elle nous apprend à réfléchir, nous fait rencontrer des amis et prépare notre avenir. L’ennui dépend aussi de nous : un élève curieux, qui participe, trouve toujours un intérêt aux cours.',
        'En conclusion, je partage en partie l’avis de ces élèves : il faut une école plus vivante, avec plus d’activités, mais aussi des élèves plus engagés.'
      ]
    },
    source: src('fes-meknes-2024'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2017/11/%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2024-%D8%AC%D9%87%D8%A9-%D9%81%D8%A7%D8%B3-%D9%85%D9%83%D9%86%D8%A7%D8%B3.pdf' }
  },

// ------------------------------------------------------------ Tanger-Tétouan-Al Hoceïma 2024 · La Boîte à merveilles
  {
    id: 'reel-tta-2024', type: 'reel', book: 'boite', title: 'Le chef des frotteurs au msid',
    region: 'Tanger-Tétouan-Al Hoceïma', city: 'Tétouan', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et littéraires',
    extrait: { chapter: 6, desc: 'Le grand nettoyage du msid avant l’Achoura : des élèves arrachent sa balayette à l’enfant, qui tombe dans une flaque, se relève sans pleurer et se jette dans la mêlée, jusqu’à ce que le fqih impose le silence. Seuls les grands blanchissent les murs ; les petits attendent en vain. Le lendemain, l’enfant est nommé chef des frotteurs : il lave le sol avec énergie, malgré ses reins et ses bras douloureux, heureux d’échapper aux leçons. Le soir, épuisé mais fier, il se vante devant ses parents, et son père dit qu’il devient un homme.' },
    questions: [
      { q: 'Complétez le tableau : auteur, titre, genre littéraire, date d’écriture. (0,25 × 4)', pts: 1, keys: BAM.concat(['1952|1954']),
        model: 'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles ; genre : roman autobiographique ; date d’écriture : 1952 d’après le corrigé officiel (le roman est publié en 1954).' },
      { q: 'Pour situer le passage : a) Quel événement les élèves du msid se préparaient-ils à célébrer ? b) Qui avait offert au msid une charge d’âne de chaux ? (0,5 × 2)', pts: 1, keys: ['Achoura', 'père'],
        model: 'a) La fête de l’Achoura : le msid est nettoyé et blanchi pour l’occasion. b) Le père d’un élève.' },
      { q: 'Comment Sidi Mohammed a-t-il réagi quand on lui a pris sa balayette ?', pts: 1, keys: ['résist|relev|mêlée|reprendre', 'pleurer|courage|forces'],
        model: 'Il a résisté de toutes ses forces ; tombé dans une flaque d’eau, il n’a pas pleuré : il s’est relevé, décidé à reprendre son bien, et s’est jeté dans la mêlée.' },
      { q: 'a) Qui a mis fin à la dispute des enfants ? b) De quoi a-t-il chargé les grands, et que devaient faire les petits ? (0,5 + 0,25 × 2)', pts: 1, keys: ['maître|fqih', 'mur|chaux|blanchi', 'attendre'],
        model: 'a) Le maître, le fqih. b) Les grands devaient passer les murs au lait de chaux ; les petits devaient attendre qu’il ait besoin d’eux.' },
      { q: 'a) Quelle était la nouvelle fonction de Sidi Mohammed ? b) Ce travail était dur pour lui : citez deux énoncés du texte qui le montrent. (0,5 + 0,25 × 2)', pts: 1, keys: ['chef des frotteurs', 'reins|muscles|bras|trembler|rouge'],
        model: 'a) Il est nommé chef des frotteurs. b) « J’en avais mal aux reins » ; « Les muscles des bras me faisaient mal » (ou : « je les sentais trembler »).' },
      { q: '« Il dit à ma mère que je devenais vraiment un homme. » De quel type de proposition subordonnée s’agit-il ?', pts: 1, keys: ['complétive|conjonctive'],
        model: 'Une subordonnée complétive (conjonctive introduite par « que »), complément d’objet du verbe « dit ».' },
      { q: 'Relevez quatre mots ou expressions du champ lexical du travail. (0,25 × 4)', pts: 1, keys: ['balayette|lavage|corvée|frotteur|équipe|service|fonction|seaux|travail'],
        model: 'Par exemple : « balayette », « équipes », « frotteurs », « lavage du sol », « corvée d’eau », « mon travail ».' },
      { q: '« Le soir, je revins à la maison mort de fatigue. » Quelle figure de style reconnaissez-vous ?', pts: 1, keys: ['hyperbole'],
        model: 'Une hyperbole : « mort de fatigue » exagère pour dire qu’il est épuisé.' },
      { q: 'Maâlem Abdeslem félicite et encourage son fils. Comment trouvez-vous son comportement ? Justifiez.', pts: 1, keys: AVIS, libre: true,
        model: 'Je le trouve juste et éducatif : les encouragements d’un père donnent confiance à l’enfant et lui donnent envie de continuer ses efforts.' },
      { q: 'Sidi Mohammed accomplit des tâches dures et pourtant il est heureux. À sa place, auriez-vous eu la même attitude ? Justifiez.', pts: 1, keys: AVIS, libre: true,
        model: 'Oui : un travail utile et partagé avec les autres, qui change de la routine des leçons, rend fier. On est heureux quand on se sent utile et responsable.' }
    ],
    writing: {
      sujet: 'Pour plus de confiance, de productivité et de réussite, certains préfèrent le travail en groupe, tandis que d’autres choisissent le travail individuel. Et vous, que choisissez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue en l’appuyant par des arguments pertinents et des exemples précis.',
      ar: 'من أجل ثقة وإنتاجية ونجاح أكبر، يفضل البعض العمل الجماعي، بينما يختار آخرون العمل الفردي. وأنت، ماذا تختار؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك معززا إياها بحجج وجيهة وأمثلة دقيقة.',
      grille: 'Discours 5 pts (consigne 1 pt, cohérence 2 pts, structure 2 pts) · Langue 5 pts (syntaxe, vocabulaire, orthographe, conjugaison, ponctuation)',
      plan: ['Introduction : au msid, les élèves nettoient en équipes ; vaut-il mieux travailler en groupe ou seul ?',
        'Le travail en groupe : entraide, idées partagées, tâches réparties, motivation.',
        'Le travail individuel : concentration, rythme personnel, responsabilité ; utile pour réviser.',
        'Conclusion : les deux se complètent selon la tâche (projet en groupe, révision seul).'],
      model: [
        'Au msid, avant l’Achoura, le fqih répartit les élèves en équipes : chacun a sa spécialité et le travail avance vite. Faut-il préférer le travail en groupe ou le travail individuel ?',
        'Pour ma part, je préfère le travail en groupe. D’abord, on s’entraide : celui qui a compris explique à celui qui n’a pas compris. Ensuite, les tâches sont partagées, comme les frotteurs et les porteurs d’eau du roman, et on réalise ensemble ce qu’on ne pourrait pas faire seul.',
        'Cependant, le travail individuel a aussi ses avantages : on se concentre mieux et on avance à son rythme. Pour apprendre une leçon par cœur ou réviser un examen, rien ne remplace un moment seul.',
        'En conclusion, les deux méthodes se complètent : le groupe pour les projets et les exposés, le travail seul pour les révisions.'
      ]
    },
    source: src('tanger-tetouan-al-hoceima-2024'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2017/11/%D8%A7%D9%84%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2024-%D8%AC%D9%87%D8%A9-%D8%B7%D9%86%D8%AC%D8%A9-%D8%AA%D8%B7%D9%88%D8%A7%D9%86-%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%85%D8%A9-1.pdf' }
  },

// ------------------------------------------------------------ Guelmim-Oued Noun 2024 · La Boîte à merveilles
  {
    id: 'reel-gon-2024', type: 'reel', book: 'boite', title: 'Lalla Zoubida boude au souper',
    region: 'Guelmim-Oued Noun', city: 'Guelmim', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes filières (lettres, sciences, technologies, arts appliqués, économie)',
    extrait: { chapter: 1, desc: 'Le soir de la dispute avec Rahma : le père rentre et mange en silence pendant que la mère boude. Elle éclate : on l’a insultée, elle et ses nobles ancêtres, et lui continue de manger. Elle pleure, se lamente, se frappe les cuisses et chante ses malheurs en vantant ses origines. Rassasié, le père demande seulement avec qui elle s’est encore disputée, et elle cesse aussitôt de pleurer. L’enfant, à moitié endormi, entend tout.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : auteur, œuvre, genre littéraire, siècle. (0,25 × 4)', pts: 1, keys: BAM.concat(['XX|20']),
        model: 'Auteur : Ahmed Sefrioui ; œuvre : La Boîte à merveilles ; genre : roman autobiographique ; siècle : XXe siècle.' },
      { q: 'D’après votre connaissance de l’œuvre : a) Avec qui la mère du narrateur s’était-elle disputée ? b) Quelle était la cause de cette dispute ? (0,5 × 2)', pts: 1, keys: ['Rahma', 'voisin|insult|maison'],
        model: 'a) Avec Rahma, la voisine du premier étage (la mère de Zineb). b) Une querelle de voisinage dans la maison commune, qui a tourné aux cris et aux insultes devant tous les habitants (revoir la fin du chapitre 1).' },
      { q: 'Quand et où se passent les événements de ce passage ? (0,5 × 2)', pts: 1, keys: ['soir|souper|nuit', 'maison|chambre|Dar Chouafa|pièce'],
        model: 'Le soir, au moment du souper, dans la pièce où vit la famille, à Dar Chouafa (Fès).' },
      { q: 'Vrai ou faux ? Justifiez par le texte. a) Le narrateur dormait pendant la conversation de ses parents. b) La mère parlait à haute voix. (0,5 × 2)', pts: 1, keys: ['faux', 'vrai', 'abruti|entendis|éleva'],
        model: 'a) Faux : « tout abruti de sommeil », il entend son père monter l’escalier et suit la scène. b) Vrai : « elle éleva brusquement la voix ».' },
      { q: 'Quelle est la réaction du père face au comportement de la mère ? Justifiez par un indice du texte. (0,5 × 2)', pts: 1, keys: ['indifférent|calme|silen', 'manger|silencieux|sans poser'],
        model: 'Il reste calme, presque indifférent : « Toujours silencieux, mon père continuait à manger » (il mange « sans poser de questions »).' },
      { q: 'Lalla Zoubida est fière de ses origines. Relevez deux indices qui le montrent. (0,5 × 2)', pts: 1, keys: ['nobles origines|ancêtres|tribus|chefs|saints|savants'],
        model: '« nos nobles origines » ; « nos ancêtres qui faisaient trembler les tribus » (ou : « des chefs, des saints et des savants »).' },
      { q: 'Relevez quatre termes du champ lexical de la tristesse.', pts: 1, keys: ['sanglot|larmes|pleurer|gémiss|lamentait|triste|malheurs|peine'],
        model: 'Par exemple : « sanglot », « pleurer à chaudes larmes », « gémissait », « se lamentait », « triste », « malheurs », « peine ».' },
      { q: '« …nos ancêtres qui faisaient trembler les tribus » : antithèse, hyperbole ou personnification ? Recopiez la bonne réponse.', pts: 1, keys: ['hyperbole'],
        model: 'L’hyperbole : la mère exagère la puissance de ses ancêtres.' },
      { q: 'Lalla Zoubida et sa voisine se sont insultées. Que pensez-vous de ce comportement ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Je le désapprouve : les insultes blessent et empoisonnent la vie commune. Entre voisins, il vaut mieux discuter calmement pour régler un problème.' },
      { q: 'Préférez-vous habiter dans un appartement ou dans une maison indépendante ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Je préfère une maison indépendante : on y a plus d’intimité et moins de conflits avec les voisins, contrairement à la maison partagée de Dar Chouafa.' }
    ],
    writing: {
      sujet: 'Certains pensent qu’il faut éviter toute relation avec les voisins. Êtes-vous d’accord ? Rédigez un texte argumentatif où vous exprimez votre point de vue en le justifiant par des arguments et des exemples précis.',
      ar: 'يرى البعض أنه يجب تجنب كل أنواع العلاقات مع الجيران. هل توافق؟ اكتب نصا حجاجيا تعبر فيه عن وجهة نظرك معللا إياها بحجج وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : à Dar Chouafa, les voisines se disputent puis se réconcilient ; faut-il fuir ses voisins ?',
        'Ce que disent les partisans : éviter les disputes, les commérages, garder sa vie privée.',
        'Mon avis : les voisins s’entraident (maladie, absence, fête) ; la solidarité de la maison quand Zineb disparaît.',
        'Conclusion : de bonnes relations, avec respect et discrétion.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida et Rahma s’insultent un jour, puis se réconcilient quand Zineb disparaît. Certains pensent qu’il vaut mieux éviter toute relation avec ses voisins. Ont-ils raison ?',
        'Il est vrai que la proximité crée parfois des problèmes : des disputes, des commérages, et le sentiment que sa vie privée n’est plus respectée.',
        'Pourtant, je ne suis pas d’accord. Les voisins sont souvent les premiers à aider : quand quelqu’un est malade ou absent, ils peuvent intervenir. Dans le roman, toute la maison se mobilise pour retrouver Zineb. De plus, notre culture valorise le respect du voisin.',
        'En conclusion, il ne faut pas fuir ses voisins, mais entretenir avec eux des relations respectueuses et discrètes.'
      ]
    },
    source: src('guelmim-oued-noun-2024')
  },

// ------------------------------------------------------------ Drâa-Tafilalet 2023 · Antigone
  {
    id: 'reel-dt-2023', type: 'reel', book: 'antigone', title: 'Antigone surprise près du cadavre',
    region: 'Drâa-Tafilalet', city: 'Errachidia', year: 2023, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 8, desc: 'Les trois gardes amènent Antigone à Créon. Le Garde raconte : sous le soleil de midi, gêné par l’odeur du corps, il a tourné la tête un instant ; Antigone était là, grattant la terre de ses mains en plein jour, et elle a continué même quand il a couru vers elle, se débattant pour finir de recouvrir son frère. Antigone avoue tout : c’est elle aussi qui l’avait recouvert la première nuit, avec la petite pelle d’enfant de Polynice. Créon renvoie les gardes au secret et demande à rester seul avec elle.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, une autre œuvre du même auteur.', pts: 1, keys: AN.concat(['Médée|Becket|Eurydice|Sauvage|Voyageur|Bal des voleurs|Alouette|Colombe']),
        model: 'Titre : Antigone ; auteur : Jean Anouilh ; genre : tragédie moderne ; autre œuvre : Becket ou l’Honneur de Dieu (ou Médée, Eurydice, Le Voyageur sans bagage).' },
      { q: 'Quels événements se sont produits avant cette scène ? a) Antigone charge le garde de remettre une lettre à Hémon. b) Les gardes ont surpris Antigone en train d’enterrer le cadavre. c) Hémon s’est donné la mort. d) Antigone est sortie à quatre heures du matin sans que sa famille le sache.', pts: 1, keys: ['b', 'd'],
        model: 'b) et d). La lettre (a) et la mort d’Hémon (c) viennent plus tard, à la fin de la pièce.' },
      { q: 'Pourquoi les gardes amènent-ils Antigone auprès de Créon ?', pts: 1, keys: ['recouvr|enterr|terre|cadavre|corps'],
        model: 'Parce qu’ils l’ont surprise en train de recouvrir de terre le corps de Polynice, ce que Créon avait interdit.' },
      { q: 'Pourquoi Antigone se défend-elle contre le garde Jonas ?', pts: 1, keys: ['finir|continuer|pas encore|recouvert'],
        model: 'Elle veut continuer : elle crie qu’on la laisse, car le corps n’était pas encore tout à fait recouvert.' },
      { q: 'a) Antigone renie-t-elle son acte ? b) Quel trait moral montre-t-elle dans cette scène ? (0,5 + 0,5)', pts: 1, keys: ['non|avoue|c’est vrai|c’était moi', 'courage|franchise|détermin|fierté|sincér'],
        model: 'a) Non : elle répond « Oui, c’est vrai » et avoue aussi le premier enterrement (« C’était moi »). b) Le courage et la franchise : elle assume son acte devant le roi.' },
      { q: 'Quel ordre le « petit » reçoit-il de Créon ?', pts: 1, keys: ['conduire|conduis|à côté', 'secret'],
        model: 'Il doit conduire les gardes dans la pièce d’à côté, où ils resteront au secret jusqu’au retour de Créon.' },
      { q: 'Relevez deux mots ou expressions qui expriment l’ordre dans la scène.', pts: 1, keys: ['interdit|conduis|laissez-moi|renvoyer|t’avais dit|qu’ils restent'],
        model: 'Par exemple : « j’avais interdit », « Laissez-moi seul », « Conduis ces hommes », « Je t’avais dit de ne rien dire ».' },
      { q: '« …elle se débattait comme une diablesse. » a) Quelle figure de style ? b) Renforce-t-elle la fragilité d’Antigone, une atmosphère de calme, l’image de sa force et de sa détermination, ou une atmosphère humoristique ? (0,5 + 0,5)', pts: 1, keys: ['comparaison', 'force|détermination'],
        model: 'a) Une comparaison (« comme une diablesse »). b) Elle renforce l’image de la force et de la détermination d’Antigone.' },
      { q: '« Laissez-moi seul avec elle. » Pourquoi, selon vous, Créon veut-il parler en tête-à-tête avec Antigone ? Répondez en deux ou trois lignes.', pts: 1, keys: ['sauver|étouffer|secret|personne|gardes|nièce|famille|scandale'],
        model: 'Il veut la sauver : sans témoins, il peut étouffer l’affaire, faire disparaître les gardes et la convaincre de renoncer, car elle est sa nièce et la fiancée de son fils.' },
      { q: 'Partagez-vous l’avis de Créon lorsqu’il traite les gardes d’« imbéciles » ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS,
        model: 'Non : les gardes ont fait leur devoir en arrêtant la coupable. Créon les insulte surtout parce qu’ils ont rendu l’affaire publique, alors qu’il voulait la cacher.' }
    ],
    writing: {
      sujet: 'Beaucoup pensent qu’aujourd’hui on ne peut pas échapper au stress et à la tension psychologique, qu’il n’y a aucun moyen de les éviter, et que c’est une fatalité de notre époque. Partagez-vous ce point de vue ? Rédigez un texte argumentatif où vous développez votre point de vue à l’aide d’arguments et d’exemples pertinents.',
      ar: 'يعتقد كثير من الناس أننا اليوم لا نستطيع الإفلات من لحظات التوتر والضغط النفسي، ولا وسيلة لتجنبها، ويعتبرون ذلك قدرا محتوما في عصرنا. هل تشاطر هذا الرأي؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك بحجج وأمثلة وجيهة.',
      grille: GRILLE,
      plan: ['Introduction : le stress est partout (examens, travail, écrans) ; est-ce une fatalité ?',
        'Ce qui est vrai : rythme rapide, pression des résultats, réseaux sociaux.',
        'Mon avis : on peut le réduire (organisation, sommeil, sport, parler, déconnexion).',
        'Conclusion : le stress existe, mais on peut apprendre à le gérer.'],
      model: [
        'Avant un examen, un entretien ou dans une ville bruyante, nous ressentons tous du stress. Certains pensent que c’est une fatalité de notre époque. Je ne partage pas entièrement cet avis.',
        'Il est vrai que la vie moderne est rapide : les élèves ont des programmes chargés, les adultes des objectifs à atteindre, et les téléphones nous dérangent sans arrêt.',
        'Pourtant, on peut réduire le stress. D’abord, en s’organisant : un élève qui révise un peu chaque jour est moins angoissé la veille de l’examen. Ensuite, le sport, le sommeil et les moments sans écran détendent le corps et l’esprit. Enfin, parler de ses inquiétudes à un proche aide beaucoup.',
        'En conclusion, le stress fait partie de la vie, mais ce n’est pas une fatalité : chacun peut apprendre à le gérer.'
      ]
    },
    source: src('draa-tafilalet-2023')
  },

// ------------------------------------------------------------ Laâyoune-Sakia El Hamra 2023 · La Boîte à merveilles
  {
    id: 'reel-lay-2023', type: 'reel', book: 'boite', title: 'Les oreilles de Sidi Mohammed',
    region: 'Laâyoune-Sakia El Hamra', city: 'Laâyoune', year: 2023, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 11, desc: 'Chez Lalla Aïcha, une voisine du rez-de-chaussée menace l’enfant, qui se met à hurler que cette femme veut lui couper les oreilles. Lalla Aïcha et sa mère se penchent à la fenêtre, d’autres voisines accourent : une dispute menace. Salama calme tout le monde : ce n’est qu’un enfant, on ne se querelle pas pour une gaminerie, et elle promet à Sidi Mohammed une corne de gazelle. Il monte fièrement l’escalier, mais le regard sévère de sa mère le foudroie ; Salama lui offre sa protection.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, genre littéraire, date d’écriture, une autre œuvre de l’auteur (0,25 × 4).', pts: 1, keys: BAM.concat(['1954', 'Chapelet d’ambre|Maison de servitude|Jardin des sortilèges|Sefrioui']),
        model: 'La Boîte à merveilles ; roman autobiographique ; 1954 ; autre œuvre d’Ahmed Sefrioui : Le Chapelet d’ambre (ou La Maison de servitude).' },
      { q: 'Pour situer le passage : lequel de ces événements a lieu avant ce texte ? A) Lalla Zoubida reçoit un envoyé de son mari. B) La visite de Salama et ce qu’elle raconte sur Moulay Larbi. C) Une dispute de Lalla Aïcha avec la mère du narrateur. D) Le narrateur se souvient du voyant Si El Arafi.', pts: 1, keys: ['B|Salama|Moulay Larbi'],
        model: 'B : la scène se passe au chapitre 11, juste après l’arrivée de Salama qui annonce le divorce de Moulay Larbi. (L’envoyé du père et la visite à Si El Arafi, au chapitre 10, sont eux aussi antérieurs.)' },
      { q: 'a) Les femmes s’intéressent-elles au hurlement de Sidi Mohammed ? b) Justifiez par une phrase du texte. (0,5 + 0,5)', pts: 1, keys: ['oui', 'voisines|explications|fenêtre|penchée'],
        model: 'a) Oui. b) Lalla Aïcha se penche à la fenêtre, la mère demande des explications, et des voisines sortent de leur pièce pour aider la femme du rez-de-chaussée.' },
      { q: 'Quel sentiment exprime chacune de ces phrases ? « Je montai fièrement l’escalier. » ; « Maman ! Lalla Aïcha ! Cette femme veut me couper les oreilles ! » (0,5 × 2)', pts: 1, keys: ['fierté|orgueil|victoire', 'peur|frayeur|panique|angoisse'],
        model: 'La première exprime la fierté (il se sent vainqueur, protégé par Salama) ; la seconde exprime la peur, la panique.' },
      { q: 'Salama offre sa protection à l’enfant. Pourquoi ?', pts: 1, keys: ['enfant|dispute|calmer|pitié|défendre|regard|mère'],
        model: 'Parce qu’il n’est qu’un enfant qui ne mérite pas qu’on lui en veuille, et pour le protéger du regard furieux de sa mère : elle veut aussi éviter une dispute entre les femmes.' },
      { q: '« Les femmes avaient repris leurs besognes. » Le mot « besognes » signifie : a) travaux, b) discussions, c) explications.', pts: 1, keys: ['travaux|^a'],
        model: 'a) travaux : les femmes reprennent leurs tâches de ménage.' },
      { q: 'Relevez quatre mots du texte qui appartiennent au champ lexical du bruit (0,25 × 4).', pts: 1, keys: ['hurlement|criais|brailler|voix|trépigner|silence'],
        model: 'Par exemple : hurlement, je criais, brailler, trépigner, la voix (et, par contraste, le silence).' },
      { q: '« Il me foudroyait, me réduisait à néant. » a) La figure soulignée est-elle une personnification, une anaphore, une hyperbole ou une antithèse ? b) Elle montre que la mère est : timide, en colère ou calme ? (0,5 + 0,5)', pts: 1, keys: ['hyperbole', 'colère'],
        model: 'a) Une hyperbole : un regard ne foudroie pas, l’image est exagérée. b) Elle montre que la mère est en colère.' },
      { q: '« Il ne serait pas raisonnable qu’une dispute éclatât à cause d’une gaminerie. » Partagez-vous ce point de vue ? Justifiez par deux arguments personnels.', pts: 1, keys: AVIS,
        model: 'Oui : les bêtises d’un enfant sont normales et passagères ; se fâcher entre voisins pour si peu briserait des liens précieux, alors qu’il suffit d’expliquer calmement à l’enfant son erreur.' },
      { q: 'Salama intervient pour éviter une dispute entre la mère du narrateur et les autres femmes. Que pensez-vous de son comportement ? Justifiez.', pts: 1, keys: AVIS.concat(['sage|paix|calme|intelligen|apais']),
        model: 'Je le trouve sage : avec quelques mots et un petit cadeau, elle calme l’enfant, rassure les voisines et ramène la paix dans la maison.' }
    ],
    writing: {
      sujet: 'Beaucoup de jeunes pensent que les adultes (parents, professeurs, proches…) ne les comprennent pas. Partagez-vous ce point de vue ? Développez votre réflexion en l’appuyant sur des arguments pertinents et des exemples précis.',
      ar: 'يعتقد كثير من الشباب أن الكبار (الآباء، الأساتذة، الأقارب...) لا يفهمونهم. هل تشاطر هذا الرأي؟ طوّر تفكيرك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : le « fossé des générations » ; les adultes nous comprennent-ils ?',
        'Ce qui donne raison aux jeunes : époques différentes, écrans, manque de temps pour écouter.',
        'Mais : les adultes ont été jeunes, ils veulent nous protéger ; le dialogue est possible.',
        'Conclusion : la compréhension se construit des deux côtés.'],
      model: [
        'On entend souvent les jeunes dire : « Mes parents ne me comprennent pas. » Ce sentiment est-il juste ? Je pense qu’il est en partie vrai, mais qu’il dépend surtout du dialogue.',
        'D’un côté, les adultes ont grandi dans un autre monde : sans réseaux sociaux, avec d’autres musiques et d’autres rêves. Pris par le travail, ils n’ont pas toujours le temps d’écouter, et un adolescent qui se sent jugé finit par se taire.',
        'De l’autre, les adultes ont eux aussi été jeunes. S’ils interdisent ou conseillent, c’est souvent pour nous protéger de dangers qu’ils connaissent. Un professeur qui insiste sur les révisions veut notre réussite. Quand un jeune explique calmement ce qu’il ressent, il découvre souvent que ses parents comprennent plus qu’il ne le croyait.',
        'En conclusion, l’incompréhension existe, mais elle n’est pas une fatalité : elle disparaît quand chacun fait un pas vers l’autre et prend le temps de parler.'
      ]
    },
    source: src('laayoune-sakia-el-hamra-2023')
  },

// ------------------------------------------------------------ Guelmim-Oued Noun 2023 · Antigone
  {
    id: 'reel-gon-2023', type: 'reel', book: 'antigone', title: 'La vérité sur Polynice',
    region: 'Guelmim-Oued Noun', city: 'Guelmim', year: 2023, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 10, desc: 'Créon parle à Antigone de la « fleur de cotillon » que Polynice lui avait donnée, puis lui révèle qui était vraiment son frère : un jeune fêtard sans cœur, joueur et dépensier, qui a un jour levé la main sur Œdipe parce que celui-ci refusait de payer ses dettes de jeu. Antigone nie, supplie, puis avoue tout bas qu’elle n’a plus revu son frère après cette dispute. Créon raconte que Polynice a rejoint l’armée d’Argos et payé des tueurs contre son père, puis dénonce les funérailles grandioses d’Étéocle : lui aussi avait voulu vendre Thèbes.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : œuvre, auteur, genre littéraire, siècle (0,25 × 4).', pts: 1, keys: AN.concat(['XX|20']),
        model: 'Antigone ; Jean Anouilh ; tragédie moderne ; XXe siècle (1944).' },
      { q: 'a) Situez le texte par rapport à ce qui précède : Créon dit à Antigone que ses frères la méprisaient, ou Créon lui révèle la vraie histoire de ses deux frères ? b) La « fleur de cotillon » lui avait été offerte par Hémon, Polynice ou la Nourrice ? (0,5 + 0,5)', pts: 1, keys: ['vraie histoire|dévoile|révèle', 'Polynice'],
        model: 'a) Créon dévoile à Antigone la vraie histoire de ses deux frères. b) Par Polynice.' },
      { q: '« Sais-tu qui était ton frère ? » a) De quel frère s’agit-il ? b) Est-il présenté de façon valorisante ou dévalorisante ? Justifiez par un indice du texte. (0,5 + 0,25 × 2)', pts: 1, keys: ['Polynice', 'dévalorisant|péjoratif|négati', 'fêtard|brute|imbécile|carnassier|sans âme'],
        model: 'a) De Polynice. b) De façon dévalorisante : Créon le traite de « petit fêtard imbécile », de « petite brute ».' },
      { q: 'Pourquoi Polynice a-t-il insulté et frappé son père ?', pts: 1, keys: ['refus|argent|somme|jeu|perdu'],
        model: 'Parce qu’Œdipe refusait de lui donner une grosse somme d’argent qu’il avait perdue au jeu.' },
      { q: 'Vrai ou faux ? Justifiez par le texte. a) Œdipe a réagi violemment au coup de son fils. b) Après leur dispute, Œdipe a fait emprisonner Polynice. (0,25 × 4)', pts: 1, keys: ['faux', 'pleurait|saignait|tête dans ses mains|juger|armée|argienne'],
        model: 'a) Faux : il est resté assis, la tête dans les mains, le nez en sang, et il pleurait. b) Faux : il n’a pas voulu le faire juger, et Polynice est parti s’engager dans l’armée d’Argos.' },
      { q: 'Relisez la dernière réplique de Créon : comment a-t-il su que Polynice voulait assassiner son père ?', pts: 1, keys: ['tueurs|attentats|avouer|argent'],
        model: 'Par les tueurs arrêtés après les attentats contre Œdipe : ils finissaient toujours par avouer qu’ils avaient été payés par Polynice.' },
      { q: 'Les deux didascalies du texte (« supplie presque maintenant », « sourdement ») montrent-elles qu’Antigone devient faible ou forte après avoir découvert la réalité amère de son frère ?', pts: 1, keys: ['faible'],
        model: 'Elle devient faible : elle supplie, puis avoue à voix basse ; la vérité l’ébranle.' },
      { q: '« Un petit fêtard imbécile » : est-ce une personnification, une hyperbole ou une périphrase ?', pts: 1, keys: ['périphrase'],
        model: 'Une périphrase : Créon désigne Polynice sans le nommer, par une expression qui le rabaisse.' },
      { q: 'Le mauvais comportement de Polynice envers son père est-il acceptable ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Non : rien ne justifie de frapper son père, qui l’a élevé et qu’il doit respecter ; un refus d’argent se discute, il ne se règle pas par la violence.' },
      { q: 'Certaines personnes sont prêtes à mentir pour arriver à leurs objectifs. Qu’en pensez-vous ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Je pense que c’est une erreur : un succès bâti sur le mensonge est fragile, car le jour où la vérité éclate, on perd la confiance des autres.' }
    ],
    writing: {
      sujet: 'Certains adolescents veulent quitter la maison familiale en pensant que c’est la bonne solution pour échapper aux problèmes. Rédigez un texte argumentatif où vous exprimez votre point de vue en l’appuyant sur des arguments pertinents et des exemples précis.',
      ar: 'يريد بعض المراهقين مغادرة بيت الأسرة ظنا منهم أن ذلك هو الحل الأمثل للهروب من المشاكل. اكتب نصا حجاجيا تعبر فيه عن وجهة نظرك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : des conflits en famille ; partir est-il une solution ?',
        'Pourquoi certains y pensent : disputes, sentiment de ne pas être compris, envie de liberté.',
        'Mon avis : fuir ne règle rien (dangers de la rue, études abandonnées, solitude) ; mieux vaut le dialogue et l’aide d’un adulte de confiance.',
        'Conclusion : affronter les problèmes plutôt que les fuir.'],
      model: [
        'À l’adolescence, les disputes avec les parents sont fréquentes, et certains jeunes rêvent de partir. Mais quitter la maison est-il vraiment la solution ? Je ne le pense pas.',
        'On comprend ce désir : un adolescent qui se sent incompris ou trop contrôlé croit qu’ailleurs il sera libre et heureux.',
        'Pourtant, fuir ne fait que déplacer les problèmes. Sans argent ni diplôme, un jeune seul est exposé aux dangers de la rue et aux mauvaises rencontres ; il abandonne souvent ses études. De plus, il se coupe des personnes qui l’aiment le plus. Il vaut mieux parler : un parent, un oncle, un professeur ou un conseiller peut aider à renouer le dialogue.',
        'En conclusion, partir n’est qu’une fausse solution : c’est en affrontant ses difficultés, avec l’aide des autres, qu’on les dépasse.'
      ]
    },
    source: src('guelmim-oued-noun-2023')
  },

// ------------------------------------------------------------ Casablanca-Settat 2023 · Le Dernier Jour
  {
    id: 'reel-cs-2023', type: 'reel', book: 'dernier-jour', title: 'Le journal de mes souffrances',
    region: 'Casablanca-Settat', city: 'Casablanca', year: 2023, session: 'Session normale (juin)', filiere: 'Filières scientifiques, techniques, économiques et arts appliqués',
    extrait: { chapter: 6, desc: 'À Bicêtre, le condamné décide d’écrire le journal de ses souffrances : décrire ses angoisses l’aidera à moins souffrir, et ces pages pourront peut-être faire réfléchir ceux qui condamnent, qui ne voient que la chute du couteau et ignorent la torture morale du condamné.',
      texte: [
        "Certes, la matière est riche ; et, si abrégée que soit ma vie, il y aura bien encore dans les angoisses, dans les terreurs, dans les tortures qui la rempliront, de cette heure à la dernière, de quoi user cette plume et tarir cet encrier. — D’ailleurs ces angoisses, le seul moyen d’en moins souffrir, c’est de les observer, et les peindre m’en distraira.",
        "Et puis, ce que j’écrirai ainsi ne sera peut-être pas inutile. Ce journal de mes souffrances, heure par heure, minute par minute, supplice par supplice, si j’ai la force de le mener jusqu’au moment où il me sera physiquement impossible de continuer, cette histoire, nécessairement inachevée, mais aussi complète que possible, de mes sensations, ne portera-t-elle point avec elle un grand et profond enseignement ? N’y aurait-il pas dans ce procès-verbal de la pensée agonisante, dans cette progression toujours croissante de douleurs, dans cette espèce d’autopsie intellectuelle d’un condamné, plus d’une leçon pour ceux qui condamnent ? Peut-être cette lecture leur rendra-t-elle la main moins légère, quand il s’agira quelque autre fois de jeter une tête qui pense, une tête d’homme, dans ce qu’ils appellent la balance de la justice ? Peut-être n’ont-ils jamais réfléchi, les malheureux, à cette lente succession de tortures que renferme la formule expéditive d’un arrêt de mort ? Se sont-ils jamais seulement arrêtés à cette idée poignante que dans l’homme qu’ils retranchent il y a une intelligence, une intelligence qui avait compté sur la vie, une âme qui ne s’est point disposée pour la mort ? Non. Ils ne voient dans tout cela que la chute verticale d’un couteau triangulaire, et pensent sans doute que, pour le condamné, il n’y a rien avant, rien après.",
        "Ces feuilles les détromperont. Publiées peut-être un jour, elles arrêteront quelques moments leur esprit sur les souffrances de l’esprit ; car ce sont celles-là qu’ils ne soupçonnent pas. Ils sont triomphants de pouvoir tuer sans presque faire souffrir le corps. Eh ! c’est bien de cela qu’il s’agit ! Qu’est-ce que la douleur physique près de la douleur morale ! Horreur et pitié, des lois faites ainsi ! Un jour viendra, et peut-être ces Mémoires, derniers confidents d’un misérable, y auront-ils contribué...",
        "À moins qu’après ma mort le vent ne joue dans le préau avec ces morceaux de papier souillés de boue, ou qu’ils n’aillent pourrir à la pluie, collés en étoiles à la vitre cassée d’un guichetier."
      ] },
    questions: [
      { q: 'Recopiez et complétez le tableau : auteur, titre de l’œuvre, genre littéraire, siècle (0,25 × 4).', pts: 1, keys: DJ.concat(['XIX|19']),
        model: 'Victor Hugo ; Le Dernier Jour d’un condamné ; roman à thèse ; XIXe siècle (1829).' },
      { q: 'Pour situer le passage : où se trouvait le condamné juste avant d’être à Bicêtre ? a) au tribunal, b) à l’Hôtel de Ville, c) place de Grève, d) chez lui.', pts: 1, keys: ['tribunal|^a'],
        model: 'a) Au tribunal (le Palais de Justice), où il a été condamné à mort, avant d’être transféré à Bicêtre.' },
      { q: 'Le narrateur croit-il vraiment à l’utilité de ce qu’il écrit ? Justifiez en relevant un indice du texte. (0,5 × 2)', pts: 1, keys: ['oui|espère|peut-être|doute', 'inutile|enseignement|leçon|détromperont|contribué'],
        model: 'Il l’espère, sans en être sûr : « ce que j’écrirai ainsi ne sera peut-être pas inutile » ; « ces feuilles les détromperont ». Le « peut-être » montre un espoir mêlé de doute.' },
      { q: 'Vrai ou faux : parmi les thèmes de ce passage, on trouve… a) la souffrance morale du condamné ; b) l’autopsie qu’on a fait subir au condamné ; c) un projet de lecture pour le condamné ; d) la force de l’écriture pour changer les pratiques judiciaires. (0,25 × 4)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : « autopsie intellectuelle » est une image, il analyse sa propre pensée. c) Faux : ce sont les juges qui doivent le lire. d) Vrai.' },
      { q: 'Que cherche à exprimer le narrateur par « peut-être », répété cinq fois dans le texte ?', pts: 1, keys: ['doute|incertitude|espoir|hésit'],
        model: 'Le doute : il espère que son journal sera utile et changera les juges, mais il n’en est pas sûr. C’est un espoir fragile.' },
      { q: 'Quel effet le narrateur attend-il de son « journal des souffrances » ?', pts: 1, keys: ['juges|condamnent|main moins légère|réfléchir|peine de mort|justice'],
        model: 'Il veut que ceux qui condamnent, en le lisant, comprennent la torture morale du condamné et aient « la main moins légère » : qu’ils hésitent à condamner à mort.' },
      { q: 'Relevez dans le texte quatre mots du champ lexical de l’écriture (0,25 × 4).', pts: 1, keys: ['plume|encrier|écrirai|journal|feuilles|procès-verbal|mémoires|papier|lecture'],
        model: 'Par exemple : plume, encrier, journal, feuilles, procès-verbal, mémoires, morceaux de papier.' },
      { q: '« Ces feuilles les détromperont. » a) Quelle figure de style ? b) Quel est l’effet recherché ? (0,5 × 2)', pts: 1, keys: ['personnification', 'pouvoir|force|convaincre|écriture'],
        model: 'a) Une personnification : les feuilles agissent comme une personne qui ouvre les yeux des juges. b) Elle donne à l’écriture le pouvoir de convaincre et de changer les esprits.' },
      { q: 'Ce passage vous amène-t-il à sympathiser avec le condamné à mort ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Oui : il souffre seul, sans espoir, et il décrit sa douleur avec sincérité ; on oublie son crime et on voit d’abord un homme qui a peur.' },
      { q: 'Partagez-vous la conviction du narrateur que la douleur physique n’est rien à côté de la douleur morale ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Oui : une blessure du corps guérit ou s’oublie, alors que l’attente, l’angoisse et la peur de la mort torturent l’esprit à chaque instant, pendant des semaines.' }
    ],
    writing: {
      sujet: 'Dans Le Dernier Jour d’un condamné, Victor Hugo fait de l’écriture un moyen de changer les mentalités sur la peine de mort. Croyez-vous que l’écriture, comme moyen d’expression (romans, journaux, revues, réseaux sociaux…), soit capable de changer les personnes et les sociétés ? Développez votre réflexion dans un texte argumentatif, avec des exemples tirés de votre expérience, de votre entourage et de vos lectures.',
      ar: 'في «اليوم الأخير لمحكوم بالإعدام» يجعل فيكتور هوغو من الكتابة وسيلة لتغيير العقليات حول عقوبة الإعدام. هل تعتقد أن الكتابة، بوصفها وسيلة للتعبير (روايات، جرائد، مجلات، شبكات التواصل...)، قادرة على تغيير الأشخاص والمجتمعات؟ طوّر تفكيرك في نص حجاجي مع أمثلة من تجربتك ومحيطك وقراءاتك.',
      grille: 'Respect de la consigne 1 pt · Texte argumentatif cohérent et bien structuré 4 pts · Langue (vocabulaire, syntaxe, orthographe, conjugaison, ponctuation) 5 pts',
      plan: ['Introduction : Hugo écrit pour abolir la peine de mort ; un texte peut-il changer le monde ?',
        'Oui : les livres font réfléchir et émeuvent (Hugo, Zola), la presse dénonce, les réseaux mobilisent vite.',
        'Limites : fausses nouvelles, lecteurs indifférents ; l’écriture a besoin d’actes pour aboutir.',
        'Conclusion : l’écriture ne change pas tout seule, mais elle prépare les changements.'],
      model: [
        'Victor Hugo a écrit Le Dernier Jour d’un condamné pour faire reculer la peine de mort. Mais un texte a-t-il vraiment le pouvoir de transformer les hommes et les sociétés ? Je le crois.',
        'D’abord, la lecture fait réfléchir : en vivant de l’intérieur l’angoisse du condamné, le lecteur comprend ce qu’il n’avait jamais imaginé. Ensuite, la presse informe et dénonce les injustices : une enquête de journal peut faire changer une loi. Enfin, aujourd’hui, une publication sur les réseaux sociaux peut mobiliser des milliers de personnes pour une cause, comme les campagnes de solidarité après un séisme.',
        'Certes, l’écriture a ses limites : les fausses nouvelles circulent vite et beaucoup de gens lisent sans changer d’avis. Il faut que d’autres actes suivent les mots.',
        'En conclusion, l’écriture ne change pas le monde à elle seule, mais elle ouvre les yeux et prépare les changements : la peine de mort a d’ailleurs été abolie en France en 1981.'
      ]
    },
    source: src('casablanca-settat-2023')
  },

// ------------------------------------------------------------ Béni Mellal-Khénifra 2023 · Le Dernier Jour
  {
    id: 'reel-bmk-2023', type: 'reel', book: 'dernier-jour', title: 'Une leçon pour ceux qui condamnent',
    region: 'Béni Mellal-Khénifra', city: 'Béni Mellal', year: 2023, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques et techniques',
    extrait: { chapter: 6, desc: 'À Bicêtre, le condamné espère que le journal de ses souffrances, même inachevé, sera une leçon pour ceux qui condamnent : ils ne pensent qu’à la chute du couteau, sans imaginer la torture morale d’un homme qui va mourir.',
      texte: [
        "Et puis, ce que j’écrirai ainsi ne sera peut-être pas inutile. Ce journal de mes souffrances, heure par heure, minute par minute, supplice par supplice, si j’ai la force de le mener jusqu’au moment où il me sera physiquement impossible de continuer, cette histoire, nécessairement inachevée, mais aussi complète que possible, de mes sensations, ne portera-t-elle point avec elle un grand et profond enseignement ? N’y aurait-il pas dans ce procès-verbal de la pensée agonisante, dans cette progression toujours croissante de douleurs, dans cette espèce d’autopsie intellectuelle d’un condamné, plus d’une leçon pour ceux qui condamnent ? Peut-être cette lecture leur rendra-t-elle la main moins légère, quand il s’agira quelque autre fois de jeter une tête qui pense, une tête d’homme, dans ce qu’ils appellent la balance de la justice ? Peut-être n’ont-ils jamais réfléchi, les malheureux, à cette lente succession de tortures que renferme la formule expéditive d’un arrêt de mort ? Se sont-ils jamais seulement arrêtés à cette idée poignante que dans l’homme qu’ils retranchent il y a une intelligence, une intelligence qui avait compté sur la vie, une âme qui ne s’est point disposée pour la mort ? Non. Ils ne voient dans tout cela que la chute verticale d’un couteau triangulaire, et pensent sans doute que, pour le condamné, il n’y a rien avant, rien après.",
        "Ces feuilles les détromperont. Publiées peut-être un jour, elles arrêteront quelques moments leur esprit sur les souffrances de l’esprit ; car ce sont celles-là qu’ils ne soupçonnent pas. Ils sont triomphants de pouvoir tuer sans presque faire souffrir le corps. Eh ! c’est bien de cela qu’il s’agit ! Qu’est-ce que la douleur physique près de la douleur morale ! Horreur et pitié, des lois faites ainsi ! Un jour viendra, et peut-être ces Mémoires, derniers confidents d’un misérable, y auront-ils contribué..."
      ] },
    questions: [
      { q: 'Recopiez et complétez le tableau : nom de l’auteur, œuvre, genre littéraire, autre œuvre du même auteur.', pts: 1, keys: DJ.concat(['Misérables|Notre-Dame|Claude Gueux|Contemplations|Hernani|Ruy Blas']),
        model: 'Victor Hugo ; Le Dernier Jour d’un condamné ; roman à thèse ; autre œuvre : Les Misérables (ou Claude Gueux, Notre-Dame de Paris).' },
      { q: 'D’après votre lecture de l’œuvre : a) Qui est le narrateur ? b) Où se trouve-t-il ? (0,5 + 0,5)', pts: 1, keys: ['condamné', 'Bicêtre|cachot|cellule|prison'],
        model: 'a) Le condamné à mort lui-même, qui écrit son journal. b) Dans son cachot de la prison de Bicêtre.' },
      { q: 'a) Que décide le narrateur d’écrire ? b) Par cet écrit, cherche-t-il à insister sur le bien-être du condamné ou à rendre compte de sa douleur ? (0,5 + 0,5)', pts: 1, keys: ['journal|souffrances|sensations', 'douleur'],
        model: 'a) Le journal de ses souffrances, heure par heure. b) À rendre compte de la douleur du condamné.' },
      { q: 'Du début à « …inachevée » : le narrateur avoue que son écrit sera forcément incomplet. a) Relevez l’expression qui le montre. b) Cette idée met-elle l’accent sur l’incapacité physique du narrateur ou sur sa force physique ? (0,5 + 0,5)', pts: 1, keys: ['nécessairement inachevée|physiquement impossible', 'incapacité'],
        model: 'a) « cette histoire, nécessairement inachevée » (il écrira jusqu’à ce que cela lui soit « physiquement impossible »). b) Sur son incapacité physique : la mort l’arrêtera.' },
      { q: 'a) Relevez deux mots ou expressions du champ lexical de la souffrance. b) La tonalité visée est-elle pathétique, comique ou lyrique ? (0,5 + 0,5)', pts: 1, keys: ['souffrance|supplice|douleur|torture|agonisante', 'pathétique'],
        model: 'a) Par exemple : souffrances, supplice, douleurs, tortures. b) Pathétique : il veut émouvoir le lecteur.' },
      { q: 'a) Qui le narrateur désigne-t-il par « ceux qui condamnent » ? b) Cette expression montre-t-elle du respect ou de l’indignation ? (0,5 + 0,5)', pts: 1, keys: ['juges|magistrats|justice', 'indignation'],
        model: 'a) Les juges et les jurés, ceux qui prononcent les peines de mort. b) De l’indignation.' },
      { q: 'De « Peut-être n’ont-ils… » à « …il y a une intelligence. » a) Relevez le mot qui qualifie ceux qui condamnent. b) Le narrateur porte-t-il un jugement favorable ou défavorable ? (0,5 + 0,5)', pts: 1, keys: ['malheureux', 'défavorable'],
        model: 'a) « les malheureux ». b) Un jugement défavorable : ils n’ont jamais réfléchi à ce qu’ils font.' },
      { q: '« Ce journal de mes souffrances, heure par heure, minute par minute, supplice par supplice… » a) Est-ce une gradation, une personnification ou une comparaison ? b) L’effet : exprimer l’indifférence, ou souligner le poids du temps et l’ampleur de la douleur ? (0,5 + 0,5)', pts: 1, keys: ['gradation', 'temps|ampleur|douleur'],
        model: 'a) Une gradation. b) Elle souligne le poids du temps et l’ampleur de la douleur.' },
      { q: 'Le narrateur espère que son texte aidera à changer les procédures judiciaires (lois et décisions de justice). Partagez-vous son espoir ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Oui : un témoignage qui fait sentir la souffrance d’un condamné peut toucher les juges et les législateurs ; l’histoire montre que les livres ont aidé à abolir la peine de mort.' },
      { q: 'Dans cet extrait, le narrateur critique la cruauté de la guillotine. Qu’en pensez-vous ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Je suis d’accord : la guillotine supprime une vie de façon irréversible, et la justice doit punir sans devenir aussi cruelle que le crime.' }
    ],
    writing: {
      sujet: 'Dans l’œuvre d’où est tiré ce texte, le narrateur affirme que la souffrance morale d’un condamné à mort (attente, angoisse, privations…) est plus pénible que la souffrance physique. Partagez-vous cette idée ? Rédigez un texte où vous donnez votre point de vue en l’appuyant sur des arguments et des exemples pertinents.',
      ar: 'يؤكد السارد في المؤلف الذي استخرج منه هذا النص أن المعاناة النفسية للمحكوم بالإعدام (الانتظار، القلق، الحرمان...) أشد وأقسى من المعاناة الجسدية. هل تشاطر هذه الفكرة؟ اكتب نصا تعبر فيه عن وجهة نظرك معتمدا على حجج وأمثلة وجيهة.',
      grille: GRILLE,
      plan: ['Introduction : pour Hugo, le pire n’est pas le couteau mais l’attente.',
        'La souffrance morale dure : attente, peur, solitude, souvenirs (la fille du condamné).',
        'La douleur physique peut être terrible, mais elle passe ou se soigne.',
        'Conclusion : je partage cette idée, la torture de l’esprit est la plus cruelle.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, Hugo montre que le condamné souffre surtout dans sa tête, bien avant l’échafaud. La souffrance morale est-elle vraiment plus dure que la douleur du corps ? Je le pense.',
        'D’abord, la souffrance morale ne s’arrête jamais : le condamné compte les heures, rêve de la guillotine et se réveille avec la même idée fixe. Ensuite, elle est faite de solitude et de regrets : penser à sa fille qui ne le reconnaît plus lui fait plus mal que n’importe quelle blessure.',
        'Bien sûr, la douleur physique peut être violente. Mais on la soigne, on la soulage, et elle finit par passer. Un élève blessé au sport oublie vite sa douleur, alors qu’une angoisse ou une humiliation peut rester des années.',
        'En conclusion, je partage l’idée de Hugo : la torture de l’esprit est la plus cruelle, et c’est pourquoi la peine de mort punit bien plus qu’on ne le croit.'
      ]
    },
    source: src('beni-mellal-khenifra-2023')
  },

// ------------------------------------------------------------ Souss-Massa 2023 · Le Dernier Jour
  {
    id: 'reel-sm-2023', type: 'reel', book: 'dernier-jour', title: 'Ma belle enfance ! Ma belle jeunesse !',
    region: 'Souss-Massa', city: 'Agadir', year: 2023, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 34, desc: 'À quelques heures de l’exécution, le condamné se recueille dans ses souvenirs : il retrouve son crime avec horreur, voudrait se repentir davantage, revoit son enfance et sa jeunesse heureuses, désormais séparées du présent par une « rivière de sang », et affirme qu’il n’était pas un homme méchant.',
      texte: [
        "Une heure vient de sonner. Je ne sais laquelle : j’entends mal le marteau de l’horloge. Il me semble que j’ai un bruit d’orgue dans les oreilles ; ce sont mes dernières pensées qui bourdonnent.",
        "À ce moment suprême où je me recueille dans mes souvenirs, j’y retrouve mon crime avec horreur ; mais je voudrais me repentir davantage encore. J’avais plus de remords avant ma condamnation ; depuis, il semble qu’il n’y ait plus de place que pour les pensées de mort. Pourtant, je voudrais bien me repentir beaucoup.",
        "Quand j’ai rêvé une minute à ce qu’il y a de passé dans ma vie, et que j’en reviens au coup de hache qui doit la terminer tout à l’heure, je frissonne comme d’une chose nouvelle. Ma belle enfance ! ma belle jeunesse ! étoffe dorée dont l’extrémité est sanglante. Entre alors et à présent il y a une rivière de sang ; le sang de l’autre et le mien.",
        "Si on lit un jour mon histoire, après tant d’années d’innocence et de bonheur, on ne voudra pas croire à cette année exécrable, qui s’ouvre par un crime et se clôt par un supplice ; elle aura l’air dépareillée.",
        "Et pourtant, misérables lois et misérables hommes, je n’étais pas un méchant !",
        "Oh ! mourir dans quelques heures, et penser qu’il y a un an, à pareil jour, j’étais libre et pur, que je faisais mes promenades d’automne, que j’errais sous les arbres, et que je marchais dans les feuilles !"
      ] },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre littéraire, thèse défendue (0,25 × 4).', pts: 1, keys: DJ.concat(['peine de mort|abolition']),
        model: 'Le Dernier Jour d’un condamné ; Victor Hugo ; roman à thèse ; la thèse : l’abolition de la peine de mort.' },
      { q: 'Classez dans l’ordre chronologique : a) transfert à la Conciergerie ; b) crime et procès ; c) trajet vers la place de Grève puis installation à l’Hôtel de Ville ; d) séjour de six semaines à Bicêtre.', pts: 1, keys: ['b.{0,6}d.{0,6}a.{0,6}c'],
        model: 'b – d – a – c : le crime et le procès, les six semaines à Bicêtre, le transfert à la Conciergerie, puis le trajet vers la Grève et l’attente à l’Hôtel de Ville.' },
      { q: 'Montrez par une phrase du texte que l’exécution du condamné est très proche.', pts: 1, keys: ['quelques heures|tout à l’heure|coup de hache'],
        model: '« Oh ! mourir dans quelques heures… » ou « le coup de hache qui doit la terminer tout à l’heure ».' },
      { q: 'Le narrateur a été condamné pour : a) un vol, b) un viol, c) un meurtre ? Choisissez et justifiez par un indice du texte. (0,5 × 2)', pts: 1, keys: ['meurtre|^c', 'sang'],
        model: 'c) Un meurtre : « il y a une rivière de sang, le sang de l’autre et le mien ».' },
      { q: 'Vrai ou faux ? a) Il est une heure de l’après-midi quand le texte est écrit. b) Le condamné n’a jamais regretté son crime. c) Ceux qui liront son histoire trouveront étrange qu’il soit devenu criminel. d) Avant le crime, il menait une vie très heureuse. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : une heure sonne, mais il ne sait pas laquelle. b) Faux : il retrouve son crime « avec horreur » et voudrait se repentir. c) Vrai : on ne voudra pas croire à cette année « exécrable » après tant d’innocence. d) Vrai : « tant d’années d’innocence et de bonheur ».' },
      { q: 'L’argument principal par lequel le narrateur veut montrer qu’il ne mérite pas la mort, c’est qu’il était autrefois : a) beau, b) bon, c) heureux, d) libre ?', pts: 1, keys: ['bon|méchant|^b'],
        model: 'b) bon : « je n’étais pas un homme méchant ! »' },
      { q: 'Le narrateur évoque son passé avec une tonalité : a) tragique, b) pathétique, c) lyrique, d) ironique ?', pts: 1, keys: ['lyrique|pathétique'],
        model: 'Lyrique : il exprime avec émotion la nostalgie de son enfance (« Ma belle enfance ! Ma belle jeunesse ! »), ce qui rend aussi le passage pathétique.' },
      { q: 'Quelle figure de style reconnaissez-vous dans « Étoffe dorée dont l’extrémité est sanglante » ?', pts: 1, keys: ['métaphore'],
        model: 'Une métaphore : sa vie est comparée, sans outil de comparaison, à une étoffe dorée (le bonheur passé) qui finit tachée de sang (le crime et l’échafaud).' },
      { q: 'Quel sentiment le personnage vous inspire-t-il : la pitié, le dégoût, l’indifférence… ? Justifiez votre opinion. (0,5 × 2)', pts: 1, keys: AVIS.concat(['pitié|dégoût|indifférence']),
        model: 'De la pitié : il regrette sincèrement son crime, il a peur et pense à son passé innocent ; on voit un homme qui souffre plus qu’un criminel.' },
      { q: 'Le remords ou le regret d’un criminel efface-t-il le mal causé à la victime et à la société ? Justifiez votre opinion. (0,5 × 2)', pts: 1, keys: AVIS,
        model: 'Non : le regret ne rend pas la vie à la victime ni la paix à sa famille. Mais il montre que le criminel peut changer, ce qui est un argument contre la peine de mort.' }
    ],
    writing: {
      sujet: 'Choisissez un seul sujet. Sujet 1 : Beaucoup de victimes d’agressions (vol, violence…) ne vont pas à la police pour porter plainte. Que pensez-vous de ce comportement ? Rédigez un texte argumentatif où vous défendez votre point de vue avec des arguments et des exemples précis. Sujet 2 : Si vous êtes victime d’une injustice de la part d’un proche, à qui allez-vous vous confier pour être soutenu(e) ? Dites-le et expliquez pourquoi en deux ou trois arguments développés et illustrés d’exemples.',
      ar: 'اختر موضوعا واحدا. الموضوع 1: كثير من ضحايا الاعتداءات (السرقة، العنف...) لا يلجؤون إلى الشرطة لتقديم شكاية. ما رأيك في هذا السلوك؟ اكتب نصا حجاجيا تدافع فيه عن وجهة نظرك بحجج وأمثلة دقيقة. الموضوع 2: إذا كنت ضحية ظلم من أحد أقاربك، فلمن ستلجأ لتبوح له ويساندك؟ قل ذلك وبيّن السبب في حجتين أو ثلاث مدعمة بالأمثلة.',
      grille: GRILLE,
      plan: ['Introduction (sujet 1) : beaucoup de victimes se taisent ; pourquoi, et ont-elles raison ?',
        'Ce qui les retient : peur des représailles, honte, regard des autres, doute sur l’efficacité.',
        'Mon avis : porter plainte protège la victime et les autres, fait respecter la loi.',
        'Conclusion : briser le silence, avec le soutien de la famille et des associations.'],
      model: [
        'Après un vol ou une agression, beaucoup de victimes préfèrent se taire. Ce silence se comprend, mais je pense qu’il est une erreur.',
        'Les victimes ont souvent peur : peur que l’agresseur se venge, honte de ce qui leur est arrivé, crainte du regard des voisins. D’autres pensent que la plainte ne servira à rien.',
        'Pourtant, porter plainte est essentiel. D’abord, cela permet à la justice d’arrêter l’agresseur avant qu’il ne fasse d’autres victimes. Ensuite, la victime est reconnue et peut être aidée et indemnisée. Enfin, une société où l’on dénonce les violences est une société où les agresseurs ne se sentent plus protégés par le silence.',
        'En conclusion, il faut encourager les victimes à parler : la famille, l’école et les associations doivent les accompagner pour que la peur change de camp.'
      ]
    },
    source: src('souss-massa-2023')
  },

// ------------------------------------------------------------ Tanger-Tétouan-Al Hoceïma 2023 · Antigone
  {
    id: 'reel-tta-2023', type: 'reel', book: 'antigone', title: 'Créon serre le bras d’Antigone',
    region: 'Tanger-Tétouan-Al Hoceïma', city: 'Tétouan', year: 2023, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques et techniques',
    extrait: { chapter: 9, desc: 'Seul avec Antigone, Créon lui serre le bras : un tyran ordinaire l’aurait déjà fait torturer, mais lui hésite, et elle en profite pour le narguer. Il lui rappelle qu’il est son oncle et qu’il se donne de la peine pour l’empêcher de mourir. Puis il la lâche et explique pourquoi le corps de Polynice doit pourrir au soleil pendant un mois : l’odeur le dégoûte lui aussi, mais il faut que tout Thèbes la sente pour que le peuple comprenne. Antigone lui répond qu’il est odieux.' },
    questions: [
      { q: 'Pour identifier l’auteur et son œuvre, complétez le tableau : auteur, titre, genre littéraire, date d’écriture (0,25 × 4).', pts: 1, keys: AN.concat(['194[24]']),
        model: 'Jean Anouilh ; Antigone ; tragédie moderne ; écrite en 1942, jouée en 1944.' },
      { q: 'Pour situer le passage, vrai ou faux ? a) Antigone a été arrêtée lors de sa première tentative d’enterrement. b) Créon veut faire disparaître les gardes pour étouffer l’affaire. (0,5 + 0,5)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : elle a été arrêtée la seconde fois, en plein jour. b) Vrai : il veut faire taire les gardes pour que personne ne sache.' },
      { q: 'Dans sa première réplique, de quoi Créon menace-t-il Antigone ? Donnez deux menaces. (0,5 × 2)', pts: 1, keys: ['langue', 'tenailles|membres|trou'],
        model: 'Un tyran lui aurait déjà fait arracher la langue, tirer les membres aux tenailles, ou l’aurait jetée dans un trou.' },
      { q: 'Que reproche Créon à Antigone ?', pts: 1, keys: ['nargue|attaque|profite|insolen|provoqu'],
        model: 'Il lui reproche de profiter de sa faiblesse : elle sait qu’il hésite et qu’il l’écoute au lieu d’appeler ses soldats, alors elle le nargue et l’attaque.' },
      { q: 'Relevez deux énoncés qui montrent que Créon veut sauver Antigone. (0,5 × 2)', pts: 1, keys: ['empêcher de mourir|te sauver|laisser mourir'],
        model: '« se donner toute cette peine pour essayer de t’empêcher de mourir » ; « je vais tout de même perdre le temps qu’il faudra et te sauver » (ou « Je ne veux pas te laisser mourir »).' },
      { q: 'Pour quelle raison Créon ne voulait-il pas enterrer le cadavre de Polynice ?', pts: 1, keys: ['exemple|comprennent|peuple|brutes|traître|leçon'],
        model: 'Pour faire un exemple : le peuple de Thèbes, qu’il appelle « les brutes », doit sentir l’odeur du cadavre du traître pendant un mois pour comprendre ce qui arrive à ceux qui trahissent la cité.' },
      { q: '« Il y a du pain sur la planche. » Cette phrase signifie : une tâche complexe et difficile ; une tâche unique et difficile ; une tâche ennuyeuse et inutile ?', pts: 1, keys: ['complexe'],
        model: 'Une tâche complexe et difficile : après une révolution ratée, le roi a beaucoup de travail.' },
      { q: '« Cela me soulève le cœur. » La figure est-elle une anaphore, une antithèse ou une hyperbole ?', pts: 1, keys: ['hyperbole'],
        model: 'Une hyperbole : l’expression exagère le dégoût que lui donne l’odeur du cadavre.' },
      { q: 'Antigone insulte son oncle en le traitant d’« odieux ». Approuvez-vous ce geste ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Je comprends sa colère, car laisser pourrir le corps d’un frère est cruel ; mais l’insulte n’aide pas : elle pouvait dire son refus avec respect envers son oncle et son roi.' },
      { q: 'Créon reconnaît que les relations entre les membres de sa famille ne sont pas tendres. Trouvez-vous cela normal ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Ce n’est pas normal, car une famille devrait être un lieu d’affection ; mais dans une famille royale, le pouvoir, l’orgueil et les guerres (Étéocle contre Polynice) brisent souvent ces liens.' }
    ],
    writing: {
      sujet: 'Obsédées et aveuglées par la richesse, la célébrité et le pouvoir, certaines personnes renoncent facilement aux principes et aux valeurs auxquels elles ont toujours cru. Qu’en pensez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue avec des arguments pertinents et des exemples précis.',
      ar: 'بعض الأشخاص، وقد أعماهم الهوس بالثروة والشهرة والسلطة، يتخلون بسهولة عن المبادئ والقيم التي طالما آمنوا بها. ما رأيك؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك بحجج وجيهة وأمثلة دقيقة.',
      grille: 'Discours 5 pts (conformité à la consigne 1, cohérence de l’argumentation 2, structure 2) · Langue 5 pts (syntaxe, vocabulaire, orthographe, conjugaison, ponctuation : 1 pt chacun)',
      plan: ['Introduction : argent, gloire et pouvoir attirent ; faut-il leur sacrifier ses valeurs ?',
        'Le constat : corruption, mensonge, trahison d’amis pour réussir (exemples de l’actualité, Créon qui sacrifie sa famille).',
        'Mon avis : une réussite sans valeurs est fragile et vide ; on peut réussir honnêtement.',
        'Conclusion : rester fidèle à ses principes est la vraie richesse.'],
      model: [
        'La richesse, la célébrité et le pouvoir font rêver beaucoup de gens. Mais certains, pour les obtenir, oublient l’honnêteté et la fidélité qu’ils défendaient. Je pense que c’est une grave erreur.',
        'Il est vrai que la tentation est forte : un fonctionnaire accepte un pot-de-vin, une vedette ment pour garder ses abonnés, un homme politique trahit ses promesses pour rester au pouvoir. Dans Antigone, Créon lui-même finit par sacrifier sa nièce et son fils pour garder l’ordre.',
        'Pourtant, une réussite bâtie sans valeurs est fragile : le jour où le mensonge éclate, on perd tout, l’argent comme la confiance. Elle est aussi vide : celui qui a trahi ses principes n’est plus en paix avec lui-même. D’ailleurs, beaucoup de personnes réussissent par le travail et restent généreuses.',
        'En conclusion, l’argent et la gloire passent, mais les valeurs restent : c’est elles qu’il faut garder, même quand le chemin est plus long.'
      ]
    },
    source: src('tanger-tetouan-al-hoceima-2023')
  },

// ------------------------------------------------------------ Dakhla-Oued Ed-Dahab 2023 · La Boîte à merveilles
  {
    id: 'reel-dod-2023', type: 'reel', book: 'boite', title: 'La trompette et les lustres de l’Achoura',
    region: 'Dakhla-Oued Ed-Dahab', city: 'Dakhla', year: 2023, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 6, desc: 'Toute la ville résonne de tambourins. Sur la terrasse, l’enfant souffle dans sa trompette et fait fuir de peur le chat de Zineb. Sa mère l’appelle : Hamoussa, le plus petit élève du msid, vient le chercher de la part du fqih, car il faut équiper les lustres pour la nuit de l’Achoura. L’enfant laisse sa trompette à regret ; au msid, il découpe des mèches avec les autres, le travail est fini avant le coucher du soleil, et les enfants chantent des cantiques en l’honneur du Prophète.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : auteur, titre de l’œuvre, genre, année de publication (0,25 × 4).', pts: 1, keys: BAM.concat(['1954']),
        model: 'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; 1954.' },
      { q: 'Pour situer le passage : quel événement se prépare dans toute la ville ?', pts: 1, keys: ['Achoura'],
        model: 'La fête de l’Achoura : la ville joue du tambourin et le msid prépare ses lustres pour la nuit de fête.' },
      { q: 'Comment réagit le chat de Zineb quand le narrateur joue de la trompette ?', pts: 1, keys: ['peur|épouvante|saut|fui|gouttière'],
        model: 'Il a peur : il fait un saut d’épouvante, manque de tomber du mur, quitte la terrasse et se cache dans une gouttière.' },
      { q: 'Qui est venu chercher le narrateur ? Pourquoi ? (0,5 × 2)', pts: 1, keys: ['Hamoussa|Azzouz|camarade', 'fqih|lustres|msid|travailler'],
        model: 'Hamoussa (Azzouz Berrada), un camarade du msid, envoyé par le fqih : le maître a besoin de lui pour équiper les lustres de l’Achoura.' },
      { q: 'Quelle tâche a été confiée au groupe que le narrateur a rejoint ?', pts: 1, keys: ['mèches|découper|cotonnade'],
        model: 'Découper de petites mèches dans un carré de vieille cotonnade blanche, pour les lustres.' },
      { q: 'Qu’a fait le groupe après avoir terminé sa tâche ?', pts: 1, keys: ['cantiques|chant|Prophète'],
        model: 'Avant de quitter l’école, les enfants ont chanté des cantiques en l’honneur du Prophète.' },
      { q: 'Relevez dans le premier paragraphe quatre mots du champ lexical du son.', pts: 1, keys: ['tambourins|bourdonnement|trompette|son|souffl|entendre'],
        model: 'Par exemple : tambourins, bourdonnement, trompette, le son, soufflai, entendre.' },
      { q: '« Un bourdonnement sourd couvrait l’espace. » a) Est-ce une comparaison, une métonymie ou un oxymore ? b) Quel est l’effet recherché ? (0,5 + 0,5)', pts: 1, keys: ['oxymore', 'bruit|ambiance|fête|ville|son'],
        model: 'a) L’oxymore (un bruit qualifié de « sourd »). b) Il rend l’ambiance sonore de la ville en fête : un bruit continu, étouffé, qui emplit tout l’espace.' },
      { q: 'Sidi Mohammed abandonne sa trompette pour obéir au fqih. À sa place, auriez-vous fait la même chose ? Dites pourquoi. (0,5 × 2)', pts: 1, keys: AVIS,
        model: 'Oui : le maître et les camarades comptaient sur moi, et préparer la fête ensemble est plus important qu’un jeu, que je peux reprendre plus tard.' },
      { q: '« Il fallait venir travailler comme les autres au lieu de jouer de la trompette. » Pensez-vous qu’il faut aider les autres pour atteindre des objectifs communs ? Justifiez. (0,5 × 2)', pts: 1, keys: AVIS,
        model: 'Oui : à plusieurs, un travail se fait plus vite et mieux, comme les lustres terminés avant le coucher du soleil ; et chacun profite ensuite du résultat commun.' }
    ],
    writing: {
      sujet: 'Certains élèves pensent que le travail collectif aide à avancer et à développer leurs connaissances. D’autres pensent au contraire qu’il ne permet pas d’exceller dans les études ni de mettre en valeur l’effort personnel. Rédigez un texte argumentatif où vous défendez votre point de vue avec des arguments et des exemples pertinents.',
      ar: 'يرى بعض التلاميذ أن العمل الجماعي يساعد على التقدم وتطوير المعارف، بينما يرى آخرون أن هذا النوع من العمل لا يسمح بالتفوق في الدراسة ولا بإبراز المجهود الشخصي. اكتب نصا حجاجيا تدافع فيه عن وجهة نظرك معتمدا على حجج وأمثلة وجيهة.',
      grille: GRILLE,
      plan: ['Introduction : réviser seul ou en groupe ?',
        'Atouts du travail collectif : s’expliquer, partager, se motiver.',
        'Limites : élèves passifs, bavardage, effort personnel moins visible.',
        'Mon avis : les deux se complètent ; travail personnel d’abord, groupe ensuite.'],
      model: [
        'À l’approche des examens, certains élèves révisent en groupe, d’autres préfèrent rester seuls. Lequel de ces deux choix est le meilleur ? Je pense que le travail collectif est utile, à condition de ne pas remplacer l’effort personnel.',
        'Travailler ensemble permet d’abord d’apprendre des autres : un camarade explique une figure de style que je n’avais pas comprise, et moi je l’aide en mathématiques. En expliquant, on comprend mieux. Le groupe motive aussi : on se fixe des objectifs et on se décourage moins.',
        'Mais le groupe a ses dangers : certains se reposent sur les autres, le temps se perd en bavardages, et le jour de l’examen, chacun est seul devant sa copie.',
        'En conclusion, l’idéal est d’apprendre d’abord seul, puis de vérifier et d’approfondir en groupe : l’effort personnel et l’entraide se complètent.'
      ]
    },
    source: src('dakhla-oued-ed-dahab-2023')
  },

// ------------------------------------------------------------ Fès-Meknès 2023 · Antigone
  {
    id: 'reel-fm-2023', type: 'reel', book: 'antigone', title: 'Le navire dans la tempête',
    region: 'Fès-Meknès', city: 'Fès', year: 2023, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques et techniques',
    extrait: { chapter: 9, desc: 'Hors de lui, Créon secoue Antigone et lui explique son rôle par l’image d’un navire qui prend l’eau de toutes parts : l’équipage ne pense qu’à piller, les officiers se sauvent sur un radeau, le mât craque. Dans la tempête, il faut que quelqu’un tienne la barre ; on n’a pas le temps de se demander s’il faut dire « oui » ou « non », on donne des ordres et on tire dans le tas. Personne n’a plus de nom : il ne reste que le bateau et la tempête.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : nom de l’auteur, titre de la pièce, genre théâtral, siècle de parution (0,25 × 4).', pts: 1, keys: AN.concat(['XX|20']),
        model: 'Jean Anouilh ; Antigone ; tragédie moderne ; XXe siècle (1944).' },
      { q: 'Pour situer l’extrait : a) À quelle nécessité religieuse Antigone obéit-elle en voulant enterrer son frère ? b) Quelle autre nécessité Créon oppose-t-il à celle d’Antigone ? (0,5 + 0,5)', pts: 1, keys: ['dieux|religi|sacré|âme|rites|ombres', 'État|cité|ordre|pouvoir|politique|loi'],
        model: 'a) Les rites sacrés : sans sépulture, l’âme du mort erre pour toujours ; c’est la loi des dieux. b) La nécessité politique : l’ordre de la cité et la raison d’État, qui exigent de punir le traître.' },
      { q: 'Quel sentiment Créon éprouve-t-il dans la première didascalie ?', pts: 1, keys: ['colère|énerv|exaspér|hors de lui'],
        model: 'La colère : il est « hors de lui » et secoue Antigone.' },
      { q: 'Remettez dans l’ordre du texte ces idées de la tirade de Créon : 1) Seule la cité de Thèbes compte, tout sentiment personnel doit disparaître. 2) En situation de crise, il faut quelqu’un qui doit gouverner le pays. 3) Dans une crise, un roi n’a pas le temps de se poser des questions ou de réfléchir.', pts: 1, keys: ['2.{0,6}3.{0,6}1'],
        model: '2 – 3 – 1 : il faut quelqu’un pour mener la barque ; on n’a pas le temps de se demander « oui » ou « non » ; à la fin, il n’y a plus que le bateau qui ait un nom.' },
      { q: 'a) Pour expliquer sa situation, Créon donne-t-il des informations sur un vrai bateau du port de Thèbes, l’image d’un capitaine qui doit sauver son bateau menacé de naufrage, ou le récit d’un équipage qui sauve le bateau sans capitaine ? b) Pour mieux expliquer son rôle, emploie-t-il une comparaison, une métaphore ou une hyperbole ? (0,5 + 0,5)', pts: 1, keys: ['capitaine|image', 'métaphore'],
        model: 'a) L’image d’un capitaine qui doit sauver son bateau menacé de naufrage. b) Une métaphore (filée) : le bateau est Thèbes, le capitaine est le roi.' },
      { q: 'a) Dans le premier paragraphe, Créon dit qu’il doit protéger le royaume contre les comportements dangereux de certains Thébains : citez-en deux exemples. b) Relevez un mot dévalorisant qui désigne ces citoyens. (0,5 × 2 + 0,5)', pts: 1.5, keys: ['piller|radeau|peau|rien faire', 'brutes'],
        model: 'a) L’équipage ne veut plus rien faire et ne pense qu’à piller la cale ; les officiers se construisent un radeau rien que pour eux (ils ne pensent qu’à leur peau). b) « brutes ».' },
      { q: '« Crois-tu qu’on a le temps de faire le raffiné ? » demanda Créon à Antigone. Récrivez cette phrase au discours indirect.', pts: 1, keys: ['demanda à Antigone si elle croyait'],
        model: 'Créon demanda à Antigone si elle croyait qu’on avait le temps de faire le raffiné.' },
      { q: 'D’après sa tirade, Créon se présente-t-il comme un chef d’État souple, flexible ou exigeant ?', pts: 0.5, keys: ['exigeant'],
        model: 'Exigeant : il donne des ordres et tire « dans le tas », sans hésiter.' },
      { q: 'Créon a-t-il raison de vouloir sacrifier même ses proches pour faire respecter la loi ? Justifiez par un argument pertinent. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'Non : une loi qui oblige à tuer sa propre nièce est inhumaine ; un bon roi sait faire respecter l’ordre sans écraser la justice et la pitié.' },
      { q: 'Faut-il, selon vous, placer nos intérêts personnels avant l’intérêt général ? Justifiez par un argument personnel. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'Non : si chacun ne pense qu’à soi, comme l’équipage qui pille la cale, toute la société coule ; en protégeant l’intérêt de tous, on protège aussi le sien.' }
    ],
    writing: {
      sujet: 'Dans La Boîte à merveilles, Ahmed Sefrioui évoque plusieurs métiers artisanaux (tisserand, babouchier, fabricant de charrues…) ; aujourd’hui, d’autres métiers modernes sont apparus (médecin, informaticien, responsable marketing, youtubeur…). Et vous, quel métier préféreriez-vous exercer à l’avenir ? Rédigez un texte où vous développez votre point de vue à l’aide d’arguments pertinents et d’exemples précis.',
      ar: 'يتحدث أحمد الصفريوي في «صندوق العجائب» عن عدة حرف تقليدية (النساج، صانع البلغة، صانع المحراث...)؛ واليوم ظهرت مهن حديثة أخرى (طبيب، مهندس معلوميات، مسؤول تسويق، يوتيوبر...). وأنت، أي مهنة تفضل أن تمارس مستقبلا؟ اكتب نصا تطور فيه وجهة نظرك بحجج وجيهة وأمثلة دقيقة.',
      grille: 'Respect de la consigne 1 pt · Structure du texte 1 pt · Arguments et exemples (2) avec liens logiques (1) : 3 pts · Langue 5 pts',
      plan: ['Introduction : des métiers d’hier (le père, babouchier) aux métiers d’aujourd’hui ; mon choix.',
        'Argument 1 : un métier utile aux autres (médecin, enseignant, ingénieur…).',
        'Argument 2 : un métier qui me passionne et qui a de l’avenir (le numérique).',
        'Conclusion : l’artisanat garde sa valeur, mais je choisis… ; l’effort compte plus que le métier.'],
      model: [
        'Dans La Boîte à merveilles, le père de Sidi Mohammed est artisan, comme beaucoup d’habitants de Fès. Aujourd’hui, les métiers ont changé. Pour ma part, je voudrais devenir médecin.',
        'D’abord, c’est un métier utile : soigner un enfant, soulager une personne âgée, c’est rendre service chaque jour. Dans les villages éloignés, on manque encore de médecins, et je voudrais aider ma région.',
        'Ensuite, c’est un métier qui demande d’apprendre toute sa vie, ce qui me motive : la médecine profite des progrès de la science et de l’informatique. Bien sûr, les études sont longues et difficiles, mais l’effort a un sens quand le but est clair.',
        'En conclusion, les métiers artisanaux gardent leur beauté et font partie de notre patrimoine, mais je choisis un métier moderne au service des autres : peu importe le métier, ce qui compte est de l’exercer avec passion et honnêteté.'
      ]
    },
    source: src('fes-meknes-2023')
  },

// ------------------------------------------------------------ Guelmim-Oued Noun 2022 · La Boîte à merveilles
  {
    id: 'reel-gon-2022', type: 'reel', book: 'boite', title: 'Les larmes de Lalla Aïcha',
    region: 'Guelmim-Oued Noun', city: 'Guelmim', year: 2022, session: 'Session normale (juin)', filiere: SCI,
    extrait: { chapter: 8, desc: 'Lalla Aïcha rend visite à Lalla Zoubida après une longue absence. La mère lui raconte longuement le drame du souk des bijoutiers et lui prédit des malheurs tant que le père ne vendra pas les bracelets « de mauvais augure ». Quand elle demande enfin des nouvelles de son mari, Lalla Aïcha éclate en sanglots : il l’a abandonnée pour épouser une seconde femme, la fille d’un coiffeur. Les deux amies pleurent dans les bras l’une de l’autre ; l’enfant, bouleversé par ces scènes et par la chaleur, tombe malade.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre littéraire, date de publication (0,25 × 4).', pts: 1, keys: BAM.concat(['1954']),
        model: 'La Boîte à merveilles ; Ahmed Sefrioui ; roman autobiographique ; 1954.' },
      { q: 'Pour situer le passage : a) En quelle saison se passe cette scène ? b) Le texte évoque un drame qui s’est déroulé au souk des bijoutiers : lequel ? (0,5 × 2)', pts: 1, keys: ['été|chaleur', 'dispute|courtier|dellal|bracelets'],
        model: 'a) En été : le texte parle de la chaleur qui accable l’enfant. b) La dispute du père avec le courtier (le dellal) au moment d’acheter les bracelets en or.' },
      { q: 'Quelle est la raison de l’inquiétude de Lalla Zoubida dans le premier paragraphe ? Justifiez par une phrase du texte.', pts: 1, keys: ['bracelets|malheur|superstit', 'mauvais augure|catastrophes|vendre'],
        model: 'Superstitieuse, elle croit que les bracelets portent malheur : elle annonce des catastrophes si le père ne se décide pas à vendre « les bracelets de mauvais augure ».' },
      { q: 'Pourquoi Lalla Aïcha est-elle venue rendre visite à la mère du narrateur ?', pts: 1, keys: ['malheur|confier|abandonn|seconde femme|mari|consol'],
        model: 'Pour confier son malheur à sa seule amie : son mari l’a abandonnée pour prendre une seconde femme.' },
      { q: 'Vrai ou faux ? Justifiez par le texte. a) Pour la mère du narrateur, les bracelets sont un porte-bonheur. b) Lalla Zoubida ne s’inquiète pas du malheur de Lalla Aïcha. (0,25 × 4)', pts: 1, keys: ['faux'],
        model: 'a) Faux : elle les dit « de mauvais augure », cause cachée de leur ruine. b) Faux : elle entoure son amie de ses bras et sanglote avec elle.' },
      { q: 'Les pleurs des deux femmes ont un effet négatif sur l’enfant. Relevez la phrase qui le montre.', pts: 1, keys: ['malade|fièvre|maux de tête'],
        model: '« ces scènes affreuses dont je sentais, sans le comprendre, tout le tragique, me rendirent vraiment malade » (il a de violents maux de tête et la fièvre).' },
      { q: 'Quelle tonalité domine dans les trois derniers paragraphes ?', pts: 1, keys: ['pathétique|tragique'],
        model: 'La tonalité pathétique : pleurs, sanglots, douleur, tout est fait pour émouvoir le lecteur.' },
      { q: '« Un torrent de larmes coula au travers de ses doigts. » Cette phrase exprime-t-elle une métaphore, une hyperbole ou une personnification ?', pts: 1, keys: ['hyperbole'],
        model: 'Une hyperbole : « un torrent de larmes » exagère la quantité de larmes pour montrer l’intensité du chagrin.' },
      { q: 'Est-il préférable de partager ses problèmes et ses souffrances avec les autres ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Oui : en parlant à un ami, on se sent moins seul et on reçoit du soutien ou un conseil, comme Lalla Aïcha qui trouve du réconfort auprès de Lalla Zoubida.' },
      { q: 'Certaines personnes croient que des objets leur portent bonheur ou malheur. Qu’en pensez-vous ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Je pense que c’est une superstition : un bracelet ne cause pas la ruine d’une famille ; ce sont nos actes et les circonstances qui décident de notre sort.' }
    ],
    writing: {
      sujet: 'Beaucoup de jeunes publient sans cesse leurs photos, leurs vidéos et leurs données personnelles sur les réseaux sociaux. Cela peut créer d’énormes problèmes. Partagez-vous cette affirmation ? Développez votre réflexion à l’aide d’arguments pertinents et d’exemples précis.',
      ar: 'ينشر كثير من الشباب باستمرار صورهم وفيديوهاتهم ومعطياتهم الشخصية على شبكات التواصل الاجتماعي، وقد يخلق ذلك مشاكل كبيرة. هل تشاطر هذا الرأي؟ طوّر تفكيرك بحجج وجيهة وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : tout partager en ligne est devenu un réflexe ; avec quels risques ?',
        'Les dangers : vie privée exposée, harcèlement, usurpation d’identité, photos qui restent pour toujours.',
        'Nuance : les réseaux sont utiles si l’on règle sa confidentialité et réfléchit avant de publier.',
        'Conclusion : partager oui, mais avec prudence.'],
      model: [
        'Aujourd’hui, beaucoup de jeunes publient leur vie en ligne : une sortie, un repas, une photo de famille. Je partage l’idée que cette habitude peut causer de graves problèmes.',
        'D’abord, ce qui est publié ne disparaît presque jamais : une photo gênante peut être copiée et ressortir des années plus tard, au moment de chercher un emploi. Ensuite, des inconnus peuvent utiliser ces informations : savoir où un adolescent habite ou à quelle heure il sort de l’école peut être dangereux. Enfin, une vidéo peut devenir la cible de moqueries et de harcèlement.',
        'Cela ne veut pas dire qu’il faut quitter les réseaux sociaux : ils permettent de garder contact et d’apprendre. Mais il faut régler son compte en privé et se demander, avant chaque publication, si l’on accepterait que tout le monde la voie.',
        'En conclusion, partager peut être agréable, à condition de protéger sa vie privée : la prudence est la meilleure protection.'
      ]
    },
    source: src('guelmim-oued-noun-2022')
  },

// ------------------------------------------------------------ Casablanca-Settat 2022 · Antigone
  {
    id: 'reel-cs-2022', type: 'reel', book: 'antigone', title: '« Il fallait qu’elle meure »',
    region: 'Casablanca-Settat', city: 'Casablanca', year: 2022, session: 'Session normale (juin)', filiere: 'Séries scientifiques et techniques',
    extrait: { chapter: 11, desc: 'Antigone vient d’être emmenée. Le Chœur supplie Créon de ne pas la laisser mourir ; Créon répond que c’est elle qui voulait mourir, que Polynice n’était qu’un prétexte et qu’on ne peut pas la condamner à vivre. Hémon entre en criant ; Créon le serre dans ses bras et lui demande de l’oublier : il a tout essayé pour la sauver, elle ne l’aime pas, elle a préféré sa folie et la mort. Hémon se débat et le supplie de ne pas laisser les gardes l’emmener ; Créon répond que tout Thèbes sait désormais ce qu’elle a fait et qu’il est obligé de la faire mourir.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre, auteur, genre littéraire, une œuvre du même auteur (0,25 × 4).', pts: 1, keys: AN.concat(['Médée|Becket|Eurydice|Sauvage|Voyageur|Bal des voleurs|Alouette|Colombe']),
        model: 'Antigone ; Jean Anouilh ; tragédie moderne ; Becket ou l’Honneur de Dieu (ou Médée, Eurydice, L’Alouette).' },
      { q: 'Ce passage se situe juste après : a) la sortie nocturne d’Antigone, b) le choix de mourir d’Antigone, c) la mort d’Antigone ?', pts: 1, keys: ['choix de mourir|^b'],
        model: 'b) Le choix de mourir d’Antigone : elle a poussé Créon à bout et il l’a fait arrêter.' },
      { q: 'Vrai ou faux ? a) Hémon accepte d’oublier Antigone. b) Créon veut sauver Antigone. c) Le Chœur condamne Antigone. d) Créon est convaincu de la folie d’Antigone. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il se débat et supplie. b) Faux : il a voulu la sauver, mais il dit maintenant qu’il est obligé de la faire mourir. c) Faux : le Chœur le supplie de ne pas la laisser mourir. d) Vrai : « Elle a préféré sa folie et la mort. »' },
      { q: 'Selon Créon, quel prétexte Antigone a-t-elle choisi pour mourir ?', pts: 1, keys: ['Polynice|enterr'],
        model: 'Polynice : l’enterrement de son frère n’était qu’un prétexte ; ce qui comptait pour elle, c’était de refuser et de mourir.' },
      { q: 'Antigone vient d’être condamnée à mort par Créon. Relevez un argument de Créon pour justifier sa décision.', pts: 1, keys: ['voulait mourir|Tout Thèbes|obligé|faite pour être morte|condamner à vivre'],
        model: '« C’est elle qui voulait mourir » ou « Tout Thèbes sait ce qu’elle a fait. Je suis obligé de la faire mourir. »' },
      { q: 'D’après Créon, pourquoi Antigone n’a-t-elle plus aucune chance de rester en vie ?', pts: 1, keys: ['Thèbes sait|parlé|public|voulait mourir|refuser'],
        model: 'Parce qu’elle a parlé : tout Thèbes sait maintenant ce qu’elle a fait, et le roi ne peut plus étouffer l’affaire. De plus, elle veut mourir.' },
      { q: 'Que nous apprennent les didascalies (en italique) sur Hémon ?', pts: 1, keys: ['cri|désespér|révolt|arracher|bouleversé'],
        model: 'Hémon est bouleversé et révolté : il « entre en criant », puis « crie, tentant de s’arracher » à l’étreinte de son père.' },
      { q: '« Tout Thèbes sait ce qu’elle a fait. » a) Est-ce une périphrase, une métaphore ou une métonymie ? b) Quel est l’effet recherché ? (0,5 × 2)', pts: 1, keys: ['métonymie', 'habitants|peuple|tout le monde|public'],
        model: 'a) Une métonymie : la ville désigne ses habitants. b) Elle montre que l’affaire est connue de tout le peuple : Créon ne peut plus reculer.' },
      { q: 'Comment trouvez-vous la réaction d’Hémon envers son père ?', pts: 1, keys: AVIS.concat(['compréhensible|normale|légitime|violente|irrespect']),
        model: 'Je la trouve compréhensible : il aime Antigone et voit son père l’envoyer à la mort ; mais il manque de respect en le traitant de fou.' },
      { q: '« Elle ne t’aime pas. Elle aurait pu vivre. Elle a préféré sa folie et la mort. » Selon vous, Créon dit-il la vérité à son fils ?', pts: 1, keys: AVIS,
        model: 'Pas toute la vérité : Antigone aimait Hémon (elle lui écrira encore avant de mourir). Créon arrange les faits pour que son fils l’oublie et souffre moins.' }
    ],
    writing: {
      sujet: 'Dans le texte, Hémon n’accepte pas la décision de son père Créon. Les relations parents-enfants sont souvent difficiles : certains parents s’opposent aux convictions, aux choix et aux passions de leurs enfants (style de vie, manière de s’habiller, décisions personnelles…). Qu’en pensez-vous ? Développez votre réflexion dans une production argumentée, avec des exemples tirés de votre expérience, de votre entourage et de vos lectures.',
      ar: 'في النص، لا يقبل هيمون قرار أبيه كريون. كثيرا ما تكون العلاقات بين الآباء والأبناء صعبة: بعض الآباء يعارضون قناعات أبنائهم واختياراتهم وهواياتهم (نمط الحياة، طريقة اللباس، القرارات الشخصية...). ما رأيك؟ طوّر تفكيرك في نص حجاجي مع أمثلة من تجربتك ومحيطك وقراءاتك.',
      grille: 'Respect de la consigne 1 pt · Texte argumentatif cohérent 4 pts · Langue (vocabulaire, syntaxe, orthographe, conjugaison, ponctuation) 5 pts',
      plan: ['Introduction : Hémon contre Créon ; pourquoi parents et enfants s’opposent-ils ?',
        'Les parents s’opposent pour protéger : expérience, peur des dangers, traditions.',
        'Mais les enfants ont besoin de liberté et de confiance pour grandir et choisir leur voie.',
        'Conclusion : le dialogue et le respect mutuel valent mieux que l’autorité seule.'],
      model: [
        'Dans Antigone, Hémon refuse la décision de son père et le conflit finit en tragédie. Sans aller si loin, beaucoup de familles connaissent des désaccords entre parents et enfants. Je pense que ces conflits sont normaux, mais qu’ils doivent se régler par le dialogue.',
        'Les parents s’opposent souvent pour protéger leurs enfants : ils ont l’expérience de la vie et craignent qu’un choix d’études ou une mauvaise fréquentation gâche leur avenir. Ils veulent aussi transmettre les valeurs de la famille.',
        'Cependant, un adolescent a besoin de liberté pour se construire. Lui interdire une passion, comme la musique ou le dessin, peut le rendre malheureux et le pousser à mentir. Un jeune à qui l’on fait confiance apprend au contraire à être responsable.',
        'En conclusion, ni l’autorité seule ni la liberté totale ne sont la solution : parents et enfants doivent s’écouter, expliquer leurs raisons et trouver ensemble un accord.'
      ]
    },
    source: src('casablanca-settat-2022')
  },

// ------------------------------------------------------------ Dakhla-Oued Ed-Dahab 2022 · Antigone
  {
    id: 'reel-dod-2022', type: 'reel', book: 'antigone', title: '« Ô tombeau ! ô lit nuptial ! »',
    region: 'Dakhla-Oued Ed-Dahab', city: 'Dakhla', year: 2022, session: 'Session normale (juin)', filiere: 'Pôle scientifique et technique',
    extrait: { chapter: 12, desc: 'Seule avec le Garde qui la surveille, Antigone lui demande comment on va la faire mourir : il croit avoir entendu qu’on va la murer vivante dans un trou, pour ne pas souiller la ville de son sang. Le Garde parle surtout de lui, de sa solde et de son avancement. Antigone, effrayée, appelle le tombeau son « lit nuptial » et se sent toute seule. Elle lui demande de remettre une lettre ; il refuse par peur des ennuis, puis accepte d’écrire sous sa dictée dans son carnet quand elle lui offre sa bague en or.' },
    questions: [
      { q: 'Complétez le tableau : auteur, titre de l’œuvre, genre, date d’écriture (0,25 × 4).', pts: 1, keys: AN.concat(['194[24]']),
        model: 'Jean Anouilh ; Antigone ; tragédie moderne ; 1942 (pièce jouée en 1944).' },
      { q: 'Pour situer l’extrait, vrai ou faux ? a) Créon a convaincu sa nièce de renoncer à son projet d’enterrement. b) Ismène décide enfin d’accompagner Antigone. c) Hémon supplie son père d’épargner Antigone. d) Créon accepte de faire fuir Antigone. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux. b) Vrai : Ismène vient dire qu’elle veut mourir avec elle (Antigone refuse). c) Vrai. d) Faux.' },
      { q: 'Quels sont les personnages de cette scène ? Est-ce leur première rencontre ? (0,5 × 2)', pts: 1, keys: ['Garde', 'non|déjà|arrêt'],
        model: 'Antigone et le Garde. Ce n’est pas leur première rencontre : c’est ce Garde qui l’avait arrêtée près du corps de Polynice.' },
      { q: 'Comment Antigone va-t-elle mourir ?', pts: 1, keys: ['murer|trou|vivante|emmur|caverne'],
        model: 'Elle sera murée vivante dans un trou (une caverne), pour ne pas souiller la ville de son sang.' },
      { q: 'Quel sentiment éprouve-t-elle ? Justifiez par le texte. (0,5 × 2)', pts: 1, keys: ['peur|angoisse|solitude|tristesse', 'toute seule|entoure de ses bras|murmure|froid'],
        model: 'La peur et la solitude : elle « s’entoure de ses bras », elle murmure, et elle dit qu’elle est « toute seule ».' },
      { q: 'a) Que demande Antigone au Garde ? b) Que lui donne-t-elle en échange ? (0,5 + 0,5)', pts: 1, keys: ['lettre', 'bague|anneau|or'],
        model: 'a) De remettre une lettre qu’elle va écrire (finalement, d’écrire dans son carnet sous sa dictée). b) Sa bague en or.' },
      { q: 'Relevez quatre termes ou expressions du champ lexical de la mort (0,25 × 4).', pts: 1, keys: ['mourir|tombeau|morte|souterraine|Hadès|murer|cavernes'],
        model: 'Par exemple : mourir, tombeau, demeure souterraine, cavernes d’Hadès, murer, morte.' },
      { q: '« Mon lit nuptial » : a) À quoi renvoie cette expression ? b) De quelle figure de style s’agit-il ? (0,5 + 0,5)', pts: 1, keys: ['tombeau|tombe|caverne', 'métaphore'],
        model: 'a) Au tombeau où elle va être enfermée : elle n’épousera jamais Hémon, la mort remplace son mariage. b) Une métaphore.' },
      { q: 'Acceptez-vous l’indifférence du Garde envers Antigone ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Non : une jeune fille va mourir, et il ne pense qu’à sa solde et à ses avantages ; un minimum de pitié aurait été humain.' },
      { q: 'À la place du Garde, accepteriez-vous la demande d’Antigone ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Oui : écrire une dernière lettre est une demande simple et humaine ; je le ferais sans rien accepter en échange.' }
    ],
    writing: {
      sujet: 'Contrairement au Garde, qui accepte l’anneau en or d’Antigone, certains pensent que rendre service aux autres est un devoir, loin de tout intérêt personnel. Approuvez-vous cette thèse ? Rédigez un texte argumentatif où vous donnez votre opinion avec des arguments convaincants, illustrés par des exemples tirés de vos lectures et de votre vécu.',
      ar: 'على عكس الحارس الذي قبل خاتم أنتيغون الذهبي، يرى بعض الناس أن تقديم الخدمة للآخرين واجب بعيدا عن أي مصلحة شخصية. هل تؤيد هذه الأطروحة؟ اكتب نصا حجاجيا تعبر فيه عن رأيك بحجج مقنعة وأمثلة من قراءاتك وتجربتك.',
      grille: GRILLE,
      plan: ['Introduction : le Garde n’aide Antigone que contre une bague ; faut-il aider sans rien attendre ?',
        'Oui : la solidarité est une valeur humaine et religieuse ; elle crée la confiance.',
        'Exemples : aider un voisin âgé, un camarade en difficulté, le bénévolat après une catastrophe.',
        'Conclusion : rendre service gratuitement grandit celui qui donne.'],
      model: [
        'Dans Antigone, le Garde n’accepte d’écrire la dernière lettre d’une condamnée que contre une bague en or. Cette attitude choque, car beaucoup pensent qu’aider les autres est un devoir. Je partage cette idée.',
        'D’abord, la solidarité est au cœur de nos valeurs humaines et religieuses : tendre la main à celui qui en a besoin ne devrait pas dépendre d’une récompense. Ensuite, aider gratuitement crée la confiance et des liens solides : le voisin que j’aide aujourd’hui m’aidera peut-être demain, non par calcul, mais par amitié.',
        'Les exemples sont nombreux : des élèves qui expliquent un cours à un camarade, des jeunes qui portent les courses d’une personne âgée, ou les milliers de bénévoles qui ont aidé les victimes après un séisme sans rien demander.',
        'En conclusion, rendre service sans attendre de récompense n’appauvrit pas : cela rend la société plus humaine et donne un sens à nos actes.'
      ]
    },
    source: src('dakhla-oued-ed-dahab-2022')
  },

// ------------------------------------------------------------ Fès-Meknès 2022 · Antigone
  {
    id: 'reel-fm-2022', type: 'reel', book: 'antigone', title: '« Je le devais »',
    region: 'Fès-Meknès', city: 'Fès', year: 2022, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et économiques',
    extrait: { chapter: 9, desc: 'Les gardes sortis, Créon et Antigone sont seuls. Créon s’assure que personne ne sait rien et propose d’étouffer l’affaire : elle rentrera se coucher, dira qu’elle est malade, et il fera disparaître les trois gardes. Antigone répond qu’elle recommencera. Elle explique qu’elle devait enterrer son frère, car les morts sans sépulture errent sans repos, et qu’elle aurait accueilli Polynice comme un frère rentrant fatigué. Créon rappelle qu’il était un traître, qu’elle connaissait l’édit et la peine promise ; elle reconnaît tout, sans se croire au-dessus de la loi.' },
    questions: [
      { q: 'Complétez la présentation : Jean Anouilh est un dramaturge français du (…) siècle. Sa pièce intitulée (…) met en scène la confrontation tragique de deux nécessités : celle d’(…) son frère pour Antigone, et celle pour (…) de faire respecter la loi. (0,25 × 4)', pts: 1, keys: ['XX|20', 'Antigone', 'enterrer', 'Créon'],
        model: 'XXe siècle ; Antigone ; enterrer son frère ; Créon.' },
      { q: 'a) Cette scène se situe-t-elle après qu’Antigone a été surprise par la Nourrice, Hémon a été surpris par Antigone, ou Antigone a été surprise par les gardes ? b) Combien de fois Antigone a-t-elle tenté de couvrir le cadavre de Polynice ? (0,5 + 0,5)', pts: 1, keys: ['gardes', 'deux|2'],
        model: 'a) Après qu’Antigone a été surprise par les gardes. b) Deux fois : la nuit, avec une petite pelle, puis en plein jour, avec ses mains.' },
      { q: 'a) Relevez la didascalie qui montre qu’il s’agit d’une nouvelle scène. b) Par ses premières questions, Créon est-il inquiet, hésitant ou furieux ? (0,5 + 0,5)', pts: 1, keys: ['gardes sont sortis|seuls', 'inquiet'],
        model: 'a) « Les gardes sont sortis, précédés par le petit page. Créon et Antigone sont seuls l’un en face de l’autre. » b) Inquiet : il veut savoir si quelqu’un est au courant.' },
      { q: 'Vrai ou faux ? Justifiez par le texte. a) Antigone ne veut pas que le cadavre de son frère soit dévoré par les bêtes. b) Créon rappelle à sa nièce la peine qu’elle risque en accomplissant cet acte. (0,25 × 4)', pts: 1, keys: ['faux|vrai', 'errent|repos|sort qui était promis'],
        model: 'a) Faux : son argument est que les morts sans sépulture « errent éternellement sans jamais trouver de repos ». b) Vrai : « Tu savais le sort qui était promis à celui […] qui oserait lui rendre les honneurs funèbres ? »' },
      { q: 'Que veut savoir Créon juste après la deuxième didascalie ? Répondez au discours indirect en commençant par « Créon voulait savoir… ».', pts: 1.5, keys: ['Créon voulait savoir pourquoi elle avait'],
        model: 'Créon voulait savoir pourquoi elle avait tenté d’enterrer son frère.' },
      { q: '« Je le devais » (Antigone) et « Je l’avais interdit » (Créon) illustrent la confrontation de deux nécessités : lesquelles ? (0,5 × 2)', pts: 1, keys: ['devoir|religi|famil|dieux|cœur', 'loi|État|pouvoir|ordre|roi'],
        model: 'Pour Antigone, le devoir religieux et familial (enterrer son frère) ; pour Créon, la loi de l’État et l’autorité du roi.' },
      { q: 'Dans sa tirade, de « Si… » à « …son lit », la figure qu’emploie Antigone pour montrer sa fidélité totale à son frère est-elle une métaphore, une énumération ou une personnification ?', pts: 0.5, keys: ['énumération'],
        model: 'Une énumération : enlever ses chaussures, lui faire à manger, lui préparer son lit.' },
      { q: 'a) Les courtes répliques d’Antigone sont-elles exclamatives, impératives ou déclaratives ? b) Quel trait de caractère ce type de phrase met-il en valeur ? (0,5 + 0,5)', pts: 1, keys: ['déclaratives', 'ferm|déterm|franch|courage|assur'],
        model: 'a) Déclaratives (« Non. », « Oui. », « Je le devais. »). b) Sa fermeté et sa franchise : elle répond sans hésiter et assume tout.' },
      { q: 'Dans ce face-à-face, aimeriez-vous être à la place de Créon ou à celle d’Antigone ? Justifiez par un argument pertinent. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'À la place d’Antigone : elle reste fidèle à ses convictions et à son frère, même face au roi ; sa liberté de conscience vaut plus que sa sécurité.' },
      { q: 'Pour mieux convaincre quelqu’un, faut-il parler peu ou parler beaucoup ? Justifiez par un argument personnel. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'Parler peu mais juste : quelques mots clairs et sincères, comme les réponses d’Antigone, frappent plus qu’un long discours qui lasse.' }
    ],
    writing: {
      sujet: 'Lors de leur célèbre face-à-face, Antigone défend une conception du bonheur très différente de celle que lui propose son oncle Créon. Et vous, qu’est-ce qui pourrait vous rendre heureux ou heureuse ? Rédigez un texte où vous développez votre point de vue à l’aide d’arguments pertinents et d’exemples appropriés.',
      ar: 'خلال مواجهتهما الشهيرة، تدافع أنتيغون عن تصور للسعادة يختلف تماما عن التصور الذي يقترحه عليها خالها كريون. وأنت، ما الذي يمكن أن يجعلك سعيدا أو سعيدة؟ اكتب نصا تطور فيه وجهة نظرك بحجج وجيهة وأمثلة مناسبة.',
      grille: 'Respect de la consigne 1 pt · Structure cohérente de l’argumentation 2 pts · Qualité et pertinence des arguments 2 pts · Langue 5 pts',
      plan: ['Introduction : le petit bonheur tranquille de Créon contre le « tout ou rien » d’Antigone ; et moi ?',
        'Le bonheur des liens : famille, amis, se sentir aimé et utile.',
        'Le bonheur de réussir par l’effort et de rester fidèle à ses valeurs.',
        'Conclusion : un bonheur simple mais honnête.'],
      model: [
        'Créon propose à Antigone un bonheur calme et raisonnable ; elle le refuse, car elle veut tout, tout de suite, ou rien. Pour moi, le bonheur se trouve entre les deux : dans des choses simples, mais vraies.',
        'D’abord, je serais heureux entouré des miens : partager un repas en famille, rire avec des amis, savoir que l’on compte pour quelqu’un. Ces moments ne coûtent rien et pourtant ils nous portent dans les jours difficiles.',
        'Ensuite, le bonheur vient de la réussite gagnée par l’effort : obtenir son bac après des mois de travail donne une joie plus profonde qu’un cadeau. Enfin, comme Antigone, je pense qu’on ne peut pas être heureux en trahissant ses valeurs : un bonheur bâti sur le mensonge ne dure pas.',
        'En conclusion, mon bonheur serait d’aimer et d’être aimé, de réussir honnêtement et de rester fidèle à moi-même.'
      ]
    },
    source: src('fes-meknes-2022')
  },

// ------------------------------------------------------------ Rabat-Salé-Kénitra 2022 · Le Dernier Jour
  {
    id: 'reel-rsk-2022', type: 'reel', book: 'dernier-jour', title: 'Les inscriptions du cachot',
    region: 'Rabat-Salé-Kénitra', city: 'Rabat', year: 2022, session: 'Session normale (juin)', filiere: 'Pôle scientifique, technique et professionnel',
    extrait: { chapter: 11, desc: 'La nuit, à Bicêtre, le condamné promène sa lampe sur les murs de son cachot, couverts d’inscriptions laissées par d’anciens prisonniers : cœurs, noms, dates, une devise politique, le nom de l’assassin Papavoine, celui de Bories, exécuté pour un complot. Soudain il découvre, dessinée à la craie, l’image de l’échafaud, et sa lampe manque de lui tomber des mains.',
      texte: [
        "Puisque le jour ne paraît pas encore, que faire de la nuit ? Il m’est venu une idée. Je me suis levé et j’ai promené ma lampe sur les quatre murs de ma cellule. Ils sont couverts d’écritures, de dessins, de figures bizarres, de noms qui se mêlent et s’effacent les uns les autres. Il semble que chaque condamné ait voulu laisser trace, ici du moins. C’est du crayon, de la craie, du charbon, des lettres noires, blanches, grises, souvent de profondes entailles dans la pierre, ça et là des caractères rouilles qu’on dirait écrits avec du sang. Certes, si j’avais l’esprit plus libre, je prendrais intérêt à ce livre étrange qui se développe page à page à mes yeux sur chaque pierre de ce cachot. J’aimerais à recomposer un tout de ces fragments de pensée, épars sur la dalle ; à retrouver chaque homme sous chaque nom ; à rendre le sens et la vie à ces inscriptions mutilées, à ces phrases démembrées, à ces mots tronqués, corps sans tête, comme ceux qui les ont écrits.",
        "À la hauteur de mon chevet, il y a deux coeurs enflammés, percés d’une flèche, et au-dessus : Amour pour la vie. Le malheureux ne prenait pas un long engagement.",
        "À côté, une espèce de chapeau à trois cornes avec une petite figure grossièrement dessinée au-dessus, et ces mots : Vive l’empereur !",
        "Encore des coeurs enflammés, avec cette inscription, caractéristique dans une prison : J’aime et j’adore Mathieu Danvin. JACQUES.",
        "Sur le mur opposé on lit ce mot : Papavoine. Le P majuscule est brodé d’arabesques et enjolivé avec soin.",
        "Un couplet d’une chanson obscène.",
        "Un bonnet de liberté sculpté assez profondément dans la pierre, avec ceci dessous : — Bories. — La République. C’était un des quatre sous-officiers de La Rochelle. Pauvre jeune homme ! Que leurs prétendues nécessités politiques sont hideuses ! Pour une idée, pour une rêverie, pour une abstraction, cette horrible réalité qu’on appelle la guillotine ! Et moi qui me plaignais, moi, misérable qui ai commis un véritable crime, qui ai versé du sang !",
        "Je n’irai pas plus loin dans ma recherche. — Je viens de voir, crayonnée en blanc au coin du mur, une image épouvantable, la figure de cet échafaud qui, à l’heure qu’il est, se dresse peut-être pour moi. — La lampe a failli me tomber des mains."
      ] },
    questions: [
      { q: 'Complétez : Ce passage est extrait de (…), écrit par (…) en (…), et dont le genre est (…). (0,25 × 4)', pts: 1, keys: DJ.concat(['1829']),
        model: 'Le Dernier Jour d’un condamné, écrit par Victor Hugo en 1829 ; c’est un roman à thèse.' },
      { q: 'Pour situer l’extrait, vrai ou faux ? a) Le condamné se trouve en face de la place de Grève. b) Il est marié et lettré. c) Il est dans son cachot à Bicêtre. d) Il est célibataire et analphabète. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux. b) Vrai : il a une femme et une fille, et il écrit son journal. c) Vrai. d) Faux.' },
      { q: 'Quelle distraction le condamné a-t-il trouvée pour remplir son temps la nuit ?', pts: 1, keys: ['lampe|murs|inscriptions|lire|déchiffrer'],
        model: 'Il promène sa lampe sur les murs de sa cellule pour lire les inscriptions laissées par les anciens condamnés.' },
      { q: 'a) Que découvre-t-il ? b) Justifiez à l’aide d’une figure de style. (0,5 + 0,5)', pts: 1, keys: ['inscriptions|écritures|dessins|noms|traces', 'comparaison|métaphore|livre|corps sans tête'],
        model: 'a) Les traces des anciens condamnés : écritures, dessins, noms, dates. b) La métaphore du « livre étrange » qui se développe page à page sur chaque pierre (ou la comparaison « corps sans tête comme ceux qui les ont écrits »).' },
      { q: 'a) Relevez deux mots du champ lexical de l’écriture. b) Ce champ lexical permet-il ici de raconter, de décrire ou de convaincre ? (0,25 × 2 + 0,5)', pts: 1, keys: ['écritures|crayon|craie|lettres|inscriptions|phrases|mots|noms', 'décrire'],
        model: 'a) Par exemple : écritures, lettres, inscriptions, crayon, phrases, mots. b) De décrire les murs du cachot.' },
      { q: '« Je prendrais intérêt à ce livre étrange. » a) De quel livre s’agit-il ? b) Quelle est la figure de style ? (0,5 + 0,5)', pts: 1, keys: ['murs|pierre|inscriptions|cachot', 'métaphore'],
        model: 'a) Des murs du cachot couverts d’inscriptions, qu’il lit comme les pages d’un livre. b) Une métaphore.' },
      { q: 'Reliez chaque personnage à son crime : 1) Papavoine, 2) Bories ; a) vol qualifié, b) crime politique, c) homicide volontaire. (0,5 × 2)', pts: 1, keys: ['Papavoine.{0,20}(c|homicide)|1.{0,3}c', 'Bories.{0,20}(b|politique)|2.{0,3}b'],
        model: 'Papavoine → c) homicide volontaire (il a tué deux enfants) ; Bories → b) crime politique (une tentative d’insurrection).' },
      { q: 'Quel sentiment éprouve le narrateur à la fin du texte ? Justifiez.', pts: 1, keys: ['peur|terreur|effroi|épouvante|angoisse', 'lampe|épouvantable|échafaud'],
        model: 'La terreur : il découvre une « image épouvantable », l’échafaud qui se dresse peut-être pour lui, et « la lampe a failli [lui] tomber des mains ».' },
      { q: 'Le condamné souffre énormément dans son cachot. Avez-vous pitié de lui ? Donnez votre avis en deux ou trois phrases.', pts: 1, keys: AVIS,
        model: 'Oui : même s’il a commis un crime, il vit seul, dans le froid et la peur, en attendant la mort. Cette souffrance de chaque nuit est déjà une punition terrible.' },
      { q: 'On dit que la peine de mort sert d’exemple. Qu’en pensez-vous ? Donnez votre avis en deux ou trois phrases.', pts: 1, keys: AVIS,
        model: 'Je n’en suis pas convaincu : les murs du cachot montrent que les condamnés se succèdent ; l’exemple de l’échafaud n’a pas empêché les crimes, et une erreur judiciaire ne se répare jamais.' }
    ],
    writing: {
      sujet: 'Certains jeunes écrivent, dessinent, font des graffitis… sur les murs des lycées, les portes des toilettes ou les tables des classes. Approuvez-vous cette forme d’expression ? Développez votre réflexion en vous appuyant sur des arguments pertinents et des exemples précis.',
      ar: 'يكتب بعض الشباب ويرسمون ويخطّون «غرافيتي» على جدران الثانويات وأبواب المراحيض وطاولات الأقسام... هل تؤيد هذا الشكل من التعبير؟ طوّر تفكيرك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : comme les prisonniers de Bicêtre, des jeunes laissent leurs traces sur les murs ; est-ce acceptable ?',
        'Ce que cela exprime : besoin d’exister, de dire ses émotions, talent artistique.',
        'Mon avis : non sur les biens communs (dégradation, irrespect, coût) ; oui dans des lieux prévus.',
        'Conclusion : s’exprimer, oui, mais dans le respect de l’espace de tous (fresques, journal du lycée, clubs).'],
      model: [
        'Dans Le Dernier Jour d’un condamné, les murs du cachot sont couverts de noms et de dessins : chacun veut laisser une trace. Au lycée aussi, certains jeunes écrivent sur les tables et les murs. Je comprends ce besoin, mais je n’approuve pas cette façon de faire.',
        'Ces écritures disent souvent quelque chose : un amour, une colère, le désir d’exister ou même un vrai talent de dessinateur. Elles montrent que les jeunes ont besoin de s’exprimer.',
        'Cependant, écrire sur les tables et les murs abîme un bien qui appartient à tous : les élèves suivants trouvent une classe sale, et l’école doit payer les réparations. Certains messages sont aussi insultants ou vulgaires et blessent d’autres élèves.',
        'En conclusion, il faut donner aux jeunes d’autres espaces : une fresque autorisée, le journal du lycée, un club de dessin. Ainsi, ils peuvent s’exprimer librement tout en respectant l’espace commun.'
      ]
    },
    source: src('rabat-sale-kenitra-2022')
  },

// ------------------------------------------------------------ Tanger-Tétouan-Al Hoceïma 2022 · La Boîte à merveilles
  {
    id: 'reel-tta-2022', type: 'reel', book: 'boite', title: 'La visite d’Allal El Yacoubi',
    region: 'Tanger-Tétouan-Al Hoceïma', city: 'Tanger', year: 2022, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 9, desc: 'Le père est parti, et l’enfant, encore souffrant, ne va plus au Msid. On frappe : Lalla Kanza fait entrer dans le patio un petit garçon, Allal El Yacoubi, un élève de l’école coranique envoyé par le fqih pour prendre des nouvelles. L’enfant le reconnaît, panique et se cache derrière le lit, tremblant de peur. Sa mère répond que son fils n’est pas encore assez bien portant pour revenir. Quand elle l’appelle, il refuse de répondre ; elle s’énerve, l’insulte, puis se lamente sur son sort de femme abandonnée par son mari et prend le ciel à témoin.' },
    questions: [
      { q: 'Complétez le tableau : auteur, titre de l’œuvre, genre littéraire, date de publication (0,25 × 4).', pts: 1, keys: BAM.concat(['1954']),
        model: 'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; 1954.' },
      { q: 'Pour situer le passage, vrai ou faux ? a) Maâlem Abdeslam est parti travailler aux environs de Fès. b) Sidi Mohammed s’est absenté du Msid à cause de la maladie de sa mère. (0,5 × 2)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai : ruiné, il est parti à la campagne comme moissonneur. b) Faux : c’est l’enfant lui-même qui était malade.' },
      { q: 'Qui Lalla Kanza a-t-elle invité à entrer dans le patio ?', pts: 1, keys: ['Allal|Yacoubi|élève|garçon'],
        model: 'Allal El Yacoubi, un petit garçon, élève de l’école coranique, envoyé par le fqih.' },
      { q: 'a) Quel sentiment Sidi Mohammed a-t-il éprouvé en reconnaissant le visiteur ? b) Justifiez par une phrase du texte. (0,5 + 0,5)', pts: 1, keys: ['peur|panique|frayeur|terreur', 'panique|cachette|tremblaient|claquaient'],
        model: 'a) La peur (la panique). b) « Pris de panique, je me précipitai derrière le lit, cherchant une cachette. »' },
      { q: 'D’après la mère, pourquoi Sidi Mohammed devait-il encore s’absenter de l’école ?', pts: 1, keys: ['pas encore assez bien|malade|bien portant|guéri|santé'],
        model: 'Parce qu’il n’est pas encore assez bien portant : il n’est pas complètement guéri.' },
      { q: 'Quelle a été la réaction de la mère face au silence de son fils ?', pts: 1, keys: ['énerv|colère|insult|lament'],
        model: 'Elle s’énerve et l’insulte, puis elle se lamente sur son malheur et prend le ciel à témoin.' },
      { q: 'Relevez quatre mots ou expressions du champ lexical des sentiments (0,25 × 4).', pts: 1, keys: ['panique|intolérable|malheur|pleurs|énerva|lamenta|triste'],
        model: 'Par exemple : panique, attente intolérable, s’énerva, se lamenta, malheur, triste sort, pleurs.' },
      { q: '« Mes membres tremblaient, mes dents claquaient dans ma bouche, le froid s’insinuait dans ma poitrine, s’y établissait pour jamais. » La figure de style est-elle une antithèse, une anaphore ou une gradation ?', pts: 1, keys: ['gradation'],
        model: 'Une gradation : la peur grandit d’une image à l’autre, des membres jusqu’au froid qui s’installe « pour jamais ».' },
      { q: 'Sidi Mohammed refuse de répondre à l’appel de sa mère. Approuvez-vous son comportement ? Justifiez.', pts: 1, keys: AVIS, libre: true,
        model: 'Non : il a peur de retourner au Msid, mais en se taisant il inquiète et met en colère sa mère, déjà seule et malheureuse ; il aurait dû lui parler.' },
      { q: 'Le fqih envoie un messager prendre des nouvelles de Sidi Mohammed. Comment trouvez-vous cette attitude ? Justifiez.', pts: 1, keys: AVIS, libre: true,
        model: 'Je la trouve bienveillante, car elle montre que le maître s’intéresse à son élève et à sa santé, malgré sa sévérité au Msid.' }
    ],
    writing: {
      sujet: 'Pour se faire respecter et imposer leur autorité à leurs enfants, certains parents ont recours à l’insulte et à l’humiliation. Qu’en pensez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue en l’appuyant par des arguments pertinents et des exemples précis.',
      ar: 'لفرض احترامهم وسلطتهم على أبنائهم، يلجأ بعض الآباء إلى الشتم والإهانة. ما رأيك؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: 'Discours 5 pts (conformité à la consigne 2 · cohérence de l’argumentation 1,5 · structure du texte 1,5) · Langue 5 pts (syntaxe, vocabulaire, orthographe, conjugaison, ponctuation : 1 pt chacun)',
      plan: ['Introduction : Lalla Zoubida insulte son fils quand il se tait ; l’insulte peut-elle fonder l’autorité ?',
        'Non : l’insulte blesse, fait perdre confiance et crée la peur au lieu du respect.',
        'Elle pousse au mensonge, à la révolte ou au repli ; l’enfant reproduit la violence.',
        'Ce qui marche : dialogue, règles claires, sanctions justes, exemple des parents.',
        'Conclusion : le respect se gagne par l’affection et la fermeté, pas par l’humiliation.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida traite son fils de « fils de chien » parce qu’il ne répond pas. Beaucoup de parents croient ainsi se faire respecter. Je pense au contraire que l’insulte et l’humiliation détruisent l’autorité au lieu de la construire.',
        'D’abord, une insulte blesse l’enfant et lui fait perdre confiance en lui. Il obéit peut-être sur le moment, mais par peur, non par respect. Ensuite, un enfant humilié se ferme : il cache ses fautes, ment pour éviter les cris, ou se révolte à l’adolescence. Enfin, il risque de reproduire plus tard cette violence avec ses propres enfants.',
        'Les parents ont pourtant d’autres moyens : expliquer les règles, écouter, punir de façon juste et mesurée, et surtout donner l’exemple. Un père qui parle calmement à son fils après une mauvaise note obtient souvent plus d’efforts qu’un père qui l’insulte devant ses frères.',
        'En conclusion, l’autorité véritable repose sur l’affection et la fermeté. L’enfant respecte les parents qui le respectent.'
      ]
    },
    source: src('tanger-tetouan-al-hoceima-2022'),
    corrige: { url: 'https://moutamadris.ma/wp-content/uploads/2023/06/%D8%A7%D9%84%D8%A5%D9%85%D8%AA%D8%AD%D8%A7%D9%86-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%86%D8%B3%D9%8A%D8%A9-2022-%D8%AC%D9%87%D8%A9-%D8%B7%D9%86%D8%AC%D8%A9-%D8%AA%D8%B7%D9%88%D8%A7%D9%86-%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%85%D8%A9-%D8%A7%D9%84%D8%AF%D9%88%D8%B1%D8%A9-%D8%A7%D9%84%D8%B9%D8%A7%D8%AF%D9%8A%D8%A9.pdf' }
  },

// ------------------------------------------------------------ Béni Mellal-Khénifra 2021 · La Boîte à merveilles
  {
    id: 'reel-bmk-2021', type: 'reel', book: 'boite', title: 'Le matin de l’Achoura',
    region: 'Béni Mellal-Khénifra', city: 'Béni Mellal', year: 2021, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 7, desc: 'Le matin de l’Achoura, tout le monde se lève tôt : selon une croyance, celui qui reste au lit ce jour-là sera paresseux toute l’année. L’enfant porte ses habits neufs, trop grands pour lui : il perd ses babouches à chaque pas, mais il est heureux. Son père lui donne une pièce et le cierge acheté pour le maître. Dans les rues éclairées, les passants sourient ; l’enfant presse le pas vers le Msid, transformé par les lampes en un décor de féerie, où les élèves chantent sous la direction du fqih. Il se sent un prince, membre d’une confrérie de jeunes seigneurs autour d’un roi de légende.' },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, date de publication, auteur, nationalité (0,25 × 4).', pts: 1, keys: ['Boîte à merveilles', 'Sefrioui', '1954', 'marocain'],
        model: 'La Boîte à merveilles ; 1954 ; Ahmed Sefrioui ; marocaine.' },
      { q: 'Lesquels de ces événements précèdent le texte ? a) Maâlem Abdeslam a pris Sidi Mohammed chez le coiffeur. b) Il a emmené le narrateur au bain maure. c) Il a acheté des jouets à son fils. (0,5 × 2)', pts: 1, keys: ['a', 'c'],
        model: 'a) et c) : le père l’a emmené chez le coiffeur et lui a acheté des jouets (dont une trompette et un tambourin).' },
      { q: '« Ceux qui resteraient au lit un matin comme celui-ci se sentiraient, durant douze mois, indolents, paresseux. » a) Selon le narrateur, pourquoi tout le monde devait-il se réveiller tôt le jour de l’Achoura ? b) S’agit-il d’une réalité ou d’une croyance populaire ? (0,5 + 0,5)', pts: 1, keys: ['paresseux|indolent|douze mois', 'croyance'],
        model: 'a) Pour ne pas être indolent et paresseux pendant les douze mois suivants. b) D’une croyance populaire.' },
      { q: 'a) Sidi Mohammed était-il gêné dans ses nouveaux vêtements ? b) Relevez un indice du texte qui le montre. (0,5 + 0,5)', pts: 1, keys: ['oui', 'babouches|taille'],
        model: 'a) Oui. b) « Je perdais mes babouches tous les trois pas » ; ni les vêtements ni les chaussures n’étaient à sa taille.' },
      { q: 'Vrai ou faux ? Justifiez. a) Les parents ont acheté à leur enfant des vêtements serrés. b) L’enfant était ravi de porter ces vêtements. (0,5 × 2)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : ils sont trop grands, il perd ses babouches. b) Vrai : « Mais j’étais heureux. »' },
      { q: 'De « je faillis lâcher… » à « je poussai la porte du Msid », Sidi Mohammed est excité et pressé de rejoindre ses camarades. Relevez deux indices qui le confirment (0,5 × 2).', pts: 1, keys: ['enthousiasme|cierge', 'hâtais|pas'],
        model: '« Je faillis lâcher mon cierge d’enthousiasme » ; « Je hâtais le pas ».' },
      { q: 'a) Relevez deux mots du champ lexical de la fête. b) Quel trait de caractère du narrateur ce climat de fête met-il en valeur : solitaire ou imaginatif ? (0,25 × 2 + 0,5)', pts: 1, keys: ['féerie|chant|gaîté|lumière|lampes|fête|cantiques', 'imaginatif'],
        model: 'a) Par exemple : féerie, chantant, gaîté, lampes, cantiques. b) Imaginatif : il se voit en prince, au milieu de jeunes seigneurs.' },
      { q: '« Je devenais un membre d’une congrégation de jeunes seigneurs… sous la direction d’un roi de légende… » Complétez le tableau : comparé / comparant (le narrateur et ses camarades → ? ; ? → un roi de légende). (0,5 × 2)', pts: 1, keys: ['seigneurs', 'fqih|maître'],
        model: 'Le narrateur et ses camarades sont comparés à de jeunes seigneurs ; le fqih (le maître) est comparé à un roi de légende.' },
      { q: 'Les parents du narrateur achètent à leur enfant des vêtements trop grands. D’après vous, doit-on écouter les enfants pour choisir leurs vêtements ? Pourquoi ?', pts: 1, keys: AVIS,
        model: 'Oui, en partie : l’enfant doit se sentir à l’aise et donner son avis, car c’est lui qui porte les vêtements ; mais les parents gardent le dernier mot pour le prix et l’utilité.' },
      { q: 'Appréciez-vous le climat dans lequel se déroulait l’Achoura durant l’enfance du narrateur ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Oui, car la fête réunissait toute la ville : les rues illuminées, les sourires des passants et les chants au Msid créaient une joie simple et partagée.' }
    ],
    writing: {
      sujet: 'À l’occasion de l’Achoura, les avis sont partagés sur certaines pratiques et certains rituels : des jeunes n’hésitent pas à attaquer les passants pour les asperger d’eau (« lemouiller ») ou à allumer de grands feux sur les espaces publics. Que pensez-vous de ces comportements ? Rédigez un texte argumentatif où vous exprimez votre point de vue, justifié à l’aide d’arguments et d’exemples pertinents.',
      ar: 'بمناسبة عاشوراء، تختلف الآراء حول بعض الممارسات والطقوس: إذ لا يتردد بعض الشباب في مهاجمة المارة لرشهم بالماء أو إشعال النيران في الأماكن العامة. ما رأيك في هذه السلوكات؟ اكتب نصا حجاجيا تعبر فيه عن وجهة نظرك معللا إياها بحجج وأمثلة مناسبة.',
      grille: 'Discours 5 pts (conformité à la consigne 3 · cohérence de l’argumentation 1 · structure du texte 1) · Langue 5 pts (syntaxe, vocabulaire, orthographe, conjugaison, ponctuation : 1 pt chacun)',
      plan: ['Introduction : l’Achoura de Sidi Mohammed, une fête de lumière et de chants ; aujourd’hui, certaines pratiques inquiètent.',
        'Ce qui pose problème : agresser des passants, les feux dangereux (brûlures, incendies, pétards), le gaspillage d’eau.',
        'Ce qu’il faut garder : les traditions de partage, les jouets, la zakat, les repas en famille, l’eau jetée entre amis consentants.',
        'Conclusion : fêter, oui, mais dans le respect des autres et de la sécurité.'],
      model: [
        'Dans La Boîte à merveilles, l’Achoura est une fête douce : des habits neufs, des jouets, des rues illuminées et des chants au Msid. Aujourd’hui, certains jeunes la fêtent autrement, en aspergeant les passants ou en allumant de grands feux. Je pense que ces comportements trahissent l’esprit de la fête.',
        'D’abord, attaquer des passants, même avec de l’eau, c’est imposer sa joie à ceux qui ne l’ont pas choisie : une personne âgée peut tomber, un employé arrive trempé au travail. Ensuite, les feux et les pétards sont dangereux : chaque année, des enfants sont brûlés et des voitures ou des arbres prennent feu. Enfin, dans un pays qui manque d’eau, la gaspiller dans la rue n’a pas de sens.',
        'L’Achoura a pourtant de belles traditions à garder : offrir des jouets aux enfants, partager la zakat avec les pauvres, se réunir en famille autour des fruits secs. On peut même jouer avec l’eau entre amis qui sont d’accord, dans un lieu prévu.',
        'En conclusion, fêter l’Achoura, oui, mais en respectant les autres et la sécurité de tous : c’est ainsi que la fête reste une joie pour chacun.'
      ]
    },
    source: src('beni-mellal-khenifra-2021')
  },

// ------------------------------------------------------------ Dakhla-Oued Ed-Dahab 2021 · La Boîte à merveilles
  {
    id: 'reel-dod-2021', type: 'reel', book: 'boite', title: 'Le chef des frotteurs',
    region: 'Dakhla-Oued Ed-Dahab', city: 'Dakhla', year: 2021, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et professionnelles',
    extrait: { chapter: 6, desc: 'Avant l’Achoura, on nettoie le Msid. Le fqih impose le silence et décide que seuls les grands blanchiront les murs à la chaux ; les petits attendent, déçus, toute la journée. Le lendemain, le narrateur est nommé chef des frotteurs. Les élèves portent l’eau depuis la fontaine d’une zaouïa voisine, inondent le sol, frottent, se bousculent et se taquinent. Le narrateur travaille avec ardeur malgré la fatigue et dit adieu, pour un temps, aux leçons et aux planchettes. Le soir, mort de fatigue mais très fier, il raconte ses exploits à ses parents.' },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, genre littéraire, nom de l’auteur, date de naissance de l’auteur (0,25 × 4).', pts: 1, keys: BAM.concat(['1915']),
        model: 'La Boîte à merveilles ; roman autobiographique ; Ahmed Sefrioui ; né en 1915.' },
      { q: 'Vrai ou faux ? a) Le narrateur, Sidi Mohammed, a beaucoup d’amis. b) L’école coranique se trouve à quelques pas de Dar Chouafa. c) Le narrateur déteste le Msid à cause de la baguette de cognassier. d) Les élèves disposent d’une semaine pour préparer le Msid à la fête de l’Achoura. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : c’est un enfant solitaire. b) Vrai. c) Vrai. d) Faux (corrigé officiel).' },
      { q: 'Dans le premier paragraphe, relevez : a) une expression montrant que les élèves font du bruit avant l’intervention du fqih ; b) deux verbes montrant que le fqih a un caractère autoritaire. (0,5 + 0,5)', pts: 1, keys: ['imposa silence', 'imposa|décréta|releva|chargeât'],
        model: 'a) « Le maître nous imposa silence. » b) Par exemple : « imposa » et « décréta » (aussi « releva »).' },
      { q: 'a) Pour quelle raison le narrateur n’est-il pas chargé de passer les murs à la chaux ? b) Pourquoi devient-il important le lendemain du blanchiment ? (0,5 + 0,5)', pts: 1, keys: ['petit|grands', 'chef des frotteurs'],
        model: 'a) Parce qu’il est petit : le fqih décide que seuls les grands blanchiront les murs. b) Parce qu’il est nommé chef des frotteurs.' },
      { q: 'a) Dans quelle ambiance se déroulent les activités du lendemain : tristesse et dégoût, enthousiasme et rivalité, ou insouciance et désintérêt ? b) Justifiez par un indice du texte. (0,5 + 0,5)', pts: 1, keys: ['enthousiasme', 'sérieux|énergie|heureux|bousculé|insulté|paresseux'],
        model: 'a) Enthousiasme et rivalité. b) « Je pris très au sérieux mon travail », « bousculé par celui-ci, insulté par celui-là, j’étais heureux ! »' },
      { q: 'a) Le narrateur a-t-il hâte de reprendre les cours au Msid ? Justifiez par une expression du texte. b) Citez deux sentiments éprouvés par le narrateur pendant la journée du lavage. (0,5 + 0,5)', pts: 1, keys: ['non|adieu', 'responsabilit|enthousiasme|bonheur|liberté|fierté|fier'],
        model: 'a) Non : « Adieu les leçons, les récitations collectives, les planchettes rigides, rébarbatives, inhumaines ! » b) Par exemple : la fierté et le bonheur (aussi l’enthousiasme, la responsabilité, la liberté).' },
      { q: '« Le soir, je revins à la maison mort de fatigue. » a) Quelle figure de style identifiez-vous ? b) Quel est l’effet produit ? (0,5 + 0,5)', pts: 1, keys: ['hyperbole', 'fatigue|épuisement|insist'],
        model: 'a) Une hyperbole. b) Elle insiste sur le grand épuisement du narrateur après ses efforts.' },
      { q: '« Le fqih décréta que, seuls, les grands étaient admis à passer les murs au lait de chaux. » Indiquez la proposition principale, la subordonnée, le subordonnant et la nature de la subordonnée (0,25 × 4).', pts: 1, keys: ['Le fqih décréta', 'que', 'complétive|conjonctive'],
        model: 'Principale : « Le fqih décréta » ; subordonnée : « que, seuls, les grands étaient admis à passer les murs au lait de chaux » ; subordonnant : « que » ; nature : proposition subordonnée conjonctive complétive.' },
      { q: 'Certaines personnes s’épuisent au travail au point d’abîmer leur santé. Faudrait-il, selon vous, tricher au travail pour éviter ces problèmes ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Non : tricher fait perdre la confiance et peut coûter son emploi ; il vaut mieux organiser son travail, prendre de vraies pauses et demander de l’aide quand la charge est trop lourde.' },
      { q: 'Qu’est-ce qui vous tente le plus : un travail qui vous passionne sans vous rendre riche, ou un travail que vous n’aimez pas mais qui paie beaucoup ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Un travail qui me passionne, car on y passe une grande partie de sa vie : la motivation et le bonheur de chaque jour comptent plus qu’un gros salaire.' }
    ],
    writing: {
      sujet: 'Pour subvenir aux besoins de la famille, certains parents poussent leurs enfants à travailler au lieu d’aller à l’école. Ainsi, beaucoup d’enfants travaillent dans le monde, malgré l’interdiction du travail des mineurs par la loi. Le travail des enfants est-il profitable et rentable pour leur famille et pour la société ? Rédigez un texte où vous développez votre point de vue à l’aide d’arguments cohérents appuyés d’exemples.',
      ar: 'لسد حاجيات الأسرة، يدفع بعض الآباء أبناءهم إلى العمل بدل الذهاب إلى المدرسة. وهكذا يعمل عدد كبير من الأطفال في العالم رغم أن القانون يمنع تشغيل القاصرين. هل عمل الأطفال مفيد ومربح لأسرهم وللمجتمع؟ اكتب نصا تطور فيه وجهة نظرك بحجج متماسكة مدعمة بأمثلة.',
      grille: 'Discours 5 pts (conformité à la consigne 1 · cohérence de l’argumentation 2 · structure du texte 2) · Langue 5 pts',
      plan: ['Introduction : le travail du Msid rend Sidi Mohammed fier, mais le vrai travail des enfants est autre chose.',
        'Un gain apparent : un petit salaire tout de suite pour une famille pauvre.',
        'Un coût réel : santé abîmée, exploitation, abandon de l’école, pauvreté qui se transmet.',
        'Pour la société : main-d’œuvre sans qualification, retard du pays ; solutions : aides aux familles, école obligatoire.',
        'Conclusion : le travail des enfants n’est pas rentable ; l’école est le meilleur investissement.'],
      model: [
        'Dans La Boîte à merveilles, Sidi Mohammed est fier d’avoir frotté le sol du Msid pour la fête. Mais ce jeu d’une journée n’a rien à voir avec le travail quotidien de millions d’enfants. Je pense que ce travail n’est rentable ni pour les familles ni pour la société.',
        'Certes, pour une famille pauvre, le salaire d’un enfant semble aider tout de suite à payer le pain ou le loyer. Mais ce gain est faible et le prix est lourd : l’enfant abîme sa santé, il est souvent exploité, et surtout il quitte l’école. Adulte, il n’aura aucun diplôme et restera pauvre, comme ses parents : la misère se transmet.',
        'La société y perd aussi : un pays qui fait travailler ses enfants manque plus tard de médecins, d’ingénieurs et d’artisans qualifiés. C’est pourquoi la loi interdit le travail des mineurs, et l’État doit aider les familles, par exemple avec des bourses scolaires, pour que les enfants restent en classe.',
        'En conclusion, le travail des enfants rapporte un peu aujourd’hui mais coûte beaucoup demain. Le meilleur investissement d’une famille et d’un pays reste l’école.'
      ]
    },
    source: src('dakhla-oued-ed-dahab-2021')
  },

// ------------------------------------------------------------ Laâyoune-Sakia El Hamra 2021 · La Boîte à merveilles
  {
    id: 'reel-lay-2021', type: 'reel', book: 'boite', title: 'La bagarre avec Zineb',
    region: 'Laâyoune-Sakia El Hamra', city: 'Laâyoune', year: 2021, session: 'Session normale (juin)', filiere: 'Sciences économiques et gestion',
    extrait: { chapter: 6, desc: 'Le chat de Zineb a emporté la chaînette, le plus beau bijou de l’enfant. Sa mère appelle les voisines à l’aide et tout le monde court sur la terrasse, mais le chat grimpe le long d’un mur très haut. Furieux, l’enfant accuse Zineb d’avoir envoyé le chat le voler. Il se jette sur elle : ongles dans les joues, cheveux arrachés, coups de pied ; elle lui tire les oreilles, le renverse et lui marche sur la poitrine. Les femmes crient et reçoivent des coups en voulant les séparer. Enfin sa mère l’emmène, lui lave le visage et le couche, encore secoué de sanglots.' },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, auteur, genre littéraire, une autre œuvre de l’auteur (0,25 × 4).', pts: 1, keys: BAM.concat(['Chapelet d’ambre|Jardin des sortilèges|Maison de servitude']),
        model: 'La Boîte à merveilles ; Ahmed Sefrioui ; roman autobiographique ; Le Chapelet d’ambre (ou Le Jardin des sortilèges, La Maison de servitude).' },
      { q: 'Pour situer le texte, vrai ou faux ? a) Le chat appartient à Zineb. b) Le narrateur voulait associer le chat à sa joie. c) Le chat resta près de Sidi Mohammed. d) Le narrateur voulait récupérer sa chaîne d’or. (0,25 × 4)', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Vrai. c) Faux : il s’enfuit le long du mur. d) Vrai (corrigé officiel).' },
      { q: 'Pourquoi tout le monde se précipite-t-il sur la terrasse ?', pts: 1, keys: ['chaîne|chaînette|bijou|récupérer'],
        model: 'Pour aider Sidi Mohammed à récupérer sa chaînette d’or emportée par le chat.' },
      { q: '« Le chat s’usait les griffes à grimper le long du mur » veut dire : A) le chat faisait un grand effort pour grimper le mur ; B) le chat grimpa le mur facilement.', pts: 1, keys: ['grand effort|A\\)'],
        model: 'A) Le chat faisait un grand effort pour grimper le long du mur.' },
      { q: 'Relevez deux actions accomplies par Sidi Mohammed et deux par Zineb pendant leur dispute (0,25 × 4).', pts: 1, keys: ['ongles|cheveux|coups de pied', 'oreilles|renvers|poitrine'],
        model: 'Sidi Mohammed : il lui enfonce les ongles dans les joues, lui arrache les cheveux par touffes, lui donne des coups de pied dans le ventre. Zineb : elle lui tire les oreilles, le renverse par terre, lui marche sur la poitrine.' },
      { q: 'Les femmes voulaient séparer les deux adversaires. Était-ce facile ? Justifiez par le texte. (0,5 + 0,5)', pts: 1, keys: ['non', 'criaient|coups'],
        model: 'Non : les femmes criaient, essayaient de les séparer et recevaient elles-mêmes des coups de poing et des coups de tête des deux adversaires.' },
      { q: 'Relevez quatre termes ou expressions du champ lexical de la fureur (0,25 × 4).', pts: 1, keys: ['furieux|colère|indignation|rage|violence'],
        model: 'Furieux, je suffoquais de colère et d’indignation, ma rage se déchaîna, avec violence.' },
      { q: '« Le long d’un mur d’une hauteur vertigineuse » : la figure de style est-elle un oxymore, une hyperbole ou une comparaison ?', pts: 1, keys: ['hyperbole'],
        model: 'Une hyperbole : le mur paraît immense aux yeux de l’enfant.' },
      { q: 'À votre avis, est-il vrai que les voisins d’autrefois étaient meilleurs que ceux d’aujourd’hui ? Justifiez.', pts: 1, keys: AVIS,
        model: 'En partie, oui : autrefois, comme à Dar Chouafa, les voisins accouraient au moindre problème ; aujourd’hui, en ville, beaucoup ne se connaissent plus, même si la solidarité existe encore.' },
      { q: 'À la place de Sidi Mohammed, feriez-vous la même chose (vous battre) ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Non, car la violence ne m’aurait pas rendu ma chaînette ; j’aurais expliqué ce qui s’était passé et demandé à un adulte de m’aider.' }
    ],
    writing: {
      sujet: 'Certaines personnes interviennent pour mettre fin à une dispute ; d’autres préfèrent rester à l’écart, comme des spectateurs. Qu’en pensez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue appuyé par des arguments et des exemples pertinents.',
      ar: 'يتدخل بعض الناس لوضع حد لشجار، بينما يفضل آخرون البقاء بعيدا كمتفرجين. ما رأيك؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك مدعمة بحجج وأمثلة مناسبة.',
      grille: 'Respect de la consigne 1 pt · Pertinence des arguments 3 pts · Cohérence et progression des idées 3 pts · Langue 3 pts',
      plan: ['Introduction : les voisines de Dar Chouafa séparent les enfants ; faut-il intervenir dans une dispute ?',
        'Oui : éviter les blessures, calmer, protéger le plus faible ; c’est un devoir de solidarité.',
        'Avec prudence : ne pas prendre de coups, appeler un adulte ou la police si c’est dangereux, ne pas filmer.',
        'Conclusion : rester spectateur, c’est laisser faire ; intervenir avec sagesse.'],
      model: [
        'Dans La Boîte à merveilles, les voisines courent séparer Sidi Mohammed et Zineb, même si elles reçoivent des coups. Aujourd’hui, dans la rue ou à la sortie du lycée, beaucoup préfèrent regarder, ou même filmer. Je pense qu’il faut intervenir, mais avec prudence.',
        'D’abord, intervenir peut éviter des blessures graves : une simple dispute peut devenir dangereuse en quelques secondes. Ensuite, quelqu’un de calme qui s’interpose aide souvent les adversaires à retrouver leur sang-froid et à parler. Enfin, c’est un devoir de solidarité, surtout quand l’un des deux est plus faible.',
        'Cependant, il faut savoir comment agir : si la bagarre est violente ou si une arme apparaît, mieux vaut appeler un adulte, un surveillant ou la police que de risquer sa vie. Filmer la scène pour la publier, au contraire, humilie les victimes et ne règle rien.',
        'En conclusion, rester spectateur, c’est laisser faire. Il faut intervenir, avec sagesse et selon le danger, pour que la dispute ne devienne pas un drame.'
      ]
    },
    source: src('laayoune-sakia-el-hamra-2021')
  },

// ------------------------------------------------------------ Oriental 2021 · La Boîte à merveilles
  {
    id: 'reel-or-2021', type: 'reel', book: 'boite', title: 'Encore une dispute entre voisines',
    region: 'Oriental', city: 'Oujda', year: 2021, session: 'Session normale (juin)', filiere: 'Filières scientifiques, techniques et économiques',
    extrait: { chapter: 1, desc: 'Le soir, le père demande à sa femme, qui pleure, si elle s’est encore disputée. Elle explose : la femme du fabricant de charrues a sali son linge propre en étendant ses vieux vêtements le lundi, jour de sa lessive ; elle la traite de créature dégoûtante et sale, et se vante de sa propre patience. La voix de Rahma s’élève dans la nuit pour la défendre, et la querelle reprend de fenêtre en fenêtre, dans les cris et les injures. Le vacarme devient si terrible que l’enfant s’écroule, sans connaissance, aux pieds de sa mère.' },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, auteur, genre, personnage principal (0,25 × 4).', pts: 1, keys: BAM.concat(['Mohammed']),
        model: 'La Boîte à merveilles ; Ahmed Sefrioui ; roman autobiographique ; Sidi Mohammed.' },
      { q: 'Vrai ou faux ? a) Lalla Aïcha est la mère du narrateur. b) La famille du narrateur habite à Rabat. c) Rahma est la voisine du narrateur. d) Maâlem Abdeslam est le père du narrateur. (0,25 × 4)', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : c’est Lalla Zoubida ; Lalla Aïcha est son amie. b) Faux : elle habite à Fès. c) Vrai. d) Vrai.' },
      { q: 'La mère du narrateur a l’habitude de se disputer avec les voisines : relevez la phrase du texte qui le montre.', pts: 1, keys: ['encore disputée'],
        model: '« Avec qui t’es-tu encore disputée ? » (le mot « encore » montre l’habitude).' },
      { q: 'a) Avec qui la mère s’est-elle encore disputée ? b) Pourquoi ? (0,5 + 0,5)', pts: 1, keys: ['charrues', 'linge|lessive|haillons|souill'],
        model: 'a) Avec la femme du fabricant de charrues. b) Parce qu’elle a sali son linge propre en sortant ses vieux vêtements le lundi, jour de lessive de Lalla Zoubida.' },
      { q: 'La mère décrit sa voisine de manière dévalorisante : relevez deux indices (0,5 × 2).', pts: 1, keys: ['dégoûtante|pouilleuse|ne se lave jamais|haillons'],
        model: '« Cette dégoûtante créature », « Elle ne se lave jamais », « pouilleuse ».' },
      { q: 'Quel effet la dispute des deux femmes a-t-elle eu sur le narrateur ?', pts: 1, keys: ['écroul|connaissance|évanoui'],
        model: 'Il ne supporte plus le bruit et s’écroule, sans connaissance (évanoui), aux pieds de sa mère.' },
      { q: '« Tu connais ma patience », annonça ma mère à mon père. Réécrivez cet énoncé au discours indirect.', pts: 1, keys: ['qu’il connaissait sa patience|qu\'il connaissait sa patience'],
        model: 'Ma mère annonça à mon père qu’il connaissait sa patience.' },
      { q: '« La voix de Rahma troua la nuit. » a) La figure de style est-elle une comparaison, une hyperbole ou une personnification ? b) Par cette figure, on insiste sur : la voix forte de Rahma, la voix faible de Rahma, ou la belle voix de Rahma ? (0,5 + 0,5)', pts: 1, keys: ['hyperbole', 'voix forte'],
        model: 'a) Une hyperbole : la voix semble percer la nuit. b) Sur la voix forte de Rahma.' },
      { q: 'Dites, en une ou deux phrases, ce que vous pensez des voisins qui se disputent.', pts: 1, keys: AVIS,
        model: 'Je pense que c’est dommage, car des voisins vivent côte à côte et devraient s’entraider ; une petite gêne peut se régler par le dialogue plutôt que par les cris.' },
      { q: 'La mère du narrateur se croit supérieure à sa voisine. Dites, en une ou deux phrases, ce que vous en pensez.', pts: 1, keys: AVIS,
        model: 'Je ne suis pas d’accord, car personne n’est supérieur aux autres ; mépriser sa voisine ne fait qu’envenimer la querelle.' }
    ],
    writing: {
      sujet: '« Dans nos quartiers, certains voisins ont parfois recours à la violence pour régler leurs problèmes. » Comment jugez-vous ce comportement ? Rédigez un texte où vous justifiez votre point de vue à l’aide d’arguments et d’exemples.',
      ar: '«في أحيائنا، يلجأ بعض الجيران أحيانا إلى العنف لحل مشاكلهم.» كيف تحكم على هذا السلوك؟ اكتب نصا تعلل فيه وجهة نظرك بحجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : à Dar Chouafa, une histoire de linge devient une tempête de cris ; la violence entre voisins règle-t-elle quelque chose ?',
        'Je condamne : elle aggrave le conflit, blesse, choque les enfants, détruit la confiance.',
        'Les autres solutions : parler calmement, un médiateur (sage du quartier, syndic), règles communes, la justice en dernier recours.',
        'Conclusion : le bon voisinage est une valeur ; le dialogue protège tout le quartier.'],
      model: [
        'Dans La Boîte à merveilles, une simple histoire de linge étendu provoque entre voisines une dispute si violente que le petit Sidi Mohammed s’évanouit. Aujourd’hui encore, certains voisins règlent leurs problèmes par les insultes ou les coups. Je condamne fermement ce comportement.',
        'D’abord, la violence ne règle rien : elle transforme un petit désaccord en haine durable. Ensuite, elle peut blesser gravement et finir devant la police. Enfin, elle choque les enfants, qui grandissent dans la peur, comme le narrateur, ou qui apprennent à leur tour à frapper.',
        'Il existe d’autres solutions : frapper à la porte et parler calmement, demander l’aide d’un voisin respecté ou du syndic de l’immeuble, fixer ensemble des règles (jours de lessive, bruit le soir). Si le conflit est grave, on peut s’adresser aux autorités plutôt que de se faire justice soi-même.',
        'En conclusion, le bon voisinage est une valeur précieuse de notre culture. Le dialogue et le respect protègent la paix de tout le quartier.'
      ]
    },
    source: src('oriental-2021')
  },

// ------------------------------------------------------------ Rabat-Salé-Kénitra 2021 · La Boîte à merveilles
  {
    id: 'reel-rsk-2021', type: 'reel', book: 'boite', title: 'L’annonce du départ du père',
    region: 'Rabat-Salé-Kénitra', city: 'Rabat', year: 2021, session: 'Session normale (juin)', filiere: 'Pôle scientifique et technique',
    extrait: { chapter: 9, desc: 'Ruiné, le père annonce qu’il part un mois travailler loin de Fès et qu’il économisera tout son salaire. Un silence lourd et noir tombe sur la pièce. Aux yeux de l’enfant, ses parents deviennent des personnages de cauchemar ; une boule lui serre la poitrine, il se sent seul, au bord de l’Enfer. À l’aube, le père s’en va avec un sac de provisions préparé par la mère. Celle-ci reste prostrée, le visage dans les mains ; la mère et l’enfant se sentent abandonnés, comme orphelins, et redoutent la pitié humiliante des voisins. Pour le narrateur, le père est une protection invisible pour toute la famille.' },
    questions: [
      { q: 'Complétez le tableau : auteur, titre, genre, siècle (0,25 × 4).', pts: 1, keys: BAM.concat(['XX|20']),
        model: 'Ahmed Sefrioui ; La Boîte à merveilles ; roman autobiographique ; XXe siècle (publié en 1954).' },
      { q: 'Pour situer le passage : a) Pour quelle raison le père quitte-t-il sa femme et son fils ? b) Quel métier va-t-il exercer ? (0,5 × 2)', pts: 1, keys: ['ruin|capital|argent', 'moissonneur|moisson'],
        model: 'a) Il est ruiné : il a perdu tout son capital et part gagner de l’argent. b) Il va travailler comme moissonneur, à la campagne.' },
      { q: '« Un grand silence s’établit, un silence lourd, moite, huileux et noir comme la suie. » a) À quoi est dû ce silence ? b) Relevez deux figures de style de cette phrase. (1 + 0,5 × 2)', pts: 2, keys: ['départ|annonce|partir', 'comparaison', 'énumération|gradation|répétition'],
        model: 'a) À l’annonce du départ du père, qui laisse toute la famille sous le choc. b) Une comparaison (« noir comme la suie ») et une énumération d’adjectifs (« lourd, moite, huileux et noir ») ; on peut aussi citer la répétition du mot « silence ».' },
      { q: 'Dans le paragraphe « Mes parents… l’Enfer » : a) Quel est le sentiment dominant ? b) Justifiez à l’aide de quatre mots ou expressions. (0,5 + 0,5)', pts: 1, keys: ['peur|angoisse|tristesse|détresse', 'cauchemar|agressif|boule|Enfer|solitude'],
        model: 'a) La peur et la détresse (l’angoisse). b) « personnages de cauchemar », « agressif », « une boule se forma dans ma poitrine », « abandonné aux portes de l’Enfer ».' },
      { q: 'Mettez au discours indirect : Mon père nous annonça : « Je vous laisserai seuls pendant un mois. Je tâcherai de ne rien dépenser de mon salaire. »', pts: 1, keys: ['qu’il nous laisserait|qu\'il nous laisserait', 'tâcherait'],
        model: 'Mon père nous annonça qu’il nous laisserait seuls pendant un mois et qu’il tâcherait de ne rien dépenser de son salaire.' },
      { q: 'Complétez par deux mots ou expressions du texte par ligne : réactions et sentiments après le départ du père — la femme ; la femme et l’enfant. (0,25 × 4)', pts: 1, keys: ['prostrée|visage caché|mains', 'abandonnés|orphelins'],
        model: 'La femme : prostrée sur son lit, le visage caché dans ses deux mains. La femme et l’enfant : ils se sentent abandonnés, comme devenus orphelins.' },
      { q: 'a) Comment les voisins réagiraient-ils au départ du père ? b) Pourquoi le narrateur craint-il cette réaction ? (0,5 + 0,5)', pts: 1, keys: ['pitié', 'humili|mépris'],
        model: 'a) Ils montreraient une pitié exagérée, ostentatoire. b) Parce que cette pitié serait plus humiliante que le pire mépris.' },
      { q: 'Que pensez-vous de la décision du père de quitter sa famille ? Répondez en deux lignes au plus.', pts: 2, keys: AVIS,
        model: 'Je l’approuve, car il ne fuit pas : il part travailler dur pour nourrir sa famille et revenir. C’est un sacrifice courageux, même s’il laisse sa femme et son fils dans la tristesse.' }
    ],
    writing: {
      sujet: 'Dans La Boîte à merveilles, les femmes sont, comme autrefois, ignorantes, soumises et superstitieuses. Pensez-vous qu’il en est toujours de même dans la société marocaine d’aujourd’hui ? Développez votre point de vue en vous appuyant sur des arguments et des exemples précis.',
      ar: 'في «الصندوق العجيب»، النساء جاهلات وخاضعات ومؤمنات بالخرافات كما كان الحال قديما. هل تعتقد أن الأمر ما يزال كذلك في المجتمع المغربي اليوم؟ طوّر وجهة نظرك معتمدا على حجج وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : Lalla Zoubida, illettrée, dépendante de son mari, croit aux voyants et aux marabouts ; qu’en est-il aujourd’hui ?',
        'Non, la situation a beaucoup changé : scolarisation des filles, réussite au bac et à l’université, métiers, Code de la famille (2004).',
        'Mais tout n’est pas réglé : analphabétisme rural, mariage précoce, inégalités au travail, certaines superstitions persistent.',
        'Conclusion : la femme marocaine n’est plus celle de Dar Chouafa ; poursuivre l’effort par l’école.'],
      model: [
        'Dans La Boîte à merveilles, Lalla Zoubida ne sait pas lire, dépend entièrement de son mari et consulte voyants et marabouts pour régler ses malheurs. Je pense que la femme marocaine d’aujourd’hui n’est plus dans cette situation, même si des progrès restent à faire.',
        'D’abord, les filles vont à l’école comme les garçons : elles réussissent souvent mieux au baccalauréat et sont nombreuses à l’université. Ensuite, elles exercent tous les métiers : médecins, enseignantes, ingénieures, cheffes d’entreprise ou députées. Enfin, le Code de la famille de 2004 leur a donné des droits nouveaux dans le mariage et le divorce. Elles ne sont donc plus ni ignorantes ni soumises par principe.',
        'Cependant, tout n’est pas réglé : dans certaines campagnes, des filles quittent encore l’école trop tôt ou sont mariées jeunes, et certaines superstitions survivent, chez les femmes comme chez les hommes.',
        'En conclusion, la femme marocaine a beaucoup changé depuis l’époque de Lalla Zoubida. Pour que ce progrès touche toutes les femmes, l’école reste la clé.'
      ]
    },
    source: src('rabat-sale-kenitra-2021')
  },

// ------------------------------------------------------------ Béni Mellal-Khénifra 2022 · La Boîte à merveilles + Antigone
  {
    id: 'reel-bmk-2022', type: 'reel', book: 'boite', alsoBook: 'antigone', title: 'Deux textes : le chat de Zineb et la chienne Douce',
    region: 'Béni Mellal-Khénifra', city: 'Béni Mellal', year: 2022, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques et techniques',
    extrait: { chapter: 6, desc: 'Texte 1 (La Boîte à merveilles, chap. 6) : un chat vient ronronner contre l’enfant, qui veut l’associer à sa joie et lui montre les trésors de sa boîte. Le chat touche la chaînette, l’enfant essaie de la lui reprendre ; le chat se fâche, s’enfuit avec et grimpe un mur très haut. Furieux, l’enfant accuse Zineb, à qui le chat appartient. Texte 2 (Antigone, partie 4) : Antigone fait promettre à la Nourrice de ne pas gronder sa chienne Douce, de lui parler comme à une personne et, si elle est trop triste, de la faire tuer plutôt que de la laisser attendre à la porte. La Nourrice ne comprend pas et la croit folle ; Hémon paraît.' },
    questions: [
      { q: 'Complétez le tableau : source et genre littéraire du texte 1 et du texte 2 (0,25 × 4).', pts: 1, keys: ['Boîte à merveilles', 'Antigone', 'autobiograph', 'tragédie|théâtre'],
        model: 'Texte 1 : La Boîte à merveilles (Ahmed Sefrioui), roman autobiographique. Texte 2 : Antigone (Jean Anouilh), tragédie moderne (théâtre).' },
      { q: 'a) Texte 1 : quel triste événement précède ce passage ? b) Texte 2 : s’agit-il de la première ou de la deuxième entrevue entre Antigone et sa Nourrice ? (0,5 + 0,5)', pts: 1, keys: ['coiffeur|barbier', 'deuxième'],
        model: 'a) La mort du coiffeur, le maître de l’enfant chez qui il allait (chapitre 5). b) La deuxième entrevue : la Nourrice revient la consoler après la scène avec Ismène.' },
      { q: 'a) Texte 1 : à quel objet concret renvoie « mon univers » dans « ouvrir les portes de mon univers » ? b) Texte 2 : à quoi pense Antigone quand elle dit « Si moi, pour une raison ou pour une autre, je ne pouvais plus lui parler… » ? (0,5 + 0,5)', pts: 1, keys: ['boîte', 'mort|mourir'],
        model: 'a) À sa boîte à merveilles, où il garde ses trésors. b) À sa mort prochaine : elle sait qu’elle va mourir pour avoir enterré Polynice.' },
      { q: 'D’après les mots soulignés, l’animal est-il évoqué « avec amour » ou « avec mépris » dans le texte 1 (« maudit », « démon ») et dans le texte 2 (« ne la gronderas », « tu lui parleras ») ? (0,5 × 2)', pts: 1, keys: ['mépris', 'amour'],
        model: 'Texte 1 : avec mépris (le chat est un « maudit », un « démon »). Texte 2 : avec amour (Antigone veut qu’on la traite avec douceur).' },
      { q: 'Complétez : a) Le chat est en colère parce que… b) Le narrateur est furieux parce que… (0,5 × 2)', pts: 1, keys: ['arracher|reprendre', 'chaîne|chaînette|bijou'],
        model: 'a) Le chat est en colère parce que l’enfant essaie de lui arracher la chaînette. b) Le narrateur est furieux parce que le chat lui a volé sa chaînette, son plus beau bijou, et ne la rend pas.' },
      { q: '« Il se mit en colère, s’affola et partit en flèche. » a) Gradation ou énumération ? b) Effet recherché : mettre en valeur l’intensité ou souligner l’opposition ? (0,5 + 0,5)', pts: 1, keys: ['gradation', 'intensité'],
        model: 'a) Une gradation. b) Elle met en valeur l’intensité de la réaction du chat.' },
      { q: 'Texte 2 : la Nourrice ne semble pas comprendre ce qui se passe dans la tête d’Antigone. Relevez deux indices (0,5 × 2).', pts: 1, keys: ['ne comprend pas|hausse les épaules|folle|idiote'],
        model: 'La didascalie « qui ne comprend pas », « hausse les épaules », « Mais tu es folle ce matin ! »' },
      { q: 'a) L’extrait du texte 2 se situe-t-il en début ou en fin de scène ? b) Quelle didascalie le précise ? (0,5 + 0,5)', pts: 1, keys: ['fin', 'Hémon paraît'],
        model: 'a) En fin de scène. b) « (Hémon paraît) » : un nouveau personnage arrive, la scène suivante commence.' },
      { q: 'Partagez-vous l’idée que les animaux sont mieux traités et respectés dans les pays développés que chez nous ? Justifiez.', pts: 1, keys: AVIS,
        model: 'En partie, oui : beaucoup de pays ont des lois et des refuges pour protéger les animaux, alors que chez nous on voit encore des chiens errants maltraités, même si beaucoup de familles soignent bien leurs animaux.' },
      { q: 'Adopteriez-vous un animal domestique ? Pourquoi ?', pts: 1, keys: AVIS,
        model: 'Oui, car un animal apporte de la compagnie et apprend la responsabilité ; mais il faut avoir le temps et les moyens de bien s’en occuper.' }
    ],
    writing: {
      sujet: 'De nos jours, de plus en plus de jeunes adoptent un chien de race. Ce phénomène mécontente ceux qui y voient une mode étrangère à notre société, avec des inconvénients pour les jeunes eux-mêmes, pour la famille et pour la société. Partagez-vous le point de vue de ces jeunes ? Exprimez votre point de vue dans une réflexion soutenue par des arguments et des exemples pertinents.',
      ar: 'في أيامنا، يتبنى عدد متزايد من الشباب كلابا من سلالات معينة. وتثير هذه الظاهرة استياء من يرون فيها موضة غريبة عن مجتمعنا لها مساوئ على الشباب أنفسهم وعلى الأسرة والمجتمع. هل تشاطر هؤلاء الشباب وجهة نظرهم؟ عبّر عن رأيك في نص مدعم بحجج وأمثلة مناسبة.',
      grille: GRILLE,
      plan: ['Introduction : Antigone aime Douce, l’enfant déteste le chat ; aujourd’hui des jeunes adoptent des chiens de race.',
        'Ce que les jeunes y gagnent : compagnie, sport, sens des responsabilités ; l’amour des animaux est universel.',
        'Les vrais inconvénients : coût, temps, place, voisins, chiens dangereux, mode passagère puis abandon.',
        'Conclusion : oui, si c’est un choix réfléchi et responsable, pas une mode.'],
      model: [
        'Antigone confie sa chienne Douce à sa Nourrice avec tendresse : l’amour des animaux n’est pas nouveau. Aujourd’hui, de nombreux jeunes Marocains adoptent un chien de race, et certains y voient une mode étrangère. Je partage l’avis de ces jeunes, à condition que leur choix soit responsable.',
        'D’abord, un chien est un compagnon fidèle qui aide à lutter contre la solitude. Ensuite, il oblige à sortir, à marcher, à faire du sport. Enfin, s’occuper d’un animal apprend la régularité et le sens des responsabilités : il faut le nourrir, le soigner, l’éduquer chaque jour.',
        'Cependant, les critiques ne sont pas sans fondement : un chien de race coûte cher en nourriture et en vétérinaire, il demande de la place et du temps, et certains chiens mal éduqués font peur aux voisins. Le pire est la mode passagère : après quelques mois, des chiens sont abandonnés dans la rue.',
        'En conclusion, adopter un chien n’est pas un problème en soi. Ce qui compte, c’est de le faire par amour et avec réflexion, en respectant l’animal, sa famille et ses voisins.'
      ]
    },
    source: src('beni-mellal-khenifra-2022')
  }
];
