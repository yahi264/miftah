# Miftah · مفتاح

Plateforme pour réussir l'examen régional de français de 1re année Bac (Maroc).

## Lancer la plateforme

Il faut Node.js 18 ou plus récent.

```
npm start
```

Puis ouvre http://localhost:3000 dans le navigateur (ou sur ton téléphone, s'il est sur le même Wi-Fi :
http://ADRESSE-IP-DU-PC:3000).

## Contenu

| Œuvre | État |
|---|---|
| La Boîte à merveilles | 12 chapitres, quiz, questions d'examen, examens blancs |
| Le Dernier Jour d'un condamné | page prête, contenu à venir |
| Antigone | page prête, contenu à venir |

## Intelligence artificielle

Sans IA, les réponses sont vérifiées hors ligne (idées clés, forme, méthode).
Pour brancher une IA plus tard : voir `server/ai.js` et `.env.example`.

## Voix naturelle (Google)

La lecture des chapitres utilise une voix enregistrée une seule fois avec Google Cloud Text-to-Speech.
Sans enregistrement, c'est la voix du téléphone qui lit (parfois une voix « robot »).

1. Sur https://console.cloud.google.com : crée un projet et relie-le à un compte de facturation
   (Google le demande même si l'usage reste dans l'offre gratuite).
2. Active l'API **Cloud Text-to-Speech**.
3. *API et services → Identifiants → Créer des identifiants → Clé API*. Restreins la clé à l'API
   Cloud Text-to-Speech.
4. Copie `.env.example` en `.env` (s'il n'existe pas) et colle la clé : `GOOGLE_TTS_API_KEY=...`
5. Vérifie ce qui sera envoyé, sans appel à Google :

   ```
   npm run audio -- --dry
   ```

6. Enregistre (environ 25 000 caractères, français et arabe) :

   ```
   npm run audio
   ```

   Les fichiers vont dans `public/audio/boite/`. Relance la même commande après une modification
   d'un récit : seuls les paragraphes modifiés sont renvoyés à Google.
7. Change `VERSION` dans `public/sw.js` pour que les téléphones téléchargent les nouveaux fichiers.

La clé reste sur ton ordinateur : le site ne l'utilise jamais. Autres options : `--voices` (liste des voix),
`--only=1,2` (certains chapitres), `--lang=fr`, `--force` (tout réenregistrer).
