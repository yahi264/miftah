# Comptes élèves : ce qui existe et ce qu'il reste à faire côté serveur

## Déjà fait (côté site, sans serveur)

- **Inscription en étapes** `#/inscription` : langue → prénom/nom → image (avatar créé morceau par morceau, ou photo) → lycée (région, ville, lycée, filière) → objectif de note.
  À la première visite, le site y envoie l'élève automatiquement.
- **Page profil** `#/profil` : objectif et moyenne, statistiques, badges, derniers examens, examens réels de sa région, sauvegarde.
- **Modifier** `#/profil/modifier`.
- **Données** : `store.profile` = `{ prenom, nom, avatar: { v: 2, sk, hair, hc, brows, eyes, mouth, extra, acc, top, tc, bg }, pic, photo, region, ville, lycee, filiere, objectif, created, updated }`.
  `pic` vaut `avatar` ou `photo` ; `photo` est une petite image JPEG (256 px, en data URL) qui reste sur le téléphone.
  `store.account` reste `null` tant que le serveur n'existe pas.
- **Sauvegarde** : `store.exportData()` donne un objet `{ app: 'miftah', schema: 1, exported, settings, read, quiz, notes, exams, badges,
  revision, words, xp, streak, last, writings, mistakes, profile }`. **C'est exactement ce que le serveur gardera.**
  `store.importData(obj)` le remet sur le téléphone : il vérifie le type de chaque champ et refuse un `schema` plus récent.
- Code : `public/js/profile.js` (pages, `cleanProfile()` qui vérifie un profil venu d'un fichier), `public/js/store.js` (données),
  `public/js/avatar-maker.js` (atelier d'avatar et photo), `studentAvatar()` dans `public/js/art.js`.

## À faire côté serveur

### 1. Routes (format JSON, toutes sous `/api`)

| Route | Corps | Réponse |
|---|---|---|
| `POST /api/auth/register` | `{ login, password, profile }` (login = e-mail ou numéro) | `{ user }` + cookie de session |
| `POST /api/auth/login` | `{ login, password }` | `{ user }` + cookie |
| `POST /api/auth/logout` | — | `{ ok }` |
| `GET /api/me` | — | `{ user, profile }` |
| `PUT /api/me/profile` | `profile` | `{ profile }` |
| `GET /api/sync` | — | `{ data, updated }` (l'objet de `exportData()`) |
| `PUT /api/sync` | `{ data, base }` (`base` = `updated` reçu la dernière fois) | `{ updated }`, ou **409** si un autre téléphone a écrit entre-temps |
| `DELETE /api/me` | `{ password }` | supprime le compte et toutes ses données |

Côté site, il faudra ensuite :
- remplir `store.account` (`{ id, login, synced }`) ;
- envoyer `PUT /api/sync` quelques secondes après chaque changement ;
- appeler `GET /api/sync` à l'ouverture.

### 2. Tables

- `users` (id, login, login_type `email|phone`, pass_hash, created, verified, role `eleve|prof`)
- `progress` (user_id, data JSON, schema, updated)
- `sessions` (token_hash, user_id, expires)

Le profil peut rester dans `progress.data.profile` : un seul objet à synchroniser.

Choix de la base, sans dépendance : `node:sqlite` est fourni avec les versions récentes de Node.js (vérifier la version chez
l'hébergeur). Autre possibilité : une base hébergée (Postgres).

### 3. Sécurité

- Mot de passe haché avec `crypto.scrypt` (fourni avec Node), un sel par compte. Jamais stocké sur le téléphone.
- Session : cookie `HttpOnly; Secure; SameSite=Lax`, jeton aléatoire de 32 octets, seule son empreinte est gardée en base.
- HTTPS obligatoire (l'hébergement le fournit).
- Limiter les essais de connexion (par exemple 10 par 15 minutes par login et par IP), et vérifier l'en-tête `Origin` sur les POST/PUT/DELETE.
- Limite IA : utiliser l'id du compte à la place de l'id anonyme `X-Miftah-Id` quand l'élève est connecté (`server/quota.js`).

### 4. Première connexion sur un téléphone qui a déjà de la progression

Demander à l'élève : « Garder la progression de ce téléphone » ou « Garder celle du compte ».
Une fusion automatique reste possible plus tard :
- chapitres lus : union ;
- notes d'examen : la meilleure ;
- mots : la boîte la plus haute ;
- XP : la plus grande valeur.

### 5. Vie privée (élèves mineurs, Maroc)

- Données minimales : prénom, région, lycée et filière facultatifs. Ni date de naissance, ni adresse.
- **Photo de profil** : facultative, et elle reste sur le téléphone (le site le dit à l'élève). À la synchronisation, **ne pas
  envoyer `photo`** : le serveur ne garde que l'avatar, et les autres (prof, cours en direct) ne voient que l'avatar.
  Si un jour la photo est gardée en ligne : accord explicite de l'élève (et des parents s'il est mineur), modération,
  et suppression possible. À vérifier avec la CNDP avant.
- **Profil venu d'ailleurs** (sauvegarde, et plus tard `PUT /api/me/profile`) : le vérifier champ par champ comme `cleanProfile()`,
  côté serveur aussi : jamais faire confiance à un profil envoyé.
- Loi 09-08 : déclaration du traitement auprès de la **CNDP** avant d'ouvrir les comptes.
  Prévoir aussi une page « Confidentialité » et la suppression du compte (`DELETE /api/me`).
- Les élèves de 1BAC ont souvent moins de 18 ans : se renseigner sur le consentement des parents avant le lancement.
- Le prof (`#/prof`) aura un compte `role: prof` ; il ne voit que les questions envoyées en direct, pas les données des élèves.
