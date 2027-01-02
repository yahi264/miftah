// Live lessons with the teacher: Monday, Wednesday and Friday, 22:00 to 23:30, Morocco time.
// The video room itself will come with the back end; this file only knows the timetable.

export const LIVE = {
  open: false,                // the live lessons do not exist yet: the pages say « bientôt » until this is true
  days: [1, 3, 5],            // 0 = Sunday … 6 = Saturday
  start: 22 * 60,             // minutes after midnight
  length: 90
};

export const DAY_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
export const DAY_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const WEEK = 7 * 1440;

// Morocco is UTC+1 all year, except during Ramadan (UTC+0). We compute it from UTC ourselves because many phones
// (and some browsers) carry old time-zone data that still gives the pre-2018 rules. Periods at UTC+0, start and end
// at 02:00 UTC, from the tz database (2025b); the government confirms the exact dates each year.
const GMT_PERIODS = [
  ['2025-02-23', '2025-04-06'], ['2026-02-15', '2026-03-22'], ['2027-02-07', '2027-03-14'], ['2028-01-23', '2028-03-05'],
  ['2029-01-14', '2029-02-18'], ['2029-12-30', '2030-02-10'], ['2030-12-22', '2031-01-26'], ['2031-12-14', '2032-01-18'],
  ['2032-11-28', '2033-01-09'], ['2033-11-20', '2033-12-25'], ['2034-11-05', '2034-12-17'], ['2035-10-28', '2035-12-09']
];
function utcAt2(day) { const p = day.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2], 2); }

export function moroccoOffset(date) {
  const t = (date || new Date()).getTime();
  for (let i = 0; i < GMT_PERIODS.length; i++) {
    if (t >= utcAt2(GMT_PERIODS[i][0]) && t < utcAt2(GMT_PERIODS[i][1])) return 0;
  }
  return 60;
}

// wall-clock time in Morocco: { dow 0-6, min since midnight }
export function moroccoNow(date) {
  const d = date || new Date();
  const m = new Date(d.getTime() + moroccoOffset(d) * 60000);
  return { dow: m.getUTCDay(), min: m.getUTCHours() * 60 + m.getUTCMinutes() + m.getUTCSeconds() / 60 };
}

// { live, left (minutes left if live), until (minutes before the next start), nextDow, today }
export function liveStatus(date) {
  const now = moroccoNow(date);
  const w = now.dow * 1440 + now.min;
  let until = Infinity, nextDow = LIVE.days[0], live = false, left = 0;
  LIVE.days.forEach(function (d) {
    const s = d * 1440 + LIVE.start;
    if (w >= s && w < s + LIVE.length) { live = true; left = s + LIVE.length - w; }
    const diff = ((s - w) % WEEK + WEEK) % WEEK;
    if (diff > 0 && diff < until) { until = diff; nextDow = d; }
  });
  return { live: live, left: left, until: until, nextDow: nextDow, today: now.dow, isSessionDay: LIVE.days.indexOf(now.dow) !== -1 };
}

export function hhmm(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return h + 'h' + (m < 10 ? '0' : '') + m;
}

// "ce soir à 22h00", "demain à 22h00", "mercredi à 22h00"
export function nextLabel(st) {
  const at = ' à ' + hhmm(LIVE.start);
  if (st.nextDow === st.today) return 'ce soir' + at;
  if (st.nextDow === (st.today + 1) % 7) return 'demain' + at;
  return DAY_FR[st.nextDow].toLowerCase() + at;
}
