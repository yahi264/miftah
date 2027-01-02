// The kinds of writing asked in 1BAC (regional exam: argumentative; in class: the other kinds, often linked to the works).
// Each kind has a tutorial (#/ecrit/apprendre/:id): definition, structure, tools, an annotated model written by us,
// traps, a mini exercise, a checklist, practice topics and the references the method comes from (real books only).
// Models and examples are our own words: never a sentence of La Boîte à merveilles or Antigone.

export const MEN = 'Ministère de l’Éducation nationale (Maroc), Orientations pédagogiques et programmes de l’enseignement du français au cycle secondaire qualifiant, 2007';

export const WRITE_TYPES = [
  {
    id: 'argumentatif', fr: 'Le texte argumentatif', ar: 'النص الحجاجي', ico: 'scale', color: '#1d4e89',
    tag: 'Le type de l’examen régional',
    def: ['Tu défends une opinion (ta thèse) sur une question, avec des arguments appuyés par des exemples, pour convaincre ton lecteur.',
      'تدافع عن رأي (أطروحتك) في قضية ما، بحجج تدعمها أمثلة، لإقناع القارئ.'],
    exam: 'C’est le sujet de la partie « Production écrite » de l’examen régional (10 points) : chaque année, un texte argumentatif d’une quinzaine de lignes.',
    link: 'Les sujets partent d’un thème de l’œuvre : l’enfance et l’école (La Boîte à merveilles), la peine de mort et la justice (Le Dernier Jour), le devoir, la loi et la liberté (Antigone).',
    steps: [
      { h: 'Introduction', ar: 'المقدمة', p: 'Amène le thème en une phrase, pose la question du sujet, annonce ta thèse.', pa: 'قدّم الموضوع في جملة، واطرح سؤال الموضوع، ثم أعلن أطروحتك (رأيك).', ex: 'Aujourd’hui, beaucoup de jeunes… Faut-il… ? Pour ma part, je pense que…' },
      { h: 'Argument 1 + exemple', ar: 'الحجة الأولى ومثال', p: 'Un paragraphe : l’idée, puis l’explication, puis un exemple précis (de l’œuvre ou de la vie).', pa: 'فقرة واحدة: الفكرة، ثم الشرح، ثم مثال دقيق (من المؤلَّف أو من الحياة).', ex: 'D’abord, … En effet, … Par exemple, …' },
      { h: 'Argument 2 + exemple', ar: 'الحجة الثانية ومثال', p: 'Un deuxième paragraphe, avec un connecteur d’addition. Tu peux aussi répondre à l’avis contraire (concession).', pa: 'فقرة ثانية تبدأ برابط إضافة. يمكنك أيضا الرد على الرأي المخالف (التنازل).', ex: 'De plus, … Certes, certains pensent que…, mais…' },
      { h: 'Conclusion', ar: 'الخاتمة', p: 'Résume ta position en une ou deux phrases, puis ouvre sur une question ou un conseil.', pa: 'لخّص موقفك في جملة أو جملتين، ثم افتح الموضوع بسؤال أو نصيحة.', ex: 'En somme, … Ne faudrait-il pas… ?' }
    ],
    tools: [
      { h: 'Donner son avis', items: ['À mon avis', 'Selon moi', 'Je suis convaincu(e) que', 'Il me semble que'] },
      { h: 'Ajouter et ordonner', items: ['D’abord', 'Ensuite', 'De plus', 'Enfin'] },
      { h: 'Expliquer et illustrer', items: ['En effet', 'Car', 'Par exemple', 'Ainsi'] },
      { h: 'Concéder et opposer', items: ['Certes… mais', 'Cependant', 'Pourtant', 'Bien que + subjonctif'] },
      { h: 'Conclure', items: ['Donc', 'En somme', 'Pour conclure', 'C’est pourquoi'] }
    ],
    model: {
      sujet: 'Selon vous, l’école doit-elle seulement transmettre des connaissances ? Donnez votre avis en vous appuyant sur des arguments et des exemples.',
      parts: [
        { k: 'Introduction', t: 'L’école occupe une grande partie de la vie des jeunes. On se demande parfois si son rôle se limite à donner des connaissances. Pour ma part, je pense qu’elle doit aussi former des citoyens.', n: 'Thème amené, question reprise, thèse claire.' },
        { k: 'Argument 1', t: 'D’abord, l’école apprend à vivre avec les autres. En effet, en classe, l’élève partage, écoute et respecte des règles communes. Par exemple, un travail de groupe oblige à tenir compte de l’avis de chacun.', n: 'Connecteur + idée, puis « En effet » explique, « Par exemple » illustre.' },
        { k: 'Argument 2', t: 'De plus, elle doit éveiller l’esprit critique. Certes, les connaissances sont indispensables, mais un élève qui sait seulement répéter se laisse facilement tromper. Dans La Boîte à merveilles, le petit Sidi Mohammed apprend au msid en répétant des versets par cœur : on peut se demander si ce seul apprentissage suffit à former l’esprit.', n: 'Concession (« Certes… mais »), exemple tiré de l’œuvre, en nos propres mots.' },
        { k: 'Conclusion', t: 'En somme, l’école ne doit pas seulement remplir la tête des élèves : elle doit leur apprendre à penser et à vivre ensemble. Ne serait-elle pas, finalement, la première école de la citoyenneté ?', n: 'Bilan de la thèse, puis ouverture par une question.' }
      ]
    },
    traps: [
      ['Raconter l’histoire de l’œuvre au lieu de répondre au sujet.', 'L’œuvre sert seulement d’exemple : une ou deux phrases suffisent.', 'لا تحكِ قصة المؤلَّف بدل الجواب: المؤلَّف مجرد مثال في جملة أو جملتين.'],
      ['Donner des arguments sans exemple.', 'Chaque argument a son exemple précis.', 'لكل حجة مثال دقيق.'],
      ['Écrire un seul bloc sans paragraphes.', 'Un paragraphe par étape : 4 blocs séparés par une ligne.', 'لا تكتب كتلة واحدة: فقرة لكل مرحلة، أربع فقرات.'],
      ['Changer d’avis au milieu du texte.', 'Ta thèse reste la même du début à la fin.', 'لا تغيّر رأيك في وسط النص: تبقى أطروحتك نفسها من البداية إلى النهاية.']
    ],
    check: ['Ma thèse est écrite dans l’introduction', 'J’ai 2 arguments, chacun avec un exemple', 'J’utilise au moins 4 connecteurs différents', 'Ma conclusion reprend ma thèse et ouvre le débat', 'Environ 15 lignes, au présent, à la 1re personne pour l’avis'],
    quiz: [
      { q: 'Quelle phrase est une thèse ?', o: ['Le téléphone portable a été inventé au XXe siècle.', 'Je pense que le téléphone portable doit être interdit en classe.', 'Beaucoup d’élèves ont un téléphone.'], a: 1, e: 'Une thèse est une opinion qu’on peut discuter : « Je pense que… doit… ». Les deux autres sont des faits.' },
      { q: 'Quel connecteur introduit une concession ?', o: ['Par exemple', 'Certes', 'Donc'], a: 1, e: '« Certes… mais » reconnaît une part de l’avis contraire avant de le dépasser.' },
      { q: 'Où place-t-on l’exemple ?', o: ['Dans la conclusion', 'Juste après l’argument qu’il prouve', 'Au début du texte'], a: 1, e: 'L’exemple suit l’argument et l’explication, dans le même paragraphe.' }
    ],
    plan: [['these', 'Ma thèse : ma réponse à la question', 'Je pense que… parce que…'], ['intro', 'Introduction', 'Présente le thème et pose la question…'], ['a1', 'Argument 1 + exemple', 'D’abord…'], ['a2', 'Argument 2 + exemple', 'Ensuite / Cependant…'], ['concl', 'Conclusion', 'Pour conclure, je pense que…']],
    criteria: 'thèse claire, deux arguments au moins avec exemples, connecteurs logiques, introduction-développement-conclusion',
    topics: [
      { sujet: 'Faut-il interdire les téléphones portables au lycée ? Donnez votre avis en vous appuyant sur des arguments et des exemples.', ar: 'هل يجب منع الهواتف المحمولة في الثانوية؟ أبدِ رأيك معتمدًا على حجج وأمثلة.' },
      { sujet: 'Le travail en groupe est-il plus utile que le travail seul ? Justifiez votre point de vue.', ar: 'هل العمل الجماعي أنفع من العمل الفردي؟ علّل وجهة نظرك.' },
      { sujet: 'Selon vous, la lecture garde-t-elle sa place à l’époque des écrans ? Développez votre réflexion.', ar: 'في رأيك، هل ما تزال القراءة تحتفظ بمكانتها في زمن الشاشات؟' }
    ],
    sources: [MEN, 'Christian Plantin, L’Argumentation, Seuil, coll. « Mémo », 1996', 'Chaïm Perelman et Lucie Olbrechts-Tyteca, Traité de l’argumentation, 1958', 'Jean-Michel Adam, Les Textes : types et prototypes, Nathan, 1992']
  },
  {
    id: 'recit', fr: 'Le récit', ar: 'النص السردي', ico: 'book-open', color: '#d9643a',
    tag: 'Raconter un souvenir, une suite, une fin',
    def: ['Tu racontes une histoire, réelle ou imaginée, qui se déroule dans le temps : une situation de départ, un problème, des actions, une fin.',
      'تحكي قصة، حقيقية أو متخيلة، تتطور في الزمن: وضعية بداية، عنصر مخل، أحداث، ثم نهاية.'],
    exam: 'Demandé en classe et en contrôle : raconter un souvenir d’enfance, imaginer la suite d’un chapitre ou une autre fin.',
    link: 'La Boîte à merveilles est un récit d’enfance à la première personne : c’est le meilleur modèle pour raconter un souvenir.',
    steps: [
      { h: 'Situation initiale', ar: 'الوضعية الأولية', p: 'Qui ? Où ? Quand ? Un état calme, à l’imparfait.', pa: 'من؟ أين؟ متى؟ وضع هادئ بصيغة الماضي الناقص (imparfait).', ex: 'Ce jour-là, j’avais huit ans et nous habitions…' },
      { h: 'Élément perturbateur', ar: 'العنصر المخل', p: 'Un événement casse le calme, au passé simple ou au passé composé.', pa: 'حدث يكسر الهدوء، بالماضي البسيط أو الماضي المركب.', ex: 'Soudain, un cri retentit dans la cour.' },
      { h: 'Péripéties', ar: 'الأحداث', p: 'Deux ou trois actions qui s’enchaînent, avec des indicateurs de temps.', pa: 'حدثان أو ثلاثة متتابعة، مع مؤشرات زمنية.', ex: 'Aussitôt, … Puis, … Quelques minutes plus tard, …' },
      { h: 'Dénouement et situation finale', ar: 'الحل والوضعية النهائية', p: 'Le problème se règle ; un nouvel état, et ce que le narrateur en retient.', pa: 'تُحل المشكلة؛ وضع جديد، وما يستخلصه السارد منها.', ex: 'Depuis ce jour, je ne…' }
    ],
    tools: [
      { h: 'Les temps du récit', items: ['Imparfait : décor, habitudes', 'Passé simple : actions de premier plan', 'Plus-que-parfait : ce qui s’est passé avant'] },
      { h: 'Indicateurs de temps', items: ['Ce jour-là', 'Soudain', 'Aussitôt', 'Peu après', 'Finalement'] },
      { h: 'Faire vivre le récit', items: ['Verbes de mouvement précis', 'Sentiments du narrateur', 'Une courte réplique au discours direct'] }
    ],
    model: {
      sujet: 'Racontez un souvenir d’enfance qui vous a marqué.',
      parts: [
        { k: 'Situation initiale', t: 'J’avais sept ans. Chaque vendredi, ma grand-mère m’emmenait au souk, où je marchais accroché à son haïk, les yeux grands ouverts sur les marchands.', n: 'Imparfait, lieu et âge : le décor est posé.' },
        { k: 'Élément perturbateur', t: 'Un matin, attiré par un montreur de singes, je lâchai sa main. Quand je me retournai, elle avait disparu dans la foule.', n: 'Passé simple pour l’action ; plus-que-parfait « avait disparu ».' },
        { k: 'Péripéties', t: 'Je courus d’une ruelle à l’autre en appelant. Les voix, les ânes et les odeurs de menthe me donnaient le vertige. Enfin, un vieux cordonnier me fit asseoir et me demanda : « Comment s’appelle ta grand-mère, petit ? »', n: 'Actions enchaînées, sensations, une réplique au discours direct.' },
        { k: 'Dénouement', t: 'Une heure plus tard, elle arriva en larmes et me serra contre elle. Depuis ce jour, au souk, je n’ai plus jamais lâché une main.', n: 'Fin du problème, puis la leçon que garde le narrateur.' }
      ]
    },
    traps: [
      ['Tout écrire au présent puis passer au passé sans raison.', 'Choisis le système du passé (imparfait + passé simple) et garde-le.', 'اختر أزمنة الماضي (الماضي الناقص + الماضي البسيط) وحافظ عليها.'],
      ['Une liste d’actions sans sentiments.', 'Dis ce que le narrateur voit, entend et ressent.', 'لا تكتفِ بسرد الأفعال: قل ما يراه السارد ويسمعه ويحس به.'],
      ['Oublier la fin.', 'Un récit se termine : dénouement et situation finale.', 'لا تنسَ النهاية: الحل والوضعية النهائية.']
    ],
    check: ['Je réponds à qui, où, quand dès le début', 'Un événement déclenche l’histoire', 'Imparfait pour le décor, passé simple pour les actions', 'Au moins 3 indicateurs de temps', 'Une fin et ce que le narrateur en retient'],
    quiz: [
      { q: 'Quel temps pour une action soudaine dans un récit au passé ?', o: ['L’imparfait', 'Le passé simple', 'Le futur'], a: 1, e: 'Le passé simple présente les actions de premier plan ; l’imparfait sert au décor.' },
      { q: 'Quelle étape vient juste après la situation initiale ?', o: ['Le dénouement', 'L’élément perturbateur', 'La situation finale'], a: 1, e: 'Le schéma narratif : situation initiale, élément perturbateur, péripéties, dénouement, situation finale.' }
    ],
    plan: [['si', 'Situation initiale (qui, où, quand)', 'Ce jour-là…'], ['ep', 'Élément perturbateur', 'Soudain…'], ['pe', 'Péripéties (2 ou 3 actions)', 'Aussitôt… Puis…'], ['de', 'Dénouement et situation finale', 'Finalement… Depuis ce jour…']],
    criteria: 'schéma narratif complet (situation initiale, élément perturbateur, péripéties, dénouement, situation finale), système des temps du passé cohérent, indicateurs de temps, sentiments du narrateur',
    topics: [
      { sujet: 'Racontez votre premier jour dans une nouvelle école : ce que vous avez vu, fait et ressenti.', ar: 'احكِ يومك الأول في مدرسة جديدة: ما رأيته وفعلته وأحسست به.' },
      { sujet: 'Comme le narrateur de La Boîte à merveilles, racontez une fête de famille dont vous gardez le souvenir.', ar: 'على غرار سارد «صندوق العجائب»، احكِ حفلًا عائليًا ما زلت تتذكره.' },
      { sujet: 'Imaginez une autre fin au chapitre que vous venez d’étudier et racontez-la.', ar: 'تخيّل نهاية أخرى للفصل الذي درسته واحكِها.' }
    ],
    sources: [MEN, 'Paul Larivaille, « L’analyse (morpho)logique du récit », revue Poétique, n° 19, 1974 (le schéma narratif en cinq étapes)', 'Yves Reuter, L’Analyse du récit, Nathan, coll. « 128 », 1997', 'Gérard Genette, Figures III, Seuil, 1972 (narrateur et point de vue)']
  },
  {
    id: 'portrait', fr: 'Le portrait et la description', ar: 'الوصف والبورتريه', ico: 'eye', color: '#23845a',
    tag: 'Décrire un personnage ou un lieu',
    def: ['Tu fais voir au lecteur une personne ou un lieu : son aspect (physique) et, pour une personne, son caractère (moral), dans un ordre clair.',
      'تجعل القارئ يرى شخصًا أو مكانًا: مظهره الخارجي، وطباعه بالنسبة للشخص، بترتيب واضح.'],
    exam: 'Demandé en classe : faire le portrait d’un personnage de l’œuvre, décrire la maison, la médina ou la cellule du condamné.',
    link: 'Les portraits de Lalla Zoubida ou de Créon, la maison de Dar Chouafa, la cellule de Bicêtre : chaque œuvre décrit des lieux et des êtres qui disent quelque chose de l’histoire.',
    steps: [
      { h: 'Présenter', ar: 'التقديم', p: 'Qui ou quoi, et dans quelle situation on le découvre.', pa: 'من أو ماذا نصف، وفي أي موقف نكتشفه.', ex: 'Mon grand-père était un homme que tout le quartier respectait.' },
      { h: 'Le portrait physique', ar: 'الوصف الخارجي', p: 'Du général au détail : silhouette, visage, yeux, mains, vêtements. Un ordre (haut → bas, loin → près).', pa: 'من العام إلى التفاصيل: القامة، الوجه، العينان، اليدان، الملابس، بترتيب واضح (من الأعلى إلى الأسفل، من البعيد إلى القريب).', ex: 'Grand et maigre, il avait…' },
      { h: 'Le portrait moral', ar: 'الوصف الداخلي', p: 'Le caractère, prouvé par un geste ou une habitude.', pa: 'الطبع (الأخلاق)، مع دليل من حركة أو عادة.', ex: 'Patient, il… Chaque soir, il…' },
      { h: 'L’impression finale', ar: 'الانطباع', p: 'Ce que cette personne ou ce lieu fait ressentir.', pa: 'الإحساس الذي يتركه هذا الشخص أو هذا المكان.', ex: 'Auprès de lui, je me sentais…' }
    ],
    tools: [
      { h: 'Enrichir les noms', items: ['Adjectifs précis (ridé, vif, voûté)', 'Complément du nom (aux yeux noirs)', 'Proposition relative (qui…, dont…)'] },
      { h: 'Organiser dans l’espace', items: ['Au premier plan', 'Au fond', 'À gauche / à droite', 'Au-dessus de'] },
      { h: 'Figures de style', items: ['Comparaison : comme, tel', 'Métaphore', 'Les cinq sens'] },
      { h: 'Le temps', items: ['Imparfait dans un récit au passé', 'Présent pour une description actuelle'] }
    ],
    model: {
      sujet: 'Faites le portrait d’une personne âgée de votre entourage.',
      parts: [
        { k: 'Présenter', t: 'Dans notre ruelle, tout le monde connaissait Ba Driss, le vieux tailleur assis devant sa boutique.', n: 'Qui, où : le lecteur sait de qui on parle.' },
        { k: 'Physique', t: 'C’était un homme petit et voûté, au visage brun creusé de rides. Ses yeux, vifs comme ceux d’un oiseau, brillaient derrière de grosses lunettes. Ses doigts fins couraient sur le tissu sans jamais hésiter.', n: 'Du général (silhouette) au détail (yeux, doigts) ; une comparaison.' },
        { k: 'Moral', t: 'Patient et généreux, il recousait gratuitement les cartables des enfants du quartier, et il avait toujours une histoire à raconter à ceux qui attendaient.', n: 'Deux qualités, chacune prouvée par une action.' },
        { k: 'Impression', t: 'Près de lui, le temps semblait ralentir, et j’avais le sentiment que rien de mauvais ne pouvait arriver.', n: 'Le sentiment du narrateur ferme le portrait.' }
      ]
    },
    traps: [
      ['Une liste d’adjectifs sans ordre.', 'Suis un ordre : silhouette → visage → détails, puis caractère.', 'اتبع ترتيبا: القامة ثم الوجه ثم التفاصيل، ثم الطبع.'],
      ['« Il est gentil » sans preuve.', 'Montre le caractère par un geste ou une habitude.', 'لا تقل «إنه لطيف» دون دليل: أظهر الطبع بحركة أو عادة.'],
      ['Répéter « il a », « il est ».', 'Varie avec des relatives, des compléments du nom, des verbes précis.', 'لا تكرر «il a» و«il est»: نوّع بجمل الموصول ومكملات الاسم وأفعال دقيقة.']
    ],
    check: ['Je présente la personne ou le lieu d’abord', 'Un ordre clair de description', 'Au moins 5 adjectifs précis', 'Une comparaison ou une métaphore', 'Le caractère prouvé par des actions', 'Une impression finale'],
    quiz: [
      { q: 'Quelle phrase montre le caractère au lieu de le dire ?', o: ['Il était très gentil.', 'Il partageait toujours son pain avec les mendiants du quartier.', 'Il avait une barbe blanche.'], a: 1, e: 'L’action prouve la générosité ; la troisième phrase est du portrait physique.' },
      { q: '« Ses yeux, vifs comme ceux d’un oiseau » : quelle figure ?', o: ['Une comparaison', 'Une antithèse', 'Une hyperbole'], a: 0, e: 'Deux éléments rapprochés par un outil (« comme ») : c’est une comparaison.' }
    ],
    plan: [['pres', 'Présenter (qui / quoi, où)', 'Dans notre quartier…'], ['phy', 'Portrait physique (dans l’ordre)', 'Grand, … son visage… ses yeux…'], ['mor', 'Portrait moral + une preuve', 'Patient, il…'], ['imp', 'Impression finale', 'Auprès de lui, je…']],
    criteria: 'présentation, ordre de description, portrait physique et moral, adjectifs et expansions du nom variés, au moins une figure de style, impression finale',
    topics: [
      { sujet: 'Faites le portrait physique et moral d’un personnage de l’œuvre étudiée, avec vos propres mots.', ar: 'أنجز البورتريه الخارجي والداخلي لشخصية من المؤلَّف المدروس بأسلوبك.' },
      { sujet: 'Décrivez un lieu que vous aimez (un marché, une place, une maison) pour le faire voir à un ami qui ne le connaît pas.', ar: 'صف مكانًا تحبه لتجعل صديقًا لا يعرفه يراه.' },
      { sujet: 'Faites le portrait d’un enseignant qui vous a marqué.', ar: 'أنجز بورتريه أستاذ ترك فيك أثرًا.' }
    ],
    sources: [MEN, 'Philippe Hamon, Du descriptif, Hachette, 1993', 'Jean-Michel Adam, Les Textes : types et prototypes, Nathan, 1992 (la séquence descriptive)']
  },
  {
    id: 'dialogue', fr: 'Le dialogue', ar: 'الحوار', ico: 'chat', color: '#5b3f8c',
    tag: 'Faire parler deux personnages',
    def: ['Tu fais parler des personnages au discours direct. Dans un dialogue argumentatif, chacun défend une position et répond aux raisons de l’autre.',
      'تجعل شخصيات تتكلم بالخطاب المباشر. في الحوار الحجاجي يدافع كل طرف عن موقف ويرد على حجج الآخر.'],
    exam: 'Demandé en classe, surtout avec Antigone : imaginer un échange entre deux personnages, ou un débat entre deux amis.',
    link: 'Antigone est une pièce de théâtre : tout passe par le dialogue, comme le grand affrontement entre Antigone et Créon.',
    steps: [
      { h: 'Poser la situation', ar: 'تقديم الموقف', p: 'Une phrase de récit : qui parle, où, à propos de quoi.', pa: 'جملة سردية: من يتكلم، وأين، وعن ماذا.', ex: 'Le soir, Yassine retrouve sa sœur sur la terrasse.' },
      { h: 'L’échange', ar: 'تبادل الكلام', p: 'Des répliques qui se répondent ; chacun donne au moins un argument.', pa: 'ردود يجيب بعضها بعضا؛ وكل شخصية تقدم حجة واحدة على الأقل.', ex: '— Tu as tort, parce que…' },
      { h: 'Le tournant', ar: 'لحظة التحول', p: 'Une réplique forte : concession, question ou colère.', pa: 'رد قوي: تنازل أو سؤال أو غضب.', ex: '— D’accord, mais réponds-moi franchement : …' },
      { h: 'La fin', ar: 'النهاية', p: 'Accord, désaccord maintenu ou décision, et une phrase de récit pour fermer.', pa: 'اتفاق أو خلاف مستمر أو قرار، ثم جملة سردية للختام.', ex: 'Elle se tut longtemps, puis…' }
    ],
    tools: [
      { h: 'La ponctuation du dialogue', items: ['Deux-points et guillemets pour ouvrir', 'Tiret à chaque changement de personne', 'Guillemets fermants à la fin'] },
      { h: 'Verbes de parole', items: ['répondre', 'répliquer', 'protester', 'murmurer', 's’exclamer', 'objecter'] },
      { h: 'Argumenter en parlant', items: ['Tu oublies que…', 'Je te l’accorde, mais…', 'Et si…', 'Comment peux-tu dire que… ?'] },
      { h: 'Au théâtre', items: ['Le nom du personnage avant sa réplique', 'Des didascalies (gestes, ton) entre parenthèses'] }
    ],
    model: {
      sujet: 'Deux amis discutent : faut-il toujours obéir aux règles ?',
      parts: [
        { k: 'Situation', t: 'À la sortie du lycée, Salma et Omar lisent l’affiche du nouveau règlement intérieur.', n: 'Une phrase de récit : qui, où, quel sujet.' },
        { k: 'Échange', t: '« C’est injuste, s’exclame Omar. Pourquoi obéir à une règle qu’on ne comprend pas ?\n— Parce que sans règles, répond Salma, chacun ferait ce qu’il veut, et les plus faibles paieraient.\n— Je te l’accorde, mais une règle doit aussi être juste ! »', n: 'Tirets, verbes de parole variés, un argument par réplique.' },
        { k: 'Tournant', t: 'Salma réfléchit, puis sourit : « Alors propose de la changer au conseil de classe, au lieu de la refuser seul. »', n: 'Une proposition fait avancer le débat.' },
        { k: 'Fin', t: 'Omar haussa les épaules, mais le lendemain, il s’inscrivit comme délégué.', n: 'Une phrase de récit montre la décision.' }
      ]
    },
    traps: [
      ['Oublier les tirets : on ne sait plus qui parle.', 'Un tiret à chaque nouvelle réplique, un verbe de parole de temps en temps.', 'ضع مطة (tiret) عند كل رد جديد، وفعل قول من حين لآخر.'],
      ['Des répliques qui ne se répondent pas.', 'Chaque réplique répond à la précédente (accord, objection, question).', 'كل رد يجيب عن الرد السابق (موافقة، اعتراض، سؤال).'],
      ['Écrire en langue SMS ou en darija.', 'Même à l’oral, les personnages parlent un français correct.', 'لا تكتب بلغة الرسائل القصيرة أو بالدارجة: الشخصيات تتكلم فرنسية سليمة.']
    ],
    check: ['Une phrase de situation au début', 'La ponctuation du dialogue est juste', 'Au moins 4 verbes de parole différents', 'Chaque personnage a au moins un argument', 'Une fin claire'],
    quiz: [
      { q: 'Que met-on à chaque changement d’interlocuteur ?', o: ['Un point-virgule', 'Un tiret', 'Des parenthèses'], a: 1, e: 'Le tiret (—) signale un nouveau locuteur dans le dialogue.' },
      { q: 'Quel verbe de parole exprime un désaccord ?', o: ['murmurer', 'objecter', 'raconter'], a: 1, e: '« Objecter », c’est répondre par une raison contraire.' }
    ],
    plan: [['sit', 'Situation (qui, où, quel sujet)', 'À la sortie du lycée…'], ['p1', 'Position du personnage 1', 'Omar pense que…'], ['p2', 'Position du personnage 2', 'Salma répond que…'], ['fin', 'Tournant et fin', 'Finalement…']],
    criteria: 'situation posée, ponctuation du dialogue (guillemets, tirets), verbes de parole variés, répliques qui se répondent avec des arguments, fin claire',
    topics: [
      { sujet: 'Imaginez un dialogue entre un élève qui veut quitter l’école et son professeur qui essaie de le convaincre de rester.', ar: 'تخيّل حوارًا بين تلميذ يريد مغادرة المدرسة وأستاذه الذي يحاول إقناعه بالبقاء.' },
      { sujet: 'Deux amis débattent : vaut-il mieux dire toujours la vérité, même si elle fait mal ? Rédigez leur dialogue.', ar: 'صديقان يتناقشان: هل الأفضل قول الحقيقة دائمًا ولو كانت مؤلمة؟' },
      { sujet: 'Imaginez, avec vos mots, la discussion où Ismène tente de dissuader Antigone d’enterrer Polynice.', ar: 'تخيّل بأسلوبك النقاش بين إسمين وأنتيغون قبل خروجها لدفن أخيها.' }
    ],
    sources: [MEN, 'Anne Ubersfeld, Lire le théâtre, Éditions sociales, 1977 (répliques et didascalies)', 'Christian Plantin, L’Argumentation, Seuil, 1996']
  },
  {
    id: 'lettre', fr: 'La lettre', ar: 'الرسالة', ico: 'mail', color: '#e9a23b',
    tag: 'Écrire à quelqu’un pour raconter ou convaincre',
    def: ['Tu écris à un destinataire précis. La lettre a une présentation fixe (lieu, date, formule d’appel, signature) et un ton adapté à la personne.',
      'تكتب إلى مرسل إليه محدد. للرسالة شكل ثابت (المكان، التاريخ، عبارة المناداة، التوقيع) ونبرة تناسب المخاطَب.'],
    exam: 'Demandé en classe : une lettre à un ami, à un personnage, ou une lettre ouverte pour défendre une cause (par exemple contre la peine de mort).',
    link: 'Le condamné de Victor Hugo écrit ses dernières pensées en songeant à ceux qui les liront ; une lettre à sa fille ou au roi est un sujet fréquent en classe.',
    steps: [
      { h: 'Le cadre', ar: 'الإطار', p: 'En haut à droite : lieu et date. Puis la formule d’appel.', pa: 'في الأعلى على اليمين: المكان والتاريخ. ثم عبارة المناداة.', ex: 'Fès, le 12 mars 2026 / Chère Nadia, / Monsieur le Directeur,' },
      { h: 'L’entrée en matière', ar: 'الافتتاح', p: 'Pourquoi tu écris, en une ou deux phrases.', pa: 'لماذا تكتب، في جملة أو جملتين.', ex: 'Je t’écris pour te raconter… / Je me permets de vous écrire afin de…' },
      { h: 'Le corps de la lettre', ar: 'صلب الرسالة', p: 'Un paragraphe par idée : récit, demande ou arguments.', pa: 'فقرة لكل فكرة: حكي أو طلب أو حجج.', ex: 'D’abord… Ensuite… C’est pourquoi je vous demande…' },
      { h: 'La fin', ar: 'الختام', p: 'Une formule de politesse adaptée, puis la signature.', pa: 'عبارة مجاملة مناسبة، ثم التوقيع.', ex: 'Je t’embrasse, / Veuillez agréer, Monsieur, mes salutations respectueuses.' }
    ],
    tools: [
      { h: 'Lettre personnelle', items: ['Cher / Chère + prénom', 'tutoiement possible', 'À très bientôt', 'Je t’embrasse'] },
      { h: 'Lettre formelle', items: ['Madame, Monsieur,', 'vouvoiement', 'Je vous prie de…', 'Veuillez agréer mes salutations distinguées'] },
      { h: 'Les marques de l’énonciation', items: ['je / tu ou vous', 'ici, aujourd’hui', 'questions au destinataire'] }
    ],
    model: {
      sujet: 'Vous écrivez au directeur de votre lycée pour demander la création d’un club de lecture.',
      parts: [
        { k: 'Cadre', t: 'Meknès, le 3 février 2026\n\nMonsieur le Directeur,', n: 'Lieu, date, formule d’appel formelle.' },
        { k: 'Entrée', t: 'Élève de 1re année du baccalauréat, je me permets de vous écrire afin de proposer la création d’un club de lecture dans notre lycée.', n: 'Qui écrit et pourquoi, dès la première phrase.' },
        { k: 'Corps', t: 'D’abord, un tel club aiderait les élèves à mieux préparer l’examen régional, puisque nous étudions trois œuvres complètes. Ensuite, il donnerait le goût de lire à ceux qui n’ouvrent jamais un livre. Enfin, plusieurs camarades et notre professeure de français sont prêts à l’animer une heure par semaine, à la bibliothèque.', n: 'Trois arguments ordonnés, une proposition concrète.' },
        { k: 'Fin', t: 'Dans l’espoir d’une réponse favorable, je vous prie d’agréer, Monsieur le Directeur, l’expression de mes salutations respectueuses.\n\nYoussef A.', n: 'Formule de politesse complète, puis la signature.' }
      ]
    },
    traps: [
      ['Mélanger tu et vous.', 'Choisis selon le destinataire et garde-le.', 'لا تخلط بين tu و vous: اختر حسب المرسَل إليه وحافظ عليه.'],
      ['Oublier la date, la formule d’appel ou la signature.', 'Le cadre de la lettre compte dans la note.', 'التاريخ وعبارة المناداة والتوقيع جزء من النقطة.'],
      ['Écrire « Salut » à un directeur.', 'Adapte le ton : formel pour une autorité, familier pour un ami.', 'كيّف الأسلوب: رسمي مع مسؤول، وبسيط مع صديق.']
    ],
    check: ['Lieu et date en haut', 'Une formule d’appel adaptée', 'Je dis pourquoi j’écris dès le début', 'Un paragraphe par idée', 'Une formule de politesse et ma signature', 'Tu ou vous, sans mélange'],
    quiz: [
      { q: 'Quelle formule convient pour finir une lettre au directeur ?', o: ['Bisous !', 'Je vous prie d’agréer, Monsieur, mes salutations respectueuses.', 'À plus tard.'], a: 1, e: 'Une lettre formelle se termine par une formule de politesse complète.' },
      { q: 'Où écrit-on le lieu et la date ?', o: ['En haut, avant la formule d’appel', 'Après la signature', 'Au milieu du texte'], a: 0, e: 'Le lieu et la date ouvrent la lettre, en haut à droite.' }
    ],
    plan: [['cad', 'Cadre : lieu, date, formule d’appel', 'Fès, le … / Cher… / Monsieur,'], ['ent', 'Pourquoi j’écris', 'Je t’écris pour… / Je me permets…'], ['corps', 'Le corps : idées ou arguments', 'D’abord… Ensuite…'], ['fin', 'Formule de politesse + signature', 'Je t’embrasse / Veuillez agréer…']],
    criteria: 'cadre de la lettre (lieu, date, formule d’appel, formule de politesse, signature), destinataire clair, registre adapté et constant (tu ou vous), paragraphes organisés',
    topics: [
      { sujet: 'Vous écrivez à un ami pour lui raconter votre découverte de l’œuvre que vous étudiez et lui donner envie de la lire.', ar: 'تكتب إلى صديق لتحكي له اكتشافك للمؤلَّف الذي تدرسه وتشوقه لقراءته.' },
      { sujet: 'Comme le condamné de Victor Hugo, écrivez une lettre ouverte aux juges pour défendre le droit de chacun à une seconde chance.', ar: 'على غرار محكوم هوغو، اكتب رسالة مفتوحة إلى القضاة تدافع فيها عن حق كل إنسان في فرصة ثانية.' },
      { sujet: 'Écrivez au président de votre commune pour demander l’ouverture d’une bibliothèque dans votre quartier.', ar: 'اكتب إلى رئيس جماعتك تطلب فتح مكتبة في حيك.' }
    ],
    sources: [MEN, 'Jean-Michel Adam, Les Textes : types et prototypes, Nathan, 1992', 'Victor Hugo, Le Dernier Jour d’un condamné, 1829 (domaine public), modèle de texte écrit pour un lecteur absent']
  },
  {
    id: 'journal', fr: 'Le journal intime', ar: 'اليوميات', ico: 'note', color: '#2a6bb5',
    tag: 'Écrire ses pensées, jour après jour',
    def: ['Tu écris pour toi, à la première personne, ce que tu as vécu et ressenti dans la journée. Chaque page est datée.',
      'تكتب لنفسك، بضمير المتكلم، ما عشته وأحسست به في يومك. كل صفحة مؤرخة.'],
    exam: 'Demandé en classe, surtout avec Le Dernier Jour d’un condamné : écrire une page du journal d’un personnage.',
    link: 'Le Dernier Jour d’un condamné ressemble à un journal : le narrateur note heure après heure ses pensées avant l’exécution.',
    steps: [
      { h: 'La date', ar: 'التاريخ', p: 'Jour, parfois heure et lieu : le repère du journal.', pa: 'اليوم، وأحيانا الساعة والمكان: هذا هو معلم المذكرات.', ex: 'Mardi 14 avril, 22 h, dans ma chambre.' },
      { h: 'Ce qui s’est passé', ar: 'ما وقع', p: 'Les faits de la journée, au passé composé et à l’imparfait.', pa: 'أحداث اليوم، بالماضي المركب والماضي الناقص.', ex: 'Aujourd’hui, j’ai appris que…' },
      { h: 'Ce que je ressens', ar: 'ما أحسه', p: 'Sentiments, questions, doutes, au présent.', pa: 'المشاعر والأسئلة والشكوك، بصيغة الحاضر.', ex: 'Je me sens… Pourquoi… ?' },
      { h: 'Ce que je décide ou espère', ar: 'ما أقرره أو آمله', p: 'Une résolution ou une attente, au futur.', pa: 'قرار أو انتظار، بصيغة المستقبل.', ex: 'Demain, j’irai…' }
    ],
    tools: [
      { h: 'Les temps du journal', items: ['Présent : ce que je pense maintenant', 'Passé composé : ce qui est arrivé aujourd’hui', 'Futur : demain'] },
      { h: 'L’expression des sentiments', items: ['j’ai peur que…', 'j’ai honte', 'je suis soulagé(e)', 'mon cœur battait'] },
      { h: 'Les marques de l’intimité', items: ['questions à soi-même', 'exclamations', 'phrases courtes', 'confidences'] }
    ],
    model: {
      sujet: 'Écrivez une page de votre journal le soir d’un examen.',
      parts: [
        { k: 'Date', t: 'Jeudi 5 juin, 21 h.', n: 'Le repère temporel ouvre la page.' },
        { k: 'Faits', t: 'Ça y est, l’examen régional est passé. Ce matin, mes mains tremblaient quand j’ai retourné la feuille. Puis j’ai reconnu le sujet : un thème que j’avais travaillé la veille !', n: 'Passé composé et imparfait pour les faits du jour.' },
        { k: 'Sentiments', t: 'Je suis soulagé, mais une question me trotte dans la tête : ai-je bien justifié ma réponse à la question 6 ? Je m’en veux d’avoir écrit si vite.', n: 'Présent, question à soi-même, aveu.' },
        { k: 'Résolution', t: 'Demain, je rangerai mes fiches et j’irai enfin à la mer avec mes cousins. Le reste, je ne peux plus le changer.', n: 'Futur : ce que le diariste décide.' }
      ]
    },
    traps: [
      ['Oublier la date.', 'Chaque page de journal commence par une date.', 'كل صفحة من المذكرات تبدأ بتاريخ.'],
      ['Raconter sans rien ressentir.', 'Le journal est intime : les sentiments comptent autant que les faits.', 'المذكرات حميمية: المشاعر مهمة مثل الأحداث.'],
      ['S’adresser à un lecteur (« chers lecteurs »).', 'On écrit pour soi, à la première personne.', 'لا تخاطب قارئا: تكتب لنفسك بضمير المتكلم.']
    ],
    check: ['Une date au début', 'Le je du début à la fin', 'Les faits de la journée au passé composé', 'Au moins 3 sentiments nommés', 'Une question à moi-même', 'Une décision ou un espoir pour demain'],
    quiz: [
      { q: 'Quel temps pour ce qui est arrivé aujourd’hui dans un journal ?', o: ['Le passé composé', 'Le passé simple', 'Le conditionnel'], a: 0, e: 'Le journal est écrit le jour même : le passé composé relie les faits au moment où l’on écrit.' },
      { q: 'Qu’est-ce qui distingue le journal intime d’un récit ?', o: ['Il n’a pas de personnages', 'Il est daté et écrit pour soi, sur le moment', 'Il est toujours au futur'], a: 1, e: 'La date et l’écriture pour soi, au jour le jour, font le journal.' }
    ],
    plan: [['date', 'Date (jour, heure, lieu)', 'Lundi 3 mars, 22 h…'], ['faits', 'Ce qui s’est passé aujourd’hui', 'Aujourd’hui, j’ai…'], ['sent', 'Ce que je ressens, mes questions', 'Je me sens… Pourquoi… ?'], ['dem', 'Ce que je décide pour demain', 'Demain, je…']],
    criteria: 'page datée, première personne, faits au passé composé, sentiments exprimés et variés, questions à soi-même, fin tournée vers demain',
    topics: [
      { sujet: 'Écrivez une page du journal intime d’un élève la veille de son premier jour au lycée.', ar: 'اكتب صفحة من يوميات تلميذ عشية يومه الأول في الثانوية.' },
      { sujet: 'Imaginez une page du journal du condamné, écrite avec vos mots, le soir où sa petite fille ne l’a pas reconnu.', ar: 'تخيّل بأسلوبك صفحة من يوميات المحكوم ليلة علمه أنه لن يرى ابنته.' },
      { sujet: 'Écrivez une page de votre journal après une dispute avec un ami.', ar: 'اكتب صفحة من يومياتك بعد خلاف مع صديق.' }
    ],
    sources: [MEN, 'Philippe Lejeune et Catherine Bogaert, Le Journal intime. Histoire et anthologie, Textuel, 2006', 'Philippe Lejeune, Le Pacte autobiographique, Seuil, 1975']
  },
  {
    id: 'plaidoyer', fr: 'Le plaidoyer et le réquisitoire', ar: 'المرافعة والاتهام', ico: 'shield', color: '#c0392b',
    tag: 'Défendre ou accuser',
    def: ['Le plaidoyer défend une personne ou une cause ; le réquisitoire accuse. C’est un texte argumentatif adressé à un auditoire (juges, public), souvent passionné.',
      'المرافعة دفاع عن شخص أو قضية، والاتهام هجوم عليهما. إنه نص حجاجي موجه إلى جمهور (قضاة، رأي عام)، غالبًا ما يكون حماسيًا.'],
    exam: 'Demandé en classe avec Le Dernier Jour d’un condamné et Antigone : défendre le condamné, accuser la peine de mort, plaider pour Antigone ou pour Créon.',
    link: 'Le roman de Victor Hugo est un plaidoyer contre la peine de mort ; le procès d’Antigone oppose la loi de la cité et la loi du cœur.',
    steps: [
      { h: 'L’interpellation', ar: 'مخاطبة الجمهور', p: 'Tu t’adresses à ton auditoire et tu annonces ta cause.', pa: 'تخاطب جمهورك وتعلن القضية التي تدافع عنها.', ex: 'Messieurs les juges, je viens défendre…' },
      { h: 'Les faits', ar: 'الوقائع', p: 'Rappelle en deux phrases ce qui s’est passé, de ton point de vue.', pa: 'ذكّر في جملتين بما حدث، من وجهة نظرك.', ex: 'Cet homme a commis une faute, c’est vrai, mais…' },
      { h: 'Les arguments', ar: 'الحجج', p: 'Deux ou trois arguments forts, du moins fort au plus fort, avec l’avis contraire réfuté.', pa: 'حجتان أو ثلاث حجج قوية، من الأضعف إلى الأقوى، مع دحض الرأي المخالف.', ex: 'D’abord… Ensuite… Surtout…' },
      { h: 'La péroraison', ar: 'الخاتمة المؤثرة', p: 'Un appel final qui touche l’émotion : ce que tu demandes.', pa: 'نداء أخير يلمس العاطفة: ما الذي تطلبه.', ex: 'Je vous demande, au nom de…' }
    ],
    tools: [
      { h: 'Interpeller', items: ['Messieurs les juges', 'Mesdames et Messieurs', 'Vous qui…', 'questions oratoires'] },
      { h: 'Convaincre et persuader', items: ['arguments logiques', 'exemples', 'appel aux sentiments', 'valeurs : justice, dignité, pitié'] },
      { h: 'Figures d’insistance', items: ['Anaphore (répétition en début de phrase)', 'Gradation', 'Antithèse'] },
      { h: 'Accuser', items: ['lexique péjoratif', 'conséquences de la faute', 'Il est coupable de…'] }
    ],
    model: {
      sujet: 'Rédigez un court plaidoyer en faveur d’un élève accusé d’avoir triché, qui affirme qu’il voulait seulement aider un camarade.',
      parts: [
        { k: 'Interpellation', t: 'Mesdames et Messieurs les membres du conseil de discipline, je viens défendre Karim, et avec lui une idée simple : une erreur n’est pas un crime.', n: 'On s’adresse à l’auditoire, la cause est annoncée.' },
        { k: 'Faits', t: 'Karim a passé sa feuille à un camarade en difficulté. Il a eu tort, il le reconnaît ; mais il n’en a tiré aucun profit.', n: 'Les faits, présentés du point de vue de la défense.' },
        { k: 'Arguments', t: 'D’abord, il n’a jamais été puni en quatre ans. Ensuite, son geste venait d’un sentiment de solidarité, maladroit mais généreux. Surtout, l’exclure lui apprendrait la rancune, alors qu’un avertissement lui apprendrait la règle.', n: 'Gradation : « D’abord… Ensuite… Surtout ».' },
        { k: 'Péroraison', t: 'Punir, oui ; briser, non. Je vous demande de donner à Karim la chance de prouver qu’il a compris.', n: 'Antithèse courte, puis demande directe à l’auditoire.' }
      ]
    },
    traps: [
      ['Insulter la partie adverse.', 'On réfute les idées, on ne s’en prend pas aux personnes.', 'لا تشتم الطرف الآخر: نفنّد الأفكار ولا نهاجم الأشخاص.'],
      ['Oublier l’auditoire.', 'Un plaidoyer s’adresse à quelqu’un : interpelle-le.', 'المرافعة موجهة إلى جمهور: خاطبه مباشرة.'],
      ['Des arguments dans le désordre.', 'Garde ton argument le plus fort pour la fin.', 'رتّب حججك واحتفظ بأقواها للنهاية.']
    ],
    check: ['J’interpelle mon auditoire', 'Je rappelle les faits en deux phrases', '2 ou 3 arguments, du plus faible au plus fort', 'Je réfute l’avis contraire', 'Une figure d’insistance (anaphore, gradation, antithèse)', 'Un appel final clair'],
    quiz: [
      { q: 'Un réquisitoire…', o: ['défend un accusé', 'accuse une personne ou une idée', 'raconte un souvenir'], a: 1, e: 'Le réquisitoire accuse ; le plaidoyer défend.' },
      { q: '« Punir, oui ; briser, non. » Quelle figure ?', o: ['Une antithèse', 'Une comparaison', 'Une métaphore'], a: 0, e: 'Deux idées opposées rapprochées : c’est une antithèse.' }
    ],
    plan: [['inter', 'Interpellation et cause défendue', 'Messieurs les juges, je viens…'], ['faits', 'Les faits (2 phrases)', 'Cet homme a…, mais…'], ['args', 'Arguments, du plus faible au plus fort', 'D’abord… Ensuite… Surtout…'], ['appel', 'Appel final', 'Je vous demande…']],
    criteria: 'auditoire interpellé, cause annoncée, faits rappelés, arguments gradués avec réfutation, figures d’insistance, appel final (péroraison)',
    topics: [
      { sujet: 'Comme Victor Hugo, rédigez un plaidoyer contre la peine de mort adressé à des juges.', ar: 'على غرار فيكتور هوغو، اكتب مرافعة ضد عقوبة الإعدام موجهة إلى القضاة.' },
      { sujet: 'Vous êtes l’avocat d’Antigone devant le peuple de Thèbes : plaidez pour elle avec vos propres mots.', ar: 'أنت محامي أنتيغون أمام شعب طيبة: ترافع عنها بأسلوبك.' },
      { sujet: 'Rédigez un réquisitoire contre le gaspillage de l’eau, adressé aux habitants de votre ville.', ar: 'اكتب نص اتهام ضد تبذير الماء موجهًا إلى سكان مدينتك.' }
    ],
    sources: [MEN, 'Chaïm Perelman et Lucie Olbrechts-Tyteca, Traité de l’argumentation, 1958 (l’auditoire)', 'Victor Hugo, préface de 1832 au Dernier Jour d’un condamné (domaine public), un plaidoyer contre la peine de mort']
  }
];

export function writeType(id) {
  for (let i = 0; i < WRITE_TYPES.length; i++) if (WRITE_TYPES[i].id === id) return WRITE_TYPES[i];
  return null;
}
