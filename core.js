/* Goals: dates, streak rules, backup and merging. No access to the page, so it can be tested with `node --test`. */
(function (root) {
'use strict';
const VERSION = 1;
const DAY_START_HOUR = 3; /* until 3 am it still counts as the previous day: needed for bedtime */
const COLORS = ['blu', 'viola', 'verde', 'arancio', 'azzurro', 'giallo', 'rosa', 'rosso'];
const AREAS = ['esami', 'tesi', 'lavoro', 'viaggi', 'altro']; /* stored keys: do not rename, existing data uses them */
const QUESTIONS = 5; /* weekly review questions */

/* ---------- Dates: always YYYY-MM-DD text, computed in UTC to avoid daylight saving time ---------- */
const pad = (n) => String(n).padStart(2, '0');
const parse = (d) => { const [y, m, g] = d.split('-').map(Number); return Date.UTC(y, m - 1, g); };
const fromMs = (ms) => new Date(ms).toISOString().slice(0, 10);
const add = (d, n) => fromMs(parse(d) + n * 864e5);
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const monday = (d) => add(d, -((new Date(parse(d)).getUTCDay() + 6) % 7));
const isDate = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(parse(d)) && fromMs(parse(d)) === d;
function today(now) {
  const t = new Date((now || new Date()).getTime());
  t.setHours(t.getHours() - DAY_START_HOUR);
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}

/* ---------- Starting data ---------- */
/* Texts of the starting habits in both languages. The Italian ones are the stored values;
   until the user edits them, `text` shows them in the chosen language. */
const TEXTS = {
  studio: { it: { name: 'Studio', goal: 'Blocchi da 50 minuti', unit: 'blocchi', note: 'Blocchi da 50 minuti, con il telefono in un’altra stanza.' }, en: { name: 'Study', goal: '50-minute blocks', unit: 'blocks', note: '50-minute blocks, with your phone in another room.' } },
  sonno: { it: { name: 'Sonno', goal: 'Almeno 7 ore', note: 'Almeno 7 ore. Guarda il dato dell’Apple Watch.' }, en: { name: 'Sleep', goal: 'At least 7 hours', note: 'At least 7 hours. Check your Apple Watch.' } },
  orario: { it: { name: 'Orario a letto', goal: 'Entro le 22:45 con università, 23:45 senza', unit: 'sere', note: 'Entro le 22:45 con università, entro le 23:45 senza.' }, en: { name: 'Bedtime', goal: 'By 22:45 before university, 23:45 otherwise', unit: 'nights', note: 'By 22:45 before a university day, by 23:45 otherwise.' } },
  allenamenti: { it: { name: 'Allenamenti', goal: '2 calcio + 1 extra da 30–60 min', minText: '20 minuti a casa', note: 'Due di calcio e una sessione extra da 30–60 minuti.' }, en: { name: 'Workouts', goal: '2 football + 1 extra of 30–60 min', minText: '20 minutes at home', note: 'Two football sessions and one extra session of 30–60 minutes.' } },
  pasti: { it: { name: 'Pasto equilibrato', goal: 'Proteine, verdura e carboidrato', note: 'Una fonte di proteine, una verdura e un carboidrato.' }, en: { name: 'Balanced meal', goal: 'Protein, vegetable and carb', note: 'One protein, one vegetable and one carb.' } },
  ricerca: { it: { name: 'Ricerca', goal: 'Blocchi da 4 ore', unit: 'blocchi', note: 'Blocchi da 4 ore. A pieno regime da marzo.' }, en: { name: 'Research', goal: '4-hour blocks', unit: 'blocks', note: '4-hour blocks. Full speed from March.' } }
};
function text(h, field, lang) {
  const t = own(TEXTS, h.id), v = h[field];
  if (t && v) for (const l of ['it', 'en']) if (t[l][field] === v) return t[lang][field];
  return v;
}

function defaults(day) {
  const h = (o, i) => ({ name: '', goal: '', unit: '', min: 0, minText: '', note: '', perDay: 1, pauses: [], created: day, order: i, u: 0, ...TEXTS[o.id].it, ...o });
  return {
    v: VERSION,
    habits: [
      h({ id: 'studio', icon: 'libro', color: 'blu', period: 'day', target: 4, min: 1 }, 0),
      h({ id: 'sonno', icon: 'luna', color: 'viola', period: 'day', target: 1 }, 1),
      h({ id: 'orario', icon: 'orologio', color: 'azzurro', period: 'week', target: 4 }, 2),
      h({ id: 'allenamenti', icon: 'manubrio', color: 'verde', period: 'week', target: 3, perDay: 2 }, 3),
      h({ id: 'pasti', icon: 'posate', color: 'arancio', period: 'day', target: 1 }, 4),
      h({ id: 'ricerca', icon: 'ampolla', color: 'giallo', period: 'week', target: 2, perDay: 2, min: 1 }, 5)
    ],
    log: {}, deadlines: [], reviews: {}
  };
}

/* ---------- Marks ---------- */
const own = (o, k) => (o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined);
const entry = (s, id, d) => own(own(s.log, d), id) || { n: 0, m: 0, s: 0, u: 0 };
const count = (e) => e.n + e.m;
const isPaused = (h, d) => h.pauses.some((p) => d >= p.from && (!p.to || d <= p.to));
const active = (list) => list.filter((x) => !x.del).sort((a, b) => a.order - b.order);
const dayMax = (h) => (h.period === 'day' ? h.target : Math.max(1, h.perDay));

function setEntry(s, id, d, e, now) {
  if (!own(s.log, d)) s.log[d] = {};
  s.log[d][id] = { n: e.n, m: e.m, s: e.s ? 1 : 0, u: now || Date.now() };
}
/* A tap adds a mark; once the day is full, the next tap clears it */
function tap(s, h, d, now) {
  const e = entry(s, h.id, d);
  setEntry(s, h.id, d, count(e) >= dayMax(h) ? { n: 0, m: 0 } : { n: e.n + 1, m: e.m }, now);
}
function tapMin(s, h, d, now) {
  const e = entry(s, h.id, d);
  if (count(e) >= dayMax(h)) return false;
  setEntry(s, h.id, d, { n: e.n, m: e.m + 1 }, now);
  return true;
}

/* Outcome of a period: done, min (minimum version), skip (paused or not planned), none */
function dayStatus(s, h, d) {
  const e = entry(s, h.id, d), c = count(e);
  if (h.period === 'week') { if (c > 0) return e.n ? 'done' : 'min'; }
  else {
    if (c >= h.target) return e.m ? 'min' : 'done';
    if (h.min > 0 && c >= h.min) return 'min';
  }
  return e.s || isPaused(h, d) ? 'skip' : 'none';
}
function weekCount(s, h, mon) { let t = 0; for (let i = 0; i < 7; i++) t += count(entry(s, h.id, add(mon, i))); return t; }
function weekStatus(s, h, mon) {
  const c = weekCount(s, h, mon);
  if (c >= h.target) return 'done';
  if (h.min > 0 && c >= h.min) return 'min';
  let off = 0;
  for (let i = 0; i < 7; i++) { const d = add(mon, i); if (d < h.created || entry(s, h.id, d).s || isPaused(h, d)) off++; }
  return off >= 4 ? 'skip' : 'none';
}
function firstDay(s, h) {
  let f = h.created;
  for (const d of Object.keys(s.log)) if (d < f && count(entry(s, h.id, d)) > 0) f = d;
  return f;
}
/* A streak ends only after two missed periods in a row. The current period never counts as missed. */
function streak(s, h, day) {
  const week = h.period === 'week', step = week ? 7 : 1;
  const cur = week ? monday(day) : day;
  let p = week ? monday(firstDay(s, h)) : firstDay(s, h);
  let n = 0, best = 0, miss = 0, ok = 0, tot = 0;
  for (; p <= cur; p = add(p, step)) {
    const st = week ? weekStatus(s, h, p) : dayStatus(s, h, p);
    if (st === 'done' || st === 'min') { n++; ok++; tot++; miss = 0; best = Math.max(best, n); }
    else if (st === 'none' && p < cur) { tot++; miss++; if (miss >= 2) n = 0; }
  }
  const now = week ? weekStatus(s, h, cur) : dayStatus(s, h, cur);
  return { n, best, ok, tot, risk: n > 0 && miss === 1 && now === 'none' };
}

/* ---------- Pauses ---------- */
function pause(h, d, now) { if (!isPaused(h, d)) { h.pauses.push({ from: d, to: null }); h.u = now || Date.now(); } }
function resume(h, d, now) {
  h.pauses = h.pauses.map((p) => (d >= p.from && (!p.to || d <= p.to) ? { from: p.from, to: add(d, -1) } : p)).filter((p) => !p.to || p.to >= p.from);
  h.u = now || Date.now();
}

/* ---------- Backup: validation and merging ---------- */
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const int = (v, lo, hi, def) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : def);
const okId = (v) => typeof v === 'string' && /^[a-z0-9-]{1,40}$/i.test(v);
const stamp = (v) => int(v, 0, 8e15, 0);
/* Rebuilds the data field by field: anything unknown is left out. null = not a Goals backup.
   Backups made before the rename carry app: 'goal-2027' and are still accepted. */
function clean(raw) {
  if (!raw || typeof raw !== 'object' || raw.v === undefined) return null;
  if (!Array.isArray(raw.habits) || !Array.isArray(raw.deadlines) || !raw.log || typeof raw.log !== 'object') return null;
  if (raw.v > VERSION) return { tooNew: true };
  const out = { v: VERSION, habits: [], log: {}, deadlines: [], reviews: {} };
  raw.habits.forEach((h, i) => {
    if (!h || !okId(h.id) || out.habits.some((x) => x.id === h.id)) return;
    out.habits.push({
      id: h.id, name: str(h.name, 40) || '–',
      goal: str(h.goal === undefined && own(TEXTS, h.id) ? TEXTS[h.id].it.goal : h.goal, 80), /* data saved before 1.2.0 has no goal */ icon: str(h.icon, 20), color: COLORS.includes(h.color) ? h.color : 'blu',
      period: h.period === 'week' ? 'week' : 'day', target: int(h.target, 1, 50, 1), perDay: int(h.perDay, 1, 50, 1), unit: str(h.unit, 20),
      min: int(h.min, 0, 50, 0), minText: str(h.minText, 80), note: str(h.note, 300),
      pauses: (Array.isArray(h.pauses) ? h.pauses : []).filter((p) => p && isDate(p.from) && (p.to === null || isDate(p.to))).map((p) => ({ from: p.from, to: p.to })),
      created: isDate(h.created) ? h.created : today(), order: int(h.order, 0, 9999, i), u: stamp(h.u), ...(h.del ? { del: 1 } : {})
    });
  });
  for (const d of Object.keys(raw.log)) {
    if (!isDate(d) || !raw.log[d] || typeof raw.log[d] !== 'object') continue;
    for (const id of Object.keys(raw.log[d])) {
      const e = raw.log[d][id];
      if (!okId(id) || !e || typeof e !== 'object') continue;
      if (!own(out.log, d)) out.log[d] = {};
      out.log[d][id] = { n: int(e.n, 0, 50, 0), m: int(e.m, 0, 50, 0), s: e.s ? 1 : 0, u: stamp(e.u) };
    }
  }
  for (const x of raw.deadlines) {
    if (!x || !okId(x.id) || !isDate(x.date) || out.deadlines.some((y) => y.id === x.id)) continue;
    out.deadlines.push({ id: x.id, title: str(x.title, 100) || '–', date: x.date, approx: x.approx ? 1 : 0, area: AREAS.includes(x.area) ? x.area : 'altro',
      note: str(x.note, 300), done: isDate(x.done) ? x.done : null, u: stamp(x.u), ...(x.del ? { del: 1 } : {}) });
  }
  const rv = raw.reviews && typeof raw.reviews === 'object' ? raw.reviews : {};
  for (const d of Object.keys(rv)) if (isDate(d) && rv[d] && Array.isArray(rv[d].a)) out.reviews[d] = { a: Array.from({ length: QUESTIONS }, (_, i) => str(rv[d].a[i], 2000)), u: stamp(rv[d].u) };
  return out;
}
/* Merges two copies: for each item the most recently edited version wins */
function merge(a, b) {
  const list = (x, y) => { const m = new Map(x.map((i) => [i.id, i])); for (const i of y) { const o = m.get(i.id); if (!o || i.u > o.u) m.set(i.id, i); } return [...m.values()]; };
  const out = { v: VERSION, habits: list(a.habits, b.habits), deadlines: list(a.deadlines, b.deadlines), log: {}, reviews: { ...a.reviews } };
  for (const src of [a.log, b.log]) for (const d of Object.keys(src)) {
    if (!own(out.log, d)) out.log[d] = {};
    for (const id of Object.keys(src[d])) { const o = own(out.log[d], id); if (!o || src[d][id].u > o.u) out.log[d][id] = src[d][id]; }
  }
  for (const d of Object.keys(b.reviews)) { const o = own(out.reviews, d); if (!o || b.reviews[d].u > o.u) out.reviews[d] = b.reviews[d]; }
  return JSON.parse(JSON.stringify(out));
}

const Core = { VERSION, COLORS, AREAS, QUESTIONS, add, diff, monday, isDate, today, defaults, text, entry, count, isPaused, active, dayMax, setEntry, tap, tapMin, dayStatus, weekCount, weekStatus, streak, pause, resume, clean, merge };
if (typeof module !== 'undefined' && module.exports) module.exports = Core; else root.Core = Core;
})(typeof self !== 'undefined' ? self : this);
