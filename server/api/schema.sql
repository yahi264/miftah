-- Miftah accounts database (SQLite: node:sqlite on the computer, Cloudflare D1 online).
-- Run once: the server creates missing tables at start (CREATE ... IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,          -- always lower case
  name TEXT NOT NULL DEFAULT '',
  pass_hash TEXT,                      -- null for a Google-only account
  google_sub TEXT UNIQUE,
  verified INTEGER NOT NULL DEFAULT 0, -- 1 when Google confirmed the e-mail
  role TEXT NOT NULL DEFAULT 'eleve',  -- eleve | prof | admin
  prof_request INTEGER NOT NULL DEFAULT 0,
  disabled INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL,
  last_seen INTEGER
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  created INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS progress (
  user_id INTEGER PRIMARY KEY,
  data TEXT NOT NULL,
  updated INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS attempts (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  reset INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS resets (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  expires INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS classes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  created INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS members (
  class_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  joined INTEGER NOT NULL,
  PRIMARY KEY (class_id, user_id)
);
CREATE INDEX IF NOT EXISTS members_user ON members(user_id);

CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  class_id INTEGER NOT NULL,
  kind TEXT NOT NULL,                  -- chapitre | lecon | examen | ecrit | autre
  ref TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  due TEXT,                            -- YYYY-MM-DD
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS assignments_class ON assignments(class_id);

CREATE TABLE IF NOT EXISTS lives (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_id INTEGER NOT NULL,
  class_id INTEGER,                    -- null = every student
  title TEXT NOT NULL,
  link TEXT NOT NULL DEFAULT '',
  starts INTEGER NOT NULL,             -- ms timestamp
  minutes INTEGER NOT NULL DEFAULT 90,
  created INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  class_id INTEGER,
  text TEXT NOT NULL,
  answer TEXT,
  answered_by INTEGER,
  created INTEGER NOT NULL,
  answered INTEGER
);
CREATE INDEX IF NOT EXISTS questions_user ON questions(user_id);

CREATE TABLE IF NOT EXISTS announcements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  created INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_id INTEGER NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL
);

-- AI credits used per day (Morocco day), per student id ('u12' = account, else the phone's anonymous id) and per IP ('ip:...').
-- Used by the Cloudflare Worker (worker/ai.mjs); server.js keeps its own count in data/ai-usage.json.
CREATE TABLE IF NOT EXISTS ai_usage (
  day TEXT NOT NULL,
  k TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, k)
);

-- 6-digit code sent by e-mail to check the address (only when e-mails are on)
CREATE TABLE IF NOT EXISTS codes (
  user_id INTEGER PRIMARY KEY,
  code_hash TEXT NOT NULL,
  expires INTEGER NOT NULL,
  tries INTEGER NOT NULL DEFAULT 0
);

-- each sign-in (for the admin: when and how; no IP kept, many students are minors)
CREATE TABLE IF NOT EXISTS logins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  method TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS logins_user ON logins (user_id, created);
CREATE INDEX IF NOT EXISTS logins_created ON logins (created);

-- what the student filled in at sign-up (shown to the admin and to the teachers of the student's classes)
CREATE TABLE IF NOT EXISTS student_info (
  user_id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL DEFAULT '',
  last_name TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  school TEXT NOT NULL DEFAULT '',
  filiere TEXT NOT NULL DEFAULT '',
  updated INTEGER NOT NULL
);

-- live lessons: comments written during the session, who joined, and whether comments are open
CREATE TABLE IF NOT EXISTS live_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  live_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  created INTEGER NOT NULL,
  pinned INTEGER NOT NULL DEFAULT 0,
  hidden INTEGER NOT NULL DEFAULT 0,
  answered INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS live_comments_live ON live_comments (live_id, id);
CREATE TABLE IF NOT EXISTS live_state (
  live_id INTEGER PRIMARY KEY,
  chat INTEGER NOT NULL DEFAULT 1,
  ended INTEGER
);
CREATE TABLE IF NOT EXISTS live_joins (
  live_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  first INTEGER NOT NULL,
  last INTEGER NOT NULL,
  PRIMARY KEY (live_id, user_id)
);

-- class challenges (défis): 5 questions on a chapter, shared by code or to the student's class
CREATE TABLE IF NOT EXISTS duels (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  owner_id INTEGER NOT NULL,
  class_id INTEGER,
  book TEXT NOT NULL,
  ch INTEGER NOT NULL,
  title TEXT NOT NULL,
  items TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS duels_owner ON duels(owner_id);
CREATE INDEX IF NOT EXISTS duels_class ON duels(class_id);
CREATE TABLE IF NOT EXISTS duel_plays (
  duel_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  ms INTEGER NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY (duel_id, user_id)
);
-- how a student appears to other students in challenges: hide_name = 1 shows only "Élève anonyme" and the class
CREATE TABLE IF NOT EXISTS privacy (
  user_id INTEGER PRIMARY KEY,
  hide_name INTEGER NOT NULL DEFAULT 0,
  updated INTEGER NOT NULL
);

-- phones that get the evening reminder (Web Push). endpoint + keys come from the browser; hour is Morocco time;
-- last_day (last day the student studied), streak, due (words to review) and exam_date are sent by the phone
-- so the message fits the day; sent_day stops a second message the same day.
CREATE TABLE IF NOT EXISTS push_subs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  hour INTEGER NOT NULL DEFAULT 20,
  exam_date TEXT,
  last_day TEXT,
  streak INTEGER NOT NULL DEFAULT 0,
  due INTEGER NOT NULL DEFAULT 0,
  sent_day TEXT,
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS push_subs_user ON push_subs(user_id);
CREATE INDEX IF NOT EXISTS push_subs_hour ON push_subs(hour, sent_day);

-- lessons students added from photos of their class lesson (mylessons.js): the lesson the AI wrote and the text read on the
-- photos (never the photos themselves). cid = the id made on the phone. status: new (seen by the student and the admin),
-- ok (checked by the admin), shared (every student sees it among the lessons), hidden (refused). note = the admin's word to the student
CREATE TABLE IF NOT EXISTS user_lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  cid TEXT NOT NULL,
  book TEXT NOT NULL,
  title TEXT NOT NULL,
  lesson TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT '',
  ai INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'new',
  note TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  UNIQUE (user_id, cid)
);
CREATE INDEX IF NOT EXISTS user_lessons_status ON user_lessons(status);
-- what each student prepares (study.js), for the admin: the regional exam or the class tests, the chapters, the region filter
CREATE TABLE IF NOT EXISTS student_study (
  user_id INTEGER PRIMARY KEY,
  mode TEXT NOT NULL DEFAULT 'regional',
  scope TEXT NOT NULL DEFAULT '',
  reg TEXT NOT NULL DEFAULT 'all',
  updated INTEGER NOT NULL
);
-- settings of the site kept by the admin: prof_code = the code a teacher types to open a teacher account (#/espace-prof),
-- prof_code_on = 1 / 0
CREATE TABLE IF NOT EXISTS site_settings (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL,
  updated INTEGER NOT NULL
);
-- problems and suggestions sent with the « Signaler / Suggérer » button (feedback.js): the page, the kind and the text only.
-- user_id is null for a visitor. status: new, seen, done. Forwarded by e-mail to FEEDBACK_EMAIL when the mail service is on
CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  kind TEXT NOT NULL,
  text TEXT NOT NULL,
  page TEXT NOT NULL DEFAULT '',
  device TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  reply TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS feedback_status ON feedback(status);
