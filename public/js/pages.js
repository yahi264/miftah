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
    '<a href="' + reportUrl(path, title) + '" target="_blank" rel="noopener">' + icon('alert') + ' Signaler une erreur</a>' +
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
        para('Chaque page a un lien <strong>« Signaler une erreur »</strong> en bas. Tu peux aussi écrire sur <a href="' + REPO + '/issues" target="_blank" rel="noopener">la page du projet</a>. Ce message est public : n’y mets ni ton nom complet, ni ton numéro, ni ton adresse.',
          'في أسفل كل صفحة رابط «الإبلاغ عن خطأ». هذه الرسالة علنية: لا تكتب فيها اسمك الكامل أو رقمك أو عنوانك.') +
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
        '<p class="muted">En bref : pas de compte, pas de publicité, pas de pisteur. Ta progression reste sur ton téléphone.</p>' +
        (showAr() ? '<p class="ar-block" lang="ar" dir="rtl">باختصار: لا حساب، لا إشهار، لا تتبع. تقدمك يبقى على هاتفك.</p>' : '') + '</div>',
      '<div class="card legal">' +
        '<h2>Ce qui reste sur ton téléphone</h2>' +
        para('Ton profil (prénom, avatar ou photo, région, lycée, objectif), tes chapitres lus, tes notes, tes réponses, tes mots et tes résultats sont enregistrés <strong>seulement dans ce navigateur</strong> (stockage local). Miftah n’a pas de serveur de comptes : personne d’autre ne les voit. Si tu changes de téléphone ou effaces les données du navigateur, ils sont perdus, sauf si tu as fait une sauvegarde (Réglages › Sauvegarde).',
          'ملفك الشخصي وفصولك المقروءة وملاحظاتك وأجوبتك ونتائجك محفوظة فقط في هذا المتصفح. لا أحد غيرك يراها. إذا غيرت هاتفك أو مسحت بيانات المتصفح ستضيع، إلا إذا حفظت نسخة احتياطية.') +
        '<h2>Ce qui est envoyé quand tu demandes une correction</h2>' +
        para('Quand tu appuies sur « Corriger », « Envoyer » (prof IA) ou que tu prends en photo ta copie, <strong>ta réponse, ta question ou la photo de ta copie</strong> est envoyée au serveur de Miftah, qui la transmet à un service d’intelligence artificielle (par exemple Google Gemini ou Groq) pour la corriger. Ton prénom, ton nom et ta photo de profil ne sont <strong>jamais</strong> envoyés. N’écris pas d’informations personnelles dans tes réponses.',
          'عندما تطلب تصحيحا أو تسأل الأستاذ الذكي أو تصور ورقتك، يُرسل جوابك أو سؤالك أو صورة ورقتك إلى خادم مفتاح ثم إلى خدمة ذكاء اصطناعي لتصحيحه. اسمك وصورة ملفك لا تُرسل أبدا. لا تكتب معلومات شخصية في أجوبتك.') +
        '<h2>La limite d’utilisation de l’IA</h2>' +
        para('Pour que l’IA reste gratuite pour tous, chaque téléphone a un nombre de corrections par jour. Le serveur compte les demandes avec un <strong>numéro au hasard</strong> créé par ton téléphone (il ne dit pas qui tu es) et l’adresse IP. Ces compteurs sont remis à zéro chaque jour.') +
        '<h2>Le site</h2>' +
        para('Le site est hébergé par GitHub Pages, qui peut garder des journaux techniques (adresse IP, page demandée) pour sa sécurité. Miftah n’utilise ni publicité, ni cookies de suivi, ni outil de statistiques.') +
        '<h2>Effacer tes données</h2>' +
        para('Dans <a href="#/reglages">Réglages</a>, le bouton « Effacer ma progression et mes notes » supprime tout ce que Miftah a enregistré sur ce téléphone.',
          'في الإعدادات، زر «مسح تقدمي وملاحظاتي» يحذف كل ما حفظه مفتاح على هذا الهاتف.') +
        '<h2>Tu as moins de 18 ans ?</h2>' +
        para('Tu peux utiliser Miftah sans compte et sans donner ton nom. Parles-en à tes parents si tu as un doute, et ne partage jamais tes informations personnelles dans un message public.',
          'يمكنك استعمال مفتاح دون حساب ودون ذكر اسمك. تحدث مع والديك إن كان لديك شك، ولا تشارك أبدا معلوماتك الشخصية في رسالة علنية.') +
        '<h2>Contact</h2>' +
        para('Une question sur tes données ? Écris sur <a href="' + REPO + '/issues" target="_blank" rel="noopener">la page du projet</a>, sans y mettre d’informations personnelles.') +
      '</div>'
    ])
  };
}
