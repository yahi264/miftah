# Comptes en ligne : ce qui existe et comment le mettre en ligne

## Principe : le téléphone d'abord, le compte en plus

- La progression reste dans le navigateur (`store.js`, localStorage) : le site marche sans compte et hors ligne.
- Avec un compte, la même progression est copiée sur le serveur (`sync.js`) et revient sur tous les appareils de l'élève.
- Le navigateur est prié de ne pas effacer les données (`navigator.storage.persist()`, `protectStorage()` dans `account.js`).
- Sans compte, l'accueil montre « Protège ta progression » (`protectCard()`) : créer un compte, installer le site,
  télécharger une sauvegarde (`settings.backupAt`). « Plus tard » le cache 14 jours (`settings.protectHide`).

## Côté site (public/js)

- `api.js` : `serverConfig()` (GET /api/config, mis en cache ; sans serveur = `{ accounts: false }`, donc sur GitHub Pages
  les pages disent « bientôt »), `api(method, path, body)` (cookie + en-tête `X-Miftah: 1`), `errorText()` (messages en français).
- `sync.js` : `mergeData(local, remote)` fusionne deux progressions sans rien perdre (chapitres lus réunis, meilleure note gardée,
  notes réunies, mots à la boîte la plus haute…). `pull()` / `push()` avec `base` (version du serveur) : en cas de 409, on fusionne
  puis on renvoie. Envoi 4 s après chaque enregistrement (`store.onSave`), au retour du réseau, en quittant la page.
  La photo du profil ne part jamais (le serveur l'enlève aussi).
- `store.account` = `{ id, email, name, role, base, synced }`. `store.quiet(fn)` enregistre sans déclencher d'envoi.
  `store.wipeLocal()` efface le téléphone (déconnexion sur un téléphone partagé).
- `account.js` : `#/compte` (Google, e-mail + mot de passe, inscription ; une fois connecté : synchro, mes classes, mes devoirs,
  question au professeur, demande d'accès professeur, mot de passe, déconnexion, suppression), `#/reinitialiser/:token`,
  et sur l'accueil `homeExtras()` (annonces, devoirs à faire, carte de protection).
- `teach.js` : `#/prof` (classes, cours en direct avec lien de salle, questions des élèves) et `#/prof/classe/:id` (code à donner,
  devoirs qui se cochent tout seuls, travail de chaque élève). `liveSessions()` sur `#/direct`.
- `admin.js` : `#/admin` (chiffres, demandes prof, comptes, annonces, toutes les classes, journal) et `#/admin/utilisateur/:id`
  (rôle, suspendre, lien de nouveau mot de passe, déconnecter partout, supprimer).

## Côté serveur (server/api, sans dépendance)

- `index.mjs` : `handle(request, env, info)`, en standards web (Request/Response, crypto.subtle). Le même code tourne
  sur l'ordinateur (`server.js`, base `node:sqlite`, Node 22.5+) et sur Cloudflare (`worker/index.mjs`, base D1).
- `schema.sql` : users, sessions, progress, attempts, resets, classes, members, assignments, lives, questions, announcements, audit.
- `db-node.mjs` : petite couche qui imite D1 au-dessus de `node:sqlite`. `summary.mjs` : résumé du travail d'un élève
  (jamais ses notes personnelles, ses discussions avec l'IA ni sa photo) et calcul « devoir fait ».
- Sécurité :
  - mots de passe en PBKDF2-SHA256 (100 000 tours, sel par compte) ;
  - session = cookie `miftah_s` HttpOnly, SameSite=Lax, Secure en https, 30 jours ; le serveur ne garde que l'empreinte SHA-256 ;
  - chaque requête qui écrit doit avoir `X-Miftah: 1` et venir du même site (Origin) ;
  - limites : connexion 10 essais / 15 min par e-mail et 30 par IP, inscription 8 / heure par IP, questions 20 / jour ;
  - Google : le jeton est vérifié (signature RS256 avec les clés de Google, `aud`, `iss`, date, e-mail vérifié) ;
  - rôles `eleve` / `prof` / `admin` ; le dernier admin ne peut pas être retiré ; chaque action d'admin va au journal.
- Mot de passe oublié : il n'y a pas encore d'envoi d'e-mail. L'admin crée un lien (24 h, une fois) et le donne à l'élève.

### Routes

| Groupe | Routes |
|---|---|
| Compte | `GET /api/config`, `POST /api/auth/register \| login \| google \| logout \| password \| reset`, `GET /api/me`, `POST /api/me/name`, `POST /api/me/prof-request`, `DELETE /api/me` |
| Synchro | `GET /api/sync`, `PUT /api/sync { data, base }` (409 + `updated` si un autre appareil a écrit) |
| Élève | `GET /api/my/space`, `POST /api/classes/join`, `DELETE /api/classes/:id/leave`, `POST /api/questions`, `GET /api/lives`, `GET /api/announcements` |
| Professeur | `GET/POST /api/prof/classes`, `GET/DELETE /api/prof/classes/:id`, `DELETE /api/prof/classes/:id/members/:uid`, `POST /api/prof/classes/:id/assignments`, `DELETE /api/prof/assignments/:id`, `GET /api/prof/questions`, `POST /api/prof/questions/:id/answer`, `GET/POST/DELETE /api/prof/lives` |
| Admin | `GET /api/admin/stats`, `GET /api/admin/users`, `GET/PATCH/DELETE /api/admin/users/:id`, `POST /api/admin/users/:id/reset \| logout`, `GET/POST/PATCH/DELETE /api/admin/announcements`, `GET /api/admin/audit` |

## Réglages (.env, jamais sur GitHub)

- `ADMIN_EMAILS=ton@email` : ces comptes deviennent administrateurs à la connexion.
- `GOOGLE_CLIENT_ID=...` : bouton « Continuer avec Google ». À créer sur console.cloud.google.com › API et services ›
  Identifiants › ID client OAuth › Application Web, avec l'adresse du site (et `http://localhost:3000`) dans
  « Origines JavaScript autorisées ». Sans lui, seule la connexion par e-mail est proposée.
- `RESEND_API_KEY=...` et `MAIL_FROM=Miftah <noreply@ton-domaine.ma>` : e-mails « mot de passe oublié » (lien valable 1 h) et
  code de vérification à 6 chiffres (30 min, 5 essais). Il faut un nom de domaine vérifié sur resend.com (gratuit jusqu'à 3000 e-mails
  par mois). Sans eux, la page « Mot de passe oublié » demande de voir le professeur ou l'admin (lien depuis la fiche de l'élève).
  En ligne : `npx wrangler secret put RESEND_API_KEY`, et `MAIL_FROM` / `SITE_URL` dans `[vars]` de `wrangler.toml`.
  `MAIL_LOG=1` (sur l'ordinateur seulement) affiche les e-mails dans le terminal au lieu de les envoyer.
- Connexion obligatoire : sans compte, seules les pages de connexion s'ouvrent. Chaque connexion est notée (table `logins` :
  méthode et heure, aucune adresse IP) et visible par l'admin.
- Inscription complète : prénom, nom, et pour un élève région, ville, lycée, filière (table `student_info`, `POST /api/me/info`).
  Le professeur de ses classes et l'admin les voient ; l'admin peut les corriger (`PATCH /api/admin/users/:id` avec `info`).
- Déconnexion : menu du compte et bouton « Se déconnecter » partout ; le téléphone est toujours effacé après l'envoi au compte. Le
  serveur ferme lui-même une session après 40 min sans requête (`sessions.expires` repoussé à chaque activité) ; la page aussi
  (avertissement 2 min avant), comme les services en ligne des banques et des écoles.
- Séance en direct : `GET /api/lives/:id`, `GET|POST /api/lives/:id/comments`, `PATCH /api/lives/:id/comments/:cid`
  (pinned, hidden, answered, remove), `POST /api/lives/:id/state` (chat, ended). Le professeur voit le nom complet et le lycée
  de l'élève qui écrit ; les autres élèves voient « Prénom N. ». Lecture toutes les 6-8 s, une écriture de présence par minute au plus.
- Test : `.claude/launch.json` a une configuration `miftah-test` (port 3100, base `data/test.db`, admin `admin@test.ma`).

## En ligne sur Cloudflare

- Adresse : https://miftah.miftah-1bac.workers.dev (Worker `miftah`, base D1 `miftah`, région Europe de l'Est).
- Les fichiers de `public/` sont servis directement par Cloudflare (en-têtes de sécurité dans `public/_headers`) ;
  le Worker ne reçoit que `/api/*` : `worker/ai.mjs` (même code IA que `server.js`, crédits du jour dans la table `ai_usage`)
  et l'API des comptes.
- Réglages publics dans `wrangler.toml` (`[vars]` : `AI_PROVIDER`, limites, `GOOGLE_CLIENT_ID`).
  Secrets à entrer soi-même : `npx wrangler secret put ADMIN_EMAILS`, `GEMINI_API_KEY`, `GROQ_API_KEY`.
- Mettre à jour : `npx wrangler deploy`. Après un changement de `schema.sql` :
  `npx wrangler d1 execute miftah --remote --file server/api/schema.sql`.
- Plan gratuit : le temps de calcul par requête est court ; le chiffrement des mots de passe y passe (testé), à surveiller
  dans Workers › miftah › Observability si des connexions échouent.
- Plus tard : un nom de domaine à soi permet les règles de pare-feu et de limitation de Cloudflare, et Turnstile sur l'inscription.

## Vie privée (élèves mineurs)

- On garde le minimum : e-mail, prénom, rôle, et la progression. La photo reste sur le téléphone.
- Le professeur et l'admin voient des chiffres (chapitres, examens, mots, rédactions), jamais les notes ni les discussions.
- L'élève peut supprimer son compte à tout moment (`DELETE /api/me`).
- Avant d'ouvrir les comptes au public au Maroc : déclaration à la CNDP (loi 09-08), et mettre à jour `#/confidentialite`.
