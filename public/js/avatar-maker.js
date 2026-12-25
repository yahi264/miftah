// The student's picture: an avatar built part by part, or their own photo (cropped in a circle, kept on this phone only).
// Used by the sign-up (#/inscription, step 2) and the edit form (#/profil/modifier). d = { avatar, pic: 'avatar'|'photo', photo }.
import { studentAvatar, AV_PARTS, AV_SKINS, AV_BGS, AV_FABRIC, AV_STYLES, hairColors, normAvatar, randomAvatar, fromPreset } from './art.js';
import { icon } from './icons.js';
import { esc, toast, showAr, dialogOpen, dialogDone, loadImage } from './ui.js';

// a photo is only ever a small JPEG made by the crop below
export function validPhoto(s) {
  return typeof s === 'string' && s.length < 200000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(s);
}
// the student's picture anywhere on the site
export function picture(p, cls) {
  if (p && p.pic === 'photo' && validPhoto(p.photo)) return '<img class="avatar st-av st-photo' + (cls ? ' ' + cls : '') + '" src="' + p.photo + '" alt="">';
  return studentAvatar(p ? p.avatar : null, cls);
}

const TABS = [['modeles', 'Modèles'], ['peau', 'Peau'], ['cheveux', 'Cheveux'], ['visage', 'Visage'], ['details', 'Détails'], ['habits', 'Vêtements'], ['fond', 'Fond']];
let tab = 'modeles';

function opt(a, k, v, label, crop) {
  const b = Object.assign({}, a); b[k] = v;
  if (k === 'hair') fixHair(b);
  const on = String(a[k]) === String(v);
  return '<button type="button" class="av-opt' + (on ? ' on' : '') + '" data-action="av-set" data-k="' + k + '" data-v="' + v + '" aria-pressed="' + on + '" title="' + esc(label) + '">' +
    studentAvatar(b, '', crop) + '<small>' + esc(label) + '</small></button>';
}
function swatches(a, k, list, label) {
  return '<div class="av-group"><span class="av-gl">' + label + '</span><div class="av-sws">' + list.map(function (c, i) {
    const on = a[k] === i;
    return '<button type="button" class="av-sw' + (on ? ' on' : '') + '" style="background:' + c + '" data-action="av-set" data-k="' + k + '" data-v="' + i + '" aria-pressed="' + on + '" aria-label="' + label + ' ' + (i + 1) + '"></button>';
  }).join('') + '</div></div>';
}
function group(a, k, label, crop, filter) {
  return '<div class="av-group"><span class="av-gl">' + label + '</span><div class="av-opts">' +
    AV_PARTS[k].filter(filter || function () { return true; }).map(function (o) { return opt(a, k, o[0], o[1], crop); }).join('') + '</div></div>';
}
// hijab: no cap or headphones on top, colours are fabrics
function fixHair(a) {
  if (a.hc >= hairColors(a).length) a.hc = 0;
  if (a.hair === 'hijab' && (a.acc === 'casquette' || a.acc === 'casque')) a.acc = 'aucun';
}

function panel(a) {
  if (tab === 'modeles') {
    return '<p class="small muted av-hint">Choisis un modèle de départ, puis change ce que tu veux dans les autres onglets.</p><div class="av-opts">' +
      AV_STYLES.map(function (s, i) {
        const b = Object.assign(fromPreset(s, 0, 0), { sk: a.sk, bg: a.bg });
        return '<button type="button" class="av-opt" data-action="av-preset" data-v="' + s + '" title="Modèle ' + (i + 1) + '">' + studentAvatar(b) + '<small>Modèle ' + (i + 1) + '</small></button>';
      }).join('') + '</div>';
  }
  if (tab === 'peau') return swatches(a, 'sk', AV_SKINS, 'Couleur de peau');
  if (tab === 'cheveux') return group(a, 'hair', 'Coiffure') + swatches(a, 'hc', hairColors(a), a.hair === 'hijab' ? 'Couleur du hijab' : 'Couleur des cheveux');
  if (tab === 'visage') return group(a, 'eyes', 'Yeux', true) + group(a, 'brows', 'Sourcils', true) + group(a, 'mouth', 'Bouche', true);
  if (tab === 'details') {
    return group(a, 'acc', 'Accessoires', true, function (o) { return a.hair !== 'hijab' || (o[0] !== 'casquette' && o[0] !== 'casque'); }) +
      (a.hair === 'hijab' ? '' : group(a, 'extra', 'Visage', true));
  }
  if (tab === 'habits') return group(a, 'top', 'Haut') + swatches(a, 'tc', AV_FABRIC, 'Couleur');
  return swatches(a, 'bg', AV_BGS, 'Couleur du fond');
}

export function makerHtml(d) {
  d.avatar = normAvatar(d.avatar);
  const photo = d.pic === 'photo';
  const mode = '<div class="av-mode" role="group" aria-label="Mon image">' +
    '<button type="button" class="' + (photo ? '' : 'on') + '" data-action="av-mode" data-v="avatar" aria-pressed="' + !photo + '">' + icon('sparkles') + 'Mon avatar</button>' +
    '<button type="button" class="' + (photo ? 'on' : '') + '" data-action="av-mode" data-v="photo" aria-pressed="' + photo + '">' + icon('camera') + 'Ma photo</button></div>';
  if (photo) {
    const has = validPhoto(d.photo);
    return '<div class="av-maker" id="av-maker">' + mode +
      '<div class="av-photo">' + (has ? '<img class="av-ph-img" src="' + d.photo + '" alt="Ma photo de profil">' :
        '<span class="av-ph-empty">' + icon('camera') + '</span>') +
      '<div class="av-ph-btns">' +
        '<button type="button" class="btn btn-gold" data-action="av-photo" data-src="camera">' + icon('camera') + (has ? 'Reprendre une photo' : 'Prendre une photo') + '</button>' +
        '<button type="button" class="btn" data-action="av-photo" data-src="gallery">' + icon('folder') + 'Choisir dans la galerie</button>' +
        (has && lastSrc ? '<button type="button" class="btn btn-ghost" data-action="av-recrop">' + icon('target') + 'Recadrer</button>' : '') +
        (has ? '<button type="button" class="btn btn-ghost" data-action="av-photo-del">' + icon('close') + 'Retirer la photo</button>' : '') +
      '</div></div>' +
      '<p class="small muted av-privacy">' + icon('lock') + ' Ta photo reste sur ce téléphone : elle n’est envoyée ni à l’IA, ni à personne. Tu peux revenir à ton avatar à tout moment.' +
        (showAr() ? '<span class="ar-inline" lang="ar" dir="rtl">صورتك تبقى على هاتفك فقط.</span>' : '') + '</p></div>';
  }
  return '<div class="av-maker" id="av-maker">' + mode +
    '<div class="av-top"><div class="av-prev">' + studentAvatar(d.avatar, 'av-big') + '</div>' +
      '<button type="button" class="btn btn-soft av-rand" data-action="av-random">' + icon('shuffle') + 'Au hasard</button></div>' +
    '<div class="av-tabs" role="tablist">' + TABS.map(function (t) {
      return '<button type="button" role="tab" class="' + (t[0] === tab ? 'on' : '') + '" aria-selected="' + (t[0] === tab) + '" data-action="av-tab" data-v="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>' +
    '<div class="av-panel">' + panel(d.avatar) + '</div></div>';
}

// the button that had the focus, described by its data attributes, so it gets the focus back after a redraw
function keyOf(el) {
  if (!el || !el.getAttribute) return '';
  const a = el.getAttribute('data-action');
  if (!a) return '';
  let s = '[data-action="' + a + '"]';
  ['data-k', 'data-v', 'data-src'].forEach(function (n) { const v = el.getAttribute(n); if (v !== null) s += '[' + n + '="' + v + '"]'; });
  return s;
}
function redraw(d, focusKey) {
  const box = document.getElementById('av-maker');
  if (!box) return;
  const y = window.pageYOffset;
  const tabs = box.querySelector('.av-tabs'), sx = tabs ? tabs.scrollLeft : 0;
  const act = document.activeElement;
  const key = focusKey !== undefined ? focusKey : (act && box.contains(act) ? keyOf(act) : '');
  box.outerHTML = makerHtml(d);
  const nb = document.getElementById('av-maker');
  const t2 = nb.querySelector('.av-tabs');
  if (t2) t2.scrollLeft = sx;
  if (key) {
    // same button if it still exists, else the first button of the maker (never lose the focus to the top of the page)
    const el = nb.querySelector(key) || nb.querySelector('.av-mode button.on');
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  }
  window.scrollTo(0, y);
}

// arrow keys move between the maker's tabs (like any tab list)
document.addEventListener('keydown', function (e) {
  const tab = e.target && e.target.closest ? e.target.closest('.av-tabs [role="tab"]') : null;
  if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
  e.preventDefault();
  const all = tab.parentNode.querySelectorAll('[role="tab"]');
  let i = 0;
  for (let k = 0; k < all.length; k++) if (all[k] === tab) i = k;
  const next = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
  next.click();
});

export function handleMakerAction(action, el, d) {
  if (action.indexOf('av-') !== 0) return false;
  if (!d) return true;
  const v = el.getAttribute('data-v');
  const box = document.getElementById('av-maker');
  const fk = box && box.contains(document.activeElement) ? keyOf(el) : '';
  if (action === 'av-mode') {
    d.pic = v === 'photo' ? 'photo' : 'avatar';
    redraw(d, fk);
    if (d.pic === 'photo' && !validPhoto(d.photo)) setTimeout(function () { const b = document.querySelector('[data-action="av-photo"][data-src="camera"]'); if (b) b.focus(); }, 50);
  } else if (action === 'av-tab') { tab = v; redraw(d, fk); }
  else if (action === 'av-set') {
    const k = el.getAttribute('data-k');
    d.avatar[k] = /^(sk|hc|tc|bg)$/.test(k) ? parseInt(v, 10) || 0 : v;
    if (k === 'hair') fixHair(d.avatar);
    d.avatar = normAvatar(d.avatar);
    redraw(d, fk);
  } else if (action === 'av-preset') { d.avatar = Object.assign(fromPreset(v, 0, 0), { sk: d.avatar.sk, bg: d.avatar.bg }); redraw(d, fk); }
  else if (action === 'av-random') { d.avatar = randomAvatar(); redraw(d, fk); }
  else if (action === 'av-photo') pickImage(el.getAttribute('data-src') === 'camera', d);
  else if (action === 'av-recrop') { if (lastSrc) openCrop(lastSrc, d); }
  else if (action === 'av-photo-del') { d.photo = ''; d.pic = 'avatar'; lastSrc = null; redraw(d, fk ? '[data-action="av-mode"][data-v="photo"]' : ''); toast('Photo retirée : ton avatar revient.'); }
  return true;
}

// ---------------------------------------------------------------- photo: pick, shrink, crop in a circle
let lastSrc = null; // the picked image, already shrunk (canvas), to crop again
function pickImage(camera, d) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  if (camera) inp.setAttribute('capture', 'user');
  inp.addEventListener('change', function () {
    const f = inp.files && inp.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type)) { toast('Choisis une image (photo).'); return; }
    loadImage(f).then(function (img) {
      // shrink once: old phones cannot move a 12-megapixel photo smoothly
      const max = 1024, sc = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      lastSrc = c;
      openCrop(c, d);
    }, function () { toast('Cette image ne s’ouvre pas. Essaie une autre photo.'); });
  });
  inp.click();
}

const VIEW = 280, OUT = 256;
// a quarter turn to the right (some old phones show camera photos lying on their side)
function rotated(src) {
  const c = document.createElement('canvas');
  c.width = src.height; c.height = src.width;
  const g = c.getContext('2d');
  g.translate(c.width, 0); g.rotate(Math.PI / 2); g.drawImage(src, 0, 0);
  return c;
}
function openCrop(src0, d) {
  let src = src0;
  removeCrop();
  const box = document.createElement('div');
  box.id = 'av-crop'; box.className = 'cm-modal av-crop';
  box.innerHTML = '<div class="cm-box" role="dialog" aria-modal="true" aria-labelledby="avc-t"><h2 id="avc-t">Cadre ta photo</h2>' +
    '<p class="small muted">Glisse la photo avec ton doigt, et zoome avec la barre.</p>' +
    '<canvas width="' + VIEW + '" height="' + VIEW + '" class="avc-canvas" aria-label="Aperçu du cadrage"></canvas>' +
    '<div class="avc-tools"><label class="avc-zoom">' + icon('search') + '<input type="range" min="1" max="3" step="0.01" value="1" aria-label="Zoom"></label>' +
      '<button type="button" class="icon-btn avc-rot" data-c="rot" aria-label="Tourner la photo" title="Tourner">' + icon('refresh') + '</button></div>' +
    '<p class="small muted avc-tip">Ta photo est couchée ? Touche ' + icon('refresh') + ' pour la tourner.</p>' +
    '<div class="pf-actions"><button type="button" class="btn btn-ghost" data-c="cancel">Annuler</button>' +
    '<button type="button" class="btn btn-gold" data-c="ok">' + icon('check') + 'Valider</button></div></div>';
  document.body.appendChild(box);
  document.body.classList.add('modal-open');
  dialogOpen(removeCrop); // the phone's back button closes it
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), range = box.querySelector('input');
  const st = { z: 1, x: 0, y: 0 };
  let base = Math.max(VIEW / src.width, VIEW / src.height);
  function clamp() {
    const s = base * st.z, mx = Math.max(0, (src.width * s - VIEW) / 2), my = Math.max(0, (src.height * s - VIEW) / 2);
    st.x = Math.max(-mx, Math.min(mx, st.x)); st.y = Math.max(-my, Math.min(my, st.y));
  }
  function paint(c, size) {
    const k = size / VIEW, s = base * st.z * k, w = src.width * s, h = src.height * s;
    c.fillStyle = '#fff'; c.fillRect(0, 0, size, size);
    c.drawImage(src, (size - w) / 2 + st.x * k, (size - h) / 2 + st.y * k, w, h);
  }
  function draw() {
    clamp(); paint(ctx, VIEW);
    ctx.save(); ctx.fillStyle = 'rgba(13,21,32,.55)'; ctx.beginPath();
    ctx.rect(0, 0, VIEW, VIEW); ctx.arc(VIEW / 2, VIEW / 2, VIEW / 2 - 6, 0, Math.PI * 2, true); ctx.fill('evenodd');
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(VIEW / 2, VIEW / 2, VIEW / 2 - 6, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  // drag with a finger or the mouse; the canvas may be shown smaller than 280px on a small phone
  let drag = null;
  cv.style.touchAction = 'none';
  function start(x, y) { drag = { x: x, y: y }; }
  function move(x, y) {
    if (!drag) return;
    const k = VIEW / (cv.getBoundingClientRect().width || VIEW);
    st.x += (x - drag.x) * k; st.y += (y - drag.y) * k;
    drag = { x: x, y: y }; draw();
  }
  function end() { drag = null; }
  if (window.PointerEvent) {
    cv.addEventListener('pointerdown', function (e) { start(e.clientX, e.clientY); try { cv.setPointerCapture(e.pointerId); } catch (er) { /* old browser */ } });
    cv.addEventListener('pointermove', function (e) { move(e.clientX, e.clientY); });
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
  } else {
    // old Android browsers (before Chrome 55) have touch events only
    cv.addEventListener('touchstart', function (e) { const t0 = e.touches[0]; if (t0) start(t0.clientX, t0.clientY); e.preventDefault(); });
    cv.addEventListener('touchmove', function (e) { const t0 = e.touches[0]; if (t0) move(t0.clientX, t0.clientY); e.preventDefault(); });
    cv.addEventListener('touchend', end);
    cv.addEventListener('mousedown', function (e) { start(e.clientX, e.clientY); });
    window.addEventListener('mousemove', function (e) { move(e.clientX, e.clientY); });
    window.addEventListener('mouseup', end);
  }
  range.addEventListener('input', function () { st.z = parseFloat(range.value) || 1; draw(); });
  box.addEventListener('click', function (e) {
    const b = e.target.closest('[data-c]');
    if (e.target === box || (b && b.getAttribute('data-c') === 'cancel')) { closeCrop(); return; }
    if (b && b.getAttribute('data-c') === 'rot') {
      src = rotated(src); lastSrc = src;
      base = Math.max(VIEW / src.width, VIEW / src.height);
      st.x = 0; st.y = 0; draw();
      return;
    }
    if (b && b.getAttribute('data-c') === 'ok') {
      const out = document.createElement('canvas'); out.width = OUT; out.height = OUT;
      paint(out.getContext('2d'), OUT);
      let url = out.toDataURL('image/jpeg', 0.85);
      if (!validPhoto(url)) url = out.toDataURL('image/jpeg', 0.6);
      if (!validPhoto(url)) { toast('La photo n’a pas pu être préparée. Essaie une autre image.'); return; }
      d.photo = url; d.pic = 'photo';
      closeCrop(); redraw(d, '[data-action="av-photo"][data-src="camera"]');
      toast('Photo prête. N’oublie pas d’enregistrer.');
    }
  });
  draw();
  setTimeout(function () { range.focus(); }, 50);
}
function removeCrop() {
  const m = document.getElementById('av-crop');
  if (m) m.parentNode.removeChild(m);
  document.body.classList.remove('modal-open');
}
export function closeCrop() { removeCrop(); dialogDone(); }
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.getElementById('av-crop')) closeCrop(); });
