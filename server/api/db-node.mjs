// A small copy of Cloudflare D1's interface over node:sqlite (built into Node 22+), so the same API code
// runs on the computer (`node server.js`) and on Cloudflare Workers (env.DB is a real D1 database there).
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

class Statement {
  constructor(db, sql, args) { this.db = db; this.sql = sql; this.args = args || []; }
  bind(...args) { return new Statement(this.db, this.sql, args); }
  async first() { const r = this.db.prepare(this.sql).get(...this.args); return r ? Object.assign({}, r) : null; }
  async all() { return { results: this.db.prepare(this.sql).all(...this.args).map(function (r) { return Object.assign({}, r); }) }; }
  async run() {
    const r = this.db.prepare(this.sql).run(...this.args);
    return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
  }
}

export function openDb(file) {
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = OFF;');
  db.exec(readFileSync(join(HERE, 'schema.sql'), 'utf8'));
  return {
    prepare: function (sql) { return new Statement(db, sql); },
    batch: async function (list) { const out = []; for (const s of list) out.push(await s.run()); return out; }
  };
}
