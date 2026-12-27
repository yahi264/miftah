// More lessons of the 1BAC programme (the language lessons of the regional exam, the values of each work,
// the writing method) and, for every lesson, a trick to remember, exercises with their correction and more quiz questions.
// Written for Miftah. Examples are our own sentences; quotes only from Hugo (public domain).

export const NEW_LESSONS = [
  // ---------------------------------------------------------------- LANGUE
  {
    id: 'enonciation', module: 'langue', ico: 'chat', title: 'L’énonciation : énoncé ancré et énoncé coupé', titleAr: 'التلفظ: الملفوظ المرتبط والملفوظ المنفصل',
    objectifs: ['Repérer les indices de l’énonciation (qui parle, à qui, où, quand).', 'Distinguer un énoncé ancré (discours) d’un énoncé coupé (récit).'],
    steps: [
      { title: 'La situation d’énonciation', def: 'La <strong>situation d’énonciation</strong>, c’est la situation dans laquelle un message est produit : <strong>qui</strong> parle, <strong>à qui</strong>, <strong>où</strong> et <strong>quand</strong>.',
        fr: ['L’<strong>énonciateur</strong> (celui qui parle ou écrit) s’adresse à un <strong>destinataire</strong>. Pour trouver la situation, on cherche les <strong>indices de l’énonciation</strong> :<br>• les pronoms <strong>je, tu, nous, vous</strong> et les possessifs (mon, ton, notre…) ;<br>• les indicateurs de lieu et de temps liés au moment où l’on parle : <strong>ici, maintenant, aujourd’hui, hier, demain</strong> ;<br>• les temps du discours : <strong>présent, passé composé, futur</strong>.'],
        ar: ['وضعية التلفظ هي الظروف التي أنتج فيها الكلام: من يتكلم؟ لمن؟ أين؟ ومتى؟ نبحث عن مؤشرات التلفظ: الضمائر (أنا، أنت، نحن، أنتم) وأسماء الملكية، ظروف الزمان والمكان المرتبطة بلحظة الكلام (هنا، الآن، اليوم، أمس، غدا)، وأزمنة الخطاب (الحاضر، الماضي المركب، المستقبل).'] },
      { title: 'Énoncé ancré (discours) / énoncé coupé (récit)',
        fr: ['• <strong>Énoncé ancré</strong> dans la situation d’énonciation : on voit qui parle et quand. Indices : je/tu, ici, maintenant, présent, passé composé, futur. <em>Ex. : « Je suis enfermé ici depuis cinq semaines. »</em>',
          '• <strong>Énoncé coupé</strong> de la situation d’énonciation : un récit à la 3e personne, sans lien avec le moment où l’on écrit. Indices : il/elle, ce jour-là, la veille, le lendemain, passé simple, imparfait. <em>Ex. : « Ce jour-là, le père partit pour la campagne. »</em>'],
        ar: ['الملفوظ المرتبط بوضعية التلفظ (خطاب): نعرف من يتكلم ومتى؛ مؤشراته: أنا/أنت، هنا، الآن، الحاضر، الماضي المركب، المستقبل. الملفوظ المنفصل عن وضعية التلفظ (حكي): سرد بضمير الغائب؛ مؤشراته: هو/هي، في ذلك اليوم، في اليوم السابق/الموالي، الماضي البسيط، الماضي الناقص.'] },
      { title: 'Dans les trois œuvres',
        fr: ['<strong>Le Dernier Jour d’un condamné</strong> est un journal : l’énoncé est <strong>ancré</strong> (je, ici, « maintenant », présent, heures données : « Dix heures »).',
          '<strong>La Boîte à merveilles</strong> mêle les deux : le récit des souvenirs (imparfait, passé simple) et des commentaires du narrateur adulte au présent.',
          '<strong>Antigone</strong> est du théâtre : les répliques sont toujours du discours ancré (je/tu, présent) ; seuls le Prologue et le Messager racontent.'],
        ar: ['«اليوم الأخير» يوميات: ملفوظ مرتبط. «صندوق العجائب» تمزج بين الاثنين: حكي الذكريات وتعليقات السارد الراشد بالحاضر. «أنتيغون» مسرحية: الحوار دائما خطاب مرتبط، والاستهلال والرسول وحدهما يحكيان.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> L’énoncé du passage est-il ancré ou coupé de la situation d’énonciation ? Justifiez par deux indices.', '<strong>R :</strong> Il est ancré : le narrateur emploie le pronom « je » et le présent d’énonciation (« je suis seul ici »).'] },
    retenir: ['Situation d’énonciation = qui ? à qui ? où ? quand ?', 'Ancré = je/tu + ici/maintenant + présent, passé composé, futur.', 'Coupé = il/elle + ce jour-là + passé simple, imparfait.'],
    astuce: ['Ancré = « accroché » au moment où l’on parle, comme un bateau à son ancre : je, ici, maintenant. Coupé = la corde est coupée : il, là-bas, autrefois.', 'المرتبط «مربوط» بلحظة الكلام كسفينة بمرساتها: أنا، هنا، الآن. المنفصل: الحبل مقطوع: هو، هناك، في الماضي.'],
    exos: [
      { q: 'Classez : « demain », « la veille », « ici », « ce jour-là », « maintenant », « le lendemain ».', r: 'Ancré : demain, ici, maintenant. Coupé : la veille, ce jour-là, le lendemain.' },
      { q: '« Il est une heure et quart. J’ai mal à la tête. » Ancré ou coupé ? Donnez deux indices.', r: 'Ancré : le pronom « je » et le présent d’énonciation (« il est », « j’ai »).' },
      { q: 'Transformez en énoncé coupé : « Aujourd’hui, je vais au hammam avec ma mère. »', r: 'Ce jour-là, il alla au hammam avec sa mère.' }
    ],
    quiz: [
      { q: 'Lequel est un indice d’un énoncé ancré ?', o: ['ce jour-là', 'maintenant', 'la veille'], a: 1, why: '« Maintenant » renvoie au moment où l’on parle.' },
      { q: 'Le temps de base d’un énoncé coupé est…', o: ['le passé simple', 'le futur', 'le passé composé'], a: 0, why: 'Le récit coupé utilise le passé simple et l’imparfait.' },
      { q: 'Un journal intime, comme celui du condamné, est surtout…', o: ['un énoncé coupé', 'un énoncé ancré'], a: 1, why: 'Il dit « je », « ici », et date les moments.' },
      { q: '« Le destinataire », c’est…', o: ['celui qui parle', 'celui à qui l’on parle', 'le lieu de la scène'], a: 1, why: 'L’énonciateur parle au destinataire.' }
    ]
  },
  {
    id: 'registres', module: 'langue', ico: 'palette', title: 'Les registres (tonalités) littéraires', titleAr: 'السجلات (النبرات) الأدبية',
    objectifs: ['Reconnaître les principaux registres à partir de leurs indices.', 'Justifier un registre par des mots et des procédés du texte.'],
    steps: [
      { title: 'Qu’est-ce qu’un registre ?', def: 'Le <strong>registre</strong> (ou <strong>tonalité</strong>) est l’effet qu’un texte veut produire sur le lecteur : faire rire, émouvoir, faire peur…',
        fr: ['À l’examen, on demande souvent : « Quel est le registre dominant ? Justifiez. » Il faut <strong>nommer</strong> le registre et donner <strong>deux indices</strong> (mots du texte, ponctuation, figure de style).'],
        ar: ['السجل (أو النبرة) هو الأثر الذي يريد النص إحداثه في القارئ: الإضحاك، التأثير، التخويف... في الامتحان: سمِّ السجل وقدّم مؤشرين من النص.'] },
      { title: 'Les registres à connaître',
        fr: ['• <strong>Lyrique</strong> : exprimer ses sentiments (je, exclamations, nostalgie, amour). <em>BAM : les souvenirs de l’enfant.</em><br>• <strong>Pathétique</strong> : émouvoir, faire pitié (larmes, souffrance, innocence). <em>DJ : la visite de Marie.</em><br>• <strong>Tragique</strong> : un héros face à un destin qui l’écrase, la mort inévitable. <em>Antigone.</em><br>• <strong>Comique</strong> : faire rire (exagération, quiproquo, langage familier). <em>Les gardes d’Antigone, le gendarme de la loterie.</em>',
          '• <strong>Ironique</strong> : dire le contraire de ce qu’on pense pour critiquer. <em>DJ : « je serai guéri ».</em><br>• <strong>Polémique</strong> : attaquer une idée, une institution (vocabulaire violent, questions). <em>DJ contre la peine de mort.</em><br>• <strong>Réaliste</strong> : décrire la réalité avec précision. <em>Bicêtre, la médina de Fès.</em><br>• <strong>Fantastique</strong> : le surnaturel fait douter. <em>DJ : le cauchemar de la vieille femme.</em><br>• <strong>Épique</strong> : un combat grandiose, des héros (hyperboles). <em>Rare dans nos œuvres.</em><br>• <strong>Didactique</strong> : enseigner, expliquer. <em>Le Chœur qui explique la tragédie.</em>'],
        ar: ['الغنائي: التعبير عن المشاعر. المؤثر (الباتيتيكي): إثارة الشفقة. المأساوي: بطل أمام قدر يسحقه. الهزلي: الإضحاك. الساخر: قول العكس للانتقاد. الجدالي: مهاجمة فكرة أو مؤسسة. الواقعي: وصف الواقع بدقة. العجائبي: الخارق يثير الشك. الملحمي: صراع عظيم وأبطال. التعليمي: الشرح والتعليم.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Quel registre domine dans la scène où Marie ne reconnaît pas son père ? Justifiez.', '<strong>R :</strong> Le registre pathétique : le narrateur souffre (« le cœur me manque »), l’enfant est innocente, et la scène provoque la pitié du lecteur.'] },
    retenir: ['Nommer le registre + 2 indices.', 'Pathétique = pitié ; tragique = destin et mort ; lyrique = sentiments.', 'Ironique = dire le contraire ; polémique = attaquer.'],
    astuce: ['Pathétique → « pathos » = souffrance : on a pitié. Tragique → on ne peut pas échapper : la fin est déjà écrite. Lyrique → la lyre du poète : le cœur qui parle.', 'باتوس = الألم: نشفق. المأساوي: لا مفر، النهاية مكتوبة. الغنائي: قيثارة الشاعر، القلب يتكلم.'],
    exos: [
      { q: '« Ah ! quelle joie de revoir la maison de mon enfance ! » : quel registre ? Donnez deux indices.', r: 'Registre lyrique : la 1re personne (« mon enfance ») et l’exclamation qui exprime un sentiment (« quelle joie »).' },
      { q: 'Dans Antigone, les gardes jouent aux cartes pendant que les personnages meurent. Quels registres se mêlent ?', r: 'Le tragique (la mort des héros) et le comique (la banalité des gardes). Ce mélange souligne l’indifférence des hommes ordinaires.' },
      { q: 'Pourquoi peut-on dire que Le Dernier Jour d’un condamné est polémique ?', r: 'Parce qu’il attaque une institution, la peine de mort, et cherche à convaincre le lecteur qu’elle est cruelle et inutile.' }
    ],
    quiz: [
      { q: 'Un texte qui veut faire pitié relève du registre…', o: ['comique', 'pathétique', 'épique'], a: 1, why: 'Le pathétique cherche à émouvoir.' },
      { q: 'Le héros qui ne peut échapper à la mort : registre…', o: ['tragique', 'didactique', 'réaliste'], a: 0, why: 'Le tragique, c’est la fatalité.' },
      { q: '« Encore deux heures et quarante-cinq minutes, et je serai guéri » (Hugo) est…', o: ['lyrique', 'ironique', 'épique'], a: 1, why: '« Guéri » veut dire « mort » : il dit le contraire, avec une ironie amère.' },
      { q: 'Le Chœur qui explique ce qu’est une tragédie a une fonction…', o: ['didactique', 'comique', 'fantastique'], a: 0, why: 'Il explique, il enseigne au public.' },
      { q: 'Quel indice signale le registre lyrique ?', o: ['la 3e personne', 'l’expression des sentiments du « je »', 'les chiffres et les dates'], a: 1, why: 'Le lyrisme, c’est le « je » qui dit ce qu’il ressent.' }
    ]
  },
  {
    id: 'niveaux', module: 'langue', ico: 'layers', title: 'Les niveaux de langue', titleAr: 'مستويات اللغة',
    objectifs: ['Reconnaître les niveaux familier, courant et soutenu.', 'Expliquer pourquoi un auteur choisit un niveau de langue.'],
    steps: [
      { title: 'Trois niveaux',
        fr: ['• <strong>Familier</strong> : on parle entre amis ; mots relâchés, phrases simples, « ça », « ouais », négation sans « ne ». <em>« J’ai pas faim. »</em><br>• <strong>Courant</strong> : correct et simple, celui des journaux et de l’école. <em>« Je n’ai pas faim. »</em><br>• <strong>Soutenu</strong> : recherché ; vocabulaire rare, phrases longues, inversion. <em>« Je n’éprouve nulle faim. »</em>',
          'L’<strong>argot</strong> est une langue secrète d’un groupe (voleurs, forçats) ; il est encore plus bas que le familier.'],
        ar: ['المألوف: بين الأصدقاء، كلمات متساهلة ونفي دون «ne». المتداول: صحيح وبسيط. الراقي: مفردات نادرة وجمل طويلة. أما اللغة الخاصة (الأرغو) فلغة سرية لجماعة كاللصوص.'] },
      { title: 'Pourquoi changer de niveau ?',
        fr: ['Le niveau de langue révèle le <strong>personnage</strong> (son milieu, son éducation) et la <strong>situation</strong>. Dans Le Dernier Jour, le friauche parle <strong>argot</strong> : on comprend sa misère et son passé de forçat ; le narrateur, instruit, écrit en langue <strong>soutenue</strong>. Dans Antigone, les gardes parlent de façon <strong>familière</strong> : cela crée un contraste comique avec les héros.'],
        ar: ['يكشف مستوى اللغة عن الشخصية (وسطها وتعليمها) وعن الموقف. الفريوش يتكلم بالأرغو فنفهم بؤسه، والسارد المتعلم يكتب بلغة راقية. الحراس في «أنتيغون» يتكلمون بلغة مألوفة فيحدث تباين هزلي.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> À quel niveau de langue appartient l’expression « épouser la veuve » ? Que signifie-t-elle ?', '<strong>R :</strong> C’est de l’argot (langue des voleurs) ; elle signifie « être guillotiné / pendu ».'] },
    retenir: ['Familier / courant / soutenu (+ argot).', 'Le niveau de langue caractérise un personnage et un milieu.'],
    astuce: ['Imagine trois tenues : en pyjama (familier), en tenue de lycée (courant), en costume de fête (soutenu).', 'تخيل ثلاثة ألبسة: البيجامة (المألوف)، لباس الثانوية (المتداول)، لباس الحفل (الراقي).'],
    exos: [
      { q: 'Classez : « bagnole », « voiture », « automobile ».', r: 'Familier : bagnole ; courant : voiture ; soutenu : automobile.' },
      { q: 'Réécrivez en langue courante : « Ouais, j’sais pas où il est, le môme. »', r: 'Oui, je ne sais pas où est l’enfant.' },
      { q: 'Pourquoi Hugo fait-il parler le friauche en argot ?', r: 'Pour montrer son milieu misérable et son passé de forçat, et rendre son récit réaliste ; cela soutient l’idée que la société a fait de lui un criminel.' }
    ],
    quiz: [
      { q: '« Je n’éprouve nulle crainte » est en langue…', o: ['familière', 'courante', 'soutenue'], a: 2, why: 'Vocabulaire recherché (« éprouver », « nulle »).' },
      { q: '« J’ai pas compris » est en langue…', o: ['familière', 'soutenue'], a: 0, why: 'La négation sans « ne » est familière.' },
      { q: 'L’argot est…', o: ['la langue des rois', 'une langue secrète d’un groupe', 'une langue étrangère'], a: 1, why: 'Ex. : la langue des voleurs dans Le Dernier Jour.' }
    ]
  },
  {
    id: 'connecteurs', module: 'langue', ico: 'link', title: 'Les connecteurs logiques', titleAr: 'أدوات الربط المنطقية',
    objectifs: ['Connaître les connecteurs selon leur rôle.', 'Les utiliser pour structurer un paragraphe argumentatif.'],
    steps: [
      { title: 'Les connecteurs selon leur rôle', def: 'Un <strong>connecteur logique</strong> est un mot qui relie deux idées et montre le rapport entre elles.',
        fr: ['• <strong>Addition</strong> : et, de plus, en outre, ensuite, également.<br>• <strong>Cause</strong> : car, parce que, puisque, en effet, comme.<br>• <strong>Conséquence</strong> : donc, ainsi, c’est pourquoi, par conséquent.<br>• <strong>Opposition / concession</strong> : mais, pourtant, cependant, au contraire, bien que (+ subjonctif), même si.<br>• <strong>But</strong> : pour que, afin de, afin que.<br>• <strong>Illustration</strong> : par exemple, ainsi, notamment.<br>• <strong>Ordre</strong> : d’abord, ensuite, enfin.<br>• <strong>Conclusion</strong> : en conclusion, bref, en somme, pour finir.'],
        ar: ['الإضافة: و، علاوة على ذلك. السبب: لأن، بما أن. النتيجة: إذن، لذلك. التعارض/التنازل: لكن، ومع ذلك، رغم أن. الهدف: لكي. التمثيل: مثلا. الترتيب: أولا، ثم، أخيرا. الخلاصة: ختاما، باختصار.'] },
      { title: 'Opposition et concession',
        fr: ['L’<strong>opposition</strong> met deux idées face à face : <em>Antigone dit non, mais Ismène dit oui.</em>',
          'La <strong>concession</strong> reconnaît une idée puis la dépasse : <em>Bien que Créon aime sa nièce, il la condamne.</em> (bien que + subjonctif)'],
        ar: ['التعارض يضع فكرتين متقابلتين. التنازل يعترف بفكرة ثم يتجاوزها: «رغم أن كريون يحب ابنة أخته، فإنه يحكم عليها».'] }
    ],
    exemple: { title: 'Paragraphe modèle', fr: ['<em>D’abord</em>, la peine de mort ne répare rien. <em>En effet</em>, la victime ne revient pas. <em>De plus</em>, elle frappe des innocents : <em>par exemple</em>, la petite Marie sera orpheline. <em>C’est pourquoi</em> il faut l’abolir.'] },
    retenir: ['Cause : car, parce que ; conséquence : donc, c’est pourquoi.', 'Opposition : mais, pourtant ; concession : bien que, même si.', 'D’abord / ensuite / enfin pour organiser.'],
    astuce: ['Pour un paragraphe réussi : « D’abord… En effet… Par exemple… Donc… » = idée, explication, exemple, conclusion.', 'لفقرة ناجحة: أولا… فعلا… مثلا… إذن = فكرة، تفسير، مثال، خلاصة.'],
    exos: [
      { q: 'Complétez avec un connecteur : « Le condamné espère … il sait que le pourvoi sera rejeté. »', r: '« pourtant » ou « même s’ » (opposition / concession) : il espère, pourtant il sait…' },
      { q: 'Quel rapport exprime « afin de » ? Faites une phrase.', r: 'Le but. Ex. : Le narrateur écrit afin de laisser un témoignage à sa fille.' },
      { q: 'Reliez avec un connecteur de cause : « Sidi Mohammed est triste. Son père est parti. »', r: 'Sidi Mohammed est triste parce que (car) son père est parti.' }
    ],
    quiz: [
      { q: '« Pourtant » exprime…', o: ['la cause', 'l’opposition', 'le but'], a: 1, why: 'Il oppose deux idées.' },
      { q: '« Bien que » est suivi…', o: ['de l’indicatif', 'du subjonctif', 'de l’infinitif'], a: 1, why: 'Bien qu’il soit… (subjonctif).' },
      { q: 'Quel connecteur sert à donner un exemple ?', o: ['par conséquent', 'notamment', 'cependant'], a: 1, why: '« Notamment » introduit un cas précis.' },
      { q: '« Afin que » exprime…', o: ['le but', 'la conséquence', 'l’addition'], a: 0, why: 'C’est l’objectif recherché.' }
    ]
  },
  {
    id: 'fig-analogie', module: 'langue', ico: 'sparkles', title: 'Figures de style (1) : les figures d’analogie', titleAr: 'الصور البلاغية (1): صور المشابهة',
    objectifs: ['Reconnaître comparaison, métaphore, personnification et allégorie.', 'Expliquer l’effet produit par la figure.'],
    steps: [
      { title: 'Comparaison et métaphore', def: 'Une <strong>figure d’analogie</strong> rapproche deux réalités qui se ressemblent.',
        fr: ['• <strong>Comparaison</strong> : un <strong>comparé</strong> + un <strong>outil</strong> (comme, tel, pareil à, ressembler à, semblable à) + un <strong>comparant</strong>. <em>L’enfant était seul comme une pierre au bord du chemin.</em>',
          '• <strong>Métaphore</strong> : le même rapprochement, <strong>sans outil</strong>. <em>Sa boîte était un royaume.</em> La métaphore est plus forte : elle affirme que A <strong>est</strong> B.'],
        ar: ['التشبيه: مشبَّه + أداة (مثل، كـ، يشبه) + مشبَّه به. الاستعارة: نفس التقريب دون أداة، وهي أقوى لأنها تقول إن أ هو ب.'] },
      { title: 'Personnification et allégorie',
        fr: ['• <strong>Personnification</strong> : donner des traits humains à un objet, un animal ou une idée. <em>La maison dormait. Les fenêtres me regardaient.</em>',
          '• <strong>Allégorie</strong> : représenter une idée abstraite par une image concrète, souvent une personne. <em>La Mort, une vieille femme qui attend.</em>'],
        ar: ['التشخيص: إعطاء صفات بشرية لشيء أو فكرة. الأليغوريا (الترميز): تمثيل فكرة مجردة بصورة محسوسة غالبا في هيئة شخص.'] },
      { title: 'Comment répondre à l’examen',
        fr: ['1. <strong>Nommer</strong> la figure. 2. <strong>Montrer</strong> les éléments (comparé, outil, comparant). 3. Dire l’<strong>effet</strong> : rendre une idée concrète, frappante, montrer un sentiment.',
          'Chez Hugo : <em>« c’est Bicêtre qui s’est fait homme »</em> (métaphore/personnification de la prison) ; <em>« une rivière de sang »</em> (métaphore du crime et de la mort).'],
        ar: ['1. سمِّ الصورة. 2. بيّن عناصرها. 3. اذكر أثرها: تجسيد الفكرة وجعلها مؤثرة.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Identifiez la figure de style : « Le geôlier, c’est la prison incarnée. »', '<strong>R :</strong> C’est une métaphore (sans outil de comparaison) : le geôlier est assimilé à la prison. Elle montre que tout, autour du condamné, est enfermement.'] },
    retenir: ['Comparaison = avec outil ; métaphore = sans outil.', 'Personnification = l’objet devient humain.', 'Toujours : nom de la figure + effet.'],
    astuce: ['Cherche l’outil : il y a « comme » ? → comparaison. Pas d’outil mais A = B ? → métaphore. La chose fait une action humaine ? → personnification.', 'ابحث عن الأداة: «مثل»؟ تشبيه. لا أداة و أ = ب؟ استعارة. الشيء يقوم بفعل بشري؟ تشخيص.'],
    exos: [
      { q: '« Ses yeux brillaient comme deux étoiles. » Nommez la figure et ses éléments.', r: 'Comparaison : comparé « ses yeux », outil « comme », comparant « deux étoiles ».' },
      { q: '« Le vent pleurait dans les ruelles de la médina. » Figure et effet ?', r: 'Personnification : le vent « pleure » comme un humain. Effet : une atmosphère triste.' },
      { q: 'Transformez la comparaison en métaphore : « Cette prison est comme un tombeau. »', r: 'Cette prison est un tombeau.' }
    ],
    quiz: [
      { q: '« Ma boîte était un royaume » est…', o: ['une comparaison', 'une métaphore', 'une personnification'], a: 1, why: 'Pas d’outil de comparaison.' },
      { q: 'Quel mot est un outil de comparaison ?', o: ['pareil à', 'donc', 'mais'], a: 0, why: '« Pareil à » rapproche deux éléments.' },
      { q: '« La ville s’endormait » est…', o: ['une personnification', 'une comparaison', 'une antithèse'], a: 0, why: 'La ville fait une action humaine.' },
      { q: 'Représenter la Justice par une femme aux yeux bandés, c’est…', o: ['une allégorie', 'une litote', 'une métonymie'], a: 0, why: 'Une idée abstraite prend une forme concrète.' }
    ]
  },
  {
    id: 'fig-insistance', module: 'langue', ico: 'star', title: 'Figures de style (2) : insistance et amplification', titleAr: 'الصور البلاغية (2): التوكيد والتضخيم',
    objectifs: ['Reconnaître répétition, anaphore, énumération, gradation, hyperbole et parallélisme.', 'Expliquer leur effet d’insistance.'],
    steps: [
      { title: 'Répéter pour insister',
        fr: ['• <strong>Répétition</strong> : un mot revient plusieurs fois. <em>Hugo : « Ma grâce ! ma grâce ! »</em> → l’obsession, la supplication.<br>• <strong>Anaphore</strong> : le même mot au <strong>début</strong> de plusieurs phrases ou vers. <em>« Toujours seul, toujours triste, toujours rêveur. »</em><br>• <strong>Parallélisme</strong> : deux phrases construites de la même façon. <em>Antigone dit non ; Créon dit oui.</em>'],
        ar: ['التكرار: عودة الكلمة. التكرار الاستهلالي (الأنافور): نفس الكلمة في بداية عدة جمل. التوازي: جملتان بنفس البناء.'] },
      { title: 'Amplifier',
        fr: ['• <strong>Énumération / accumulation</strong> : une liste de mots. <em>Des murs, des grilles, des verrous, des barreaux.</em> → l’enfermement total.<br>• <strong>Gradation</strong> : une liste <strong>de plus en plus forte</strong> (ou faible). <em>Hugo : « plutôt mille fois la mort, plutôt l’échafaud que le bagne, plutôt le néant que l’enfer »</em>.<br>• <strong>Hyperbole</strong> : une exagération. <em>« mes cheveux blanchiront avant que ma tête ne tombe »</em> ; <em>« huit hommes pour un homme »</em>.'],
        ar: ['التعداد: لائحة كلمات. التدرج: لائحة تتصاعد قوتها. المبالغة: تضخيم الحقيقة.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Relevez une hyperbole dans le passage et expliquez-la.', '<strong>R :</strong> « la place de Grève qui pourrait être pavée des têtes qu’elle a vu tomber » : l’exagération montre le nombre immense d’exécutions et l’horreur du lieu.'] },
    retenir: ['Répétition / anaphore = insister.', 'Énumération = abondance ; gradation = progression.', 'Hyperbole = exagération pour frapper.'],
    astuce: ['Gradation = un escalier : chaque marche plus haute que la précédente. Anaphore = le même mot qui « ouvre la porte » de chaque phrase.', 'التدرج = سلّم، كل درجة أعلى. الأنافور = نفس الكلمة «تفتح باب» كل جملة.'],
    exos: [
      { q: '« Il marchait, il courait, il volait vers la maison. » Quelle figure ? Effet ?', r: 'Une gradation : les verbes sont de plus en plus rapides ; elle montre l’impatience et la joie croissante.' },
      { q: '« Je meurs de faim. » Quelle figure ?', r: 'Une hyperbole : on exagère pour dire qu’on a très faim.' },
      { q: 'Écrivez une phrase avec une anaphore sur le thème de la solitude.', r: 'Ex. : Seul à la maison, seul au Msid, seul dans mes rêves, je parlais à ma boîte.' }
    ],
    quiz: [
      { q: 'Le même mot au début de plusieurs phrases, c’est…', o: ['une anaphore', 'une litote', 'un oxymore'], a: 0, why: 'L’anaphore ouvre chaque phrase par le même mot.' },
      { q: '« Huit hommes pour un homme » (Hugo) met en évidence…', o: ['une hyperbole de l’appareil policier', 'une comparaison', 'un euphémisme'], a: 0, why: 'Il souligne l’énormité des moyens pour un seul homme.' },
      { q: 'Une liste de plus en plus forte est…', o: ['une énumération simple', 'une gradation', 'une antithèse'], a: 1, why: 'La gradation progresse.' },
      { q: 'L’effet principal de la répétition est…', o: ['d’atténuer', 'd’insister', 'de faire rire'], a: 1, why: 'Elle martèle une idée.' }
    ]
  },
  {
    id: 'fig-opposition', module: 'langue', ico: 'scale', title: 'Figures de style (3) : opposition, substitution, atténuation', titleAr: 'الصور البلاغية (3): التقابل والاستبدال والتلطيف',
    objectifs: ['Reconnaître antithèse, oxymore, chiasme, antiphrase.', 'Reconnaître métonymie, périphrase, euphémisme et litote.'],
    steps: [
      { title: 'Opposer',
        fr: ['• <strong>Antithèse</strong> : deux mots ou idées de sens contraire dans la même phrase. <em>Hugo : « mon corps est aux fers dans un cachot, mon esprit est en prison dans une idée »</em> ; <em>autrefois libre / aujourd’hui captif</em>.<br>• <strong>Oxymore</strong> : deux mots contraires <strong>collés</strong> l’un à l’autre. <em>Une obscure clarté, un silence assourdissant.</em><br>• <strong>Chiasme</strong> : structure A-B / B-A. <em>Il faut manger pour vivre et non vivre pour manger.</em><br>• <strong>Antiphrase (ironie)</strong> : dire le contraire de ce qu’on pense. <em>« Quelle belle journée ! » sous la pluie.</em>'],
        ar: ['الطباق: معنيان متضادان في الجملة. الإرداف الخلفي (الأوكسيمور): كلمتان متضادتان متلاصقتان. التصالب: بنية أ-ب / ب-أ. التهكم (الأنتيفراز): قول العكس.'] },
      { title: 'Remplacer et adoucir',
        fr: ['• <strong>Métonymie</strong> : désigner une chose par une autre qui lui est liée. <em>Boire un verre</em> (le contenu) ; <em>la Grève</em> pour les exécutions.<br>• <strong>Périphrase</strong> : remplacer un mot par une expression. <em>« la veuve »</em> pour la guillotine ; <em>la ville sainte</em> pour Fès.<br>• <strong>Euphémisme</strong> : adoucir une réalité dure. <em>« Il nous a quittés »</em> pour « il est mort ».<br>• <strong>Litote</strong> : dire moins pour faire entendre plus. <em>« Ce n’est pas mauvais »</em> = c’est très bon.'],
        ar: ['المجاز المرسل: تسمية الشيء بما يرتبط به. الكناية بالعبارة (البيريفراز): تعويض كلمة بعبارة. التلطيف: تخفيف حقيقة قاسية. اللّيتوت: قول الأقل لإفهام الأكثر.'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> Identifiez la figure : « Je pense que je ne penserai plus ce soir. »', '<strong>R :</strong> C’est un euphémisme (et une antithèse penser / ne plus penser) : il évite de dire « je serai mort ». L’effet est terrible et ironique.'] },
    retenir: ['Antithèse = contraires dans la phrase ; oxymore = contraires collés.', 'Euphémisme = adoucir ; litote = dire moins pour dire plus.', 'Périphrase = une expression à la place d’un mot.'],
    astuce: ['Oxymore = deux ennemis assis sur la même chaise (« obscure clarté »). Antithèse = deux ennemis dans la même pièce, mais séparés.', 'الأوكسيمور = عدوان على نفس الكرسي. الطباق = عدوان في نفس الغرفة لكن متباعدان.'],
    exos: [
      { q: '« Une douce violence » : quelle figure ?', r: 'Un oxymore : deux mots contraires (douce / violence) collés.' },
      { q: '« Il est parti pour un monde meilleur. » Figure et effet ?', r: 'Un euphémisme (et une périphrase) pour « il est mort » : il adoucit la réalité.' },
      { q: 'Relevez l’antithèse : « Le roi rit dans son palais, le condamné pleure dans son cachot. »', r: 'rit / pleure, palais / cachot : opposition entre la joie et le pouvoir du roi et la souffrance du condamné.' }
    ],
    quiz: [
      { q: '« Je ne te hais point » pour dire « je t’aime » est…', o: ['une litote', 'une hyperbole', 'une anaphore'], a: 0, why: 'On dit moins pour faire entendre plus.' },
      { q: '« La veuve » pour la guillotine (argot) est…', o: ['une périphrase', 'un oxymore', 'une gradation'], a: 0, why: 'Une expression remplace le mot.' },
      { q: '« Un silence assourdissant » est…', o: ['un oxymore', 'une litote', 'une métonymie'], a: 0, why: 'Deux mots contraires collés.' },
      { q: '« Boire un verre » est…', o: ['une métonymie', 'une personnification', 'un chiasme'], a: 0, why: 'Le contenant désigne le contenu.' }
    ]
  },
  {
    id: 'phrases', module: 'langue', ico: 'quote', title: 'Types et formes de phrases, modalisation', titleAr: 'أنواع الجمل وأشكالها، والتعديل (الموقف)',
    objectifs: ['Reconnaître les 4 types et les formes de phrases.', 'Repérer les modalisateurs qui montrent l’opinion du locuteur.'],
    steps: [
      { title: 'Les types de phrases',
        fr: ['• <strong>Déclarative</strong> : donne une information (.). <em>Le père est parti.</em><br>• <strong>Interrogative</strong> : pose une question (?). <em>Où est Zineb ?</em><br>• <strong>Exclamative</strong> : exprime un sentiment (!). <em>Quelle horreur !</em><br>• <strong>Injonctive (impérative)</strong> : donne un ordre ou un conseil. <em>Sortez !</em>',
          'Les <strong>formes</strong> : affirmative / négative, active / passive, neutre / emphatique (« C’est Antigone qui a enterré son frère »).'],
        ar: ['الأنواع: الخبرية، الاستفهامية، التعجبية، الأمرية. الأشكال: المثبت/المنفي، المبني للمعلوم/للمجهول، العادي/المؤكد.'] },
      { title: 'La question rhétorique',
        fr: ['Une <strong>question rhétorique</strong> n’attend pas de réponse : elle affirme une idée avec force. <em>Hugo : « Qu’est-ce que cela me fait, à moi ? »</em> = cela ne me sert à rien. Elle est très fréquente dans les textes argumentatifs et polémiques.'],
        ar: ['الاستفهام الإنكاري لا ينتظر جوابا، بل يؤكد فكرة بقوة، وهو كثير في النصوص الحجاجية.'] },
      { title: 'La modalisation', def: 'Les <strong>modalisateurs</strong> sont les mots qui montrent l’<strong>attitude</strong> de celui qui parle : certitude, doute, jugement, sentiment.',
        fr: ['• <strong>Certitude</strong> : certainement, sans doute (= sûrement), il est évident que.<br>• <strong>Doute</strong> : peut-être, sembler, paraître, le conditionnel (« il serait »).<br>• <strong>Jugement / sentiment</strong> : adjectifs et adverbes appréciatifs (horrible, heureusement, hélas), mots péjoratifs ou mélioratifs.'],
        ar: ['المعدِّلات كلمات تكشف موقف المتكلم: اليقين (بالتأكيد)، الشك (ربما، يبدو، الشرطي)، الحكم والإحساس (فظيع، لحسن الحظ، للأسف).'] }
    ],
    exemple: { title: 'Question d’examen', fr: ['<strong>Q :</strong> « Peut-être y a-t-il une grande lumière. » Quel est le sentiment du narrateur ? Justifiez.', '<strong>R :</strong> Le doute : le modalisateur « peut-être » montre qu’il ne sait pas ce qu’il y a après la mort.'] },
    retenir: ['4 types : déclaratif, interrogatif, exclamatif, injonctif.', 'Question rhétorique = affirmation déguisée.', 'Modalisateurs : certitude, doute, jugement.'],
    astuce: ['Repère la ponctuation : . ? ! et l’impératif. Pour la modalisation, demande-toi : « Est-ce que celui qui parle est sûr, pas sûr, content, fâché ? »', 'انتبه لعلامات الترقيم والأمر. وللمعدلات اسأل: هل المتكلم متأكد، شاك، راض، غاضب؟'],
    exos: [
      { q: 'Donnez le type : « Rentre à la maison ! »', r: 'Phrase injonctive (impérative), de forme exclamative.' },
      { q: 'Relevez le modalisateur et sa valeur : « Il viendra sans doute demain. »', r: '« sans doute » : modalisateur de certitude (= sûrement).' },
      { q: 'Transformez à la forme passive : « Le gendarme surveille le condamné. »', r: 'Le condamné est surveillé par le gendarme.' }
    ],
    quiz: [
      { q: '« Peut-être » exprime…', o: ['la certitude', 'le doute', 'l’ordre'], a: 1, why: 'C’est un modalisateur de doute.' },
      { q: 'Une question qui n’attend pas de réponse est…', o: ['rhétorique', 'injonctive', 'passive'], a: 0, why: 'Elle affirme une idée.' },
      { q: '« C’est Créon qui a donné l’ordre » est une phrase…', o: ['emphatique', 'interrogative', 'négative'], a: 0, why: '« C’est… qui » met en relief.' },
      { q: '« Hélas » est un modalisateur de…', o: ['regret', 'certitude', 'but'], a: 0, why: 'Il exprime la tristesse, le regret.' }
    ]
  },

  // ---------------------------------------------------------------- PRODUCTION ÉCRITE
  {
    id: 'methode-ecrit', module: 'ecrit', ico: 'target', title: 'Réussir la production écrite à l’examen', titleAr: 'النجاح في التعبير الكتابي في الامتحان',
    objectifs: ['Analyser un sujet et respecter la consigne.', 'Organiser son temps et son texte pour la note /10.'],
    steps: [
      { title: 'Comprendre le sujet (5 min)',
        fr: ['Souligne les <strong>mots-clés</strong> et réponds à 4 questions : <strong>Quel type de texte ?</strong> (raconter, décrire, argumenter, une lettre…) <strong>Quel thème ?</strong> <strong>À qui ?</strong> <strong>Quelle longueur ?</strong> (souvent 15 à 20 lignes).',
          'Les verbes de la consigne guident : <em>racontez</em> (récit), <em>décrivez</em>, <em>donnez votre avis / justifiez</em> (argumentation), <em>imaginez</em>.'],
        ar: ['سطّر الكلمات المفتاحية وأجب: أي نوع من النصوص؟ أي موضوع؟ لمن؟ أي طول؟ أفعال التعليمة تقودك: احك، صف، أبد رأيك، تخيل.'] },
      { title: 'Chercher les idées et faire un plan (10 min)',
        fr: ['Note au brouillon 2 ou 3 <strong>arguments</strong> (ou étapes du récit) et un <strong>exemple</strong> pour chacun : tiré de l’œuvre étudiée, de la vie, de l’actualité.',
          'Plan : <strong>introduction</strong> (amener le sujet, poser la question, annoncer) → <strong>développement</strong> (un paragraphe par idée, avec connecteurs) → <strong>conclusion</strong> (bilan + ouverture).'],
        ar: ['دوّن في المسودة حجتين أو ثلاثا ومثالا لكل منها. التصميم: مقدمة ← عرض (فقرة لكل فكرة) ← خاتمة.'] },
      { title: 'Rédiger et relire (20 + 5 min)',
        fr: ['Écris des phrases courtes et claires, un <strong>alinéa</strong> par paragraphe, des <strong>connecteurs</strong>. Relis pour corriger : les <strong>accords</strong> (sujet-verbe, adjectifs), les <strong>temps</strong>, la <strong>ponctuation</strong>, les majuscules.',
          'La grille officielle note sur 10 : <strong>le discours</strong> (respect de la consigne, cohérence, idées, organisation) et <strong>la langue</strong> (vocabulaire, syntaxe, orthographe, ponctuation).'],
        ar: ['اكتب جملا قصيرة واضحة، مع رجوع إلى السطر لكل فقرة وأدوات الربط. راجع التطابق والأزمنة والترقيم. الشبكة الرسمية على 10: الخطاب (احترام التعليمة والانسجام والأفكار) واللغة (المعجم والتركيب والإملاء والترقيم).'] }
    ],
    exemple: { title: 'Introduction modèle', fr: ['Sujet : <em>La peine de mort est-elle juste ?</em>', '<em>Depuis toujours, les sociétés punissent les crimes les plus graves. Certains pays appliquent encore la peine de mort. Mais peut-on vraiment réparer un crime par une autre mort ? Nous verrons d’abord les arguments de ses partisans, puis pourquoi, comme Victor Hugo, nous la refusons.</em>'] },
    retenir: ['Lire la consigne : type, thème, destinataire, longueur.', 'Brouillon : idées + exemples + plan.', 'Relire : accords, temps, ponctuation.'],
    astuce: ['Règle des 5-10-20-5 : 5 min pour comprendre, 10 pour le plan, 20 pour rédiger, 5 pour relire.', 'قاعدة 5-10-20-5: 5 دقائق للفهم، 10 للتصميم، 20 للتحرير، 5 للمراجعة.'],
    exos: [
      { q: 'Sujet : « Racontez un jour où vous vous êtes senti seul. » Quel type de texte est demandé ? À quelle personne ?', r: 'Un récit (souvenir personnel), à la 1re personne, aux temps du passé (imparfait et passé simple ou passé composé).' },
      { q: 'Trouvez deux arguments pour le sujet : « Faut-il toujours obéir aux lois ? »', r: 'Oui : les lois protègent l’ordre et la sécurité de tous (ex. : le code de la route). Non, pas toujours : une loi peut être injuste et la conscience peut dire non (ex. : Antigone).' },
      { q: 'Écrivez une conclusion avec une ouverture pour le sujet sur la solitude.', r: 'Ex. : En somme, la solitude fait souffrir mais elle peut aussi développer l’imagination, comme chez Sidi Mohammed. Ne faudrait-il pas apprendre à vivre seul pour mieux vivre avec les autres ?' }
    ],
    quiz: [
      { q: 'Combien de temps faut-il garder pour relire ?', o: ['aucun', 'environ 5 minutes', 'une heure'], a: 1, why: 'La relecture évite des fautes faciles.' },
      { q: '« Donnez votre avis » demande un texte…', o: ['narratif', 'argumentatif', 'descriptif'], a: 1, why: 'On défend une opinion avec des arguments.' },
      { q: 'La grille officielle note la production écrite sur…', o: ['5', '10', '20'], a: 1, why: 'Discours /5 + langue /5.' }
    ]
  },

  // ---------------------------------------------------------------- the values of each work
  {
    id: 'boite-valeurs', module: 'boite', ico: 'gift', title: 'Les valeurs véhiculées par La Boîte à merveilles', titleAr: 'القيم في «صندوق العجائب»',
    objectifs: ['Connaître les valeurs positives et les critiques du roman.', 'Utiliser ces valeurs dans une question d’opinion ou une production écrite.'],
    steps: [
      { title: 'Les valeurs positives',
        fr: ['• <strong>La solidarité et l’entraide</strong> : les voisins s’aident lors des malheurs (Zineb perdue, la maladie, l’absence du père).<br>• <strong>L’amour familial</strong> : la tendresse de la mère, le sacrifice du père qui part travailler loin.<br>• <strong>La foi et la spiritualité</strong> : la prière, le respect des saints, le Msid.<br>• <strong>L’amitié</strong> : Lalla Zoubida et Lalla Aïcha.<br>• <strong>Le travail</strong> : l’artisan qui gagne sa vie honnêtement.'],
        ar: ['التضامن والتآزر بين الجيران، حب الأسرة وتضحية الأب، الإيمان والروحانية، الصداقة، قيمة العمل.'] },
      { title: 'Ce que le roman montre ou critique',
        fr: ['• <strong>La superstition</strong> : voyants, amulettes, croyances qui remplacent parfois la raison.<br>• <strong>La condition de la femme</strong> : enfermée à la maison, dépendante du mari (la polygamie et le divorce de Moulay Larbi).<br>• <strong>La violence éducative</strong> : la sévérité du fqih au Msid.<br>• <strong>La solitude de l’enfant</strong>, qui manque de compagnons et de dialogue avec les adultes.'],
        ar: ['الخرافة، وضعية المرأة (حبيسة البيت، تابعة للزوج، التعدد والطلاق)، العنف في التربية بالمسيد، وحدة الطفل.'] }
    ],
    exemple: { title: 'Question d’opinion', fr: ['<strong>Q :</strong> Pensez-vous que la solidarité entre voisins existe encore aujourd’hui ? Justifiez.', '<strong>R (exemple) :</strong> Elle existe encore, surtout dans les quartiers populaires : on aide un voisin malade ou en deuil. Mais dans les grandes villes, les gens se connaissent moins et chacun vit plus seul.'] },
    retenir: ['Valeurs : solidarité, amour familial, foi, amitié, travail.', 'Critiques : superstition, condition féminine, violence au Msid, solitude.'],
    astuce: ['Pense aux 3 « F » : Famille, Foi, Fraternité des voisins… et aux 3 « S » à critiquer : Superstition, Soumission de la femme, Sévérité du fqih.', 'تذكّر: الأسرة، الإيمان، أخوّة الجيران… وانتقد: الخرافة، خضوع المرأة، قسوة الفقيه.'],
    exos: [
      { q: 'Donnez un exemple de solidarité dans le roman.', r: 'Quand Zineb se perd, toutes les voisines cherchent et soutiennent Rahma ; quand le père part, les amies de Lalla Zoubida l’accompagnent.' },
      { q: 'Quelle valeur montre le départ du père pour les moissons ?', r: 'Le sens du travail et du sacrifice pour la famille : il part loin pour regagner l’argent perdu.' }
    ],
    quiz: [
      { q: 'Quelle valeur le roman critique-t-il le plus ?', o: ['la superstition', 'la politesse', 'le travail'], a: 0, why: 'Voyants, amulettes et croyances sont souvent montrés avec distance.' },
      { q: 'L’amitié de Lalla Zoubida et Lalla Aïcha illustre…', o: ['l’amitié et l’entraide', 'la violence', 'l’argent'], a: 0, why: 'Elles partagent joies et malheurs.' }
    ]
  },
  {
    id: 'an-valeurs', module: 'antigone', ico: 'gift', title: 'Les valeurs véhiculées par Antigone', titleAr: 'القيم في «أنتيغون»',
    objectifs: ['Connaître les valeurs et les débats de la pièce.', 'Prendre position de façon argumentée (Antigone ou Créon ?).'],
    steps: [
      { title: 'Les valeurs défendues par Antigone',
        fr: ['• <strong>La fidélité</strong> au devoir familial et religieux : enterrer son frère.<br>• <strong>La liberté</strong> et le <strong>refus</strong> : dire non à ce qui lui paraît injuste, même devant le roi.<br>• <strong>La pureté</strong> et l’<strong>absolu</strong> : refuser une vie de compromis, de « petit bonheur ».<br>• <strong>Le courage</strong> : affronter la mort.'],
        ar: ['الوفاء للواجب العائلي والديني، الحرية والرفض، النقاء والمطلق ورفض التسويات، الشجاعة في مواجهة الموت.'] },
      { title: 'Les valeurs défendues par Créon',
        fr: ['• <strong>L’ordre</strong> et la <strong>raison d’État</strong> : un roi doit faire respecter la loi pour éviter le chaos.<br>• <strong>La responsabilité</strong> : quelqu’un doit gouverner, même si c’est un travail sale.<br>• <strong>Le réalisme</strong> : accepter la vie telle qu’elle est.',
          'La pièce ne donne pas raison à un seul personnage : elle pose la question <strong>loi des hommes / conscience</strong>. Écrite sous l’Occupation, elle a été lue comme un éloge de la résistance… ou comme une compréhension du pouvoir.'],
        ar: ['النظام ومصلحة الدولة، المسؤولية، الواقعية. المسرحية لا تنصف شخصية واحدة: تطرح سؤال قانون البشر/الضمير.'] }
    ],
    exemple: { title: 'Question d’opinion', fr: ['<strong>Q :</strong> Êtes-vous du côté d’Antigone ou de Créon ? Justifiez.', '<strong>R (exemple) :</strong> Je suis du côté d’Antigone, car la conscience et l’amour d’un frère sont plus importants qu’un ordre injuste. Pourtant, je comprends Créon : sans lois, une ville ne peut pas vivre en paix.'] },
    retenir: ['Antigone : fidélité, liberté, refus, pureté, courage.', 'Créon : ordre, raison d’État, responsabilité, réalisme.', 'Débat : loi des hommes ou conscience ?'],
    astuce: ['Antigone = le cœur, Créon = la tête. Le cœur dit « non », la tête dit « oui ».', 'أنتيغون = القلب، كريون = العقل. القلب يقول «لا» والعقل يقول «نعم».'],
    exos: [
      { q: 'Quelle valeur pousse Antigone à désobéir ?', r: 'La fidélité à son frère et au devoir religieux (enterrer les morts), et sa liberté de conscience.' },
      { q: 'Donnez un argument en faveur de Créon.', r: 'Un chef doit faire respecter la loi pour tous ; s’il pardonne à sa nièce, il n’a plus d’autorité et la ville risque le désordre.' }
    ],
    quiz: [
      { q: 'Créon défend surtout…', o: ['l’ordre et la raison d’État', 'la révolte', 'le bonheur d’Antigone'], a: 0, why: 'Il veut éviter le chaos à Thèbes.' },
      { q: 'Le refus d’Antigone exprime…', o: ['la liberté de conscience', 'la peur', 'l’indifférence'], a: 0, why: 'Elle dit non à ce qu’elle juge injuste.' }
    ]
  },
  {
    id: 'dj-valeurs', module: 'dernier-jour', ico: 'gift', title: 'Les valeurs véhiculées par Le Dernier Jour d’un condamné', titleAr: 'القيم في «اليوم الأخير لمحكوم بالإعدام»',
    objectifs: ['Connaître les valeurs humanistes défendues par Hugo.', 'Les utiliser dans un texte argumentatif.'],
    steps: [
      { title: 'Les valeurs défendues',
        fr: ['• <strong>Le respect de la vie humaine</strong> : personne, pas même la société, n’a le droit de tuer de sang-froid.<br>• <strong>La dignité</strong> de tout homme, même coupable.<br>• <strong>La compassion</strong> : se mettre à la place de celui qui souffre (le condamné, sa fille).<br>• <strong>La justice</strong> qui corrige au lieu de se venger.<br>• <strong>L’éducation</strong> contre la misère : la société doit prévenir le crime (le friauche).'],
        ar: ['احترام الحياة الإنسانية، كرامة كل إنسان حتى المذنب، التعاطف، العدالة التي تُصلح لا تنتقم، التربية ضد البؤس.'] },
      { title: 'Ce qu’Hugo dénonce',
        fr: ['• La <strong>cruauté</strong> de la peine de mort et de l’attente.<br>• L’<strong>indifférence</strong> des gens qui « font leur métier » (geôliers, huissier, prêtre).<br>• Le <strong>spectacle</strong> des exécutions et la foule qui s’amuse.<br>• L’<strong>injustice sociale</strong> : la misère qui fabrique les criminels.'],
        ar: ['قسوة الإعدام والانتظار، لامبالاة من «يؤدون عملهم»، فرجة الإعدامات، الظلم الاجتماعي.'] }
    ],
    exemple: { title: 'Question d’opinion', fr: ['<strong>Q :</strong> Hugo a-t-il raison de dire que la peine de mort punit aussi la famille du condamné ? Justifiez.', '<strong>R (exemple) :</strong> Oui : la petite Marie sera orpheline et portera un nom « sanglant », alors qu’elle est innocente. La peine dépasse donc le coupable.'] },
    retenir: ['Respect de la vie, dignité, compassion, justice, éducation.', 'Dénonce : cruauté, indifférence, spectacle, misère.'],
    astuce: ['Retiens la formule de Hugo : « Ouvrez des écoles, vous fermerez des prisons » (idée attribuée à Hugo) → éduquer plutôt que tuer.', 'تذكّر الفكرة المنسوبة لهوغو: افتحوا المدارس تُغلق السجون → التربية بدل القتل.'],
    exos: [
      { q: 'Quelle valeur montre la scène de la visite de Marie ?', r: 'La compassion et la famille : le lecteur a pitié de l’enfant innocente, privée de son père.' },
      { q: 'Pourquoi l’histoire du friauche défend-elle l’éducation ?', r: 'Parce qu’il est devenu criminel à cause de la misère et de l’abandon : avec de l’aide et une école, il n’aurait peut-être pas volé.' }
    ],
    quiz: [
      { q: 'Quelle valeur est au cœur du roman ?', o: ['le respect de la vie humaine', 'la vengeance', 'la richesse'], a: 0, why: 'C’est l’argument central contre la peine de mort.' },
      { q: 'Hugo dénonce l’indifférence de…', o: ['ceux qui « font leur métier »', 'la petite Marie', 'Pepa'], a: 0, why: 'Geôliers, huissier, prêtre restent froids.' }
    ]
  }
];

// More for the lessons that already existed: a trick, exercises with their correction, more quiz questions.
export const LESSON_EXTRA = {
  auteur: {
    astuce: ['15 → 54 → 04 : né en 1915, roman en 1954, mort en 2004. Trois dates qui finissent presque pareil.', '15 ← 54 ← 04: وُلد 1915، الرواية 1954، توفي 2004.'],
    exos: [{ q: 'Citez deux autres écrivains maghrébins des années 1950 et une de leurs œuvres.', r: 'Mouloud Feraoun, Le Fils du pauvre (1950) ; Driss Chraïbi, Le Passé simple (1954).' },
      { q: 'Pourquoi dit-on que l’écriture de Sefrioui est ethnographique ?', r: 'Parce qu’elle décrit avec précision les coutumes de Fès : hammam, Msid, fêtes, croyances.' }],
    quiz: [{ q: 'Quel est le recueil de nouvelles de Sefrioui (1949) ?', o: ['Le Chapelet d’ambre', 'La Maison de servitude', 'Le Passé simple'], a: 0, why: 'Le Chapelet d’ambre, 1949.' },
      { q: 'Quelle critique a-t-on faite à Sefrioui ?', o: ['Ne pas parler de la colonisation', 'Écrire en arabe', 'Écrire de la poésie'], a: 0, why: 'Le Protectorat est presque absent du roman.' }]
  },
  autobiographie: {
    astuce: ['Pacte autobiographique : A = N = P (Auteur = Narrateur = Personnage). Si un des trois noms change, c’est un roman autobiographique.', 'الميثاق: المؤلف = السارد = الشخصية. إذا تغير اسم، فهي رواية سير ذاتية.'],
    exos: [{ q: 'Relevez deux indices autobiographiques dans La Boîte à merveilles.', r: 'Le « je » du narrateur ; le récit rétrospectif d’un adulte qui se souvient de ses six ans à Fès.' },
      { q: 'Quelle différence entre autobiographie et roman autobiographique ?', r: 'Dans l’autobiographie, auteur, narrateur et personnage ont le même nom ; dans le roman autobiographique, l’auteur s’inspire de sa vie mais change des noms et invente.' }],
    quiz: [{ q: 'Dans une autobiographie, le narrateur est…', o: ['l’auteur lui-même', 'un personnage inventé', 'un témoin extérieur'], a: 0, why: 'Auteur = narrateur.' }]
  },
  narrateur: {
    astuce: ['Focalisation zéro = Dieu qui voit tout ; interne = des lunettes sur le nez d’un personnage ; externe = une caméra qui filme de l’extérieur.', 'التبئير الصفر = الراوي العليم؛ الداخلي = نظارات شخصية؛ الخارجي = كاميرا من الخارج.'],
    exos: [{ q: '« Il entra, posa son sac et sortit sans un mot. » Quelle focalisation ?', r: 'Externe : on voit seulement les gestes, sans connaître les pensées du personnage.' },
      { q: 'Quelle focalisation domine dans Le Dernier Jour d’un condamné ? Pourquoi ?', r: 'Interne : tout est vu et ressenti par le condamné, qui écrit son journal.' }],
    quiz: [{ q: 'Le narrateur qui connaît les pensées de tous les personnages adopte la focalisation…', o: ['zéro (omnisciente)', 'externe', 'interne'], a: 0, why: 'Il sait tout.' }]
  },
  cadre: {
    astuce: ['Pour le cadre, pose les 2 questions du journaliste : OÙ ? QUAND ? Puis ajoute l’ambiance (sons, odeurs, lumière).', 'للإطار اسأل: أين؟ متى؟ ثم أضف الأجواء.'],
    exos: [{ q: 'Relevez deux lieux de Fès évoqués dans le roman.', r: 'Le Msid, le hammam, la kissaria, le mausolée de Sidi Ali Boughaleb (deux au choix).' },
      { q: 'À quelle époque se passe l’histoire ?', r: 'Au début du XXe siècle, vers les années 1920, sous le Protectorat français.' }],
    quiz: [{ q: 'Le cadre spatio-temporel désigne…', o: ['les lieux et le temps', 'les personnages', 'le style'], a: 0, why: 'Spatio = espace, temporel = temps.' }]
  },
  schema: {
    astuce: ['Le schéma narratif en 5 mots : AVANT – SOUDAIN – ALORS – ENFIN – APRÈS (situation initiale, élément perturbateur, péripéties, dénouement, situation finale).', 'قبل – فجأة – عندئذ – أخيرا – بعد: الخطاطة السردية في خمس كلمات.'],
    exos: [{ q: 'Quel est l’élément perturbateur principal de La Boîte à merveilles ?', r: 'La ruine du père (il perd son capital) qui l’oblige à partir travailler loin de Fès.' },
      { q: 'Quelle est la situation finale ?', r: 'Le père revient, la famille est réunie, mais l’enfant retrouve sa solitude et sa boîte.' }],
    quiz: [{ q: 'L’étape qui rompt l’équilibre s’appelle…', o: ['l’élément perturbateur', 'le dénouement', 'la situation finale'], a: 0, why: 'Elle déclenche l’histoire.' }]
  },
  personnages: {
    astuce: ['Un portrait complet = PHYSIQUE (corps, visage, habits) + MORAL (caractère, sentiments). Pense « le dehors et le dedans ».', 'الصورة الكاملة = الجسدية + المعنوية: «الخارج والداخل».'],
    exos: [{ q: 'Faites le portrait moral de Lalla Zoubida en trois adjectifs.', r: 'Aimante, pieuse, superstitieuse (ou bavarde).' },
      { q: 'Quelle est la différence entre portrait physique et portrait moral ?', r: 'Le physique décrit l’apparence (corps, visage, vêtements) ; le moral décrit le caractère et les sentiments.' }],
    quiz: [{ q: '« Il était généreux et calme » est un portrait…', o: ['moral', 'physique'], a: 0, why: 'Ce sont des qualités de caractère.' }]
  },
  temps: {
    astuce: ['Au cinéma du récit : le passé simple filme l’ACTION au premier plan, l’imparfait peint le DÉCOR derrière.', 'في سينما الحكي: الماضي البسيط يصور الفعل في المقدمة، والناقص يرسم الديكور خلفه.'],
    exos: [{ q: 'Donnez la valeur du présent : « La terre tourne autour du soleil. »', r: 'Présent de vérité générale : un fait toujours vrai.' },
      { q: 'Donnez la valeur du présent : « Soudain, la porte s’ouvre et le directeur entre. » (dans un récit au passé)', r: 'Présent de narration : il rend l’action vivante, comme si elle se passait sous nos yeux.' },
      { q: 'Valeur de l’imparfait : « La maison était sombre et silencieuse. »', r: 'Imparfait de description.' }],
    quiz: [{ q: '« L’homme est mortel » : valeur du présent ?', o: ['vérité générale', 'narration', 'habitude'], a: 0, why: 'C’est toujours vrai.' },
      { q: 'Le futur « je serai mort ce soir » dans le journal exprime…', o: ['une certitude à venir', 'une habitude', 'un fait passé'], a: 0, why: 'Le futur projette une action certaine.' },
      { q: 'Quel temps forme le récit de premier plan ?', o: ['le passé simple', 'l’imparfait', 'le conditionnel'], a: 0, why: 'Les actions principales.' }]
  },
  ecriture: {
    astuce: ['Récit = le film avance ; description = arrêt sur image ; dialogue = on monte le son.', 'السرد = الفيلم يتقدم؛ الوصف = توقف الصورة؛ الحوار = نرفع الصوت.'],
    exos: [{ q: 'Récit ou description : « Les murs étaient blancs, la cour était pleine de soleil. » ?', r: 'Description : imparfait, adjectifs, l’action s’arrête.' },
      { q: 'Citez trois mots arabes employés par Sefrioui et leur rôle.', r: 'Msid, fqih, djellaba (ou kissaria, haïk) : ils donnent de la couleur locale et rendent la réalité marocaine.' }],
    quiz: [{ q: 'La description utilise surtout…', o: ['l’imparfait', 'le passé simple', 'l’impératif'], a: 0, why: 'C’est le temps du décor.' }]
  },
  discours: {
    astuce: ['Au passage au discours indirect, tout « recule d’un pas » : je → il, présent → imparfait, demain → le lendemain, ici → là.', 'عند التحويل إلى غير المباشر كل شيء «يتراجع خطوة»: أنا ← هو، الحاضر ← الناقص، غدا ← في الغد.'],
    exos: [{ q: 'Mettez au discours indirect : Il demanda : « Où est ma fille ? »', r: 'Il demanda où était sa fille.' },
      { q: 'Mettez au discours indirect : Le gendarme dit : « Je reviendrai demain. »', r: 'Le gendarme dit qu’il reviendrait le lendemain.' },
      { q: 'Mettez au discours direct : Elle affirma qu’elle avait vu la Chouafa la veille.', r: 'Elle affirma : « J’ai vu la Chouafa hier. »' }],
    quiz: [{ q: 'Au discours indirect, une question totale est introduite par…', o: ['si', 'que', 'quand'], a: 0, why: 'Ex. : Il demanda si elle viendrait.' },
      { q: 'Quel discours mêle les paroles du personnage au récit, sans « que » ni guillemets ?', o: ['le discours indirect libre', 'le discours direct', 'le discours indirect'], a: 0, why: 'Le style indirect libre.' }]
  },
  lexique: {
    astuce: ['Champ lexical = une famille d’amis réunis autour d’un même thème, même s’ils n’ont pas la même racine.', 'الحقل المعجمي = أصدقاء حول نفس الموضوع، ولو لم يكونوا من نفس الجذر.'],
    exos: [{ q: 'Relevez quatre mots du champ lexical de la prison.', r: 'cachot, geôlier, verrou, barreaux (ou grille, cellule, captif).' },
      { q: 'Donnez un synonyme et un antonyme de « angoisse ».', r: 'Synonyme : anxiété, peur ; antonyme : sérénité, calme.' }],
    quiz: [{ q: '« Famille de mots » et « champ lexical » : quelle différence ?', o: ['La famille a la même racine', 'C’est la même chose'], a: 0, why: 'Ex. : terre, terrain, enterrer (même racine).' }]
  },
  cause: {
    astuce: ['Cause = POURQUOI ? (avant) ; conséquence = ET ALORS ? (après).', 'السبب = لماذا؟ (قبل)؛ النتيجة = وماذا بعد؟ (بعد).'],
    exos: [{ q: 'Transformez en exprimant la conséquence : « Il pleuvait. Le bourreau était pressé. »', r: 'Il pleuvait, si bien que (donc) le bourreau était pressé.' },
      { q: 'Exprimez la cause avec « puisque » : « Antigone a désobéi. Elle sera punie. »', r: 'Puisqu’Antigone a désobéi, elle sera punie.' }],
    quiz: [{ q: '« Si bien que » exprime…', o: ['la conséquence', 'la cause', 'la comparaison'], a: 0, why: 'Il donne le résultat.' }]
  },
  'recit-auto': {
    astuce: ['Les 5 sens dans un souvenir : ce que je vois, entends, sens, touche, goûte. Un seul détail vrai vaut mieux que dix phrases vagues.', 'الحواس الخمس في الذكرى: ما أرى وأسمع وأشم وألمس وأتذوق.'],
    exos: [{ q: 'Écrivez la première phrase d’un souvenir en situant le lieu et le moment.', r: 'Ex. : C’était un matin d’hiver, dans la petite cour de la maison de ma grand-mère, à Meknès.' }],
    quiz: [{ q: 'La fin d’un récit de souvenir contient souvent…', o: ['un commentaire de l’adulte au présent', 'une liste de dates', 'une recette'], a: 0, why: 'L’adulte juge son souvenir.' }]
  },
  argumenter: {
    astuce: ['Chaque paragraphe = A.E.E. : un Argument, une Explication, un Exemple.', 'كل فقرة = حجة + تفسير + مثال.'],
    exos: [{ q: 'Formulez la thèse de Victor Hugo dans Le Dernier Jour.', r: 'La peine de mort est cruelle et inutile ; il faut l’abolir.' },
      { q: 'Trouvez un exemple tiré d’Antigone pour l’argument : « la conscience peut s’opposer à la loi ».', r: 'Antigone enterre Polynice malgré l’interdiction de Créon, parce que sa conscience le lui ordonne.' }],
    quiz: [{ q: 'La conclusion d’un texte argumentatif contient…', o: ['un bilan et une ouverture', 'un nouvel argument', 'une introduction'], a: 0, why: 'On résume puis on ouvre.' }]
  },
  'dj-hugo': {
    astuce: ['Hugo = 3 vies : poète (Les Contemplations), romancier (Les Misérables), militant (contre la peine de mort, exil de 19 ans).', 'هوغو = ثلاث حيوات: شاعر، روائي، مناضل.'],
    exos: [{ q: 'Citez deux autres œuvres de Victor Hugo.', r: 'Les Misérables (1862), Notre-Dame de Paris (1831), Claude Gueux (1834), Les Contemplations (1856) : deux au choix.' }],
    quiz: [{ q: 'En quelle année la peine de mort a-t-elle été abolie en France ?', o: ['1981', '1829', '1900'], a: 0, why: 'Par la loi Badinter, en 1981.' }]
  },
  'dj-these': {
    astuce: ['Roman à thèse = un roman avocat : il plaide une cause. Ici, l’avocat défend l’accusé… contre la guillotine.', 'رواية الأطروحة = رواية محامية تدافع عن قضية.'],
    exos: [{ q: 'Pourquoi le condamné n’a-t-il ni nom ni crime précis ?', r: 'Pour que tout lecteur puisse s’identifier à lui : Hugo condamne la peine de mort pour tous, quel que soit le crime.' }],
    quiz: [{ q: 'La préface de 1832 est…', o: ['un texte argumentatif signé par Hugo', 'un poème', 'une lettre de Marie'], a: 0, why: 'Hugo y expose clairement ses arguments.' }]
  },
  'dj-journal': {
    astuce: ['Journal = je + date/heure + présent. Monologue intérieur = les pensées en direct, sans filtre.', 'اليوميات = أنا + التاريخ/الساعة + الحاضر. المونولوج = الأفكار مباشرة.'],
    exos: [{ q: 'Relevez un indice qui montre que le roman est un journal.', r: 'Les heures notées (« Six heures du matin », « Dix heures », « Une heure ») et le « je » qui écrit au présent.' }],
    quiz: [{ q: 'Le monologue intérieur rapporte…', o: ['les pensées du personnage', 'un dialogue à deux', 'une description'], a: 0, why: 'Il parle à lui-même.' }]
  },
  'dj-structure': {
    astuce: ['Les 3 lieux = 3 parties : Bicêtre (1-21), la Conciergerie (22-47), l’Hôtel de Ville (48-49). B-C-H, comme un compte à rebours.', 'ثلاثة أمكنة = ثلاثة أجزاء: بيسيتر، الكونسيرجري، دار البلدية.'],
    exos: [{ q: 'Dans quel lieu se passe la visite de Marie ? Dans quelle partie ?', r: 'À la Conciergerie, dans la 2e partie (ch. XLIII).' }],
    quiz: [{ q: 'Combien de chapitres compte le roman ?', o: ['49', '12', '33'], a: 0, why: '49 chapitres de longueur variable.' }]
  },
  'dj-arguments': {
    astuce: ['Les arguments de Hugo, en 4 mots : CRUELLE (l’attente), INUTILE (elle n’empêche pas le crime), INJUSTE (la famille souffre), IRRÉPARABLE (une erreur ne se corrige pas).', 'حجج هوغو: قاسية، غير مجدية، ظالمة، لا يمكن إصلاحها.'],
    exos: [{ q: 'Quel argument illustre l’histoire du friauche ?', r: 'La société fabrique les criminels par la misère et l’abandon ; tuer ne corrige pas cette cause.' },
      { q: 'Quel argument illustre la foule de la place de Grève ?', r: 'Les exécutions publiques n’ont aucune valeur d’exemple : elles deviennent un spectacle et rendent la foule cruelle.' }],
    quiz: [{ q: 'L’argument « une erreur judiciaire ne se répare pas » montre que la peine est…', o: ['irréparable', 'douce', 'rapide'], a: 0, why: 'On ne peut pas ressusciter un innocent.' }]
  },
  'an-anouilh': {
    astuce: ['1944 : l’année de la Libération de Paris. Antigone est jouée en février, six mois avant.', '1944: سنة تحرير باريس، والمسرحية عُرضت في فبراير قبل ستة أشهر.'],
    exos: [{ q: 'Qu’est-ce qu’une réécriture ? Appliquez à Antigone.', r: 'C’est reprendre une œuvre ancienne en la transformant. Anouilh reprend l’Antigone de Sophocle mais la modernise : prose, langage familier, objets modernes.' }],
    quiz: [{ q: 'Qui a écrit la première Antigone ?', o: ['Sophocle', 'Molière', 'Hugo'], a: 0, why: 'Le poète grec Sophocle, Ve siècle av. J.-C.' }]
  },
  'an-tragedie': {
    astuce: ['Tragédie = un piège qui se referme : le Chœur dit que la machine est « bien huilée ». On sait la fin, et c’est cela qui fait peur.', 'التراجيديا = فخ ينغلق: نعرف النهاية، وهذا ما يخيف.'],
    exos: [{ q: 'Citez deux éléments de la tragédie antique gardés par Anouilh.', r: 'Le Chœur (et le Prologue), le destin connu d’avance, la mort des héros, l’unité de lieu.' },
      { q: 'Citez deux éléments modernes.', r: 'La prose et le langage familier, les objets modernes (cartes, voitures, café), des personnages comme la Nourrice et les gardes.' }],
    quiz: [{ q: 'Dans la tragédie, le héros est écrasé par…', o: ['le destin (la fatalité)', 'le hasard heureux', 'la comédie'], a: 0, why: 'La fatalité.' }]
  },
  'an-theatre': {
    astuce: ['Didascalies = les indications en italique pour le metteur en scène (le « mode d’emploi »). Réplique = ce que dit un personnage ; tirade = une longue réplique.', 'الإرشادات المسرحية = «دليل الاستعمال» بالخط المائل. الرد = كلام شخصية؛ الطيرادة = رد طويل.'],
    exos: [{ q: 'Quelle différence entre un monologue et une tirade ?', r: 'Le monologue : un personnage seul parle (à lui-même ou au public). La tirade : une longue réplique devant un autre personnage.' },
      { q: 'À quoi servent les didascalies ?', r: 'Elles indiquent les gestes, les déplacements, le ton, le décor : elles aident à imaginer la mise en scène.' }],
    quiz: [{ q: 'Un échange très rapide de répliques courtes s’appelle…', o: ['une stichomythie', 'une tirade', 'un aparté'], a: 0, why: 'Il montre un affrontement vif.' },
      { q: 'Une réplique dite à part, que les autres personnages ne sont pas censés entendre, est…', o: ['un aparté', 'un monologue', 'une didascalie'], a: 0, why: 'L’aparté est entendu du public seul.' }]
  },
  'an-personnages': {
    astuce: ['Antigone dit NON (refus, pureté, enfance) ; Créon dit OUI (pouvoir, compromis, vie adulte). Ismène est entre les deux : elle dit « oui » par peur.', 'أنتيغون تقول لا، كريون يقول نعم، وإسمين بينهما: تقول نعم خوفا.'],
    exos: [{ q: 'Pourquoi Créon veut-il sauver Antigone ?', r: 'Parce qu’elle est sa nièce et la fiancée de son fils ; il veut étouffer l’affaire et la renvoyer chez elle.' }],
    quiz: [{ q: 'Antigone refuse surtout…', o: ['le compromis et le « petit bonheur »', 'son frère', 'la Nourrice'], a: 0, why: 'Elle veut tout ou rien.' }]
  },
  'an-structure': {
    astuce: ['Retiens 5 – 6 – 2 : 5 parties d’exposition, 6 de nœud, 2 de dénouement (13 parties en tout).', 'تذكّر 5 – 6 – 2: خمسة للعرض، ستة للعقدة، اثنان للحل.'],
    exos: [{ q: 'Situez la scène où le garde annonce que le corps a été recouvert.', r: 'Au début du nœud (partie 6) : c’est le ressort qui lance l’action tragique.' }],
    quiz: [{ q: 'L’exposition de la pièce comprend…', o: ['le Prologue et les premières rencontres d’Antigone', 'la mort d’Hémon', 'le récit du Messager'], a: 0, why: 'Parties 1 à 5.' }]
  }
};
