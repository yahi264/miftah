// Small rendering helpers shared by all views.
import { settings, setSetting } from './store.js';
import { icon, hasIcon } from './icons.js';

// Escape anything typed by the student before putting it in the page.
export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

export function showAr() { return !!settings().translation; }

// Language of the AI teacher's answers (settings.aiLang): French, Arabic or darija. Only a student who studies with the
// Arabic translation gets the choice; everyone else gets French.
export function aiLang() {
  if (!showAr()) return 'fr';
  const l = settings().aiLang;
  return l === 'ar' || l === 'darija' ? l : 'fr';
}
export function aiLangPick() {
  if (!showAr()) return '';
  const cur = aiLang();
  return '<div class="ai-lang" role="group" aria-label="Langue des réponses">' + [['fr', 'Français'], ['ar', 'العربية'], ['darija', 'Darija']].map(function (l) {
    return '<button type="button" data-ailang="' + l[0] + '" aria-pressed="' + (cur === l[0]) + '"' + (l[0] === 'ar' ? ' lang="ar"' : '') + '>' + l[1] + '</button>';
  }).join('') + '</div>';
}
if (typeof document !== 'undefined') {
  document.addEventListener('click', function (ev) {
    const b = ev.target.closest && ev.target.closest('[data-ailang]');
    if (!b) return;
    const l = b.getAttribute('data-ailang');
    setSetting('aiLang', l);
    const all = document.querySelectorAll('[data-ailang]');
    for (let i = 0; i < all.length; i++) all[i].setAttribute('aria-pressed', all[i].getAttribute('data-ailang') === l);
    toast(l === 'ar' ? 'سيجيبك الأستاذ بالعربية.' : l === 'darija' ? 'الأستاذ غادي يجاوبك بالدارجة.' : 'Le prof te répondra en français.');
  });
}

// French paragraph(s) + Arabic translation underneath when the student turned it on.
// Content strings come from our own data files (trusted, may contain <strong>).
export function bi(fr, ar, opts) {
  const o = opts || {};
  const frHtml = [].concat(fr || []).map(function (p) { return '<p>' + p + '</p>'; }).join('');
  if (!ar || !showAr()) return frHtml;
  const arHtml = [].concat(ar).map(function (p) { return p; }).join('<br><br>');
  return frHtml + '<div class="ar" dir="rtl" lang="ar">' +
    (o.label === false ? '' : '<span class="tr-label">الترجمة والشرح</span>') + arHtml + '</div>';
}

export function arInline(text) {
  return text ? ' <span class="ar-inline" lang="ar" dir="rtl">' + text + '</span>' : '';
}

export function section(id, ico, title, sub) {
  return '<div class="section" id="' + id + '"><h2 class="section-title"><span class="ico" aria-hidden="true">' + (hasIcon(ico) ? icon(ico) : ico) +
    '</span>' + title + '</h2>' + (sub ? '<p class="section-sub">' + sub + '</p>' : '') + '</div>';
}

// Stagger the entrance animation of the top-level blocks of a view.
export function view(blocks) {
  return '<div class="view">' + blocks.filter(Boolean).map(function (b, i) {
    const v = '--i:' + Math.min(i, 12) + ';';
    // keep a block's own inline style (a second style attribute would be ignored)
    if (/^<\w+[^>]*\sstyle="/.test(b)) return b.replace(/^(<\w+[^>]*\sstyle=")/, '$1' + v);
    return b.replace(/^<(\w+)/, '<$1 style="' + v + '"');
  }).join('') + '</div>';
}

export function progressBar(done, total, color) {
  const pct = total ? Math.round(done / total * 100) : 0;
  return '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct +
    '"><span data-w="' + pct + '"' + (color ? ' style="background:' + color + '"' : '') + '></span></div>';
}

// Animate progress bars after render (width transition).
export function animateBars(root) {
  const bars = root.querySelectorAll('.progress > span[data-w]');
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      for (let i = 0; i < bars.length; i++) bars[i].style.width = bars[i].getAttribute('data-w') + '%';
    });
  });
}

let toastTimer = null;
export function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
}

export const BOX_ART =
  '<svg class="box-art" viewBox="0 0 120 110" aria-hidden="true">' +
  '<g class="body">' +
  '<rect x="18" y="52" width="84" height="48" rx="6" fill="#e9a23b"/>' +
  '<rect x="18" y="52" width="84" height="12" fill="#d98e22"/>' +
  '<rect x="54" y="60" width="12" height="14" rx="3" fill="#fff3d6"/>' +
  '<g class="lid"><rect x="14" y="40" width="92" height="14" rx="5" fill="#d9643a"/></g>' +
  '</g>' +
  '<path class="spark" d="M30 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/>' +
  '<path class="spark" d="M92 10l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fde7b5"/>' +
  '<path class="spark" d="M64 22l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fff"/>' +
  '</svg>';

// ---------------------------------------------------------------- dialogs and the phone's back button
// An open dialog adds one step to the history: the back button then closes the dialog and the student stays on the page.
let dlgClose = null, dlgPushed = false;
export function dialogOpen(closeFn) {
  dlgClose = closeFn;
  if (!dlgPushed) { try { history.pushState({ dlg: 1 }, '', location.href); dlgPushed = true; } catch (e) { /* very old browser */ } }
}
// called when the dialog closes by itself (button, Escape, done): take back the step it added
export function dialogDone() {
  dlgClose = null;
  if (dlgPushed) { dlgPushed = false; if (history.state && history.state.dlg) history.back(); }
}
// a link inside an open dialog: replace the dialog's history step with the new page (going back first would cancel the link)
export function dialogGo(href) {
  dlgClose = null;
  if (dlgPushed) { dlgPushed = false; location.replace(href); } else location.hash = href;
}
// the page changed while a dialog was open: forget it without going back
export function dialogForget() { dlgClose = null; dlgPushed = false; }
window.addEventListener('popstate', function () {
  if (!dlgPushed || (history.state && history.state.dlg)) return;
  dlgPushed = false;
  const f = dlgClose; dlgClose = null;
  if (f) f();
});
// the page changed some other way while a dialog was open: never leave it on top of another page
window.addEventListener('hashchange', function () {
  if (!dlgClose) return;
  const f = dlgClose; dlgClose = null; dlgPushed = false;
  f();
});

// ---------------------------------------------------------------- open a photo chosen by the student
// The file is shown straight from the phone's memory (blob URL): a 12-megapixel photo is not turned into a huge text first,
// which old phones cannot hold. Very old browsers fall back to FileReader.
export function loadImage(file) {
  return new Promise(function (resolve, reject) {
    const img = new Image();
    let url = null;
    img.onload = function () { if (url) URL.revokeObjectURL(url); resolve(img); };
    img.onerror = function () { if (url) URL.revokeObjectURL(url); reject(new Error('image')); };
    if (window.URL && URL.createObjectURL) { url = URL.createObjectURL(file); img.src = url; return; }
    const fr = new FileReader();
    fr.onload = function () { img.src = String(fr.result); };
    fr.onerror = function () { reject(new Error('file')); };
    fr.readAsDataURL(file);
  });
}
