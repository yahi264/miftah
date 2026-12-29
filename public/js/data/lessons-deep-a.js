// Deeper lessons on the works (1/2): La Boîte à merveilles.
// Per lesson id: more steps of the lesson ({title, fr, ar}), open questions ({k, q, r, c, pts}: kind, question, model answer,
// criteria of a good answer, points) and the sources the lesson relies on. Written in our own words: the novel is never quoted,
// passages are referred to by chapter.
export const DEEP_A = {
  auteur: {
    steps: [
      { title: 'Le contexte : Fès sous le Protectorat',
        fr: ['Le Maroc est sous <strong>Protectorat français</strong> de 1912 à 1956. Sefrioui publie La Boîte à merveilles en <strong>1954</strong>, deux ans avant l’indépendance, aux éditions du Seuil à Paris.',
          'Pourtant, le roman se passe dans les années <strong>1920</strong>, dans la médina de Fès, et la présence française y est presque absente : l’auteur choisit de montrer la vie intime d’une famille modeste, ses croyances et ses fêtes, plutôt que la politique.'],
        ar: ['كان المغرب تحت الحماية الفرنسية من 1912 إلى 1956. نشر الصفريوي «صندوق العجائب» سنة 1954 عند دار «لوسوي» بباريس، قبل الاستقلال بسنتين. لكن أحداث الرواية تجري في العشرينيات بمدينة فاس العتيقة، والوجود الفرنسي يكاد يغيب عنها: اختار الكاتب أن يصوّر الحياة الحميمة لأسرة متواضعة ومعتقداتها وأعيادها بدل السياسة.'] },
      { title: 'Écrire en français une culture marocaine',
        fr: ['Sefrioui écrit en français, mais sa langue garde des traces de l’arabe marocain : des mots comme <em>Msid</em>, <em>fqih</em>, <em>Lalla</em>, <em>Sidi</em>, des proverbes, des formules de bénédiction. Il fait connaître au lecteur francophone une culture qu’il ne connaît pas.',
          'C’est un des débats de la littérature maghrébine des années 1950 : témoigner de sa culture (Sefrioui) ou dénoncer la société et la colonisation (Driss Chraïbi, <em>Le Passé simple</em>, 1954).'],
        ar: ['يكتب الصفريوي بالفرنسية، لكن لغته تحتفظ بآثار من الدارجة المغربية: كلمات مثل المسيد والفقيه ولالة وسيدي، وأمثال وأدعية. وهو بذلك يعرّف القارئ الفرنكفوني بثقافة لا يعرفها. وهذا من نقاشات الأدب المغاربي في الخمسينيات: الشهادة على الثقافة (الصفريوي) أو نقد المجتمع والاستعمار (إدريس الشرايبي، «الماضي البسيط»، 1954).'] }
    ],
    open: [
      { k: 'completer', pts: 1, q: 'Complétez : « La Boîte à merveilles est un … écrit par … . Il a été publié en … , pendant la période du … français au Maroc. »',
        r: 'La Boîte à merveilles est un roman autobiographique écrit par Ahmed Sefrioui. Il a été publié en 1954, pendant la période du Protectorat français au Maroc.',
        c: ['roman autobiographique', 'Ahmed Sefrioui', '1954', 'Protectorat'] },
      { k: 'court', pts: 1, q: 'Pourquoi dit-on que l’écriture de Sefrioui est « ethnographique » ? Donnez deux exemples tirés de l’œuvre.',
        r: 'Parce qu’il décrit avec précision les coutumes et la vie quotidienne de Fès : par exemple le hammam où le narrateur va avec sa mère (chapitre 1) et l’école coranique, le Msid.',
        c: ['définit « ethnographique » (description des coutumes d’une société)', 'donne deux exemples réels de l’œuvre', 'phrase complète'] },
      { k: 'court', pts: 1, q: 'Quelle critique certains lecteurs ont-ils faite au roman ? Que peut-on leur répondre ?',
        r: 'On lui a reproché de ne pas parler de la colonisation. On peut répondre que l’auteur a voulu témoigner de la vie traditionnelle vue par un enfant, qui ne voit pas la politique.',
        c: ['la critique : absence de la colonisation', 'une réponse argumentée', 'lien avec le regard de l’enfant'] },
      { k: 'redaction', pts: 2, q: 'En cinq à six lignes, présentez La Boîte à merveilles à un camarade qui ne la connaît pas (auteur, date, genre, sujet, intérêt).',
        r: 'La Boîte à merveilles est un roman autobiographique d’Ahmed Sefrioui, publié en 1954. Le narrateur, Sidi Mohammed, se souvient de ses six ans à Fès, dans la maison Dar Chouafa, entre sa mère Lalla Zoubida, son père et les voisines. Il est souvent seul et se console avec sa boîte pleine d’objets. Le roman fait découvrir les coutumes de Fès et le monde vu par les yeux d’un enfant.',
        c: ['auteur et date', 'genre', 'sujet (narrateur, lieu, personnages)', 'un intérêt de l’œuvre', 'cinq lignes bien construites'] }
    ],
    sources: ['Ahmed Sefrioui, La Boîte à merveilles, Paris, Éditions du Seuil, 1954.', 'Ministère de l’Éducation nationale (Maroc), Orientations pédagogiques et programmes de français du cycle secondaire qualifiant, 2007 : la première année du baccalauréat étudie le roman autobiographique.', 'Jean Déjeux, La Littérature maghrébine de langue française, Sherbrooke, Naaman, 1973 (histoire de cette littérature).']
  },

  autobiographie: {
    steps: [
      { title: 'Pourquoi écrire sur son enfance ?',
        fr: ['On écrit son autobiographie pour plusieurs raisons : <strong>se souvenir</strong> et ne pas oublier, <strong>se comprendre</strong> (comment l’enfant est devenu l’adulte), <strong>témoigner</strong> d’un monde disparu, ou <strong>se justifier</strong>.',
          'Dans La Boîte à merveilles, le narrateur adulte veut retrouver le regard de l’enfant de six ans et faire revivre la Fès traditionnelle des années 1920.'],
        ar: ['نكتب سيرتنا الذاتية لأسباب متعددة: التذكر وعدم النسيان، فهم الذات (كيف صار الطفل راشدا)، الشهادة على عالم اختفى، أو تبرير النفس. في «صندوق العجائب» يريد السارد الراشد استعادة نظرة الطفل ذي الست سنوات وإحياء فاس التقليدية في العشرينيات.'] },
      { title: 'Les deux « je » du récit',
        fr: ['Il y a deux « je » : le <strong>je narrant</strong> (l’adulte qui écrit aujourd’hui) et le <strong>je narré</strong> (l’enfant d’hier). On les distingue par les temps : présent et commentaires pour l’adulte, imparfait et passé simple pour l’enfant.',
          'Quand l’adulte dit qu’il se souvient mal ou qu’il juge son passé, c’est le je narrant qui parle.'],
        ar: ['في الحكي «أنا» مزدوجة: أنا السارد (الراشد الذي يكتب الآن) وأنا المسرود (طفل الأمس). نميّز بينهما بالأزمنة: الحاضر والتعليقات للراشد، والماضي الناقص والماضي البسيط للطفل. حين يقول الراشد إنه لا يتذكر جيدا أو يحكم على ماضيه، فالمتكلم هو أنا السارد.'] }
    ],
    open: [
      { k: 'court', pts: 1, q: 'Expliquez avec vos mots ce qu’est le pacte autobiographique.',
        r: 'C’est l’engagement de l’auteur à raconter sa propre vie de façon vraie : l’auteur, le narrateur et le personnage principal sont la même personne et portent le même nom.',
        c: ['auteur = narrateur = personnage', 'idée d’engagement de vérité', 'phrase complète'] },
      { k: 'relever', pts: 1, q: 'Dans le chapitre 1, donnez deux indices qui montrent que le narrateur est un adulte qui se souvient de son enfance. Justifiez.',
        r: 'Le narrateur parle de son enfance au passé (récit rétrospectif) et il commente ses souvenirs en adulte, en disant qu’il avait six ans à l’époque : c’est un adulte qui regarde en arrière.',
        c: ['deux indices distincts', 'chaque indice justifié', 'vocabulaire : rétrospectif, souvenir'] },
      { k: 'transformer', pts: 1, q: 'Réécrivez cette phrase en faisant parler le narrateur adulte au présent : « J’avais six ans et j’étais souvent seul dans la maison. »',
        r: 'Aujourd’hui, je me souviens que j’avais six ans et que j’étais souvent seul dans la maison.',
        c: ['un verbe de souvenir au présent', 'les temps du passé gardés pour l’enfant', 'phrase correcte'] },
      { k: 'redaction', pts: 2, q: 'Pourquoi, à votre avis, Sefrioui a-t-il choisi un narrateur au nom différent du sien ? Répondez en quatre ou cinq lignes.',
        r: 'En donnant au narrateur le nom de Sidi Mohammed, Sefrioui garde la liberté de choisir, d’arranger et même d’inventer des souvenirs. Il n’a pas à tout dire de sa vie réelle. Le livre devient un roman autobiographique : il mêle le vécu et l’imagination, ce qui le rend plus vivant pour le lecteur.',
        c: ['une position claire', 'l’idée de liberté / de fiction', 'lien avec le genre roman autobiographique', 'quatre lignes cohérentes'] }
    ],
    sources: ['Philippe Lejeune, Le Pacte autobiographique, Paris, Seuil, 1975 (définition de l’autobiographie et du pacte).', 'Philippe Lejeune, L’Autobiographie en France, Paris, Armand Colin, 1971.']
  },

  narrateur: {
    steps: [
      { title: 'Narrateur, auteur, personnage : ne pas confondre',
        fr: ['L’<strong>auteur</strong> est la personne réelle qui écrit le livre (Ahmed Sefrioui). Le <strong>narrateur</strong> est la voix qui raconte dans le texte (Sidi Mohammed adulte). Le <strong>personnage</strong> est celui qui agit dans l’histoire (Sidi Mohammed enfant).',
          'À l’examen, une question fréquente : « Qui raconte ? Est-il présent dans l’histoire ? » Ici, le narrateur est <strong>interne</strong> : il raconte à la 1re personne une histoire dont il est le héros.'],
        ar: ['المؤلف هو الشخص الحقيقي الذي كتب الكتاب (أحمد الصفريوي). السارد هو الصوت الذي يحكي داخل النص (سيدي محمد الراشد). الشخصية هي من يتصرف في القصة (سيدي محمد الطفل). سؤال متكرر في الامتحان: من يحكي؟ هل هو حاضر في القصة؟ هنا السارد داخلي: يحكي بضمير المتكلم قصة هو بطلها.'] },
      { title: 'Comment justifier la focalisation',
        fr: ['Pour justifier une <strong>focalisation interne</strong>, cherche ce que le personnage voit, entend, pense ou ressent (verbes de perception et de sentiment). Pour une <strong>focalisation zéro</strong>, cherche ce qu’un personnage ne peut pas savoir (pensées des autres, futur). Pour une <strong>focalisation externe</strong>, seulement des gestes et des paroles.',
          'Dans La Boîte à merveilles, la focalisation est surtout interne (le regard de l’enfant), avec des passages où l’adulte en sait plus que l’enfant.'],
        ar: ['لتبرير التبئير الداخلي ابحث عما تراه الشخصية أو تسمعه أو تفكر فيه أو تحسه (أفعال الإدراك والشعور). للتبئير الصفر ابحث عما لا يمكن لشخصية أن تعرفه (أفكار الآخرين، المستقبل). للتبئير الخارجي: حركات وأقوال فقط. في «صندوق العجائب» التبئير داخلي غالبا (نظرة الطفل)، مع مقاطع يعرف فيها الراشد أكثر من الطفل.'] }
    ],
    open: [
      { k: 'court', pts: 1, q: 'Quelle différence faites-vous entre l’auteur et le narrateur de La Boîte à merveilles ?',
        r: 'L’auteur est Ahmed Sefrioui, la personne réelle qui a écrit le livre ; le narrateur est Sidi Mohammed, la voix qui raconte ses souvenirs d’enfance dans le roman.',
        c: ['nomme l’auteur', 'nomme le narrateur', 'explique la différence (réel / dans le texte)'] },
      { k: 'transformer', pts: 1, q: 'Réécrivez ce passage en focalisation externe : « Lalla Zoubida, inquiète, pensait à son mari parti au souk ; elle regardait la porte en soupirant. »',
        r: 'Lalla Zoubida regardait la porte en soupirant.',
        c: ['supprime les pensées et les sentiments', 'garde seulement ce qu’on voit', 'phrase correcte'] },
      { k: 'relever', pts: 1, q: 'Imaginez une phrase de votre invention en focalisation interne sur l’enfant, puis soulignez (entre guillemets) le mot qui le prouve.',
        r: 'Exemple : « Je voyais les grandes personnes rire sans comprendre pourquoi » ; le verbe « voyais » et « sans comprendre » montrent qu’on est dans le regard de l’enfant.',
        c: ['une phrase à la 1re personne', 'un verbe de perception ou de sentiment', 'le mot-preuve cité entre guillemets'] },
      { k: 'redaction', pts: 2, q: 'Montrez en quatre ou cinq lignes que le roman mêle deux regards : celui de l’enfant et celui de l’adulte.',
        r: 'Le roman est raconté par un adulte qui se souvient de ses six ans. Souvent, il adopte le regard de l’enfant : il décrit ce qu’il voit, ses peurs et ses rêves, sans tout comprendre du monde des adultes. Mais parfois l’adulte commente et juge ses souvenirs, avec plus de recul. Ce double regard rend le récit à la fois naïf et réfléchi.',
        c: ['le regard de l’enfant expliqué', 'le regard de l’adulte expliqué', 'un exemple de l’œuvre', 'une conclusion'] }
    ],
    sources: ['Gérard Genette, Figures III, Paris, Seuil, 1972 (narrateur et focalisation).', 'Yves Reuter, L’Analyse du récit, Paris, Nathan, 1997.']
  },

  cadre: {
    steps: [
      { title: 'Les lieux de Fès dans le roman',
        fr: ['La maison <strong>Dar Chouafa</strong> (« la maison de la voyante »), où vivent plusieurs familles autour d’un patio ; la <strong>terrasse</strong>, lieu des femmes et des disputes ; le <strong>Msid</strong>, l’école coranique ; le <strong>hammam</strong> ; les <strong>souks</strong> et les sanctuaires comme celui de <strong>Sidi Ali Boughaleb</strong>.',
          'On oppose souvent les lieux <strong>fermés</strong> (maison, Msid) où l’enfant s’ennuie ou a peur, et les lieux <strong>ouverts</strong> (souk, sanctuaire, campagne lors du pèlerinage) qui l’émerveillent.'],
        ar: ['دار الشوافة (بيت العرافة) حيث تسكن أسر عدة حول فناء؛ السطح، فضاء النساء والخصومات؛ المسيد؛ الحمام؛ الأسواق والأضرحة مثل ضريح سيدي علي بوغالب. نقابل غالبا بين الأماكن المغلقة (البيت، المسيد) حيث يحس الطفل بالملل أو الخوف، والأماكن المفتوحة (السوق، الضريح) التي تدهشه.'] },
      { title: 'Le temps : saisons, fêtes et rythme de la vie',
        fr: ['Le récit suit à peu près une année : le printemps, l’été, puis la fête de l’<strong>Achoura</strong>, qui occupe plusieurs chapitres (achats, jouets, tambourins). Le temps est celui des <strong>fêtes religieuses</strong> et des saisons, pas celui des dates précises.',
          'L’époque : les années 1920. Le narrateur adulte écrit plus tard : il y a donc un <strong>écart</strong> d’une trentaine d’années entre le temps de l’histoire et celui de l’écriture.'],
        ar: ['يتتبع الحكي تقريبا سنة كاملة: الربيع ثم الصيف ثم عيد عاشوراء الذي يشغل عدة فصول (المشتريات، اللعب، الطعارج). الزمن هو زمن الأعياد الدينية والفصول، لا زمن التواريخ الدقيقة. الحقبة: العشرينيات، والسارد يكتب لاحقا، فهناك فارق نحو ثلاثين سنة بين زمن القصة وزمن الكتابة.'] }
    ],
    open: [
      { k: 'court', pts: 1, q: 'Citez trois lieux de la ville de Fès présents dans le roman et dites ce qui s’y passe.',
        r: 'Le Msid, où l’enfant apprend le Coran avec le fqih ; le hammam, où il va avec sa mère ; le souk, où il accompagne son père ou sa mère pour les achats.',
        c: ['trois lieux exacts', 'une action pour chacun', 'phrase complète'] },
      { k: 'court', pts: 1, q: 'Opposez un lieu fermé et un lieu ouvert du roman : quels sentiments chacun fait-il naître chez l’enfant ?',
        r: 'La maison Dar Chouafa, lieu fermé, lui donne souvent un sentiment de solitude et d’ennui ; le souk ou le sanctuaire, lieux ouverts, l’émerveillent par leur foule, leurs couleurs et leurs bruits.',
        c: ['un lieu fermé + sentiment', 'un lieu ouvert + sentiment', 'opposition claire'] },
      { k: 'completer', pts: 1, q: 'Complétez : « Les événements se déroulent à … , dans les années … . Le temps du récit suit le rythme des … et des … , comme la fête de … . »',
        r: 'Les événements se déroulent à Fès, dans les années 1920. Le temps du récit suit le rythme des saisons et des fêtes religieuses, comme la fête de l’Achoura.',
        c: ['Fès', 'années 1920', 'saisons / fêtes', 'Achoura'] },
      { k: 'redaction', pts: 2, q: 'En cinq lignes, montrez que le cadre de Fès n’est pas un simple décor mais qu’il fait comprendre la société traditionnelle.',
        r: 'Le cadre de Fès est plus qu’un décor. La maison partagée par plusieurs familles montre la vie collective et les conflits entre voisines. Le Msid et les sanctuaires montrent la place de la religion et des croyances. Les souks et les fêtes comme l’Achoura montrent l’économie et les traditions. Le lieu fait ainsi découvrir toute une société.',
        c: ['idée principale claire', 'au moins deux lieux reliés à un aspect de la société', 'connecteurs', 'conclusion'] }
    ],
    sources: ['Ahmed Sefrioui, La Boîte à merveilles, Seuil, 1954 (les lieux et les fêtes, par chapitre).', 'Roger Le Tourneau, Fès avant le Protectorat, Casablanca, SMLE, 1949 (étude historique de la ville et de ses coutumes).']
  },

  schema: {
    steps: [
      { title: 'Le schéma narratif appliqué aux grands épisodes',
        fr: ['<strong>Situation initiale</strong> : l’enfant vit à Dar Chouafa, souvent seul, entre sa mère et sa boîte à merveilles. <strong>Élément perturbateur</strong> : le père perd son capital au souk. <strong>Péripéties</strong> : le père part travailler aux moissons loin de Fès, la mère et l’enfant vivent dans l’inquiétude, consultent, prient. <strong>Dénouement</strong> : le père revient. <strong>Situation finale</strong> : la famille est réunie, mais l’enfant reste seul avec ses rêves.',
          'Attention : le roman est fait de <strong>souvenirs</strong>, il n’a pas une intrigue serrée. Plusieurs épisodes (le hammam, le Msid, l’Achoura, la maladie de l’enfant) ont chacun leur petit schéma.'],
        ar: ['الوضعية الأولية: يعيش الطفل في دار الشوافة وحيدا غالبا بين أمه وصندوق عجائبه. العنصر المخل: فقدان الأب رأسماله في السوق. الأحداث: سفر الأب للعمل في الحصاد بعيدا عن فاس، وعيش الأم والطفل في القلق والزيارات والدعاء. الحل: عودة الأب. الوضعية النهائية: الأسرة مجتمعة لكن الطفل يبقى وحيدا مع أحلامه. انتبه: الرواية ذكريات، وليس لها حبكة محكمة.'] },
      { title: 'Les forces agissantes (schéma actantiel)',
        fr: ['Le <strong>schéma actantiel</strong> (A. J. Greimas) montre qui veut quoi : un <strong>sujet</strong> cherche un <strong>objet</strong>, aidé par des <strong>adjuvants</strong>, gêné par des <strong>opposants</strong>.',
          'Exemple : sujet = Lalla Zoubida ; objet = le bonheur et le retour de son mari ; adjuvants = Lalla Aïcha, les saints, la foi ; opposants = la pauvreté, la perte du capital, l’absence du père.'],
        ar: ['الخطاطة العاملية (غريماس) تبيّن من يريد ماذا: ذات تبحث عن موضوع، يساعدها مساعدون ويعيقها معارضون. مثال: الذات = لالة زبيدة؛ الموضوع = السعادة وعودة زوجها؛ المساعدون = لالة عائشة والأولياء والإيمان؛ المعارضون = الفقر وضياع الرأسمال وغياب الأب.'] }
    ],
    open: [
      { k: 'completer', pts: 1, q: 'Complétez le schéma : situation initiale : … ; élément perturbateur : … ; dénouement : … .',
        r: 'Situation initiale : l’enfant vit à Dar Chouafa avec ses parents ; élément perturbateur : le père perd son capital au souk ; dénouement : le père revient à la maison après son travail loin de Fès.',
        c: ['situation initiale exacte', 'élément perturbateur exact', 'dénouement exact'] },
      { k: 'court', pts: 1, q: 'Pourquoi le père doit-il quitter Fès ? Quelles conséquences ce départ a-t-il pour la mère et l’enfant ?',
        r: 'Il a perdu son capital : il part travailler aux moissons pour gagner de l’argent. La mère et l’enfant restent seuls, inquiets et pauvres ; ils cherchent du réconfort chez les voisines et les saints.',
        c: ['la cause du départ', 'au moins une conséquence', 'phrase complète'] },
      { k: 'relever', pts: 1, q: 'Pour un épisode de votre choix (le hammam, le Msid ou l’Achoura), donnez sa situation initiale et son élément perturbateur.',
        r: 'Exemple (chapitre 1, le hammam) : situation initiale : l’enfant accompagne sa mère au bain ; élément perturbateur : il prend peur au milieu de la foule, de la vapeur et du bruit.',
        c: ['épisode identifié par son chapitre', 'deux étapes du schéma', 'fidèle à l’œuvre'] },
      { k: 'redaction', pts: 2, q: 'Faites le schéma actantiel de l’enfant narrateur (sujet, objet, adjuvants, opposants) et expliquez-le en quatre lignes.',
        r: 'Sujet : Sidi Mohammed ; objet : échapper à la solitude et trouver le bonheur ; adjuvants : sa boîte à merveilles, sa mère, Zineb comme compagne de jeu, les fêtes ; opposants : la solitude, la peur, la maladie, les disputes des adultes. L’enfant cherche du réconfort dans ses objets et ses rêves pour supporter un monde d’adultes qu’il ne comprend pas toujours.',
        c: ['quatre cases remplies', 'éléments justes', 'explication cohérente'] }
    ],
    sources: ['Paul Larivaille, « L’analyse (morpho)logique du récit », revue Poétique n° 19, 1974 (schéma quinaire).', 'Algirdas Julien Greimas, Sémantique structurale, Paris, Larousse, 1966 (schéma actantiel).']
  },

  personnages: {
    steps: [
      { title: 'Les portraits principaux',
        fr: ['<strong>Sidi Mohammed</strong> : enfant de six ans, fils unique, solitaire, rêveur, sensible, souvent malade ; sa boîte lui sert de refuge. <strong>Lalla Zoubida</strong> : sa mère, bavarde, émotive, croyante, aimante, qui se plaint de sa santé et de ses voisines. <strong>Abdeslem</strong> : le père, tisserand (artisan de haïks), travailleur, calme, généreux, croyant.',
          'Autour d’eux : <strong>Lalla Aïcha</strong>, amie de la mère ; <strong>Driss el Aouad</strong> et <strong>Rahma</strong>, voisins ; <strong>Fatma Bziouya</strong> ; la <strong>Chouafa</strong>, la voyante qui donne son nom à la maison ; le <strong>fqih</strong> du Msid ; Zineb, la fille de Rahma.'],
        ar: ['سيدي محمد: طفل في السادسة، وحيد أبويه، منعزل، حالم، حساس، كثير المرض؛ صندوقه ملجؤه. لالة زبيدة: أمه، كثيرة الكلام، عاطفية، مؤمنة، محبة، تشكو صحتها وجاراتها. عبد السلام: الأب، نسّاج (صانع حايك)، مجتهد، هادئ، كريم، مؤمن. حولهم: لالة عائشة صديقة الأم، إدريس العواد ورحمة الجيران، فاطمة البزيوية، الفقيه، وزينب ابنة رحمة.'] },
      { title: 'Faire un portrait à l’examen',
        fr: ['Un portrait complet a deux faces : le <strong>portrait physique</strong> (apparence, vêtements, gestes) et le <strong>portrait moral</strong> (caractère, sentiments, valeurs). Pour une réponse notée, donne un trait + un fait de l’œuvre qui le prouve.',
          'Vocabulaire utile : solitaire, rêveur, timide, curieux, superstitieux, bavard, querelleur, pieux, généreux, travailleur, résigné.'],
        ar: ['للصورة الكاملة وجهان: الصورة الجسدية (المظهر، اللباس، الحركات) والصورة المعنوية (الطباع، المشاعر، القيم). في الجواب المنقط: صفة + حدث من المؤلَّف يثبتها. مفردات مفيدة: منعزل، حالم، خجول، فضولي، مؤمن بالخرافات، ثرثار، مشاكس، تقي، كريم، مجتهد، مستسلم.'] }
    ],
    open: [
      { k: 'court', pts: 1, q: 'Donnez deux traits de caractère du narrateur enfant et justifiez chacun par un fait de l’œuvre.',
        r: 'Il est solitaire : il passe de longs moments seul avec sa boîte à merveilles. Il est rêveur : il imagine des histoires et des mondes merveilleux à partir de ses petits objets.',
        c: ['deux traits justes', 'un fait pour chacun', 'phrases complètes'] },
      { k: 'court', pts: 1, q: 'Quel est le métier du père ? Qu’arrive-t-il à son capital et comment réagit-il ?',
        r: 'Il est tisserand, il fabrique des haïks. Il perd tout son capital au souk ; il garde son calme et sa foi, puis part travailler loin de Fès pour gagner de quoi vivre.',
        c: ['métier exact', 'la perte du capital', 'sa réaction'] },
      { k: 'transformer', pts: 1, q: 'Transformez ce portrait moral en portrait physique et moral, en ajoutant deux détails physiques : « Lalla Zoubida est une femme bavarde et émotive. »',
        r: 'Lalla Zoubida est une femme jeune, au visage pâle et fatigué, souvent drapée dans son haïk ; elle est bavarde et émotive.',
        c: ['deux détails physiques plausibles', 'traits moraux gardés', 'phrase correcte'] },
      { k: 'redaction', pts: 2, q: 'Faites en cinq lignes le portrait de Lalla Zoubida (physique et moral), en vous appuyant sur l’œuvre.',
        r: 'Lalla Zoubida est la mère du narrateur. Elle est souvent fatiguée et se plaint de sa santé. Bavarde, elle aime raconter ses malheurs et se dispute parfois avec ses voisines, mais elle a bon cœur. Très croyante, elle se confie aux saints et aux voyants quand elle est inquiète. Elle aime profondément son mari et son fils.',
        c: ['traits physiques', 'traits moraux', 'faits de l’œuvre', 'cinq lignes cohérentes'] }
    ],
    sources: ['Ahmed Sefrioui, La Boîte à merveilles, Seuil, 1954.', 'Vincent Jouve, L’Effet-personnage dans le roman, Paris, PUF, 1992.']
  },

  temps: {
    steps: [
      { title: 'Premier plan et arrière-plan',
        fr: ['Le <strong>passé simple</strong> raconte les actions du premier plan : elles font avancer l’histoire (soudain, ma mère se leva). L’<strong>imparfait</strong> décrit l’arrière-plan : le décor, les habitudes, les sentiments (la maison était silencieuse, je jouais chaque jour).',
          'Le <strong>présent</strong> sert au narrateur adulte qui commente (je me souviens), ou à une vérité générale. Le <strong>plus-que-parfait</strong> marque une action antérieure à une autre au passé.'],
        ar: ['الماضي البسيط يحكي أحداث الواجهة التي تُقدّم القصة. الماضي الناقص يصف الخلفية: الديكور والعادات والمشاعر. الحاضر للسارد الراشد الذي يعلّق أو لحقيقة عامة. الماضي الأسبق لحدث وقع قبل حدث آخر في الماضي.'] },
      { title: 'Les retours en arrière et les anticipations',
        fr: ['Le récit n’est pas toujours dans l’ordre : un <strong>retour en arrière</strong> (analepse) raconte un événement plus ancien ; une <strong>anticipation</strong> (prolepse) annonce un événement futur (« plus tard, je comprendrais… »).',
          'Le rythme varie aussi : une <strong>scène</strong> (dialogue) dure autant que l’action, un <strong>sommaire</strong> résume des jours en une phrase, une <strong>ellipse</strong> saute une période.'],
        ar: ['الحكي ليس دائما متسلسلا: الاسترجاع يحكي حدثا أقدم، والاستباق يعلن حدثا مستقبليا. ويتغير الإيقاع: المشهد (الحوار) يساوي زمن الحدث، والخلاصة تختصر أياما في جملة، والحذف يقفز على فترة.'] }
    ],
    open: [
      { k: 'transformer', pts: 1, q: 'Mettez les verbes au temps qui convient (imparfait ou passé simple) : « La maison (être) calme. Tout à coup, Lalla Zoubida (pousser) un cri. »',
        r: 'La maison était calme. Tout à coup, Lalla Zoubida poussa un cri.',
        c: ['« était » (imparfait de description)', '« poussa » (passé simple d’action soudaine)', 'orthographe des verbes'] },
      { k: 'court', pts: 1, q: 'Quelle est la valeur de l’imparfait dans : « Chaque matin, j’allais au Msid avec ma planchette » ?',
        r: 'C’est un imparfait d’habitude : il montre une action répétée chaque matin.',
        c: ['valeur exacte : habitude / répétition', 'indice « chaque matin »'] },
      { k: 'completer', pts: 1, q: 'Complétez avec le bon terme (scène, sommaire, ellipse) : « Les semaines passèrent sans nouvelles » est un … ; un long dialogue entre deux voisines est une … ; « Deux mois plus tard » marque une … .',
        r: 'un sommaire ; une scène ; une ellipse.',
        c: ['sommaire', 'scène', 'ellipse'] },
      { k: 'redaction', pts: 2, q: 'Écrivez quatre lignes sur un souvenir de votre enfance en utilisant l’imparfait pour le décor et le passé simple pour l’action.',
        r: 'Exemple : C’était un soir d’hiver. Il pleuvait et la maison sentait le pain chaud. Je jouais près de la fenêtre. Soudain, mon père entra avec un petit chat dans les bras.',
        c: ['imparfait pour le décor', 'passé simple pour l’action', 'verbes bien conjugués', 'quatre lignes'] }
    ],
    sources: ['Harald Weinrich, Le Temps, Paris, Seuil, 1973 (premier plan et arrière-plan).', 'Gérard Genette, Figures III, Seuil, 1972 (ordre et rythme du récit).']
  },

  ecriture: {
    steps: [
      { title: 'Le merveilleux dans le quotidien',
        fr: ['Le titre annonce le <strong>merveilleux</strong> : la boîte de l’enfant contient de petits objets sans valeur (boutons, clous, perles…) qui deviennent, dans son imagination, des trésors. Sefrioui transforme le quotidien en monde magique.',
          'Ce merveilleux se mêle au <strong>réalisme</strong> des descriptions (la maison, les métiers, la pauvreté) : on parle d’un réalisme poétique.'],
        ar: ['العنوان يعلن العجيب: صندوق الطفل يحوي أشياء صغيرة بلا قيمة (أزرار، مسامير، خرز…) تصير في خياله كنوزا. يحوّل الصفريوي اليومي إلى عالم سحري. ويمتزج هذا العجيب بواقعية الوصف (البيت، الحرف، الفقر): إنها واقعية شاعرية.'] },
      { title: 'Les registres à reconnaître',
        fr: ['Le registre <strong>pathétique</strong> (la tristesse de la mère quand le père part), le registre <strong>comique</strong> (les disputes des voisines sur la terrasse), le registre <strong>merveilleux</strong> (les rêves de l’enfant), le registre <strong>réaliste</strong> (la vie au souk).',
          'Pour justifier un registre : nomme-le, cite deux indices (vocabulaire, ponctuation, situation) et dis l’effet sur le lecteur.'],
        ar: ['السجل المأساوي (حزن الأم عند سفر الأب)، السجل الهزلي (خصومات الجارات فوق السطح)، السجل العجيب (أحلام الطفل)، السجل الواقعي (الحياة في السوق). لتبرير سجل: سمّه، واذكر مؤشرين (المعجم، الترقيم، الموقف)، وبيّن أثره على القارئ.'] }
    ],
    open: [
      { k: 'court', pts: 1, q: 'Expliquez le titre La Boîte à merveilles.',
        r: 'C’est la boîte où l’enfant garde de petits objets sans valeur ; grâce à son imagination, ils deviennent des merveilles qui le consolent de sa solitude. Le titre annonce aussi le regard émerveillé de l’enfant sur Fès.',
        c: ['l’objet réel (la boîte et ses objets)', 'son rôle (consoler, faire rêver)', 'le sens symbolique'] },
      { k: 'court', pts: 1, q: 'Quel registre domine dans l’épisode des disputes entre voisines ? Justifiez par deux indices.',
        r: 'Le registre comique : les insultes exagérées et les gestes excessifs des voisines font sourire le lecteur ; la situation est plus drôle que grave.',
        c: ['registre comique', 'deux indices', 'effet sur le lecteur'] },
      { k: 'transformer', pts: 1, q: 'Réécrivez cette phrase neutre au registre pathétique : « Le père est parti. La mère est restée seule. »',
        r: 'Le père s’en est allé à l’aube, et la pauvre mère, les yeux pleins de larmes, est restée seule dans la maison silencieuse.',
        c: ['vocabulaire de la tristesse', 'adjectifs ou images', 'phrase correcte'] },
      { k: 'redaction', pts: 2, q: 'Décrivez en cinq lignes un objet de votre enfance qui était pour vous « une merveille ». Mêlez description réaliste et imagination.',
        r: 'Exemple : J’avais une vieille clé rouillée trouvée chez ma grand-mère. Elle était lourde et tordue. Pour moi, elle ouvrait un palais caché sous la mer…',
        c: ['description précise de l’objet', 'part d’imagination', 'cohérence', 'langue correcte'] }
    ],
    sources: ['Ahmed Sefrioui, La Boîte à merveilles, Seuil, 1954.', 'Alain Viala (dir.), Le Dictionnaire du littéraire, Paris, PUF, 2002 (registres).']
  },

  'boite-valeurs': {
    steps: [
      { title: 'Les valeurs à citer à l’examen',
        fr: ['<strong>La solidarité</strong> : les voisines s’entraident dans le malheur, Lalla Aïcha soutient la mère. <strong>La foi et la patience</strong> : la famille accepte l’épreuve et garde espoir. <strong>Le travail</strong> : le père part gagner sa vie dignement. <strong>L’amour familial</strong> : la mère et le père aiment leur fils.',
          'Ces valeurs servent souvent d’<strong>exemples</strong> dans la production écrite (solidarité entre voisins, rôle des parents, place de l’enfant).'],
        ar: ['التضامن: الجارات يتعاونّ في المصائب، ولالة عائشة تساند الأم. الإيمان والصبر: الأسرة تتقبل المحنة وتحافظ على الأمل. العمل: الأب يسافر ليكسب عيشه بكرامة. الحب الأسري: الأبوان يحبان ابنهما. وهذه القيم تصلح أمثلة في الإنشاء (تضامن الجيران، دور الآباء، مكانة الطفل).'] },
      { title: 'Ce que le roman fait réfléchir',
        fr: ['Le roman fait aussi réfléchir à des réalités dures : la <strong>condition de la femme</strong> (enfermée dans la maison, dépendante du mari), la <strong>pauvreté</strong>, l’<strong>école traditionnelle</strong> sévère (le fqih et ses punitions), la place des <strong>superstitions</strong> (voyants, amulettes).',
          'À l’examen, quand on te demande ton avis, donne une position nuancée : le roman montre ces réalités sans forcément les juger.'],
        ar: ['تدعو الرواية أيضا إلى التفكير في وقائع قاسية: وضعية المرأة (محبوسة في البيت، تابعة للزوج)، الفقر، التعليم التقليدي الصارم (الفقيه وعقوباته)، ومكانة الخرافات (العرافون، التمائم). في الامتحان، عند طلب رأيك، قدّم موقفا متوازنا: الرواية تصوّر هذه الوقائع دون أن تحكم عليها بالضرورة.'] }
    ],
    open: [
      { k: 'court', pts: 1, q: 'Citez deux valeurs présentes dans La Boîte à merveilles et illustrez chacune par un épisode.',
        r: 'La solidarité : les voisines et Lalla Aïcha soutiennent Lalla Zoubida quand son mari est parti. La patience dans l’épreuve : après la perte du capital, la famille garde sa foi et espère le retour du père.',
        c: ['deux valeurs', 'un épisode réel pour chacune', 'phrases complètes'] },
      { k: 'court', pts: 1, q: 'Que pensez-vous de l’école du Msid telle que la décrit le roman ? Donnez votre avis et un argument.',
        r: 'À mon avis, elle apprenait la discipline et la mémoire, mais elle était trop sévère : les punitions du fqih faisaient peur aux enfants, alors qu’on apprend mieux dans la confiance.',
        c: ['avis clair', 'un argument', 'lien avec l’œuvre'] },
      { k: 'redaction', pts: 3, q: 'La solidarité entre voisins existe-t-elle encore aujourd’hui ? Répondez en six à huit lignes, avec un exemple de l’œuvre et un exemple de la vie actuelle.',
        r: 'À mon avis, la solidarité entre voisins existe encore, mais elle a changé. Dans La Boîte à merveilles, les familles de Dar Chouafa partagent tout : quand Lalla Zoubida est en difficulté, Lalla Aïcha la soutient. Aujourd’hui, dans les immeubles des grandes villes, on se connaît moins. Pourtant, dans les quartiers populaires et pendant les crises, comme après un séisme, les voisins s’aident encore. La solidarité reste donc vivante, même si elle est moins quotidienne.',
        c: ['thèse claire', 'exemple de l’œuvre', 'exemple actuel', 'connecteurs', 'conclusion'] }
    ],
    sources: ['Ahmed Sefrioui, La Boîte à merveilles, Seuil, 1954.', 'Ministère de l’Éducation nationale (Maroc), Orientations pédagogiques… cycle secondaire qualifiant, 2007 : les valeurs comme axe de lecture des œuvres.']
  }
};
