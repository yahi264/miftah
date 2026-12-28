// Talks to our own server (/api/ai). The server holds the AI key and the chosen provider.
// If the AI is not connected yet, the daily budget is used up, or there is no internet, we fall back to offline checks.
import { studentId } from './store.js';

const TIMEOUT_MS = 55000; // the server may try a second AI service when the first one is busy
let lastQuota = null;

function setQuota(q) {
  if (!q || typeof q.left !== 'number') return;
  lastQuota = q;
  try { window.dispatchEvent(new CustomEvent('miftah-quota', { detail: q })); } catch (e) { /* old browsers */ }
}
// what the student has left today, as last told by the server: { used, limit, left } or null
export function quotaInfo() { return lastQuota; }

export async function fetchQuota() {
  try {
    const res = await fetch('/api/ai/quota', { headers: { 'X-Miftah-Id': studentId() } });
    const data = await res.json();
    if (data && data.ok) { setQuota(data.quota); return { ai: data.ai, quota: data.quota, cost: data.cost }; }
  } catch (e) { /* offline */ }
  return null;
}

export async function askAI(payload, timeout) {
  let ctrl = null;
  let timer = null;
  if (typeof AbortController !== 'undefined') {
    ctrl = new AbortController();
    timer = setTimeout(function () { ctrl.abort(); }, timeout || TIMEOUT_MS);
  }
  try {
    const res = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Miftah-Id': studentId() },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    });
    const data = await res.json().catch(function () { return null; });
    if (data && data.quota) setQuota(data.quota);
    if (res.ok && data && data.ok) return { ok: true, result: data.result };
    return { ok: false, reason: (data && data.error) || ('http_' + res.status) };
  } catch (e) {
    return { ok: false, reason: 'offline' };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

// why the AI did not answer, in words for the student
export function reasonText(reason) {
  if (reason === 'daily_limit') return 'tu as utilisé toutes tes corrections IA d’aujourd’hui, elles reviennent demain';
  if (reason === 'ai_busy' || reason === 'rate_limited') return 'l’assistant IA est très demandé en ce moment, réessaie dans un moment';
  if (reason === 'offline') return 'pas de connexion internet';
  if (reason === 'sign_in') return 'connecte-toi à ton compte pour utiliser le prof IA';
  if (reason === 'ai_failed') return 'l’assistant IA n’a pas répondu';
  if (reason === 'ai_no_vision') return 'aucune IA capable de lire une photo n’est branchée';
  return 'l’assistant IA n’est pas encore connecté';
}

// Try the AI first; if it isn't available, use the offline checker.
export async function correct(payload, offline) {
  const r = await askAI(payload);
  if (r.ok) return Object.assign({ source: 'ai' }, r.result);
  const local = offline();
  local.source = 'local';
  local.reason = r.reason;
  return local;
}
