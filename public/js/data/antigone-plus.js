// Antigone (Anouilh): more words (level 2 « Plus », level 3 « Expert ») and more exam-type questions per part.
// Our own words: the questions refer to the part of the play, never to a quoted line of Anouilh.
// keys: groups of accepted words for the offline check ("a|b" = a or b).

export default {
  1: {
    vocab: [
      { w: 'Un personnage', d: 'Une personne qui joue un rôle dans une pièce ou un récit.', a: 'شخصية', lv: 2 },
      { w: 'Le rideau', d: 'Le grand tissu qui cache ou découvre la scène au théâtre.', a: 'الستار', lv: 2 },
      { w: 'Un roi', d: 'L’homme qui gouverne un royaume.', a: 'ملك', lv: 2 },
      { w: 'Gouverner', d: 'Diriger un pays.', a: 'حكم', lv: 2 },
      { w: 'L’exposition', d: 'Le début d’une pièce, qui présente les personnages et la situation.', a: 'العرض، المشهد التمهيدي', lv: 3 },
      { w: 'Le suspense', d: 'L’attente inquiète de ce qui va arriver.', a: 'التشويق', lv: 3 },
      { w: 'Un usurpateur', d: 'Celui qui prend un pouvoir qui ne lui revient pas.', a: 'مغتصب السلطة', lv: 3 },
      { w: 'La distanciation', d: 'Procédé qui rappelle au spectateur qu’il est au théâtre.', a: 'التغريب، كسر الإيهام', lv: 3 }
    ],
    questions: [
      { q: 'Qui est le Prologue et quel est son rôle ?', pts: 1, keys: ['personnage', 'présente|raconte|annonce'],
        model: 'Le Prologue est un personnage qui s’adresse au public : il présente les personnages et raconte l’histoire qui précède la pièce.' },
      { q: 'Citez trois personnages présentés par le Prologue.', pts: 1.5, keys: ['Antigone|Ismène', 'Créon|Hémon', 'Eurydice|Nourrice|Messager|gardes'],
        model: 'Antigone, Ismène, Hémon, Créon, Eurydice, la Nourrice, le Messager et les gardes.' },
      { q: 'Qui sont Étéocle et Polynice ? Que leur est-il arrivé ?', pts: 1, keys: ['frères|fils d’Œdipe|Œdipe', 'tués|morts|entretués|combat'],
        model: 'Ce sont les deux frères d’Antigone, fils d’Œdipe : ils se sont battus pour le trône de Thèbes et se sont entretués.' },
      { q: 'Quelle décision Créon a-t-il prise au sujet des deux frères ?', pts: 1, keys: ['Étéocle|funérailles|enterré', 'Polynice|sans sépulture|pourrir|interdit'],
        model: 'Il a offert des funérailles à Étéocle et interdit, sous peine de mort, d’enterrer Polynice, qu’il laisse pourrir au soleil.' },
      { q: 'Selon vous, est-ce une bonne idée d’annoncer la fin de la pièce dès le début ? Justifiez.', pts: 1, keys: ['oui|non', 'suspense|tragédie|destin|comment|pourquoi'],
        model: 'Oui, à mon avis : comme on connaît la fin, on ne se demande plus ce qui va arriver mais pourquoi et comment les personnages vont vers leur destin, ce qui est le propre de la tragédie.' }
    ]
  },
  2: {
    vocab: [
      { w: 'Sur la pointe des pieds', d: 'Doucement, pour ne pas faire de bruit.', a: 'على أطراف الأصابع', lv: 2 },
      { w: 'Un rendez-vous', d: 'Une rencontre prévue avec quelqu’un.', a: 'موعد', lv: 2 },
      { w: 'L’honneur', d: 'La bonne réputation d’une personne ou d’une famille.', a: 'الشرف', lv: 2 },
      { w: 'Menacer', d: 'Dire qu’on va faire du mal ou punir.', a: 'هدّد', lv: 2 },
      { w: 'Le double sens', d: 'Le fait qu’un mot puisse avoir deux significations.', a: 'المعنى المزدوج', lv: 3 },
      { w: 'L’ironie tragique', d: 'Quand le spectateur sait ce que le personnage ignore.', a: 'السخرية التراجيدية', lv: 3 },
      { w: 'Évasif', d: 'Qui ne répond pas clairement.', a: 'مراوغ', lv: 3 },
      { w: 'Poétique', d: 'Qui exprime les choses avec beauté et émotion.', a: 'شعري', lv: 3 }
    ],
    questions: [
      { q: 'À quel moment de la journée se passe cette scène ? D’où revient Antigone ?', pts: 1, keys: ['aube|matin|quatre heures', 'dehors|jardin|sortie|Polynice'],
        model: 'La scène se passe à l’aube ; Antigone revient de dehors : elle a passé la nuit hors du palais (pour enterrer Polynice).' },
      { q: 'Que croit la Nourrice ?', pts: 1, keys: ['amour|amoureux|rendez-vous', 'garçon|homme'],
        model: 'Elle croit qu’Antigone avait un rendez-vous d’amour avec un garçon.' },
      { q: 'Qu’est-ce qu’une didascalie ? Donnez un exemple tiré de cette scène.', pts: 1, keys: ['indication|metteur en scène|acteur|italique', 'pointe des pieds|entre|exemple|geste'],
        model: 'Une didascalie est une indication pour la mise en scène (gestes, ton, déplacements). Exemple : Antigone entre sur la pointe des pieds.' },
      { q: 'Montrez que le spectateur en sait plus que la Nourrice.', pts: 1, keys: ['Prologue|sait|devine', 'Polynice|enterrer'],
        model: 'Grâce au Prologue, le spectateur devine qu’Antigone est sortie pour enterrer Polynice, alors que la Nourrice pense à un amoureux.' },
      { q: 'Que pensez-vous de l’attitude de la Nourrice envers Antigone ? Justifiez.', pts: 1, keys: ['aime|protège|inquiète|sévère', 'mère|enfant|honneur'],
        model: 'À mon avis, la Nourrice est sévère mais elle aime Antigone comme une mère : sa colère vient de son inquiétude.' }
    ]
  },
  3: {
    vocab: [
      { w: 'Obéir', d: 'Faire ce qu’on vous ordonne.', a: 'أطاع', lv: 2 },
      { w: 'La peur', d: 'Le sentiment qu’on ressent face au danger.', a: 'الخوف', lv: 2 },
      { w: 'Convaincre', d: 'Amener quelqu’un à penser comme soi.', a: 'أقنع', lv: 2 },
      { w: 'La foule', d: 'Un très grand nombre de personnes réunies.', a: 'الحشد', lv: 2 },
      { w: 'Une antithèse', d: 'Figure qui oppose deux idées ou deux personnages.', a: 'الطباق، التضاد', lv: 3 },
      { w: 'La prudence', d: 'Le fait d’éviter les dangers.', a: 'الحذر', lv: 3 },
      { w: 'Un dilemme', d: 'Un choix difficile entre deux solutions.', a: 'معضلة', lv: 3 },
      { w: 'La lucidité', d: 'Le fait de voir les choses comme elles sont.', a: 'الوعي، صفاء الذهن', lv: 3 }
    ],
    questions: [
      { q: 'Pourquoi Ismène n’a-t-elle pas dormi de la nuit ?', pts: 1, keys: ['réfléchi|pensé', 'peur|projet|Polynice'],
        model: 'Elle a réfléchi au projet d’enterrer Polynice et elle a peur.' },
      { q: 'Quel argument d’Ismène est fondé sur le pouvoir de Créon ?', pts: 1, keys: ['roi|Créon', 'mourir|tuer|mort'],
        model: 'Créon est le roi : il les fera mourir si elles désobéissent.' },
      { q: 'Pourquoi Ismène se dit-elle plus raisonnable ?', pts: 1, keys: ['aînée', 'réfléchit|raison'],
        model: 'Parce qu’elle est l’aînée et qu’elle réfléchit avant d’agir.' },
      { q: 'Relevez deux traits de caractère d’Antigone dans cette scène.', pts: 1, keys: ['intransigeante|déterminée|têtue', 'courageuse|révoltée|juste'],
        model: 'Antigone est intransigeante (elle refuse de « comprendre ») et courageuse : elle veut faire ce qui est juste malgré le danger.' },
      { q: 'Laquelle des deux sœurs a raison selon vous ? Justifiez votre réponse.', pts: 1, keys: ['Antigone|Ismène', 'juste|devoir|vie|prudent|loi'],
        model: 'À mon avis, Antigone a raison, car il faut défendre ce qui est juste ; mais je comprends Ismène, qui veut vivre et a peur de la mort.' }
    ]
  },
  4: {
    vocab: [
      { w: 'Promettre', d: 'S’engager à faire quelque chose.', a: 'وعد', lv: 2 },
      { w: 'Une chienne', d: 'La femelle du chien.', a: 'كلبة', lv: 2 },
      { w: 'Caresser', d: 'Toucher doucement avec tendresse.', a: 'داعب', lv: 2 },
      { w: 'Avoir froid', d: 'Sentir que la température est trop basse.', a: 'شعر بالبرد', lv: 2 },
      { w: 'Le registre pathétique', d: 'Ton qui cherche à émouvoir le spectateur.', a: 'السجل المؤثر', lv: 3 },
      { w: 'Un pressentiment', d: 'Le sentiment vague que quelque chose va arriver.', a: 'إحساس مسبق', lv: 3 },
      { w: 'La tendresse', d: 'Un sentiment d’affection douce.', a: 'الحنان', lv: 3 },
      { w: 'Un testament', d: 'Les dernières volontés d’une personne avant sa mort.', a: 'وصية', lv: 3 }
    ],
    questions: [
      { q: 'Comment la Nourrice console-t-elle Antigone ?', pts: 1, keys: ['café', 'frictionne|parle doucement|caresse'],
        model: 'Elle lui prépare du café, la frictionne et lui parle doucement.' },
      { q: 'Que demande Antigone à la Nourrice au sujet de Douce ?', pts: 1, keys: ['s’occuper|caresser|parler', 'pas attendre|si elle n’est plus là'],
        model: 'Elle lui fait promettre de s’occuper de sa chienne Douce si elle n’est plus là : la caresser, lui parler, ne pas la laisser attendre à la porte.' },
      { q: 'Relevez deux mots qui montrent la fragilité d’Antigone dans cette scène.', pts: 1, keys: ['froid|peur', 'petite fille|enfant|fragile|consoler'],
        model: 'Elle a froid, elle a peur, elle redevient une petite fille qui veut être consolée.' },
      { q: 'Pourquoi la Nourrice ne comprend-elle pas les demandes d’Antigone ?', pts: 1, keys: ['ignore|sait pas|ne connaît pas', 'mourir|Polynice|projet'],
        model: 'Parce qu’elle ignore qu’Antigone a enterré Polynice et qu’elle va mourir.' },
      { q: 'Cette scène vous a-t-elle ému(e) ? Justifiez votre réponse.', pts: 1, keys: ['oui|non|ému', 'mort|adieu|chienne|enfant|fragile'],
        model: 'Oui, elle m’a ému, car Antigone, si forte devant Ismène, se montre fragile et fait ses adieux sans le dire, en pensant à sa chienne.' }
    ]
  },
  5: {
    vocab: [
      { w: 'Pardonner', d: 'Ne plus en vouloir à quelqu’un.', a: 'سامح', lv: 2 },
      { w: 'Se maquiller', d: 'Mettre des produits de beauté sur son visage.', a: 'تزيّنت، وضعت مساحيق', lv: 2 },
      { w: 'Épouser', d: 'Se marier avec quelqu’un.', a: 'تزوّج', lv: 2 },
      { w: 'Un enfant', d: 'Un garçon ou une fille jeune.', a: 'طفل', lv: 2 },
      { w: 'Un aveu', d: 'Le fait de dire une vérité cachée.', a: 'اعتراف', lv: 3 },
      { w: 'L’irréel du passé', d: 'Ce qui aurait pu arriver mais n’est pas arrivé (conditionnel passé).', a: 'غير الواقع في الماضي', lv: 3 },
      { w: 'Un sacrifice', d: 'Le fait de renoncer à quelque chose de précieux.', a: 'تضحية', lv: 3 },
      { w: 'Désemparé', d: 'Qui ne sait plus quoi faire.', a: 'حائر، تائه', lv: 3 }
    ],
    questions: [
      { q: 'Pourquoi Antigone demande-t-elle pardon à Hémon ?', pts: 1, keys: ['dispute|veille', 'robe|Ismène|maquill'],
        model: 'Pour leur dispute de la veille : elle s’était maquillée et avait mis une robe d’Ismène pour lui plaire.' },
      { q: 'De quel enfant Antigone parle-t-elle à Hémon ?', pts: 1, keys: ['petit garçon|fils|enfant', 'auraient|aurait|pu avoir'],
        model: 'Du petit garçon qu’ils auraient pu avoir ensemble et qu’elle aurait protégé contre tout.' },
      { q: 'Quelle question Antigone se pose-t-elle sur l’amour d’Hémon ?', pts: 1, keys: ['aime|amour', 'Ismène|elle|vraiment'],
        model: 'Elle veut être sûre qu’il l’aime vraiment, elle, et non sa sœur Ismène.' },
      { q: 'Qu’annonce Antigone à Ismène à la fin de la scène ?', pts: 1, keys: ['trop tard|déjà', 'allée|cette nuit|enterré'],
        model: 'Elle lui annonce qu’il est trop tard : elle est déjà allée recouvrir Polynice cette nuit.' },
      { q: 'Que pensez-vous de la manière dont Antigone quitte Hémon ? Justifiez.', pts: 1, keys: ['cruel|dur|protège|courage|triste', 'aim|amour|mourir|explication'],
        model: 'Je trouve cette séparation dure pour Hémon, qui ne comprend pas ; mais Antigone le fait par amour, pour ne pas l’entraîner dans sa mort.' }
    ]
  },
  6: {
    vocab: [
      { w: 'Trembler', d: 'Être agité de petits mouvements, à cause de la peur.', a: 'ارتجف', lv: 2 },
      { w: 'Une pelle', d: 'Outil qui sert à creuser ou à ramasser la terre.', a: 'مجرفة', lv: 2 },
      { w: 'Surveiller', d: 'Observer avec attention pour contrôler.', a: 'راقب', lv: 2 },
      { w: 'Se taire', d: 'Ne rien dire.', a: 'سكت', lv: 2 },
      { w: 'Un opposant', d: 'Une personne qui lutte contre le pouvoir.', a: 'معارض', lv: 3 },
      { w: 'Le comique', d: 'Ce qui fait rire.', a: 'الهزلي، المضحك', lv: 3 },
      { w: 'Une hiérarchie', d: 'Un ordre de grades, du plus bas au plus haut.', a: 'تسلسل هرمي', lv: 3 },
      { w: 'La raison d’État', d: 'L’intérêt du pays, mis au-dessus de tout.', a: 'مصلحة الدولة', lv: 3 }
    ],
    questions: [
      { q: 'Quelle nouvelle le garde annonce-t-il à Créon ?', pts: 1, keys: ['terre', 'corps|Polynice'],
        model: 'Quelqu’un a jeté de la terre sur le corps de Polynice pendant la nuit.' },
      { q: 'Quel indice a-t-on trouvé près du corps ?', pts: 1, keys: ['pelle', 'enfant|rouillée'],
        model: 'Une petite pelle d’enfant, toute rouillée.' },
      { q: 'Qui Créon soupçonne-t-il d’abord ?', pts: 1, keys: ['complot|opposants|amis de Polynice', 'prêtres|politique'],
        model: 'Il pense à un complot politique : les amis de Polynice, les opposants, peut-être les prêtres.' },
      { q: 'Pourquoi la pelle d’enfant est-elle un indice important pour le spectateur ?', pts: 1, keys: ['Antigone|enfance', 'coupable|appartenait|jouait'],
        model: 'Parce qu’elle fait penser à Antigone : c’est un jouet d’enfant, comme celle qu’elle avait petite. Le spectateur comprend qu’elle est la coupable.' },
      { q: 'Que pensez-vous de la réaction de Créon, qui veut tout garder secret ? Justifiez.', pts: 1, keys: ['ordre|pouvoir|scandale|peur', 'peuple|secret|mensonge'],
        model: 'À mon avis, Créon pense d’abord à son pouvoir : il veut éviter un scandale qui troublerait l’ordre, même si cela l’oblige à cacher la vérité au peuple.' }
    ]
  },
  7: {
    vocab: [
      { w: 'Tendu', d: 'Étiré au maximum, prêt à se détendre.', a: 'مشدود', lv: 2 },
      { w: 'L’espoir', d: 'Le fait d’attendre quelque chose de bon.', a: 'الأمل', lv: 2 },
      { w: 'Un innocent', d: 'Une personne qui n’a rien fait de mal.', a: 'بريء', lv: 2 },
      { w: 'Crier', d: 'Parler très fort, pousser des cris.', a: 'صرخ', lv: 2 },
      { w: 'Le destin', d: 'Une force qui décide de la vie des hommes.', a: 'القدر', lv: 3 },
      { w: 'Une comparaison', d: 'Figure qui rapproche deux choses avec un outil (comme…).', a: 'تشبيه', lv: 3 },
      { w: 'Un commentaire', d: 'Une explication donnée sur une action.', a: 'تعليق', lv: 3 },
      { w: 'Reposant', d: 'Qui calme, qui donne du repos.', a: 'مريح', lv: 3 }
    ],
    questions: [
      { q: 'À qui le Chœur s’adresse-t-il dans cette scène ?', pts: 1, keys: ['public|spectateurs'],
        model: 'Le Chœur s’adresse directement au public.' },
      { q: 'Selon le Chœur, qu’y a-t-il dans le drame qu’il n’y a pas dans la tragédie ?', pts: 1, keys: ['espoir', 'méchants|innocents|sauvé'],
        model: 'Dans le drame, il y a des méchants, des innocents et de l’espoir ; dans la tragédie, il n’y a plus d’espoir.' },
      { q: 'Pourquoi le Chœur dit-il que la tragédie est « reposante » ?', pts: 1, keys: ['espoir|tout est joué|sait', 'fin|plus rien|crier'],
        model: 'Parce qu’on sait que tout est joué, il n’y a plus d’espoir : on n’a plus qu’à attendre la fin.' },
      { q: 'Relevez un mot qui montre que l’action est maintenant lancée.', pts: 1, keys: ['ressort|machine|marche|déroule'],
        model: 'Le ressort est tendu, la machine est en marche : tout se déroule tout seul.' },
      { q: 'Préférez-vous les histoires qui finissent bien ou les tragédies ? Justifiez.', pts: 1, keys: ['bien|tragédie|préfère', 'espoir|réfléchir|émotion|exemple'],
        model: 'Je préfère les tragédies, car elles font réfléchir sur le destin et les grands choix, même si les histoires qui finissent bien donnent de l’espoir.' }
    ]
  },
  8: {
    vocab: [
      { w: 'Les mains liées', d: 'Les mains attachées, pour qu’on ne puisse pas s’échapper.', a: 'مكتوفة اليدين', lv: 2 },
      { w: 'Creuser', d: 'Faire un trou dans la terre.', a: 'حفر', lv: 2 },
      { w: 'Avouer', d: 'Reconnaître qu’on a fait quelque chose.', a: 'اعترف', lv: 2 },
      { w: 'Bousculer', d: 'Pousser quelqu’un brutalement.', a: 'دفع بعنف', lv: 2 },
      { w: 'Incrédule', d: 'Qui ne veut pas ou ne peut pas croire.', a: 'غير مصدّق', lv: 3 },
      { w: 'La vulgarité', d: 'Le manque de délicatesse et de politesse.', a: 'الابتذال، الفظاظة', lv: 3 },
      { w: 'Un flagrant délit', d: 'Quand on est surpris en train de commettre une faute.', a: 'التلبس', lv: 3 },
      { w: 'Une silhouette', d: 'La forme d’une personne vue de loin.', a: 'هيئة، ظِلّ', lv: 3 }
    ],
    questions: [
      { q: 'Comment les gardes ont-ils surpris Antigone ?', pts: 1, keys: ['plein jour|midi', 'grattait|creusait|mains|terre'],
        model: 'Ils l’ont surprise en plein jour, à midi, en train de gratter la terre avec ses mains pour recouvrir le corps de Polynice.' },
      { q: 'De quoi parlent les gardes entre eux pendant qu’ils tiennent Antigone ?', pts: 1, keys: ['récompense', 'fête'],
        model: 'Ils parlent de la récompense qu’ils vont recevoir et de la fête qu’ils feront.' },
      { q: 'À quoi le garde compare-t-il Antigone en train de creuser ? Quelle est cette figure ?', pts: 1, keys: ['bête|animal', 'comparaison'],
        model: 'Il la compare à une bête qui creuse la terre : c’est une comparaison.' },
      { q: 'Quelle est la réaction de Créon quand il apprend qui est la coupable ?', pts: 1, keys: ['incrédule|croit pas|surpris', 'demande|vrai|avoue'],
        model: 'Il est incrédule : il demande à Antigone si c’est vrai, et elle avoue.' },
      { q: 'Que pensez-vous des gardes dans cette scène ? Justifiez votre réponse.', pts: 1, keys: ['indifférents|vulgaires|brutaux|pensent', 'récompense|argent|fête'],
        model: 'Je trouve les gardes indifférents et vulgaires : ils ne pensent qu’à leur récompense et à la fête, pas au sort de la jeune fille.' }
    ]
  },
  9: {
    vocab: [
      { w: 'Un navire', d: 'Un grand bateau.', a: 'سفينة', lv: 2 },
      { w: 'Une tempête', d: 'Un vent très violent, souvent avec la pluie.', a: 'عاصفة', lv: 2 },
      { w: 'Recommencer', d: 'Faire de nouveau.', a: 'أعاد، استأنف', lv: 2 },
      { w: 'Libérer', d: 'Rendre la liberté.', a: 'أطلق سراح', lv: 2 },
      { w: 'Le pragmatisme', d: 'L’attitude de celui qui agit selon ce qui est utile et possible.', a: 'البراغماتية، الواقعية', lv: 3 },
      { w: 'Un argument', d: 'Une raison donnée pour convaincre.', a: 'حجة', lv: 3 },
      { w: 'Se salir les mains', d: 'Accepter de faire des choses peu honorables pour agir.', a: 'تلطيخ اليدين', lv: 3 },
      { w: 'Un idéal', d: 'Ce qui est parfait et qu’on cherche à atteindre.', a: 'مثال أعلى', lv: 3 }
    ],
    questions: [
      { q: 'Que propose Créon à Antigone pour étouffer l’affaire ?', pts: 1, keys: ['chambre|malade', 'épouser Hémon|gardes se tairont|taire'],
        model: 'Elle rentrera dans sa chambre, dira qu’elle est malade et épousera Hémon ; les gardes se tairont.' },
      { q: 'Que répond Antigone si on la libère ?', pts: 1, keys: ['recommencera|recommencer'],
        model: 'Elle répond qu’elle recommencera.' },
      { q: 'Qu’est-ce que Créon pense des rites funéraires ?', pts: 1, keys: ['vides|comédie|inutiles', 'prêtres'],
        model: 'Pour lui, ce sont des gestes vides, une « comédie » des prêtres.' },
      { q: 'Que veut dire Créon avec l’image du navire dans la tempête ?', pts: 1, keys: ['pays|État|Thèbes|gouverner', 'quelqu’un|barre|dire oui|mains'],
        model: 'Le navire représente l’État : dans la crise, il faut que quelqu’un prenne la barre et dise « oui », même en se salissant les mains.' },
      { q: 'Créon a-t-il raison de dire qu’il faut accepter de se salir les mains pour gouverner ? Justifiez.', pts: 1, keys: ['oui|non|raison|en partie|à mon avis', 'ordre|pays|morale|juste|exemple'],
        model: 'En partie : gouverner oblige à faire des choix difficiles pour garder l’ordre, mais à mon avis un chef ne doit jamais aller contre la justice et la morale.' }
    ]
  },
  10: {
    vocab: [
      { w: 'Un voyou', d: 'Un jeune homme malhonnête et violent.', a: 'شقي، مشاغب', lv: 2 },
      { w: 'Vieillir', d: 'Devenir vieux.', a: 'شاخ', lv: 2 },
      { w: 'Le pouvoir', d: 'Le fait de commander, de gouverner.', a: 'السلطة', lv: 2 },
      { w: 'Condamner', d: 'Déclarer quelqu’un coupable et le punir.', a: 'أدان، حكم على', lv: 2 },
      { w: 'L’intransigeance', d: 'Le refus total de faire des concessions.', a: 'التشدد، عدم المساومة', lv: 3 },
      { w: 'Le compromis', d: 'Un accord où chacun cède une partie.', a: 'التسوية', lv: 3 },
      { w: 'Défigurer', d: 'Abîmer le visage au point de le rendre méconnaissable.', a: 'شوّه', lv: 3 },
      { w: 'La pureté', d: 'Le fait de rester entier, sans compromis ni tache.', a: 'النقاء', lv: 3 }
    ],
    questions: [
      { q: 'Quelle vérité Créon révèle-t-il sur Étéocle et Polynice ?', pts: 1, keys: ['voyous|sans honneur', 'plaisir|argent|pouvoir'],
        model: 'Que c’étaient deux jeunes voyous sans honneur, qui ne pensaient qu’au plaisir, à l’argent et au pouvoir.' },
      { q: 'Pourquoi Créon ne sait-il pas quel frère il a enterré ?', pts: 1, keys: ['corps|abîmés|défigurés', 'méconnaissables|reconnaître'],
        model: 'Parce que leurs corps étaient si abîmés qu’il n’a pas pu les reconnaître.' },
      { q: 'Quel mot fait réagir Antigone et relance sa révolte ?', pts: 1, keys: ['bonheur'],
        model: 'C’est le mot « bonheur ».' },
      { q: 'Pourquoi Antigone refuse-t-elle qu’Ismène meure avec elle ?', pts: 1, keys: ['choisi la vie|vivre', 'trop tard|pas fait|refusé'],
        model: 'Parce qu’Ismène a choisi la vie et a refusé de l’aider : il est trop tard pour partager sa mort.' },
      { q: 'Préférez-vous un petit bonheur tranquille ou un idéal absolu, comme Antigone ? Justifiez.', pts: 1, keys: ['bonheur|idéal|absolu', 'compromis|vie|rêve|exemple'],
        model: 'Je préfère un bonheur simple, mais je comprends Antigone : refuser les compromis, c’est rester fidèle à soi-même, même si cela coûte la vie.' }
    ]
  },
  11: {
    vocab: [
      { w: 'Un fils', d: 'L’enfant garçon de ses parents.', a: 'ابن', lv: 2 },
      { w: 'Reculer', d: 'Revenir en arrière, renoncer.', a: 'تراجع', lv: 2 },
      { w: 'S’enfuir', d: 'Partir vite pour échapper à quelque chose.', a: 'هرب', lv: 2 },
      { w: 'Folle', d: 'Qui a perdu la raison.', a: 'مجنونة', lv: 2 },
      { w: 'La désillusion', d: 'La perte d’une illusion, une déception.', a: 'خيبة الأمل', lv: 3 },
      { w: 'Le passage à l’âge adulte', d: 'Le moment où l’on cesse d’être un enfant.', a: 'الانتقال إلى سن الرشد', lv: 3 },
      { w: 'Inflexible', d: 'Qu’on ne peut pas faire changer d’avis.', a: 'صلب، لا يلين', lv: 3 },
      { w: 'Un plaidoyer', d: 'Un discours pour défendre quelqu’un.', a: 'مرافعة', lv: 3 }
    ],
    questions: [
      { q: 'Quelle solution le Chœur propose-t-il à Créon pour sauver Antigone ?', pts: 1, keys: ['folle|folie'],
        model: 'La faire passer pour folle.' },
      { q: 'Pourquoi Créon dit-il qu’il ne peut plus reculer ?', pts: 1, keys: ['voulait mourir|mourir', 'peuple sait|tout le monde|sait'],
        model: 'Parce qu’Antigone voulait mourir et que le peuple sait tout.' },
      { q: 'Que demande Créon à son fils ?', pts: 1, keys: ['accepter|être un homme', 'seul|comprendre'],
        model: 'Il lui demande d’accepter, d’être un homme et de comprendre qu’on est seul.' },
      { q: 'Comment se termine la scène pour Hémon et pour Créon ?', pts: 1, keys: ['s’enfuit|criant|part', 'seul|désemparé'],
        model: 'Hémon s’enfuit en criant ; Créon reste seul, désemparé.' },
      { q: 'Que pensez-vous de la réponse de Créon à son fils ? Justifiez.', pts: 1, keys: ['dur|cruel|roi|loi|comprends', 'fils|amour|pouvoir'],
        model: 'À mon avis, Créon fait passer son rôle de roi avant son amour de père : il reste fidèle à la loi, mais il perd la confiance de son fils.' }
    ]
  },
  12: {
    vocab: [
      { w: 'Une lettre', d: 'Un message écrit envoyé à quelqu’un.', a: 'رسالة', lv: 2 },
      { w: 'Une bague', d: 'Un bijou qu’on porte au doigt.', a: 'خاتم', lv: 2 },
      { w: 'Effacer', d: 'Faire disparaître ce qui est écrit.', a: 'محا', lv: 2 },
      { w: 'La paie', d: 'L’argent qu’on reçoit pour son travail.', a: 'الأجرة', lv: 2 },
      { w: 'La solitude', d: 'Le fait d’être seul.', a: 'الوحدة', lv: 3 },
      { w: 'Le dialogue de sourds', d: 'Une conversation où personne n’écoute l’autre.', a: 'حوار الطرشان', lv: 3 },
      { w: 'La vulnérabilité', d: 'Le fait d’être fragile, facile à blesser.', a: 'الهشاشة', lv: 3 },
      { w: 'Le doute', d: 'Le fait de ne plus être sûr.', a: 'الشك', lv: 3 }
    ],
    questions: [
      { q: 'Comment Antigone va-t-elle mourir ?', pts: 1, keys: ['emmurée|murée', 'vivante|caverne'],
        model: 'Elle sera emmurée vivante dans une caverne, hors de la ville.' },
      { q: 'De quoi le garde parle-t-il à Antigone ?', pts: 1, keys: ['paie|argent|grades', 'famille|femme'],
        model: 'Il parle de sa paie, de ses grades et de sa famille, sans s’intéresser à elle.' },
      { q: 'À qui est destinée la lettre ? Que donne Antigone au garde pour qu’il l’écrive ?', pts: 1, keys: ['Hémon', 'bague'],
        model: 'La lettre est pour Hémon ; Antigone donne une bague au garde.' },
      { q: 'Quel aveu Antigone fait-elle dans sa lettre ?', pts: 1, keys: ['sait plus|pourquoi', 'peur|meurt'],
        model: 'Elle avoue qu’elle ne sait plus très bien pourquoi elle meurt et qu’elle a peur.' },
      { q: 'Pourquoi, selon vous, Antigone fait-elle effacer ces aveux ? Justifiez.', pts: 1, keys: ['faible|faiblesse|image|fière|Hémon|souffrir', 'amour|pardon|courage'],
        model: 'À mon avis, elle ne veut pas qu’on la voie faible et elle veut épargner Hémon : elle ne garde que des mots d’amour et de pardon.' }
    ]
  },
  13: {
    vocab: [
      { w: 'Se pendre', d: 'Se tuer en s’accrochant par le cou.', a: 'شنق نفسه', lv: 2 },
      { w: 'Une épée', d: 'Une arme à longue lame.', a: 'سيف', lv: 2 },
      { w: 'Cracher', d: 'Projeter de la salive avec force.', a: 'بصق', lv: 2 },
      { w: 'La reine', d: 'La femme du roi, ou celle qui gouverne un royaume.', a: 'الملكة', lv: 2 },
      { w: 'Un récit', d: 'Le fait de raconter des événements.', a: 'سرد', lv: 3 },
      { w: 'Le hors-scène', d: 'Ce qui se passe en dehors de la scène et qu’on raconte.', a: 'ما يحدث خارج الخشبة', lv: 3 },
      { w: 'La résignation', d: 'Le fait d’accepter son sort sans se révolter.', a: 'الاستسلام', lv: 3 },
      { w: 'Un épilogue', d: 'La dernière partie, qui conclut l’histoire.', a: 'الخاتمة', lv: 3 }
    ],
    questions: [
      { q: 'Qui raconte la mort d’Antigone et d’Hémon ?', pts: 1, keys: ['Messager'],
        model: 'C’est le Messager.' },
      { q: 'Comment meurt Hémon ?', pts: 1, keys: ['épée', 'tué|tue|suicid'],
        model: 'Après avoir craché au visage de son père, il se tue avec son épée.' },
      { q: 'Que fait Eurydice en apprenant la mort de son fils ?', pts: 1, keys: ['tricot|rang', 'gorge|tranché|tue'],
        model: 'Elle finit son rang de tricot, puis se tranche la gorge.' },
      { q: 'Que dit Créon à son page à la fin ? Que montre cette réplique ?', pts: 1, keys: ['travailler|conseil|cinq heures', 'devoir|continue|roi|seul'],
        model: 'Il lui dit qu’il faut aller travailler, car un conseil l’attend à cinq heures : il continue son devoir de roi, seul, malgré la mort des siens.' },
      { q: 'Selon vous, qui est le vrai perdant de cette tragédie ? Justifiez.', pts: 1, keys: ['Créon|Antigone|Hémon', 'seul|mort|famille|perd'],
        model: 'À mon avis, c’est Créon : il a gagné sur la loi, mais il a perdu sa nièce, son fils et sa femme, et il reste seul.' }
    ]
  }
};
