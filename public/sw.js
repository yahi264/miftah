// Offline support: the site keeps working without internet once visited.
// Network first (so updates show), cache as fallback. Change VERSION when files are added.
// FILES is the core of the app, saved at install. The content of each work (chapters, exams: data/load.js) is saved
// the first time the student opens that work, by the fetch handler below, so a first visit downloads only one work.
const VERSION = 'miftah-v49';
const FILES = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'og.jpg',
  'js/app.js', 'js/store.js', 'js/ui.js', 'js/ai.js', 'js/feedback.js', 'js/art.js', 'js/icons.js', 'js/progress.js', 'js/wordgame.js',
  'js/reader.js', 'js/sentences.js', 'js/writing.js', 'js/writeguide.js', 'js/data/write-types.js', 'js/report.js', 'js/live.js', 'js/booknav.js', 'js/theme-boot.js', 'js/coach.js',
  'js/profile.js', 'js/avatar-maker.js', 'js/pages.js', 'js/api.js', 'js/sync.js', 'js/account.js', 'js/auth.js', 'js/session.js', 'js/liveroom.js', 'js/assistant.js', 'js/notifs.js', 'js/charmap.js', 'js/revsheet.js', 'js/design.js', 'js/xray.js', 'js/progmap.js', 'js/atelier.js', 'js/darija.js', 'js/prouve.js', 'js/devoir.js', 'js/games.js', 'js/study.js', 'js/mylessons.js', 'js/data/figures-jeu.js', 'js/estimate.js', 'js/lessonopen.js', 'js/data/arguments.js', 'js/data/calques.js', 'js/data/lessons-deep-a.js', 'js/data/lessons-deep-b.js', 'js/duels.js', 'js/push.js', 'js/teach.js', 'js/admin.js',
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

// ---------------------------------------------------------------- evening reminder (server/api/push.mjs, js/push.js)
self.addEventListener('push', function (e) {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Miftah', {
    body: d.body || '', icon: 'icons/icon-192.png', tag: d.tag || 'miftah', lang: 'fr',
    data: { url: typeof d.url === 'string' && d.url.charAt(0) === '#' ? d.url : '#/' }
  }));
});

// a tap opens Miftah on the page the message speaks of (an open tab is reused)
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  const url = new URL('./' + ((e.notification.data && e.notification.data.url) || '#/'), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) {
        return c.focus().then(function (w) { return w && 'navigate' in w ? w.navigate(url) : null; }).catch(function () { return self.clients.openWindow(url); });
      }
    }
    return self.clients.openWindow(url);
  }));
});

// the browser renewed the subscription: give the new one to the server (same hour)
self.addEventListener('pushsubscriptionchange', function (e) {
  const old = e.oldSubscription;
  const key = old && old.options && old.options.applicationServerKey;
  if (!key) return;
  e.waitUntil((e.newSubscription ? Promise.resolve(e.newSubscription) : self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }))
    .then(function (sub) {
      return fetch('api/push/sub', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Miftah': '1' },
        body: JSON.stringify({ sub: sub.toJSON(), old: old.endpoint }) });
    }).catch(function () {}));
});
