// src/cron/engine.js
// Parse, validate, describe cron expressions; compute next runs; detect conflicts;
// forecast load. Pure functions, zero deps.

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const DOWS = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

function nameToNum(field, token) {
  const t = token.toUpperCase();
  if (field === 3) { const i = MONTHS.indexOf(t); if (i >= 0) return i + 1; }
  if (field === 4) { const i = DOWS.indexOf(t); if (i >= 0) return i; }
  return null;
}

const RANGES = [
  [0, 59], // minute
  [0, 23], // hour
  [1, 31], // day of month
  [1, 12], // month
  [0, 7],  // day of week (7 = 0)
];

export function parseField(fieldIndex, spec) {
  spec = String(spec).trim();
  if (spec === '') throw new Error('empty field');
  const [min, max] = RANGES[fieldIndex];
  const result = new Set();
  for (const part of spec.split(',')) {
    let rangePart = part;
    let step = 1;
    if (part.includes('/')) {
      const [r, s] = part.split('/');
      rangePart = r;
      step = parseInt(s, 10);
      if (!Number.isFinite(step) || step <= 0) throw new Error('bad step');
    }
    let lo, hi;
    if (rangePart === '*' || rangePart === '?') {
      lo = min; hi = max;
    } else if (rangePart.includes('-')) {
      const [a, b] = rangePart.split('-');
      const an = nameToNum(fieldIndex, a); const bn = nameToNum(fieldIndex, b);
      lo = an !== null ? an : parseInt(a, 10);
      hi = bn !== null ? bn : parseInt(b, 10);
    } else {
      const n = nameToNum(fieldIndex, rangePart);
      lo = hi = (n !== null ? n : parseInt(rangePart, 10));
    }
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) throw new Error('bad value');
    if (lo < min || hi > max) throw new Error('out of range');
    if (lo > hi) throw new Error('range inverted');
    for (let v = lo; v <= hi; v += step) {
      let vv = v;
      if (fieldIndex === 4 && vv === 7) vv = 0; // dow 7 -> 0
      if (vv >= min && vv <= max) result.add(vv);
    }
  }
  if (result.size === 0) throw new Error('empty field');
  return result;
}

export function parseCron(expr) {
  const parts = String(expr).trim().split(/\s+/);
  if (parts.length !== 5) throw new Error('expected 5 fields');
  const fields = parts.map((p, i) => parseField(i, p));
  return { expr: expr.trim(), fields };
}

export function validate(expr) {
  try {
    parseCron(expr);
    return { valid: true };
  } catch (e) {
    return { valid: false, error: e.message };
  }
}

export function matches(cron, date) {
  const f = cron.fields;
  const min = date.getMinutes();
  const hour = date.getHours();
  const dom = date.getDate();
  const month = date.getMonth() + 1;
  const dow = date.getDay();
  if (!f[0].has(min)) return false;
  if (!f[1].has(hour)) return false;
  if (!f[2].has(dom)) return false;
  if (!f[3].has(month)) return false;
  if (!f[4].has(dow)) return false;
  return true;
}

export function nextRuns(expr, count = 10, from = new Date()) {
  const cron = typeof expr === 'string' ? parseCron(expr) : expr;
  const out = [];
  let cur = new Date(from.getTime());
  cur.setSeconds(0, 0);
  cur = new Date(cur.getTime() + 60000); // start next minute
  let safety = 0;
  while (out.length < count && safety < 525960) { // ~1 year
    if (matches(cron, cur)) out.push(new Date(cur.getTime()));
    cur = new Date(cur.getTime() + 60000);
    safety++;
  }
  return out;
}

export function humanize(expr) {
  const cron = typeof expr === 'string' ? parseCron(expr) : expr;
  const f = cron.fields;
  const parts = [];
  // minute
  if (f[0].size === 60) parts.push('every minute');
  else if (f[0].size === 1) parts.push('at minute ' + [...f[0]][0]);
  else parts.push('at minutes ' + [...f[0]].sort((a,b)=>a-b).join(', '));
  // hour
  if (f[1].size === 24) parts.push('of every hour');
  else if (f[1].size === 1) parts.push('at ' + pad([...f[1]][0]) + ':00');
  else parts.push('at hours ' + [...f[1]].sort((a,b)=>a-b).map(pad).join(', '));
  // day of month
  if (f[2].size === 31) { /* skip */ }
  else parts.push('on day ' + [...f[2]].sort((a,b)=>a-b).join(', ') + ' of the month');
  // month
  if (f[3].size !== 12) parts.push('in ' + [...f[3]].sort((a,b)=>a-b).map(m => MONTHS[m-1]).join(', '));
  // dow
  if (f[4].size !== 7) parts.push('on ' + [...f[4]].sort((a,b)=>a-b).map(d => DOWS[d]).join(', '));
  return parts.join(', ');
}

function pad(n) { return String(n).padStart(2, '0'); }

export function conflicts(exprs) {
  // parse all; for next 1440 minutes (1 day) find minutes where >=2 fire
  const crons = exprs.map(e => (typeof e === 'string' ? parseCron(e) : e));
  const overlaps = [];
  const now = new Date(); now.setSeconds(0,0);
  const start = new Date(now); start.setHours(0,0,0,0);
  for (let i = 0; i < 1440; i++) {
    const t = new Date(start.getTime() + i * 60000);
    const firing = crons.map((c, idx) => matches(c, t) ? idx : -1).filter(x => x >= 0);
    if (firing.length >= 2) {
      overlaps.push({ time: t.toISOString(), indices: firing });
    }
  }
  return overlaps;
}

export function forecast(exprs, days = 7) {
  // runs per hour across `days` days starting now
  const crons = exprs.map(e => (typeof e === 'string' ? parseCron(e) : e));
  const grid = Array.from({ length: 7 }, () => Array(24).fill(0)); // day-of-week x hour
  const start = new Date(); start.setSeconds(0,0); start.setMinutes(0,0,0);
  for (let i = 0; i < days * 24 * 60; i++) {
    const t = new Date(start.getTime() + i * 60000);
    for (const c of crons) {
      if (matches(c, t)) grid[t.getDay()][t.getHours()]++;
    }
  }
  return grid;
}

export function demoExpressions() {
  return [
    '0 9 * * 1-5',
    '*/15 * * * *',
    '0 0 1 * *',
    '30 2 * * 0',
  ];
}
