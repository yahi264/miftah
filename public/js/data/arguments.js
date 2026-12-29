// The argument bank of the « Atelier d'argumentation » (#/atelier): the themes that keep coming back in the writing topics
// of the regional exam (every topic of our 55 real exams is argumentative). Our own words. The examples from the works
// are summaries, never quotes of La Boîte à merveilles or Antigone.
// Each theme: id, t (title), ar, ico, m (regex on a topic, to link topics to the theme), q (the usual question),
// a / b: the two sides { t, ar, args: [{ a: argument, ar, ex: example from life }] }, w: examples from the works
// { b: book id, t }, mots: [fr, ar], hook: a first sentence for the introduction.

export const THEMES = [
  {
    id: 'parents', t: 'Parents et enfants', ar: 'الآباء والأبناء', ico: 'users',
    m: /parent|père|mère|enfant|éduqu|éducation|adolescen|famille|gâtés/i, wt: 0.5,
    q: 'Les parents ont-ils raison d’imposer leurs choix ? Faut-il faire peur aux enfants pour les éduquer ? Qu’est-ce qu’un bon père ?',
    a: { t: 'Les parents doivent guider', ar: 'على الآباء أن يوجّهوا', args: [
      { a: 'Les parents ont l’expérience de la vie : ils protègent l’enfant des erreurs graves.', ar: 'للآباء تجربة في الحياة تحمي الطفل من الأخطاء الخطيرة.',
        ex: 'Un père qui conseille à son fils de ne pas abandonner ses études lui évite des années de regrets.' },
      { a: 'Des règles claires donnent à l’enfant des repères et le sens des responsabilités.', ar: 'القواعد الواضحة تمنح الطفل مرجعية وحسّ المسؤولية.',
        ex: 'Des horaires fixes pour les devoirs aident l’élève à réussir.' },
      { a: 'L’autorité des parents prépare l’enfant à respecter les règles de la société.', ar: 'سلطة الآباء تهيّئ الطفل لاحترام قواعد المجتمع.',
        ex: 'L’enfant qui respecte ses parents respecte souvent aussi ses professeurs.' }
    ] },
    b: { t: 'Il faut écouter et dialoguer', ar: 'يجب الإصغاء والحوار', args: [
      { a: 'La peur et l’humiliation blessent l’enfant et lui enlèvent la confiance en lui.', ar: 'الخوف والإهانة يجرحان الطفل ويفقدانه الثقة بنفسه.',
        ex: 'Un enfant insulté devant ses frères n’ose plus parler ni poser de questions.' },
      { a: 'Le dialogue est plus efficace que l’ordre : l’enfant qui comprend une règle la respecte.', ar: 'الحوار أنجع من الأمر: الطفل الذي يفهم القاعدة يحترمها.',
        ex: 'Expliquer pourquoi le téléphone est interdit la nuit convainc mieux qu’une gifle.' },
      { a: 'Chaque enfant a sa personnalité : lui imposer ses études ou ses amis peut le rendre malheureux.', ar: 'لكل طفل شخصيته، وفرض الدراسة أو الأصدقاء عليه قد يجعله تعيسا.',
        ex: 'Un élève forcé à choisir une filière qu’il n’aime pas échoue souvent.' }
    ] },
    w: [
      { b: 'boite', t: 'Sidi Mohammed admire son père, Maâlem Abdeslam, qui représente pour lui la force et la sécurité ; sa mère, Lalla Zoubida, le couvre d’affection mais le mêle aussi à ses colères et à ses croyances.' },
      { b: 'boite', t: 'Au Msid, le fqih fait apprendre le Coran par cœur et punit les élèves : une éducation par la peur que l’enfant subit sans comprendre.' },
      { b: 'dernier-jour', t: 'Le condamné souffre surtout de laisser sa petite fille Marie sans père : il mesure trop tard ce que vaut un père pour un enfant.' },
      { b: 'antigone', t: 'Hémon s’oppose à son père Créon pour défendre Antigone : le conflit entre un fils et un père qui ne l’écoute pas finit en tragédie.' }
    ],
    mots: [['l’autorité', 'السلطة'], ['le dialogue', 'الحوار'], ['la confiance en soi', 'الثقة بالنفس'], ['l’épanouissement', 'التفتح'], ['encadrer', 'يؤطّر'],
      ['l’humiliation', 'الإهانة'], ['la responsabilité', 'المسؤولية'], ['le conflit des générations', 'صراع الأجيال']],
    hook: 'La famille est la première école de l’enfant : c’est là qu’il apprend à aimer, à obéir et à penser.'
  },
  {
    id: 'justice', t: 'Justice, crime et punition', ar: 'العدالة والجريمة والعقاب', ico: 'scale',
    m: /peine|prison|crimin|délinqu|puni|juge|jugement|avocat|police|condamn|plainte|vol à|agression/i,
    q: 'Faut-il des peines plus sévères ? La peine de mort est-elle juste ? La prison doit-elle punir ou aider à changer ?',
    a: { t: 'Punir avec fermeté', ar: 'العقاب بحزم', args: [
      { a: 'Une punition sévère fait peur et peut empêcher certains de passer à l’acte.', ar: 'العقوبة الصارمة تردع وقد تمنع البعض من ارتكاب الجريمة.',
        ex: 'Les amendes lourdes font baisser les excès de vitesse.' },
      { a: 'La victime et sa famille ont droit à la justice : le coupable doit répondre de ses actes.', ar: 'للضحية وأسرتها الحق في العدالة، وعلى الجاني أن يتحمّل مسؤولية أفعاله.',
        ex: 'Une famille dont l’enfant a été agressé attend que le coupable soit jugé.' },
      { a: 'La prison protège la société en éloignant les criminels dangereux.', ar: 'السجن يحمي المجتمع بإبعاد المجرمين الخطيرين.',
        ex: 'Un agresseur en prison ne peut plus s’en prendre à d’autres victimes.' }
    ] },
    b: { t: 'Punir sans détruire', ar: 'العقاب دون تدمير', args: [
      { a: 'La justice humaine peut se tromper ; une exécution ne se répare jamais.', ar: 'العدالة البشرية قد تخطئ، والإعدام لا يمكن إصلاحه أبدا.',
        ex: 'Des condamnés ont été reconnus innocents des années après leur procès.' },
      { a: 'La prison doit aussi réparer : apprendre un métier aide le détenu à ne pas recommencer.', ar: 'على السجن أن يُصلح أيضا: تعلّم حرفة يساعد السجين على عدم العود.',
        ex: 'Un détenu qui obtient un diplôme en prison retrouve plus facilement un travail.' },
      { a: 'Il faut combattre les causes du crime : pauvreté, chômage, échec scolaire, drogue.', ar: 'يجب محاربة أسباب الجريمة: الفقر والبطالة والفشل الدراسي والمخدرات.',
        ex: 'Un jeune occupé par le sport ou une formation est moins tenté par la délinquance.' }
    ] },
    w: [
      { b: 'dernier-jour', t: 'Hugo fait parler un condamné sans nom et sans crime précis : le lecteur ne juge pas un criminel, il partage les dernières heures d’un homme, et la peine de mort apparaît comme une torture.' },
      { b: 'dernier-jour', t: 'Le condamné souffre plus de l’attente, de l’angoisse et de la solitude que de la peur de la douleur : la souffrance morale est déjà une peine.' },
      { b: 'dernier-jour', t: 'La foule vient voir l’exécution comme un spectacle : Hugo montre que la peine de mort rend aussi la société cruelle.' },
      { b: 'antigone', t: 'Créon condamne Antigone au nom de la loi qu’il a faite : il fait respecter l’ordre, mais il perd son fils et sa femme.' }
    ],
    mots: [['abolir', 'ألغى'], ['la peine capitale', 'عقوبة الإعدام'], ['la récidive', 'العود إلى الجريمة'], ['la réinsertion', 'إعادة الإدماج'],
      ['dissuader', 'ردع'], ['une erreur judiciaire', 'خطأ قضائي'], ['la délinquance', 'الجنوح'], ['la dignité humaine', 'الكرامة الإنسانية']],
    hook: 'Punir le coupable est nécessaire ; mais une société se juge aussi à la façon dont elle punit.'
  },
  {
    id: 'tech', t: 'Technologies et réseaux sociaux', ar: 'التكنولوجيا ووسائل التواصل', ico: 'video',
    m: /technolog|internet|réseaux sociaux|en ligne|smartphone|téléphone|vidéo|écran|médias|numérique|filment/i,
    q: 'Peut-on vivre sans les nouvelles technologies ? Les réseaux sociaux sont-ils un danger ? Faut-il acheter en ligne ?',
    a: { t: 'Un progrès utile', ar: 'تقدّم مفيد', args: [
      { a: 'Internet donne accès au savoir partout : cours, dictionnaires, vidéos explicatives.', ar: 'الإنترنت يتيح الوصول إلى المعرفة في كل مكان.',
        ex: 'Un élève d’un village révise ses examens grâce à des cours en ligne.' },
      { a: 'Les technologies rapprochent les personnes que la distance sépare.', ar: 'التكنولوجيا تقرّب من تفرّقهم المسافة.',
        ex: 'Un fils qui travaille à l’étranger voit ses parents chaque soir en appel vidéo.' },
      { a: 'Elles simplifient la vie : achats, démarches administratives, paiements.', ar: 'إنها تبسّط الحياة: الشراء والإجراءات الإدارية والأداء.',
        ex: 'Prendre un rendez-vous ou payer une facture en ligne évite des heures d’attente.' }
    ] },
    b: { t: 'Des dangers à maîtriser', ar: 'مخاطر يجب التحكم فيها', args: [
      { a: 'L’excès d’écrans isole et fait perdre du temps de sommeil et d’étude.', ar: 'الإفراط في الشاشات يعزل الإنسان ويضيّع وقت النوم والدراسة.',
        ex: 'Une famille à table où chacun regarde son téléphone ne se parle plus.' },
      { a: 'Les réseaux sociaux diffusent de fausses nouvelles et exposent la vie privée.', ar: 'وسائل التواصل تنشر الأخبار الزائفة وتكشف الحياة الخاصة.',
        ex: 'Une photo publiée sans réfléchir peut être copiée et utilisée contre son auteur.' },
      { a: 'Filmer un accident ou une bagarre au lieu d’aider, c’est oublier son humanité.', ar: 'تصوير حادث أو شجار بدل المساعدة نسيان للإنسانية.',
        ex: 'Des passants filment une victime au lieu d’appeler les secours.' }
    ] },
    w: [
      { b: 'boite', t: 'Dans La Boîte à merveilles, les nouvelles circulent de bouche à oreille entre les femmes de la maison et du quartier : une information se déforme déjà en passant de l’une à l’autre.' },
      { b: 'boite', t: 'Sidi Mohammed vit sans écran : il s’invente un monde avec les petits objets de sa boîte et son imagination.' },
      { b: 'dernier-jour', t: 'La foule qui se presse pour voir le condamné ressemble à ceux qui filment aujourd’hui le malheur des autres pour le partager.' }
    ],
    mots: [['la dépendance', 'الإدمان'], ['la vie privée', 'الحياة الخاصة'], ['les fausses nouvelles', 'الأخبار الزائفة'], ['l’isolement', 'العزلة'],
      ['l’accès au savoir', 'الوصول إلى المعرفة'], ['un usage raisonnable', 'استعمال معقول'], ['le cyberharcèlement', 'التنمر الإلكتروني']],
    hook: 'Le téléphone est devenu le compagnon inséparable des jeunes : est-il un ami ou un piège ?'
  },
  {
    id: 'voisins', t: 'Voisinage et solidarité', ar: 'الجوار والتضامن', ico: 'home',
    m: /voisin|solidarit|dispute|entraide|quartier|rendre service/i,
    q: 'Faut-il entretenir de bonnes relations avec ses voisins ? La solidarité disparaît-elle ? Faut-il intervenir dans une dispute ?',
    a: { t: 'Le voisin est précieux', ar: 'الجار ثمين', args: [
      { a: 'Le voisin est le premier à aider en cas de malheur.', ar: 'الجار أول من يساعد عند المصيبة.',
        ex: 'Lors d’un incendie ou d’un malaise, ce sont souvent les voisins qui appellent les secours.' },
      { a: 'La solidarité du quartier protège les plus faibles : personnes âgées, malades, familles pauvres.', ar: 'تضامن الحي يحمي الأضعف: المسنين والمرضى والأسر الفقيرة.',
        ex: 'Pendant le confinement, des voisins faisaient les courses des personnes âgées.' },
      { a: 'De bonnes relations rendent la vie plus agréable et plus sûre.', ar: 'العلاقات الطيبة تجعل الحياة أجمل وأكثر أمانا.',
        ex: 'Un voisin de confiance surveille la maison quand la famille part en voyage.' }
    ] },
    b: { t: 'Des limites à respecter', ar: 'حدود يجب احترامها', args: [
      { a: 'Certains voisins se mêlent de tout et ne respectent pas la vie privée.', ar: 'بعض الجيران يتدخلون في كل شيء ولا يحترمون الخصوصية.',
        ex: 'Les rumeurs du quartier peuvent briser la réputation d’une famille.' },
      { a: 'Dans les grandes villes, le rythme de travail laisse peu de temps pour se connaître.', ar: 'في المدن الكبرى لا يترك إيقاع العمل وقتا للتعارف.',
        ex: 'Dans un immeuble, on peut vivre des années sans connaître le nom de son voisin.' },
      { a: 'Intervenir dans une dispute violente peut être dangereux : mieux vaut parfois appeler la police.', ar: 'التدخل في شجار عنيف قد يكون خطيرا، والأفضل أحيانا الاتصال بالشرطة.',
        ex: 'Un passant qui sépare deux hommes armés risque d’être blessé.' }
    ] },
    w: [
      { b: 'boite', t: 'À Dar Chouafa, plusieurs familles partagent la même maison : on se dispute, comme Lalla Zoubida et Rahma, puis on se réconcilie et on s’entraide.' },
      { b: 'boite', t: 'Quand un malheur arrive, tout le voisinage se mobilise : c’est la solidarité traditionnelle de la médina de Fès.' },
      { b: 'boite', t: 'L’amitié de Lalla Zoubida et de Lalla Aïcha résiste aux malheurs : elles se soutiennent et se confient leurs peines.' }
    ],
    mots: [['l’entraide', 'التآزر'], ['la solidarité', 'التضامن'], ['cohabiter', 'تعايش'], ['une rumeur', 'إشاعة'], ['l’intimité', 'الخصوصية'],
      ['la bienveillance', 'الطيبة'], ['l’individualisme', 'الفردانية']],
    hook: '« Le voisin avant la maison », dit un proverbe : ce conseil a-t-il encore un sens dans nos villes modernes ?'
  },
  {
    id: 'femme', t: 'Égalité, femmes et discrimination', ar: 'المساواة والمرأة والتمييز', ico: 'user',
    m: /femme|filles|polygam|garçons|égalité|discrimin|racis|extraction|condition sociale/i,
    q: 'La femme doit-elle travailler hors du foyer ? Faut-il donner moins de liberté aux filles ? La discrimination est-elle justifiable ?',
    a: { t: 'Pour l’égalité', ar: 'من أجل المساواة', args: [
      { a: 'Une femme instruite et qui travaille est autonome et participe au développement du pays.', ar: 'المرأة المتعلمة العاملة مستقلة وتساهم في تنمية البلاد.',
        ex: 'Médecins, enseignantes, ingénieures : les femmes exercent aujourd’hui tous les métiers.' },
      { a: 'Filles et garçons ont les mêmes droits à l’éducation et à la liberté.', ar: 'للبنات والأولاد نفس الحق في التعليم والحرية.',
        ex: 'Au baccalauréat, les filles réussissent souvent mieux que les garçons.' },
      { a: 'Le partage des tâches rend la famille plus équilibrée.', ar: 'تقاسم المهام يجعل الأسرة أكثر توازنا.',
        ex: 'Un père qui aide aux devoirs et à la cuisine montre l’exemple à ses enfants.' }
    ] },
    b: { t: 'Ce qui résiste encore', ar: 'ما يزال يقاوم', args: [
      { a: 'Les préjugés et certaines traditions limitent encore la liberté des filles.', ar: 'الأحكام المسبقة وبعض التقاليد ما تزال تحدّ من حرية البنات.',
        ex: 'Une fille doit souvent demander la permission pour sortir, pas son frère.' },
      { a: 'Beaucoup de femmes travaillent, puis font seules les tâches de la maison.', ar: 'كثير من النساء يعملن ثم يقمن وحدهن بأشغال البيت.',
        ex: 'Après sa journée de travail, une mère prépare le repas pendant que les autres regardent la télévision.' },
      { a: 'Dans certaines régions, des filles quittent encore l’école trop tôt.', ar: 'في بعض المناطق ما تزال فتيات يغادرن المدرسة مبكرا.',
        ex: 'Le manque de transport scolaire pousse des familles rurales à garder leurs filles à la maison.' }
    ] },
    w: [
      { b: 'boite', t: 'Lalla Zoubida passe sa vie dans la maison : ménage, cuisine, visites aux sanctuaires ; les femmes du roman dépendent de leur mari et croient aux voyantes.' },
      { b: 'boite', t: 'Lalla Aïcha perd tout quand son mari, Moulay Larbi, prend une autre épouse et divorce : le roman montre la fragilité des femmes de l’époque.' },
      { b: 'boite', t: 'Lalla Zoubida méprise Rahma, qu’elle juge d’un rang social inférieur, avant de se réconcilier avec elle : le roman montre les préjugés sociaux entre voisines.' },
      { b: 'antigone', t: 'Antigone, une jeune fille, ose défier seule le roi Créon, alors qu’Ismène pense qu’une femme doit céder : une héroïne qui refuse le rôle qu’on lui impose.' }
    ],
    mots: [['l’égalité', 'المساواة'], ['l’autonomie', 'الاستقلالية'], ['l’émancipation', 'التحرر'], ['un préjugé', 'حكم مسبق'], ['la discrimination', 'التمييز'],
      ['la scolarisation', 'التمدرس'], ['le partage des tâches', 'تقاسم المهام']],
    hook: 'Hier enfermée dans la maison, la femme marocaine est aujourd’hui médecin, juge ou ministre.'
  },
  {
    id: 'traditions', t: 'Traditions et croyances', ar: 'التقاليد والمعتقدات', ico: 'gift',
    m: /superstit|chouaf|sorci|voyant|guériss|tradition|achoura|fête|rituel|barbier|sanctuaire/i,
    q: 'Les superstitions ont-elles encore leur place ? Faut-il garder les traditions comme l’Achoura ? A-t-on raison de consulter des voyants ?',
    a: { t: 'Garder les traditions', ar: 'الحفاظ على التقاليد', args: [
      { a: 'Les fêtes et les traditions transmettent l’identité et unissent les familles.', ar: 'الأعياد والتقاليد تنقل الهوية وتجمع الأسر.',
        ex: 'Pour l’Aïd, toute la famille se retrouve autour du même repas.' },
      { a: 'Les traditions créent de la joie et des souvenirs partagés.', ar: 'التقاليد تصنع الفرح وذكريات مشتركة.',
        ex: 'Les jouets et les chants de l’Achoura restent des souvenirs d’enfance heureux.' },
      { a: 'Un peuple qui oublie ses traditions perd une partie de sa mémoire.', ar: 'الشعب الذي ينسى تقاليده يفقد جزءا من ذاكرته.',
        ex: 'Les recettes et les contes des grands-mères font partie du patrimoine.' }
    ] },
    b: { t: 'Rejeter ce qui fait du mal', ar: 'رفض ما يضر', args: [
      { a: 'Les superstitions trompent les gens et leur font perdre de l’argent.', ar: 'الخرافات تخدع الناس وتضيّع أموالهم.',
        ex: 'Des familles paient cher un « guérisseur » au lieu d’aller chez le médecin.' },
      { a: 'Croire aux voyants empêche d’agir : on attend la chance au lieu de travailler.', ar: 'الإيمان بالعرافين يمنع من العمل: ننتظر الحظ بدل الاجتهاد.',
        ex: 'Un élève qui compte sur une amulette pour réussir révise moins.' },
      { a: 'Certaines pratiques deviennent dangereuses ou gênent les autres.', ar: 'بعض الممارسات تصبح خطيرة أو تزعج الآخرين.',
        ex: 'Asperger les passants ou lancer des pétards peut blesser quelqu’un.' }
    ] },
    w: [
      { b: 'boite', t: 'Lalla Zoubida consulte des voyantes et emmène son fils au sanctuaire de Sidi Ali Boughaleb pour le guérir et faire revenir la chance.' },
      { b: 'boite', t: 'La fête de l’Achoura est pour Sidi Mohammed un moment de joie : les achats, les jouets et la préparation de la fête avec les femmes de la maison.' },
      { b: 'boite', t: 'Dans le roman, le barbier fait aussi un travail de médecin : à l’époque, savoir traditionnel et médecine se mêlaient.' }
    ],
    mots: [['une superstition', 'خرافة'], ['une croyance', 'معتقد'], ['un charlatan', 'مشعوذ'], ['le patrimoine', 'التراث'], ['un rituel', 'طقس'],
      ['l’identité', 'الهوية'], ['la crédulité', 'السذاجة']],
    hook: 'Entre respect des traditions et esprit critique, chaque génération doit faire le tri dans l’héritage reçu.'
  },
  {
    id: 'principes', t: 'Loi, obéissance et principes', ar: 'القانون والطاعة والمبادئ', ico: 'shield',
    m: /obéi|loi\b|lois|principe|idées|cause|valeurs|vérité|mentir|compromis|conviction|révolt|injuste/i,
    q: 'Faut-il toujours obéir à la loi ? Doit-on rester fidèle à ses idées quoi qu’il en coûte ? Faut-il toujours dire la vérité ?',
    a: { t: 'Défendre ses principes', ar: 'الدفاع عن المبادئ', args: [
      { a: 'Obéir à une loi injuste, c’est en devenir complice.', ar: 'طاعة قانون ظالم مشاركة فيه.',
        ex: 'Ceux qui ont refusé l’injustice ont fait avancer les droits de tous.' },
      { a: 'Une personne fidèle à ses valeurs garde le respect des autres et d’elle-même.', ar: 'الوفيّ لقيمه يحتفظ باحترام الآخرين واحترام نفسه.',
        ex: 'Un commerçant qui refuse de tricher garde ses clients pendant des années.' },
      { a: 'Dire la vérité construit la confiance, même quand elle fait mal.', ar: 'قول الحقيقة يبني الثقة حتى عندما يؤلم.',
        ex: 'Un ami qui ose dire « tu te trompes » aide plus qu’un flatteur.' }
    ] },
    b: { t: 'Savoir obéir et nuancer', ar: 'معرفة الطاعة والتنسيب', args: [
      { a: 'Sans respect des lois, la société tombe dans le désordre.', ar: 'بدون احترام القوانين يسقط المجتمع في الفوضى.',
        ex: 'Si chacun choisissait les règles de la route qui lui plaisent, les accidents se multiplieraient.' },
      { a: 'S’accrocher aveuglément à ses idées empêche d’écouter et de progresser.', ar: 'التمسك الأعمى بالأفكار يمنع الإصغاء والتقدم.',
        ex: 'Un bon élève accepte de changer d’avis devant un meilleur argument.' },
      { a: 'Mourir pour une cause n’est pas la seule façon de la défendre : on peut aussi agir, écrire, convaincre.', ar: 'الموت من أجل قضية ليس الطريقة الوحيدة للدفاع عنها.',
        ex: 'Une association qui sensibilise les gens change les choses sans violence.' }
    ] },
    w: [
      { b: 'antigone', t: 'Antigone désobéit à l’ordre de Créon pour enterrer son frère Polynice : elle place son devoir envers sa famille au-dessus de la loi du roi.' },
      { b: 'antigone', t: 'Créon défend l’ordre de la cité : pour lui, un roi doit faire respecter la loi, même quand cela le fait souffrir.' },
      { b: 'antigone', t: 'Ismène choisit d’obéir par peur ; Antigone refuse tout compromis et préfère mourir plutôt que renoncer.' },
      { b: 'dernier-jour', t: 'Hugo écrit pour montrer que la loi qui permet la peine de mort est injuste : une autre façon de résister, par la plume.' }
    ],
    mots: [['la désobéissance', 'العصيان'], ['une conviction', 'قناعة'], ['un compromis', 'حل وسط'], ['l’intégrité', 'النزاهة'], ['l’injustice', 'الظلم'],
      ['l’ordre public', 'النظام العام'], ['le sacrifice', 'التضحية']],
    hook: 'Faut-il toujours obéir ? Depuis Antigone, la question oppose la loi des hommes à la voix de la conscience.'
  },
  {
    id: 'ecole', t: 'École, travail et avenir', ar: 'المدرسة والعمل والمستقبل', ico: 'cap',
    m: /école|élève|lycée|devoirs|réviser|vacances|métier|travail en|travail individuel|équipe|en groupe|au lieu d’aller|msid|études/i,
    q: 'Travail en groupe ou travail seul ? L’école joue-t-elle encore son rôle ? Les enfants doivent-ils travailler ?',
    a: { t: 'Apprendre ensemble, à l’école', ar: 'التعلم معا في المدرسة', args: [
      { a: 'Le travail en groupe permet d’échanger des idées et d’apprendre des autres.', ar: 'العمل الجماعي يسمح بتبادل الأفكار والتعلم من الآخرين.',
        ex: 'Expliquer une leçon à un camarade aide aussi à la comprendre soi-même.' },
      { a: 'L’école donne les savoirs et les diplômes nécessaires pour choisir son avenir.', ar: 'المدرسة تمنح المعارف والشهادات اللازمة لاختيار المستقبل.',
        ex: 'Le baccalauréat ouvre les portes de l’université et des écoles de formation.' },
      { a: 'La place de l’enfant est à l’école : le travail des enfants leur vole leur enfance.', ar: 'مكان الطفل في المدرسة، وتشغيل الأطفال يسرق طفولتهم.',
        ex: 'Un enfant apprenti à dix ans aura beaucoup moins de choix à vingt.' }
    ] },
    b: { t: 'Travailler seul, changer l’école', ar: 'العمل الفردي وتغيير المدرسة', args: [
      { a: 'Le travail individuel développe l’autonomie et la concentration.', ar: 'العمل الفردي يطوّر الاستقلالية والتركيز.',
        ex: 'Pour apprendre une leçon par cœur, le calme d’une chambre vaut mieux qu’un groupe bruyant.' },
      { a: 'Dans un groupe, certains travaillent pendant que d’autres en profitent.', ar: 'في المجموعة يعمل البعض بينما يستفيد آخرون دون جهد.',
        ex: 'Dans un exposé à quatre, il arrive qu’un seul élève fasse tout.' },
      { a: 'L’école doit changer : des programmes trop chargés et peu d’activités créatives découragent les élèves.', ar: 'على المدرسة أن تتغير: البرامج المثقلة وقلة الأنشطة تُحبط التلاميذ.',
        ex: 'Un club de théâtre ou de sport redonne envie d’aller au lycée.' }
    ] },
    w: [
      { b: 'boite', t: 'Au Msid, Sidi Mohammed apprend par cœur sous la menace de la baguette du fqih : une école de la mémoire et de la peur.' },
      { b: 'boite', t: 'Le roman montre les métiers artisanaux de Fès ; le père, Maâlem Abdeslam, est tisserand.' },
      { b: 'boite', t: 'Après avoir perdu son capital, le père part travailler comme moissonneur loin de Fès : un travail dur pour nourrir sa famille.' },
      { b: 'dernier-jour', t: 'À la Conciergerie, le friauche raconte une vie de misère et de vol commencée dans l’enfance : sans école ni métier, il a glissé vers le crime.' }
    ],
    mots: [['l’autonomie', 'الاستقلالية'], ['la coopération', 'التعاون'], ['le savoir', 'المعرفة'], ['la formation professionnelle', 'التكوين المهني'],
      ['l’abandon scolaire', 'الهدر المدرسي'], ['l’exploitation', 'الاستغلال'], ['s’épanouir', 'يتفتح']],
    hook: 'L’école prépare l’avenir ; encore faut-il qu’elle donne aux élèves l’envie d’apprendre.'
  },
  {
    id: 'bonheur', t: 'Bonheur, épreuves et sentiments', ar: 'السعادة والمحن والمشاعر', ico: 'sun',
    m: /bonheur|heureu|échec|stress|solitude|amitié|\bami\b|véritable ami|souffrance/i,
    q: 'Où se trouve le bonheur ? Comment réagir face à l’échec ? La solitude est-elle toujours négative ? Qu’est-ce qu’un vrai ami ?',
    a: { t: 'Le bonheur simple, l’épreuve qui forme', ar: 'السعادة البسيطة والمحنة التي تكوّن', args: [
      { a: 'Le bonheur se trouve dans les relations : la famille, les amis, la santé.', ar: 'السعادة في العلاقات: الأسرة والأصدقاء والصحة.',
        ex: 'Un repas en famille rend souvent plus heureux qu’un achat coûteux.' },
      { a: 'Un échec n’est pas une fin : il apprend à mieux faire.', ar: 'الفشل ليس نهاية، بل يعلّم كيف نتحسن.',
        ex: 'Beaucoup d’élèves qui ont redoublé réussissent ensuite brillamment.' },
      { a: 'La solitude, quand on la choisit, permet de réfléchir, de lire et de rêver.', ar: 'الوحدة المختارة تسمح بالتفكير والقراءة والحلم.',
        ex: 'Une heure de lecture au calme repose plus qu’une soirée devant un écran.' }
    ] },
    b: { t: 'Les grands rêves, l’épreuve qui blesse', ar: 'الأحلام الكبيرة والمحنة التي تجرح', args: [
      { a: 'Les grands projets donnent un sens à la vie et poussent à se dépasser.', ar: 'المشاريع الكبيرة تعطي معنى للحياة وتدفع إلى تجاوز الذات.',
        ex: 'Un sportif qui rêve des Jeux olympiques s’entraîne chaque matin.' },
      { a: 'Le stress et la solitude que l’on subit peuvent rendre malade : il faut savoir demander de l’aide.', ar: 'الضغط والوحدة المفروضة قد يسببان المرض، ويجب طلب المساعدة.',
        ex: 'Parler à un ami, à un parent ou à un professeur allège l’angoisse des examens.' },
      { a: 'Un vrai ami se reconnaît dans le malheur, pas seulement dans les moments de fête.', ar: 'الصديق الحقيقي يُعرف في الشدة لا في الأفراح فقط.',
        ex: 'L’ami qui vient vous voir à l’hôpital compte plus que cent « amis » en ligne.' }
    ] },
    w: [
      { b: 'boite', t: 'Sidi Mohammed, fils unique, se sent souvent seul ; il trouve le bonheur dans sa boîte à merveilles et dans ses rêves.' },
      { b: 'boite', t: 'Malgré la ruine et l’absence du père, la famille garde courage, et l’espoir revient avec son retour.' },
      { b: 'antigone', t: 'Créon propose à Antigone un bonheur simple et tranquille ; elle le refuse, car un bonheur fait de compromis ne vaut rien pour elle.' },
      { b: 'dernier-jour', t: 'Dans sa cellule, le condamné se souvient de son enfance et de son premier amour, Pepa : les petits bonheurs passés deviennent précieux.' }
    ],
    mots: [['la sérénité', 'السكينة'], ['la persévérance', 'المثابرة'], ['l’angoisse', 'القلق'], ['surmonter', 'تجاوز'], ['la solitude', 'الوحدة'],
      ['le réconfort', 'المواساة'], ['l’épanouissement', 'التفتح']],
    hook: 'Tout le monde cherche le bonheur, mais personne n’en donne la même définition.'
  },
  {
    id: 'argent', t: 'Argent, pouvoir et modes', ar: 'المال والسلطة والموضة', ico: 'star',
    m: /argent|riche|richesse|marque|dépens|du pouvoir|le pouvoir|au pouvoir|intérêt|achat|mode|chien|animaux|animal|moyens financiers|célébrité/i,
    q: 'L’argent fait-il le bonheur ? Faut-il suivre la mode ? L’amour du pouvoir détruit-il les liens ? Faut-il avoir un animal ?',
    a: { t: 'Utile, s’il reste à sa place', ar: 'مفيد إذا بقي في مكانه', args: [
      { a: 'L’argent assure une vie digne : se nourrir, se soigner, étudier.', ar: 'المال يضمن حياة كريمة: الأكل والعلاج والدراسة.',
        ex: 'Une famille qui économise peut payer les études de ses enfants.' },
      { a: 'Un animal de compagnie apprend la responsabilité et tient compagnie.', ar: 'الحيوان الأليف يعلّم المسؤولية ويؤنس صاحبه.',
        ex: 'S’occuper chaque jour d’un chat apprend à un enfant à être régulier.' },
      { a: 'Suivre la mode permet de s’exprimer et de se sentir bien parmi les autres.', ar: 'اتباع الموضة يسمح بالتعبير عن الذات والشعور بالراحة بين الآخرين.',
        ex: 'Choisir ses vêtements est une façon de montrer sa personnalité.' }
    ] },
    b: { t: 'Les excès qui détruisent', ar: 'الإفراط الذي يدمّر', args: [
      { a: 'La course aux marques pousse les jeunes à exiger ce que leurs parents ne peuvent pas payer.', ar: 'السباق وراء الماركات يدفع الشباب إلى طلب ما لا يقدر عليه آباؤهم.',
        ex: 'Un smartphone dernier cri peut coûter un mois de salaire.' },
      { a: 'L’amour du pouvoir et de l’argent fait oublier les valeurs, même dans la famille.', ar: 'حب السلطة والمال يُنسي القيم حتى داخل الأسرة.',
        ex: 'Des frères se brouillent pour toujours à cause d’un héritage.' },
      { a: 'La valeur d’une fête ou d’un cadeau ne se mesure pas à son prix.', ar: 'قيمة العيد أو الهدية لا تقاس بثمنها.',
        ex: 'Une lettre écrite à la main touche plus qu’un cadeau acheté sans réfléchir.' }
    ] },
    w: [
      { b: 'antigone', t: 'Étéocle et Polynice s’entretuent pour le trône de Thèbes : l’amour du pouvoir détruit la famille.' },
      { b: 'antigone', t: 'Le garde accepte la bague d’Antigone : il pense d’abord à son intérêt et à son avancement.' },
      { b: 'boite', t: 'La perte de son petit capital plonge toute la famille de Sidi Mohammed dans l’inquiétude : l’argent rythme la vie des familles modestes de Fès.' },
      { b: 'boite', t: 'Zineb a un chat, et Sidi Mohammed rêve d’un moineau pour compagnon : les animaux tiennent compagnie aux enfants.' }
    ],
    mots: [['la consommation', 'الاستهلاك'], ['le gaspillage', 'التبذير'], ['le superflu', 'الكماليات'], ['le matérialisme', 'المادية'], ['l’avidité', 'الجشع'],
      ['l’apparence', 'المظهر'], ['vivre selon ses moyens', 'العيش حسب الإمكانيات']],
    hook: '« L’argent ne fait pas le bonheur », dit-on ; pourtant, beaucoup de jeunes semblent penser le contraire.'
  },
  {
    id: 'ecrire', t: 'Écrire, lire et s’exprimer', ar: 'الكتابة والقراءة والتعبير', ico: 'feather',
    m: /écriture|écrivain|écrire|livre|théâtre|lecture|graffiti|cinéma/i,
    q: 'Un livre peut-il changer la société ? Le théâtre est-il encore utile ? Les graffitis sont-ils une forme d’expression acceptable ?',
    a: { t: 'Les mots peuvent changer le monde', ar: 'الكلمات قد تغيّر العالم', args: [
      { a: 'Un livre touche le cœur et fait réfléchir : il peut changer les mentalités.', ar: 'الكتاب يمسّ القلب ويدفع إلى التفكير، وقد يغيّر العقليات.',
        ex: 'Des romans ont fait reculer l’esclavage ou la peine de mort dans l’opinion.' },
      { a: 'Le théâtre réunit les spectateurs et met les grandes questions sous leurs yeux.', ar: 'المسرح يجمع المتفرجين ويضع القضايا الكبرى أمام أعينهم.',
        ex: 'Une pièce jouée au lycée sur le harcèlement fait réfléchir toute la classe.' },
      { a: 'Écrire aide à exprimer ce qu’on ressent et à se libérer d’un poids.', ar: 'الكتابة تساعد على التعبير عن المشاعر والتخلص من ثقلها.',
        ex: 'Tenir un journal intime aide à traverser une période difficile.' }
    ] },
    b: { t: 'Les limites de l’expression', ar: 'حدود التعبير', args: [
      { a: 'Un livre seul ne change pas les lois : il faut aussi des actions et des décisions politiques.', ar: 'الكتاب وحده لا يغيّر القوانين، بل يلزم عمل وقرارات سياسية.',
        ex: 'En France, la peine de mort n’a été abolie qu’en 1981, longtemps après Hugo.' },
      { a: 'Beaucoup de jeunes lisent moins et préfèrent les vidéos courtes.', ar: 'كثير من الشباب يقرؤون أقل ويفضلون الفيديوهات القصيرة.',
        ex: 'Une vidéo de trente secondes remplace souvent la lecture d’un article.' },
      { a: 'S’exprimer ne veut pas dire abîmer : un graffiti sur une table dégrade un bien de tous.', ar: 'التعبير لا يعني التخريب: الكتابة على الطاولة تتلف ملكا مشتركا.',
        ex: 'Un mur peint lors d’un atelier autorisé embellit le lycée ; une table gravée l’abîme.' }
    ] },
    w: [
      { b: 'dernier-jour', t: 'Le condamné écrit pour laisser un témoignage ; Hugo, dans sa préface, veut que ce cri fasse abolir la peine de mort.' },
      { b: 'dernier-jour', t: 'Sur les murs de son cachot, le condamné découvre les noms et les dessins laissés par ceux qui l’ont précédé : des traces pour ne pas disparaître.' },
      { b: 'antigone', t: 'Anouilh reprend une vieille tragédie grecque et la fait jouer à Paris en 1944 : le théâtre parle du présent à travers une histoire ancienne.' },
      { b: 'boite', t: 'Ahmed Sefrioui fait revivre par l’écriture le Fès de son enfance : le livre garde la mémoire d’un monde disparu.' }
    ],
    mots: [['un témoignage', 'شهادة'], ['l’engagement', 'الالتزام'], ['sensibiliser', 'توعية'], ['les mentalités', 'العقليات'], ['un plaidoyer', 'مرافعة'],
      ['la dégradation', 'التخريب'], ['la création', 'الإبداع']],
    hook: 'Victor Hugo l’a montré : une plume peut parfois plus qu’une loi.'
  },
  {
    id: 'ages', t: 'Jeunes et anciens', ar: 'الشباب والكبار', ico: 'clock',
    m: /âgées|âgés|vieux|vieillesse|adultes|grands-parents|générations|idéalistes|anciens/i,
    q: 'Seules les personnes âgées donnent-elles de bons conseils ? Les adultes comprennent-ils les jeunes ? Les jeunes sont-ils plus idéalistes ?',
    a: { t: 'Écouter les anciens', ar: 'الإصغاء إلى الكبار', args: [
      { a: 'Les personnes âgées ont l’expérience : leurs conseils évitent bien des erreurs.', ar: 'للمسنين تجربة، ونصائحهم تجنّب كثيرا من الأخطاء.',
        ex: 'Un grand-père qui a connu des années difficiles sait comment économiser.' },
      { a: 'Elles transmettent l’histoire, les valeurs et les traditions de la famille.', ar: 'إنهم ينقلون تاريخ الأسرة وقيمها وتقاليدها.',
        ex: 'Les récits d’une grand-mère apprennent aux petits-enfants d’où vient leur famille.' },
      { a: 'Respecter les anciens, c’est préparer le respect que l’on recevra plus tard.', ar: 'احترام الكبار تحضير للاحترام الذي سنلقاه لاحقا.',
        ex: 'Les enfants imitent la façon dont leurs parents traitent les grands-parents.' }
    ] },
    b: { t: 'Les jeunes ont aussi raison', ar: 'الشباب على حق أيضا', args: [
      { a: 'Le monde change vite : les jeunes comprennent mieux les nouvelles technologies et les nouveaux métiers.', ar: 'العالم يتغير بسرعة، والشباب أفهم للتكنولوجيا والمهن الجديدة.',
        ex: 'C’est souvent un petit-fils qui apprend à ses grands-parents à faire un appel vidéo.' },
      { a: 'Les jeunes ont l’idéalisme et le courage de dire non à l’injustice.', ar: 'للشباب مثالية وشجاعة لرفض الظلم.',
        ex: 'Des jeunes bénévoles lancent des campagnes contre le gaspillage ou la pollution.' },
      { a: 'Le dialogue entre générations est plus utile que l’opposition.', ar: 'الحوار بين الأجيال أنفع من المواجهة.',
        ex: 'Une famille où l’on discute à table règle mieux ses conflits.' }
    ] },
    w: [
      { b: 'antigone', t: 'Antigone, jeune et idéaliste, s’oppose à Créon, un adulte réaliste qui a accepté les compromis du pouvoir.' },
      { b: 'antigone', t: 'La Nourrice, vieille femme pleine de tendresse, a élevé Antigone et Ismène et veut les protéger.' },
      { b: 'boite', t: 'Dans La Boîte à merveilles, l’enfant écoute les conversations des adultes sans toujours les comprendre, et il s’y ennuie.' }
    ],
    mots: [['l’expérience', 'التجربة'], ['la sagesse', 'الحكمة'], ['la transmission', 'النقل'], ['l’idéalisme', 'المثالية'], ['le fossé des générations', 'فجوة الأجيال'],
      ['l’indulgence', 'التسامح']],
    hook: 'Les jeunes reprochent aux adultes de ne pas les comprendre ; les adultes reprochent aux jeunes de ne pas les écouter.'
  }
];

// the method of the argumentative text, step by step
export const METHOD = [
  { t: 'La thèse', ar: 'الأطروحة', d: 'Une phrase qui répond à la question exacte du sujet : « Je pense que… », « À mon avis… ». Sans thèse claire, pas de point pour la consigne.' },
  { t: 'L’introduction', ar: 'المقدمة', d: 'Trois temps : amener le thème (une phrase générale), poser la question du sujet avec tes mots, annoncer ta position.' },
  { t: 'Le développement', ar: 'العرض', d: 'Deux ou trois paragraphes. Chacun : un connecteur, un argument, une explication, un exemple précis (la vie, l’actualité ou une des trois œuvres).' },
  { t: 'La conclusion', ar: 'الخاتمة', d: 'Rappelle ta position en une phrase, puis ouvre sur une idée plus large ou un conseil.' }
];

// the four traps that cost the most points
export const TRAPS = [
  ['Le hors-sujet', 'Parler du thème sans répondre à la question posée. Vérifie ta thèse avant d’écrire.'],
  ['La rédaction apprise par cœur', 'Un texte récité ne répond presque jamais au sujet exact du jour. Apprends des arguments, pas des textes.'],
  ['L’argument sans exemple', 'Une idée sans exemple ne convainc pas : chaque argument a besoin d’un fait, d’une situation ou d’une œuvre.'],
  ['L’avis qui change', 'Ne dis pas « oui » dans l’introduction et « non » dans la conclusion. Choisis une position et garde-la, même en nuançant.']
];

export function getTheme(id) {
  for (let i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
  return null;
}

// the theme of a writing topic: the one whose words come up the most in it
export function themeOf(sujet) {
  const s = String(sujet || '');
  let best = null, score = 0;
  THEMES.forEach(function (t) {
    const g = new RegExp(t.m.source, 'gi');
    const n = (s.match(g) || []).length * (t.wt || 1);
    if (n > score) { score = n; best = t; }
  });
  return best;
}
