// Course lessons following the 1BAC French programme (module 1: La Boîte à merveilles,
// language tools and writing). Written for Miftah; examples are our own sentences, not quotes from the novel.

export const MODULES = [
  { id: 'boite', ico: 'box', color: '#1d4e89', title: 'Module 1 · La Boîte à merveilles', sub: 'Le roman autobiographique', available: true },
  { id: 'langue', ico: 'type', color: '#d9643a', title: 'Outils de la langue', sub: 'Grammaire, lexique, figures de style', available: true },
  { id: 'ecrit', ico: 'pen', color: '#23845a', title: 'Production écrite', sub: 'Écrire un récit, argumenter', available: true },
  { id: 'antigone', ico: 'mask', color: '#5b3f8c', title: 'Module 2 · Antigone', sub: 'Le théâtre tragique', available: true },
  { id: 'dernier-jour', ico: 'scale', color: '#7a2e2e', title: 'Module 3 · Le Dernier Jour d’un condamné', sub: 'Le roman à thèse', available: true }
];

export const LESSONS = [
  // ---------------------------------------------------------------- MODULE 1
  {
    id: 'auteur', module: 'boite', ico: 'feather', title: 'L’auteur et la littérature maghrébine', titleAr: 'المؤلف والأدب المغاربي',
    objectifs: ['Connaître la vie et les œuvres d’Ahmed Sefrioui.', 'Situer La Boîte à merveilles dans la littérature maghrébine d’expression française.'],
    steps: [
      { title: 'Ahmed Sefrioui (1915–2004)',
        fr: ['Ahmed Sefrioui est né à <strong>Fès</strong> en 1915. Il est l’un des premiers écrivains marocains à écrire en français. Il a travaillé dans le domaine de la culture et du tourisme.',
          'Ses œuvres principales : <strong>Le Chapelet d’ambre</strong> (1949, recueil de nouvelles), <strong>La Boîte à merveilles</strong> (1954, roman) et <strong>La Maison de servitude</strong> (1973).'],
        ar: ['وُلد أحمد الصفريوي بفاس سنة 1915. وهو من أوائل الكتاب المغاربة الذين كتبوا بالفرنسية. اشتغل في مجال الثقافة والسياحة. من أهم أعماله: «سبحة العنبر» (1949)، «صندوق العجائب» (1954)، و«دار العبودية» (1973).'] },
      { title: 'La littérature maghrébine d’expression française',
        fr: ['Dans les années 1950, des écrivains du Maghreb (Maroc, Algérie, Tunisie) commencent à écrire des romans en français. Ils racontent souvent leur <strong>enfance</strong> et la <strong>société traditionnelle</strong>.',
          'Exemples : Mouloud Feraoun, <em>Le Fils du pauvre</em> (1950) ; Mohammed Dib, <em>La Grande Maison</em> (1952) ; Driss Chraïbi, <em>Le Passé simple</em> (1954) ; Albert Memmi, <em>La Statue de sel</em> (1953).'],
        ar: ['في الخمسينيات، بدأ كتاب من المغرب العربي يكتبون روايات بالفرنسية، يحكون فيها غالبا عن طفولتهم وعن المجتمع التقليدي. من أمثلتهم: مولود فرعون، محمد ديب، إدريس الشرايبي، ألبير ميمي.'] },
      { title: 'Une œuvre « ethnographique »',
        fr: ['Sefrioui décrit avec précision la vie quotidienne de Fès : le hammam, le Msid, les fêtes, les souks, les croyances. C’est pourquoi on parle d’une écriture <strong>ethnographique</strong>.',
          'Certains critiques lui ont reproché de ne pas parler de la colonisation ; d’autres saluent son témoignage précieux sur une culture traditionnelle.'],
        ar: ['يصف الصفريوي بدقة الحياة اليومية في فاس: الحمام، المسيد، الأعياد، الأسواق، المعتقدات. لذلك نتحدث عن كتابة <strong>إثنوغرافية</strong>. وقد انتقده بعضهم لعدم حديثه عن الاستعمار، بينما يرى آخرون في روايته شهادة ثمينة على ثقافة تقليدية.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Complétez : l’auteur de La Boîte à merveilles est … ; l’œuvre a été publiée en … .', '<strong>R :</strong> L’auteur de La Boîte à merveilles est Ahmed Sefrioui ; l’œuvre a été publiée en 1954.'] },
    retenir: ['Ahmed Sefrioui, né à Fès en 1915, mort en 2004.', 'La Boîte à merveilles : roman publié en 1954.', 'Littérature maghrébine d’expression française : années 1950, thèmes de l’enfance et de la tradition.'],
    quiz: [
      { q: 'En quelle année La Boîte à merveilles a-t-elle été publiée ?', o: ['1949', '1954', '1973'], a: 1, why: '1954. Le Chapelet d’ambre date de 1949.' },
      { q: 'Dans quelle ville est né Ahmed Sefrioui ?', o: ['Rabat', 'Marrakech', 'Fès'], a: 2, why: 'Il est né à Fès, la ville où se passe le roman.' },
      { q: 'Que signifie « écriture ethnographique » ?', o: ['Une écriture poétique', 'Une description précise des coutumes d’une société', 'Une écriture de science-fiction'], a: 1, why: 'L’ethnographie décrit les coutumes et la vie d’un peuple.' }
    ]
  },
  {
    id: 'autobiographie', module: 'boite', ico: 'user', title: 'L’autobiographie et le roman autobiographique', titleAr: 'السيرة الذاتية والرواية السير ذاتية',
    objectifs: ['Définir l’autobiographie et le pacte autobiographique.', 'Comprendre pourquoi La Boîte à merveilles est un roman autobiographique.'],
    steps: [
      { title: 'Définition', def: 'L’<strong>autobiographie</strong> est le récit, en prose, qu’une personne réelle fait de sa propre vie, en regardant vers le passé.',
        fr: ['Dans une autobiographie, l’<strong>auteur</strong>, le <strong>narrateur</strong> et le <strong>personnage principal</strong> sont la même personne. C’est le <strong>pacte autobiographique</strong> (Philippe Lejeune) : l’auteur promet de dire la vérité sur sa vie.'],
        ar: ['السيرة الذاتية حكي نثري يرويه شخص حقيقي عن حياته الخاصة بالعودة إلى الماضي. فيها يكون المؤلف والسارد والشخصية الرئيسية شخصا واحدا: هذا هو «الميثاق السير ذاتي» (فيليب لوجون).'] },
      { title: 'Les indices d’un récit autobiographique',
        fr: ['• le pronom « <strong>je</strong> » ;<br>• un récit <strong>rétrospectif</strong> (on raconte le passé) ;<br>• des <strong>souvenirs</strong> d’enfance ;<br>• des passages où le narrateur adulte <strong>commente</strong> son passé.'],
        ar: ['• ضمير المتكلم «أنا»؛<br>• حكي استرجاعي؛<br>• ذكريات الطفولة؛<br>• مقاطع يعلّق فيها السارد الراشد على ماضيه.'] },
      { title: 'Pourquoi « roman » autobiographique ?',
        fr: ['Le narrateur s’appelle <strong>Sidi Mohammed</strong>, pas Ahmed Sefrioui : les noms ne sont pas identiques, donc le pacte n’est pas complet. L’auteur s’inspire de sa propre enfance à Fès, mais il <strong>romance</strong> et organise ses souvenirs. C’est un <strong>roman autobiographique</strong> : un mélange de vécu et de fiction.'],
        ar: ['اسم السارد «سيدي محمد» وليس أحمد الصفريوي، فالميثاق غير مكتمل. يستلهم الكاتب طفولته في فاس، لكنه يُعيد تشكيل ذكرياته روائيا. لذلك هي <strong>رواية سير ذاتية</strong>: مزيج من الواقع والخيال.'] }
    ],
    exemple: { title: 'Appliquer à l’œuvre', fr: ['Dès le premier chapitre, un adulte dit « je » et se souvient de ses six ans à Fès : c’est un récit rétrospectif à la 1re personne, typique de l’autobiographie.'] },
    retenir: ['Autobiographie = auteur = narrateur = personnage (pacte autobiographique).', 'La Boîte à merveilles = roman autobiographique (souvenirs + fiction).', 'Indices : « je », récit rétrospectif, souvenirs, commentaires de l’adulte.'],
    quiz: [
      { q: 'Qui a défini le « pacte autobiographique » ?', o: ['Victor Hugo', 'Philippe Lejeune', 'Jean Anouilh'], a: 1, why: 'C’est le critique Philippe Lejeune.' },
      { q: 'Pourquoi La Boîte à merveilles n’est-elle pas une autobiographie au sens strict ?', o: ['Elle est écrite au « il »', 'Le narrateur ne porte pas le nom de l’auteur', 'Elle se passe au futur'], a: 1, why: 'Le narrateur s’appelle Sidi Mohammed, pas Ahmed Sefrioui.' },
      { q: 'Un récit « rétrospectif » raconte…', o: ['le futur', 'le passé', 'un rêve'], a: 1, why: 'Rétrospectif = qui regarde vers le passé.' }
    ]
  },
  {
    id: 'narrateur', module: 'boite', ico: 'eye', title: 'Le narrateur et la focalisation', titleAr: 'السارد ووجهة النظر',
    objectifs: ['Identifier le narrateur du roman.', 'Distinguer les trois focalisations.', 'Comprendre le double regard enfant / adulte.'],
    steps: [
      { title: 'Le narrateur', fr: ['Le narrateur est celui qui raconte l’histoire. Ici, c’est un <strong>narrateur-personnage</strong> : Sidi Mohammed raconte sa propre histoire à la 1re personne.'],
        ar: ['السارد هو من يحكي القصة. هنا السارد شخصية في الحكاية: سيدي محمد يحكي قصته بضمير المتكلم.'] },
      { title: 'Les trois focalisations (points de vue)',
        fr: ['• <strong>Focalisation zéro</strong> : le narrateur sait tout (pensées de tous les personnages, passé, avenir).<br>• <strong>Focalisation interne</strong> : on voit l’histoire à travers les yeux et les pensées d’<em>un</em> personnage.<br>• <strong>Focalisation externe</strong> : le narrateur décrit de l’extérieur, comme une caméra, sans entrer dans les pensées.'],
        ar: ['• التبئير الصفري: السارد يعرف كل شيء.<br>• التبئير الداخلي: نرى الأحداث بعيون شخصية واحدة وأفكارها.<br>• التبئير الخارجي: السارد يصف من الخارج كالكاميرا.'] },
      { title: 'Le double regard',
        fr: ['La Boîte à merveilles est surtout en <strong>focalisation interne</strong> : on découvre le monde avec les yeux d’un enfant de six ans (peurs, émerveillement, incompréhension des adultes).',
          'Mais parfois, c’est l’<strong>adulte</strong> qui parle : il commente, il explique, il exprime sa nostalgie. On parle de <strong>double regard</strong> : le « je » enfant (personnage) et le « je » adulte (narrateur).'],
        ar: ['الرواية غالبا بتبئير داخلي: نكتشف العالم بعيون طفل في السادسة. لكن أحيانا يتكلم الراشد فيعلّق ويشرح ويعبّر عن حنينه. هذا هو «الرؤية المزدوجة»: «أنا» الطفل و«أنا» الراشد.'] }
    ],
    exemple: { title: 'Exemple (phrases écrites pour la leçon)', fr: ['« Les adultes parlaient de choses que je ne comprenais pas. » → regard de l’<strong>enfant</strong> (focalisation interne).', '« Aujourd’hui, je mesure combien cette solitude m’a marqué. » → commentaire de l’<strong>adulte</strong> (présent d’énonciation).'] },
    retenir: ['Narrateur-personnage, récit à la 1re personne.', 'Focalisation interne dominante : le regard de l’enfant.', 'Double regard : l’enfant qui vit / l’adulte qui se souvient.'],
    quiz: [
      { q: 'Quelle focalisation domine dans le roman ?', o: ['Zéro', 'Interne', 'Externe'], a: 1, why: 'On voit tout à travers les yeux de l’enfant.' },
      { q: 'En focalisation zéro, le narrateur…', o: ['sait tout', 'ne voit que l’extérieur', 'ne connaît qu’un personnage'], a: 0, why: 'C’est le narrateur omniscient.' },
      { q: 'Le « double regard », c’est…', o: ['deux narrateurs différents', 'le regard de l’enfant et celui de l’adulte', 'deux histoires parallèles'], a: 1, why: 'Le même « je », enfant et adulte.' }
    ]
  },
  {
    id: 'cadre', module: 'boite', ico: 'map', title: 'Le cadre spatio-temporel', titleAr: 'الإطار الزماني والمكاني',
    objectifs: ['Identifier les lieux et le temps du récit.', 'Opposer espaces fermés et espaces ouverts.'],
    steps: [
      { title: 'L’espace', fr: ['L’histoire se passe à <strong>Fès</strong>, dans la <strong>médina</strong> (la vieille ville).',
          '• <strong>Espaces fermés</strong> : Dar Chouafa, le Msid, le hammam, le sanctuaire, la maison de Lalla Aïcha. Ils sont liés à la solitude, à la famille, à la religion.<br>• <strong>Espaces ouverts</strong> : les rues, les souks, la kissaria. Ils sont liés à la découverte, à la fête et à l’animation.'],
        ar: ['تدور الأحداث في فاس، في المدينة القديمة. فضاءات مغلقة: دار الشوافة، المسيد، الحمام، الضريح... مرتبطة بالوحدة والأسرة والدين. فضاءات مفتوحة: الأزقة، الأسواق، القيسارية... مرتبطة بالاكتشاف والفرح والحركة.'] },
      { title: 'Le temps', fr: ['L’histoire se situe dans les <strong>années 1920</strong>, à l’époque du Protectorat. Le récit couvre environ <strong>une année</strong> de la vie de l’enfant.',
          'Le temps est marqué par les <strong>fêtes</strong> (l’Achoura), les <strong>saisons</strong> (la chaleur de l’été, la moisson) et les rythmes religieux (le Msid, les prières).'],
        ar: ['تقع الأحداث في عشرينيات القرن العشرين، زمن الحماية. ويغطي الحكي حوالي سنة من حياة الطفل. يتحدد الزمن بالأعياد (عاشوراء) والفصول (حر الصيف، موسم الحصاد) والإيقاع الديني.'] }
    ],
    exemple: { title: 'Question type', fr: ['<strong>Q :</strong> Relevez deux lieux fermés de l’œuvre et dites ce qu’ils représentent pour l’enfant.', '<strong>R :</strong> Dar Chouafa et le Msid : ce sont des lieux clos où l’enfant se sent seul et surveillé.'] },
    retenir: ['Lieu : la médina de Fès.', 'Époque : années 1920 ; durée : environ un an.', 'Espaces fermés (solitude) / espaces ouverts (découverte, fête).'],
    quiz: [
      { q: 'Dans quelle partie de Fès se déroule l’histoire ?', o: ['La ville nouvelle', 'La médina', 'La campagne'], a: 1, why: 'Dans la médina, la vieille ville.' },
      { q: 'Lequel est un espace ouvert ?', o: ['Le Msid', 'Le hammam', 'La kissaria'], a: 2, why: 'La kissaria est un marché, lieu animé et ouvert.' },
      { q: 'Combien de temps environ couvre le récit ?', o: ['Une journée', 'Une année', 'Dix ans'], a: 1, why: 'Environ une année de la vie de l’enfant.' }
    ]
  },
  {
    id: 'schema', module: 'boite', ico: 'route', title: 'Le schéma narratif', titleAr: 'الخطاطة السردية',
    objectifs: ['Connaître les cinq étapes du schéma narratif.', 'Appliquer le schéma à La Boîte à merveilles.'],
    steps: [
      { title: 'Les cinq étapes', fr: ['1. <strong>Situation initiale</strong> : la vie avant le problème.<br>2. <strong>Élément perturbateur</strong> : l’événement qui change tout.<br>3. <strong>Péripéties</strong> : les actions et événements qui suivent.<br>4. <strong>Élément de résolution</strong> : ce qui règle le problème.<br>5. <strong>Situation finale</strong> : la nouvelle situation.'],
        ar: ['1. الوضعية البدئية 2. العنصر المخلّ 3. الأحداث 4. عنصر الحل 5. الوضعية النهائية.'] },
      { title: 'Dans La Boîte à merveilles', fr: ['Les huit premiers chapitres décrivent surtout la vie quotidienne. La véritable intrigue commence avec la <strong>ruine du père</strong> et se termine avec son <strong>retour</strong>.'],
        ar: ['الفصول الثمانية الأولى تصف الحياة اليومية. والعقدة الحقيقية تبدأ بإفلاس الأب وتنتهي بعودته.'] }
    ],
    schema: [
      ['Situation initiale', 'Ch. I–VIII : la vie de l’enfant solitaire à Dar Chouafa.'],
      ['Élément perturbateur', 'Ch. IX : le père perd tout son capital.'],
      ['Péripéties', 'Ch. IX–XI : départ du père, attente, visite au voyant, messager, nouvelles.'],
      ['Résolution', 'Ch. XII : le père revient.'],
      ['Situation finale', 'La vie reprend ; l’enfant retrouve sa solitude et sa boîte.']
    ],
    exemple: { title: 'Question type', fr: ['<strong>Q :</strong> Quel est l’élément perturbateur du récit ?', '<strong>R :</strong> L’élément perturbateur est la ruine du père, qui perd tout son capital et doit partir travailler loin de Fès.'] },
    retenir: ['5 étapes : SI, EP, péripéties, résolution, SF.', 'EP = ruine du père (IX) ; résolution = retour du père (XII).'],
    quiz: [
      { q: 'Quel est l’élément perturbateur ?', o: ['La disparition de Zineb', 'La ruine du père', 'La fête de l’Achoura'], a: 1, why: 'Tout bascule quand le père perd son capital.' },
      { q: 'Quel événement constitue la résolution ?', o: ['Le retour du père', 'Le divorce de Moulay Larbi', 'L’achat des bracelets'], a: 0, why: 'Le retour du père règle la situation.' }
    ]
  },
  {
    id: 'personnages', module: 'boite', ico: 'users', title: 'Les personnages et le portrait', titleAr: 'الشخصيات ورسم الصورة',
    objectifs: ['Classer les personnages.', 'Distinguer portrait physique et portrait moral.'],
    steps: [
      { title: 'Classer les personnages', fr: ['• <strong>Principaux</strong> : Sidi Mohammed, Lalla Zoubida, Sidi Abdeslam.<br>• <strong>Secondaires</strong> : Lalla Aïcha, Moulay Larbi, Rahma, Driss El Aouad, Zineb, Fatma Bziouya.<br>• <strong>Figurants</strong> : le fqih, la Chouafa, Si El Arafi, Salama, le coiffeur…',
          'Le monde du roman est surtout <strong>féminin</strong> : l’enfant passe ses journées avec sa mère et les voisines.'],
        ar: ['شخصيات رئيسية: سيدي محمد، لالة زبيدة، سيدي عبد السلام. ثانوية: لالة عائشة، مولاي العربي، رحمة، إدريس العواد، زينب، فاطمة البزيوية. عابرة: الفقيه، الشوافة، سي العرافي، سلامة... وعالم الرواية نسائي في الغالب.'] },
      { title: 'Le portrait', fr: ['• <strong>Portrait physique</strong> : apparence (visage, corps, vêtements).<br>• <strong>Portrait moral</strong> : caractère, qualités, défauts, sentiments.',
          'Exemple : Lalla Zoubida est <em>pieuse, bavarde, superstitieuse, aimante</em> (portrait moral).'],
        ar: ['الوصف الخارجي: المظهر. الوصف الداخلي (المعنوي): الطباع والصفات والمشاعر. مثال: لالة زبيدة متدينة، كثيرة الكلام، تؤمن بالخرافات، حنونة.'] }
    ],
    exemple: { title: 'Question type', fr: ['<strong>Q :</strong> Faites le portrait moral du père.', '<strong>R :</strong> Sidi Abdeslam est un homme travailleur, calme, généreux et courageux : ruiné, il part travailler loin pour nourrir sa famille.'] },
    retenir: ['Personnages principaux / secondaires / figurants.', 'Portrait physique (apparence) ≠ portrait moral (caractère).'],
    quiz: [
      { q: '« Il est généreux et calme » est un portrait…', o: ['physique', 'moral'], a: 1, why: 'Il décrit le caractère.' },
      { q: 'Lequel est un personnage principal ?', o: ['Salama', 'Lalla Zoubida', 'Le fqih'], a: 1, why: 'La mère est au cœur du récit.' }
    ]
  },
  {
    id: 'temps', module: 'boite', ico: 'hourglass', title: 'Les temps du récit', titleAr: 'أزمنة الحكي',
    objectifs: ['Reconnaître les temps du récit et leur valeur.'],
    steps: [
      { title: 'Les temps et leurs valeurs', fr: ['• <strong>Passé simple</strong> : actions ponctuelles, de premier plan. <em>Ex. : Mon père partit un matin.</em><br>• <strong>Imparfait</strong> : description, habitude, arrière-plan. <em>Ex. : Chaque jour, j’allais au Msid.</em><br>• <strong>Plus-que-parfait</strong> : action antérieure. <em>Ex. : Il avait perdu son capital.</em><br>• <strong>Présent d’énonciation</strong> : le narrateur adulte parle au moment où il écrit. <em>Ex. : Je me souviens encore de cette lampe.</em>'],
        ar: ['الماضي البسيط: أحداث محددة رئيسية. الماضي الناقص: الوصف والعادة. الماضي الأسبق: حدث سابق. الحاضر: زمن السارد الراشد وهو يكتب.'] }
    ],
    exemple: { title: 'Exercice corrigé', fr: ['« Chaque vendredi, ma mère <strong>allait</strong> au hammam. Ce jour-là, elle <strong>rencontra</strong> Lalla Aïcha. »', '« allait » : imparfait d’habitude ; « rencontra » : passé simple, action ponctuelle.'] },
    retenir: ['Passé simple = action ; imparfait = description/habitude.', 'Présent = voix de l’adulte qui se souvient.'],
    quiz: [
      { q: '« Chaque jour, je jouais avec ma boîte » : quelle valeur de l’imparfait ?', o: ['Action ponctuelle', 'Habitude', 'Futur'], a: 1, why: '« Chaque jour » indique l’habitude.' },
      { q: 'Quel temps exprime une action antérieure à une autre action passée ?', o: ['Le plus-que-parfait', 'Le présent', 'Le futur simple'], a: 0, why: 'Ex. : il avait perdu son capital (avant de partir).' }
    ]
  },
  {
    id: 'ecriture', module: 'boite', ico: 'palette', title: 'Récit, description et registres', titleAr: 'السرد والوصف والسجلات',
    objectifs: ['Distinguer récit, description et dialogue.', 'Reconnaître les registres lyrique, réaliste et ethnographique.'],
    steps: [
      { title: 'Récit, description, dialogue', fr: ['• Le <strong>récit</strong> fait avancer l’action (verbes d’action, passé simple).<br>• La <strong>description</strong> arrête l’action pour montrer un lieu, un personnage (imparfait, adjectifs).<br>• Le <strong>dialogue</strong> rapporte les paroles des personnages.'],
        ar: ['السرد يحرك الأحداث، الوصف يوقفها ليصوّر مكانا أو شخصية، الحوار ينقل كلام الشخصيات.'] },
      { title: 'Les registres', fr: ['• <strong>Lyrique</strong> : expression des sentiments (nostalgie, tristesse, joie). <br>• <strong>Réaliste</strong> : description fidèle de la vie quotidienne.<br>• <strong>Ethnographique</strong> : description des coutumes (Achoura, hammam, funérailles).',
          'Sefrioui emploie aussi des <strong>mots arabes</strong> (Msid, fqih, djellaba, kissaria) pour rendre la couleur locale.'],
        ar: ['الغنائي: التعبير عن المشاعر. الواقعي: وصف الحياة اليومية بدقة. الإثنوغرافي: وصف العادات. ويستعمل الكاتب كلمات عربية لإضفاء طابع محلي.'] }
    ],
    exemple: { title: 'Question type', fr: ['<strong>Q :</strong> Relevez un mot d’origine arabe et expliquez pourquoi l’auteur l’utilise.', '<strong>R :</strong> « Msid » : l’auteur garde le mot arabe pour rendre fidèlement la réalité marocaine (couleur locale).'] },
    retenir: ['Récit = action ; description = pause ; dialogue = paroles.', 'Registres : lyrique, réaliste, ethnographique.', 'Mots arabes = couleur locale.'],
    quiz: [
      { q: 'L’expression de la nostalgie relève du registre…', o: ['lyrique', 'comique', 'épique'], a: 0, why: 'Le lyrisme exprime les sentiments.' },
      { q: 'Pourquoi l’auteur emploie-t-il des mots comme « Msid » ?', o: ['Par erreur', 'Pour la couleur locale', 'Pour faire rire'], a: 1, why: 'Ils rendent fidèlement la culture marocaine.' }
    ]
  },

  // ---------------------------------------------------------------- LANGUE
  {
    id: 'discours', module: 'langue', ico: 'message', title: 'Le discours rapporté', titleAr: 'الخطاب المنقول',
    objectifs: ['Passer du discours direct au discours indirect.'],
    steps: [
      { title: 'Direct et indirect', fr: ['• <strong>Discours direct</strong> : les paroles exactes, avec deux points et guillemets. <em>Ma mère dit : « Je vais au hammam. »</em><br>• <strong>Discours indirect</strong> : les paroles intégrées dans une subordonnée. <em>Ma mère dit qu’elle va au hammam.</em>'],
        ar: ['الخطاب المباشر: الكلام كما قيل بين مزدوجتين. الخطاب غير المباشر: الكلام مدمج في جملة تابعة.'] },
      { title: 'Les transformations', fr: ['• Pronoms : je → il/elle ; nous → ils/elles.<br>• Si le verbe introducteur est au passé : présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel.<br>• Indicateurs : aujourd’hui → ce jour-là ; demain → le lendemain ; ici → là.'],
        ar: ['تتغير الضمائر والأزمنة (إذا كان الفعل الممهد في الماضي) وظروف الزمان والمكان.'] }
    ],
    exemple: { title: 'Exercice corrigé', fr: ['Direct : Le père annonça : « Je partirai demain. »', 'Indirect : Le père annonça qu’il partirait le lendemain.'] },
    retenir: ['Direct = paroles exactes « … ».', 'Indirect = que/si + changements de pronoms, temps, indicateurs.'],
    quiz: [
      { q: 'Transformez : Elle dit : « Je suis fatiguée. »', o: ['Elle dit qu’elle est fatiguée.', 'Elle dit qu’elle était fatiguée.', 'Elle dit que je suis fatiguée.'], a: 0, why: 'Verbe introducteur au présent : le temps ne change pas.' },
      { q: 'Au discours indirect au passé, « demain » devient…', o: ['hier', 'le lendemain', 'aujourd’hui'], a: 1, why: 'demain → le lendemain.' }
    ]
  },
  {
    id: 'lexique', module: 'langue', ico: 'type', title: 'Champ lexical, synonymes, antonymes', titleAr: 'الحقل المعجمي، المرادفات، الأضداد',
    objectifs: ['Relever un champ lexical.', 'Utiliser synonymes et antonymes.'],
    steps: [
      { title: 'Le champ lexical', def: 'Un <strong>champ lexical</strong> est l’ensemble des mots d’un texte qui se rapportent à une même idée.',
        fr: ['Exemple, champ lexical de la fête : <em>Achoura, chants, tambour, habits neufs, joie</em>.'],
        ar: ['الحقل المعجمي مجموعة كلمات في النص مرتبطة بفكرة واحدة.'] },
      { title: 'Synonymes et antonymes', fr: ['• <strong>Synonymes</strong> : mots de sens proche (triste / morose).<br>• <strong>Antonymes</strong> : mots de sens contraire (solitude / compagnie).'],
        ar: ['المرادفات: كلمات متقاربة المعنى. الأضداد: كلمات متعاكسة المعنى.'] }
    ],
    exemple: { title: 'Question type', fr: ['<strong>Q :</strong> Donnez un synonyme de « voyante ».', '<strong>R :</strong> « devineresse » ou « cartomancienne ».'] },
    retenir: ['Champ lexical = mots autour d’une même idée.', 'Synonyme = même sens ; antonyme = sens contraire.'],
    quiz: [
      { q: 'Quel mot n’appartient pas au champ lexical de la religion ?', o: ['prière', 'sanctuaire', 'babouches'], a: 2, why: 'Les babouches sont des chaussures.' },
      { q: 'Un antonyme de « joie » est…', o: ['bonheur', 'tristesse', 'fête'], a: 1, why: 'Tristesse = contraire de joie.' }
    ]
  },
  {
    id: 'cause', module: 'langue', ico: 'link', title: 'La cause et la conséquence', titleAr: 'السبب والنتيجة',
    objectifs: ['Exprimer la cause et la conséquence (utile pour argumenter).'],
    steps: [
      { title: 'Exprimer la cause', fr: ['<strong>parce que, car, puisque, comme, en effet, à cause de, grâce à</strong>.', '<em>Le père part parce qu’il a perdu son capital.</em>'],
        ar: ['أدوات السبب: لأن، بما أن، بسبب، بفضل...'] },
      { title: 'Exprimer la conséquence', fr: ['<strong>donc, alors, c’est pourquoi, par conséquent, si bien que, tellement… que</strong>.', '<em>Le père a perdu son capital, c’est pourquoi il part travailler.</em>'],
        ar: ['أدوات النتيجة: إذن، لذلك، وبالتالي، لدرجة أن...'] }
    ],
    exemple: { title: 'Exercice corrigé', fr: ['Reliez : « L’enfant est seul. Il joue avec sa boîte. »', '→ <em>Comme l’enfant est seul, il joue avec sa boîte.</em> (cause) / <em>L’enfant est seul, donc il joue avec sa boîte.</em> (conséquence)'] },
    retenir: ['Cause : parce que, car, puisque, comme, à cause de.', 'Conséquence : donc, c’est pourquoi, par conséquent, si bien que.'],
    quiz: [
      { q: '« c’est pourquoi » exprime…', o: ['la cause', 'la conséquence', 'l’opposition'], a: 1, why: 'Il introduit le résultat.' },
      { q: '« grâce à » exprime une cause…', o: ['positive', 'négative'], a: 0, why: '« à cause de » est plutôt négatif, « grâce à » positif.' }
    ]
  },

  // ---------------------------------------------------------------- PRODUCTION ÉCRITE
  {
    id: 'recit-auto', module: 'ecrit', ico: 'note', title: 'Écrire un souvenir d’enfance', titleAr: 'كتابة ذكرى من الطفولة',
    objectifs: ['Rédiger un récit autobiographique court.'],
    steps: [
      { title: 'La méthode', fr: ['1. Choisis <strong>un</strong> souvenir précis (une fête, une peur, une rencontre).<br>2. Écris à la <strong>1re personne</strong>, aux temps du passé (imparfait + passé simple).<br>3. Situe le souvenir : <strong>où ? quand ? avec qui ?</strong><br>4. Décris tes <strong>sensations</strong> (bruits, odeurs, couleurs) et tes <strong>sentiments</strong>.<br>5. Termine par un commentaire de l’adulte que tu es devenu (au présent).'],
        ar: ['اختر ذكرى واحدة، اكتب بضمير المتكلم وبأزمنة الماضي، حدّد المكان والزمان والأشخاص، صف الأحاسيس والمشاعر، واختم بتعليق من الحاضر.'] }
    ],
    exemple: { title: 'Exemple de souvenir (écrit pour la leçon)', fr: ['J’avais sept ans. Ce matin d’Aïd, ma grand-mère m’avait réveillé avant le soleil. La maison sentait le msemen chaud et la menthe. Je mis ma djellaba neuve, trop longue pour moi, et je courus montrer mes babouches aux voisins. Aujourd’hui encore, quand je sens l’odeur de la menthe, je revois ce matin de bonheur.'] },
    retenir: ['1re personne + passé.', 'Lieu, moment, personnes.', 'Sensations + sentiments + commentaire final au présent.'],
    quiz: [
      { q: 'Quels temps utilise-t-on surtout pour raconter un souvenir ?', o: ['Futur et conditionnel', 'Imparfait et passé simple', 'Impératif'], a: 1, why: 'Ce sont les temps du récit au passé.' }
    ]
  },
  {
    id: 'argumenter', module: 'ecrit', ico: 'scale', title: 'Le texte argumentatif', titleAr: 'النص الحجاجي',
    objectifs: ['Distinguer thèse, argument et exemple.', 'Construire un plan.'],
    steps: [
      { title: 'Les notions', fr: ['• <strong>Thèse</strong> : l’opinion défendue.<br>• <strong>Argument</strong> : la raison qui prouve la thèse.<br>• <strong>Exemple</strong> : un fait précis qui illustre l’argument (du roman ou de la vie).'],
        ar: ['الأطروحة: الرأي المدافع عنه. الحجة: الدليل. المثال: واقعة محددة توضح الحجة.'] },
      { title: 'Le plan', fr: ['<strong>Introduction</strong> (présenter, poser la question, annoncer) → <strong>Développement</strong> (2 ou 3 paragraphes : un argument + un exemple chacun ; on peut présenter l’avis opposé puis le sien) → <strong>Conclusion</strong> (bilan + ouverture).'],
        ar: ['مقدمة ← عرض (فقرتان أو ثلاث، حجة ومثال في كل فقرة) ← خاتمة.'] }
    ],
    exemple: { title: 'Exemple de paragraphe', fr: ['<em>D’abord</em>, la solitude développe l’imagination (argument). <em>En effet</em>, un enfant seul invente ses propres jeux. <em>Par exemple</em>, Sidi Mohammed transforme de simples boutons en trésors magiques (exemple).'] },
    retenir: ['Thèse / argument / exemple.', 'Introduction, développement, conclusion.', 'Connecteurs logiques indispensables.'],
    quiz: [
      { q: '« Par exemple, Sidi Mohammed transforme des boutons en trésors » est…', o: ['une thèse', 'un argument', 'un exemple'], a: 2, why: 'C’est un fait précis qui illustre.' }
    ]
  },
  // ---------------------------------------------------------------- MODULE 3 · Le Dernier Jour d’un condamné
  {
    id: 'dj-hugo', module: 'dernier-jour', ico: 'feather', title: 'Victor Hugo et le romantisme', titleAr: 'فيكتور هوغو والرومانسية',
    objectifs: ['Connaître la vie et les grandes œuvres de Victor Hugo.', 'Situer Le Dernier Jour d’un condamné dans le romantisme et dans le combat de Hugo.'],
    steps: [
      { title: 'Victor Hugo (1802–1885)',
        fr: ['Victor Hugo est né à <strong>Besançon</strong> en 1802 et mort à Paris en 1885. Poète, romancier et dramaturge, il est le plus grand écrivain du <strong>XIXe siècle</strong> en France.',
          'Ses œuvres les plus connues : <strong>Hernani</strong> (1830, théâtre), <strong>Notre-Dame de Paris</strong> (1831), <strong>Les Contemplations</strong> (1856, poésie) et <strong>Les Misérables</strong> (1862).'],
        ar: ['وُلد فيكتور هوغو في بيزانسون سنة 1802 وتوفي في باريس سنة 1885. شاعر وروائي وكاتب مسرحي، وهو أعظم كتاب فرنسا في القرن التاسع عشر. من أشهر أعماله: «هرناني» (1830، مسرح)، «أحدب نوتردام» (1831)، «التأملات» (1856، شعر) و«البؤساء» (1862).'] },
      { title: 'Un écrivain engagé',
        fr: ['Hugo défend toute sa vie les pauvres, l’école pour tous et la liberté. Opposé au coup d’État de Napoléon III, il vit <strong>en exil</strong> de 1851 à 1870, à Jersey puis à Guernesey.',
          'Jeune, il a vu des exécutions et les préparatifs de la guillotine sur la place de Grève. Il combat la peine de mort dans <strong>Le Dernier Jour d’un condamné</strong> (1829), puis dans <strong>Claude Gueux</strong> (1834) et dans ses discours.'],
        ar: ['دافع هوغو طوال حياته عن الفقراء وعن التعليم للجميع وعن الحرية. عارض انقلاب نابليون الثالث فعاش في المنفى من 1851 إلى 1870. شاهد في شبابه عمليات إعدام وتحضير المقصلة في ساحة غريف، فحارب عقوبة الإعدام في «اليوم الأخير لمحكوم بالإعدام» (1829) ثم في «كلود غو» (1834) وفي خطبه.'] },
      { title: 'Le romantisme', def: 'Le <strong>romantisme</strong> est un mouvement littéraire du début du XIXe siècle qui met au premier plan les sentiments, le « moi » et la liberté.',
        fr: ['Les écrivains romantiques expriment leurs émotions (tristesse, angoisse, passion), refusent les règles trop strictes et veulent jouer un rôle dans la société. Hugo en est le chef de file.',
          'Dans Le Dernier Jour, on retrouve le romantisme : un « je » qui dit ses angoisses, des émotions fortes, et un écrivain qui se bat pour une cause.'],
        ar: ['الرومانسية حركة أدبية في بداية القرن التاسع عشر تجعل المشاعر و«الأنا» والحرية في المقام الأول. يعبر الكتاب الرومانسيون عن عواطفهم ويرفضون القواعد الصارمة ويريدون أن يكون لهم دور في المجتمع. وهوغو زعيمهم. وفي الرواية نجد ذلك: «أنا» يعبر عن قلقه، ومشاعر قوية، وكاتب يناضل من أجل قضية.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Recopiez et complétez : Le Dernier Jour d’un condamné a été écrit par … en … ; c’est un … .', '<strong>R :</strong> Le Dernier Jour d’un condamné a été écrit par Victor Hugo en 1829 ; c’est un roman à thèse (sous forme de journal) du XIXe siècle.'] },
    retenir: ['Victor Hugo : 1802 (Besançon) – 1885 (Paris), XIXe siècle.', 'Le Dernier Jour d’un condamné : 1829, contre la peine de mort.', 'Romantisme : sentiments, « moi », liberté, engagement.'],
    quiz: [
      { q: 'En quelle année Le Dernier Jour d’un condamné a-t-il été publié ?', o: ['1802', '1829', '1862'], a: 1, why: '1829. Hugo est né en 1802, Les Misérables datent de 1862.' },
      { q: 'Où Hugo a-t-il vécu pendant son exil ?', o: ['À Jersey et Guernesey', 'À Rome', 'À Alger'], a: 0, why: 'Il vit dans les îles anglo-normandes, à Jersey puis à Guernesey, de 1851 à 1870.' },
      { q: 'Le romantisme met surtout en avant…', o: ['les règles et la raison', 'les sentiments et le « moi »', 'la science'], a: 1, why: 'Les romantiques expriment leurs émotions et leur « moi ».' }
    ]
  },
  {
    id: 'dj-these', module: 'dernier-jour', ico: 'scale', title: 'Le roman à thèse et la préface de 1832', titleAr: 'رواية الأطروحة ومقدمة 1832',
    objectifs: ['Définir le roman à thèse.', 'Comprendre pourquoi le condamné n’a ni nom ni crime connu.'],
    steps: [
      { title: 'Définition', def: 'Un <strong>roman à thèse</strong> est un roman qui défend une idée (une thèse) : l’histoire sert d’argument pour convaincre le lecteur.',
        fr: ['La thèse de Hugo : <strong>la peine de mort doit être abolie</strong>. Au lieu d’écrire un essai, il fait vivre au lecteur, heure par heure, les souffrances d’un condamné.',
          'Le lecteur ne lit pas des arguments abstraits : il ressent la peur, l’attente et le désespoir. C’est une argumentation <strong>indirecte</strong>, par l’émotion.'],
        ar: ['رواية الأطروحة رواية تدافع عن فكرة، فتكون القصة حجة لإقناع القارئ. أطروحة هوغو: يجب إلغاء عقوبة الإعدام. بدل أن يكتب مقالة، يجعل القارئ يعيش ساعة بساعة آلام محكوم بالإعدام. إنها حجاج غير مباشر، عن طريق العاطفة.'] },
      { title: 'Un condamné anonyme',
        fr: ['On ne connaît ni le <strong>nom</strong> du narrateur ni son <strong>crime</strong> exact. Hugo l’a voulu : ce condamné représente <strong>tous les condamnés</strong>, coupables ou non.',
          'Ainsi le lecteur ne juge pas le crime : il voit seulement un homme qui va mourir. La question devient : a-t-on le droit de tuer un homme, quel qu’il soit ?'],
        ar: ['لا نعرف اسم السارد ولا جريمته بالضبط. أراد هوغو ذلك: هذا المحكوم يمثل كل المحكومين، مذنبين كانوا أم أبرياء. وهكذا لا يحكم القارئ على الجريمة، بل يرى فقط إنسانا سيموت. فيصبح السؤال: هل يحق لنا قتل إنسان، أيا كان؟'] },
      { title: 'Les préfaces',
        fr: ['En 1829, le livre paraît <strong>sans nom d’auteur</strong>, comme un vrai journal retrouvé. Quelques semaines plus tard, Hugo ajoute <strong>« Une comédie à propos d’une tragédie »</strong>, où des bourgeois se moquent du livre.',
          'En <strong>1832</strong>, il signe une longue <strong>préface</strong> où il dit clairement que son livre est un plaidoyer pour l’abolition de la peine de mort. La France l’abolira en <strong>1981</strong>.'],
        ar: ['سنة 1829 صدر الكتاب دون اسم المؤلف، كأنه يوميات حقيقية عُثر عليها. بعد أسابيع أضاف هوغو «ملهاة بشأن مأساة» يسخر فيها برجوازيون من الكتاب. وفي سنة 1832 وقّع مقدمة طويلة يصرح فيها بأن كتابه مرافعة من أجل إلغاء عقوبة الإعدام. وقد ألغتها فرنسا سنة 1981.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Pourquoi Victor Hugo n’a-t-il pas donné de nom à son personnage ?', '<strong>R :</strong> Pour qu’il représente tous les condamnés à mort : le lecteur ne juge pas son crime, il voit un homme qui souffre, et réfléchit à la peine de mort elle-même.'] },
    retenir: ['Roman à thèse : une histoire qui défend une idée.', 'Thèse de Hugo : abolir la peine de mort.', 'Condamné anonyme = tous les condamnés.', 'Préface de 1832 ; abolition en France en 1981.'],
    quiz: [
      { q: 'Qu’est-ce qu’un roman à thèse ?', o: ['Un roman d’aventures', 'Un roman qui défend une idée', 'Un roman écrit à l’université'], a: 1, why: 'Le roman à thèse défend une idée : ici, l’abolition de la peine de mort.' },
      { q: 'Pourquoi le condamné n’a-t-il pas de nom ?', o: ['Hugo l’a oublié', 'Pour représenter tous les condamnés', 'Parce qu’il est étranger'], a: 1, why: 'Anonyme, il représente tous les condamnés à mort.' },
      { q: 'En quelle année Hugo a-t-il signé la grande préface du livre ?', o: ['1829', '1832', '1981'], a: 1, why: 'En 1832. La France a aboli la peine de mort en 1981.' }
    ]
  },
  {
    id: 'dj-journal', module: 'dernier-jour', ico: 'note', title: 'Le journal et le monologue intérieur', titleAr: 'اليوميات والمونولوج الداخلي',
    objectifs: ['Reconnaître la forme du journal intime.', 'Identifier le narrateur, la focalisation interne et le monologue intérieur.'],
    steps: [
      { title: 'Un journal écrit heure par heure',
        fr: ['Le roman se présente comme le <strong>journal</strong> d’un condamné : il écrit sur des feuilles, dans sa cellule, ce qu’il vit et ce qu’il ressent. Au chapitre 6, il explique pourquoi il écrit : pour se distraire de ses angoisses et pour donner une leçon à ceux qui condamnent.',
          'Indices du journal : le <strong>présent</strong> d’énonciation, les indications d’heures (« Il est dix heures », « Quatre heures »), un récit en courts chapitres, parfois interrompu (des pages sont perdues au chapitre 47).'],
        ar: ['تقدم الرواية نفسها كيوميات محكوم بالإعدام: يكتب في زنزانته ما يعيشه ويشعر به. في الفصل السادس يشرح لماذا يكتب: ليتسلى عن قلقه وليعطي درسا لمن يحكمون بالإعدام. من علامات اليوميات: الحاضر، وذكر الساعات («إنها العاشرة»، «الرابعة»)، وفصول قصيرة، وأوراق مفقودة في الفصل 47.'] },
      { title: 'Narrateur et focalisation',
        fr: ['Le narrateur est le <strong>personnage principal</strong> : il dit « je ». C’est un narrateur-personnage.',
          'La <strong>focalisation est interne</strong> : on ne voit le monde qu’à travers ses yeux et ses pensées. On ne sait que ce qu’il sait, et l’on ne connaît des autres (le prêtre, le gendarme, le friauche) que ce qu’il en voit.'],
        ar: ['السارد هو الشخصية الرئيسية ويقول «أنا»: سارد مشارك. ووجهة النظر داخلية: لا نرى العالم إلا من خلال عينيه وأفكاره، ولا نعرف إلا ما يعرفه، ولا نعرف عن الآخرين (القس، الدركي، الفرياش) إلا ما يراه منهم.'] },
      { title: 'Le monologue intérieur', def: 'Le <strong>monologue intérieur</strong> reproduit les pensées d’un personnage telles qu’elles lui viennent, sans ordre logique.',
        fr: ['Le condamné passe d’une idée à l’autre : souvenirs (Pepa, son enfance), questions angoissées, rêve d’évasion, prière, colère. Les phrases sont souvent <strong>exclamatives</strong> et <strong>interrogatives</strong>.',
          'Exemple : « Oh ! est-il bien vrai que je vais mourir avant la fin du jour ? » (chapitre 26).'],
        ar: ['المونولوج الداخلي ينقل أفكار الشخصية كما تأتيها دون ترتيب منطقي. ينتقل المحكوم من فكرة إلى أخرى: ذكريات (بيبا، طفولته)، أسئلة قلقة، حلم بالهروب، صلاة، غضب. والجمل غالبا تعجبية واستفهامية.'] }
    ],
    exemple: { title: 'Appliquer à l’œuvre', fr: ['« Il est dix heures. Ô ma pauvre petite fille ! encore six heures, et je serai mort ! » : l’heure (journal), le « je » (narrateur-personnage), l’exclamation et la pensée angoissée (monologue intérieur).'] },
    retenir: ['Forme : journal, au présent, avec les heures.', 'Narrateur-personnage, « je », focalisation interne.', 'Monologue intérieur : pensées en désordre, exclamations, questions.'],
    quiz: [
      { q: 'Quel est le type de focalisation dans le roman ?', o: ['Zéro (narrateur qui sait tout)', 'Interne', 'Externe'], a: 1, why: 'On voit tout à travers le regard et les pensées du condamné.' },
      { q: 'Quel indice montre que le roman est un journal ?', o: ['Les indications d’heures', 'Les dialogues au théâtre', 'Le passé simple seulement'], a: 0, why: 'Le narrateur note les heures : « Il est dix heures », « Quatre heures ».' },
      { q: 'Le monologue intérieur reproduit…', o: ['un dialogue entre deux personnages', 'les pensées d’un personnage', 'la description d’un lieu'], a: 1, why: 'Il reproduit les pensées du personnage telles qu’elles viennent.' }
    ]
  },
  {
    id: 'dj-structure', module: 'dernier-jour', ico: 'map', title: 'Lieux, temps et structure : vers la mort', titleAr: 'الأمكنة والزمن والبنية: نحو الموت',
    objectifs: ['Connaître les trois lieux du roman.', 'Comprendre le rythme du temps : un compte à rebours.'],
    steps: [
      { title: 'Trois lieux, trois étapes',
        fr: ['<strong>Bicêtre</strong> (chapitres 1 à 21) : la prison où le condamné attend pendant six semaines, avec les autres détenus et les forçats.',
          '<strong>La Conciergerie</strong> (chapitres 22 à 47) : la prison du Palais de Justice, à Paris, où il passe le dernier jour. <strong>L’Hôtel de Ville</strong> (chapitres 48 et 49) : la dernière chambre, au bord de la <strong>place de Grève</strong> où se dresse la guillotine.',
          'Chaque lieu le rapproche de l’échafaud : l’espace se resserre comme un piège.'],
        ar: ['بيسيتر (الفصول 1 إلى 21): السجن الذي ينتظر فيه المحكوم ستة أسابيع. الكونسييرجري (الفصول 22 إلى 47): سجن قصر العدالة في باريس حيث يقضي اليوم الأخير. دار البلدية (الفصلان 48 و49): الغرفة الأخيرة قرب ساحة غريف حيث تنتصب المقصلة. كل مكان يقربه من المقصلة.'] },
      { title: 'Le temps : un compte à rebours',
        fr: ['Les six semaines de Bicêtre passent en quelques chapitres. Puis le <strong>dernier jour</strong> occupe presque tout le livre, de <strong>six heures du matin</strong> (chapitre 18) à <strong>quatre heures</strong> de l’après-midi (chapitre 49).',
          'Plus la mort approche, plus le récit <strong>ralentit</strong> et plus les heures sont notées : 10 h, 11 h, 1 h, 1 h 15, 3 h… Le lecteur partage l’angoisse de l’attente.'],
        ar: ['تمر الأسابيع الستة في بيسيتر في فصول قليلة، ثم يحتل اليوم الأخير معظم الكتاب، من السادسة صباحا (الفصل 18) إلى الرابعة بعد الظهر (الفصل 49). كلما اقترب الموت تباطأ الحكي وكثر ذكر الساعات، فيشارك القارئ قلق الانتظار.'] },
      { title: 'Une fin ouverte… et fermée',
        fr: ['Le dernier mot du roman est <strong>« QUATRE HEURES. »</strong> : l’heure de l’exécution. Le journal s’arrête quand la vie s’arrête. On ne lit pas la mort, on la devine dans le silence de la page.'],
        ar: ['آخر كلمة في الرواية «الساعة الرابعة»: ساعة الإعدام. تتوقف اليوميات حين تتوقف الحياة. لا نقرأ الموت، بل نخمنه في صمت الصفحة.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Situez le chapitre 30 (le prêtre) dans l’œuvre.', '<strong>R :</strong> Nous sommes à la Conciergerie, le jour de l’exécution, après l’arrivée de Bicêtre et la rencontre du friauche ; le narrateur reçoit le prêtre, avant d’être conduit à l’Hôtel de Ville.'] },
    retenir: ['Bicêtre (1–21) → Conciergerie (22–47) → Hôtel de Ville (48–49), près de la place de Grève.', 'Le dernier jour : de 6 h à 16 h.', 'Le récit ralentit : compte à rebours.', 'Dernier mot : « QUATRE HEURES. »'],
    quiz: [
      { q: 'Dans quelle prison le narrateur passe-t-il ses six semaines d’attente ?', o: ['La Conciergerie', 'Bicêtre', 'Toulon'], a: 1, why: 'À Bicêtre. Toulon est le bagne des forçats.' },
      { q: 'Où se trouve la guillotine ?', o: ['Place de Grève', 'Place de la Concorde', 'Dans la cour de Bicêtre'], a: 0, why: 'Sur la place de Grève, devant l’Hôtel de Ville.' },
      { q: 'Quel est le dernier mot du roman ?', o: ['« Marie »', '« Grâce ! »', '« Quatre heures »'], a: 2, why: 'Le roman finit par « QUATRE HEURES. », l’heure de l’exécution.' }
    ]
  },
  {
    id: 'dj-arguments', module: 'dernier-jour', ico: 'chat', title: 'Les arguments contre la peine de mort', titleAr: 'الحجج ضد عقوبة الإعدام',
    objectifs: ['Relever les arguments du roman contre la peine de mort.', 'Reconnaître les registres pathétique et ironique.'],
    steps: [
      { title: 'Les souffrances du condamné',
        fr: ['<strong>1. Une torture morale.</strong> On prétend tuer sans faire souffrir, mais l’attente est un supplice : « Qu’est-ce que la douleur physique près de la douleur morale ! » (chapitre 6).',
          '<strong>2. Des innocents punis.</strong> La mère, la femme et surtout la petite <strong>Marie</strong>, trois ans, sont punies avec lui : elle sera orpheline (chapitres 26 et 43).'],
        ar: ['1. تعذيب نفسي: يزعمون أنهم يقتلون دون ألم، لكن الانتظار عذاب. 2. معاقبة الأبرياء: الأم والزوجة وخاصة ماري ذات الثلاث سنوات يعاقبن معه، فستصبح يتيمة.'] },
      { title: 'Une justice et une société indifférentes',
        fr: ['<strong>3. Une justice sans cœur.</strong> L’avocat a bien déjeuné, les juges sont pressés d’en finir, l’huissier bavarde de politique et de « la nouvelle de Paris » pendant le trajet (chapitres 2 et 22).',
          '<strong>4. Un spectacle qui ne sert pas d’exemple.</strong> La foule loue des places et applaudit (chapitre 48) : l’exécution excite la cruauté au lieu d’éduquer.',
          '<strong>5. La société fabrique les criminels.</strong> Le friauche, abandonné enfant, puis rejeté avec son passeport jaune, retombe dans le crime (chapitre 23).'],
        ar: ['3. عدالة بلا قلب: المحامي تغدى جيدا، والقضاة مستعجلون. 4. عرض لا يصلح عبرة: الحشد يكتري الأماكن ويصفق، فالإعدام يثير القسوة بدل أن يربي. 5. المجتمع يصنع المجرمين: الفرياش تُرك طفلا ثم رُفض بجوازه الأصفر فعاد إلى الجريمة.'] },
      { title: 'Les registres', def: 'Un <strong>registre</strong> est l’effet qu’un texte veut produire sur le lecteur.',
        fr: ['<strong>Pathétique</strong> : il veut émouvoir, faire pleurer (la visite de Marie). <strong>Tragique</strong> : un homme face à une mort qu’il ne peut éviter.',
          '<strong>Ironique / polémique</strong> : il critique en se moquant (« Si fort qu’on aime un roi, ce serait moins de fête » ; « Eux les chapeaux, moi la tête »).'],
        ar: ['السجل هو الأثر الذي يريد النص إحداثه في القارئ. المؤثر (الشفقة): يريد إبكاء القارئ (زيارة ماري). المأساوي: إنسان أمام موت لا مفر منه. الساخر/الجدالي: ينتقد بالسخرية.'] }
    ],
    exemple: { title: 'Utiliser ces arguments à l’écrit', fr: ['Dans une production écrite sur la peine de mort, choisis deux arguments et appuie-les sur le roman : « D’abord, la peine de mort punit des innocents : dans Le Dernier Jour d’un condamné, la petite Marie devient orpheline… »'] },
    retenir: ['Arguments : souffrance morale, innocents punis, justice indifférente, spectacle inutile, société responsable.', 'Registres : pathétique, tragique, ironique.', 'Toujours citer un chapitre pour appuyer un argument.'],
    quiz: [
      { q: 'Quel personnage montre que la peine de mort punit aussi les innocents ?', o: ['Le friauche', 'Marie', 'Le bourreau'], a: 1, why: 'Marie, trois ans, devient orpheline.' },
      { q: 'Que montre la foule du chapitre 48 ?', o: ['Que l’exécution sert d’exemple', 'Que l’exécution est un spectacle cruel', 'Que la foule a pitié'], a: 1, why: 'Elle loue des places et applaudit : l’exécution devient une fête cruelle.' },
      { q: 'Le registre pathétique cherche à…', o: ['faire rire', 'émouvoir', 'informer'], a: 1, why: 'Il cherche à émouvoir, à faire naître la pitié.' }
    ]
  },
  // ---------------------------------------------------------------- MODULE 2 · Antigone
  {
    id: 'an-anouilh', module: 'antigone', ico: 'feather', title: 'Jean Anouilh et l’Antigone de 1944', titleAr: 'جان أنوي وأنتيغون 1944',
    objectifs: ['Connaître l’auteur et le contexte de la pièce.', 'Comprendre pourquoi Anouilh réécrit un mythe grec.'],
    steps: [
      { title: 'Jean Anouilh (1910–1987)',
        fr: ['Jean Anouilh est un <strong>dramaturge français</strong> du XX<sup>e</sup> siècle, né à Bordeaux en 1910 et mort en 1987. Il a écrit beaucoup de pièces, qu’il classe en « pièces noires », « pièces roses », « pièces brillantes »… <strong>Antigone</strong> fait partie des « nouvelles pièces noires ».',
          'Ses personnages refusent souvent le monde des adultes et ses compromis : c’est le cas d’Antigone.'],
        ar: ['جان أنوي <strong>كاتب مسرحي فرنسي</strong> من القرن العشرين، وُلد في بوردو سنة 1910 وتوفي سنة 1987. كتب مسرحيات كثيرة صنّفها إلى «مسرحيات سوداء» و«وردية» و«لامعة»... و<strong>أنتيغون</strong> من «المسرحيات السوداء الجديدة». وغالبا ما ترفض شخصياته عالم الكبار وتسوياته، كما هو حال أنتيغون.'] },
      { title: 'Un mythe grec réécrit', def: 'Un <strong>mythe</strong> est une histoire très ancienne, souvent liée aux dieux et aux héros, que l’on raconte de génération en génération.',
        fr: ['L’histoire d’Antigone vient de la mythologie grecque : elle est la fille d’<strong>Œdipe</strong>, roi de Thèbes. Le poète grec <strong>Sophocle</strong> en a fait une tragédie au V<sup>e</sup> siècle av. J.-C.',
          'Anouilh garde l’histoire, mais il la <strong>modernise</strong> : langage d’aujourd’hui, objets modernes (cafés, cigarettes, voitures), personnages plus humains. Chez lui, Créon n’est pas un simple tyran.'],
        ar: ['قصة أنتيغون مأخوذة من الأساطير الإغريقية: هي ابنة <strong>أوديب</strong> ملك طيبة. وقد جعل منها الشاعر الإغريقي <strong>سوفوكليس</strong> تراجيديا في القرن الخامس قبل الميلاد. يحافظ أنوي على القصة لكنه <strong>يحدّثها</strong>: لغة معاصرة، وأشياء حديثة، وشخصيات أكثر إنسانية. وكريون عنده ليس مجرد طاغية.'] },
      { title: 'Paris, 1944 : l’Occupation',
        fr: ['La pièce est jouée à Paris en <strong>février 1944</strong>, pendant l’<strong>Occupation</strong> de la France par l’armée allemande. Le public y voit un débat sur l’obéissance et la révolte.',
          'Beaucoup ont vu en Antigone l’image de la <strong>Résistance</strong>, qui dit « non » ; d’autres ont trouvé que Créon, le chef qui maintient l’ordre, était présenté avec trop de compréhension. Cette ambiguïté fait la richesse de la pièce.'],
        ar: ['عُرضت المسرحية في باريس في <strong>فبراير 1944</strong> خلال <strong>احتلال</strong> الجيش الألماني لفرنسا. رأى فيها الجمهور نقاشا حول الطاعة والتمرد. ورأى كثيرون في أنتيغون صورة <strong>المقاومة</strong> التي تقول «لا»، بينما رأى آخرون أن كريون، القائد الذي يحفظ النظام، قُدّم بتفهم كبير. وهذا الغموض يصنع غنى المسرحية.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Recopiez et complétez le tableau : titre, auteur, genre, siècle.', '<strong>R :</strong> Antigone ; Jean Anouilh ; tragédie moderne (théâtre) ; XXe siècle (1944).'] },
    retenir: ['Jean Anouilh : 1910–1987, dramaturge français du XXe siècle.', 'Antigone : jouée en 1944, sous l’Occupation ; réécriture de Sophocle.', 'Une tragédie moderne : mythe ancien, langage et objets modernes.'],
    quiz: [
      { q: 'En quelle année Antigone d’Anouilh a-t-elle été jouée ?', o: ['1829', '1944', '1954'], a: 1, why: 'En février 1944, à Paris.' },
      { q: 'Quel auteur grec avait déjà écrit une Antigone ?', o: ['Homère', 'Sophocle', 'Platon'], a: 1, why: 'Sophocle, au Ve siècle avant J.-C.' },
      { q: 'Dans quel contexte la pièce est-elle jouée ?', o: ['La Révolution française', 'L’Occupation allemande', 'La guerre de Cent Ans'], a: 1, why: 'Paris est occupé par l’armée allemande en 1944.' }
    ]
  },
  {
    id: 'an-tragedie', module: 'antigone', ico: 'mask', title: 'La tragédie : antique et moderne', titleAr: 'التراجيديا: القديمة والحديثة',
    objectifs: ['Définir la tragédie et la fatalité.', 'Distinguer la tragédie antique de la tragédie moderne d’Anouilh.'],
    steps: [
      { title: 'Qu’est-ce qu’une tragédie ?', def: 'La <strong>tragédie</strong> est une pièce de théâtre où des personnages nobles, pris dans un conflit sans issue, vont vers la mort, poussés par le <strong>destin</strong> (la fatalité).',
        fr: ['Dans une tragédie, le héros ne peut pas échapper à son sort. Le spectateur ressent de la <strong>terreur</strong> et de la <strong>pitié</strong>. Le registre est <strong>tragique</strong> : l’homme lutte contre une force plus grande que lui.'],
        ar: ['<strong>التراجيديا</strong> مسرحية تسير فيها شخصيات نبيلة، عالقة في صراع بلا مخرج، نحو الموت، يدفعها <strong>القدر</strong>. لا يستطيع البطل الإفلات من مصيره، ويشعر المتفرج <strong>بالرعب</strong> و<strong>الشفقة</strong>. والسجل <strong>مأساوي</strong>: إنسان يصارع قوة أكبر منه.'] },
      { title: 'Les marques de la tragédie dans Antigone',
        fr: ['<strong>La fatalité</strong> : le Prologue annonce dès le début qu’Antigone va mourir. <strong>Le Chœur</strong> compare la tragédie à un ressort tendu qui se déroule tout seul.',
          '<strong>Le conflit sans issue</strong> : Antigone doit enterrer son frère, Créon doit faire respecter sa loi. <strong>La mort</strong> : Antigone, Hémon et Eurydice meurent. <strong>Les récits</strong> : comme chez les Grecs, les morts ne sont pas montrées mais racontées par le Messager.'],
        ar: ['<strong>القدر</strong>: يعلن الاستهلال منذ البداية أن أنتيغون ستموت، و<strong>الجوقة</strong> تشبّه التراجيديا بنابض مشدود. <strong>الصراع بلا مخرج</strong>: على أنتيغون أن تدفن أخاها وعلى كريون أن يفرض قانونه. <strong>الموت</strong>: تموت أنتيغون وهيمون ويوريديس. <strong>الحكي</strong>: الموت لا يُعرض بل يحكيه الرسول.'] },
      { title: 'Une tragédie moderne',
        fr: ['Anouilh mêle le tragique et le <strong>quotidien</strong> : les gardes jouent aux cartes et parlent de leur paie, la Nourrice prépare du café, on parle de cigarettes et de voitures. Ces <strong>anachronismes</strong> rapprochent la pièce du spectateur.',
          'Il y a aussi des moments <strong>comiques</strong> (le garde Jonas) et des personnages plus complexes : Créon a ses raisons, Antigone a peur et doute. La pièce est écrite en <strong>prose</strong> et en un seul acte.'],
        ar: ['يمزج أنوي المأساوي <strong>باليومي</strong>: الحراس يلعبون الورق ويتحدثون عن أجرتهم، والمربية تحضّر القهوة، ويُذكر التبغ والسيارات. هذه <strong>المفارقات الزمنية</strong> تقرّب المسرحية من المتفرج. وهناك لحظات <strong>هزلية</strong> (الحارس جوناس) وشخصيات أكثر تعقيدا: لكريون أسبابه، وأنتيغون تخاف وتشك. والمسرحية مكتوبة <strong>نثرا</strong> في فصل واحد.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Quelle est la tonalité de ce passage (récit du Messager) : comique, ironique ou tragique ?', '<strong>R :</strong> Tragique : le champ lexical de la mort (tombe, pendue, flaque rouge) et la fin inévitable des personnages donnent au texte une tonalité tragique.'] },
    retenir: ['Tragédie = conflit sans issue + fatalité + mort du héros.', 'Antigone est une tragédie moderne : anachronismes, comique, prose, un seul acte.', 'Les morts sont racontées (Messager), pas montrées.'],
    quiz: [
      { q: 'Qu’est-ce que la fatalité ?', o: ['Le hasard', 'Le destin auquel on ne peut échapper', 'Une loi du roi'], a: 1, why: 'C’est la force du destin qui pousse le héros vers sa fin.' },
      { q: 'Lequel de ces éléments est moderne dans Antigone ?', o: ['Le Chœur', 'Les gardes qui jouent aux cartes', 'La mort du héros'], a: 1, why: 'Les cartes, le café, les cigarettes sont des anachronismes modernes.' },
      { q: 'Comment le spectateur apprend-il la mort d’Antigone ?', o: ['Il la voit sur scène', 'Par le récit du Messager', 'Par une lettre'], a: 1, why: 'Le Messager raconte la scène de la caverne.' }
    ]
  },
  {
    id: 'an-theatre', module: 'antigone', ico: 'chat', title: 'Lire un texte de théâtre', titleAr: 'قراءة نص مسرحي',
    objectifs: ['Connaître le vocabulaire du théâtre.', 'Analyser une réplique, une didascalie, une tirade.'],
    steps: [
      { title: 'Le texte et les didascalies', def: 'Une <strong>didascalie</strong> est une indication de l’auteur (geste, ton, déplacement) écrite en italique, souvent entre parenthèses ou après le nom du personnage.',
        fr: ['Le texte de théâtre est fait pour être <strong>joué</strong>. Il contient deux sortes de textes : les paroles des personnages et les <strong>didascalies</strong>.',
          'Exemple d’analyse : une didascalie comme « hors de lui » ou « soudain grave » montre l’état d’un personnage (colère, sérieux) ; elle est souvent demandée à l’examen.'],
        ar: ['النص المسرحي كُتب ليُمثَّل. وفيه نوعان من النصوص: كلام الشخصيات و<strong>الإرشادات المسرحية</strong>، أي تعليمات الكاتب (حركة، نبرة، تنقل). وإرشاد مثل «خارجا عن طوره» أو «بجدية مفاجئة» يبيّن حالة الشخصية، وكثيرا ما يُسأل عنه في الامتحان.'] },
      { title: 'Les formes de la parole',
        fr: ['<strong>Une réplique</strong> : ce que dit un personnage à son tour. <strong>Une tirade</strong> : une longue réplique (le navire de Créon). <strong>Un monologue</strong> : un personnage parle seul en scène. <strong>Un aparté</strong> : une phrase que les autres personnages ne sont pas censés entendre.',
          '<strong>La stichomythie</strong> : un échange de répliques très courtes et rapides, qui montre un affrontement (Créon et Antigone). <strong>La double énonciation</strong> : le personnage parle à un autre personnage, mais aussi, à travers lui, au public.'],
        ar: ['<strong>الرد</strong>: ما تقوله الشخصية في دورها. <strong>الخطبة الطويلة (tirade)</strong>: رد طويل (سفينة كريون). <strong>المونولوج</strong>: شخصية تتكلم وحدها. <strong>الكلام الجانبي (aparté)</strong>: جملة لا يُفترض أن تسمعها الشخصيات الأخرى. <strong>الحوار المتقطع (stichomythie)</strong>: ردود قصيرة جدا وسريعة تبيّن المواجهة. <strong>التلفظ المزدوج</strong>: الشخصية تكلم شخصية أخرى، ومن خلالها الجمهور.'] },
      { title: 'Les niveaux de langue',
        fr: ['Les examens demandent souvent le <strong>niveau de langue</strong> d’un énoncé. <strong>Familier</strong> : mots de la conversation relâchée (les gardes, ou Créon quand il dit « gueuler »). <strong>Courant</strong> : langue correcte de tous les jours. <strong>Soutenu</strong> : vocabulaire recherché et phrases complexes.'],
        ar: ['كثيرا ما تسأل الامتحانات عن <strong>مستوى اللغة</strong>. <strong>عامي/مألوف</strong>: كلمات المحادثة غير المتكلفة (الحراس، أو كريون حين يقول «gueuler»). <strong>عادي</strong>: لغة صحيحة يومية. <strong>راقٍ</strong>: مفردات منتقاة وجمل معقدة.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> La didascalie « la secoue soudain, hors de lui » montre : a) un Créon calme b) un Créon en colère c) un Créon sage.', '<strong>R :</strong> b) Un Créon en colère : il perd son calme et secoue Antigone.'] },
    retenir: ['Didascalie = indication de l’auteur (ton, geste).', 'Réplique, tirade, monologue, aparté, stichomythie.', 'Niveaux de langue : familier, courant, soutenu.'],
    quiz: [
      { q: 'Une longue réplique s’appelle…', o: ['une didascalie', 'une tirade', 'un aparté'], a: 1, why: 'La tirade est une longue réplique, comme celle du navire.' },
      { q: 'Des répliques très courtes et rapides forment…', o: ['un monologue', 'une stichomythie', 'un prologue'], a: 1, why: 'La stichomythie montre un affrontement vif.' },
      { q: '« On gueule un ordre » appartient au niveau de langue…', o: ['soutenu', 'courant', 'familier'], a: 2, why: '« Gueuler » est un mot familier (corrigé officiel Souss-Massa 2017).' }
    ]
  },
  {
    id: 'an-personnages', module: 'antigone', ico: 'scale', title: 'Antigone et Créon : le « non » et le « oui »', titleAr: 'أنتيغون وكريون: «لا» و«نعم»',
    objectifs: ['Comparer les deux personnages principaux.', 'Utiliser leurs arguments dans une réponse ou une production écrite.'],
    steps: [
      { title: 'Antigone : celle qui dit « non »',
        fr: ['Antigone est jeune, maigre, peu coquette, et elle se compare souvent à Ismène, plus belle. Elle est <strong>entière</strong> et <strong>intransigeante</strong> : elle refuse de « comprendre », refuse le bonheur des adultes et préfère mourir plutôt que de faire des compromis.',
          'Mais elle n’est pas une héroïne sans faiblesse : elle a <strong>peur</strong>, elle redevient une enfant avec la Nourrice, et à la fin elle <strong>doute</strong> (la lettre).'],
        ar: ['أنتيغون شابة نحيلة قليلة التزين، تقارن نفسها كثيرا بإسمين الأجمل منها. إنها <strong>مطلقة</strong> و<strong>متصلبة</strong>: ترفض أن «تفهم»، وترفض سعادة الكبار، وتفضل الموت على التسويات. لكنها ليست بطلة بلا ضعف: إنها <strong>تخاف</strong>، وتعود طفلة مع المربية، وفي النهاية <strong>تشك</strong> (الرسالة).'] },
      { title: 'Créon : celui qui a dit « oui »',
        fr: ['Créon est un roi fatigué qui a accepté le pouvoir par devoir. Il veut l’<strong>ordre</strong> dans Thèbes : c’est la <strong>raison d’État</strong>. Il compare l’État à un <strong>navire</strong> dans la tempête : il faut que quelqu’un tienne la barre, même en se salissant les mains.',
          'Il n’est pas cruel par plaisir : il essaie de <strong>sauver</strong> Antigone, par amour pour Hémon. Mais il reste prisonnier de son rôle et finit <strong>seul</strong>.'],
        ar: ['كريون ملك متعب قبل السلطة من باب الواجب. يريد <strong>النظام</strong> في طيبة: إنها <strong>مصلحة الدولة</strong>. ويشبه الدولة <strong>بسفينة</strong> في العاصفة: يجب أن يمسك أحدهم الدفة حتى لو اتسخت يداه. ليس قاسيا للمتعة: يحاول <strong>إنقاذ</strong> أنتيغون حبا في هيمون. لكنه يبقى سجين دوره وينتهي <strong>وحيدا</strong>.'] },
      { title: 'Deux visions qui s’affrontent',
        fr: ['<strong>Antigone</strong> : l’idéal, la pureté, le devoir envers la famille et les morts, la liberté de refuser. <strong>Créon</strong> : la réalité, l’ordre, la loi, la responsabilité du chef.',
          'Anouilh ne donne pas totalement raison à l’un ou à l’autre : c’est au spectateur de juger. À l’examen, on te demande souvent ton avis : justifie-le avec un argument de chaque camp.'],
        ar: ['<strong>أنتيغون</strong>: المثال، النقاء، الواجب نحو الأسرة والموتى، حرية الرفض. <strong>كريون</strong>: الواقع، النظام، القانون، مسؤولية القائد. لا يعطي أنوي الحق كاملا لأحدهما: على المتفرج أن يحكم. وفي الامتحان يُطلب رأيك غالبا: علّله بحجة من كل طرف.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Si vous étiez à la place de Créon, agiriez-vous de la même façon ? Pourquoi ?', '<strong>R :</strong> Non, car je chercherais un compromis entre la loi et la famille : laisser enterrer Polynice simplement aurait évité trois morts. Mais je comprends que Créon veuille éviter le désordre.'] },
    retenir: ['Antigone = le « non » : idéal, pureté, refus du compromis.', 'Créon = le « oui » : ordre, raison d’État, métaphore du navire.', 'Donner son avis : une position claire + un argument + un exemple tiré de la pièce.'],
    quiz: [
      { q: 'Quelle image Créon utilise-t-il pour parler de l’État ?', o: ['Un jardin', 'Un navire dans la tempête', 'Une maison'], a: 1, why: 'Il faut quelqu’un pour tenir la barre.' },
      { q: 'Pourquoi Créon veut-il sauver Antigone ?', o: ['Parce qu’il a peur d’Ismène', 'Par amour pour Hémon et pour éviter le scandale', 'Parce que les dieux l’exigent'], a: 1, why: 'Antigone est la fiancée de son fils, et il veut éviter le désordre.' },
      { q: 'Quel mot résume l’attitude d’Antigone ?', o: ['Oui', 'Non', 'Peut-être'], a: 1, why: 'Antigone dit « non » à la loi et aux compromis.' }
    ]
  },
  {
    id: 'an-structure', module: 'antigone', ico: 'map', title: 'La structure de la pièce et ses personnages secondaires', titleAr: 'بنية المسرحية وشخصياتها الثانوية',
    objectifs: ['Situer un passage : exposition, nœud, dénouement.', 'Comprendre le rôle du Prologue, du Chœur, des gardes et du Messager.'],
    steps: [
      { title: 'Situer un passage', def: '<strong>Situer un passage</strong>, c’est dire où il se trouve dans l’œuvre et ce qui se passe juste avant et juste après.',
        fr: ['<strong>L’exposition</strong> (parties 1 à 5) : le Prologue, Antigone et la Nourrice, Ismène, Hémon. <strong>Le nœud</strong> (parties 6 à 11) : l’annonce du garde, le Chœur, l’arrestation, le grand affrontement entre Créon et Antigone, Hémon devant son père. <strong>Le dénouement</strong> (parties 12 et 13) : la lettre, le récit du Messager, la mort d’Eurydice, Créon seul.'],
        ar: ['<strong>العرض</strong> (الأجزاء 1 إلى 5): الاستهلال، أنتيغون والمربية، إسمين، هيمون. <strong>العقدة</strong> (الأجزاء 6 إلى 11): إعلان الحارس، الجوقة، القبض، المواجهة الكبرى بين كريون وأنتيغون، هيمون أمام أبيه. <strong>الحل</strong> (الجزآن 12 و13): الرسالة، حكي الرسول، موت يوريديس، كريون وحيدا.'] },
      { title: 'Le Prologue et le Chœur',
        fr: ['Ils viennent du théâtre grec. Le <strong>Prologue</strong> présente les personnages et annonce la fin. Le <strong>Chœur</strong> commente l’action, explique la tragédie (le ressort, la différence avec le drame), dialogue avec Créon et conclut la pièce. Tous deux parlent <strong>directement au public</strong>.'],
        ar: ['جاءا من المسرح الإغريقي. <strong>الاستهلال</strong> يقدم الشخصيات ويعلن النهاية. و<strong>الجوقة</strong> تعلّق على الأحداث، وتشرح التراجيديا، وتحاور كريون، وتختم المسرحية. وكلاهما يخاطب <strong>الجمهور مباشرة</strong>.'] },
      { title: 'Les gardes, le Messager, Eurydice',
        fr: ['<strong>Les gardes</strong> représentent les gens ordinaires : ils obéissent, pensent à leur paie et jouent aux cartes, même à la fin. Ils apportent une note <strong>comique</strong> et montrent l’<strong>indifférence</strong>.',
          '<strong>Le Messager</strong> raconte les morts (récit au passé, registre tragique). <strong>Eurydice</strong> tricote en silence pendant toute la pièce ; sa mort complète la solitude de Créon.'],
        ar: ['<strong>الحراس</strong> يمثلون الناس العاديين: يطيعون ويفكرون في أجرتهم ويلعبون الورق حتى في النهاية. يضيفون لمسة <strong>هزلية</strong> ويبيّنون <strong>اللامبالاة</strong>. و<strong>الرسول</strong> يحكي الوفيات (سرد بالماضي وسجل مأساوي). و<strong>يوريديس</strong> تحيك صامتة طوال المسرحية، وموتها يكمل وحدة كريون.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Cette scène (Créon et Antigone) est située : a) au début b) au milieu c) à la fin. Justifiez.', '<strong>R :</strong> b) Au milieu : c’est le nœud. Arrêtée par les gardes, Antigone est conduite devant Créon (corrigé officiel, Souss-Massa 2017).'] },
    retenir: ['Exposition (1-5), nœud (6-11), dénouement (12-13).', 'Prologue et Chœur parlent au public.', 'Gardes = indifférence et comique ; Messager = récit des morts.'],
    quiz: [
      { q: 'Où se situe le récit du Messager ?', o: ['Dans l’exposition', 'Dans le nœud', 'Dans le dénouement'], a: 2, why: 'Il raconte les morts à la fin de la pièce.' },
      { q: 'Que font les gardes à la toute fin de la pièce ?', o: ['Ils pleurent', 'Ils jouent aux cartes', 'Ils s’enfuient'], a: 1, why: 'Leur indifférence ferme la pièce.' },
      { q: 'Qui présente les personnages au public ?', o: ['Le Messager', 'Le Prologue', 'Eurydice'], a: 1, why: 'Le Prologue ouvre la pièce.' }
    ]
  }
];

export function getLesson(id) {
  for (let i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i];
  return null;
}

// ---------------------------------------------------------------- more lessons, tricks and exercises (lessons-plus.js)
import { NEW_LESSONS, LESSON_EXTRA } from './lessons-plus.js';
import { DEEP_A } from './lessons-deep-a.js';
import { DEEP_B } from './lessons-deep-b.js';

// the right answer is not always in the same place
function mixOptions(q) {
  let h = 0;
  for (let i = 0; i < q.q.length; i++) h = (h * 31 + q.q.charCodeAt(i)) % 997;
  const n = q.o.length, k = h % n;
  if (!k) return q;
  const o = q.o.slice(k).concat(q.o.slice(0, k));
  return { q: q.q, o: o, a: (q.a - k + n) % n, why: q.why };
}

NEW_LESSONS.forEach(function (l) {
  l.quiz = l.quiz.map(mixOptions);
  let at = -1;
  for (let i = 0; i < LESSONS.length; i++) if (LESSONS[i].module === l.module) at = i;
  LESSONS.splice(at + 1, 0, l);
});
LESSONS.forEach(function (l) {
  const x = LESSON_EXTRA[l.id];
  if (!x) return;
  if (x.astuce) l.astuce = x.astuce;
  if (x.exos) l.exos = x.exos;
  if (x.quiz) l.quiz = l.quiz.concat(x.quiz.map(mixOptions));
});
// the deeper lessons on the works: more steps, open questions, sources
LESSONS.forEach(function (l) {
  const d = DEEP_A[l.id] || DEEP_B[l.id];
  if (!d) return;
  if (d.steps) l.steps = l.steps.concat(d.steps);
  if (d.open) l.open = d.open;
  if (d.sources) l.sources = d.sources;
});
