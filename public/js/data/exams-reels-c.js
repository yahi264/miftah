// Real regional exams (examen régional, 1re année Bac), 2024-2026, from the scanned papers published on jihawi.page.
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
      { q: 'Créon a fait emmurer Antigone dans un trou. Que pensez-vous de cette punition ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS,
        model: 'Je la trouve cruelle et inhumaine : Antigone n’a fait qu’enterrer son frère. Une punition doit être juste et proportionnée, pas une mort lente dans le noir.' },
      { q: 'Le Messager raconte une scène terrible. Pensez-vous qu’il faudrait la jouer sur scène ? Pourquoi ?', pts: 1, keys: AVIS,
        model: 'Non : dans la tragédie, la mort violente n’est pas montrée par bienséance ; le récit du Messager laisse le spectateur imaginer l’horreur, ce qui la rend encore plus forte.' }
    ],
    writing: {
      sujet: 'De nos jours, certaines personnes manquent d’indulgence envers les personnes âgées : elles ne leur pardonnent pas facilement leurs erreurs. Qu’en pensez-vous ? Rédigez un texte argumentatif où vous développez votre point de vue à l’aide d’arguments et d’exemples pertinents.',
      ar: 'في أيامنا هذه، يفتقر بعض الناس إلى التسامح مع كبار السن: فلا يغفرون لهم أخطاءهم بسهولة. ما رأيك؟ اكتب نصا حجاجيا تعرض فيه وجهة نظرك بحجج وأمثلة وجيهة.',
      grille: GRILLE,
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
    source: src('draa-tafilalet-2024')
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
        model: 'C’est une répétition. Elle montre le doute et le désarroi d’Antigone : seule face à la mort, elle ne trouve plus de sens à son sacrifice.' },
      { q: 'Antigone dit : « Et Créon avait raison… ». Pensez-vous qu’elle a changé d’avis ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS,
        model: 'Elle doute, mais elle ne change pas vraiment d’avis : elle fait effacer cette phrase de la lettre et va jusqu’au bout de son refus. Ce moment de faiblesse la rend plus humaine.' },
      { q: 'Antigone a toujours dit « non » à Créon. Comment la trouvez-vous dans ce passage ? Répondez en deux ou trois lignes.', pts: 1, keys: AVIS,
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
    source: src('casablanca-settat-2024')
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
      { q: 'La peur de la mère de voir ses secrets divulgués vous semble-t-elle justifiée ? Pourquoi ?', pts: 1, keys: AVIS,
        model: 'Oui : dans une maison où vivent plusieurs familles, tout se sait vite et les voisines aiment bavarder. Protéger sa vie privée, surtout dans un moment difficile, est normal.' },
      { q: '« Elle me saisit par le bras et m’entraîna malgré ma résistance. » Trouvez-vous ce comportement de la mère normal ou déplacé face au désir de son enfant ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Normal : les grenades étaient vertes et pouvaient le rendre malade, et la famille n’avait pas d’argent à gaspiller. Elle aurait pu cependant lui expliquer son refus plus doucement.' }
    ],
    writing: {
      sujet: 'Aujourd’hui, de plus en plus de jeunes ont des demandes qui dépassent les moyens financiers de leurs parents : smartphones, vêtements de marque, argent de poche exagéré… Que pensez-vous de l’attitude de ces jeunes ? Rédigez un texte où vous donnez votre point de vue en l’appuyant par des arguments et des exemples pertinents.',
      ar: 'اليوم، يتزايد عدد الشباب الذين لديهم مطالب تفوق القدرة الشرائية لآبائهم: هواتف ذكية، ملابس من علامات تجارية، مصروف جيب مبالغ فيه... ما رأيك في موقف هؤلاء الشباب؟ اكتب نصا تعبر فيه عن وجهة نظرك معززا إياها بحجج وأمثلة وجيهة.',
      grille: 'Respect de la consigne, cohérence et structure de l’argumentation · Qualité de la langue (vocabulaire, syntaxe, ponctuation…)',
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
    source: src('beni-mellal-khenifra-2024')
  },

// ------------------------------------------------------------ Rabat-Salé-Kénitra 2024 · La Boîte à merveilles
  {
    id: 'reel-rsk-2024', type: 'reel', book: 'boite', title: 'Salama raconte le secret de Moulay Larbi',
    region: 'Rabat-Salé-Kénitra', city: 'Rabat', year: 2024, session: 'Session normale (juin)', filiere: 'Filières littéraires, scientifiques et techniques',
    extrait: { chapter: 11, desc: 'Chez Lalla Aïcha, la marieuse Salama raconte comment tout a commencé : au souk des épices, où elle achetait du henné, Moulay Larbi l’a abordée, l’air tourmenté. Riche, il souffre de ne pas avoir d’enfant et ne croit ni aux médecins ni aux remèdes : il lui demande de lui trouver une seconde épouse. Salama refuse d’abord, par affection pour Lalla Aïcha ; il insiste, lui demande de garder le secret pour ne pas blesser sa femme, et lui glisse une pièce d’argent.' },
    questions: [
      { q: 'Complétez le tableau : titre de l’œuvre, auteur, genre littéraire, date de parution. (0,25 × 4)', pts: 1, keys: BAM.concat(['1954']),
        model: 'Titre : La Boîte à merveilles ; auteur : Ahmed Sefrioui ; genre : roman autobiographique ; date : 1954.' },
      { q: 'Pour situer le passage, vrai ou faux ? a) Le narrateur et sa mère ont été invités chez Lalla Aïcha. b) Poussées par leur malheur, Lalla Aïcha et Lalla Zoubida ont consulté le voyant Si El Arafi. (Sur le sujet officiel, deux autres affirmations portent sur la saison et sur le métier de Moulay Larbi.)', pts: 1, keys: ['vrai'],
        model: 'a) Vrai : ils sont reçus chez Lalla Aïcha, où Salama arrive. b) Vrai : elles sont allées ensemble chez Si El Arafi (chapitre 10).' },
      { q: 'Que comptait faire Salama avant de rencontrer Moulay Larbi ?', pts: 1, keys: ['henné', 'Kebira|souk|épices|acheter'],
        model: 'Elle allait au souk des épices acheter du henné pour Kebira, la fille de son maître Moulay Abdeslem.' },
      { q: 'Moulay Larbi demande un « remède » à Salama. a) Lequel ? b) Quelle en est la raison principale ? (0,5 × 2)', pts: 1, keys: ['seconde épouse|deuxième femme', 'enfant|héritier'],
        model: 'a) Une seconde épouse. b) Il n’a pas d’enfant, pas d’héritier, et c’est la grande douleur de sa vie.' },
      { q: 'Relevez un indice pour chaque affirmation : a) Moulay Larbi veut rester discret pour ne pas offenser sa femme. b) Salama hésite à l’aider. (0,5 × 2)', pts: 1, keys: ['secrète|amour-propre|au courant', 'ne peux|aime trop'],
        model: 'a) Il lui demande de « tenir secrète » leur conversation, pour ne pas blesser l’amour-propre de Lalla Aïcha. b) Elle répond qu’elle ne peut pas faire cela, car elle aime trop Lalla Aïcha.' },
      { q: 'Pour persuader Salama, Moulay Larbi avance plusieurs arguments. Relevez-en deux. (0,5 × 2)', pts: 1, keys: ['enfant|héritier|père', 'prospère|ménages|argent|chagrin|souhaite'],
        model: 'Il gagne assez pour faire vivre plusieurs ménages ; il ne peut pas envisager l’avenir sans héritier ; Lalla Aïcha elle-même souhaiterait le voir père d’un enfant. (Il lui glisse aussi une pièce d’argent.)' },
      { q: 'Relevez quatre mots du champ lexical des sentiments.', pts: 1, keys: ['tourment|douleur|chagrin|estime|aime|sérénité|intrigu|affable|respecte'],
        model: 'Par exemple : « tourmenté », « douleur », « chagrin », « estime », « aime », « sérénité ».' },
      { q: 'Mettez au discours indirect : Moulay Larbi poursuit : « Le remède consiste à me trouver une seconde épouse. »', pts: 1, keys: ['poursuit que', 'lui trouver|consistait|consiste'],
        model: 'Moulay Larbi poursuit que le remède consiste à lui trouver une seconde épouse.' },
      { q: 'Moulay Larbi trouve normal de ne rien dire à sa femme de son projet. Lui donneriez-vous raison ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Non : dans un couple, une décision aussi grave doit être discutée. Cacher ce projet, c’est trahir la confiance de sa femme, qui sera encore plus blessée en l’apprenant par d’autres.' },
      { q: 'Vu la raison principale de Moulay Larbi, pensez-vous que Lalla Aïcha puisse approuver sa décision ? Justifiez par un argument.', pts: 1, keys: AVIS,
        model: 'Non : même si elle comprend son désir d’enfant, elle ne peut pas accepter de partager son mari. Dans le roman, ce mariage la rend malheureuse et humiliée.' }
    ],
    writing: {
      sujet: 'Dans La Boîte à merveilles, les parents de Zineb lui ont adopté un chat, et Sidi Mohammed rêve d’attraper un moineau pour en faire son compagnon. De nos jours, certaines familles permettent à l’un de leurs membres d’avoir un animal de compagnie. Approuvez-vous ce choix ? Développez votre réflexion en l’appuyant sur des arguments pertinents et des exemples précis.',
      ar: 'في رواية «العلبة العجيبة»، تبنى والدا زينب قطا لها، ويحلم سيدي محمد باصطياد عصفور ليكون رفيقه. واليوم، تسمح بعض الأسر لأحد أفرادها باقتناء حيوان أليف. هل توافق على هذا الاختيار؟ طور تفكيرك معتمدا على حجج وجيهة وأمثلة دقيقة.',
      grille: GRILLE,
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
    source: src('rabat-sale-kenitra-2024')
  },

// ------------------------------------------------------------ Fès-Meknès 2024 · La Boîte à merveilles
  {
    id: 'reel-fm-2024', type: 'reel', book: 'boite', title: 'Fier de sa journée, avant la kissaria',
    region: 'Fès-Meknès', city: 'Fès', year: 2024, session: 'Session normale (juin)', filiere: 'Lettres, sciences humaines, économie, sciences et technologies, arts appliqués',
    extrait: { chapter: 6, desc: 'Après la grande journée de nettoyage du msid pour l’Achoura, l’enfant rentre épuisé mais fier : il se vante de ses exploits devant ses parents, et son père dit qu’il devient un homme. La nuit, il crie des ordres dans son sommeil. Le lendemain, sa mère le garde à la maison pour aller à la kissaria, le marché des tissus, lui acheter ses habits de fête : il demande une chemise neuve et un gilet à soutaches, bombe le torse et esquisse une danse, sous le rire de Fatma Bziouya.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : nom de l’auteur, titre de l’œuvre, date de publication, nom du narrateur. (0,25 × 4)', pts: 1, keys: BAM.concat(['1954', 'Mohammed']),
        model: 'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles ; date : 1954 ; narrateur : Sidi Mohammed.' },
      { q: 'Pour situer le texte : a) De quelle activité le fqih avait-il chargé ses élèves pour préparer l’Achoura ? b) Quel rôle avait-il donné au narrateur ? (0,5 × 2)', pts: 1, keys: ['nettoy|laver|lavage|msid|école|blanchi', 'chef|frotteur|diriger|responsable'],
        model: 'a) Nettoyer le msid (l’école coranique) pour la fête. b) Il l’avait nommé chef des frotteurs : il dirigeait l’équipe qui lavait le sol à la balayette.' },
      { q: 'a) Dans quel état physique est le narrateur à son retour ? b) Quelle figure de style met en valeur l’intensité de cet état ? (0,5 × 2)', pts: 1, keys: ['fatigu|épuisé', 'hyperbole'],
        model: 'a) Il est épuisé : « mort de fatigue ». b) Une hyperbole.' },
      { q: 'Reliez les deux propositions avec « bien que » : Le petit enfant est épuisé ; il est très content de sa journée.', pts: 1, keys: ['bien qu', 'soit'],
        model: 'Bien que le petit enfant soit épuisé, il est très content de sa journée.' },
      { q: 'Complétez : sentiment / raison / geste. a) Fierté : quelle raison ? (geste : « hurle des ordres » ou « distribue des injures »). b) Quel sentiment, quand on lui annonce l’achat de nouveaux vêtements ? Quel geste l’exprime ? (0,5 × 3)', pts: 1, keys: ['exploit|nettoyage|msid|journée|homme', 'joie|enthousiasme|bonheur', 'applaudi|bombai|danse|torse'],
        model: 'a) Fierté : il est fier de ses exploits au msid (son père dit qu’il devient un homme). b) Joie, enthousiasme : « J’applaudis avec enthousiasme » (ou il bombe le torse, esquisse une danse).' },
      { q: 'Mettez au discours indirect : L’enfant demanda à sa mère : « Est-ce que je porterai un gilet avec des soutaches ? »', pts: 1, keys: ['demanda à sa mère s', 'porterait'],
        model: 'L’enfant demanda à sa mère s’il porterait un gilet avec des soutaches.' },
      { q: 'a) Relevez l’équivalent en français du mot marocain « kissaria ». b) À quel lecteur le narrateur s’adresse-t-il en donnant cet équivalent ? (0,5 × 2)', pts: 1, keys: ['marché des tissus', 'étranger|français|occidental|non marocain'],
        model: 'a) « le marché des tissus ». b) À un lecteur étranger (français, occidental) qui ne connaît pas Fès.' },
      { q: 'Quelle est la tonalité (le registre) qui domine dans ce texte ?', pts: 1, keys: ['comique|humoristique|humour'],
        model: 'La tonalité comique (humoristique) : l’enfant se vante, crie des ordres en dormant, danse « une danse barbare » et fait rire Fatma Bziouya.' },
      { q: 'L’enfant se livre à des comportements que sa mère juge indignes. A-t-elle raison de le rappeler à l’ordre ? Justifiez par un argument. (0,5 + 0,5)', pts: 1, keys: AVIS,
        model: 'Oui, mais avec mesure : une mère doit apprendre à son fils à se tenir devant les autres. Cependant, sa joie est naturelle à son âge et ne fait de mal à personne.' },
      { q: 'Comme le père du narrateur, aimez-vous être félicité(e) et valorisé(e) par vos parents ? Justifiez par un argument personnel. (0,5 + 0,5)', pts: 1, keys: AVIS,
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
    source: src('fes-meknes-2024')
  },

// ------------------------------------------------------------ Tanger-Tétouan-Al Hoceïma 2024 · La Boîte à merveilles
  {
    id: 'reel-tta-2024', type: 'reel', book: 'boite', title: 'Le chef des frotteurs au msid',
    region: 'Tanger-Tétouan-Al Hoceïma', city: 'Tétouan', year: 2024, session: 'Session normale (juin)', filiere: 'Toutes les filières scientifiques, techniques et littéraires',
    extrait: { chapter: 6, desc: 'Le grand nettoyage du msid avant l’Achoura : des élèves arrachent sa balayette à l’enfant, qui tombe dans une flaque, se relève sans pleurer et se jette dans la mêlée, jusqu’à ce que le fqih impose le silence. Seuls les grands blanchissent les murs ; les petits attendent en vain. Le lendemain, l’enfant est nommé chef des frotteurs : il lave le sol avec énergie, malgré ses reins et ses bras douloureux, heureux d’échapper aux leçons. Le soir, épuisé mais fier, il se vante devant ses parents, et son père dit qu’il devient un homme.' },
    questions: [
      { q: 'Complétez le tableau : auteur, titre, genre littéraire, date d’écriture. (0,25 × 4)', pts: 1, keys: BAM.concat(['1954']),
        model: 'Auteur : Ahmed Sefrioui ; titre : La Boîte à merveilles ; genre : roman autobiographique ; date : 1954 (publication).' },
      { q: 'Pour situer le passage : quel événement les élèves du msid se préparaient-ils à célébrer ? (Le sujet officiel demande aussi qui avait offert au msid une charge d’âne de chaux.)', pts: 1, keys: ['Achoura'],
        model: 'La fête de l’Achoura : le msid est nettoyé et blanchi pour l’occasion.' },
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
      { q: 'Maâlem Abdeslem félicite et encourage son fils. Comment trouvez-vous son comportement ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Je le trouve juste et éducatif : les encouragements d’un père donnent confiance à l’enfant et lui donnent envie de continuer ses efforts.' },
      { q: 'Sidi Mohammed accomplit des tâches dures et pourtant il est heureux. À sa place, auriez-vous eu la même attitude ? Justifiez.', pts: 1, keys: AVIS,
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
    source: src('tanger-tetouan-al-hoceima-2024')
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
  }
];
