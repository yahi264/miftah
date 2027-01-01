// Daily AI budget per student, so one student cannot use up the free quota of everyone.
// A student is an anonymous id made by their phone (header X-Miftah-Id, no account, no personal data).
// Each AI task costs a number of units; a day starts at midnight Morocco time (UTC+1, close enough in Ramadan).
// A second, larger cap per IP stops someone who clears their phone data to get a new id.
// Usage is kept in data/ai-usage.json so a server restart does not reset it.
'use strict';

const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'ai-usage.json');
const COST = { correct: 1, essay: 1, ask: 1, drill: 1, ocr: 2, exam: 3, these: 1, plan: 1, rewrite: 1, darija: 1, prouve: 1, scan: 2, lesson: 2 };

function limit() { return parseInt(process.env.AI_DAILY_LIMIT, 10) || 30; }
function ipLimit() { return parseInt(process.env.AI_DAILY_LIMIT_IP, 10) || 400; }
function day() { return new Date(Date.now() + 3600000).toISOString().slice(0, 10); }

let data = { day: day(), ids: {}, ips: {} };
try {
  const saved = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  if (saved && saved.day === data.day) data = { day: saved.day, ids: saved.ids || {}, ips: saved.ips || {} };
} catch (e) { /* first start */ }

let saveTimer = null;
function save() {
  if (saveTimer) return;
  saveTimer = setTimeout(function () {
    saveTimer = null;
    try {
      fs.mkdirSync(path.dirname(FILE), { recursive: true });
      fs.writeFileSync(FILE, JSON.stringify(data));
    } catch (e) { console.error('[quota] cannot save usage:', e.message); }
  }, 3000);
}

function roll() {
  const d = day();
  if (data.day !== d) { data = { day: d, ids: {}, ips: {} }; save(); }
}

function cleanId(id) {
  id = String(id || '').trim();
  return /^[a-z0-9]{12,40}$/.test(id) ? id : null;
}

function cost(task) { return COST[task] || 1; }

// what the student has left today
function status(id) {
  roll();
  const used = (id && data.ids[id]) || 0;
  return { used: used, limit: limit(), left: Math.max(0, limit() - used) };
}

// can this request run? (nothing is counted yet)
function check(id, ip, task) {
  roll();
  const c = cost(task);
  if (!id) return { ok: false, error: 'no_student_id' };
  if ((data.ids[id] || 0) + c > limit()) return { ok: false, error: 'daily_limit' };
  if ((data.ips[ip] || 0) + c > ipLimit()) return { ok: false, error: 'daily_limit' };
  return { ok: true };
}

// count a request that the AI really answered
function charge(id, ip, task) {
  roll();
  const c = cost(task);
  data.ids[id] = (data.ids[id] || 0) + c;
  data.ips[ip] = (data.ips[ip] || 0) + c;
  save();
  return status(id);
}

module.exports = { check, charge, status, cleanId, cost, COST };
