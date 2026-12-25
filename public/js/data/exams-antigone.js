// Mock exams on Antigone (Jean Anouilh, 1944), one for each part not covered by a real exam, so every part has one.
// Same format as the regional exam. The play is under copyright: the extract is referenced by part, never copied.
// Sentences given for the figure-of-speech questions are practice sentences written for Miftah, not quotes.

const FICHE = { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, siècle.', pts: 1,
  keys: ['Antigone', 'Anouilh', 'tragédie|théâtre', 'XX|20|1944'],
  model: 'Titre : Antigone ; auteur : Jean Anouilh ; genre : tragédie moderne (théâtre) ; siècle : XXe siècle (pièce jouée en 1944).' };
const AVIS = ['je pense|à mon avis|selon moi|je crois|oui|non', 'car|parce que|en effet|par exemple'];
const OPINION = function (q, model) { return { q: q, pts: 1, keys: AVIS, model: model }; };
const GRILLE = 'Discours 5 pts (conformité à la consigne, cohérence de l’argumentation, structure du texte) · Langue 5 pts (vocabulaire, syntaxe, ponctuation, orthographe, conjugaison)';

export const BLANCS_AN = [
  {
    id: 'an-1', num: 1, book: 'antigone', title: 'Le Prologue présente la tragédie',
    extrait: { chapter: 1, desc: 'Le début de la pièce : le Prologue présente les personnages au public (Antigone qui va mourir, Ismène, Hémon, Créon, Eurydice, la Nourrice, le Messager, les gardes), puis raconte la mort d’Étéocle et de Polynice et l’édit de Créon.' },
    questions: [
      FICHE,
      { q: 'Qui parle dans ce passage et à qui s’adresse-t-il ?', pts: 1, keys: ['Prologue', 'public|spectateur'],
        model: 'C’est le Prologue, un personnage qui sort de l’action et s’adresse directement au public, aux spectateurs.' },
      { q: 'Vrai ou faux ? a) Hémon a d’abord été attiré par Ismène. b) Polynice a eu des funérailles solennelles. c) Créon est l’oncle d’Antigone. d) Eurydice est la mère d’Antigone.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : c’est Étéocle qui a eu des funérailles, Polynice est laissé sans sépulture. c) Vrai. d) Faux : Eurydice est la femme de Créon.' },
      { q: 'Pourquoi Étéocle et Polynice se sont-ils battus ?', pts: 1, keys: ['trône|régner|pouvoir', 'chacun son tour|un an|refusé'],
        model: 'Ils devaient régner sur Thèbes chacun son tour, un an chacun ; à la fin de son année, Étéocle a refusé de céder le trône, et Polynice est revenu attaquer la ville.' },
      { q: 'Quelle décision Créon a-t-il prise après la mort des deux frères ?', pts: 1, keys: ['Étéocle|funérailles', 'Polynice|interdit|sans sépulture', 'mort|puni'],
        model: 'Il a fait de grandes funérailles à Étéocle et interdit d’enterrer Polynice, sous peine de mort pour celui qui désobéirait.' },
      { q: 'Montrez que, dès le début, le spectateur connaît la fin de l’histoire. Quel est l’effet produit ?', pts: 1.5, keys: ['mourir|mort', 'suspense|fatalité|destin|tragédie'],
        model: 'Le Prologue annonce qu’Antigone va mourir. Il n’y a donc plus de suspense : le spectateur sait que le destin est fixé, c’est la fatalité propre à la tragédie. Il s’intéresse au comment et au pourquoi.' },
      { q: '« Les gardes jouent aux cartes comme si rien ne se passait. » Quelle figure de style reconnaissez-vous ? Que montre-t-elle ?', pts: 1, keys: ['comparaison', 'indifférence|indifférent|ordinaire'],
        model: 'Une comparaison (outil « comme si »). Elle montre l’indifférence des gardes, des gens ordinaires qui ne se sentent pas concernés par le drame.' },
      { q: 'Quel est l’intérêt de présenter tous les personnages avant le début de l’action ?', pts: 0.5, keys: ['connaître|comprendre|présenter|situation|exposition'],
        model: 'C’est la scène d’exposition : le spectateur connaît les personnages, leurs liens et la situation avant que l’action ne commence.' },
      OPINION('Créon a refusé une sépulture à Polynice parce qu’il avait attaqué sa propre ville. Cette punition vous paraît-elle juste ? Justifiez.',
        'Non, je pense qu’elle est injuste, car un mort ne peut plus nuire et sa famille a le droit de l’enterrer dignement, quelle que soit sa faute.'),
      OPINION('Aimez-vous connaître la fin d’une histoire avant de la lire ou de la voir ? Pourquoi ?',
        'Je préfère ne pas la connaître, car le suspense me donne envie de continuer. Mais connaître la fin permet aussi de mieux observer les personnages.')
    ],
    writing: {
      sujet: 'Dans Antigone, deux frères s’entretuent pour le pouvoir. Selon vous, l’amour du pouvoir peut-il détruire les liens familiaux ? Rédigez un texte argumentatif en vous appuyant sur des arguments et des exemples.',
      ar: 'في «أنتيغون» يقتتل أخوان من أجل السلطة. في رأيك، هل يمكن لحب السلطة أن يدمر الروابط العائلية؟ اكتب نصا حجاجيا معتمدا على حجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : Étéocle et Polynice se tuent pour le trône de Thèbes. Le pouvoir peut-il détruire une famille ?',
        'Oui : l’ambition rend égoïste ; héritages, entreprises familiales ou trônes divisent les frères.',
        'Mais : une famille unie, qui dialogue et partage, peut résister à la tentation du pouvoir.',
        'Conclusion : le pouvoir est un danger quand il passe avant l’amour ; il faut garder les valeurs familiales.'],
      model: [
        'Au début d’Antigone, on apprend qu’Étéocle et Polynice, deux frères, se sont tués pour le trône de Thèbes. Cette histoire pose une question toujours actuelle : l’amour du pouvoir peut-il détruire les liens familiaux ?',
        'Malheureusement, oui. Quand on désire le pouvoir ou l’argent, on devient égoïste et on oublie ceux qu’on aime. Dans la vie réelle, des frères se disputent pour un héritage ou pour diriger l’entreprise de leur père, et ne se parlent plus pendant des années.',
        'Cependant, ce n’est pas une fatalité. Une famille où l’on dialogue, où les parents apprennent le partage et où l’on respecte les règles peut résister à cette tentation. Le pouvoir peut même être partagé, si chacun accepte de céder un peu.',
        'En conclusion, l’amour du pouvoir est un vrai danger pour la famille, surtout quand il passe avant l’amour. Il faut donc garder les valeurs de solidarité et de respect.'
      ]
    }
  },
  {
    id: 'an-2', num: 2, book: 'antigone', title: 'Ismène et Antigone : la peur et le devoir',
    extrait: { chapter: 3, desc: 'La scène entre les deux sœurs, au matin : Ismène, qui n’a pas dormi, explique qu’elles ne peuvent pas enterrer Polynice : Créon les ferait mourir et la foule les insulterait. Antigone refuse de « comprendre » et renvoie sa sœur se reposer.' },
    questions: [
      FICHE,
      { q: 'Situez ce passage : qu’a fait Antigone juste avant cette scène, et avec qui ?', pts: 1, keys: ['Nourrice', 'rentr|aube|sortie|nuit'],
        model: 'Juste avant, Antigone est rentrée à l’aube et la Nourrice l’a interrogée sur sa sortie nocturne, en croyant qu’elle avait un amoureux.' },
      { q: 'Quels sont les deux arguments d’Ismène pour ne pas enterrer Polynice ?', pts: 1, keys: ['Créon|roi|loi', 'mort|mourir|foule|peuple'],
        model: 'Créon est le roi et les fera mourir ; la foule les insultera et les gardes les saisiront. Elle ajoute qu’elle est l’aînée et réfléchit plus.' },
      { q: 'Quel mot Antigone refuse-t-elle ? Que signifie ce refus ?', pts: 1.5, keys: ['comprendre', 'compromis|adultes|accepter|raison'],
        model: 'Elle refuse le mot « comprendre ». Comprendre, pour elle, c’est accepter les raisons des adultes et renoncer à ce qui est juste. Elle refuse le compromis.' },
      { q: 'Recopiez le tableau et donnez deux traits de caractère pour chaque sœur.', pts: 1, keys: ['Ismène.*(peur|prudente|raisonnable)|prudente|raisonnable', 'courage|entière|révolt|déterminée|intransigeante'],
        model: 'Ismène : prudente, raisonnable, peureuse. Antigone : courageuse, entière (intransigeante), révoltée.' },
      { q: '« Ismène tremble comme une feuille devant l’idée de la mort. » Identifiez la figure de style et donnez son effet.', pts: 1, keys: ['comparaison', 'peur'],
        model: 'C’est une comparaison (outil « comme »). Elle insiste sur la grande peur d’Ismène.' },
      { q: 'Vrai ou faux ? a) Ismène est la cadette. b) Ismène comprend un peu les raisons de Créon. c) Antigone accepte de réfléchir encore.', pts: 1.5, keys: ['faux', 'vrai'],
        model: 'a) Faux : Ismène est l’aînée. b) Vrai : elle dit comprendre un peu leur oncle. c) Faux : Antigone a déjà décidé.' },
      { q: 'Pourquoi peut-on dire qu’Antigone est seule dans son combat ?', pts: 1, keys: ['seule|personne', 'Ismène|refuse|sœur'],
        model: 'Parce que même sa sœur refuse de l’aider : personne ne la soutient, elle devra agir seule contre Créon.' },
      OPINION('Ismène a-t-elle raison d’avoir peur ? Justifiez votre réponse.',
        'Oui, je pense que sa peur est naturelle, car Créon a promis la mort à celui qui désobéirait. Mais la peur ne doit pas empêcher de défendre ce qui est juste.')
    ],
    writing: {
      sujet: 'Faut-il toujours obéir à la loi, même lorsqu’elle nous paraît injuste ? Rédigez un texte argumentatif dans lequel vous exprimez votre point de vue en vous appuyant sur des arguments et des exemples précis.',
      ar: 'هل يجب دائما طاعة القانون حتى حين يبدو لنا ظالما؟ اكتب نصا حجاجيا تعبر فيه عن وجهة نظرك معتمدا على حجج وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : Ismène obéit à Créon, Antigone désobéit. Faut-il toujours obéir à la loi ?',
        'Oui : la loi protège l’ordre et la sécurité de tous ; si chacun choisit ses lois, c’est le désordre.',
        'Mais : une loi injuste doit être contestée, par des moyens pacifiques (dialogue, pétitions, élus, justice).',
        'Conclusion : respecter la loi en général, mais avoir le courage de lutter contre l’injustice.'],
      model: [
        'Dans Antigone, Ismène refuse d’enterrer son frère parce que la loi de Créon l’interdit, alors qu’Antigone désobéit. Faut-il donc toujours obéir à la loi, même injuste ?',
        'D’un côté, la loi est nécessaire. Elle protège les plus faibles et permet de vivre ensemble. Si chacun décidait seul quelles lois respecter, ce serait le désordre : imaginez une ville où chacun choisirait de respecter ou non le code de la route.',
        'D’un autre côté, une loi n’est pas toujours juste. Dans l’histoire, des hommes et des femmes ont refusé des lois injustes pour défendre la liberté ou l’égalité. Mais il vaut mieux lutter par des moyens pacifiques : le dialogue, les associations, la justice.',
        'En conclusion, il faut respecter la loi, mais garder sa conscience. Quand une loi est injuste, le courage consiste à la contester pour la faire changer.'
      ]
    }
  },
  {
    id: 'an-3', num: 3, book: 'antigone', title: 'La peur d’Antigone et la chienne Douce',
    extrait: { chapter: 4, desc: 'Antigone, seule avec la Nourrice, redevient une petite fille : elle a froid et peur et demande à être consolée. Elle fait promettre à la Nourrice de s’occuper de sa chienne Douce « si elle n’est plus là ».' },
    questions: [
      FICHE,
      { q: 'Où et à quel moment de la journée se passe cette scène ?', pts: 1, keys: ['palais|chambre|maison', 'matin|aube'],
        model: 'Au palais de Créon, au petit matin, juste après le départ d’Ismène.' },
      { q: 'Relevez deux comportements qui montrent qu’Antigone redevient une enfant.', pts: 1, keys: ['console|blottit|frotte|réchauffe', 'peur|froid|petite'],
        model: 'Elle demande à la Nourrice de la consoler et de la réchauffer comme autrefois ; elle a peur et froid et veut entendre qu’elle est encore sa « petite ».' },
      { q: 'Que demande Antigone à la Nourrice au sujet de Douce ?', pts: 1, keys: ['caresser|parler|s’occuper', 'porte|attendre|gémir'],
        model: 'De la caresser, de lui parler comme à une personne et de ne pas la laisser attendre et gémir derrière la porte, si un jour Antigone n’est plus là.' },
      { q: 'Pourquoi la Nourrice ne comprend-elle pas les paroles d’Antigone ? Que comprend le spectateur ?', pts: 1.5, keys: ['ignore|sait pas|ne devine', 'mourir|mort|adieu'],
        model: 'La Nourrice ignore qu’Antigone a enterré son frère et risque la mort. Le spectateur, lui, sait tout : il comprend que ces paroles sont un adieu.' },
      { q: 'Quel est le registre dominant de cette scène ? Justifiez.', pts: 1, keys: ['pathétique', 'pitié|émo|peur|adieu'],
        model: 'Le registre pathétique : Antigone, fragile et effrayée, fait ses adieux sans le dire, ce qui provoque la pitié du spectateur.' },
      { q: '« Antigone se serre contre sa nourrice comme un oiseau blessé. » Identifiez la figure de style et dites ce qu’elle montre.', pts: 1, keys: ['comparaison', 'fragile|faible|peur|blessé'],
        model: 'C’est une comparaison. Elle montre la fragilité et la peur d’Antigone.' },
      { q: 'Quel lien unit Antigone et la Nourrice ? Justifiez à partir de la pièce.', pts: 1, keys: ['élevé|maternel|mère|tendresse', 'enfant|petite'],
        model: 'Un lien presque maternel : la Nourrice a élevé Antigone depuis l’enfance, elle la gronde et la console comme une mère.' },
      { q: 'Cette scène contredit-elle l’image d’une Antigone courageuse ? Expliquez.', pts: 0.5, keys: ['non|courage|malgré|peur'],
        model: 'Non : Antigone a peur, mais elle agit malgré sa peur. Son courage n’en est que plus grand.' },
      OPINION('Selon vous, le courage consiste-t-il à ne jamais avoir peur ? Justifiez.',
        'Non, je pense que le courage, c’est agir malgré sa peur, comme Antigone qui tremble mais ne renonce pas.')
    ],
    writing: {
      sujet: 'Les animaux de compagnie tiennent une grande place dans la vie de nombreuses personnes. Selon vous, quels sont les avantages et les inconvénients d’avoir un animal de compagnie ? Rédigez un texte argumentatif.',
      ar: 'تحتل الحيوانات الأليفة مكانة كبيرة في حياة كثير من الناس. في رأيك، ما مزايا وعيوب امتلاك حيوان أليف؟ اكتب نصا حجاجيا.',
      grille: GRILLE,
      plan: ['Introduction : Antigone pense à sa chienne avant de mourir. Pourquoi les animaux comptent-ils tant ?',
        'Avantages : compagnie contre la solitude, affection, sens des responsabilités, activité physique.',
        'Inconvénients : coût, temps, hygiène, difficulté pendant les voyages.',
        'Conclusion : une belle expérience si l’on est prêt à s’en occuper sérieusement.'],
      model: [
        'Avant de mourir, Antigone pense à sa chienne Douce et demande qu’on s’en occupe. Cette scène montre la place qu’un animal peut prendre dans une vie. Mais avoir un animal de compagnie n’a-t-il que des avantages ?',
        'Un animal apporte d’abord de l’affection et rompt la solitude, surtout pour les personnes âgées. Il apprend aussi aux enfants le sens des responsabilités : il faut le nourrir et le soigner chaque jour. Un chien oblige même à marcher et à sortir.',
        'Cependant, un animal coûte cher en nourriture et en soins, et il demande beaucoup de temps. Il peut salir la maison, et il devient un problème quand la famille part en voyage.',
        'En conclusion, avoir un animal est une belle expérience, à condition d’être prêt à s’en occuper sérieusement, comme d’un membre de la famille.'
      ]
    }
  },
  {
    id: 'an-4', num: 4, book: 'antigone', title: 'Le garde devant Créon',
    extrait: { chapter: 6, desc: 'Le garde Jonas, tremblant, vient annoncer à Créon que quelqu’un a jeté de la terre sur le corps de Polynice pendant la nuit ; on n’a trouvé qu’une petite pelle d’enfant rouillée. Créon pense à un complot et ordonne le silence.' },
    questions: [
      FICHE,
      { q: 'Situez ce passage : quelle scène le précède et que va-t-il se passer ensuite ?', pts: 1, keys: ['Hémon|Ismène|j’y suis allée|révèle', 'Chœur|arrest|arrêtée|gardes'],
        model: 'Juste avant, Antigone a révélé à Ismène qu’elle était déjà allée couvrir Polynice. Ensuite, le Chœur explique la tragédie, puis les gardes ramènent Antigone, arrêtée.' },
      { q: 'Qu’annonce le garde à Créon ? Quel indice a-t-on trouvé ?', pts: 1, keys: ['terre|recouvert|couvert', 'pelle'],
        model: 'Quelqu’un a recouvert de terre le corps de Polynice pendant la nuit. On n’a trouvé qu’une petite pelle d’enfant rouillée.' },
      { q: 'Qui Créon soupçonne-t-il ? Pourquoi se trompe-t-il ?', pts: 1.5, keys: ['complot|opposants|partisans|prêtres|politique', 'Antigone|nièce|enfant'],
        model: 'Il soupçonne un complot politique : les partisans de Polynice, des opposants, peut-être les prêtres. Il se trompe, car c’est sa nièce Antigone, seule, qui a agi ; la pelle d’enfant était un indice.' },
      { q: 'Relevez deux éléments qui font du garde un personnage comique.', pts: 1, keys: ['peur|tremble', 'carrière|grade|avancement|bavard|camarades'],
        model: 'Il tremble de peur et parle beaucoup ; il accuse ses camarades et ne pense qu’à sa carrière et à son avancement.' },
      { q: 'Que demande Créon au garde ? Pourquoi ?', pts: 1, keys: ['taire|silence|secret|personne', 'scandale|autorité|peuple|ordre'],
        model: 'De se taire, de découvrir le corps et de le surveiller. Il veut éviter le scandale : si le peuple apprend qu’on lui a désobéi, son autorité sera affaiblie.' },
      { q: '« Le garde bégaie, se tortille, ressemble à un écolier pris en faute. » Relevez la comparaison et dites ce qu’elle révèle du garde.', pts: 1, keys: ['écolier', 'peur|enfant|maladroit|coupable'],
        model: 'Le garde est comparé à « un écolier pris en faute » : il est maladroit et a peur, comme un enfant qui craint d’être puni.' },
      { q: 'Quel niveau de langue le garde emploie-t-il le plus souvent ? Donnez un exemple de mot de ce niveau.', pts: 0.5, keys: ['familier|courant'],
        model: 'Un niveau de langue familier (expressions simples de soldat, phrases maladroites).' },
      { q: 'Montrez que ce passage fait monter la tension dramatique.', pts: 1, keys: ['désobé|coupable|qui|mystère|danger', 'mort|punir|menace'],
        model: 'On sait qu’on a désobéi à l’édit et que le coupable risque la mort. Créon menace, cherche un coupable : le spectateur, qui sait que c’est Antigone, attend avec inquiétude son arrestation.' },
      OPINION('Le garde pense surtout à sa carrière. Que pensez-vous des personnes qui font passer leur intérêt avant tout ? Justifiez.',
        'Je pense qu’elles sont égoïstes, car elles oublient la souffrance des autres. On peut penser à son avenir sans devenir indifférent.')
    ],
    writing: {
      sujet: 'Certaines personnes exécutent les ordres sans réfléchir, d’autres refusent d’obéir quand un ordre leur paraît injuste. Quelle attitude vous paraît la plus juste ? Justifiez votre point de vue par des arguments et des exemples.',
      ar: 'بعض الناس ينفذون الأوامر دون تفكير، وآخرون يرفضون الطاعة حين يبدو لهم الأمر ظالما. أي الموقفين يبدو لك الأصوب؟ علّل رأيك بحجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : les gardes obéissent sans réfléchir, Antigone désobéit. Que faut-il faire face à un ordre ?',
        'Obéir a des avantages : discipline, efficacité, sécurité (armée, hôpital, école).',
        'Mais obéir sans réfléchir peut rendre complice d’une injustice : chacun reste responsable de ses actes.',
        'Conclusion : obéir avec réflexion et refuser ce qui va contre la conscience.'],
      model: [
        'Dans Antigone, les gardes obéissent sans jamais se poser de questions, alors qu’Antigone refuse un ordre qu’elle juge injuste. Laquelle de ces deux attitudes est la plus juste ?',
        'Obéir est souvent nécessaire. Dans une équipe, une armée ou un hôpital, chacun doit suivre les consignes pour que tout fonctionne. Sans discipline, il n’y aurait ni sécurité ni efficacité.',
        'Mais obéir sans réfléchir est dangereux. Un ordre peut être injuste, et celui qui l’exécute en devient complice. Chacun reste responsable de ses actes : on ne peut pas toujours dire « j’ai seulement obéi ».',
        'En conclusion, il faut obéir avec intelligence : respecter les règles utiles, mais refuser, calmement et avec courage, ce qui va contre sa conscience.'
      ]
    }
  },
  {
    id: 'an-5', num: 5, book: 'antigone', title: 'Le Chœur : tragédie et drame',
    extrait: { chapter: 7, desc: 'Le Chœur s’adresse seul au public : il compare la tragédie à un ressort tendu qui se déroule tout seul, puis oppose la tragédie, sans espoir et donc « reposante », au drame, où l’on espère encore et où il y a des méchants et des innocents.' },
    questions: [
      FICHE,
      { q: 'Qui parle dans ce passage ? À qui ? Quel est son rôle dans la pièce ?', pts: 1.5, keys: ['Chœur', 'public|spectateur', 'commente|explique'],
        model: 'C’est le Chœur. Il s’adresse au public. Comme dans le théâtre grec, il commente l’action et explique le sens de la tragédie.' },
      { q: 'À quel moment de la pièce se situe ce passage ? Qu’annonce-t-il ?', pts: 1, keys: ['après|garde|nœud|milieu', 'arrestation|arrêtée|Antigone|mort'],
        model: 'Il se situe après la scène de Créon et du garde, au début du nœud. Il annonce que la machine tragique est lancée : Antigone va être arrêtée et mourir.' },
      { q: 'Expliquez l’image du ressort tendu.', pts: 1, keys: ['ressort|tendu', 'tout seul|seul|fatal|destin|automatique'],
        model: 'Une fois le ressort tendu, il suffit d’un petit geste pour qu’il se déroule tout seul. De même, dans la tragédie, les événements vont jusqu’à la fin sans que personne ne puisse les arrêter : c’est la fatalité.' },
      { q: 'Recopiez et complétez le tableau : dans la tragédie / dans le drame : l’espoir, les personnages.', pts: 1.5, keys: ['tragédie.*(pas d’espoir|sans espoir)|sans espoir|aucun espoir', 'drame.*(espoir|méchant|innocent|sauv)|méchants|innocents'],
        model: 'Tragédie : pas d’espoir ; personne n’est vraiment coupable, chacun joue son rôle. Drame : on espère encore être sauvé ; il y a des méchants, des traîtres et des innocents.' },
      { q: 'Pourquoi, selon le Chœur, la tragédie est-elle « reposante » ?', pts: 1, keys: ['espoir|joué|sait', 'crier|plus rien à faire|effort'],
        model: 'Parce qu’il n’y a plus d’espoir : tout est joué d’avance, on n’a plus à se battre ni à espérer, il ne reste qu’à crier ce qu’on avait à dire.' },
      { q: '« La tragédie est une machine bien huilée qui avance toute seule. » Identifiez la figure de style.', pts: 1, keys: ['métaphore'],
        model: 'C’est une métaphore : la tragédie est assimilée à une machine, sans outil de comparaison.' },
      { q: 'Quel est l’effet de cette intervention sur le spectateur ?', pts: 1, keys: ['réfléchir|distance|comprendre|pause', 'suspense|tension|attente'],
        model: 'Elle interrompt l’action et fait réfléchir le spectateur sur le genre de la tragédie ; elle crée aussi une attente inquiète de la suite.' },
      OPINION('Préférez-vous les histoires qui finissent bien ou celles qui finissent mal ? Pourquoi ?',
        'Je préfère parfois les histoires qui finissent mal, car elles font réfléchir davantage et restent plus longtemps en mémoire.')
    ],
    writing: {
      sujet: 'Le théâtre est-il encore utile aujourd’hui, à l’époque du cinéma et des réseaux sociaux ? Rédigez un texte argumentatif dans lequel vous défendrez votre point de vue.',
      ar: 'هل ما يزال المسرح مفيدا اليوم، في عصر السينما ووسائل التواصل الاجتماعي؟ اكتب نصا حجاجيا تدافع فيه عن وجهة نظرك.',
      grille: GRILLE,
      plan: ['Introduction : Antigone a été jouée en 1944 et l’est encore. Le théâtre a-t-il encore sa place ?',
        'Le théâtre est vivant : acteurs devant nous, émotion partagée, échange avec le public.',
        'Il fait réfléchir sur la société (Antigone : pouvoir, révolte) et forme à la parole et à la confiance (théâtre scolaire).',
        'Concurrence des écrans : plus facile, moins cher. Conclusion : le théâtre reste utile, à condition de le rendre accessible.'],
      model: [
        'Jouée pour la première fois en 1944, Antigone est encore montée sur les scènes du monde entier. Pourtant, à l’époque du cinéma et des réseaux sociaux, on peut se demander si le théâtre est toujours utile. Je pense qu’il l’est.',
        'D’abord, le théâtre est un art vivant : les acteurs sont devant nous, chaque représentation est unique, et le public partage les mêmes émotions au même moment. Aucun écran ne remplace cette présence.',
        'Ensuite, il fait réfléchir. Antigone pose des questions sur le pouvoir, la loi et la liberté qui touchent encore les jeunes. Et faire du théâtre à l’école apprend à parler en public et à avoir confiance en soi.',
        'Certes, les écrans sont plus faciles d’accès et moins chers. Mais le théâtre reste précieux : il faut seulement le rendre accessible à tous, dans les écoles et les maisons de jeunes.'
      ]
    }
  },
  {
    id: 'an-6', num: 6, book: 'antigone', title: 'Antigone arrêtée par les gardes',
    extrait: { chapter: 8, desc: 'Les gardes ramènent Antigone, les mains liées : ils l’ont surprise en plein jour, grattant la terre avec ses mains près du corps de Polynice. Ils parlent de leur récompense et de la fête qu’ils feront ; Créon arrive et le garde fait son rapport.' },
    questions: [
      FICHE,
      { q: 'Situez ce passage dans la pièce : début, nœud ou dénouement ? Justifiez.', pts: 1, keys: ['nœud|milieu', 'arrêt|surprise|découverte|Créon'],
        model: 'C’est le nœud : Antigone est découverte et arrêtée ; elle va être conduite devant Créon, ce qui lance l’affrontement principal.' },
      { q: 'Où et quand les gardes ont-ils surpris Antigone ? Que faisait-elle ?', pts: 1, keys: ['plein jour|midi', 'terre|grattait|mains|corps'],
        model: 'En plein jour, vers midi, près du corps de Polynice : elle grattait la terre avec ses mains pour le recouvrir.' },
      { q: 'Relevez deux éléments qui montrent l’indifférence des gardes.', pts: 1, keys: ['récompense|prime|argent', 'fête|boire|femmes|rient|brutal'],
        model: 'Ils ne pensent qu’à la récompense qu’ils vont recevoir et à la fête qu’ils feront ; ils la traitent brutalement sans s’intéresser à son sort.' },
      { q: 'Pourquoi Antigone est-elle revenue près du corps, alors qu’elle savait qu’il était gardé ?', pts: 1.5, keys: ['découvert|retiré|enlevé la terre|recommencer', 'devoir|accepte|mourir|prise'],
        model: 'Parce que les gardes avaient de nouveau découvert le corps : elle a voulu recommencer et accomplir son devoir jusqu’au bout, en acceptant d’être prise et de mourir.' },
      { q: '« Elle grattait la terre comme une petite bête. » Identifiez la figure de style et son effet.', pts: 1, keys: ['comparaison', 'acharn|désespér|fragile|animal|petit'],
        model: 'C’est une comparaison. Elle montre l’acharnement désespéré et la fragilité d’Antigone, seule, à mains nues.' },
      { q: 'Comparez le langage des gardes et l’attitude d’Antigone.', pts: 1, keys: ['familier|vulgaire|grossier', 'digne|calme|silence|noble'],
        model: 'Les gardes parlent un langage familier, parfois grossier ; Antigone reste digne et calme, parle peu. Le contraste souligne sa noblesse.' },
      { q: 'Quelle est la réaction d’Antigone quand Créon lui demande si c’est vrai ?', pts: 1, keys: ['avoue|oui|reconnaît'],
        model: 'Elle avoue simplement : oui, c’est elle.' },
      { q: 'Pourquoi Créon fait-il sortir les gardes ?', pts: 0.5, keys: ['seul|secret|sauver|taire|étouffer'],
        model: 'Pour parler à Antigone seul à seul et essayer d’étouffer l’affaire afin de la sauver.' },
      OPINION('Les gardes disent qu’ils « font seulement leur travail ». Cette excuse vous paraît-elle suffisante ? Justifiez.',
        'Non, je pense qu’elle ne suffit pas, car chacun reste responsable de ses actes ; on peut faire son travail tout en traitant les autres avec humanité.')
    ],
    writing: {
      sujet: 'Selon vous, faut-il juger une personne sur ses actes seulement, ou aussi sur les raisons qui l’ont poussée à agir ? Rédigez un texte argumentatif appuyé sur des arguments et des exemples.',
      ar: 'في رأيك، هل يجب الحكم على الشخص من خلال أفعاله فقط، أم أيضا من خلال الدوافع التي دفعته إلى الفعل؟ اكتب نصا حجاجيا معتمدا على حجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : Antigone a désobéi à la loi, mais par amour et par devoir. Comment la juger ?',
        'Juger les actes : la loi doit être la même pour tous, sinon chacun trouvera une excuse.',
        'Juger aussi les raisons : un acte fait par amour, par nécessité ou sous la contrainte n’a pas la même valeur (circonstances atténuantes).',
        'Conclusion : juger les actes, mais en tenant compte des intentions, pour une justice humaine.'],
      model: [
        'Antigone a désobéi à la loi de Créon. Mais elle l’a fait par amour pour son frère et par devoir. Faut-il alors juger une personne seulement sur ses actes, ou aussi sur ses raisons ?',
        'D’un côté, la justice doit juger les actes. La loi est la même pour tous ; si l’on excusait chaque faute par une bonne raison, plus personne ne serait puni, et la société deviendrait injuste pour les victimes.',
        'D’un autre côté, les raisons comptent. Celui qui vole du pain pour nourrir ses enfants n’est pas comparable à un voleur par plaisir. C’est pourquoi les tribunaux parlent de « circonstances atténuantes ».',
        'En conclusion, il faut juger les actes, mais en écoutant les raisons. Une justice qui tient compte des intentions est plus humaine et plus juste.'
      ]
    }
  },
  {
    id: 'an-7', num: 7, book: 'antigone', title: 'Le bonheur selon Créon, le refus d’Antigone',
    extrait: { chapter: 10, desc: 'Après avoir révélé la vérité sur Étéocle et Polynice, Créon parle à Antigone du bonheur fait de petites joies simples. Le mot « bonheur » la révolte : elle veut tout, tout de suite, ou rien. Ismène arrive et veut mourir avec elle ; Créon appelle les gardes.' },
    questions: [
      FICHE,
      { q: 'Que révèle Créon à Antigone sur ses frères ? Dans quel but ?', pts: 1.5, keys: ['voyou|honneur|ne valai|traître', 'lequel|hasard|méconnaissable', 'renoncer|convaincre|sauver'],
        model: 'Il révèle que les deux frères étaient des voyous sans honneur et qu’il ne sait même pas lequel il a enterré, car les corps étaient méconnaissables. Il veut que son geste perde son sens et qu’elle renonce.' },
      { q: 'Comment Créon définit-il le bonheur ?', pts: 1, keys: ['petit|simple|livre|enfant|banc|soleil'],
        model: 'Pour lui, le bonheur est fait de petites choses simples : un livre qu’on aime, un enfant qui joue, un moment de calme au soleil.' },
      { q: 'Pourquoi Antigone refuse-t-elle ce bonheur ?', pts: 1, keys: ['tout|rien|absolu', 'compromis|mensonge|vieillir|raisonnable'],
        model: 'Parce qu’il est fait de compromis et de petites lâchetés. Elle veut tout, tout de suite, ou rien, et refuse de vieillir en devenant « raisonnable ».' },
      { q: 'Que veut Ismène quand elle arrive ? Pourquoi Antigone refuse-t-elle ?', pts: 1, keys: ['mourir avec|aussi|enterrer', 'choisi la vie|trop tard|pas le droit'],
        model: 'Ismène veut aller enterrer Polynice et mourir avec sa sœur. Antigone refuse : Ismène a choisi la vie, elle n’a pas le droit de partager sa mort maintenant.' },
      { q: 'Recopiez et complétez : Créon représente le « … », Antigone le « … ». Expliquez en une phrase.', pts: 1, keys: ['oui', 'non'],
        model: 'Créon représente le « oui » (accepter la réalité, gouverner, faire des compromis), Antigone le « non » (refuser le compromis, rester fidèle à son idéal).' },
      { q: '« Ce bonheur est une prison dorée. » Identifiez la figure de style et expliquez-la.', pts: 1, keys: ['métaphore', 'enferm|prison|confort|liberté'],
        model: 'C’est une métaphore : le bonheur proposé est assimilé à une prison confortable, qui enferme et prive de liberté malgré son confort.' },
      { q: 'Comment se termine cet affrontement ?', pts: 0.5, keys: ['gardes|condamn|livre'],
        model: 'Poussé à bout, Créon appelle les gardes et leur livre Antigone : elle est condamnée.' },
      { q: 'Quel est le registre dominant de cette scène ? Justifiez.', pts: 1, keys: ['tragique|pathétique', 'mort|destin|inévitable|refus'],
        model: 'Le registre tragique : Antigone choisit librement la mort, et le conflit entre les deux personnages ne peut finir que par sa condamnation.' },
      OPINION('Pensez-vous, comme Antigone, qu’il vaut mieux tout refuser plutôt que d’accepter des compromis ? Justifiez.',
        'Je pense que cela dépend : certains compromis sont nécessaires pour vivre ensemble, mais on ne doit jamais accepter ce qui va contre sa dignité ou sa conscience.')
    ],
    writing: {
      sujet: 'Pour certains, le bonheur se trouve dans les petites choses simples de la vie ; pour d’autres, il exige de grands rêves et de grandes réussites. Qu’en pensez-vous ? Rédigez un texte argumentatif.',
      ar: 'يرى البعض أن السعادة توجد في الأشياء الصغيرة البسيطة في الحياة، ويرى آخرون أنها تتطلب أحلاما كبيرة ونجاحات عظيمة. ما رأيك؟ اكتب نصا حجاجيا.',
      grille: GRILLE,
      plan: ['Introduction : Créon parle d’un bonheur simple, Antigone veut « tout ». Où se trouve le bonheur ?',
        'Les petites choses : la famille, l’amitié, la santé, un repas partagé : un bonheur accessible chaque jour.',
        'Les grands rêves : réussir ses études, un métier, une cause, donnent un sens à la vie.',
        'Conclusion : le bonheur réunit les deux : des rêves pour avancer, et les petites joies pour vivre.'],
      model: [
        'Dans Antigone, Créon décrit un bonheur fait de petites choses simples, alors qu’Antigone veut « tout, tout de suite ». Le bonheur se trouve-t-il dans les petites joies ou dans les grands rêves ?',
        'Les petites choses rendent heureux chaque jour : un repas en famille, un rire avec des amis, une bonne note après un effort. Ce bonheur est accessible à tous et ne dépend pas de la richesse.',
        'Mais l’être humain a aussi besoin de grands rêves. Réussir ses études, exercer le métier qu’on aime ou défendre une cause donne un sens à la vie et pousse à se dépasser.',
        'En conclusion, le bonheur réunit les deux : les rêves nous font avancer, et les petites joies nous aident à vivre le chemin.'
      ]
    }
  },
  {
    id: 'an-8', num: 8, book: 'antigone', title: 'Hémon devant son père',
    extrait: { chapter: 11, desc: 'Le Chœur supplie Créon de sauver Antigone ; Créon répond qu’elle voulait mourir et que tout Thèbes sait. Hémon arrive et supplie son père, qui lui demande d’accepter et d’être un homme. Hémon ne reconnaît plus le père qu’il admirait et s’enfuit.' },
    questions: [
      FICHE,
      { q: 'Quelle solution le Chœur propose-t-il pour sauver Antigone ? Que répond Créon ?', pts: 1, keys: ['folle|malade|cacher', 'voulait mourir|sait|peuple|trop tard'],
        model: 'Le Chœur propose de dire qu’elle est folle ou malade, de la cacher. Créon répond qu’elle voulait mourir et que tout Thèbes sait ce qu’elle a fait : il ne peut plus la sauver.' },
      { q: 'Que demande Hémon à son père ?', pts: 1, keys: ['sauver|épargner|grâce', 'Antigone'],
        model: 'Il le supplie d’épargner Antigone, sa fiancée.' },
      { q: 'Quels conseils Créon donne-t-il à son fils ?', pts: 1, keys: ['accepter|homme|oublier', 'seul|grandir'],
        model: 'Il lui demande d’oublier Antigone, d’accepter la réalité, d’être un homme et de comprendre qu’on est seul dans la vie.' },
      { q: 'Comment l’image que Hémon a de son père change-t-elle ?', pts: 1.5, keys: ['admir|héros|dieu|enfant', 'ne reconnaît|déçu|faible|cède'],
        model: 'Enfant, Hémon admirait son père comme un héros fort et juste. Il découvre un homme qui cède et laisse tuer celle qu’il aime : il ne le reconnaît plus et rompt avec lui.' },
      { q: '« Pour Hémon, son père était autrefois un rempart contre tous les dangers. » Identifiez la figure de style et expliquez-la.', pts: 1, keys: ['métaphore', 'protég|sécurité|fort'],
        model: 'C’est une métaphore : le père est assimilé à un rempart, c’est-à-dire à une protection solide contre le danger.' },
      { q: 'Vrai ou faux ? a) Hémon accepte la décision de son père. b) La foule gronde autour du palais. c) Créon reste seul à la fin de la scène.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux : il refuse et s’enfuit. b) Vrai. c) Vrai.' },
      { q: 'Quel conflit cette scène met-elle en évidence, en plus de celui entre Créon et Antigone ?', pts: 0.5, keys: ['père|fils|génération'],
        model: 'Le conflit entre le père et le fils, c’est-à-dire entre deux générations.' },
      OPINION('Un enfant doit-il toujours obéir à ses parents, même quand il pense qu’ils ont tort ? Justifiez.',
        'Je pense qu’il doit les respecter, mais qu’il a le droit de leur dire calmement qu’il n’est pas d’accord, car le dialogue est plus utile que l’obéissance aveugle.'),
      OPINION('Créon dit qu’« on est seul » dans la vie. Êtes-vous d’accord ? Justifiez.',
        'Non, je ne suis pas d’accord, car la famille et les amis nous soutiennent ; même dans les moments difficiles, on peut compter sur les autres.')
    ],
    writing: {
      sujet: 'Les conflits entre parents et enfants sont fréquents à l’adolescence. Quelles en sont les causes, selon vous, et comment peut-on les éviter ? Rédigez un texte argumentatif.',
      ar: 'النزاعات بين الآباء والأبناء كثيرة في سن المراهقة. ما أسبابها في رأيك، وكيف يمكن تجنبها؟ اكتب نصا حجاجيا.',
      grille: GRILLE,
      plan: ['Introduction : Hémon rompt avec son père Créon. Pourquoi parents et adolescents s’opposent-ils souvent ?',
        'Causes : besoin de liberté des jeunes, peur et autorité des parents, différence de générations, manque de dialogue.',
        'Solutions : écouter, expliquer les règles, faire confiance progressivement, accepter les différences.',
        'Conclusion : le conflit peut faire grandir s’il ouvre le dialogue.'],
      model: [
        'Dans Antigone, Hémon ne reconnaît plus son père et s’enfuit. Ce conflit père-fils rappelle ceux que vivent beaucoup de familles à l’adolescence. Quelles en sont les causes, et comment les éviter ?',
        'L’adolescent veut plus de liberté et affirme ses idées, alors que les parents ont peur pour lui et veulent garder leur autorité. De plus, les générations ne vivent pas le même monde : téléphones, modes, musique séparent parfois parents et enfants.',
        'Pour éviter ces conflits, il faut d’abord du dialogue. Les parents doivent écouter et expliquer leurs règles, les jeunes doivent respecter et exprimer calmement leurs désaccords. La confiance se gagne pas à pas.',
        'En conclusion, un conflit n’est pas toujours négatif : s’il ouvre le dialogue, il aide l’adolescent à grandir et les parents à mieux le comprendre.'
      ]
    }
  },
  {
    id: 'an-9', num: 9, book: 'antigone', title: 'La lettre d’Antigone',
    extrait: { chapter: 12, desc: 'Antigone attend la mort avec un garde qui ne parle que de sa paie et de ses grades. Elle apprend qu’elle sera emmurée vivante et lui dicte une lettre pour Hémon, où elle avoue qu’elle ne sait plus pourquoi elle meurt, puis lui demande de n’en garder que le pardon et l’amour.' },
    questions: [
      FICHE,
      { q: 'Situez ce passage : que s’est-il passé juste avant ? Que va-t-il se passer ensuite ?', pts: 1, keys: ['Hémon|condamn|Créon', 'emmur|Messager|mort|caverne'],
        model: 'Juste avant, Créon a condamné Antigone et Hémon a rompu avec son père. Ensuite, Antigone sera emmurée dans la caverne et le Messager racontera sa mort et celle d’Hémon.' },
      { q: 'De quoi parle le garde ? Que montre son attitude ?', pts: 1, keys: ['paie|grade|carrière|famille|argent', 'indifférent|pense à lui|ne comprend'],
        model: 'Il parle de sa paie, de ses grades et de sa famille. Il est indifférent au sort d’Antigone et ne pense qu’à lui.' },
      { q: 'Comment Antigone va-t-elle être exécutée ?', pts: 1, keys: ['emmur|vivante|caverne|trou'],
        model: 'Elle sera enfermée vivante dans une caverne, hors de la ville, dont on murera l’entrée avec des pierres.' },
      { q: 'Qu’avoue Antigone dans la première version de la lettre ? Pourquoi fait-elle effacer ces phrases ?', pts: 1.5, keys: ['sais plus|pourquoi|peur|doute', 'personne|honte|nue|cacher'],
        model: 'Elle avoue qu’elle a peur et qu’elle ne sait plus très bien pourquoi elle meurt. Elle fait effacer ces aveux car personne ne doit connaître ce doute : ce serait comme si on la voyait nue.' },
      { q: 'Montrez qu’il y a un contraste entre Antigone et le garde.', pts: 1, keys: ['mort|tragique|angoisse', 'banal|paie|ordinaire|comique'],
        model: 'Antigone vit ses derniers moments, pleine d’angoisse ; le garde parle de choses banales, sa paie et ses grades. Le tragique s’oppose au comique de la banalité.' },
      { q: '« Ce garde est un mur entre Antigone et le monde des vivants. » Identifiez la figure de style et expliquez-la.', pts: 1, keys: ['métaphore', 'séparé|incompréhension|seule|isol'],
        model: 'C’est une métaphore : le garde est assimilé à un mur, car il ne comprend pas Antigone et la laisse seule, séparée des vivants.' },
      { q: 'Pourquoi peut-on dire qu’Antigone est très humaine dans cette scène ?', pts: 0.5, keys: ['doute|peur|amour'],
        model: 'Parce qu’elle doute et a peur, comme tout être humain, et qu’elle pense à celui qu’elle aime.' },
      OPINION('À votre avis, Antigone a-t-elle eu raison de mourir pour son idée ? Justifiez.',
        'Je pense qu’elle a eu raison de défendre son idée, mais je regrette qu’elle ait choisi la mort, car vivante, elle aurait pu continuer à lutter.'),
      OPINION('Écrire une lettre est-il encore utile à l’époque des messages instantanés ? Justifiez.',
        'Oui, je pense qu’une lettre reste utile, car on prend le temps de choisir ses mots et elle garde une valeur affective qu’un message rapide n’a pas.')
    ],
    writing: {
      sujet: 'Est-il nécessaire de mourir pour défendre une cause ? Rédigez un texte argumentatif dans lequel vous exprimerez votre point de vue en vous appuyant sur des arguments et des exemples.',
      ar: 'هل من الضروري أن نموت دفاعا عن قضية؟ اكتب نصا حجاجيا تعبر فيه عن وجهة نظرك معتمدا على حجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : Antigone meurt pour son devoir envers son frère. Faut-il aller jusqu’à mourir pour une cause ?',
        'Certains sacrifices ont changé l’histoire : résistants, défenseurs de la liberté ; ils inspirent les autres.',
        'Mais vivre permet de continuer à lutter : par l’éducation, la parole, l’action pacifique et durable.',
        'Conclusion : défendre une cause avec courage, sans chercher la mort.'],
      model: [
        'Antigone choisit de mourir plutôt que de renoncer à enterrer son frère. Son geste pose une question : est-il nécessaire de mourir pour défendre une cause ?',
        'Il est vrai que certains sacrifices ont changé l’histoire. Des résistants ont donné leur vie pour libérer leur pays, et leur courage a inspiré des générations entières. Leur mort a donné une force immense à leur cause.',
        'Pourtant, mourir n’est pas la seule façon de défendre une idée. Vivant, on peut continuer à lutter longtemps : par l’éducation, l’écriture, les associations ou le vote. Victor Hugo, lui, a combattu la peine de mort toute sa vie, par ses livres et ses discours.',
        'En conclusion, il faut défendre ses causes avec courage, jusqu’au bout s’il le faut, mais sans chercher la mort : une vie consacrée à une cause vaut souvent plus qu’une mort héroïque.'
      ]
    }
  }
];
