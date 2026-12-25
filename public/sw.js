// Offline support: the site keeps working without internet once visited.
// Network first (so updates show), cache as fallback. Change VERSION when files are added.
const VERSION = 'miftah-v21';
const FILES = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg',
  'js/app.js', 'js/store.js', 'js/ui.js', 'js/ai.js', 'js/feedback.js', 'js/art.js', 'js/icons.js', 'js/progress.js', 'js/wordgame.js',
  'js/data/lessons.js', 'js/data/boite-details.js', 'js/data/boite-recit-a.js', 'js/data/boite-recit-b.js', 'js/reader.js', 'js/sentences.js', 'js/writing.js', 'js/live.js', 'js/booknav.js', 'js/theme-boot.js', 'js/coach.js',
  'js/profile.js', 'js/avatar-maker.js', 'icons/icon-192.png', 'icons/icon-512.png', 'js/data/live.js',
  'js/data/books.js', 'js/data/boite-chapters-a.js', 'js/data/boite-chapters-b.js', 'js/data/exams.js', 'js/data/exams-reels.js', 'js/data/exams-blancs-b.js', 'js/data/method.js',
  'js/data/dernier-chapters-a.js', 'js/data/dernier-chapters-b.js', 'js/data/dernier-chapters-c.js', 'js/data/dernier-texte.js', 'js/data/exams-dernier.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.indexOf('/api/') === 0) return;
  // the audio player asks for byte ranges: those go to the network; offline, the whole file saved by the
  // reader's warm-up download is served instead
  if (req.headers.get('range')) {
    e.respondWith(fetch(req).catch(function () {
      return caches.match(url.pathname.replace(/^\//, ''), { ignoreSearch: true }).then(function (hit) { return hit || caches.match(req.url); });
    }));
    return;
  }
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('index.html'); });
    })
  );
});
