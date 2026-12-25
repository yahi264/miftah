// Real regional exams (examen régional, 1re année Bac) on Le Dernier Jour d’un condamné and Antigone.
// Questions, points and writing topics are those of the official papers (republished on moutamadris.ma);
// model answers are written for Miftah from the official "éléments de réponse".
// Le Dernier Jour (1829) is public domain: its extracts are printed as on the paper.
// Antigone (Anouilh) is under copyright: its extracts are described, never copied; questions keep only the
// short fragments they quote.

const MM = 'https://moutamadris.ma/wp-content/uploads/2020/02/';
const src = function (file) { return { label: 'Sujet et corrigé officiels (moutamadris.ma)', url: MM + file }; };
const GRILLE = 'Discours 5 pts (conformité à la consigne, cohérence de l’argumentation, structure du texte) · Langue 5 pts (vocabulaire, syntaxe, ponctuation, orthographe, conjugaison)';
const AVIS = ['je pense|à mon avis|selon moi|je crois|j’approuve|je n’approuve|oui|non', 'car|parce que|en effet|puisque'];

export const REAL_EXAMS_B = [
  // ------------------------------------------------------------ Oriental 2017 · Le Dernier Jour
  {
    id: 'reel-or-2017', type: 'reel', book: 'dernier-jour', title: 'Quatre heures : la dernière grâce',
    region: 'Oriental', city: 'Oujda', year: 2017, session: 'Session normale (juin)', filiere: 'Filières scientifiques, littéraires et techniques',
    extrait: { chapter: 48, desc: 'La fin du chapitre XLVIII : la charrette arrive place de Grève, le condamné aperçoit la guillotine. On le fait monter à l’Hôtel de Ville où il supplie un magistrat de lui accorder sa grâce, cinq minutes, une minute… Le bourreau rappelle l’heure. Le chapitre se termine sur « QUATRE HEURES ».',
      texte: [
        'Tout à coup la série des boutiques qui occupait mes yeux s’est coupée à l’angle d’une place ; la voix de la foule est devenue plus vaste, plus glapissante, plus joyeuse encore ; la charrette s’est arrêtée subitement, et j’ai failli tomber la face sur les planches.',
        'Le prêtre m’a soutenu. — Courage ! a-t-il murmuré. Alors on a apporté une échelle à l’arrière de la charrette ; il m’a donné le bras, je suis descendu, puis j’ai fait un pas, puis je me suis retourné pour en faire un autre, et je n’ai pu. Entre les deux lanternes du quai j’avais vu une chose sinistre. Oh ! c’était la réalité ! Je me suis arrêté, comme chancelant déjà du coup.',
        '— J’ai une dernière déclaration à faire ! ai-je crié faiblement. On m’a monté ici. J’ai demandé qu’on me laissât écrire mes dernières volontés. Ils m’ont délié les mains, mais la corde est ici, toute prête, et le reste est en bas.',
        'Un juge, un commissaire, un magistrat, je ne sais de quelle espèce, vient de venir. Je lui ai demandé ma grâce en joignant les deux mains et en me traînant sur les deux genoux. Il m’a répondu, en souriant fatalement, si c’est là tout ce que j’avais à lui dire.',
        '— Ma grâce ! ma grâce ! ai-je répété, ou, par pitié, cinq minutes encore ! Qui sait ? elle viendra peut-être ! Cela est si horrible, à mon âge, de mourir ainsi ! Des grâces qui arrivent au dernier moment, on l’a vu souvent. Et à qui fera-t-on grâce, monsieur, si ce n’est à moi ?',
        'Cet exécrable bourreau ! il s’est approché du juge pour lui dire que l’exécution devait être faite à une certaine heure, que cette heure approchait, qu’il était responsable, que d’ailleurs il pleut, et que cela risque de se rouiller.',
        '— Eh, par pitié ! une minute pour attendre ma grâce ! ou je me défends ! je mords ! Le juge et le bourreau sont sortis. Je suis seul. — Seul avec deux gendarmes. Oh ! l’horrible peuple avec ses cris d’hyène ! — Qui sait si je ne lui échapperai pas ? si je ne serai pas sauvé ? si ma grâce ?… Il est impossible qu’on ne me fasse pas grâce ! Ah ! les misérables ! il me semble qu’on monte l’escalier…',
        'QUATRE HEURES.'
      ] },
    questions: [
      { q: 'Recopiez et complétez correctement : « Ce texte est extrait de l’œuvre intitulée …, un roman à … de l’écrivain français … Le roman raconte l’histoire d’un personnage qui a commis … »', pts: 1, keys: ['Dernier Jour', 'thèse', 'Hugo', 'crime|meurtre|homicide'],
        model: 'Ce texte est extrait de l’œuvre intitulée Le Dernier Jour d’un condamné, un roman à thèse de l’écrivain français Victor Hugo. Le roman raconte l’histoire d’un personnage qui a commis un crime (un meurtre).' },
      { q: 'D’après votre lecture de l’œuvre, reliez : « Le condamné est pour : sa fille / la justice / le personnel de la prison / le peuple » à : « une affaire à classer / une bête, un gibier / il est mort / un objet de spectacle ».', pts: 1, keys: ['fille.*mort|mort.*fille', 'justice.*classer|classer.*justice', 'gibier|bête', 'spectacle'],
        model: 'Pour sa fille, il est mort (elle ne le reconnaît plus) ; pour la justice, une affaire à classer ; pour le personnel de la prison, une bête, un gibier ; pour le peuple, un objet de spectacle.' },
      { q: '« La voix de la foule est devenue plus vaste, plus glapissante, plus joyeuse encore. » Pourquoi la voix de la foule a-t-elle soudainement changé ?', pts: 1, keys: ['charrette|arrivé|arriver|voit|vu', 'condamné|exécution|spectacle'],
        model: 'Parce que la foule voit arriver le condamné : la charrette qui le transporte vient de s’arrêter sur la place. Le « spectacle » de l’exécution va commencer, ce qui excite les spectateurs.' },
      { q: '« J’ai vu une chose sinistre. » a) Quelle est cette chose sinistre ? b) Pourquoi le condamné ne la nomme-t-il pas ?', pts: 1, keys: ['guillotine|échafaud', 'peur|horreur|horrible|terreur|ne peut pas'],
        model: 'a) C’est la guillotine. b) Il ne la nomme pas parce qu’elle lui fait trop peur : ce mot est trop horrible à prononcer pour lui.' },
      { q: 'Le condamné garde encore l’espoir d’être sauvé. Par quel moyen pourrait-il l’être ?', pts: 1, keys: ['grâce|gracié|roi'],
        model: 'Par une grâce royale : le roi pourrait le gracier au dernier moment.' },
      { q: '« L’horrible peuple avec ses cris d’hyène. » a) Quelle est la figure de style dans « ses cris d’hyène » ? b) Quel est l’effet recherché ?', pts: 1, keys: ['métaphore', 'sauvage|inhumain|animal|cruel'],
        model: 'a) Une métaphore (les cris du peuple sont assimilés à ceux d’une hyène). b) Elle met en valeur le comportement inhumain, sauvage, de la foule qui attend la mort d’un homme comme une bête attend sa proie.' },
      { q: 'Identifiez la tonalité (registre) de chaque énoncé : a) « Ma grâce ! ma grâce ! … Cela est si horrible, à mon âge, de mourir ainsi ! » b) « Qui sait si je ne lui échapperai pas ? … il me semble qu’on monte l’escalier… »', pts: 1, keys: ['pathétique', 'tragique'],
        model: 'a) Pathétique : le condamné supplie et provoque la pitié. b) Tragique : il espère encore, mais la mort est inévitable.' },
      { q: 'Que traduit « QUATRE HEURES » à la fin du texte ?', pts: 1, keys: ['fin|mort|exécution|dernier', 'temps|heure|obsédé|espoir'],
        model: 'Ces deux mots annoncent la fin : c’est l’heure de l’exécution, la fin d’une vie et de tout espoir. Ils montrent aussi que le condamné est obsédé par le temps qui passe.' },
      { q: '« Il m’a répondu, en souriant fatalement, si c’est là tout ce que j’avais à lui dire. » Dites, en une ou deux phrases, ce que vous pensez de l’attitude du magistrat.', pts: 1, keys: AVIS,
        model: 'À mon avis, l’attitude du magistrat est froide et cruelle, car il sourit devant un homme qui le supplie à genoux : pour lui, le condamné n’est qu’une affaire à terminer.' },
      { q: 'Le comportement de la foule envers le condamné à mort vous paraît-il correct ? Justifiez votre réponse en une ou deux phrases.', pts: 1, keys: AVIS,
        model: 'Non, je pense que ce comportement n’est pas correct, car la foule se réjouit de la mort d’un homme comme d’une fête. On peut condamner un crime sans faire de la souffrance un spectacle.' }
    ],
    writing: {
      sujet: 'Dans Le Dernier Jour d’un condamné, Victor Hugo défend la nécessité d’abolir la peine de mort. L’auteur vous paraît-il convaincant ? Rédigez un texte dans lequel vous développerez votre point de vue à l’aide d’arguments et d’exemples.',
      ar: 'في «اليوم الأخير لمحكوم بالإعدام» يدافع فيكتور هوغو عن ضرورة إلغاء عقوبة الإعدام. هل يبدو لك الكاتب مقنعا؟ اكتب نصا تعرض فيه وجهة نظرك بالاعتماد على حجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : Hugo écrit en 1829 le journal d’un condamné pour combattre la peine de mort. Est-il convaincant ?',
        'Oui : il fait vivre de l’intérieur l’angoisse du condamné (l’attente, l’idée fixe, les heures comptées).',
        'Oui : il montre que la peine touche des innocents (Marie, la mère, la femme) et que la foule en fait un spectacle.',
        'Nuance : il ne parle presque pas de la victime ni du crime ; certains lecteurs restent attachés à la punition.',
        'Conclusion : un roman très convaincant par l’émotion, qui pose une question toujours actuelle.'],
      model: [
        'En 1829, Victor Hugo publie Le Dernier Jour d’un condamné, le journal imaginaire d’un homme qui attend la guillotine. Son but est clair : convaincre le lecteur d’abolir la peine de mort. À mon avis, il y réussit en grande partie.',
        'D’abord, Hugo nous fait vivre l’angoisse du condamné de l’intérieur. Le lecteur partage son idée fixe, « condamné à mort », et compte les heures avec lui jusqu’au dernier mot du livre : « quatre heures ». Cette souffrance morale rend la peine insupportable.',
        'Ensuite, il montre que la peine de mort frappe aussi des innocents. La petite Marie ne reconnaît plus son père et sera orpheline ; la foule, elle, vient regarder l’exécution comme une fête. Le lecteur se demande alors qui est vraiment cruel.',
        'Certes, on peut reprocher à Hugo de ne pas parler du crime ni de la victime. Mais c’est un choix : le condamné est anonyme pour représenter tous les condamnés. En conclusion, le roman me paraît très convaincant, car il touche le cœur autant que la raison.'
      ]
    },
    source: src('examens-1bac-oriental-fr-2017.pdf')
  },

  // ------------------------------------------------------------ Souss-Massa 2017 · Le Dernier Jour
  {
    id: 'reel-ss-2017', type: 'reel', book: 'dernier-jour', title: 'Le jour du verdict, au soleil',
    region: 'Souss-Massa', city: 'Agadir', year: 2017, session: 'Session normale (juin)', filiere: 'Toutes les filières (lettres, sciences, SEG, technologies, arts appliqués)',
    extrait: { chapter: 2, desc: 'Le chapitre II : le narrateur se souvient du jour de son procès. Dans la salle d’audience pleine de soleil, juste avant la sentence, il observe les juges, le président, un assesseur et les jurés fatigués, et ne pense qu’à la liberté.',
      texte: [
        'Il se fit un grand silence. J’étais parvenu à ma place. Au moment où le tumulte* cessa dans la foule, il cessa aussi dans mes idées. Je compris tout à coup clairement ce que je n’avais fait qu’entrevoir confusément jusqu’alors, que le moment décisif était venu, et que j’étais là pour entendre ma sentence.',
        'L’explique qui pourra, de la manière dont cette idée me vint, elle ne me causa pas de terreur. Les fenêtres étaient ouvertes ; l’air et le bruit de la ville arrivaient librement du dehors ; la salle était claire comme pour une noce ; les gais rayons du soleil traçaient çà et là la figure lumineuse des croisées, tantôt allongée sur le plancher, tantôt développée sur les tables, tantôt brisée à l’angle des murs ; et de ces losanges éclatants aux fenêtres chaque rayon découpait dans l’air un grand prisme de poussière d’or.',
        'Les juges, au fond de la salle, avaient l’air satisfait, probablement de la joie d’avoir bientôt fini. Le visage du président, doucement éclairé par le reflet d’une vitre, avait quelque chose de calme et de bon ; et un jeune assesseur* causait presque gaiement en chiffonnant son rabat* avec une jolie dame en chapeau rose, placée par faveur derrière lui.',
        'Les jurés seuls paraissaient blêmes et abattus, mais c’était apparemment de fatigue d’avoir veillé toute la nuit. Quelques-uns bâillaient. Rien, dans leur contenance, n’annonçait des hommes qui viennent de porter une sentence de mort ; et sur les figures de ces bons bourgeois je ne devinais qu’une grande envie de dormir.',
        'En face de moi, une fenêtre était toute grande ouverte. J’entendais rire sur le quai des marchandes de fleurs ; et, au bord de la croisée, une jolie petite plante jaune, toute pénétrée d’un rayon de soleil, jouait avec le vent dans une fente de la pierre.',
        'Comment une idée sinistre aurait-elle pu poindre parmi tant de gracieuses sensations ? Inondé d’air et de soleil, il me fut impossible de penser à autre chose qu’à la liberté.',
        '* Tumulte : bruit confus que produisent des personnes assemblées. Assesseur : juge qui aide le président. Rabat : large cravate portée par les juges.'
      ] },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, siècle.', pts: 1, keys: ['Dernier Jour', 'Hugo', 'roman|thèse', 'XIX|19'],
        model: 'Titre : Le Dernier Jour d’un condamné ; auteur : Victor Hugo ; genre : roman (roman à thèse) ; siècle : XIXe siècle.' },
      { q: 'Par rapport à l’œuvre, le narrateur est : a) à Bicêtre b) à la Conciergerie c) à l’Hôtel de Ville. Recopiez la bonne réponse. Justifiez-la.', pts: 1, keys: ['Bicêtre', 'début|chapitre 2|II|souvient|procès'],
        model: 'a) À Bicêtre. Nous sommes au début du roman (chapitre II) : enfermé à Bicêtre, le condamné se souvient du déroulement de son procès.' },
      { q: 'Dans ce passage : a) Où se trouve le narrateur ? b) De quel moment décisif parle-t-il ? c) Quel sentiment éprouve-t-il en attendant ce moment ?', pts: 1, keys: ['salle|tribunal|audience|palais de justice', 'sentence|verdict|jugement', 'calme|serein|pas peur|liberté|espoir'],
        model: 'a) Dans la salle d’audience, au tribunal. b) Du moment où sa sentence (le verdict) va être prononcée. c) Il est calme et serein : il n’a pas peur et pense surtout à la liberté.' },
      { q: 'Recopiez et complétez : donnez un trait physique ou moral pour les juges, les jurés, le président et l’assesseur.', pts: 1, keys: ['satisfait|joyeux', 'blême|abattu|fatigué', 'calme|bon', 'jeune|gai'],
        model: 'Les juges : satisfaits (joyeux). Les jurés : blêmes et abattus. Le président : calme et bon. L’assesseur : jeune et gai.' },
      { q: 'Relevez dans le texte quatre mots appartenant au champ lexical de la nature.', pts: 1, keys: ['soleil|rayon', 'air|vent', 'fleur|plante'],
        model: 'Par exemple : soleil (rayons), air, vent, fleurs, plante.' },
      { q: 'a) À quel niveau de langue appartient l’énoncé « Comment une idée sinistre aurait-elle pu poindre parmi tant de gracieuses sensations ? » b) Quelle figure de style contient « La salle était claire comme pour une noce » ?', pts: 1, keys: ['soutenu', 'comparaison'],
        model: 'a) Niveau de langue soutenu. b) Une comparaison (outil « comme ») : la salle lumineuse est comparée à une salle de fête de mariage.' },
      { q: 'Le jugement que porte le narrateur sur les jurés est : a) valorisant b) dévalorisant c) neutre. Recopiez la bonne réponse et justifiez-la.', pts: 1, keys: ['dévalorisant', 'blême|bâill|dormir|fatigue'],
        model: 'b) Dévalorisant : les jurés sont « blêmes », ils bâillent et n’ont qu’« une grande envie de dormir », comme si la vie d’un homme ne les intéressait pas.' },
      { q: 'L’impression qui se dégage de la description du lieu est plutôt : a) une impression d’espoir b) de désespoir c) de peur. Recopiez la bonne réponse et justifiez-la.', pts: 1, keys: ['espoir', 'lumière|soleil|clair|fenêtres|liberté|gai'],
        model: 'a) Une impression d’espoir : la salle est lumineuse, les fenêtres sont ouvertes, le soleil et la petite fleur créent une atmosphère gaie ; le narrateur ne pense qu’à la liberté.' },
      { q: '« Il faut être privé de sa liberté pour apprécier son importance. » Partagez-vous cet avis ? Justifiez votre réponse.', pts: 1, keys: AVIS,
        model: 'Oui, en partie, car on ne remarque pas ce qu’on a toujours eu : comme le condamné, on mesure la valeur de la liberté quand on la perd. Mais on peut aussi l’apprécier en écoutant ceux qui en ont été privés.' },
      { q: 'Le thème de cette œuvre est-il toujours d’actualité ? Justifiez.', pts: 1, keys: AVIS,
        model: 'Oui, je pense qu’il est toujours d’actualité, car la peine de mort existe encore dans de nombreux pays et le débat sur son abolition continue.' }
    ],
    writing: {
      sujet: '« Le jeune a besoin d’apprendre de ses erreurs ; il ne faut ni le punir ni le juger. » Partagez-vous ce point de vue ? Rédigez un texte dans lequel vous développerez votre réflexion à l’aide d’arguments et d’exemples précis.',
      ar: '«الشاب بحاجة إلى التعلم من أخطائه؛ لا يجب معاقبته ولا الحكم عليه». هل تشاطر وجهة النظر هذه؟ اكتب نصا تعرض فيه تفكيرك بالاعتماد على حجج وأمثلة دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : tout le monde se trompe, surtout quand on est jeune. Faut-il punir ou laisser apprendre ?',
        'Oui : l’erreur est une source d’apprentissage ; la punition sévère humilie et pousse à la révolte.',
        'Mais : certaines fautes graves demandent une sanction juste, qui apprend la responsabilité.',
        'Conclusion : expliquer, accompagner et sanctionner avec mesure plutôt que juger.'],
      model: [
        'Chacun commet des erreurs, et les jeunes plus que les autres, car ils découvrent la vie. Certains pensent qu’il faut les laisser apprendre de leurs erreurs, sans les punir ni les juger. Je partage en grande partie ce point de vue.',
        'D’abord, l’erreur est une excellente école. Un élève qui rate un examen comprend mieux comment travailler la fois suivante. Si on le punit durement ou si on le traite d’incapable, il perd confiance et peut se révolter.',
        'Cependant, toutes les erreurs ne se valent pas. Quand un jeune met les autres en danger, une sanction juste est nécessaire : elle lui apprend que ses actes ont des conséquences. Dans Le Dernier Jour d’un condamné, Hugo montre d’ailleurs que la société devrait éduquer plutôt que tuer.',
        'En conclusion, il vaut mieux expliquer et accompagner le jeune que le juger. La sanction, quand elle est nécessaire, doit l’aider à grandir et non l’écraser.'
      ]
    },
    source: src('examens-1bac-souss-massa-fr-2017.pdf')
  },

  // ------------------------------------------------------------ Laâyoune 2014 · deux textes : Le Dernier Jour + Antigone
  {
    id: 'reel-lsh-2014', type: 'reel', book: 'antigone', alsoBook: 'dernier-jour', title: 'Deux textes : la toilette du condamné et le navire de Créon',
    region: 'Laâyoune-Sakia El Hamra', city: 'Laâyoune', year: 2014, session: 'Session normale', filiere: 'Filières littéraires, scientifiques, techniques et économiques',
    extrait: { chapter: 9, desc: 'Un sujet à deux textes. Texte 1 : Le Dernier Jour d’un condamné, chapitre XLVIII (imprimé ci-dessous) : à l’Hôtel de Ville, le bourreau coupe les cheveux du condamné pendant qu’un jeune homme prend des notes. Texte 2 : Antigone, la tirade où Créon, hors de lui, secoue Antigone et compare le pouvoir à un navire dans la tempête : il faut que quelqu’un dise « oui » et tienne la barre (partie 9, dans ton livre).',
      source: 'Texte 1 : Victor Hugo, Le Dernier Jour d’un condamné, chapitre XLVIII (1829).',
      protege: 'Le texte 2 (Antigone) n’est pas reproduit ici car la pièce est protégée par le droit d’auteur. Lis-le dans ton livre : c’est la grande réplique de Créon sur le navire, dans l’affrontement avec Antigone.',
      texte: [
        'Mes cheveux, coupés au hasard, tombaient par mèches sur mes épaules, et l’homme au chapeau à trois cornes les époussetait doucement avec sa grosse main.',
        'Autour, on parlait à voix basse.',
        'Il y avait un grand bruit au dehors, comme un frémissement qui ondulait dans l’air. J’ai cru d’abord que c’était la rivière ; mais, à des rires qui éclataient, j’ai reconnu que c’était la foule.',
        'Un jeune homme, près de la fenêtre, qui écrivait, avec un crayon, sur un portefeuille, a demandé à un des guichetiers comment s’appelait ce qu’on faisait là.',
        '— La toilette du condamné, a répondu l’autre.',
        'J’ai compris que cela serait demain dans le journal.'
      ] },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre et genre littéraire du texte 1 et du texte 2.', pts: 1, keys: ['Dernier Jour', 'thèse|roman', 'Antigone', 'tragédie'],
        model: 'Texte 1 : Le Dernier Jour d’un condamné, roman à thèse. Texte 2 : Antigone, tragédie moderne.' },
      { q: 'Situez les deux extraits : a) Le condamné se trouve à : Bicêtre / l’Hôtel de Ville / la Conciergerie. b) Il va mourir dans : 6 heures / 4 heures / 1 heure. c) Quel est le but poursuivi par Créon tout au long de cette conversation (texte 2) ?', pts: 1, keys: ['Hôtel de Ville', '1 heure|une heure', 'convaincre|renoncer|sauver'],
        model: 'a) À l’Hôtel de Ville. b) Dans une heure. c) Créon veut convaincre Antigone de renoncer à son projet d’enterrer Polynice, pour la sauver.' },
      { q: 'Texte 1 : quelle action montre qu’il s’agit de la toilette du condamné ?', pts: 1, keys: ['cheveux|coupe'],
        model: 'La coupe des cheveux : « Mes cheveux, coupés au hasard, tombaient par mèches sur mes épaules ».' },
      { q: 'a) L’homme au chapeau à trois cornes est-il le juge, le gendarme ou le bourreau ? b) Qui est le jeune homme qui écrivait près de la fenêtre ?', pts: 1, keys: ['bourreau', 'journaliste'],
        model: 'a) Le bourreau. b) Un journaliste : le condamné comprend que « cela serait demain dans le journal ».' },
      { q: '« Il y avait un grand bruit au dehors, comme un frémissement qui ondulait dans l’air. » Quelle figure de style reconnaissez-vous ? Quel est l’effet produit ?', pts: 1, keys: ['comparaison', 'foule|bruit|nombreu'],
        model: 'Une comparaison (outil « comme »). Elle met l’accent sur la foule immense qui vient assister à l’exécution : son bruit continu ressemble à celui d’une rivière.' },
      { q: 'Texte 2 : a) À qui Créon s’adresse-t-il ? b) Créon est-il calme ou en colère ?', pts: 1, keys: ['Antigone', 'colère'],
        model: 'a) Créon s’adresse à Antigone. b) Il est en colère : il la secoue, « hors de lui », et l’insulte.' },
      { q: 'Relevez un indice qui montre que les deux protagonistes ne se comprennent pas.', pts: 1, keys: ['comprendre|essaie de comprendre|didascalie|hors de lui'],
        model: 'Créon lui demande d’essayer de comprendre « une minute », en ajoutant qu’il a bien essayé, lui, de la comprendre ; la didascalie « hors de lui » montre aussi qu’ils ne s’entendent pas.' },
      { q: 'Relevez quatre mots appartenant au champ lexical de la mer.', pts: 1, keys: ['barque|bateau|navire', 'gouvernail|mât|voile', 'équipage|radeau|eau|vague|tempête'],
        model: 'Par exemple : eau, barque, équipage, mât, voiles, radeau, gouvernail.' },
      { q: 'Approuvez-vous la conduite de la foule qui vient assister à l’exécution du condamné ? Justifiez votre réponse.', pts: 1, keys: AVIS,
        model: 'Non, je ne l’approuve pas, car la foule rit et vient voir mourir un homme comme on va au spectacle : c’est une curiosité cruelle et inhumaine.' },
      { q: 'Beaucoup de jeunes pensent que les adultes ne les comprennent pas. Êtes-vous de cet avis ? Justifiez votre réponse.', pts: 1, keys: AVIS,
        model: 'Je pense que c’est parfois vrai, car les adultes jugent avec leur expérience et oublient ce qu’ils ont vécu jeunes, comme Créon face à Antigone. Mais le dialogue permet souvent de mieux se comprendre.' }
    ],
    writing: {
      sujet: 'Ces derniers temps, au Maroc, les médias relatent chaque jour des cas de vol à main armée, d’agression, et même de meurtres perpétrés (commis) par des jeunes. Quelles sont à votre avis les causes de ces phénomènes ? Que proposez-vous comme solutions pour y remédier ?',
      ar: 'في الآونة الأخيرة، تنقل وسائل الإعلام بالمغرب يوميا حالات سرقة بالسلاح وعنف بل وجرائم قتل يرتكبها شباب. ما أسباب هذه الظواهر في رأيك؟ وما الحلول التي تقترحها لمعالجتها؟',
      grille: GRILLE,
      plan: ['Introduction : la violence des jeunes inquiète la société ; il faut en chercher les causes pour trouver des solutions.',
        'Causes : la pauvreté et le chômage, l’échec scolaire, la drogue, les mauvaises fréquentations, l’influence de certains contenus violents.',
        'Solutions : l’école et la formation, l’emploi des jeunes, des maisons de jeunes et du sport, la lutte contre la drogue, le rôle de la famille.',
        'Conclusion : punir ne suffit pas, il faut prévenir (comme le dit Hugo : éduquer plutôt que punir).'],
      model: [
        'Ces dernières années, les médias marocains parlent souvent de vols, d’agressions et même de meurtres commis par des jeunes. Ces faits inquiètent les familles. Pour lutter contre eux, il faut d’abord en comprendre les causes.',
        'La première cause est sociale : la pauvreté, le chômage et l’abandon scolaire laissent beaucoup de jeunes sans avenir. À cela s’ajoutent la drogue, qui pousse à voler pour en acheter, et les mauvaises fréquentations. Enfin, certains films et réseaux sociaux banalisent la violence.',
        'Les solutions doivent donc être nombreuses. Il faut lutter contre l’échec scolaire, offrir des formations et des emplois, et ouvrir des maisons de jeunes, des terrains de sport et des clubs culturels. Les familles, elles, doivent rester proches de leurs enfants et dialoguer avec eux.',
        'En conclusion, la prison ne suffit pas. Comme le montre Victor Hugo dans Le Dernier Jour d’un condamné, la société doit prévenir le crime en éduquant, plutôt que de seulement le punir.'
      ]
    },
    source: src('examens-1bac-laayoune-sakia-el-hamra-fr-2014.pdf')
  },

  // ------------------------------------------------------------ Laâyoune 2014 rattrapage · Antigone
  {
    id: 'reel-lsh-2014r', type: 'reel', book: 'antigone', title: 'Le récit du Messager',
    region: 'Laâyoune-Sakia El Hamra', city: 'Laâyoune', year: 2014, session: 'Session de rattrapage', filiere: 'Filières littéraires, scientifiques, techniques et économiques',
    extrait: { chapter: 13, desc: 'Le récit du Messager, à la fin de la pièce : on vient d’enfermer Antigone dans la caverne quand on entend une plainte. Créon fait retirer les pierres : Antigone s’est pendue avec les fils de sa ceinture, Hémon la tient dans ses bras. Il crache au visage de son père, puis se tue avec son épée et s’étend contre Antigone.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, genre de l’œuvre, auteur, siècle.', pts: 1, keys: ['Antigone', 'tragédie', 'Anouilh', 'XX|20'],
        model: 'Titre : Antigone ; genre : tragédie moderne ; auteur : Jean Anouilh ; siècle : XXe siècle.' },
      { q: 'a) D’après votre lecture de l’œuvre, cette scène se situe-t-elle au début, au nœud ou à la fin ? b) Comment Antigone va-t-elle être exécutée ?', pts: 1, keys: ['fin', 'enterr|vivante|trou|caverne|emmur'],
        model: 'a) À la fin de l’œuvre (le dénouement). b) Elle doit être enterrée vivante dans un trou, une caverne fermée par des pierres ; elle s’y pend avec les fils de sa ceinture.' },
      { q: 'Pourquoi le roi et les esclaves se précipitaient-ils pour enlever les pierres ?', pts: 1, keys: ['voix|plainte|entendu', 'Hémon|nouvelle'],
        model: 'Parce qu’ils ont entendu une plainte nouvelle venant du fond du trou : ce n’était pas la voix d’Antigone, mais celle d’Hémon.' },
      { q: 'Comment chacun des deux personnages s’est-il donné la mort ? a) Antigone b) Hémon', pts: 1, keys: ['pendue|ceinture', 'épée'],
        model: 'a) Antigone s’est pendue avec les fils de sa ceinture. b) Hémon s’est plongé son épée dans le ventre.' },
      { q: 'Créon essaie de relever Hémon et le supplie. Comment Hémon réagit-il ?', pts: 1, keys: ['regarde|mépris', 'crache', 'épée|tue'],
        model: 'Hémon ne l’écoute pas. Il se dresse, regarde son père avec mépris sans rien dire, lui crache au visage, tire son épée, puis se tue.' },
      { q: 'Relevez du texte deux comparaisons.', pts: 1, keys: ['collier', 'petit garçon|lame|comme'],
        model: 'Par exemple : les fils de la ceinture lui font « comme un collier d’enfant » ; Hémon n’a « jamais tant ressemblé au petit garçon d’autrefois » ; le regard d’Hémon que Créon ne peut éviter « comme la lame ».' },
      { q: 'Relevez du texte deux termes ou expressions appartenant au champ lexical de la mort.', pts: 1, keys: ['tombe|tombeau|trou', 'pendue|flaque rouge|épée|mort'],
        model: 'Par exemple : tombeau, tombe, pendue, une immense flaque rouge.' },
      { q: 'La tonalité que ce champ lexical donne au texte est : comique / ironique / tragique. Choisissez la bonne réponse.', pts: 1, keys: ['tragique'],
        model: 'Tragique.' },
      { q: 'Au lieu de continuer sa vie, Hémon a choisi de se suicider après la mort de la fille qu’il aime. Approuvez-vous son geste ? Justifiez votre réponse.', pts: 1, keys: AVIS,
        model: 'Non, je ne l’approuve pas, car la vie est précieuse et la douleur, même très grande, peut s’apaiser avec le temps. Je comprends pourtant son désespoir : il perd celle qu’il aime et ne croit plus en son père.' },
      { q: 'Pensez-vous qu’Antigone mérite la peine de mort ? Justifiez votre point de vue.', pts: 1, keys: AVIS,
        model: 'Non, je pense qu’elle ne la mérite pas, car elle a seulement voulu enterrer son frère par amour et par devoir. Désobéir à une loi injuste n’est pas un crime qui mérite la mort.' }
    ],
    writing: {
      sujet: 'Certains parents ne laissent pas leurs enfants jouer sous prétexte que le jeu est une perte de temps. Partagez-vous l’attitude de ces parents ? Justifiez votre point de vue à l’aide d’arguments et d’exemples.',
      ar: 'لا يترك بعض الآباء أبناءهم يلعبون بدعوى أن اللعب مضيعة للوقت. هل تشاطر هؤلاء الآباء موقفهم؟ علّل رأيك بحجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : certains parents voient le jeu comme une perte de temps. Ont-ils raison ?',
        'Le jeu est utile : il développe le corps (sport), l’intelligence (jeux de réflexion), l’imagination et les relations avec les autres.',
        'Les parents ont raison sur un point : trop de jeu, surtout sur écran, nuit aux études et au sommeil.',
        'Conclusion : ne pas interdire le jeu, mais l’organiser avec les devoirs.'],
      model: [
        'Certains parents interdisent le jeu à leurs enfants, car ils pensent que c’est une perte de temps. Je ne partage pas leur attitude, même si leur inquiétude se comprend.',
        'En effet, le jeu est nécessaire à l’enfant. Le sport fortifie son corps, les jeux de réflexion comme les échecs développent son intelligence, et les jeux collectifs lui apprennent à partager et à respecter des règles. Un enfant qui joue apprend sans s’en rendre compte.',
        'Il est vrai que l’excès est dangereux : un élève qui passe ses soirées sur des jeux vidéo dort mal et néglige ses devoirs. Les parents ont donc raison de surveiller le temps de jeu.',
        'En conclusion, il ne faut pas interdire le jeu, mais l’organiser : d’abord les devoirs, ensuite le jeu. Ainsi l’enfant grandit à la fois sérieux et heureux.'
      ]
    },
    source: src('examens-1bac-laayoune-sakia-el-hamra-fr-2014-n.pdf')
  },

  // ------------------------------------------------------------ Souss-Massa 2017 rattrapage · Antigone
  {
    id: 'reel-ss-2017r', type: 'reel', book: 'antigone', title: 'Créon, Antigone et le navire',
    region: 'Souss-Massa', city: 'Agadir', year: 2017, session: 'Session de rattrapage (juillet)', filiere: 'Toutes les filières (lettres, sciences, SEG, technologies, arts appliqués)',
    extrait: { chapter: 9, desc: 'L’affrontement entre Créon et Antigone : Antigone lui dit qu’il a peur d’elle et qu’il est trop sensible pour être un bon tyran. Créon avoue qu’il ne voudrait pas la faire tuer. Hors de lui, il la secoue et compare l’État à un navire dans la tempête : il faut que quelqu’un dise « oui ». Antigone répond qu’avec ses ongles cassés et sa peur, c’est elle qui est reine ; Créon lui demande de vivre.' },
    questions: [
      { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, siècle.', pts: 1, keys: ['Antigone', 'Anouilh', 'tragédie|théâtre', 'XX|20'],
        model: 'Titre : Antigone ; auteur : Jean Anouilh ; genre : théâtre, tragédie moderne ; siècle : XXe siècle.' },
      { q: 'Cette scène est située : a) au début b) au milieu c) à la fin de l’œuvre. Recopiez la bonne réponse. Justifiez-la.', pts: 1, keys: ['milieu', 'nœud|arrêtée|conduite devant Créon|affrontement'],
        model: 'b) Au milieu de l’œuvre : c’est le nœud. Arrêtée par les gardes, Antigone est conduite devant Créon, qui essaie de la convaincre.' },
      { q: 'a) Quelle est l’intention de Créon ? b) Antigone est-elle d’accord ? Pourquoi ?', pts: 1, keys: ['sauver', 'non|pas d’accord|refuse', 'obligée|voudrais pas|veut pas'],
        model: 'a) Créon veut sauver Antigone. b) Non : elle refuse, car elle dit qu’elle n’est pas obligée de faire ce qu’elle ne voudrait pas.' },
      { q: 'Répondez par « Vrai » ou « Faux » : a) Créon est courageux. b) Créon fait peur à Antigone. c) Créon change de comportement. d) Créon ne veut pas tuer Antigone.', pts: 1, keys: ['faux', 'vrai'],
        model: 'a) Faux. b) Faux. c) Vrai. d) Vrai.' },
      { q: 'Relevez dans le texte deux arguments présentés par Créon pour convaincre Antigone.', pts: 1, keys: ['ordre|Thèbes|payé', 'fils|Hémon|aime'],
        model: 'Le cadavre de Polynice suffit déjà à faire régner l’ordre dans Thèbes ; et son fils Hémon aime Antigone (« Mon fils t’aime »).' },
      { q: 'La didascalie « la secoue soudain, hors de lui » montre : a) un Créon calme b) un Créon en colère c) un Créon sage. Recopiez la bonne réponse.', pts: 1, keys: ['colère'],
        model: 'b) Un Créon en colère.' },
      { q: 'Relevez dans le texte quatre mots appartenant au champ lexical de la marine.', pts: 1, keys: ['barque|bateau', 'gouvernail|mât|voile', 'équipage|radeau|cale|pont|barre'],
        model: 'Par exemple : barque, gouvernail, équipage, radeau, mât, voiles.' },
      { q: '« On gueule un ordre et on tire dans le tas. » À quel niveau de langue appartient cet énoncé ?', pts: 1, keys: ['familier'],
        model: 'Au niveau de langue familier (« gueuler », « dans le tas »).' },
      { q: 'Si vous étiez à la place de Créon, agiriez-vous de la même façon ? Pourquoi ?', pts: 1, keys: AVIS,
        model: 'Non, je n’agirais pas de la même façon, car je chercherais à respecter à la fois la loi et la famille : j’accepterais qu’on enterre Polynice simplement, pour éviter la mort d’Antigone.' },
      { q: 'Pour bien communiquer avec les autres, il faut éviter de dire « Non ». Êtes-vous d’accord ? Pourquoi ?', pts: 1, keys: AVIS,
        model: 'Je ne suis pas tout à fait d’accord, car dire « non » est parfois nécessaire pour défendre ses idées ; mais il faut savoir l’expliquer calmement et écouter l’autre.' }
    ],
    writing: {
      sujet: '« Seules les personnes âgées peuvent nous donner de bons conseils. » Partagez-vous ce point de vue ? Développez votre réflexion en vous appuyant sur des arguments précis.',
      ar: '«وحدهم كبار السن يستطيعون أن يقدموا لنا نصائح جيدة». هل تشاطر وجهة النظر هذه؟ طوّر تفكيرك بالاعتماد على حجج دقيقة.',
      grille: GRILLE,
      plan: ['Introduction : on dit souvent que l’âge apporte la sagesse. Les personnes âgées sont-elles les seules à bien conseiller ?',
        'Oui, souvent : elles ont l’expérience de la vie, elles ont vécu des erreurs et des réussites.',
        'Mais pas seulement : un ami, un professeur, un jeune spécialiste peuvent aussi bien conseiller ; et les anciens peuvent se tromper (Créon).',
        'Conclusion : écouter les personnes âgées, mais garder son esprit critique et choisir les bons conseillers.'],
      model: [
        'On dit souvent que l’âge apporte la sagesse, et que seules les personnes âgées savent donner de bons conseils. Ce point de vue est en partie juste, mais il me paraît trop absolu.',
        'Il est vrai que les personnes âgées ont une grande expérience. Elles ont connu des difficultés, commis des erreurs et trouvé des solutions. Les conseils d’un grand-père sur le travail ou la famille peuvent éviter bien des erreurs.',
        'Cependant, l’âge ne garantit pas toujours la sagesse. Dans Antigone, Créon, l’adulte, conseille à sa nièce un bonheur fait de compromis, et cela conduit à la catastrophe. De plus, un ami du même âge comprend parfois mieux nos problèmes, et un jeune médecin ou un professeur donne des conseils précis dans son domaine.',
        'En conclusion, il faut écouter les personnes âgées avec respect, mais aussi d’autres conseillers, et garder son propre jugement.'
      ]
    },
    source: src('examens-1bac-souss-massa-fr-2017-n.pdf')
  },

  // ------------------------------------------------------------ Oriental 2018 rattrapage · Antigone
  {
    id: 'reel-or-2018r', type: 'reel', book: 'antigone', title: 'Antigone et Hémon : le pardon',
    region: 'Oriental', city: 'Oujda', year: 2018, session: 'Session de rattrapage (juillet)', filiere: 'Filières scientifiques, littéraires et techniques',
    extrait: { chapter: 5, desc: 'La scène entre Antigone et Hémon : Antigone demande pardon pour leur dispute de la veille, parle du petit garçon qu’ils auraient pu avoir et de la mère qu’elle aurait été, puis veut être sûre qu’Hémon l’aime comme une femme et ne regrette pas Ismène, qu’elle trouve plus belle qu’elle.' },
    questions: [
      { q: 'D’après votre lecture de l’œuvre, recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, personnage principal.', pts: 1, keys: ['Antigone', 'Anouilh', 'tragédie|théâtre'],
        model: 'Titre : Antigone ; auteur : Jean Anouilh ; genre : pièce de théâtre, tragédie moderne ; personnage principal : Antigone.' },
      { q: 'Répondez par « Vrai » ou « Faux » : a) Antigone est la sœur d’Ismène. b) Créon est le roi de Thèbes. c) Hémon est le fiancé d’Ismène. d) Polynice est le fils de Créon.', pts: 1, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Vrai. c) Faux (il est le fiancé d’Antigone). d) Faux (Polynice est le frère d’Antigone, fils d’Œdipe).' },
      { q: 'Pourquoi Antigone demande-t-elle pardon à Hémon ?', pts: 1, keys: ['disput', 'veille|hier|tort'],
        model: 'Parce qu’ils se sont disputés la veille au soir et qu’elle pense que c’est elle qui avait tort.' },
      { q: '« Ton parfum était encore là et je t’avais déjà pardonné. » Dans cette réplique, Hémon veut dire : je t’ai tout de suite pardonné / je te pardonnerai plus tard / je ne t’ai jamais pardonné. Recopiez la bonne proposition.', pts: 1, keys: ['tout de suite'],
        model: 'Je t’ai tout de suite pardonné.' },
      { q: 'Antigone pense être une très bonne mère. Relevez dans le texte une phrase qui le montre.', pts: 1, keys: ['maman|mère', 'sûre|défendu|serré|peur'],
        model: 'Par exemple la phrase où elle dit que son petit garçon aurait eu une maman toute petite et mal peignée, mais plus sûre que toutes les vraies mères du monde.' },
      { q: '« J’ai une vraie femme », a répondu Hémon. Réécrivez cet énoncé au discours indirect.', pts: 1, keys: ['qu’il avait|qu\'il avait'],
        model: 'Hémon a répondu qu’il avait une vraie femme.' },
      { q: '« Ismène est rose et dorée comme un fruit. » Analysez la comparaison : comparé, outil, comparant, point commun.', pts: 1, keys: ['Ismène', 'comme', 'fruit', 'rose|dorée|beauté'],
        model: 'Comparé : Ismène ; outil : comme ; comparant : un fruit ; point commun : rose et dorée, c’est-à-dire la beauté.' },
      { q: 'Antigone veut s’assurer qu’Hémon l’aime. Relevez dans le texte deux indices qui le montrent.', pts: 1, keys: ['aimes|aimais', 'n’est-ce pas|comme une femme|sûr'],
        model: 'Ses questions répétées : « Tu m’aimes, n’est-ce pas ? », « Tu m’aimes comme une femme ? », ou encore quand elle lui demande s’il est bien sûr de ne pas s’être trompé de jeune fille au bal.' },
      { q: 'Antigone demande pardon à Hémon sans aucun complexe. Dites en une ou deux phrases ce que vous pensez de ce comportement.', pts: 1, keys: AVIS,
        model: 'Je trouve ce comportement admirable, car reconnaître ses torts demande du courage et de l’humilité ; demander pardon permet de garder une relation sincère.' },
      { q: 'Antigone affirme être une bonne mère. Pourrait-elle l’être, selon vous ? Justifiez votre réponse.', pts: 1, keys: AVIS,
        model: 'Oui, je pense qu’elle aurait pu l’être, car elle est courageuse, fidèle et prête à tout pour protéger ceux qu’elle aime, comme elle le fait pour son frère.' }
    ],
    writing: {
      sujet: 'Aimeriez-vous avoir des parents qui font tout à votre place ou, au contraire, des parents qui vous aident à compter sur vous-même ? Rédigez un texte dans lequel vous justifierez votre réponse à l’aide d’arguments et d’exemples.',
      ar: 'هل تفضّل أن يكون لك آباء يقومون بكل شيء مكانك، أم بالعكس آباء يساعدونك على الاعتماد على نفسك؟ اكتب نصا تعلل فيه جوابك بحجج وأمثلة.',
      grille: GRILLE,
      plan: ['Introduction : certains parents font tout pour leurs enfants, d’autres leur apprennent l’autonomie. Que préférer ?',
        'Des parents qui font tout : confort et protection, mais l’enfant reste dépendant et fragile.',
        'Des parents qui aident à compter sur soi : responsabilité, confiance en soi, préparation à la vie adulte.',
        'Conclusion : je préfère des parents qui accompagnent sans tout faire à ma place.'],
      model: [
        'Certains parents font tout à la place de leurs enfants : ils rangent leur chambre, choisissent leurs études et règlent leurs problèmes. D’autres préfèrent les aider à compter sur eux-mêmes. Pour ma part, je préfère la seconde attitude.',
        'Il est vrai que des parents qui font tout offrent un grand confort : l’enfant se sent protégé et n’a pas de soucis. Mais il risque de rester dépendant. Le jour où il devra vivre seul, à l’université par exemple, il ne saura pas se débrouiller.',
        'Au contraire, des parents qui encouragent l’autonomie préparent leur enfant à la vie. En lui confiant des responsabilités, comme gérer son argent de poche ou organiser ses révisions, ils lui donnent confiance en lui. Il apprend aussi de ses erreurs.',
        'En conclusion, je souhaite des parents présents, qui conseillent et soutiennent, mais qui me laissent agir moi-même. C’est ainsi qu’on devient adulte.'
      ]
    },
    source: src('examens-1bac-oriental-fr-2018-n.pdf')
  },

  // ------------------------------------------------------------ Oriental 2013 rattrapage · Antigone
  {
    id: 'reel-or-2013r', type: 'reel', book: 'antigone', title: 'La Nourrice et l’« amoureux » d’Antigone',
    region: 'Oriental', city: 'Oujda', year: 2013, session: 'Session de rattrapage (juillet)', filiere: 'Filières scientifiques, littéraires et techniques (sauf enseignement originel)',
    extrait: { chapter: 2, desc: 'Le retour d’Antigone à l’aube : la Nourrice a trouvé son lit vide à quatre heures et croit qu’elle avait un rendez-vous d’amour. Antigone répond étrangement qu’elle a bien un « amoureux ». La Nourrice, en colère, lui reproche son hypocrisie et menace de tout dire à son oncle Créon.' },
    questions: [
      { q: 'D’après votre lecture de la pièce : « Toi, la fille d’un roi ». Quel est le nom de ce roi dont Antigone est la fille ?', pts: 0.5, keys: ['Œdipe|Oedipe'],
        model: 'Œdipe.' },
      { q: 'Qui est Ismène ?', pts: 0.5, keys: ['sœur|soeur'],
        model: 'C’est la sœur d’Antigone.' },
      { q: 'Qu’est-ce qu’Antigone était allée faire dehors alors qu’il faisait encore nuit ?', pts: 0.5, keys: ['enterrer|terre|couvrir', 'frère|Polynice'],
        model: 'Elle est allée enterrer son frère Polynice (le couvrir de terre).' },
      { q: '« Oui, nourrice, oui, le pauvre. » Qui est ce pauvre dont il est question dans cet énoncé ?', pts: 0.5, keys: ['Polynice|frère'],
        model: 'Polynice, le frère d’Antigone.' },
      { q: 'Pourquoi la nourrice est-elle en colère contre Antigone ?', pts: 1, keys: ['sortie|nuit|dehors|lit'],
        model: 'Parce qu’Antigone est sortie pendant la nuit sans rien dire : la Nourrice a trouvé son lit vide et croit qu’elle avait un rendez-vous.' },
      { q: '« Je me lève pour voir si elle n’était pas découverte. » a) De qui parle la nourrice ? b) D’après vous, pourquoi parle-t-elle d’elle à la troisième personne ?', pts: 2, keys: ['Antigone', 'colère|mépris|fâchée|distance'],
        model: 'a) Elle parle d’Antigone. b) Parler d’elle à la troisième personne, devant elle, est une façon de marquer sa colère et une certaine distance, presque du mépris, comme si Antigone n’était pas là.' },
      { q: '« Tu me traites comme une vieille bête. » a) Identifiez la figure de style employée par la nourrice. b) Pourquoi la nourrice emploie-t-elle cette figure de style ?', pts: 2, keys: ['comparaison', 'considère pas|respect|méprise|ignore'],
        model: 'a) C’est une comparaison (outil « comme »). b) Pour dire qu’Antigone ne la considère pas, ne la respecte pas et lui cache tout.' },
      { q: 'De quoi la nourrice accuse-t-elle Antigone ?', pts: 1, keys: ['amoureux|rendez-vous|amant'],
        model: 'Elle l’accuse d’être sortie la nuit rejoindre un amoureux.' },
      { q: 'D’après vous, pourquoi Antigone refuse-t-elle d’être traitée de « mauvaise » ?', pts: 1, keys: ['frère|devoir|bien|juste|innocente|avilissant'],
        model: 'Parce qu’elle trouve cette accusation injuste et humiliante : elle n’a rien fait de mal, au contraire, elle a accompli son devoir envers son frère.' },
      { q: 'Que pensez-vous d’Antigone dans ce passage ?', pts: 1, keys: AVIS,
        model: 'Je pense qu’Antigone est mystérieuse et courageuse : elle garde son secret pour protéger les autres et accepte d’être mal jugée, alors qu’elle vient de risquer sa vie.' }
    ],
    writing: {
      sujet: 'Dans notre société, les parents accordent généralement moins de liberté aux filles qu’aux garçons. Pensez-vous que ce comportement soit justifié ? Rédigez un texte argumentatif dans lequel vous développez votre point de vue.',
      ar: 'في مجتمعنا، يمنح الآباء عموما حرية أقل للبنات مقارنة بالأولاد. هل تعتقد أن هذا السلوك مبرر؟ اكتب نصا حجاجيا تطور فيه وجهة نظرك.',
      grille: GRILLE,
      plan: ['Introduction : dans beaucoup de familles, les filles ont moins de liberté que les garçons. Est-ce juste ?',
        'Les raisons des parents : la peur pour la sécurité des filles, les traditions, le regard de la société.',
        'Mais ce comportement est injuste : filles et garçons ont les mêmes droits et les mêmes capacités ; la confiance rend responsable.',
        'Conclusion : protéger tous les enfants de la même façon et éduquer filles et garçons au respect.'],
      model: [
        'Dans notre société, beaucoup de parents laissent sortir leurs fils librement, mais surveillent davantage leurs filles. Ce comportement est-il justifié ? Je ne le pense pas, même si je comprends les raisons des parents.',
        'Les parents agissent souvent par peur. Ils craignent pour la sécurité de leurs filles et sont attachés aux traditions et au regard des voisins. Comme la Nourrice dans Antigone, ils pensent protéger l’honneur de la famille.',
        'Pourtant, ce comportement est injuste. Les filles réussissent souvent mieux à l’école et ont les mêmes droits que les garçons. Leur refuser la liberté, c’est leur dire qu’on n’a pas confiance en elles. Or c’est la confiance qui rend responsable.',
        'En conclusion, les parents doivent protéger tous leurs enfants de la même façon et apprendre à leurs fils à respecter les filles. L’égalité dans la famille prépare l’égalité dans la société.'
      ]
    },
    source: src('examens-1bac-oriental-fr-2013-n.pdf')
  }
];
