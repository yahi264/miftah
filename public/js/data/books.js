// The three works of the 1BAC programme. Content is written for Miftah:
// never paste the text of a copyrighted novel here (La Boîte à merveilles, Antigone).
// Le Dernier Jour d’un condamné (1829) is public domain: its full text is in dernier-texte.js.

import chaptersA from './boite-chapters-a.js';
import chaptersB from './boite-chapters-b.js';
import djA from './dernier-chapters-a.js';
import djB from './dernier-chapters-b.js';
import djC from './dernier-chapters-c.js';

const CHAPTERS = chaptersA.concat(chaptersB);
const DJ_CHAPTERS = djA.concat(djB, djC);

const boite = {
  id: 'boite', available: true, unitLabel: 'Chapitre', color: '#1d4e89',
  title: 'La Boîte à merveilles', titleAr: 'صندوق العجائب', author: 'Ahmed Sefrioui', year: 1954,
  genre: 'Roman autobiographique',
  short: 'À Fès, au début du XX<sup>e</sup> siècle, Sidi Mohammed, un enfant de six ans, raconte sa vie dans la maison Dar Chouafa : sa solitude, sa mère, son père, les voisines… et sa boîte pleine de « merveilles » qui l’aide à rêver.',
  shortAr: 'في فاس، بداية القرن العشرين، يحكي سيدي محمد، طفل في السادسة من عمره، حياته في دار الشوافة: وحدته، أمه، أباه، الجارات... وصندوقه المليء بـ«العجائب» الذي يساعده على الحلم.',
  fiche: [
    ['Titre', 'La Boîte à merveilles'],
    ['Auteur', 'Ahmed Sefrioui (1915–2004), écrivain marocain né à Fès'],
    ['Genre', 'Roman autobiographique'],
    ['Date de publication', '1954'],
    ['Lieu', 'La médina de Fès'],
    ['Époque', 'Début du XX<sup>e</sup> siècle, sous le Protectorat français'],
    ['Narrateur', 'Sidi Mohammed, adulte, qui se souvient de ses six ans (récit à la 1re personne)']
  ],
  intro: [
    { ico: 'user', title: 'Qui raconte ?', open: true,
      fr: ['Le narrateur est <strong>Sidi Mohammed</strong>. Adulte, il se souvient de son enfance, quand il avait six ans. Le récit est écrit à la <strong>1re personne</strong> (« je ») : on voit le monde avec les yeux d’un enfant solitaire et rêveur.'],
      ar: ['السارد هو <strong>سيدي محمد</strong>. وهو راشد، يتذكر طفولته حين كان في السادسة. الحكي بضمير المتكلم «أنا»: نرى العالم بعيون طفل وحيد وحالم.'] },
    { ico: 'gift', title: 'Que signifie « la boîte à merveilles » ?',
      fr: ['C’est une petite boîte où l’enfant garde des objets sans valeur (boutons, clous, morceaux de verre…). Pour lui, ce sont des trésors magiques. La boîte est son <strong>refuge</strong> contre la solitude et le monde des adultes : elle symbolise <strong>l’imagination de l’enfance</strong>.'],
      ar: ['هو صندوق صغير يحتفظ فيه الطفل بأشياء بلا قيمة (أزرار، مسامير، قطع زجاج...). بالنسبة إليه هي كنوز سحرية. الصندوق <strong>ملجأ</strong> من الوحدة ومن عالم الكبار، ويرمز إلى <strong>خيال الطفولة</strong>.'] }
  ],
  personnages: [
    { nom: 'Sidi Mohammed', ar: 'سيدي محمد', role: 'Le narrateur, six ans, fils unique, solitaire et rêveur.', roleAr: 'السارد، ست سنوات، ابن وحيد، منعزل وحالم.' },
    { nom: 'Lalla Zoubida', ar: 'لالة زبيدة', role: 'La mère : aimante, pieuse, bavarde et superstitieuse.', roleAr: 'الأم: حنونة، متدينة، كثيرة الكلام ومؤمنة بالخرافات.' },
    { nom: 'Sidi Abdeslam', ar: 'سيدي عبد السلام', role: 'Le père, artisan : travailleur, calme et généreux.', roleAr: 'الأب، صانع تقليدي: مجتهد، هادئ وكريم.' },
    { nom: 'Lalla Aïcha', ar: 'لالة عائشة', role: 'La meilleure amie de Lalla Zoubida, épouse de Moulay Larbi.', roleAr: 'أعز صديقات لالة زبيدة، زوجة مولاي العربي.' },
    { nom: 'Rahma', ar: 'رحمة', role: 'Voisine, femme de Driss El Aouad et mère de Zineb.', roleAr: 'جارة، زوجة إدريس العواد وأم زينب.' },
    { nom: 'La Chouafa', ar: 'الشوافة', role: 'La voyante du rez-de-chaussée qui donne son nom à la maison.', roleAr: 'العرافة التي تسكن الطابق الأرضي وتحمل الدار اسمها.' },
    { nom: 'Moulay Larbi', ar: 'مولاي العربي', role: 'Mari de Lalla Aïcha : trompé par son associé, il prend une seconde épouse puis divorce.', roleAr: 'زوج لالة عائشة: خدعه شريكه، فتزوج امرأة ثانية ثم طلقها.' },
    { nom: 'Zineb', ar: 'زينب', role: 'Fille de Rahma ; elle disparaît au chapitre III.', roleAr: 'ابنة رحمة، تختفي في الفصل الثالث.' },
    { nom: 'Driss El Aouad', ar: 'إدريس العواد', role: 'Voisin, mari de Rahma, ami du père.', roleAr: 'جار، زوج رحمة وصديق الأب.' },
    { nom: 'Fatma Bziouya', ar: 'فاطمة البزيوية', role: 'Voisine du même étage que la famille du narrateur.', roleAr: 'جارة تسكن الطابق نفسه مع أسرة السارد.' },
    { nom: 'Le fqih', ar: 'الفقيه', role: 'Maître du Msid, l’école coranique ; sévère.', roleAr: 'معلم المسيد، صارم.' },
    { nom: 'Si El Arafi', ar: 'سي العرافي', role: 'Voyant aveugle consulté pendant l’absence du père.', roleAr: 'عرّاف كفيف تتم استشارته أثناء غياب الأب.' },
    { nom: 'Salama', ar: 'سلامة', role: 'Vieille marieuse qui annonce le divorce de Moulay Larbi.', roleAr: 'خاطبة عجوز تعلن طلاق مولاي العربي.' }
  ],
  themes: [
    { titre: 'La solitude', titreAr: 'الوحدة',
      fr: ['Fils unique, sans ami, souvent ignoré des adultes, l’enfant se sent seul. Il se réfugie dans le rêve et dans sa boîte. Le roman commence et finit sur cette solitude.'],
      ar: ['الطفل ابن وحيد، بلا صديق، وغالبا ما يتجاهله الكبار، فيشعر بالوحدة. يلجأ إلى الحلم وإلى صندوقه. تبدأ الرواية وتنتهي بهذه الوحدة.'] },
    { titre: 'La superstition et les croyances', titreAr: 'الخرافة والمعتقدات',
      fr: ['Voyantes (la Chouafa, Si El Arafi), sanctuaires (Sidi Ali Boughaleb), objets qui « portent malheur » (les bracelets) : les croyances populaires guident la vie des personnages, surtout des femmes.'],
      ar: ['العرافات (الشوافة، سي العرافي)، والأضرحة (سيدي علي بوغالب)، وأشياء «تجلب الشؤم» (الأساور): المعتقدات الشعبية توجّه حياة الشخصيات، وخاصة النساء.'] },
    { titre: 'La condition de la femme', titreAr: 'وضعية المرأة',
      fr: ['Les femmes vivent surtout à la maison ; leur vie dépend du mari. La polygamie de Moulay Larbi fait souffrir Lalla Aïcha. Mais elles sont aussi fortes et solidaires.'],
      ar: ['تعيش النساء غالبا داخل البيت، وحياتهن مرتبطة بالزوج. تعدد زوجات مولاي العربي يُعذّب لالة عائشة. لكنهن قويات ومتضامنات أيضا.'] },
    { titre: 'Le voisinage et la solidarité', titreAr: 'الجوار والتضامن',
      fr: ['À Dar Chouafa, les voisines se disputent mais s’entraident dans le malheur : disparition de Zineb, mort du coiffeur, départ du père.'],
      ar: ['في دار الشوافة، تتشاجر الجارات لكنهن يتعاونّ في المحن: اختفاء زينب، وفاة الحلاق، رحيل الأب.'] },
    { titre: 'La famille et le rôle du père', titreAr: 'الأسرة ودور الأب',
      fr: ['Le père représente la sécurité. Quand il part après sa ruine, la mère et l’enfant sont perdus ; son retour ramène le bonheur.'],
      ar: ['يمثل الأب الأمان. عندما يرحل بعد إفلاسه تضيع الأم والطفل، وعودته تعيد السعادة.'] },
    { titre: 'Les traditions de Fès', titreAr: 'تقاليد فاس',
      fr: ['Hammam, Msid, Achoura, souks, rites funéraires : le roman est aussi un tableau de la vie traditionnelle à Fès (roman ethnographique).'],
      ar: ['الحمام، المسيد، عاشوراء، الأسواق، طقوس الجنازة: الرواية لوحة للحياة التقليدية في فاس (رواية إثنوغرافية).'] }
  ],
  chapters: CHAPTERS
};

const dernierJour = {
  id: 'dernier-jour', available: true, unitLabel: 'Chapitre', color: '#7a2e2e', fullText: true,
  title: 'Le Dernier Jour d’un condamné', titleAr: 'اليوم الأخير لمحكوم بالإعدام', author: 'Victor Hugo', year: 1829,
  genre: 'Roman à thèse',
  short: 'Un homme condamné à mort écrit son journal pendant ses dernières semaines, de la prison de Bicêtre jusqu’à la place de Grève. Victor Hugo y plaide contre la peine de mort.',
  shortAr: 'رجل محكوم بالإعدام يكتب يومياته خلال أسابيعه الأخيرة، من سجن بيسيتر حتى ساحة غريف. يدافع فيها فيكتور هوغو عن إلغاء عقوبة الإعدام.',
  fiche: [
    ['Titre', 'Le Dernier Jour d’un condamné'],
    ['Auteur', 'Victor Hugo (1802–1885), poète, dramaturge et romancier français'],
    ['Genre', 'Roman à thèse (plaidoyer contre la peine de mort), sous forme de journal'],
    ['Date de publication', '1829 (sans nom d’auteur) ; préface de 1832'],
    ['Lieux', 'Paris : Bicêtre, la Conciergerie, l’Hôtel de Ville et la place de Grève'],
    ['Époque', 'Sous la Restauration (règne de Charles X), vers 1828'],
    ['Narrateur', 'Le condamné lui-même, sans nom ni crime connus (récit à la 1re personne)'],
    ['Structure', '49 chapitres, de longueur très variable']
  ],
  intro: [
    { ico: 'user', title: 'Qui raconte ?', open: true,
      fr: ['Le narrateur est un <strong>condamné à mort</strong> dont on ne connaît ni le <strong>nom</strong> ni le <strong>crime</strong>. Il écrit son <strong>journal</strong> à la 1re personne, au présent, pendant les six semaines qui le séparent de son exécution, et surtout pendant son dernier jour.'],
      ar: ['السارد <strong>محكوم بالإعدام</strong> لا نعرف <strong>اسمه</strong> ولا <strong>جريمته</strong>. يكتب <strong>يومياته</strong> بضمير المتكلم وبالمضارع، خلال الأسابيع الستة التي تفصله عن إعدامه، وخاصة يومه الأخير.'] },
    { ico: 'scale', title: 'Un roman à thèse',
      fr: ['Un <strong>roman à thèse</strong> défend une idée. Ici, Hugo veut convaincre le lecteur d’<strong>abolir la peine de mort</strong>. Il ne discute pas : il fait <strong>ressentir</strong> la souffrance morale du condamné. Comme le crime n’est jamais dit, le lecteur ne juge pas l’homme mais la peine.'],
      ar: ['<strong>الرواية الأطروحة</strong> تدافع عن فكرة. هنا يريد هوغو إقناع القارئ <strong>بإلغاء عقوبة الإعدام</strong>. لا يناقش بل يجعلنا <strong>نحس</strong> بالعذاب النفسي للمحكوم. ولأن الجريمة لا تُذكر أبدا، لا يحكم القارئ على الرجل بل على العقوبة.'] },
    { ico: 'map', title: 'Trois lieux, trois étapes',
      fr: ['Le condamné l’annonce lui-même : « <strong>Bicêtre, la Conciergerie, la Grève</strong> ». Chapitres I à XXI : la prison de Bicêtre. Chapitres XXII à XLVII : la Conciergerie, à Paris. Chapitres XLVIII et XLIX : l’Hôtel de Ville, face à la place de Grève où se dresse la guillotine.'],
      ar: ['يعلن المحكوم ذلك بنفسه: «<strong>بيسيتر، الكونسيرجري، غريف</strong>». الفصول 1 إلى 21: سجن بيسيتر. الفصول 22 إلى 47: الكونسيرجري في باريس. الفصلان 48 و49: دار البلدية المقابلة لساحة غريف حيث تُنصب المقصلة.'] }
  ],
  personnages: [
    { nom: 'Le condamné', ar: 'المحكوم', role: 'Le narrateur : un jeune homme instruit, sans nom, condamné à mort pour un crime jamais précisé.', roleAr: 'السارد: شاب متعلم بلا اسم، محكوم بالإعدام بسبب جريمة لا تُذكر أبدا.' },
    { nom: 'Marie', ar: 'ماري', role: 'Sa fille de trois ans ; elle ne le reconnaît pas lors de sa visite (ch. XLIII).', roleAr: 'ابنته ذات الثلاث سنوات؛ لا تتعرف عليه أثناء زيارتها (الفصل 43).' },
    { nom: 'Sa mère et sa femme', ar: 'أمه وزوجته', role: 'Évoquées seulement : la mère est vieille, la femme malade.', roleAr: 'يُذكَران فقط: الأم عجوز والزوجة مريضة.' },
    { nom: 'Le prêtre (l’aumônier)', ar: 'القسّ', role: 'Vieil homme bon mais blasé, qui récite des paroles toutes faites.', roleAr: 'شيخ طيب لكنه متبلد، يردد كلاما جاهزا.' },
    { nom: 'L’huissier', ar: 'المُحضِر', role: 'Il lit le rejet du pourvoi et bavarde pendant le transfert.', roleAr: 'يقرأ رفض الطعن ويثرثر أثناء النقل.' },
    { nom: 'Le friauche', ar: 'الفرياوش', role: 'Autre condamné, ancien forçat ; il raconte sa vie en argot et prend la redingote du narrateur.', roleAr: 'محكوم آخر، محكوم سابق بالأشغال؛ يحكي حياته بالأرغو ويأخذ معطف السارد.' },
    { nom: 'Le gendarme', ar: 'الدركي', role: 'Joueur de loterie qui veut des numéros du futur « revenant ».', roleAr: 'لاعب يانصيب يريد أرقاما من «الشبح» القادم.' },
    { nom: 'Les geôliers et le directeur', ar: 'السجانون والمدير', role: 'Polis et indifférents : ils font leur métier.', roleAr: 'مؤدبون ولا مبالون: يؤدون عملهم.' },
    { nom: 'Le bourreau', ar: 'الجلاد', role: 'Homme gras au chapeau à trois cornes, avec ses deux valets.', roleAr: 'رجل بدين بقبعة ثلاثية الأركان، مع مساعديه.' },
    { nom: 'Pepa', ar: 'بيبا', role: 'Petite Espagnole, son amour d’enfance (ch. XXXIII).', roleAr: 'فتاة إسبانية صغيرة، حب طفولته (الفصل 33).' },
    { nom: 'La foule', ar: 'الجمهور', role: 'Curieuse et cruelle, elle vient voir les exécutions comme un spectacle.', roleAr: 'فضولي وقاس، يأتي لمشاهدة الإعدامات كفرجة.' }
  ],
  themes: [
    { titre: 'La peine de mort', titreAr: 'عقوبة الإعدام',
      fr: ['C’est le sujet du roman. Hugo montre qu’elle est un <strong>meurtre légal</strong> commis « de sang-froid », qu’elle ne sert pas d’exemple (ch. XLV) et qu’elle punit aussi la famille.'],
      ar: ['إنها موضوع الرواية. يبيّن هوغو أنها <strong>قتل قانوني</strong> يُرتكب «بدم بارد»، وأنها لا تشكل عبرة (الفصل 45)، وأنها تعاقب الأسرة أيضا.'] },
    { titre: 'La souffrance morale et l’angoisse', titreAr: 'العذاب النفسي والقلق',
      fr: ['La vraie torture est l’<strong>attente</strong> : six semaines d’agonie, puis un dernier jour compté heure par heure (6 h, 10 h, 11 h, 1 h, 1 h 15, 3 h, 4 h).'],
      ar: ['العذاب الحقيقي هو <strong>الانتظار</strong>: ستة أسابيع من الاحتضار، ثم يوم أخير يُعدّ ساعة بساعة.'] },
    { titre: 'L’enfermement', titreAr: 'السجن والانغلاق',
      fr: ['Cachot, grilles, verrous, gardiens : la prison est partout, et le geôlier est « Bicêtre qui s’est fait homme ». L’esprit du condamné est lui-même « en prison dans une idée ».'],
      ar: ['زنزانة، قضبان، أقفال، حراس: السجن في كل مكان، والسجان «بيسيتر وقد صار إنسانا». وفكر المحكوم نفسه «سجين فكرة».'] },
    { titre: 'La foule et le spectacle', titreAr: 'الجمهور والفرجة',
      fr: ['Du ferrement des forçats à la place de Grève, le peuple regarde, rit et applaudit. L’exécution est une <strong>fête</strong> cruelle.'],
      ar: ['من تقييد المحكومين إلى ساحة غريف، يتفرج الناس ويضحكون ويصفقون. الإعدام <strong>عيد</strong> قاس.'] },
    { titre: 'La famille et la paternité', titreAr: 'الأسرة والأبوة',
      fr: ['La pensée de <strong>Marie</strong> est la plus douloureuse. Sa visite, où elle ne le reconnaît pas, est le sommet pathétique du roman.'],
      ar: ['التفكير في <strong>ماري</strong> هو الأكثر إيلاما. وزيارتها، حين لا تتعرف عليه، ذروة التأثير في الرواية.'] },
    { titre: 'La misère et la société', titreAr: 'البؤس والمجتمع',
      fr: ['Le friauche montre que la misère, l’absence d’éducation et le bagne <strong>fabriquent</strong> des criminels : la société punit au lieu de prévenir.'],
      ar: ['يبيّن الفرياوش أن البؤس وغياب التربية وسجن الأشغال <strong>تصنع</strong> المجرمين: المجتمع يعاقب بدل أن يقي.'] }
  ],
  chapters: DJ_CHAPTERS
};

const antigone = {
  id: 'antigone', available: false, unitLabel: 'Partie', plannedUnits: 'séquences de la pièce', color: '#5b3f8c',
  title: 'Antigone', titleAr: 'أنتيغون', author: 'Jean Anouilh', year: 1944,
  genre: 'Tragédie moderne (théâtre)',
  short: 'Antigone veut enterrer son frère malgré l’interdiction du roi Créon. Une tragédie sur le refus et la liberté.',
  shortAr: 'تريد أنتيغون دفن أخيها رغم منع الملك كريون. مأساة عن الرفض والحرية.',
  fiche: [['Titre', 'Antigone'], ['Auteur', 'Jean Anouilh (1910–1987)'], ['Genre', 'Tragédie moderne'], ['Date', '1944']],
  chapters: []
};

export const BOOKS = [boite, dernierJour, antigone];
export function getBook(id) {
  for (let i = 0; i < BOOKS.length; i++) if (BOOKS[i].id === id) return BOOKS[i];
  return null;
}
