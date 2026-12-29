# Miftah : étude comparative et propositions (brouillon, décembre 2026)

> Brouillon. La recherche en ligne n'a pas pu être faite dans cette session (limite d'usage atteinte).
> Les points sur les concurrents viennent de connaissances générales, pas d'une visite récente de leurs sites :
> ils sont à vérifier avant toute décision.

## 1. Les concurrents

| Plateforme | Ce qu'elle fait bien | Ce qui lui manque, par rapport à Miftah |
|---|---|---|
| AlloSchool, Moutamadris, 9rayti, Jihawi | Énormément de PDF (examens, résumés, cours), très bien placés sur Google, gratuits | Peu d'interactivité, pas de correction, publicités, pas de suivi de l'élève |
| Annabac, SchoolMouv, Kartable (France) | Fiches claires, quiz, plans de révision, vidéos courtes | Programme français, payants, ne couvrent pas les 3 œuvres du 1BAC marocain |
| Knowunity, Quizlet | Fiches partagées par les élèves, cartes mémoire, tuteur IA, réseau social | Contenu non vérifié, rien de spécifique à l'examen régional |
| Duolingo, Busuu, Memrise | Habitude quotidienne : séries, rappels, niveaux, ligues, sons et animations | Pas de littérature, pas de préparation à l'examen |

**Ce qui distingue Miftah :** les 3 œuvres chapitre par chapitre, 55 examens réels corrigés avec le barème officiel, une correction de la production écrite sur la grille officielle, le français avec l'arabe, et le suivi de l'élève. Aucun concurrent ne réunit tout cela.

**Sa faiblesse principale : la visibilité.** Les élèves tapent « examen régional 2023 Casablanca français corrigé » sur Google. Les sites PDF répondent à cette recherche, Miftah non : les pages sont en `#/…` (routage par hash), invisibles pour Google, et le site demande un compte.

## 2. Propositions classées

### Priorité 1 : être trouvé (fort impact, coût moyen)
1. **Pages publiques indexables.** Générer au build une page HTML statique par examen réel, par chapitre et par cours (titre, région, année, questions reformulées, début de la correction), avec un bouton « Fais-le en ligne, corrigé par l'IA ».
   - Ajouter un `sitemap.xml`, un `robots.txt` et des données structurées (`Quiz`, `Course`).
   - Garder les réponses complètes derrière le compte.
2. **Partage WhatsApp.** Les élèves marocains partagent par WhatsApp : boutons « Envoie ce défi à ta classe » et « Partage ton score », avec une belle image d'aperçu par examen.
3. **Une page par région.** « Examens régionaux de Casablanca-Settat » : tous les sujets de la région, années, thèmes qui reviennent.

### Priorité 2 : faire revenir l'élève chaque jour
4. **Prédiction des sujets.** Statistiques sur les 55 examens : chapitres et types de questions qui tombent le plus par région, puis « Les 10 questions les plus probables pour ta région ». C'est très motivant et aucun concurrent ne le fait.
5. **Examen blanc national en direct.** Un samedi par mois, même sujet pour tous, chronométré, avec classement par lycée et par région (prénom et initiale seulement).
6. **Mode « 5 minutes ».** Une mini-session quotidienne (3 mots, 2 questions, 1 figure de style), à faire dans le bus, sans connexion.
7. **Ligues hebdomadaires par classe** (sur le modèle de Duolingo), en gardant les règles de vie privée actuelles.

### Priorité 3 : mieux apprendre
8. **Diagnostic de départ.** Un test de 15 minutes qui place l'élève, puis un plan jusqu'au jour de l'examen, recalculé chaque semaine.
9. **Correction de l'écrit en deux temps.** D'abord des indices (sans note), l'élève réécrit, puis la note. La progression entre les deux versions est la vraie preuve d'apprentissage.
10. **Vidéos courtes de 60 à 90 secondes** par chapitre et par notion (figures de style, discours indirect), enregistrées par les professeurs de Miftah.
11. **Banque d'arguments** pour la production écrite, rangée par thème (famille, école, femme, justice, peine de mort, amitié), avec des exemples tirés des œuvres.
12. **Lecture audio de *Antigone* et de *La Boîte*** : impossible pour le texte original (droits d'auteur), mais possible pour nos résumés, qui sont déjà écrits.

### Priorité 4 : professeurs et établissements
13. **Tableau de classe** : erreurs les plus fréquentes, élèves en retard, devoirs à rendre (sujet d'examen assigné avec une date limite).
14. **Rapport pour les parents.** Un résumé hebdomadaire envoyé avec l'accord de l'élève, avec les chiffres seulement.
15. **Offre lycées.** Comptes professeurs pour un lycée entier, une source de revenus possible plus tard.

### Technique et qualité
16. Mesurer la vitesse sur un vieux téléphone (Lighthouse, réseau 3G) et réduire la taille des fichiers de données (examens découpés par année).
17. Ajouter des statistiques d'usage anonymes, sans cookies (pages vues, examens commencés et finis) pour savoir ce qui marche.
18. Ajouter des tests automatiques sur les données des examens (barème = 10, mots-clés, pas de doublon) dans `npm test`, pour qu'aucune erreur n'arrive en ligne.

## 3. Prochaines étapes conseillées
1. Vérifier ce brouillon avec une vraie recherche sur les concurrents (prochaine session).
2. Commencer par la proposition 1 (pages indexables) et la 4 (prédiction des sujets) : elles apportent le plus pour le moins de travail, grâce aux 55 examens déjà en place.

## 4. Design : constats et propositions avancées

### Ce que l'audit a mesuré (décembre 2026)
- **Une seule feuille de style de 345 Ko**, chargée avant tout affichage, même sur un vieux téléphone.
- **Pas de vrai système de design :** 302 couleurs différentes écrites en dur (885 usages), 72 tailles de texte, 109 ombres sur mesure, une dizaine de rayons d'angle. Le mode sombre se rattrape avec 189 surcharges : chaque nouvelle couleur doit être recopiée à la main.
- **Police des titres :** Georgia n'existe pas sur Android. La plupart des élèves voient donc une autre police que celle prévue.
- **Le bouton « Prof IA » flottant** cache du contenu sur téléphone : sur l'accueil, il recouvre la réponse D de la question d'essai.
- **Petit texte orange ou doré en majuscules sur fond crème** (« ESSAIE MAINTENANT… ») : contraste probablement sous le minimum (4,5:1).
- **Corrigé dans cette session :** la carte de l'accueil disait « 1 sujets réels corrigés ». Elle compte maintenant depuis l'index (34 pour *La Boîte*).

### A. Les fondations (2 à 3 semaines, invisible mais tout en dépend)
1. **Des jetons de design (« tokens »).**
   - Environ 24 couleurs nommées par rôle (`--surface`, `--text-strong`, `--accent-work`…) au lieu de 302 couleurs.
   - Une échelle de 7 tailles de texte qui s'adaptent à l'écran (`clamp()`).
   - 3 rayons d'angle, 3 niveaux d'ombre, des espacements par pas de 4 px.
   - Le mode sombre ne redéfinit que les jetons : toute nouvelle page est sombre sans effort.
2. **Couper la feuille de style.**
   - Un `core.css` d'environ 40 Ko (structure, boutons, cartes).
   - Le reste par page, chargé avec le module de la page (lecteur, examen, écriture, admin…).
   - Gain attendu : un premier affichage nettement plus rapide en 3G.
3. **Une vraie police de titres.**
   - Héberger un seul petit fichier (une police à empattements, limitée à l'alphabet latin, environ 30 Ko en woff2, `font-display: swap`) pour que tous les élèves voient la même identité.
   - Une police arabe Naskh limitée aux caractères utiles, un peu plus grande (+10 %), avec un interlignage propre.
4. **Une page `#/design` (guide vivant).** Tous les composants (boutons, cartes, quiz, badges, bannières), en clair et en sombre, à 360 px et sur ordinateur. Elle sert à vérifier chaque changement d'un coup d'œil.

### B. Une meilleure expérience au quotidien
5. **Ergonomie du pouce.**
   - Les actions principales (Valider, Suivant, Terminer) dans une barre fixe en bas pendant les quiz et les examens.
   - Le « Prof IA » intégré à la barre d'onglets, ou masqué pendant le défilement.
   - Respect des zones de sécurité des écrans (`safe-area-inset`).
6. **Un mode lecture soigné.**
   - Lignes de 60 à 70 caractères, texte à 18 px.
   - Thèmes papier, sépia et nuit.
   - Un mode concentration qui cache les menus.
   - Une barre de progression du chapitre, et la reprise exacte de la lecture là où l'élève s'est arrêté.
7. **Un examen qui ressemble à l'épreuve officielle.** Une feuille d'examen avec l'en-tête de l'académie, le barème dans la marge et le minuteur en anneau discret. Le jour J, l'élève retrouve une feuille familière : moins de stress.
8. **Une correction façon stylo rouge du professeur.**
   - Les fautes soulignées directement dans le texte de l'élève, avec une note en marge (la règle en arabe, `regleAr`).
   - La note détaillée par critère de la grille officielle, sous forme de segments.
9. **Chaque œuvre a sa propre ambiance.**
   - *La Boîte* : terre cuite et Fès.
   - *Le Dernier Jour* : gris-bleu et pierre.
   - *Antigone* : noir et ocre, à la grecque.
   - La couleur d'accent change avec `settings.book` dans toute l'interface, pas seulement dans le menu.
10. **Des écrans d'attente dessinés.**
    - Des squelettes de chargement (gris animés) au lieu de la carte « Chargement ».
    - Des écrans vides et hors connexion illustrés, qui proposent quoi faire.
11. **Accessibilité.**
    - Vérifier tous les contrastes et ajouter des contours de focus visibles.
    - Des zones tactiles d'au moins 44 px.
    - Moins de texte en majuscules.
    - Une option « lecture facile » (police adaptée à la dyslexie, espacements plus grands).
    - Des libellés pour les dessins SVG.
12. **Une interface tout en arabe en option** : mise en page inversée (RTL) pour les élèves qui veulent l'aide en arabe en premier, et pas seulement des lignes d'arabe sous le français.

### C. Les idées avancées (ce que personne d'autre ne propose)
13. **Le mode « Radiographie » du texte.**
    - Un bouton surligne dans l'extrait, avec un code couleur : les figures de style, les connecteurs, un champ lexical, les temps verbaux, le discours rapporté.
    - C'est exactement ce que demandent les questions d'examen.
    - Possible sur le texte intégral du *Dernier Jour* (domaine public), et sur nos phrases d'exemple pour les deux autres œuvres.
14. **La carte du programme** : une seule carte des 3 œuvres où chaque chapitre est un point coloré selon la maîtrise (comme un arbre de compétences), avec le compte à rebours et des étapes jusqu'au jour de l'examen.
15. **Une carte des personnages qui évolue** : la carte existante (`charmap.js`) avec un curseur de chapitres, pour voir les liens apparaître, se rompre et changer au fil de l'histoire.
16. **Un atelier d'écriture visuel.**
    - Le plan en cartes à déplacer (introduction, arguments, exemples, conclusion).
    - Une palette de connecteurs à insérer d'un geste.
    - La grille officielle qui se coche pendant que l'élève écrit.
17. **Des transitions fluides** : la carte d'un chapitre qui s'agrandit pour devenir sa page, avec l'API View Transitions là où le navigateur la connaît (Chrome Android), et sans effet ailleurs, en respectant le réglage Animations.
18. **Des images à partager au format story (9:16)** pour le statut WhatsApp et Instagram : score d'examen, série de jours, badge, aux couleurs de l'œuvre.
19. **Une vibration légère** sur une bonne réponse (`navigator.vibrate`, Android), avec un réglage pour la couper.

### Ordre conseillé
1. **Tout de suite (1 semaine) :** le bouton « Prof IA » (point 5), les contrastes (point 11), les squelettes de chargement (point 10).
2. **Ensuite (un mois) :** les jetons, la feuille de style coupée et la police (points 1 à 4), puis l'ambiance par œuvre (point 9).
3. **Pour se démarquer :** la radiographie du texte (point 13), la correction au stylo rouge (point 8) et la carte du programme (point 14).
