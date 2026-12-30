// La Boîte à merveilles: more words (level 2 « Plus », level 3 « Expert ») and more exam-type questions per chapter.
// Our own words: the questions refer to the chapter, never to a quoted passage of the novel.
// keys: groups of accepted words for the offline check ("a|b" = a or b).

export default {
  1: {
    vocab: [
      { w: 'Un fqih', d: 'Maître de l’école coranique, qui apprend le Coran aux enfants.', a: 'الفقيه', lv: 2 },
      { w: 'La médina', d: 'La vieille ville, entourée de remparts, aux ruelles étroites.', a: 'المدينة القديمة', lv: 2 },
      { w: 'Un patio', d: 'Cour intérieure, à ciel ouvert, au centre de la maison.', a: 'وسط الدار', lv: 2 },
      { w: 'La solitude', d: 'L’état d’une personne seule, qui se sent isolée.', a: 'الوحدة', lv: 2 },
      { w: 'Un roman autobiographique', d: 'Récit où l’auteur raconte sa propre vie, avec une part d’invention.', a: 'رواية سيرذاتية', lv: 3 },
      { w: 'Le narrateur', d: 'Celui qui raconte l’histoire (ici, l’enfant devenu adulte).', a: 'السارد', lv: 3 },
      { w: 'Une réminiscence', d: 'Un souvenir qui revient à l’esprit.', a: 'ذكرى تعود إلى الذهن', lv: 3 },
      { w: 'Superstitieux', d: 'Qui croit aux présages, aux mauvais sorts et à la magie.', a: 'مؤمن بالخرافات', lv: 3 }
    ],
    questions: [
      { q: 'Qui est le narrateur de ce chapitre ? Quel âge a-t-il au moment des faits racontés ?', pts: 1, keys: ['Sidi Mohammed|narrateur|enfant', 'six|6'],
        model: 'Le narrateur est Sidi Mohammed, devenu adulte, qui se souvient de son enfance : au moment des faits, il a six ans.' },
      { q: 'Pourquoi la maison s’appelle-t-elle « Dar Chouafa » ?', pts: 1, keys: ['voyante|Chouafa', 'rez-de-chaussée|habite'],
        model: 'La maison s’appelle Dar Chouafa, « la maison de la voyante », parce qu’une voyante, la Chouafa, habite au rez-de-chaussée.' },
      { q: 'Relevez deux lieux que l’enfant fréquente dans ce chapitre.', pts: 1, keys: ['Msid|école', 'hammam|bain'],
        model: 'L’enfant fréquente le Msid, l’école coranique, et le hammam, où il accompagne sa mère.' },
      { q: 'Quel sentiment domine chez l’enfant dans ce chapitre ? Justifiez par un élément du chapitre.', pts: 1, keys: ['solitude|seul|isolé', 'boîte|réfugie|rêve'],
        model: 'C’est la solitude : l’enfant n’a pas d’ami et, après la dispute de sa mère avec Rahma, il se réfugie seul dans sa boîte à merveilles.' },
      { q: 'Selon vous, pourquoi l’enfant se réfugie-t-il dans sa boîte ? Justifiez votre réponse.', pts: 1, keys: ['seul|solitude', 'rêve|imagin|merveill'],
        model: 'À mon avis, il se réfugie dans sa boîte parce qu’il est seul et incompris : les objets de sa boîte lui permettent de rêver et d’oublier le monde des adultes.' }
    ]
  },
  2: {
    vocab: [
      { w: 'La guérison', d: 'Le fait de retrouver la santé après une maladie.', a: 'الشفاء', lv: 2 },
      { w: 'Un pèlerinage', d: 'Visite d’un lieu saint pour prier.', a: 'زيارة/حج إلى مكان مقدس', lv: 2 },
      { w: 'Une bénédiction', d: 'Souhait de bonheur et de protection, au nom de Dieu.', a: 'دعاء بالبركة', lv: 2 },
      { w: 'Une confidente', d: 'Amie à qui l’on confie ses secrets.', a: 'كاتمة الأسرار', lv: 2 },
      { w: 'Le culte des saints', d: 'L’habitude de visiter et de prier les saints pour obtenir leur aide.', a: 'التبرك بالأولياء', lv: 3 },
      { w: 'Une formule de politesse', d: 'Phrase toute faite qu’on dit pour saluer ou remercier.', a: 'عبارة مجاملة', lv: 3 },
      { w: 'Dévot', d: 'Très attaché aux pratiques religieuses.', a: 'متعبّد', lv: 3 },
      { w: 'Implorer', d: 'Demander quelque chose avec insistance et humilité.', a: 'تضرّع', lv: 3 }
    ],
    questions: [
      { q: 'Qui est Lalla Aïcha pour Lalla Zoubida ?', pts: 1, keys: ['amie|confidente', 'voisine|ancienne'],
        model: 'Lalla Aïcha est l’ancienne voisine et la meilleure amie de Lalla Zoubida.' },
      { q: 'Quels personnages l’enfant rencontre-t-il au sanctuaire ?', pts: 1, keys: ['femmes|foule', 'malades|mendiants'],
        model: 'Au sanctuaire, l’enfant découvre une foule de femmes, de malades et de mendiants venus demander l’aide du saint.' },
      { q: 'Relevez trois mots qui appartiennent au champ lexical de la religion dans ce chapitre.', pts: 1.5, keys: ['saint|marabout|sanctuaire', 'prière|prie|prier', 'bénédiction|offrande|Dieu'],
        model: 'Sanctuaire, saint, prière, bénédiction, offrande.' },
      { q: 'Pour quelle raison Lalla Zoubida prie-t-elle au sanctuaire ?', pts: 1, keys: ['fils|enfant|santé', 'bonheur|famille|protection'],
        model: 'Elle prie pour la santé de son fils et pour le bonheur et la protection de sa famille.' },
      { q: 'Vrai ou faux ? « Les deux femmes vont au sanctuaire pour se promener. » Justifiez.', pts: 1, keys: ['faux', 'prier|guérison|protection|saint'],
        model: 'Faux : elles y vont pour prier le saint et lui demander la guérison et la protection.' }
    ]
  },
  3: {
    vocab: [
      { w: 'L’inquiétude', d: 'Peur de ce qui peut arriver, souci.', a: 'القلق', lv: 2 },
      { w: 'Une lampe à pétrole', d: 'Lampe qui éclaire en brûlant du pétrole.', a: 'مصباح الكيروسين', lv: 2 },
      { w: 'Remercier', d: 'Dire merci, exprimer sa reconnaissance.', a: 'شكر', lv: 2 },
      { w: 'Un aveugle', d: 'Personne qui ne voit pas.', a: 'أعمى', lv: 2 },
      { w: 'La rancune', d: 'Le souvenir d’une offense, avec l’envie de se venger.', a: 'الحقد، الضغينة', lv: 3 },
      { w: 'L’entraide', d: 'L’aide que les gens se donnent les uns aux autres.', a: 'التعاون والتآزر', lv: 3 },
      { w: 'La jalousie', d: 'Le sentiment de vouloir ce qu’un autre possède.', a: 'الغيرة', lv: 3 },
      { w: 'Un ex-voto', d: 'Don fait pour remercier Dieu ou un saint d’une grâce reçue.', a: 'نذر شكر', lv: 3 }
    ],
    questions: [
      { q: 'Quel événement inquiète toute la maison dans ce chapitre ?', pts: 1, keys: ['Zineb', 'dispar|perdue'],
        model: 'C’est la disparition de Zineb, la fille de Rahma.' },
      { q: 'Comment Lalla Zoubida réagit-elle à la disparition de Zineb, malgré la dispute ?', pts: 1, keys: ['oublie|soutient|aide', 'colère|dispute|Rahma'],
        model: 'Elle oublie sa colère contre Rahma et la soutient : elle partage son inquiétude et l’aide.' },
      { q: 'Quel objet Fatma Bziouya achète-t-elle ? Quelle est la réaction de Lalla Zoubida ?', pts: 1, keys: ['lampe', 'veut|jalouse|aussi'],
        model: 'Fatma Bziouya achète une lampe à pétrole ; Lalla Zoubida en veut une aussi, et le père finit par lui en acheter une.' },
      { q: 'Relevez deux valeurs mises en évidence par ce chapitre.', pts: 1, keys: ['solidarité|entraide', 'générosité|réconciliation|pardon|charité'],
        model: 'La solidarité entre voisins et la générosité (le repas offert aux pauvres), ainsi que la réconciliation.' },
      { q: 'Que pensez-vous de la réconciliation entre Lalla Zoubida et Rahma ? Justifiez.', pts: 1, keys: ['bien|bonne|belle|positive', 'solidarité|pardon|voisin'],
        model: 'Je pense que c’est une belle réconciliation : face au malheur, les deux femmes oublient leur dispute, ce qui montre que la solidarité est plus forte que la colère.' }
    ]
  },
  4: {
    vocab: [
      { w: 'Le commerce', d: 'Le métier d’acheter et de vendre des marchandises.', a: 'التجارة', lv: 2 },
      { w: 'Tromper', d: 'Mentir à quelqu’un pour en profiter.', a: 'خدع', lv: 2 },
      { w: 'S’ennuyer', d: 'Trouver le temps long, ne pas savoir quoi faire.', a: 'شعر بالملل', lv: 2 },
      { w: 'Une dette', d: 'Argent que l’on doit à quelqu’un.', a: 'دَين', lv: 2 },
      { w: 'La faillite', d: 'La situation d’un commerçant qui ne peut plus payer ses dettes.', a: 'الإفلاس', lv: 3 },
      { w: 'Un présage', d: 'Signe qui annonce ce qui va arriver.', a: 'نذير، فأل', lv: 3 },
      { w: 'Volubile', d: 'Qui parle beaucoup et vite.', a: 'ثرثار', lv: 3 },
      { w: 'Un monde clos', d: 'Univers fermé, où l’on ne sort pas.', a: 'عالم مغلق', lv: 3 }
    ],
    questions: [
      { q: 'Qui est Moulay Larbi ?', pts: 1, keys: ['mari|époux', 'Lalla Aïcha|Aïcha'],
        model: 'Moulay Larbi est le mari de Lalla Aïcha.' },
      { q: 'Qui a trompé Moulay Larbi et comment ?', pts: 1, keys: ['Abdelkader|associé', 'argent|trompé|escroqu'],
        model: 'C’est son associé, Abdelkader, qui l’a trompé et lui a fait perdre son argent.' },
      { q: 'Que fait l’enfant pendant que les deux femmes bavardent ?', pts: 1, keys: ['ennuie|ennui', 'rêve|rêverie|imagin'],
        model: 'Il s’ennuie dans ce monde d’adultes et se perd dans ses rêveries.' },
      { q: 'Quel malheur ce chapitre annonce-t-il pour la suite du roman ?', pts: 1, keys: ['difficultés|problèmes|malheur', 'couple|Lalla Aïcha|Moulay Larbi|argent'],
        model: 'Il annonce les difficultés du couple de Lalla Aïcha et Moulay Larbi : la ruine, puis le second mariage de Moulay Larbi.' },
      { q: 'Selon vous, faut-il faire confiance à un associé dans les affaires ? Justifiez.', pts: 1, keys: ['oui|non|confiance', 'contrat|prudent|écrit|trompé|exemple'],
        model: 'À mon avis, on peut faire confiance à un associé, mais avec prudence : il vaut mieux écrire un contrat, car, comme Moulay Larbi, on peut être trompé.' }
    ]
  },
  5: {
    vocab: [
      { w: 'Un défunt', d: 'Une personne morte.', a: 'المتوفى', lv: 2 },
      { w: 'Un linceul', d: 'Tissu dans lequel on enveloppe un mort.', a: 'الكفن', lv: 2 },
      { w: 'Pleurer', d: 'Verser des larmes de tristesse.', a: 'بكى', lv: 2 },
      { w: 'L’effroi', d: 'Une très grande peur.', a: 'الرعب', lv: 2 },
      { w: 'Une pleureuse', d: 'Femme dont le rôle est de pleurer et de crier aux funérailles.', a: 'النادبة', lv: 3 },
      { w: 'Les condoléances', d: 'Paroles de soutien dites à la famille d’un mort.', a: 'التعازي', lv: 3 },
      { w: 'Macabre', d: 'Qui évoque la mort de façon effrayante.', a: 'مروّع، متعلق بالموت', lv: 3 },
      { w: 'Un rite', d: 'Geste ou cérémonie que l’on répète selon la tradition.', a: 'طقس', lv: 3 }
    ],
    questions: [
      { q: 'Quel personnage meurt dans ce chapitre ?', pts: 1, keys: ['coiffeur'],
        model: 'C’est le coiffeur, un voisin du quartier, qui meurt.' },
      { q: 'Que découvre l’enfant pour la première fois ? Comment réagit-il ?', pts: 1, keys: ['mort', 'peur|terrifié|cauchemar'],
        model: 'Il découvre la mort pour la première fois ; il est terrifié et fait des cauchemars.' },
      { q: 'Relevez trois mots du champ lexical de la mort.', pts: 1.5, keys: ['funérailles|enterrement', 'deuil|lamentation|cris', 'mort|défunt|linceul'],
        model: 'Funérailles, deuil, lamentations, défunt.' },
      { q: 'Montrez que le quartier est solidaire dans le deuil.', pts: 1, keys: ['voisins|quartier', 'soutien|aide|solidarité|ensemble|condoléances'],
        model: 'Les voisins se réunissent autour de la famille du défunt, participent aux funérailles et la soutiennent : tout le quartier partage le deuil.' },
      { q: 'Selon vous, faut-il emmener un enfant aux funérailles ? Justifiez.', pts: 1, keys: ['oui|non', 'peur|cauchemar|comprendre|apprendre'],
        model: 'À mon avis, non, pas trop jeune : comme le narrateur, un enfant de six ans peut être terrifié et faire des cauchemars. Il vaut mieux lui expliquer la mort avec douceur.' }
    ]
  },
  6: {
    vocab: [
      { w: 'Un gilet', d: 'Vêtement court, sans manches, porté sur la chemise.', a: 'صدرية', lv: 2 },
      { w: 'Décorer', d: 'Rendre un lieu plus beau avec des ornements.', a: 'زيّن', lv: 2 },
      { w: 'La fierté', d: 'Le sentiment d’être content de soi.', a: 'الفخر', lv: 2 },
      { w: 'Une fête religieuse', d: 'Jour de fête lié à la religion.', a: 'عيد ديني', lv: 2 },
      { w: 'L’allégresse', d: 'Une joie vive, qui se voit.', a: 'البهجة', lv: 3 },
      { w: 'Marchander', d: 'Discuter le prix pour l’obtenir moins cher.', a: 'ساوم', lv: 3 },
      { w: 'Collectif', d: 'Qui concerne un groupe, partagé par tous.', a: 'جماعي', lv: 3 },
      { w: 'Une échoppe', d: 'Petite boutique, au souk.', a: 'دكان صغير', lv: 3 }
    ],
    questions: [
      { q: 'Quelle fête approche dans ce chapitre ? Pour qui est-elle surtout ?', pts: 1, keys: ['Achoura', 'enfants'],
        model: 'C’est l’Achoura, la fête des enfants.' },
      { q: 'Que font les élèves du Msid pour préparer la fête ?', pts: 1, keys: ['nettoient|nettoyer', 'décorent|décorer'],
        model: 'Ils nettoient et décorent l’école coranique.' },
      { q: 'Qu’est-ce que la kissaria ? Qu’y achète Lalla Zoubida ?', pts: 1, keys: ['marché|souk|tissus', 'habits|gilet|babouches|vêtements'],
        model: 'La kissaria est le marché des tissus et des vêtements ; Lalla Zoubida y achète à son fils des habits neufs, dont un gilet et des babouches.' },
      { q: 'En quoi ce chapitre contraste-t-il avec le premier chapitre ?', pts: 1, keys: ['solitude|seul', 'joie|heureux|partage|collectif'],
        model: 'Au premier chapitre, l’enfant est seul et triste ; ici, il est heureux et partage la joie collective de la fête.' },
      { q: 'Aimez-vous les fêtes traditionnelles ? Justifiez votre réponse par un exemple.', pts: 1, keys: ['oui|non|aime', 'famille|partage|tradition|exemple'],
        model: 'Oui, j’aime les fêtes traditionnelles parce qu’elles réunissent la famille et font vivre nos traditions. Par exemple, pendant l’Aïd, toute la famille se retrouve.' }
    ]
  },
  7: {
    vocab: [
      { w: 'Un jouet', d: 'Objet avec lequel un enfant joue.', a: 'لعبة', lv: 2 },
      { w: 'Tendre', d: 'Doux et affectueux.', a: 'حنون', lv: 2 },
      { w: 'Le bonheur', d: 'L’état d’une personne très heureuse.', a: 'السعادة', lv: 2 },
      { w: 'Une trompette', d: 'Instrument de musique à vent.', a: 'بوق', lv: 2 },
      { w: 'L’exaltation', d: 'Une joie très forte, de l’enthousiasme.', a: 'الحماس الشديد', lv: 3 },
      { w: 'Éphémère', d: 'Qui dure très peu de temps.', a: 'زائل، عابر', lv: 3 },
      { w: 'L’effervescence', d: 'Une grande agitation joyeuse.', a: 'الغليان، الحركة الصاخبة', lv: 3 },
      { w: 'Paternel', d: 'Qui vient du père, qui concerne le père.', a: 'أبوي', lv: 3 }
    ],
    questions: [
      { q: 'Où le père emmène-t-il son fils avant la fête ? Pourquoi ?', pts: 1, keys: ['barbier', 'raser|tête'],
        model: 'Il l’emmène chez le barbier pour lui raser la tête avant la fête.' },
      { q: 'Relevez deux éléments qui montrent que toute la ville est en fête.', pts: 1, keys: ['chants|musique', 'rues|habits neufs|enfants'],
        model: 'Il y a des chants au Msid et de la musique dans les rues ; les enfants portent des habits neufs.' },
      { q: 'Quels sentiments l’enfant éprouve-t-il envers son père dans ce chapitre ?', pts: 1, keys: ['fier|fierté', 'amour|admiration|bonheur|heureux|fier'],
        model: 'Il est fier d’être avec son père et heureux de sa tendresse et de sa générosité.' },
      { q: 'Le bonheur de l’enfant va-t-il durer ? Justifiez à partir de la suite du roman.', pts: 1, keys: ['non|pas', 'ruine|malheur|maladie|départ'],
        model: 'Non : ce bonheur est éphémère, car la suite apporte des malheurs (les bracelets, la maladie de l’enfant, puis la ruine et le départ du père).' },
      { q: 'Selon vous, pourquoi les fêtes sont-elles importantes pour les enfants ? Justifiez.', pts: 1, keys: ['joie|bonheur|partage', 'famille|souvenir|ensemble'],
        model: 'À mon avis, les fêtes sont importantes parce qu’elles donnent de la joie aux enfants et les rapprochent de leur famille ; elles laissent de beaux souvenirs, comme l’Achoura pour le narrateur.' }
    ]
  },
  8: {
    vocab: [
      { w: 'Un bijou', d: 'Objet précieux qu’on porte pour se parer (bague, bracelet).', a: 'حُلي', lv: 2 },
      { w: 'L’or', d: 'Métal jaune et précieux.', a: 'الذهب', lv: 2 },
      { w: 'Une rivale', d: 'Femme avec qui l’on est en compétition.', a: 'منافسة، ضرّة', lv: 2 },
      { w: 'Tomber malade', d: 'Devenir malade.', a: 'مرض', lv: 2 },
      { w: 'Une coépouse', d: 'Chacune des femmes d’un homme polygame.', a: 'ضرّة', lv: 3 },
      { w: 'Le mauvais œil', d: 'Le regard jaloux qui, selon la croyance, porte malheur.', a: 'العين، الحسد', lv: 3 },
      { w: 'Une altercation', d: 'Une dispute vive et courte.', a: 'مشادة', lv: 3 },
      { w: 'Accablé', d: 'Écrasé par la tristesse ou le malheur.', a: 'مُثقل بالهموم', lv: 3 }
    ],
    questions: [
      { q: 'Quel cadeau le père offre-t-il à Lalla Zoubida ?', pts: 1, keys: ['bracelets', 'or'],
        model: 'Il lui offre des bracelets en or.' },
      { q: 'Avec qui le père se dispute-t-il au souk des bijoux ?', pts: 1, keys: ['courtier|dellal'],
        model: 'Il se dispute avec le courtier, le dellal.' },
      { q: 'Pourquoi Lalla Zoubida croit-elle que les bracelets portent malheur ?', pts: 1, keys: ['superstitieuse|superstition|croyance', 'dispute|malheur|maladie'],
        model: 'Parce qu’elle est superstitieuse : la dispute avec le courtier, puis les malheurs qui suivent, lui font penser que les bracelets portent malheur.' },
      { q: 'Quel événement termine le chapitre ?', pts: 1, keys: ['enfant|Sidi Mohammed', 'malade|maladie'],
        model: 'À la fin du chapitre, l’enfant tombe malade.' },
      { q: 'Croyez-vous que des objets puissent porter malheur ? Justifiez votre réponse.', pts: 1, keys: ['non|oui', 'hasard|superstition|croyance|exemple'],
        model: 'Non, je ne le crois pas : un objet ne peut pas causer un malheur. Les malheurs de la famille sont dus au hasard et aux circonstances, pas aux bracelets.' }
    ]
  },
  9: {
    vocab: [
      { w: 'Le souk', d: 'Le marché traditionnel.', a: 'السوق', lv: 2 },
      { w: 'La moisson', d: 'La récolte des céréales (blé, orge).', a: 'الحصاد', lv: 2 },
      { w: 'La campagne', d: 'Les terres hors de la ville, les champs.', a: 'البادية', lv: 2 },
      { w: 'Partir', d: 'Quitter un lieu.', a: 'رحل، غادر', lv: 2 },
      { w: 'La misère', d: 'Une très grande pauvreté.', a: 'البؤس', lv: 3 },
      { w: 'La résignation', d: 'Le fait d’accepter un malheur sans se révolter.', a: 'الاستسلام للقدر', lv: 3 },
      { w: 'Le désarroi', d: 'Un trouble profond, quand on ne sait plus que faire.', a: 'الحيرة والاضطراب', lv: 3 },
      { w: 'Le gagne-pain', d: 'Le travail qui permet de vivre.', a: 'مصدر الرزق', lv: 3 }
    ],
    questions: [
      { q: 'Qu’arrive-t-il au père au souk ?', pts: 1, keys: ['perd|ruiné|ruine', 'capital|argent'],
        model: 'Il perd tout son capital : il est ruiné.' },
      { q: 'Quel travail le père va-t-il faire ? Où ?', pts: 1, keys: ['moissonneur|moisson', 'campagne|loin'],
        model: 'Il va travailler comme moissonneur, à la campagne, loin de Fès.' },
      { q: 'Comment l’enfant vit-il l’absence du père ?', pts: 1, keys: ['triste|tristesse|seul', 'lent|long|lentement'],
        model: 'Il est triste et se sent seul ; pour lui, le temps passe très lentement.' },
      { q: 'Que pense faire la mère, inquiète, à la fin du chapitre ?', pts: 1, keys: ['voyant|consulter', 'avenir'],
        model: 'Elle pense consulter un voyant pour connaître l’avenir.' },
      { q: 'Que pensez-vous de la décision du père de partir travailler loin ? Justifiez.', pts: 1, keys: ['courage|responsable|bonne|raison', 'famille|nourrir|argent'],
        model: 'Je pense que c’est une décision courageuse : le père se sacrifie pour gagner de l’argent et nourrir sa famille, même si son départ la rend triste.' }
    ]
  },
  10: {
    vocab: [
      { w: 'Un voyant', d: 'Homme qui prétend lire l’avenir.', a: 'عرّاف', lv: 2 },
      { w: 'Un messager', d: 'Personne qui apporte une nouvelle ou un objet.', a: 'رسول، حامل الخبر', lv: 2 },
      { w: 'L’espoir', d: 'Le fait d’attendre avec confiance quelque chose de bon.', a: 'الأمل', lv: 2 },
      { w: 'En cachette', d: 'Sans que les autres le sachent.', a: 'خِفية', lv: 2 },
      { w: 'Fasciné', d: 'Attiré et captivé par quelqu’un ou quelque chose.', a: 'مفتون', lv: 3 },
      { w: 'Une prédiction', d: 'Ce que l’on annonce de l’avenir.', a: 'تنبؤ', lv: 3 },
      { w: 'Le soulagement', d: 'Le bien-être qu’on ressent quand une peur disparaît.', a: 'الارتياح', lv: 3 },
      { w: 'La crédulité', d: 'Le fait de croire trop facilement ce qu’on dit.', a: 'السذاجة، سرعة التصديق', lv: 3 }
    ],
    questions: [
      { q: 'Qui est Si El Arafi ?', pts: 1, keys: ['voyant', 'aveugle'],
        model: 'Si El Arafi est un voyant aveugle.' },
      { q: 'Qui accompagne Lalla Zoubida chez le voyant ?', pts: 1, keys: ['Lalla Aïcha|Aïcha', 'enfant|fils'],
        model: 'Elle y va avec Lalla Aïcha et son fils.' },
      { q: 'Qu’apporte le messager envoyé par le père ?', pts: 1, keys: ['argent', 'provisions'],
        model: 'Il apporte de l’argent et des provisions.' },
      { q: 'Quel effet les paroles du voyant ont-elles sur les deux femmes ?', pts: 1, keys: ['rassur|calme|espoir', 'malheurs|passer|avenir'],
        model: 'Elles les rassurent : il leur annonce que les malheurs vont passer, ce qui leur redonne espoir.' },
      { q: 'Faut-il croire les voyants ? Donnez votre avis et justifiez-le.', pts: 1, keys: ['non|oui', 'hasard|argent|tromper|raison|science'],
        model: 'Non, à mon avis il ne faut pas les croire : personne ne connaît l’avenir. Si le père envoie de l’argent, c’est parce qu’il travaille, pas grâce au voyant.' }
    ]
  },
  11: {
    vocab: [
      { w: 'Une nouvelle', d: 'Une information sur un événement récent.', a: 'خبر', lv: 2 },
      { w: 'Se réjouir', d: 'Être content de quelque chose.', a: 'فرح', lv: 2 },
      { w: 'Le divorce', d: 'La fin légale d’un mariage.', a: 'الطلاق', lv: 2 },
      { w: 'Bavard', d: 'Qui parle beaucoup.', a: 'ثرثار', lv: 2 },
      { w: 'Médire', d: 'Dire du mal de quelqu’un.', a: 'اغتاب', lv: 3 },
      { w: 'La rumeur', d: 'Nouvelle qui circule sans être vérifiée.', a: 'الإشاعة', lv: 3 },
      { w: 'Triompher', d: 'Avoir une victoire, l’emporter.', a: 'انتصر', lv: 3 },
      { w: 'L’ironie du sort', d: 'Un retournement de situation inattendu.', a: 'سخرية القدر', lv: 3 }
    ],
    questions: [
      { q: 'Qui est Salama ?', pts: 1, keys: ['marieuse', 'vieille|femme'],
        model: 'Salama est une vieille marieuse.' },
      { q: 'Quelle nouvelle Salama apporte-t-elle ?', pts: 1, keys: ['Moulay Larbi', 'divorcé|divorce', 'seconde|deuxième'],
        model: 'Elle annonce que Moulay Larbi a divorcé de sa seconde épouse.' },
      { q: 'Pourquoi cette nouvelle sonne-t-elle comme une revanche pour Lalla Aïcha ?', pts: 1, keys: ['rivale|seconde épouse|coépouse', 'partie|divorc|souffr|rivale|renvoy'],
        model: 'Parce que la rivale qui l’avait fait souffrir est renvoyée : Lalla Aïcha retrouve sa place.' },
      { q: 'Quelle est l’attitude de l’enfant pendant cette visite ?', pts: 1, keys: ['ennuie|ennui', 'comprend pas|commérages'],
        model: 'Il ne comprend pas tout et s’ennuie dans ce monde de commérages.' },
      { q: 'Que pensez-vous des commérages entre voisins ? Justifiez.', pts: 1, keys: ['mal|dangereux|négatif|blesser|pas bien', 'rumeur|vie privée|respect'],
        model: 'À mon avis, les commérages sont dangereux : ils répandent des rumeurs et ne respectent pas la vie privée des autres.' }
    ]
  },
  12: {
    vocab: [
      { w: 'Le retour', d: 'Le fait de revenir.', a: 'العودة', lv: 2 },
      { w: 'La joie', d: 'Un sentiment de bonheur.', a: 'الفرح', lv: 2 },
      { w: 'Raconter', d: 'Dire ce qui s’est passé.', a: 'حكى', lv: 2 },
      { w: 'Saluer', d: 'Dire bonjour, accueillir avec politesse.', a: 'حيّا، سلّم', lv: 2 },
      { w: 'Une structure circulaire', d: 'Quand la fin d’un récit rejoint son début.', a: 'بنية دائرية', lv: 3 },
      { w: 'Les retrouvailles', d: 'Le fait de se revoir après une séparation.', a: 'اللقاء بعد غياب', lv: 3 },
      { w: 'La nostalgie', d: 'La tristesse liée au souvenir d’un passé heureux.', a: 'الحنين', lv: 3 },
      { w: 'Un dénouement', d: 'La fin d’une histoire, la solution de l’intrigue.', a: 'الخاتمة، الحل', lv: 3 }
    ],
    questions: [
      { q: 'Quel événement heureux ouvre ce chapitre ?', pts: 1, keys: ['retour|revient', 'père|Sidi Abdeslam'],
        model: 'C’est le retour du père, Sidi Abdeslam.' },
      { q: 'Qui vient saluer le père ? De quoi parlent les hommes ?', pts: 1, keys: ['Driss El Aouad|Driss', 'divorce|nouvelles|Moulay Larbi'],
        model: 'Driss El Aouad vient le saluer ; les hommes parlent des dernières nouvelles, dont le divorce de Moulay Larbi.' },
      { q: 'Que fait l’enfant la nuit, à la fin du roman ?', pts: 1, keys: ['boîte', 'rêve|imaginaire|seul'],
        model: 'Seul, il ouvre sa boîte à merveilles et repart dans son monde imaginaire.' },
      { q: 'Relevez deux mots du champ lexical de la joie dans ce chapitre.', pts: 1, keys: ['joie|heureux|bonheur', 'accueil|fête|sourire|retrouvailles'],
        model: 'Joie, accueillir, retrouvailles, bonheur.' },
      { q: 'Aimez-vous la fin de ce roman ? Justifiez votre réponse.', pts: 1, keys: ['oui|non|aime', 'solitude|rêve|boîte|début|circulaire'],
        model: 'Oui, j’aime cette fin, parce qu’elle rejoint le début : l’enfant retrouve sa solitude et son rêve, ce qui montre que la boîte à merveilles reste son refuge.' }
    ]
  }
};
