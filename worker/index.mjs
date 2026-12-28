// Cloudflare Worker entry. Static files of public/ are served by Cloudflare before this code runs (they never reach it);
// here come /api/ai (worker/ai.mjs) and the accounts API (server/api), both with the D1 database `DB`.
import { handle } from '../server/api/index.mjs';
import { handleAI } from './ai.mjs';
import { sendReminders } from '../server/api/push.mjs';

const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY'
};

function withHeaders(res) {
  const out = new Response(res.body, res);
  Object.keys(SECURITY).forEach(function (k) { out.headers.set(k, SECURITY[k]); });
  return out;
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    try {
      if (path === '/api/ai' || path === '/api/ai/quota') return withHeaders(await handleAI(request, env));
      const out = await handle(request, env, {});
      if (out) return withHeaders(out);
    } catch (e) {
      console.error('[worker]', e && e.stack || e);
      return new Response('{"ok":false,"error":"server_error"}', { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
    return env.ASSETS.fetch(request);
  },
  // cron (wrangler.toml [triggers]): every 10 minutes, the evening reminders of this hour
  async scheduled(event, env, ctx) {
    ctx.waitUntil(sendReminders(env).then(function (r) { if (r.checked) console.log('[push]', JSON.stringify(r)); }, function (e) { console.error('[push]', e && e.stack || e); }));
  }
};
