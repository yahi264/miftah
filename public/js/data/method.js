// Exam method with worked examples, figures of speech, connectors and writing topics.
// Based on the question types of past regional exams; examples written for Miftah.

export const METHOD = [
  { ico: 'id', title: 'Compléter le tableau (titre, auteur, genre, date)',
    how: ['Recopie exactement les informations : titre, auteur, genre, date de publication. Attention à l’orthographe des noms. C’est le point le plus facile de l’examen : ne le perds jamais !'],
    howAr: ['اكتب المعلومات بدقة: العنوان، المؤلف، الجنس الأدبي، تاريخ النشر. انتبه لكتابة الأسماء. إنها أسهل نقطة في الامتحان، فلا تضيعها أبدا!'],
    example: { q: 'Recopiez et complétez : titre / auteur / genre / date de publication.', a: 'La Boîte à merveilles / Ahmed Sefrioui / roman autobiographique / 1954.' } },
  { ico: 'pin', title: 'Situer le passage',
    how: ['Écris trois phrases : ce qui se passe <strong>avant</strong> l’extrait, ce qui se passe <strong>dans</strong> l’extrait, ce qui se passe <strong>après</strong>. Ne raconte pas tout le roman.'],
    howAr: ['اكتب ثلاث جمل: ما يحدث <strong>قبل</strong> المقطع، وما يحدث <strong>فيه</strong>، وما يحدث <strong>بعده</strong>. لا تحك الرواية كلها.'],
    example: { q: 'Situez le passage (chapitre IX, départ du père).', a: 'Avant ce passage, le père a perdu tout son capital au souk. Dans ce passage, il part travailler comme moissonneur. Ensuite, la mère consulte le voyant Si El Arafi.' },
    trap: 'Une réponse trop longue fait perdre du temps sans gagner de points.' },
  { ico: 'type', title: 'Relever un champ lexical',
    how: ['Un champ lexical est un ensemble de mots liés à une même idée. Recopie exactement les mots du texte, entre guillemets, autant qu’on t’en demande.'],
    howAr: ['الحقل المعجمي مجموعة كلمات مرتبطة بفكرة واحدة. انقل الكلمات من النص كما هي بين مزدوجتين، وبالعدد المطلوب.'],
    example: { q: 'Relevez quatre mots du champ lexical de la religion.', a: '« prière », « sanctuaire », « saint », « Dieu ».' },
    trap: 'Ne donne pas des mots inventés : ils doivent venir du texte.' },
  { ico: 'check-circle', title: 'Vrai ou faux',
    how: ['Réponds « vrai » ou « faux » pour chaque affirmation. Pour une affirmation fausse, <strong>corrige-la</strong> par une phrase : sinon tu perds la moitié des points.'],
    howAr: ['أجب بـ«صحيح» أو «خطأ». وإذا كانت العبارة خاطئة، <strong>صحّحها</strong> بجملة، وإلا ضاع نصف النقطة.'],
    example: { q: 'Vrai ou faux : « Le père part travailler en ville. »', a: 'Faux : le père part travailler comme moissonneur à la campagne.' } },
  { ico: 'palette', title: 'Identifier une figure de style',
    how: ['Donne le <strong>nom</strong> de la figure, puis son <strong>effet</strong> : ce qu’elle montre ou fait ressentir. Le nom seul ne donne pas tous les points.'],
    howAr: ['اذكر <strong>اسم</strong> الصورة البلاغية ثم <strong>أثرها</strong>: ماذا تبيّن أو ماذا تُشعر به. الاسم وحده لا يكفي.'],
    example: { q: 'Identifiez la figure dans « La maison dormait. » et donnez son effet.', a: 'C’est une personnification : la maison est présentée comme un être vivant, ce qui rend le silence de la nuit plus sensible.' } },
  { ico: 'message', title: 'Expliquer une phrase ou un comportement',
    how: ['Reformule avec tes propres mots, puis explique la cause ou le sens (« parce que… », « cela montre que… »). Réponds toujours par une phrase complète qui reprend la question.'],
    howAr: ['أعد الصياغة بكلماتك، ثم اشرح السبب أو المعنى («لأن...»، «هذا يبيّن أن...»). أجب دائما بجملة كاملة تعيد صياغة السؤال.'],
    example: { q: 'Pourquoi Lalla Zoubida veut-elle se débarrasser des bracelets ?', a: 'Lalla Zoubida veut se débarrasser des bracelets parce qu’elle est superstitieuse et croit qu’ils lui portent malheur.' } },
  { ico: 'bulb', title: 'Donner son avis',
    how: ['Commence par ton avis (« À mon avis… », « Je pense que… »), puis justifie-le avec un argument (« car… ») et si possible un exemple. Toutes les opinions sont acceptées si elles sont justifiées.'],
    howAr: ['ابدأ برأيك («في رأيي...»)، ثم علّله بحجة («لأن...») ومثال إن أمكن. كل الآراء مقبولة إذا كانت معلّلة.'],
    example: { q: 'Que pensez-vous de l’attitude des voisins envers Rahma ?', a: 'À mon avis, les voisins ont raison d’aider Rahma, car dans le malheur la solidarité est plus importante que les disputes.' },
    trap: 'Une réponse sans justification (« Je suis d’accord. ») ne rapporte presque rien.' }
];

export const FIGURES = [
  { nom: 'Comparaison', ar: 'التشبيه', def: 'Rapproche deux éléments avec un outil (comme, tel, pareil à…).', ex: 'L’enfant était seul comme une pierre au bord du chemin.', effet: 'rend une idée plus concrète et plus frappante.' },
  { nom: 'Métaphore', ar: 'الاستعارة', def: 'Comparaison sans outil de comparaison.', ex: 'Ma boîte était un royaume.', effet: 'crée une image forte.' },
  { nom: 'Personnification', ar: 'التشخيص', def: 'Donne des traits humains à un objet ou à une idée.', ex: 'La maison dormait.', effet: 'rend la chose vivante.' },
  { nom: 'Hyperbole', ar: 'المبالغة', def: 'Exagération volontaire.', ex: 'J’ai attendu mille ans.', effet: 'insiste sur un sentiment.' },
  { nom: 'Énumération', ar: 'التعداد', def: 'Liste de plusieurs éléments.', ex: 'Des boutons, des clous, des perles, des bouts de verre.', effet: 'montre l’abondance ou la richesse d’une scène.' },
  { nom: 'Gradation', ar: 'التدرّج', def: 'Énumération dont l’intensité augmente (ou diminue).', ex: 'Elle cria, hurla, s’effondra.', effet: 'fait monter l’émotion.' },
  { nom: 'Répétition', ar: 'التكرار', def: 'Reprise du même mot ou groupe de mots.', ex: 'Seul, toujours seul.', effet: 'insiste sur une idée.' },
  { nom: 'Antithèse', ar: 'الطباق / التضاد', def: 'Rapproche deux idées opposées.', ex: 'La joie du matin, la tristesse du soir.', effet: 'met en valeur un contraste.' }
];

export const CONNECTEURS = [
  { role: 'Introduire', mots: ['d’abord', 'tout d’abord', 'premièrement'] },
  { role: 'Ajouter', mots: ['ensuite', 'de plus', 'en outre', 'par ailleurs', 'enfin'] },
  { role: 'Opposer', mots: ['mais', 'cependant', 'pourtant', 'toutefois', 'en revanche'] },
  { role: 'Expliquer', mots: ['car', 'parce que', 'puisque', 'en effet'] },
  { role: 'Illustrer', mots: ['par exemple', 'ainsi', 'notamment', 'comme'] },
  { role: 'Conclure', mots: ['donc', 'c’est pourquoi', 'en conclusion', 'pour conclure', 'en somme'] }
];

export const ESSAY_TOPICS = [
  { sujet: 'La solitude peut-elle être une richesse pour un enfant ? Donnez votre avis en vous appuyant sur des exemples.',
    ar: 'هل يمكن أن تكون الوحدة غنى للطفل؟ أبد رأيك مع أمثلة.',
    lien: 'la solitude de Sidi Mohammed et sa boîte à merveilles.',
    plan: ['Introduction : présenter la solitude de l’enfant dans le roman et poser la question.', 'La solitude développe l’imagination et la créativité (la boîte de Sidi Mohammed).', 'Mais elle peut rendre triste et isoler l’enfant des autres.', 'Conclusion : une solitude limitée peut enrichir, mais l’enfant a besoin des autres.'],
    model: [
      'Dans La Boîte à merveilles, Sidi Mohammed est un enfant solitaire qui trouve refuge dans sa boîte. La solitude peut-elle être une richesse pour un enfant ?',
      'D’abord, être seul permet de développer l’imagination. En effet, grâce à sa boîte, le narrateur invente des mondes merveilleux. De plus, la solitude apprend à réfléchir et à se connaître.',
      'Cependant, une solitude trop longue rend l’enfant triste. Par exemple, Sidi Mohammed souffre lorsque les adultes l’ignorent. Un enfant a besoin d’amis pour apprendre à partager.',
      'Pour conclure, je pense qu’un peu de solitude enrichit l’enfant, mais qu’elle ne doit jamais remplacer l’amitié et l’affection.'
    ] },
  { sujet: 'Selon vous, les jeunes doivent-ils suivre la mode ou garder les vêtements traditionnels ?',
    ar: 'في رأيك، هل يجب على الشباب اتباع الموضة أم الحفاظ على اللباس التقليدي؟',
    lien: 'les habits neufs de l’Achoura achetés à la kissaria (chapitre VI).',
    plan: ['Introduction : la question de l’habillement entre tradition et modernité.', 'La mode : liberté, confort, être de son époque.', 'La tradition : identité, patrimoine, artisanat (djellaba, babouches).', 'Conclusion : concilier les deux selon les occasions.'] },
  { sujet: 'Les parents ont-ils raison d’interdire à leurs enfants de jouer dehors ?',
    ar: 'هل الآباء محقون في منع أطفالهم من اللعب خارج البيت؟',
    lien: 'l’enfant enfermé dans le monde des adultes à Dar Chouafa.',
    plan: ['Introduction : entre protection et liberté.', 'Les dangers de la rue justifient la prudence.', 'Mais le jeu dehors est nécessaire à la santé et à la sociabilité.', 'Conclusion : autoriser le jeu, avec surveillance.'] },
  { sujet: 'L’école coranique (le Msid) était au centre de l’éducation de l’enfant. L’école d’aujourd’hui joue-t-elle encore un rôle aussi important ?',
    ar: 'كان المسيد مركز تربية الطفل. هل ما زالت مدرسة اليوم تلعب دورا بهذه الأهمية؟',
    lien: 'le Msid et le fqih dans le roman.',
    plan: ['Introduction : du Msid à l’école moderne.', 'L’école transmet le savoir et les valeurs.', 'Mais d’autres sources éduquent aussi : famille, médias, internet.', 'Conclusion : l’école reste essentielle mais n’est plus seule.'] },
  { sujet: 'La femme doit-elle travailler à l’extérieur du foyer ? Justifiez votre point de vue.',
    ar: 'هل يجب أن تعمل المرأة خارج البيت؟ علّل رأيك.',
    lien: 'Lalla Zoubida et Lalla Aïcha, qui dépendent de leurs maris.',
    plan: ['Introduction : dans le roman, les femmes restent à la maison ; aujourd’hui ?', 'Le travail donne l’indépendance et l’épanouissement.', 'Difficultés : concilier travail et famille.', 'Conclusion : un droit et un choix, avec le partage des tâches.'] },
  // Le Dernier Jour d’un condamné
  { book: 'dernier-jour', sujet: 'Faut-il abolir la peine de mort ? Rédigez un texte argumentatif dans lequel vous défendez votre point de vue par des arguments et des exemples.',
    ar: 'هل يجب إلغاء عقوبة الإعدام؟ اكتب نصا حجاجيا تدافع فيه عن رأيك بحجج وأمثلة.',
    lien: 'le combat de Victor Hugo et les souffrances du condamné.',
    plan: ['Introduction : Hugo écrit en 1829 contre la peine de mort ; la question est toujours posée.', 'Argument 1 : la justice peut se tromper, l’exécution est irréparable.', 'Argument 2 : la peine de mort n’empêche pas le crime et fait souffrir des innocents (la famille).', 'Conclusion : punir sans tuer ; la vie humaine doit être respectée.'],
    model: ['En 1829, Victor Hugo publie Le Dernier Jour d’un condamné, le journal imaginaire d’un homme qui attend la guillotine. Près de deux siècles plus tard, la question reste posée : faut-il abolir la peine de mort ? Je le pense.', 'D’abord, aucun tribunal n’est infaillible. On a déjà condamné des innocents ; une peine de prison peut être réparée, une exécution jamais.', 'Ensuite, la peine de mort n’empêche pas les crimes, et elle punit des innocents : la petite Marie du roman devient orpheline et grandira avec la honte de l’échafaud.', 'En conclusion, la société doit punir et se protéger, mais sans tuer. Respecter la vie, même celle d’un coupable, c’est refuser de répondre au crime par un autre crime.'] },
  { book: 'dernier-jour', sujet: 'Le narrateur souffre plus de l’attente et de la solitude que de la peur de la douleur. Selon vous, la souffrance morale est-elle plus difficile à supporter que la souffrance physique ? Justifiez.',
    ar: 'يتألم السارد من الانتظار والوحدة أكثر من خوفه من الألم. في رأيك، هل الألم النفسي أصعب تحملا من الألم الجسدي؟ علّل.',
    lien: 'l’angoisse du condamné heure après heure, et sa phrase : « Qu’est-ce que la douleur physique près de la douleur morale ! »',
    plan: ['Introduction : le journal d’un condamné qui compte les heures.', 'La douleur morale dure longtemps et envahit toute la pensée (l’idée fixe).', 'La douleur physique peut être soignée ; la douleur morale est souvent invisible et incomprise.', 'Conclusion : prendre au sérieux la souffrance de l’esprit.'],
    model: ['Dans Le Dernier Jour d’un condamné, le narrateur dit que les juges ignorent les souffrances de l’esprit. Mais la douleur morale est-elle vraiment plus dure que la douleur physique ?', 'D’abord, la souffrance morale dure longtemps. Le condamné vit six semaines avec une seule pensée, « condamné à mort », qui ne le quitte ni le jour ni la nuit.', 'Ensuite, elle est souvent invisible. On soigne une blessure du corps, mais on remarque moins la tristesse, l’angoisse ou la solitude, et l’on aide moins ceux qui en souffrent.', 'En conclusion, la douleur morale peut être plus lourde que la douleur physique. Il faut l’écouter et la soigner, comme le corps.'] },
  { book: 'dernier-jour', sujet: 'Victor Hugo a écrit un roman pour défendre une cause. À votre avis, un écrivain doit-il s’engager pour défendre des idées ? Rédigez un texte argumentatif.',
    ar: 'كتب فيكتور هوغو رواية للدفاع عن قضية. في رأيك، هل يجب على الكاتب أن يلتزم بالدفاع عن أفكار؟ اكتب نصا حجاجيا.',
    lien: 'le roman à thèse : Hugo prête sa plume à un condamné anonyme pour convaincre.',
    plan: ['Introduction : Le Dernier Jour, un roman à thèse contre la peine de mort.', 'Pour : l’écrivain touche beaucoup de lecteurs et peut faire changer les mentalités.', 'Mais : il peut aussi écrire pour faire rêver ou distraire ; l’engagement ne doit pas devenir de la propagande.', 'Conclusion : un écrivain est libre, mais son engagement peut être très utile.'],
    model: ['Avec Le Dernier Jour d’un condamné, Victor Hugo ne raconte pas seulement une histoire : il défend une cause, l’abolition de la peine de mort. Un écrivain doit-il ainsi s’engager ?', 'D’une part, l’écrivain a un grand pouvoir. Ses livres touchent des milliers de lecteurs et peuvent changer leur regard : en vivant les angoisses du condamné, le lecteur comprend mieux l’horreur de l’échafaud.', 'D’autre part, la littérature peut aussi faire rêver, amuser ou émouvoir sans défendre une thèse. Et un engagement trop lourd risque de transformer le roman en simple propagande.', 'En conclusion, l’écrivain reste libre de ses choix, mais quand il s’engage pour une cause juste, comme Hugo, son œuvre peut faire avancer la société.'] }
];
