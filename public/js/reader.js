// Read a chapter aloud with the device's own text-to-speech (Web Speech API): free, works offline
// when the phone has a voice installed. Speaks paragraph by paragraph, sentence by sentence
// (long utterances get cut off on some Android/Chrome versions) and reports the sentence being read.
// The best-sounding voice is picked automatically (natural / neural / Google voices first); the student
// can choose another one, kept in settings.voice.
import * as store from './store.js';
import { sentences } from './sentences.js';
export { sentences };

const synth = window.speechSynthesis;
let voices = [];
const listeners = [];

export function supported() {
  return !!(synth && window.SpeechSynthesisUtterance);
}

function loadVoices() {
  if (!supported()) return;
  voices = synth.getVoices() || [];
  for (let i = 0; i < listeners.length; i++) listeners[i]();
}
if (supported()) {
  loadVoices();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
  else if ('onvoiceschanged' in synth) synth.onvoiceschanged = loadVoices;
}
export function onVoices(fn) { listeners.push(fn); }

function langOf(v) { return String(v.lang || '').replace('_', '-').toLowerCase(); }

// how natural a voice usually sounds: neural / online voices (Edge, Chrome, Android network voices) first,
// the old robotic Windows voices last
export function voiceScore(v, lang) {
  const l = langOf(v), name = String(v.name || '');
  if (l.indexOf(lang) !== 0) return -1;
  let s = 50;
  if (/natural|neural|wavenet|studio/i.test(name)) s += 100;
  if (/online/i.test(name)) s += 40;
  if (/google/i.test(name)) s += 60;
  if (/network/i.test(name)) s += 45;
  if (/premium|enhanced|siri/i.test(name)) s += 55;
  if (/amélie|amelie|thomas|audrey|aurélie|marie/i.test(name)) s += 25;
  if (v.localService === false) s += 10;
  if (/hortense|julie|paul|desktop|espeak|compact/i.test(name)) s -= 30;
  if (lang === 'fr' && l === 'fr-fr') s += 15;
  if (lang === 'ar' && (l === 'ar-sa' || l === 'ar-ma')) s += 10;
  return s;
}

export function voicesFor(lang) {
  if (!voices.length && supported()) voices = synth.getVoices() || [];
  const out = [];
  for (let i = 0; i < voices.length; i++) if (voiceScore(voices[i], lang) >= 0) out.push(voices[i]);
  out.sort(function (a, b) { return voiceScore(b, lang) - voiceScore(a, lang); });
  return out;
}

export function isNatural(v) { return !!v && voiceScore(v, langOf(v).slice(0, 2)) >= 110; }

// the voice to use: the student's choice if this device still has it, otherwise the best one
export function pickVoice(lang) {
  const list = voicesFor(lang);
  if (!list.length) return null;
  const want = lang === 'fr' ? store.settings().voice : store.settings().voiceAr;
  if (want) for (let i = 0; i < list.length; i++) if (list[i].name === want) return list[i];
  return list[0];
}

// true / false once the device listed its voices, null while unknown
export function hasVoice(lang) {
  if (!voices.length) return null;
  return !!pickVoice(lang);
}

function plain(html) {
  const d = document.createElement('div');
  d.innerHTML = html;
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
}

export function splitParagraph(html) { return sentences(plain(html)); }

// one short sample, used by the voice picker
export function preview(voice, text) {
  if (!supported()) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice ? voice.lang : 'fr-FR';
  if (voice) u.voice = voice;
  u.rate = 0.95;
  setTimeout(function () { synth.speak(u); }, 80);
}

// recorded audio (tools/make-audio.mjs): audio/boite/manifest.json lists one file per paragraph and language,
// with the start time of every sentence. Loaded once; null when there is no recording.
let manifestP = null;
export function loadRecordings() {
  if (!manifestP) {
    manifestP = fetch('audio/boite/manifest.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }
  return manifestP;
}

// items: [{fr, ar}], onState(index, playing, sentence, sentenceCount), onError(code)
export function createReader(items, onState, onError) {
  const st = { idx: 0, sent: 0, playing: false, lang: 'fr', rate: store.settings().rate || 0.95 };
  let token = 0, startAt = 0;
  let rec = null, recRate = 0.95, el = null;
  const broken = {}, warmed = {};

  function chunksOf(i) { const item = items[i]; return sentences(plain((item && item[st.lang]) || '')); }
  function notify() { onState(st.idx, st.playing, st.sent, chunksOf(st.idx).length); }
  function entry(i) { return rec && rec[st.lang] && rec[st.lang][i]; }
  function useRec() {
    const e = entry(st.idx);
    return !!(e && store.settings().recorded !== false && !broken[e.f]);
  }

  function stopAll() {
    if (supported()) synth.cancel();
    if (el) el.pause();
  }

  function fail(code) {
    // a real failure (blocked, no voice…): stop instead of skipping through the whole chapter
    token++;
    st.playing = false;
    stopAll();
    notify();
    if (onError) onError(code);
  }

  function finishedParagraph(myToken) {
    if (myToken !== token) return;
    if (st.idx < items.length - 1) { st.idx++; st.sent = 0; notify(); playParagraph(myToken); }
    else { st.playing = false; st.idx = 0; st.sent = 0; notify(); onState(-1, false, 0, 0); }
  }

  function playParagraph(myToken) {
    if (useRec()) playRecorded(myToken); else speakParagraph(myToken);
  }

  // ---------------------------------------------------------------- recorded voice
  function warm(i) {
    // download the whole file once so it is saved for offline use (the player itself asks for byte ranges)
    const e = entry(i);
    if (!e || warmed[e.f]) return;
    warmed[e.f] = true;
    fetch('audio/boite/' + e.f).catch(function () { warmed[e.f] = false; });
  }

  function marksOf(i, duration) {
    const e = entry(i);
    if (e && e.t && e.t.length) return e.t;
    // no marks: spread the sentences over the file, in proportion to their length
    const parts = chunksOf(i), out = [];
    let total = 0, acc = 0;
    parts.forEach(function (p) { total += p.length; });
    parts.forEach(function (p) { out.push(total ? acc / total * (duration || 0) : 0); acc += p.length; });
    return out;
  }

  function playRecorded(myToken) {
    const e = entry(st.idx);
    const i = st.idx;
    const from = Math.max(0, startAt);
    startAt = 0;
    st.sent = from;
    notify();
    if (!el) {
      el = new Audio();
      el.preload = 'auto';
    }
    el.onended = function () { finishedParagraph(myToken); };
    el.onerror = function () {
      if (myToken !== token) return;
      broken[e.f] = true;           // missing or damaged file: the device voice reads this paragraph
      startAt = st.sent;
      speakParagraph(myToken);
    };
    el.ontimeupdate = function () {
      if (myToken !== token || st.idx !== i) return;
      const m = marksOf(i, el.duration);
      let k = 0;
      for (let j = 0; j < m.length; j++) if (el.currentTime + 0.05 >= m[j]) k = j;
      if (k !== st.sent) { st.sent = k; notify(); }
    };
    const src = 'audio/boite/' + e.f;
    if (el.getAttribute('src') !== src) el.setAttribute('src', src);
    el.playbackRate = st.rate / recRate;
    function seek() {
      const m = marksOf(i, el.duration);
      const t = from && m[from] !== undefined ? m[from] : 0;
      try { if (Math.abs(el.currentTime - t) > 0.2) el.currentTime = t; } catch (err) { /* not seekable yet */ }
    }
    if (el.readyState >= 1) seek(); else el.onloadedmetadata = function () { el.onloadedmetadata = null; seek(); };
    const p = el.play();
    if (p && p.catch) p.catch(function (err) {
      if (myToken !== token) return;
      if (err && err.name === 'NotAllowedError') fail('not-allowed');
      else if (err && err.name !== 'AbortError') { broken[e.f] = true; startAt = st.sent; speakParagraph(myToken); }
    });
    warm(i);
    warm(i + 1);
  }

  // ---------------------------------------------------------------- device voice
  function speakParagraph(myToken) {
    const chunks = chunksOf(st.idx);
    let k = Math.min(startAt, Math.max(0, chunks.length - 1));
    startAt = 0;
    function next() {
      if (myToken !== token) return;
      if (k >= chunks.length) { finishedParagraph(myToken); return; }
      st.sent = k;
      notify();
      const u = new SpeechSynthesisUtterance(chunks[k++]);
      u.lang = st.lang === 'ar' ? 'ar-SA' : 'fr-FR';
      const v = pickVoice(st.lang);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = st.rate;
      u.pitch = 1;
      let started = false;
      const t0 = Date.now();
      u.onstart = function () { started = true; };
      u.onend = function () {
        if (myToken !== token) return;
        // ended at once without ever starting: this browser cannot speak
        if (!started && Date.now() - t0 < 150) { fail('no-audio'); return; }
        // a short breath between sentences sounds more natural than back-to-back speech
        setTimeout(next, 140);
      };
      u.onerror = function (e) {
        if (myToken !== token) return;
        if (e && (e.error === 'interrupted' || e.error === 'canceled')) return;
        fail((e && e.error) || 'error');
      };
      synth.speak(u);
    }
    if (!supported()) { fail('no-audio'); return; }
    next();
  }

  function start(i, s) {
    token++;
    stopAll();
    if (typeof i === 'number') { st.idx = Math.max(0, Math.min(items.length - 1, i)); st.sent = 0; }
    startAt = typeof s === 'number' ? s : st.sent;
    st.playing = true;
    const my = token;
    // the recorded voice starts at once (inside the tap, as phones require); the device voice gets a short
    // delay so cancel() can finish on Android before the next speak()
    if (useRec()) { playRecorded(my); return; }
    notify();
    setTimeout(function () { if (my === token) speakParagraph(my); }, 120);
  }

  function pause() {
    token++;
    stopAll();
    st.playing = false;
    notify();
  }

  return {
    state: st,
    toggle: function () { if (st.playing) pause(); else start(); },
    playFrom: function (i, s) { start(i, s || 0); },
    next: function () { if (st.idx < items.length - 1) { st.idx++; st.sent = 0; if (st.playing) start(); else notify(); } },
    prev: function () {
      if (st.sent > 0) st.sent = 0; else if (st.idx > 0) { st.idx--; st.sent = 0; }
      if (st.playing) start(); else notify();
    },
    setRate: function (r) {
      st.rate = r; store.setSetting('rate', r);
      if (el && st.playing && useRec()) el.playbackRate = r / recRate; else if (st.playing) start();
    },
    setLang: function (l) { st.lang = l; st.sent = 0; if (st.playing) start(); else notify(); },
    // recordings of this chapter: { fr: [{f, t}], ar: [...] }, recorded at speaking rate `rate`
    setRecordings: function (set, rate) { rec = set || null; recRate = rate || 0.95; notify(); },
    hasRecording: function (lang) { return !!(rec && rec[lang || st.lang] && rec[lang || st.lang].length); },
    mode: function () { return useRec() ? 'rec' : 'tts'; },
    restart: function () { if (st.playing) start(); else notify(); },
    stop: pause
  };
}
