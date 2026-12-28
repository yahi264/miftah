// Makes the key pair of the evening reminder (Web Push, VAPID) once.
//   node tools/make-vapid.mjs          writes VAPID_PUBLIC_KEY + VAPID_PRIVATE_KEY into .env (kept if already there)
//                                      and the public key into wrangler.toml [vars]
//   node tools/make-vapid.mjs --cloud  also gives the private key to Cloudflare as a secret (wrangler secret put)
// The private key is never printed. Making a new pair later stops the reminders of every phone until it turns them on again.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(root, '.env'), tomlFile = path.join(root, 'wrangler.toml');
const b64u = function (b) { return Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };

let env = existsSync(envFile) ? readFileSync(envFile, 'utf8') : '';
const get = function (k) { const m = env.match(new RegExp('^' + k + '=(.*)$', 'm')); return m ? m[1].trim() : ''; };
let pub = get('VAPID_PUBLIC_KEY'), priv = get('VAPID_PRIVATE_KEY');

if (!pub || !priv) {
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  pub = b64u(new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)));
  priv = (await crypto.subtle.exportKey('jwk', pair.privateKey)).d;
  env = env.replace(/^VAPID_(PUBLIC|PRIVATE)_KEY=.*\r?\n?/mg, '');
  if (env && !/\n$/.test(env)) env += '\n';
  env += '# evening reminder (tools/make-vapid.mjs)\nVAPID_PUBLIC_KEY=' + pub + '\nVAPID_PRIVATE_KEY=' + priv + '\n';
  writeFileSync(envFile, env);
  console.log('New key pair written to .env');
} else console.log('Key pair already in .env (kept)');

let toml = readFileSync(tomlFile, 'utf8');
if (/^VAPID_PUBLIC_KEY = ".*"$/m.test(toml)) toml = toml.replace(/^VAPID_PUBLIC_KEY = ".*"$/m, 'VAPID_PUBLIC_KEY = "' + pub + '"');
else toml = toml.replace(/^\[vars\]\r?\n/m, '[vars]\nVAPID_PUBLIC_KEY = "' + pub + '"\n');
writeFileSync(tomlFile, toml);
console.log('Public key in wrangler.toml: ' + pub);

if (process.argv.indexOf('--cloud') !== -1) {
  const r = spawnSync('npx wrangler secret put VAPID_PRIVATE_KEY', { input: priv, stdio: ['pipe', 'inherit', 'inherit'], cwd: root, shell: true });
  console.log(r.status === 0 ? 'Private key saved on Cloudflare. Run « npx wrangler deploy » if wrangler.toml changed.' : 'wrangler secret put failed');
  process.exit(r.status || 0);
}
