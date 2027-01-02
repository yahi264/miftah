// About, privacy and contact pages (#/a-propos, #/confidentialite), and the « Signaler une erreur » link.
// Many students are minors: the privacy page says plainly what stays on the phone and what is sent, and to whom.

import { view, section, showAr } from './ui.js';
import { icon } from './icons.js';

const REPO = 'https://github.com/yahi264/miftah';

// A new GitHub issue with the page already filled in. Only the page address and its title go in the link,
// never anything the student typed.
export function reportUrl(path, title) {
  const t = 'Erreur : ' + (title || 'page ' + path);
  const body = 'Page : #' + path + '\n\nCe qui est faux :\n\n\nLa bonne version (si tu la connais) :\n\n\n' +
    '(N’écris pas ton nom, ton téléphone ni ton adresse ici : ce message est public.)';
  return REPO + '/issues/new?title=' + encodeURIComponent(t) + '&body=' + encodeURIComponent(body);
}

// the small line at the bottom of every page
export function pageFoot(path, title) {
  return '<footer class="page-foot">' +
    '<button type="button" class="pf-report" data-fb>' + icon('megaphone') + ' Signaler un problème · Proposer une idée</button>' +
    '<a href="#/a-propos">À propos</a><a href="#/confidentialite">Confidentialité</a></footer>';
}

function para(fr, ar) {
  return '<p>' + fr + '</p>' + (ar && showAr() ? '<p class="ar-block" lang="ar" dir="rtl">' + ar + '</p>' : '');
}

export function aboutView() {
  return {
    title: 'À propos',
    html: view([
      '<div class="card page-head"><span class="kicker">' + icon('key') + ' Miftah · مفتاح</span><h1>À propos</h1>' +
        '<p class="muted">Une plateforme gratuite pour réussir l’examen régional de français de 1<sup>re</sup> année Bac.</p></div>',
      '<div class="card legal">' +
        '<h2>Ce que tu trouves ici</h2>' +
        para('Les trois œuvres du programme : <strong>La Boîte à merveilles</strong> (Ahmed Sefrioui), <strong>Le Dernier Jour d’un condamné</strong> (Victor Hugo) et <strong>Antigone</strong> (Jean Anouilh), expliquées chapitre par chapitre ou partie par partie, avec des quiz, du vocabulaire, des cours, des examens régionaux réels et des examens blancs corrigés.',
          'المؤلفات الثلاث المقررة مشروحة فصلا بفصل، مع أسئلة ومفردات ودروس وامتحانات جهوية حقيقية وامتحانات تجريبية مصححة.') +
        '<h2>Les textes des œuvres</h2>' +
        para('<em>Le Dernier Jour d’un condamné</em> (1829) est dans le domaine public : son texte intégral est donné. <em>La Boîte à merveilles</em> et <em>Antigone</em> sont protégées par le droit d’auteur : Miftah n’en reproduit pas le texte. Les résumés, récits et explications sont écrits pour Miftah. Lis l’œuvre dans ton livre.',
          'رواية «اليوم الأخير لمحكوم بالإعدام» ملك عام، لذلك نضع نصها الكامل. أما «صندوق العجائب» و«أنتيغون» فمحميتان بحقوق المؤلف: لا ننقل نصهما، والملخصات والشروح مكتوبة خصيصا لمفتاح.') +
        '<h2>Les examens réels</h2>' +
        para('Les questions, le barème et les sujets d’écriture des examens régionaux viennent des sujets officiels (la source est indiquée sur chaque examen). Les corrigés sont rédigés par Miftah à partir des éléments de réponse officiels.') +
        '<h2>Une erreur ?</h2>' +
        para('Chaque page a un bouton <strong>« Signaler un problème · Proposer une idée »</strong> en bas (il est aussi dans le menu de ton image). Ton message arrive directement à l’équipe de Miftah, avec l’adresse de la page ; la réponse s’affiche dans « Mon compte ». N’y mets ni ton numéro, ni ton adresse. <button type="button" class="link-btn" data-fb>Écrire à l’équipe ›</button>',
          'في أسفل كل صفحة زر «الإبلاغ عن مشكل · اقتراح فكرة». تصل رسالتك مباشرة إلى فريق مفتاح، ويظهر الجواب في «حسابي». لا تكتب فيها رقمك أو عنوانك.') +
      '</div>',
      '<p class="center"><a class="btn btn-ghost" href="#/confidentialite">' + icon('shield') + ' Confidentialité</a></p>'
    ])
  };
}

export function privacyView() {
  return {
    title: 'Confidentialité',
    html: view([
      '<div class="card page-head"><span class="kicker">' + icon('shield') + ' Tes données</span><h1>Confidentialité</h1>' +
        '<p class="muted">En bref : un compte pour garder ta progression, le moins de données possible, pas de publicité, pas de pisteur.</p>' +
        (showAr() ? '<p class="ar-block" lang="ar" dir="rtl">باختصار: حساب لحفظ تقدمك، بأقل قدر من المعطيات، بدون إشهار وبدون تتبع.</p>' : '') + '</div>',
      '<div class="card legal">' +
        '<h2>Ton compte</h2>' +
        para('Pour utiliser Miftah, tu crées un compte avec ton e-mail ou avec Google. Le serveur de Miftah garde : ton e-mail, ton prénom et ton nom, ton mot de passe <strong>chiffré</strong> (personne ne peut le lire), ton rôle (élève ou professeur), et pour un élève ta région, ta ville, ton lycée et ta filière. Il garde aussi une copie de ta progression (chapitres lus, résultats, mots, rédactions) pour la retrouver sur un autre appareil, et l’heure et la manière de chaque connexion (sans adresse IP).',
          'لاستعمال مفتاح تنشئ حسابا ببريدك الإلكتروني أو بغوغل. يحفظ الخادم: بريدك، اسمك ونسبك، كلمة سرك مشفرة، دورك، وبالنسبة للتلميذ جهتك ومدينتك وثانويتك وشعبتك، ونسخة من تقدمك، ووقت كل دخول دون عنوان IP.') +
        '<h2>Qui voit quoi</h2>' +
        para('<strong>Ton professeur</strong> (si tu rejoins sa classe) voit ton nom, ton lycée, ta ville et ton travail sur Miftah (chapitres, scores), jamais tes notes personnelles ni tes discussions avec le prof IA. <strong>L’administrateur</strong> de Miftah voit les mêmes informations pour aider et corriger les erreurs. Pendant un <strong>cours en direct</strong>, le professeur voit ton nom complet et ton lycée à côté de chaque commentaire ; les autres élèves voient seulement ton prénom et l’initiale de ton nom.',
          'أستاذك يرى اسمك وثانويتك ومدينتك وعملك على مفتاح، لا ملاحظاتك الشخصية. أثناء الحصة المباشرة يرى الأستاذ اسمك الكامل وثانويتك بجانب كل تعليق، والتلاميذ الآخرون يرون اسمك الشخصي والحرف الأول من نسبك فقط.') +
        '<h2>Ce qui reste sur ton téléphone</h2>' +
        para('Ta photo de profil reste <strong>seulement sur ton téléphone</strong> : elle n’est jamais envoyée au serveur. Tes notes et ta progression sont d’abord enregistrées dans ce navigateur, puis copiées dans ton compte.',
          'صورة ملفك تبقى فقط على هاتفك ولا تُرسل أبدا إلى الخادم.') +
        '<h2>Tes messages à l’équipe</h2>' +
        para('Quand tu utilises « Signaler un problème · Proposer une idée », le serveur garde ton message, l’adresse de la page, le type d’appareil et la largeur de l’écran (pas d’adresse IP), et ton compte pour pouvoir te répondre. Une copie peut être envoyée par e-mail à l’équipe de Miftah.',
          'عندما تستعمل زر «الإبلاغ عن مشكل»، يحفظ الخادم رسالتك وعنوان الصفحة ونوع الجهاز، وحسابك لكي نجيبك.') +
        '<h2>Déconnexion</h2>' +
        para('Tu peux te déconnecter à tout moment (menu de ton image en haut, ou « Se déconnecter »). Pour te protéger sur un téléphone partagé, Miftah te déconnecte aussi tout seul après <strong>40 minutes sans action</strong>.',
          'يمكنك تسجيل الخروج في أي وقت، ومفتاح يسجل خروجك تلقائيا بعد 40 دقيقة دون نشاط.') +
        '<h2>Ce qui est envoyé quand tu demandes une correction</h2>' +
        para('Quand tu appuies sur « Corriger », « Envoyer » (prof IA) ou que tu prends en photo ta copie, <strong>ta réponse, ta question ou la photo de ta copie</strong> est envoyée au serveur de Miftah, qui la transmet à un service d’intelligence artificielle (par exemple Google Gemini ou Groq) pour la corriger. Ton prénom, ton nom et ta photo de profil ne sont <strong>jamais</strong> envoyés. N’écris pas d’informations personnelles dans tes réponses.',
          'عندما تطلب تصحيحا أو تسأل الأستاذ الذكي أو تصور ورقتك، يُرسل جوابك أو سؤالك أو صورة ورقتك إلى خادم مفتاح ثم إلى خدمة ذكاء اصطناعي لتصحيحه. اسمك وصورة ملفك لا تُرسل أبدا. لا تكتب معلومات شخصية في أجوبتك.') +
        '<h2>La limite d’utilisation de l’IA</h2>' +
        para('Pour que l’IA reste gratuite pour tous, chaque téléphone a un nombre de corrections par jour. Le serveur compte les demandes avec un <strong>numéro au hasard</strong> créé par ton téléphone (il ne dit pas qui tu es) et l’adresse IP. Ces compteurs sont remis à zéro chaque jour.') +
        '<h2>Le site</h2>' +
        para('Le site est hébergé par Cloudflare, qui peut garder des journaux techniques (adresse IP, page demandée) pour sa sécurité. Miftah utilise un seul cookie, nécessaire pour rester connecté. Pas de publicité, pas de cookie de suivi, pas d’outil de statistiques.') +
        '<h2>Effacer tes données</h2>' +
        para('Dans <a href="#/compte">Mon compte</a>, « Supprimer mon compte » efface ton compte et tout ce que le serveur garde sur toi (progression, connexions, commentaires). Dans <a href="#/reglages">Réglages</a>, « Effacer ma progression et mes notes » efface ce téléphone.',
          'في «حسابي»، زر «حذف حسابي» يمحو حسابك وكل ما يحفظه الخادم عنك. وفي الإعدادات يمكنك مسح ما على هذا الهاتف.') +
        '<h2>Tu as moins de 18 ans ?</h2>' +
        para('Demande l’accord de tes parents avant de créer ton compte. N’écris jamais ton téléphone, ton adresse ou d’autres informations personnelles dans un commentaire ou une réponse.',
          'اطلب موافقة والديك قبل إنشاء حسابك. لا تكتب أبدا رقم هاتفك أو عنوانك أو معلومات شخصية في تعليق أو جواب.') +
        '<h2>Contact</h2>' +
        para('Une question sur tes données ? <button type="button" class="link-btn" data-fb="autre">Écris à l’équipe de Miftah</button>, sans y mettre d’informations personnelles.') +
      '</div>'
    ])
  };
}
