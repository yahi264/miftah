// Offline support: the site keeps working without internet once visited.
// Network first (so updates show), cache as fallback. Change VERSION when files are added.
// FILES is the core of the app, saved at install. The content of each work (chapters, exams: data/load.js) is saved
// the first time the student opens that work, by the fetch handler below, so a first visit downloads only one work.
const VERSION = 'miftah-v33';
const FILES = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'og.jpg',
  'js/app.js', 'js/store.js', 'js/ui.js', 'js/ai.js', 'js/feedback.js', 'js/art.js', 'js/icons.js', 'js/progress.js', 'js/wordgame.js',
  'js/reader.js', 'js/sentences.js', 'js/writing.js', 'js/live.js', 'js/booknav.js', 'js/theme-boot.js', 'js/coach.js',
  'js/profile.js', 'js/avatar-maker.js', 'js/pages.js', 'js/api.js', 'js/sync.js', 'js/account.js', 'js/auth.js', 'js/session.js', 'js/liveroom.js', 'js/assistant.js', 'js/notifs.js', 'js/charmap.js', 'js/revsheet.js', 'js/duels.js', 'js/teach.js', 'js/admin.js',
  'js/data/books.js', 'js/data/index.js', 'js/data/load.js', 'js/data/exams.js', 'js/data/lessons.js', 'js/data/method.js', 'js/data/live.js', 'js/data/memo-tips.js', 'js/data/lessons-plus.js'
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
