// Runs before the page is drawn so dark mode never flashes white. Theme: settings.theme = light | dark | auto.
(function () {
  var t = 'auto';
  try { var s = JSON.parse(localStorage.getItem('miftah:v1') || '{}').settings; if (s && s.theme) t = s.theme; } catch (e) {}
  var dark = t === 'dark' || (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
})();
