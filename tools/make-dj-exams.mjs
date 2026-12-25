// Builds public/js/data/exams-dernier.js: mock exams on Le Dernier Jour d'un condamné, with the extract copied
// exactly from the public-domain text (dernier-texte.js). Usage: node tools/make-dj-exams.mjs public/js/data
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = process.argv[2];
const TEXT = (await import(pathToFileURL(path.join(dir, 'dernier-texte.js')).href)).default;
const pick = (ch, idx) => idx.map(i => { const p = TEXT[ch][i]; if (!p || !p.fr) throw new Error('no paragraph ' + ch + ':' + i); return p.fr; });

const FICHE = { q: 'Recopiez et complétez le tableau : titre de l’œuvre, auteur, genre, siècle, date de publication.', pts: 1,
  keys: ['Dernier Jour', 'Hugo', 'roman|thèse', '1829|XIX'],
  model: 'Titre : Le Dernier Jour d’un condamné ; auteur : Victor Hugo ; genre : roman à thèse (sous forme de journal) ; siècle : XIXe siècle ; date : 1829.' };
const OPINION = (q, model) => ({ q, pts: 2, keys: ['je pense|à mon avis|selon moi|je crois', 'car|parce que|en effet|par exemple'], model });

const EXAMS = [
  {
    id: 'dj-1', num: 1, title: 'Prisonnier d’une idée', ch: 1, paras: [1, 2, 3, 4],
    desc: 'Le début du roman : à Bicêtre, le narrateur, condamné à mort depuis cinq semaines, compare sa vie d’autrefois à sa vie de prisonnier.',
    questions: [
      FICHE,
      { q: 'Situez ce passage dans l’œuvre.', pts: 1, keys: ['début|premier chapitre|chapitre 1', 'Bicêtre|prison|cinq semaines'],
        model: 'C’est le tout début du roman (chapitre 1). Le narrateur est enfermé à Bicêtre et condamné à mort depuis cinq semaines. Juste après, il racontera son procès.' },
      { q: 'Qui raconte ? Quel est le type de narrateur ? Justifiez.', pts: 1, keys: ['condamné|narrateur', 'je|première personne|personnage'],
        model: 'C’est le condamné lui-même qui raconte : le narrateur est un personnage de l’histoire, il parle à la première personne (« je », « mon esprit »).' },
      { q: 'Opposez « autrefois » et « maintenant » : relevez deux expressions qui montrent la vie d’autrefois et deux qui montrent la vie présente.', pts: 1.5, keys: ['libre|fête|fantaisies|jeune', 'captif|fers|cachot|prison'],
        model: 'Autrefois : « j’étais libre », « C’était toujours fête dans mon imagination ». Maintenant : « je suis captif », « Mon corps est aux fers dans un cachot ».' },
      { q: 'Relevez quatre mots du champ lexical de l’enfermement.', pts: 1, keys: ['captif|fers', 'cachot|prison'],
        model: '« captif », « fers », « cachot », « prison ».' },
      { q: '« Mon corps est aux fers dans un cachot, mon esprit est en prison dans une idée. » Identifiez la figure de style dans la deuxième partie de la phrase et donnez son effet.', pts: 1, keys: ['métaphore', 'obsession|enferm|prisonnier'],
        model: 'C’est une métaphore : l’idée de la mort est comparée à une prison, sans outil de comparaison. Elle montre que le narrateur est prisonnier deux fois : dans son corps et dans sa tête, obsédé par sa condamnation.' },
      { q: '« Une horrible, une sanglante, une implacable idée ! » Nommez la figure de style et dites ce qu’elle exprime.', pts: 1, keys: ['gradation|énumération|accumulation', 'horreur|peur|obsession|angoisse'],
        model: 'C’est une gradation (une énumération d’adjectifs de plus en plus forts). Elle exprime l’horreur et l’angoisse que lui cause cette pensée.' },
      { q: 'Vrai ou faux ? a) Le narrateur est condamné depuis cinq mois. b) Autrefois, l’esprit du narrateur était plein d’imagination.', pts: 0.5, keys: ['faux', 'vrai'],
        model: 'a) Faux : il est condamné depuis cinq semaines (« Voilà cinq semaines »). b) Vrai : « Mon esprit, jeune et riche, était plein de fantaisies. »' },
      OPINION('À votre avis, attendre la mort pendant des semaines est-il une punition plus cruelle que la mort elle-même ? Justifiez votre réponse.',
        'Je pense que l’attente est plus cruelle, car le condamné meurt un peu chaque jour : il ne pense plus qu’à sa mort, comme le narrateur qui dit que son esprit est « en prison dans une idée ».')
    ],
    writing: {
      sujet: 'Dans Le Dernier Jour d’un condamné, Victor Hugo combat la peine de mort. Selon vous, la peine de mort est-elle une solution juste pour punir les grands criminels ? Rédigez un texte argumentatif en donnant votre avis, appuyé par des arguments et des exemples.',
      ar: 'في «اليوم الأخير لمحكوم بالإعدام» يحارب فيكتور هوغو عقوبة الإعدام. في رأيك، هل عقوبة الإعدام حل عادل لمعاقبة كبار المجرمين؟ اكتب نصا حجاجيا تعبر فيه عن رأيك مدعما بحجج وأمثلة.',
      plan: ['Introduction : le roman de Hugo et la question de la peine de mort.',
        'Argument 1 : la justice peut se tromper, et une exécution ne peut pas être réparée.',
        'Argument 2 : la peine de mort ne fait pas disparaître le crime et punit aussi la famille (Marie, la fille du condamné).',
        'Conclusion : punir sévèrement, oui, mais sans tuer ; la prison peut protéger la société.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, Victor Hugo raconte les dernières semaines d’un homme qui attend la guillotine. À travers lui, il pose une question toujours actuelle : la peine de mort est-elle une solution juste ? À mon avis, non.',
        'D’abord, la justice humaine peut se tromper. Des innocents ont déjà été condamnés, puis reconnus innocents trop tard. Si l’on enferme un homme par erreur, on peut le libérer ; si on l’exécute, l’erreur est définitive.',
        'Ensuite, la peine de mort ne fait pas disparaître le crime, et elle punit aussi des innocents. Dans le roman, la petite Marie devient orpheline : « Tous les enfants de ton âge auront des pères, excepté toi », écrit son père.',
        'En conclusion, il faut punir sévèrement les grands criminels, mais sans les tuer. Une longue peine de prison protège la société tout en laissant une place au regret et au changement.'
      ]
    }
  },
  {
    id: 'dj-2', num: 2, title: 'Le jour du verdict', ch: 2, paras: [20, 21, 22, 23, 24, 25, 26, 27],
    desc: 'Le chapitre 2 : le narrateur se souvient de son procès. Un beau matin d’août, il attend le verdict dans la salle d’audience, et son avocat arrive.',
    questions: [
      FICHE,
      { q: 'Situez le passage : que raconte le narrateur dans ce chapitre, et que va-t-il se passer juste après ce passage ?', pts: 1, keys: ['procès|tribunal|audience', 'condamné à mort|verdict|sentence'],
        model: 'Le narrateur se souvient de son procès (retour en arrière). Juste après, les juges délibèrent et le président lui lit son arrêt : il est condamné à mort.' },
      { q: 'Quel temps fait-il ce jour-là ? Quel effet ce temps produit-il sur le narrateur ?', pts: 1, keys: ['beau|soleil|août|lumière', 'espoir|espérance|liberté'],
        model: 'Il fait très beau : c’est un matin d’août plein de soleil. Ce beau temps lui donne de l’espoir : il ne pense qu’à la liberté.' },
      { q: 'Selon l’avocat, quelle sera la peine ? Comment le narrateur réagit-il ?', pts: 1.5, keys: ['travaux forcés|perpétuité|bagne', 'plutôt cent fois la mort|mort|indign'],
        model: 'L’avocat pense qu’il sera condamné aux travaux forcés à perpétuité. Le narrateur est indigné et répond : « plutôt cent fois la mort ! »' },
      { q: 'Pourquoi le narrateur pense-t-il qu’on ne le condamnera pas à mort ce jour-là ?', pts: 1, keys: ['nuit|minuit|hiver|pluie', 'beau jour|août|soleil'],
        model: 'Pour lui, on condamne à mort la nuit, dans une salle sombre, un soir d’hiver. Il croit impossible de prononcer une telle sentence un si beau matin d’août.' },
      { q: '« l’espérance vint rayonner en moi comme le jour autour de moi ». Identifiez la figure de style et expliquez-la.', pts: 1, keys: ['comparaison', 'espoir|espérance|lumière'],
        model: 'C’est une comparaison (outil « comme ») : l’espoir qui naît en lui est comparé à la lumière du jour. Elle montre que le soleil fait naître l’espérance.' },
      { q: 'Relevez trois mots du champ lexical de la lumière.', pts: 1, keys: ['soleil|rayon', 'jour|rayonner|lumière'],
        model: '« rayon de soleil », « soleil », « rayonner », « le jour ».' },
      { q: 'Mettez au discours indirect : « J’espère, me dit-il. »', pts: 0.5, keys: ['qu’il espérait|qu il espérait'],
        model: 'Il me dit qu’il espérait.' },
      OPINION('Le narrateur préfère la mort aux travaux forcés à perpétuité. Partagez-vous son choix ? Justifiez.',
        'Je ne partage pas son choix, car tant qu’on est vivant on peut espérer : une peine peut être réduite, on peut changer et être pardonné. Mais je comprends sa peur du bagne, une vie d’humiliation et de souffrance.')
    ],
    writing: {
      sujet: 'L’avocat du narrateur semble plus préoccupé par son déjeuner que par son client. À votre avis, quelles qualités doit avoir un bon avocat, ou plus généralement une personne qui défend les autres ? Rédigez un texte argumentatif.',
      ar: 'يبدو محامي السارد مهتما بغدائه أكثر من موكله. في رأيك، ما الصفات التي يجب أن يتحلى بها المحامي الجيد، أو كل شخص يدافع عن الآخرين؟ اكتب نصا حجاجيا.',
      plan: ['Introduction : l’avocat du roman, qui « venait de déjeuner copieusement ».',
        'Qualité 1 : la compétence et le travail (connaître le dossier, préparer sa défense).',
        'Qualité 2 : l’humanité et l’engagement (écouter son client, croire à sa cause).',
        'Conclusion : défendre quelqu’un, c’est une grande responsabilité.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, l’avocat arrive au tribunal après un bon repas, souriant et sûr de lui, alors que la vie de son client est en jeu. Quelles qualités doit donc avoir un bon défenseur ?',
        'D’abord, il doit être compétent et travailleur. Il étudie le dossier, cherche des preuves, prépare ses arguments. Un avocat mal préparé peut faire perdre un procès qui aurait pu être gagné.',
        'Ensuite, il doit être humain. Il écoute son client, le respecte et se bat pour lui comme pour un proche. Le narrateur, lui, se sent seul : son avocat parle de « travaux forcés » comme d’une bonne nouvelle.',
        'En conclusion, défendre quelqu’un demande à la fois du savoir et du cœur. C’est une responsabilité immense, surtout quand une vie dépend de la défense.'
      ]
    }
  },
  {
    id: 'dj-3', num: 3, title: 'Pourquoi écrire ?', ch: 6, paras: [3, 4],
    desc: 'Le chapitre 6 : à Bicêtre, le narrateur a obtenu de quoi écrire. Il explique pourquoi il va tenir le journal de ses souffrances.',
    questions: [
      FICHE,
      { q: 'Situez ce passage dans l’œuvre.', pts: 1, keys: ['Bicêtre|prison', 'écrire|journal|plume'],
        model: 'Nous sommes au début du roman, à Bicêtre (chapitre 6). Le narrateur, qui a obtenu de quoi écrire, décide de tenir un journal. Au chapitre suivant, il doutera de l’utilité de ces pages.' },
      { q: 'À qui le narrateur veut-il faire lire son journal ? Relevez une expression qui les désigne.', pts: 1, keys: ['juges|jurés|ceux qui condamnent|législat', 'condamnent'],
        model: 'Il veut faire réfléchir ceux qui condamnent à mort : les juges, les jurés, les législateurs. Il écrit : « plus d’une leçon pour ceux qui condamnent ».' },
      { q: 'Quelle souffrance les juges ignorent-ils, selon le narrateur ? Justifiez par le texte.', pts: 1.5, keys: ['morale|esprit|âme', 'physique|corps'],
        model: 'Ils ignorent la souffrance morale, celle de l’esprit : « Qu’est-ce que la douleur physique près de la douleur morale ! » Ils croient que la guillotine tue sans faire souffrir, mais l’attente est une torture.' },
      { q: 'Relevez deux questions rhétoriques. Quel est leur rôle ?', pts: 1, keys: ['Peut-être|Se sont-ils|N’y aurait-il', 'réfléchir|convaincre|interpeller'],
        model: '« Se sont-ils jamais seulement arrêtés à cette idée poignante… ? » ; « Peut-être n’ont-ils jamais réfléchi… ? » Elles n’attendent pas de réponse : elles obligent le lecteur à réfléchir et servent à convaincre.' },
      { q: 'Que désignent les expressions « un couteau triangulaire » et « la balance de la justice » ? Comment appelle-t-on ce procédé ?', pts: 1, keys: ['guillotine', 'périphrase|métaphore'],
        model: '« Un couteau triangulaire » désigne la lame de la guillotine ; « la balance de la justice » désigne la justice et son jugement. Ce sont des périphrases.' },
      { q: 'Relevez quatre mots du champ lexical de la souffrance.', pts: 1, keys: ['souffrance|douleur', 'torture|supplice|agonis'],
        model: '« souffrances », « supplice », « douleurs », « tortures ».' },
      { q: 'Vrai ou faux ? a) Le narrateur veut que son journal serve de leçon. b) Pour lui, la douleur physique est la pire de toutes.', pts: 0.5, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : il pense que la douleur morale est bien plus grande.' },
      OPINION('Selon vous, écrire peut-il aider à supporter une grande souffrance ? Justifiez.',
        'Je pense que oui, car écrire permet de mettre des mots sur ce qu’on ressent et de prendre du recul. Le narrateur le dit lui-même : peindre ses angoisses l’en distrait. Un journal intime peut soulager comme un ami.')
    ],
    writing: {
      sujet: 'Le narrateur espère que ses écrits feront changer les lois. Pensez-vous qu’un livre puisse changer la société ? Rédigez un texte argumentatif en vous appuyant sur des exemples précis.',
      ar: 'يأمل السارد أن تغير كتاباته القوانين. هل ترى أن كتابا يمكنه أن يغير المجتمع؟ اكتب نصا حجاجيا معتمدا على أمثلة دقيقة.',
      plan: ['Introduction : Hugo écrit un roman pour combattre la peine de mort.',
        'Argument 1 : un livre fait réfléchir et touche les émotions (on vit à la place du condamné).',
        'Argument 2 : les idées d’un livre se répandent et finissent par changer les lois (la peine de mort a été abolie en France en 1981).',
        'Conclusion : un livre ne change pas tout seul la société, mais il prépare le changement.'],
      model: [
        'En 1829, Victor Hugo publie Le Dernier Jour d’un condamné pour combattre la peine de mort. Son narrateur espère que ses pages « arrêteront » l’esprit des juges. Mais un livre peut-il vraiment changer la société ?',
        'D’abord, un livre fait réfléchir parce qu’il touche le cœur. En lisant le journal du condamné, le lecteur vit ses angoisses de l’intérieur et ne peut plus voir la guillotine comme une simple machine.',
        'Ensuite, les idées d’un livre voyagent : elles sont discutées, enseignées, reprises par d’autres. Le combat de Hugo a été continué par beaucoup, et la France a fini par abolir la peine de mort en 1981.',
        'En conclusion, un livre seul ne change pas la société en un jour, mais il change les esprits, et ce sont les esprits qui changent les lois.'
      ]
    }
  },
  {
    id: 'dj-4', num: 4, title: 'Le condamné et les forçats', ch: 13, paras: [33, 34, 35, 36, 37, 38, 39],
    desc: 'Le chapitre 13 : depuis une cellule de Bicêtre, le narrateur assiste au ferrement des forçats qui partent pour le bagne de Toulon.',
    questions: [
      FICHE,
      { q: 'Situez ce passage dans l’œuvre.', pts: 1, keys: ['Bicêtre|forçats|ferrement|bagne', 'Toulon|chaîne|cour'],
        model: 'Nous sommes à Bicêtre (chapitre 13). Le narrateur regarde depuis une cellule le ferrement des forçats qui partiront pour le bagne de Toulon. Après cette scène, il s’évanouit et se réveille à l’infirmerie.' },
      { q: 'Que ressent d’abord le narrateur en regardant les forçats ? Justifiez.', pts: 1, keys: ['pitié|curiosité', 'pleurer|rires'],
        model: 'Il ressent une curiosité avide, puis une profonde pitié : « leurs rires me faisaient pleurer ».' },
      { q: 'Pourquoi le jeune forçat dit-il du narrateur : « Il est heureux ! » ?', pts: 1.5, keys: ['mort|rogné|exécut', 'galères|bagne|perpétu|souffr'],
        model: 'Ce jeune forçat est condamné aux galères à perpétuité. Il pense qu’une mort rapide vaut mieux qu’une vie entière de souffrances au bagne : il envie donc le condamné qui sera « rogné », c’est-à-dire guillotiné.' },
      { q: 'Expliquez la phrase : « La Grève est soeur de Toulon. »', pts: 1, keys: ['Grève|guillotine|exécution', 'Toulon|bagne|même'],
        model: 'La place de Grève, où l’on guillotine, et le bagne de Toulon appartiennent à la même famille : celle des châtiments. Le narrateur comprend qu’il fait partie du même monde que les forçats (personnification).' },
      { q: '« une curiosité si avide, si palpitante, si attentive » : quelle est la figure de style ? Quel est son effet ?', pts: 1, keys: ['gradation|accumulation|répétition|anaphore', 'intens|fort|captiv'],
        model: 'C’est une gradation construite avec la répétition de « si » : elle montre l’intensité de la curiosité du narrateur, totalement captivé par le spectacle.' },
      { q: 'Relevez deux mots qui montrent la réaction physique du narrateur quand les forçats le reconnaissent.', pts: 1, keys: ['pétrifié', 'frissonn'],
        model: '« Je restai pétrifié » ; « Je frissonnai ».' },
      { q: 'Mettez au discours indirect : « Le condamné ! le condamné ! crièrent-ils tous. »', pts: 0.5, keys: ['crièrent tous que|que c’était le condamné|que c était le condamné'],
        model: 'Ils crièrent tous que c’était le condamné.' },
      OPINION('Les prisonniers regardaient la souffrance des autres comme un spectacle. Que pensez-vous des personnes qui filment ou regardent le malheur des autres ? Justifiez.',
        'À mon avis, c’est un manque de respect, car la personne qui souffre n’a pas choisi d’être regardée. Par exemple, filmer un accident au lieu d’appeler les secours est inhumain : il vaut mieux aider que regarder.')
    ],
    writing: {
      sujet: 'Selon vous, la prison doit-elle surtout punir le coupable ou l’aider à changer pour reprendre une place dans la société ? Rédigez un texte argumentatif en donnant des arguments et des exemples.',
      ar: 'في رأيك، هل يجب أن يعاقب السجن المذنب فقط أم أن يساعده على التغير ليعود إلى مكانه في المجتمع؟ اكتب نصا حجاجيا بحجج وأمثلة.',
      plan: ['Introduction : la scène des forçats à Bicêtre ; à quoi sert la prison ?',
        'Argument 1 : la prison doit punir, pour la justice et pour les victimes.',
        'Argument 2 : mais une prison qui humilie fabrique des récidivistes (le friauche revient sans cesse au bagne).',
        'Conclusion : punir et réinsérer, par l’éducation et le travail.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, les forçats enchaînés sous la pluie semblent traités comme des bêtes. Cette scène pose une question : la prison doit-elle seulement punir, ou aider le coupable à changer ?',
        'Certes, la prison doit punir. Les victimes ont droit à la justice, et la société doit être protégée contre les criminels dangereux.',
        'Cependant, une prison qui ne fait qu’humilier produit souvent des récidivistes. Le friauche du roman en est l’exemple : sorti du bagne avec son passeport jaune, personne ne veut de lui, et il retombe dans le crime. Apprendre un métier ou étudier en prison donne au contraire une seconde chance.',
        'En conclusion, la prison doit punir, mais aussi préparer le retour à la société. C’est ainsi qu’elle protège vraiment tout le monde.'
      ]
    }
  },
  {
    id: 'dj-5', num: 5, title: 'Ma pauvre petite fille', ch: 26, paras: [1, 3, 4, 5],
    desc: 'Le chapitre 26 : à la Conciergerie, il est dix heures. Le narrateur pense à sa fille Marie, qui va devenir orpheline.',
    questions: [
      FICHE,
      { q: 'Situez ce passage dans l’œuvre.', pts: 1, keys: ['Conciergerie|dix heures|dernier jour', 'Marie|fille'],
        model: 'Nous sommes à la Conciergerie, le jour de l’exécution, à dix heures (chapitre 26). Le narrateur vient d’arriver de Bicêtre et pense à sa fille Marie. Ensuite, il imaginera la guillotine.' },
      { q: 'À qui le narrateur s’adresse-t-il ? Relevez deux indices.', pts: 1, keys: ['Marie|fille|enfant', 'pauvre petite|mon enfant|ton père|tu'],
        model: 'Il s’adresse à sa fille Marie : « Ô ma pauvre petite fille », « mon enfant », et il la tutoie (« ton père »).' },
      { q: 'Qu’est-ce que Marie va perdre, selon son père ? Citez trois choses.', pts: 1.5, keys: ['père|amour|baisers', 'Jour de l’An|étrennes|joujoux|bonbons'],
        model: 'Elle va perdre l’amour et les caresses de son père, les baisers, les étrennes du Jour de l’An, les joujoux et les bonbons ; elle sera la seule enfant sans père.' },
      { q: 'Relevez une phrase exclamative et une phrase interrogative. Quels sentiments expriment-elles ?', pts: 1, keys: ['!|exclamat', '\\?|interrog|désespoir|douleur|tristesse'],
        model: 'Exclamative : « Ô ma pauvre petite fille ! » Interrogative : « Qui est-ce qui t’aimera ? » Elles expriment la douleur, la tendresse et le désespoir du père.' },
      { q: 'Quel argument contre la peine de mort la dernière phrase du passage présente-t-elle ?', pts: 1, keys: ['enfant|famille|fille|orphelin', 'innocent|punit'],
        model: 'La peine de mort punit aussi des innocents : en tuant le père, on fait de sa petite fille de trois ans une orpheline. Les jurés « auraient compris qu’il ne faut pas tuer le père d’un enfant de trois ans ».' },
      { q: '« qui passait la main sans cesse dans les boucles de tes cheveux comme sur de la soie » : identifiez la figure de style et son effet.', pts: 1, keys: ['comparaison', 'douceur|tendresse|amour'],
        model: 'C’est une comparaison (outil « comme ») : les cheveux de Marie sont comparés à de la soie. Elle souligne la douceur de l’enfant et la tendresse du père.' },
      { q: 'Vrai ou faux ? a) Marie a trois ans. b) Le narrateur pense que les jurés ont vu sa fille.', pts: 0.5, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : « si ces jurés l’avaient vue » montre qu’ils ne l’ont pas vue.' },
      OPINION('Selon vous, la justice doit-elle penser à la famille du coupable quand elle choisit une peine ? Justifiez.',
        'Je pense que oui, car la famille n’a commis aucune faute. Une peine trop dure peut détruire la vie d’enfants innocents, comme Marie dans le roman. La justice doit punir le coupable sans punir les siens.')
    ],
    writing: {
      sujet: 'Le narrateur souffre surtout de laisser sa fille seule. Quel est, selon vous, le rôle d’un père dans la vie d’un enfant ? Rédigez un texte argumentatif d’une quinzaine de lignes.',
      ar: 'يتألم السارد خاصة لأنه سيترك ابنته وحيدة. في رأيك، ما دور الأب في حياة الطفل؟ اكتب نصا حجاجيا في حوالي خمسة عشر سطرا.',
      plan: ['Introduction : la douleur du condamné qui pense à Marie.',
        'Rôle 1 : l’amour et la sécurité (tendresse, présence).',
        'Rôle 2 : l’éducation et l’exemple (apprendre les valeurs, guider).',
        'Conclusion : un enfant a besoin de ses deux parents.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, le narrateur souffre moins de sa propre mort que de laisser sa petite Marie sans père. Mais quel est le rôle d’un père dans la vie d’un enfant ?',
        'D’abord, le père donne de l’amour et de la sécurité. Le narrateur se souvient qu’il faisait sauter sa fille sur ses genoux et lui caressait les cheveux : ces gestes rassurent l’enfant et l’aident à grandir.',
        'Ensuite, le père éduque et montre l’exemple. Il transmet des valeurs, encourage les études, aide à faire les bons choix. Un enfant imite souvent ses parents : un père honnête et travailleur est un modèle précieux.',
        'En conclusion, le père joue un rôle essentiel, à côté de la mère. Voilà pourquoi la mort du narrateur est aussi une punition pour sa fille.'
      ]
    }
  },
  {
    id: 'dj-6', num: 6, title: 'La visite de Marie', ch: 43, paras: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
    desc: 'Le chapitre 43 : quelques heures avant l’exécution, on amène la petite Marie à la Conciergerie. Elle ne reconnaît pas son père.',
    questions: [
      FICHE,
      { q: 'Situez ce passage dans l’œuvre.', pts: 1, keys: ['Conciergerie|dernier jour|exécution', 'Marie|fille|visite'],
        model: 'Nous sommes à la Conciergerie, le jour de l’exécution (chapitre 43). Après une nuit de cauchemar, le narrateur reçoit la visite de sa fille Marie, amenée par sa bonne. Après son départ, il dira qu’il ne tient plus à rien.' },
      { q: 'Pourquoi Marie ne reconnaît-elle pas son père ?', pts: 1, keys: ['an|longtemps|oublié', 'barbe|changé'],
        model: 'Elle ne l’a pas vu depuis presque un an et l’a oublié ; de plus, il a changé, il porte la barbe.' },
      { q: 'Que croit Marie au sujet de son père ? Que fait-elle pour lui ?', pts: 1.5, keys: ['mort', 'prie|prière'],
        model: 'Elle croit que son père est mort, qu’« il est dans la terre et dans le ciel ». Elle prie le bon Dieu pour lui matin et soir.' },
      { q: 'Quel registre domine dans ce passage ? Justifiez par deux éléments du texte.', pts: 1, keys: ['pathétique|tragique', 'Hélas|mort|larmes|monsieur'],
        model: 'Le registre pathétique : la scène veut émouvoir le lecteur. Par exemple, l’enfant appelle son père « monsieur », et elle lui annonce elle-même qu’« il est mort ».' },
      { q: 'Pourquoi le mot « monsieur » fait-il tant souffrir le narrateur ?', pts: 1, keys: ['oubli|reconnaît pas|étranger', 'fille|père|papa'],
        model: 'Parce qu’il montre que sa propre fille le prend pour un étranger : elle l’a oublié. Il voulait seulement l’entendre dire « papa » une dernière fois.' },
      { q: 'Mettez au discours indirect : « Je prie le bon Dieu pour lui matin et soir », dit Marie.', pts: 1, keys: ['qu’elle priait|qu elle priait', 'pour lui'],
        model: 'Marie dit qu’elle priait le bon Dieu pour lui matin et soir.' },
      { q: 'Vrai ou faux ? a) Marie vient avec sa mère. b) Marie pense que son père est dans le ciel.', pts: 0.5, keys: ['faux', 'vrai'],
        model: 'a) Faux : sa mère est malade, Marie vient avec sa bonne. b) Vrai.' },
      OPINION('La famille de Marie lui a dit que son père était mort. Faut-il, selon vous, cacher la vérité aux enfants pour les protéger ? Justifiez.',
        'À mon avis, on peut adapter la vérité à l’âge de l’enfant, mais pas lui mentir complètement, car il risque de l’apprendre plus tard d’une manière plus brutale, comme Marie qui lit sans le savoir la sentence de son père.')
    ],
    writing: {
      sujet: 'Dans ce chapitre, on a caché la vérité à Marie. Selon vous, faut-il toujours dire la vérité, même quand elle fait mal ? Rédigez un texte argumentatif en vous appuyant sur des exemples.',
      ar: 'في هذا الفصل أُخفيت الحقيقة عن ماري. في رأيك، هل يجب قول الحقيقة دائما حتى عندما تؤلم؟ اكتب نصا حجاجيا معتمدا على أمثلة.',
      plan: ['Introduction : Marie croit que son père est mort ; faut-il toujours dire la vérité ?',
        'Pour : la vérité permet la confiance et évite des chocs plus graves plus tard.',
        'Mais : il faut savoir comment la dire, avec douceur, au bon moment, selon l’âge.',
        'Conclusion : dire la vérité, oui, mais avec délicatesse.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, la petite Marie croit que son père est déjà mort : sa famille lui a caché la vérité. Faut-il toujours dire la vérité, même quand elle fait mal ?',
        'D’abord, la vérité est la base de la confiance. Un mensonge découvert blesse souvent plus que la vérité elle-même. Marie, en épelant la sentence sans la comprendre, montre que la vérité finit toujours par apparaître.',
        'Cependant, il faut savoir comment la dire. On ne parle pas à un enfant de trois ans comme à un adulte : on choisit des mots simples, le bon moment, et on reste présent pour le consoler.',
        'En conclusion, il vaut mieux dire la vérité que mentir, mais avec délicatesse. La vérité dite avec amour fait moins mal.'
      ]
    }
  },
  {
    id: 'dj-7', num: 7, title: 'La foule et la charrette', ch: 48, paras: [27, 28, 29, 36, 37, 38, 45, 46, 47, 49, 51, 52, 53, 54],
    desc: 'Le chapitre 48 : après la toilette, le narrateur sort de la Conciergerie et monte dans la charrette qui le conduit à la place de Grève, au milieu de la foule.',
    questions: [
      FICHE,
      { q: 'Situez ce passage dans l’œuvre.', pts: 1, keys: ['Conciergerie|charrette|toilette', 'Grève|Hôtel de Ville|exécution'],
        model: 'C’est la fin du roman (chapitre 48). Après la toilette du condamné, le narrateur sort de la Conciergerie et part en charrette vers la place de Grève. Il écrit ce récit depuis une chambre de l’Hôtel de Ville, quelques instants avant de mourir.' },
      { q: 'Comment la foule accueille-t-elle le condamné ?', pts: 1, keys: ['crie|cris|battaient des mains|applaud', 'joie|fête|spectacle'],
        model: 'La foule crie « Le voilà ! le voilà ! » et applaudit : elle est joyeuse, comme à une fête ou à un spectacle.' },
      { q: 'Expliquez la phrase : « Si fort qu’on aime un roi, ce serait moins de fête. » Quel est le ton employé ?', pts: 1.5, keys: ['roi|fête', 'ironie|ironique|amer'],
        model: 'Le narrateur remarque que la foule fête son exécution plus qu’elle ne fêterait l’arrivée d’un roi qu’elle aime. Le ton est ironique et amer : il dénonce la cruauté du peuple.' },
      { q: 'Expliquez la réponse du narrateur : « Eux les chapeaux, moi la tête. »', pts: 1, keys: ['chapeaux|tête', 'jeu de mots|humour noir|antithèse|opposition|ironie'],
        model: 'La foule enlève ses chapeaux comme pour un roi ; lui va perdre sa tête. C’est un jeu de mots d’humour noir, construit sur une opposition (eux / moi, chapeaux / tête).' },
      { q: '« Des marchands de sang humain criaient à tue-tête » : identifiez la figure de style et dites ce qu’elle dénonce.', pts: 1, keys: ['métaphore|hyperbole|périphrase', 'argent|profit|spectacle|louer|vendre'],
        model: 'C’est une métaphore (une périphrase) : ceux qui louent des places sont présentés comme des vendeurs de sang. Elle dénonce ceux qui gagnent de l’argent avec la mort d’un homme.' },
      { q: 'Relevez quatre mots du champ lexical du spectacle.', pts: 1, keys: ['spectateurs|places', 'louait|tables|chaises|échafaudages'],
        model: '« spectateurs », « places », « On louait des tables, des chaises », « échafaudages ».' },
      { q: 'Vrai ou faux ? a) Le narrateur est assis le dos tourné au cheval. b) La foule a pitié du condamné.', pts: 0.5, keys: ['vrai', 'faux'],
        model: 'a) Vrai. b) Faux : la plupart des gens sont joyeux et curieux ; seules quelques femmes le plaignent plus loin.' },
      OPINION('Autrefois les exécutions étaient publiques. Selon vous, punir quelqu’un en public peut-il servir d’exemple ? Justifiez.',
        'Je pense que non, car le roman montre que la foule ne réfléchit pas : elle s’amuse. Un châtiment public excite la curiosité et la cruauté au lieu d’apprendre à respecter la loi.')
    ],
    writing: {
      sujet: 'La foule regarde l’exécution comme un spectacle. Aujourd’hui, beaucoup de gens filment les accidents ou les bagarres et partagent ces vidéos sur les réseaux sociaux. Que pensez-vous de ce comportement ? Rédigez un texte argumentatif.',
      ar: 'تشاهد الحشود تنفيذ الإعدام كأنه عرض. واليوم، يصور كثيرون الحوادث والشجارات وينشرون الفيديوهات على مواقع التواصل. ما رأيك في هذا السلوك؟ اكتب نصا حجاجيا.',
      plan: ['Introduction : la foule de la place de Grève et la curiosité d’aujourd’hui.',
        'Argument 1 : c’est un manque de respect envers la victime et sa famille.',
        'Argument 2 : filmer au lieu d’aider peut coûter une vie ; il faut appeler les secours.',
        'Conclusion : la curiosité est humaine, mais l’humanité doit passer avant.'],
      model: [
        'Dans Le Dernier Jour d’un condamné, la foule loue des chaises pour mieux voir mourir un homme. Aujourd’hui, on ne loue plus de places, mais on filme les accidents et les bagarres pour les partager. Que penser de ce comportement ?',
        'D’abord, c’est un grand manque de respect. La personne blessée n’a pas choisi d’être filmée, et sa famille peut découvrir son malheur en ligne, d’une façon brutale.',
        'Ensuite, filmer au lieu d’agir peut être dangereux. Pendant que certains sortent leur téléphone, personne n’appelle les secours ou n’aide la victime. Chaque minute peut compter.',
        'En conclusion, la curiosité devant le malheur est humaine, mais elle ne doit pas nous faire oublier l’humanité. Mieux vaut aider que regarder.'
      ]
    }
  }
];

let out = '// Mock exams on Le Dernier Jour d’un condamné (Victor Hugo, 1829). The novel is in the public domain,\n' +
  '// so each exam prints its extract, copied exactly from dernier-texte.js.\n' +
  '// Generated by tools/make-dj-exams.mjs: change the questions there and run it again.\n\n' +
  'export const BLANCS_DJ = [\n';
EXAMS.forEach(function (e, k) {
  const total = e.questions.reduce((s, q) => s + q.pts, 0);
  if (Math.abs(total - 10) > 1e-9) throw new Error(e.id + ' totals ' + total);
  const obj = { id: e.id, num: e.num, book: 'dernier-jour', title: e.title,
    extrait: { chapter: e.ch, desc: e.desc, texte: pick(e.ch, e.paras) }, questions: e.questions, writing: e.writing };
  out += '  ' + JSON.stringify(obj, null, 2).replace(/\n/g, '\n  ') + (k < EXAMS.length - 1 ? ',' : '') + '\n';
});
out += '];\n';
fs.writeFileSync(path.join(dir, 'exams-dernier.js'), out);
console.log('wrote', EXAMS.length, 'exams,', out.length, 'bytes');
