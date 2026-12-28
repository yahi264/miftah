// Cloudflare Worker entry: the accounts API (server/api) with a D1 database, and the site itself from public/ (static assets).
// The AI route (/api/ai) still runs only in server.js: it moves here with the Cloudflare step (see docs/cloudflare.md).
import { handle } from '../server/api/index.mjs';

export default {
  async fetch(request, env) {
    const out = await handle(request, env, {});
    if (out) return out;
    return env.ASSETS.fetch(request);
  }
};
