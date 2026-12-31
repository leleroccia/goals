/* Goals: user interface. The rules live in core.js. */
'use strict';
(() => {
const C = window.Core;
const APP_VERSION = '1.2.0'; /* same as VERSION in sw.js */
/* The keys keep the first name of the app, so data saved before the rename is still found */
const KEY = 'goal-2027-v1', KEY_LANG = KEY + '-lingua', KEY_COPIES = KEY + '-copie', KEY_EXPORT = KEY + '-ultimo-backup', KEY_HELLO = KEY + '-benvenuto';
const EXPORT_DAYS = 7;
const $ = (q) => document.querySelector(q);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICONS = {
  libro: 'M12 6.5C10 5 7 4.5 3.5 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13',
  luna: 'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z',
  orologio: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 7.500V12l3 2',
  manubrio: 'M7 6.500v11M4 9v6M17 6.500v11M20 9v6M7 12h10',
  posate: 'M7 3.500v17M4.500 3.500V8a2.500 2.500 0 0 0 5 0V3.500M17 20.500v-7M17 13.500c-2 0-3-1.500-3-5s1.500-5 3-5v10z',
  ampolla: 'M9.500 3.500h5M10.500 3.500V9L5 18.500a1.500 1.500 0 0 0 1.300 2h11.400a1.500 1.500 0 0 0 1.300-2L13.500 9V3.500M7.500 14.500h9',
  cuore: 'M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z',
  goccia: 'M12 3.500s6 6.200 6 10.500a6 6 0 0 1-12 0c0-4.300 6-10.500 6-10.500z',
  telefono: 'M8 3.500h8a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H8A1.500 1.500 0 0 1 6.500 19V5A1.500 1.500 0 0 1 8 3.500zM11 17.500h2',
  penna: 'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19 4 20zM14 6.500l3.500 3.500',
  sole: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400',
  stella: 'M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8L12 3.500z',
  musica: 'M9 18V5.500l10-2V16M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z',
  soldi: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM15 8.500a4.200 4.200 0 1 0 0 7M7.500 11h5M7.500 13.500h5',
  codice: 'M8.500 7.500L4 12l4.500 4.500M15.500 7.500L20 12l-4.500 4.500',
  persone: 'M9 5a3.200 3.200 0 1 0 0 6.400A3.200 3.200 0 0 0 9 5zM3 19.500c0-3.500 2.500-5.500 6-5.500s6 2 6 5.500M16 5.500a3 3 0 0 1 0 5.500M17.500 14.300c2.200.6 3.500 2.400 3.500 5.200'
};
const UI = {
  oggi: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM8.500 12.200l2.500 2.500 4.500-5', scadenze: 'M5 5.500h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6.500a1 1 0 0 1 1-1zM4 10h16M8 3.500v4M16 3.500v4',
  revisione: 'M5 20V12M12 20V4.500M19 20V9', piu: 'M12 5v14M5 12h14', sx: 'M14.500 5.500L8 12l6.500 6.500', dx: 'M9.500 5.500L16 12l-6.500 6.500', x: 'M6 6l12 12M18 6L6 18', ok: 'M5 12.500l4.500 4.500L19 7.500',
  su: 'M12 19V5M6 11l6-6 6 6', cog: 'M4 7h9M17 7h3M15 5v4M4 12h3M11 12h9M9 10v4M4 17h9M17 17h3M15 15v4'
};
const svg = (p) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const icon = (k) => svg(Object.hasOwn(ICONS, k) ? ICONS[k] : ICONS.stella);
const fmt = (d, o) => new Intl.DateTimeFormat(tr('it-IT', 'en-GB'), { timeZone: 'UTC', ...o }).format(new Date(d + 'T00:00:00Z'));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const long = (d) => cap(fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }));
const short = (d) => fmt(d, { day: 'numeric', month: 'short' });
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- Storage ---------- */
let storageOk = true;
const get = (k) => { try { return localStorage.getItem(k); } catch (e) { storageOk = false; return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { storageOk = false; return false; } };
const readJson = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
/* ---------- Language: a device preference, not part of the backup ---------- */
let lang = get(KEY_LANG);
if (lang !== 'it' && lang !== 'en') lang = /^it\b/i.test(navigator.language || 'it') ? 'it' : 'en';
const tr = (it, en) => (lang === 'en' ? en : it);
const num = (n, it1, it2, en1, en2) => `${n} ${n === 1 ? tr(it1, en1) : tr(it2, en2)}`;
const tx = (h, field) => C.text(h, field, lang);
const applyLang = () => { document.documentElement.lang = lang; };
applyLang();
const weekdays = () => tr('LMMGVSD', 'MTWTFSS');
const areaName = (k) => ({ esami: tr('Esami', 'Exams'), tesi: tr('Tesi', 'Thesis'), lavoro: tr('Lavoro', 'Work'), viaggi: tr('Viaggi', 'Trips'), altro: tr('Altro', 'Other') }[k]);
/* Icon and colour keys are stored in the data, so they stay as they are: these are their English names */
const ICON_EN = { libro: 'book', luna: 'moon', orologio: 'clock', manubrio: 'dumbbell', posate: 'cutlery', ampolla: 'flask', cuore: 'heart', goccia: 'drop', telefono: 'phone', penna: 'pen', sole: 'sun', stella: 'star', musica: 'music', soldi: 'money', codice: 'code', persone: 'people' };
const COLOR_EN = { blu: 'blue', viola: 'purple', verde: 'green', arancio: 'orange', azzurro: 'light blue', giallo: 'yellow', rosa: 'pink', rosso: 'red' };
const questions = () => [
  tr('Cosa ho fatto per la laurea questa settimana?', 'What did I do for my degree this week?'),
  tr('Sonno: quante sere su 7 ho rispettato l’orario?', 'Sleep: on how many nights out of 7 did I keep my bedtime?'),
  tr('Ho fatto i 2 calci e la sessione extra?', 'Did I do the 2 football sessions and the extra one?'),
  tr('Cosa mi ha bloccato?', 'What held me back?'),
  tr('Qual è la cosa più importante della prossima settimana?', 'What matters most next week?')
];

let day = C.today(), sel = day, tab = 'oggi', revWeek = C.monday(day), showDone = false, updateReady = null;
let state;
{
  const raw = get(KEY), parsed = raw && C.clean(readJson(raw));
  if (raw && (!parsed || parsed.tooNew)) put(KEY + '-illeggibile', raw); /* never throw data away */
  state = parsed && !parsed.tooNew ? parsed : C.defaults(day);
}
const copies = () => { const c = readJson(get(KEY_COPIES)); return Array.isArray(c) ? c.filter((x) => x && C.isDate(x.day) && typeof x.data === 'string') : []; };
/* Automatic copy: one a day, the last 5. The first change of the day saves the data as it was before. */
function autoCopy(force) {
  const list = copies(), cur = get(KEY);
  if (!cur || (!force && list.some((x) => x.day === day))) return;
  list.unshift({ day, at: new Date().toISOString(), data: cur });
  put(KEY_COPIES, JSON.stringify(list.slice(0, 5)));
}
function save() { autoCopy(); if (!put(KEY, JSON.stringify(state))) toast(tr('Non riesco a salvare su questo dispositivo: esporta un backup.', 'I can’t save on this device: export a backup.')); }
/* If the app is open in two windows, the idle one takes the other's data instead of overwriting it */
addEventListener('storage', (e) => { if (e.key !== KEY || !e.newValue) return; const s = C.clean(readJson(e.newValue)); if (s && !s.tooNew) { state = C.merge(state, s); if (!$('#sheet').open) render(); } });

/* ---------- Messages ---------- */
let toastTimer;
function hideToast() { const t = $('#toast'); t.classList.remove('on'); if (t.hidePopover) { try { t.hidePopover(); } catch (e) { /* it was closed */ } } }
function toast(msg, undo) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button data-a="undo">' + tr('Annulla', 'Undo') + '</button>' : ''}`;
  toast.undo = undo; t.classList.add('on'); if (t.showPopover) { try { t.hidePopover(); } catch (e) { /* it was closed */ } t.showPopover(); } /* above the panels */ clearTimeout(toastTimer); toastTimer = setTimeout(() => hideToast(), undo ? 5000 : 3500);
}
/* Change with Undo: undoing gets a new timestamp, so it also wins when merging devices */
function change(msg, fn) {
  const before = JSON.stringify(state); fn(); save(); render();
  if (msg) toast(msg, () => {
    const old = JSON.parse(before), now = Date.now();
    for (const k of ['habits', 'deadlines']) for (const x of state[k]) {
      const o = old[k].find((y) => y.id === x.id);
      if (!o) { x.del = 1; x.u = now; old[k].push(x); } else if (JSON.stringify(o) !== JSON.stringify(x)) o.u = now;
    }
    for (const d of Object.keys(state.log)) for (const id of Object.keys(state.log[d])) {
      const e = C.entry(old, id, d), n = state.log[d][id];
      if (e.n !== n.n || e.m !== n.m || e.s !== n.s) C.setEntry(old, id, d, e, now);
    }
    state = old; save(); render(); toast(tr('Annullato.', 'Undone.'));
  });
}

/* ---------- Building blocks ---------- */
function ringSvg(f, w, segs) {
  const r = 50 - w / 2, len = 2 * Math.PI * r;
  const gap = segs > 1 && segs <= 8 ? `<g stroke="#000" stroke-width="2.5">${Array.from({ length: segs }, (_, i) => `<path d="M50 -1V${w + 1}" transform="rotate(${360 / segs * i} 50 50)"/>`).join('')}</g>` : '';
  return `<svg class="r" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-width="${w}"><circle cx="50" cy="50" r="${r}" stroke="var(--track)"/>${f > 0 ? `<circle class="arc" cx="50" cy="50" r="${r}" stroke="currentColor" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - Math.min(1, f))}" transform="rotate(-90 50 50)"/>` : ''}</g>${gap}</svg>`;
}
const habits = () => C.active(state.habits);
const H = (id) => state.habits.find((h) => h.id === id && !h.del);
const streakText = (n, h) => (h.period === 'week' ? num(n, 'settimana', 'settimane', 'week', 'weeks') : num(n, 'giorno', 'giorni', 'day', 'days'));
/* Daily and weekly goals always in two separate groups */
function byPeriod(list, row, cls, dayNote, weekNote) {
  return [['day', tr('Ogni giorno', 'Every day'), dayNote], ['week', tr('Ogni settimana', 'Every week'), weekNote]].map(([k, title, note]) => {
    const xs = list.filter((h) => h.period === k);
    return xs.length ? `<section class="group"><div class="gh"><h2>${title}</h2>${note ? `<span>${note}</span>` : ''}</div><div class="${cls}">${xs.map(row).join('')}</div></section>` : '';
  }).join('');
}
function progress(h, d) {
  const c = h.period === 'week' ? C.weekCount(state, h, C.monday(d)) : C.count(C.entry(state, h.id, d));
  return { c, f: c / h.target };
}
const AREA_COLOR = { esami: 'blu', tesi: 'viola', lavoro: 'verde', viaggi: 'arancio', altro: 'azzurro' };
function when(x) {
  const n = C.diff(day, x.date);
  if (x.done) return [tr('Fatto', 'Done'), ''];
  if (n < 0) return [n === -1 ? tr('Ieri', 'Yesterday') : tr(`${-n} giorni fa`, `${-n} days ago`), 'late'];
  return n === 0 ? [tr('Oggi', 'Today'), ''] : n === 1 ? [tr('Domani', 'Tomorrow'), ''] : [tr(`${n} giorni`, `${n} days`), ''];
}
const deadRow = (x) => { const [w, cls] = when(x); return `<div class="row c-${AREA_COLOR[x.area]} ${x.done ? 'isdone' : ''}">
  <button class="check" data-a="dl-done" data-id="${esc(x.id)}" aria-pressed="${!!x.done}" aria-label="${esc(x.title)}: ${tr('segna come fatto', 'mark as done')}"><i>${x.done ? svg(UI.ok) : ''}</i></button>
  <button class="t" data-a="dl-edit" data-id="${esc(x.id)}" style="text-align:left"><b>${esc(x.title)}</b><span>${x.approx ? tr('circa ', 'around ') : ''}${esc(fmt(x.date, { weekday: 'short', day: 'numeric', month: 'long' }))}${x.note ? ' · ' + esc(x.note) : ''}</span></button>
  <span class="big ${cls}">${w}</span></div>`; };
const deadlines = () => state.deadlines.filter((x) => !x.del).sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
const head = (t, s, btn) => `<header class="head"><div><h1>${t}</h1><p class="sub">${s}</p></div>${btn || `<button class="round" data-a="settings" aria-label="${tr('Impostazioni', 'Settings')}">${svg(UI.cog)}</button>`}</header>`;
const notice = (t, b) => `<div class="notice">${t}${b ? `<div class="btns">${b}</div>` : ''}</div>`;
const exportAge = () => { const v = get(KEY_EXPORT); return v && C.isDate(v) ? C.diff(v, day) : null; };
const exportText = () => { const a = exportAge(); return a === null ? tr('Non hai ancora esportato un backup.', 'You haven’t exported a backup yet.') : a === 0 ? tr('Ultimo backup esportato oggi.', 'Last backup exported today.') : a === 1 ? tr('Ultimo backup esportato ieri.', 'Last backup exported yesterday.') : tr(`Ultimo backup esportato ${a} giorni fa.`, `Last backup exported ${a} days ago.`); };
const hasMarks = () => Object.keys(state.log).length > 0;
const iosBrowser = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;

/* ---------- Screens ---------- */
function vOggi() {
  const mon = C.monday(sel), list = habits(), daily = list.filter((h) => h.period === 'day');
  let o = head(sel === day ? tr('Oggi', 'Today') : sel === C.add(day, -1) ? tr('Ieri', 'Yesterday') : cap(fmt(sel, { weekday: 'long' })), esc(long(sel)));
  if (!storageOk) o += notice(tr('Questo dispositivo non permette di salvare i dati, per esempio perché la navigazione è privata.', 'This device doesn’t allow saving data, for example because browsing is private.'));
  if (updateReady) o += notice(tr('È pronta una nuova versione.', 'A new version is ready.'), `<button class="btn main" data-a="update">${tr('Aggiorna', 'Update')}</button>`);
  if (!get(KEY_HELLO) && !hasMarks()) o += iosBrowser
    ? notice(tr('Prima di iniziare tocca <b>Condividi</b> e poi <b>Aggiungi alla schermata Home</b>. L’app installata ha un archivio suo: quello che segni qui in Safari non ci arriva.', 'Before you start, tap <b>Share</b> and then <b>Add to Home Screen</b>. The installed app has its own storage: what you mark here in Safari won’t get there.'), `<button class="btn" data-a="hello">${tr('Ho capito', 'Got it')}</button>`)
    : notice(tr('Tocca un cerchio per segnare. Tienilo premuto per la versione minima, tocca il nome per i dettagli. Se hai già un file con i tuoi dati, importalo.', 'Tap a circle to mark it. Hold it for the minimum version, tap the name for details. If you already have a file with your data, import it.'), `<button class="btn main" data-a="import">${tr('Importa i dati', 'Import data')}</button><button class="btn" data-a="hello">${tr('Inizio da qui', 'Start here')}</button>`);
  const sunday = new Date(day + 'T00:00:00Z').getUTCDay() === 0 && sel === day && !(state.reviews[C.monday(day)] || { a: [] }).a.some(Boolean);
  if (!sunday && hasMarks() && (exportAge() === null ? Object.keys(state.log).length >= EXPORT_DAYS : exportAge() >= EXPORT_DAYS))
    o += notice(exportText(), `<button class="btn main" data-a="export">${tr('Esporta backup', 'Export backup')}</button>`);
  if (sunday)
    o += notice(tr('È domenica: 15 minuti per la revisione della settimana.', 'It’s Sunday: 15 minutes for the weekly review.'), `<button class="btn main" data-a="tab" data-v="revisione">${tr('Rispondi alle 5 domande', 'Answer the 5 questions')}</button>`);

  o += `<div class="strip" role="group" aria-label="${tr('Giorni della settimana', 'Days of the week')}">` + Array.from({ length: 7 }, (_, i) => {
    const d = C.add(mon, i), valid = daily.filter((h) => C.dayStatus(state, h, d) !== 'skip');
    const f = valid.length ? valid.reduce((t, h) => t + Math.min(1, progress(h, d).f), 0) / valid.length : 0;
    return `<button data-a="day" data-v="${d}" ${d > day ? 'disabled' : ''} ${d === sel ? 'aria-current="date"' : ''} aria-label="${esc(long(d))}"><span>${weekdays()[i]}</span><span class="n c-blu" style="${d === sel ? '' : 'color:var(--ink)'}"><span style="color:var(--blu);position:absolute;inset:0">${d > day ? '' : ringSvg(f, 7)}</span><span style="position:relative">${+d.slice(8)}</span></span></button>`;
  }).join('') + '</div>';

  const row = (h) => {
    const p = progress(h, sel), st = C.dayStatus(state, h, sel), sk = C.streak(state, h, day), name = esc(tx(h, 'name'));
    const off = st === 'skip' ? (C.isPaused(h, sel) ? tr('In pausa', 'Paused') : tr('Non previsto', 'Not planned')) : '';
    const word = st === 'min' ? tr('Minimo', 'Minimum') : st === 'done' ? tr('Fatto', 'Done') : tr('Da fare', 'To do');
    const counted = h.target > 1 || h.period === 'week', unit = tx(h, 'unit') || tr('volte', 'times');
    const right = off ? `<span class="side"><small>${off}</small></span>` : counted ? `<span class="side"><b>${p.c}/${h.target}</b><small>${esc(unit)}</small></span>` : `<span class="side"><small>${word}</small></span>`;
    const line = sel === day && sk.risk ? `<span class="info risk">${tr('Non saltare due volte di fila', 'Don’t skip twice in a row')}</span>` : sk.n > 0 ? `<span class="info">${tr('Serie', 'Streak')}: ${streakText(sk.n, h)}</span>` : '';
    return `<div class="habit c-${h.color}"><button class="ring ${st}" data-a="tap" data-hold="${esc(h.id)}" data-id="${esc(h.id)}" aria-label="${name}, ${off || (counted ? `${p.c} ${tr('di', 'of')} ${h.target} ${esc(unit)}` : word)}. ${tr('Tocca per segnare', 'Tap to mark')}">${ringSvg(p.f, 7, h.target)}<span class="disc">${icon(h.icon)}</span></button>
      <button class="label" data-a="habit" data-id="${esc(h.id)}" aria-label="${tr('Dettagli di', 'Details of')} ${name}"><span class="txt"><span class="name">${name}</span>${h.goal ? `<span class="goal">${esc(tx(h, 'goal'))}</span>` : ''}${line}</span>${right}</button></div>`;
  };
  const full = (xs) => xs.filter((h) => C.dayStatus(state, h, sel) !== 'skip' && progress(h, sel).f >= 1).length;
  const planned = daily.filter((h) => C.dayStatus(state, h, sel) !== 'skip').length, left = C.diff(day, C.add(mon, 6)) + 1;
  o += byPeriod(list, (h) => row(h), 'list',
    planned ? tr(`${full(daily)} di ${planned} completati`, `${full(daily)} of ${planned} complete`) : '',
    mon === C.monday(day) ? (left === 1 ? tr('Ultimo giorno', 'Last day') : tr(`${left} giorni rimasti`, `${left} days left`)) : `${short(mon)} – ${short(C.add(mon, 6))}`);
  if (!list.length) o += `<p class="empty">${tr('Nessuna abitudine. Tocca + per aggiungerne una.', 'No habits yet. Tap + to add one.')}</p>`;

  const next = deadlines().filter((x) => !x.done).slice(0, 3);
  if (next.length) o += `<section class="sec"><h2>${tr('Prossime scadenze', 'Next deadlines')}</h2><div class="card">${next.map(deadRow).join('')}</div></section>`;
  return o;
}
function vScadenze() {
  const all = deadlines(), open = all.filter((x) => !x.done), done = all.filter((x) => x.done);
  const next = open.find((x) => x.date >= day);
  let o = head(tr('Scadenze', 'Deadlines'), next ? `${tr('La prossima', 'Next')}: ${esc(next.title)}` : tr('Esami, tesi, lavoro e viaggi', 'Exams, thesis, work and trips'));
  if (!open.length) o += `<p class="empty">${tr('Nessuna scadenza aperta. Tocca + per aggiungerne una.', 'No open deadlines. Tap + to add one.')}</p>`;
  const groups = new Map();
  for (const x of open) { const k = x.date < day ? tr('Da recuperare', 'Overdue') : cap(fmt(x.date, { month: 'long', year: 'numeric' })); groups.set(k, [...(groups.get(k) || []), x]); }
  for (const [k, xs] of groups) o += `<section class="sec"><h2>${k}</h2><div class="card">${xs.map(deadRow).join('')}</div></section>`;
  if (done.length) o += `<section class="sec"><button class="btn" data-a="toggle-done" aria-expanded="${showDone}">${showDone ? tr('Nascondi completate', 'Hide completed') : tr('Mostra completate', 'Show completed')} (${done.length})</button>${showDone ? `<div class="card" style="margin-top:12px">${done.map(deadRow).join('')}</div>` : ''}</section>`;
  return o;
}
function hints(mon) {
  const c = (id) => { const h = H(id); return h ? C.weekCount(state, h, mon) : null; };
  const st = c('studio'), ri = c('ricerca'), or = c('orario'), al = c('allenamenti');
  return [[st !== null && tr(`${st} ${st === 1 ? 'blocco' : 'blocchi'} di studio`, `${st} study ${st === 1 ? 'block' : 'blocks'}`), ri !== null && tr(`${ri} di ricerca`, `${ri} research`)].filter(Boolean).join(', '), or !== null ? tr(`${or} sere su 7`, `${or} of 7 nights`) : '', al !== null ? tr(`${al} allenamenti segnati`, `${al} workouts marked`) : '', '', ''];
}
function vRevisione() {
  const cur = C.monday(day), end = C.add(revWeek, 6), rv = state.reviews[revWeek] || { a: [] }, hs = hints(revWeek);
  let o = head(tr('Revisione', 'Review'), tr('Ogni domenica, 15 minuti', 'Every Sunday, 15 minutes'));
  o += `<div class="weeknav"><button class="round" data-a="rev" data-v="-7" aria-label="${tr('Settimana precedente', 'Previous week')}">${svg(UI.sx)}</button><span>${short(revWeek)} – ${short(end)}</span><button class="round" data-a="rev" data-v="7" aria-label="${tr('Settimana successiva', 'Next week')}" ${revWeek >= cur ? 'disabled' : ''}>${svg(UI.dx)}</button></div>`;
  o += byPeriod(habits(), (h) => {
    const n = h.period === 'week' ? C.weekCount(state, h, revWeek) : Array.from({ length: 7 }, (_, i) => C.dayStatus(state, h, C.add(revWeek, i))).filter((s) => s === 'done' || s === 'min').length;
    return `<button class="row c-${h.color}" data-a="habit" data-id="${esc(h.id)}"><span class="badge">${icon(h.icon)}</span><span class="t"><b>${esc(tx(h, 'name'))}</b>${h.goal ? `<span>${esc(tx(h, 'goal'))}</span>` : ''}<span class="dots">${Array.from({ length: 7 }, (_, i) => `<i class="${C.dayStatus(state, h, C.add(revWeek, i))}"></i>`).join('')}</span></span><span class="big">${n}/${h.period === 'week' ? h.target : 7}<small>${h.period === 'week' ? esc(tx(h, 'unit') || tr('volte', 'times')) : tr('giorni', 'days')}</small></span></button>`;
  }, 'card') + `<p class="foot">${tr('Colore pieno: fatto. Colore scuro: versione minima. Cerchio vuoto: pausa o non previsto.', 'Bright: done. Dark: minimum version. Empty circle: paused or not planned.')}</p>`;
  o += `<section class="sec"><h2>${tr('Le 5 domande', 'The 5 questions')}</h2><div class="card">` + questions().map((q, i) => `<div class="q"><label for="q${i}">${q}</label>${hs[i] ? `<p class="hint">${esc(hs[i])}</p>` : ''}<textarea id="q${i}" data-q="${i}" maxlength="2000">${esc(rv.a[i] || '')}</textarea></div>`).join('') + `</div><p class="foot">${tr('Le risposte si salvano mentre scrivi.', 'Answers are saved as you type.')}</p></section>`;
  o += `<div class="btns"><button class="btn main wide" data-a="export">${tr('Esporta backup', 'Export backup')}</button></div>`;
  return o;
}
function render() {
  const s = $('#scroll'), y = s.scrollTop;
  $('#view').innerHTML = tab === 'oggi' ? vOggi() : tab === 'scadenze' ? vScadenze() : vRevisione();
  $('#dock').innerHTML = `<div class="tabs">${[['oggi', tr('Oggi', 'Today')], ['scadenze', tr('Scadenze', 'Deadlines')], ['revisione', tr('Revisione', 'Review')]].map(([k, l]) => `<button data-a="tab" data-v="${k}" ${tab === k ? 'aria-current="page"' : ''}>${svg(UI[k])}${l}</button>`).join('')}</div>${tab === 'revisione' ? '' : `<button class="fab" data-a="add" aria-label="${tab === 'oggi' ? tr('Nuova abitudine', 'New habit') : tr('Nuova scadenza', 'New deadline')}">${svg(UI.piu)}</button>`}`;
  s.scrollTop = y;
}

/* ---------- Panels ---------- */
const sheet = $('#sheet');
function open(title, body) {
  $('#sheet-body').innerHTML = `<div class="sh"><h2 id="sheet-title" tabindex="-1" autofocus style="outline:0">${esc(title)}</h2><button class="round" data-a="close" aria-label="${tr('Chiudi', 'Close')}">${svg(UI.x)}</button></div>${body}`;
  if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0;
}
const close = () => { if (sheet.open) sheet.close(); };
sheet.addEventListener('click', (e) => { if (e.target === sheet) close(); });

function sHabit(id) {
  const h = H(id); if (!h) return close();
  const sk = C.streak(state, h, day), e = C.entry(state, id, sel), paused = C.isPaused(h, day);
  const m0 = sel.slice(0, 8) + '01', next = C.add(m0, 32).slice(0, 8) + '01', lead = C.diff(C.monday(m0), m0);
  let cal = [...weekdays()].map((x) => `<span>${x}</span>`).join('') + '<b></b>'.repeat(lead);
  for (let d = m0; d < next; d = C.add(d, 1)) cal += `<i class="${C.dayStatus(state, h, d)} ${d > day ? 'off' : ''} ${d === sel ? 'now' : ''}">${+d.slice(8)}</i>`;
  open(tx(h, 'name'), `<div class="c-${h.color}">${h.goal ? `<p style="font-weight:600">${esc(tx(h, 'goal'))}</p>` : ''}${h.note ? `<p class="sub">${esc(tx(h, 'note'))}</p>` : ''}${h.minText || (h.min && h.min < h.target) ? `<p class="sub">${tr('Versione minima', 'Minimum version')}: ${esc(tx(h, 'minText') || `${h.min} ${tr('di', 'of')} ${h.target} ${tx(h, 'unit')}`)}</p>` : ''}
    <div class="stats"><div><b>${sk.n}</b><span>${tr('serie ora', 'current streak')}</span></div><div><b>${sk.best}</b><span>${tr('serie migliore', 'best streak')}</span></div><div><b>${sk.tot ? Math.round(sk.ok / sk.tot * 100) + '%' : '–'}</b><span>${h.period === 'week' ? tr('settimane riuscite', 'weeks kept') : tr('giorni riusciti', 'days kept')}</span></div></div>
    <h3 style="margin:18px 0 10px">${cap(fmt(sel, { month: 'long', year: 'numeric' }))}</h3><div class="cal">${cal}</div>
    <h3 style="margin:22px 0 10px">${esc(long(sel))}</h3><div class="card">
      <button class="row act" data-a="d-plus" data-id="${esc(id)}">${tr('Aggiungi un segno (ora', 'Add a mark (now')} ${C.count(e)})</button>
      ${h.minText ? `<button class="row act" data-a="d-min" data-id="${esc(id)}">${tr('Segna la versione minima', 'Mark the minimum version')}</button>` : ''}
      ${C.count(e) ? `<button class="row act" data-a="d-minus" data-id="${esc(id)}">${tr('Togli un segno', 'Remove a mark')}</button>` : ''}
      <button class="row act" data-a="d-skip" data-id="${esc(id)}">${e.s ? tr('Rimetti come previsto', 'Plan it again') : tr('Non previsto in questo giorno', 'Not planned on this day')}</button></div>
    <p class="foot">${tr('Un giorno non previsto, per esempio con molte lezioni, non interrompe la serie.', 'A day that isn’t planned, for example one full of lectures, doesn’t break the streak.')}</p>
    <div class="btns"><button class="btn main" data-a="h-edit" data-id="${esc(id)}">${tr('Modifica', 'Edit')}</button><button class="btn" data-a="h-pause" data-id="${esc(id)}">${paused ? tr('Riprendi', 'Resume') : tr('Metti in pausa', 'Pause')}</button></div></div>`);
}
const field = (l, inner) => `<label class="f"><span>${l}</span>${inner}</label>`;
function sHabitForm(id) {
  const h = id ? H(id) : { name: '', goal: '', icon: 'stella', color: C.COLORS[habits().length % 8], period: 'day', target: 1, perDay: 1, unit: '', min: 0, minText: '', note: '' };
  if (!h) return;
  open(id ? tr('Modifica abitudine', 'Edit habit') : tr('Nuova abitudine', 'New habit'), `<form data-form="habit" data-id="${esc(id || '')}">
    ${field(tr('Nome', 'Name'), `<input type="text" name="name" required maxlength="40" value="${esc(tx(h, 'name'))}" autocomplete="off">`)}
    ${field(tr('Obiettivo preciso (si legge in Oggi)', 'Exact goal (shown in Today)'), `<input type="text" name="goal" maxlength="80" placeholder="${tr('Blocchi da 50 minuti', '50-minute blocks')}" value="${esc(tx(h, 'goal'))}" autocomplete="off">`)}
    <fieldset class="f"><legend>${tr('Quando', 'When')}</legend><div class="seg">${[['day', tr('Ogni giorno', 'Every day')], ['week', tr('Ogni settimana', 'Every week')]].map(([v, l]) => `<label><input type="radio" name="period" value="${v}" ${h.period === v ? 'checked' : ''}>${l}</label>`).join('')}</div></fieldset>
    <div class="two">${field(tr('Quante volte', 'How many times'), `<input type="number" name="target" min="1" max="50" required inputmode="numeric" value="${h.target}">`)}${field(tr('Unità (facoltativa)', 'Unit (optional)'), `<input type="text" name="unit" maxlength="20" placeholder="${tr('blocchi, sere…', 'blocks, nights…')}" value="${esc(tx(h, 'unit'))}">`)}</div>
    <div class="only-week">${field(tr('Massimo al giorno', 'Maximum per day'), `<input type="number" name="perDay" min="1" max="50" required inputmode="numeric" value="${h.perDay}">`)}</div>
    <div class="two">${field(tr('Minimo per salvare la serie', 'Minimum to keep the streak'), `<input type="number" name="min" min="0" max="50" required inputmode="numeric" value="${h.min}">`)}${field(tr('Versione minima', 'Minimum version'), `<input type="text" name="minText" maxlength="80" placeholder="${tr('20 minuti a casa', '20 minutes at home')}" value="${esc(tx(h, 'minText'))}">`)}</div>
    <p class="foot" style="padding:0 0 14px">${tr('Il minimo è un numero di volte: 0 se non serve. La versione minima è una forma più leggera, che segni tenendo premuto il cerchio.', 'The minimum is a number of times: 0 if you don’t need it. The minimum version is a lighter form, which you mark by holding the circle.')}</p>
    ${field(tr('Nota', 'Note'), `<input type="text" name="note" maxlength="300" value="${esc(tx(h, 'note'))}">`)}
    <fieldset class="f"><legend>${tr('Icona', 'Icon')}</legend><div class="pick">${Object.keys(ICONS).map((k) => `<label><input type="radio" name="icon" value="${k}" aria-label="${tr(k, ICON_EN[k])}" ${h.icon === k ? 'checked' : ''}>${icon(k)}</label>`).join('')}</div></fieldset>
    <fieldset class="f"><legend>${tr('Colore', 'Colour')}</legend><div class="pick">${C.COLORS.map((k) => `<label class="sw c-${k}"><input type="radio" name="color" value="${k}" aria-label="${tr(k, COLOR_EN[k])}" ${h.color === k ? 'checked' : ''}></label>`).join('')}</div></fieldset>
    <button class="btn main wide">${tr('Salva', 'Save')}</button></form>${id ? `<div class="btns"><button class="btn danger wide" data-a="h-del" data-id="${esc(id)}">${tr('Rimuovi abitudine', 'Remove habit')}</button></div>` : ''}`);
}
function sDeadForm(id) {
  const x = id ? state.deadlines.find((y) => y.id === id) : { title: '', date: day, approx: 0, area: 'esami', note: '' };
  if (!x) return;
  open(id ? tr('Modifica scadenza', 'Edit deadline') : tr('Nuova scadenza', 'New deadline'), `<form data-form="dead" data-id="${esc(id || '')}">
    ${field(tr('Titolo', 'Title'), `<input type="text" name="title" required maxlength="100" value="${esc(x.title)}" autocomplete="off">`)}
    <div class="two">${field(tr('Data', 'Date'), `<input type="date" name="date" required value="${x.date}">`)}${field('Area', `<select name="area">${C.AREAS.map((k) => [k, areaName(k)]).map(([k, l]) => `<option value="${k}" ${x.area === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}</div>
    <label class="sw-row"><input type="checkbox" name="approx" ${x.approx ? 'checked' : ''}>${tr('Data indicativa', 'Approximate date')}</label>
    ${field(tr('Nota', 'Note'), `<input type="text" name="note" maxlength="300" value="${esc(x.note)}">`)}
    <button class="btn main wide">${tr('Salva', 'Save')}</button></form>${id ? `<div class="btns"><button class="btn danger wide" data-a="dl-del" data-id="${esc(id)}">${tr('Elimina scadenza', 'Delete deadline')}</button></div>` : ''}`);
}
function sSettings() {
  const hs = habits(), all = hs.length && hs.every((h) => C.isPaused(h, day));
  open(tr('Impostazioni', 'Settings'), `<h3 style="margin-bottom:10px">${tr('Lingua', 'Language')}</h3><div class="seg">${[['it', 'Italiano'], ['en', 'English']].map(([k, l]) => `<button data-a="lang" data-v="${k}" lang="${k}" aria-pressed="${lang === k}">${l}</button>`).join('')}</div>
    <h3 style="margin:24px 0 10px">Backup</h3><div class="card">
      <button class="row act" data-a="export">${tr('Esporta backup', 'Export backup')}</button><button class="row act" data-a="import">${tr('Importa backup', 'Import backup')}</button>
      <button class="row act" data-a="copy">${tr('Copia backup come testo', 'Copy backup as text')}</button><button class="row act" data-a="paste">${tr('Incolla backup', 'Paste backup')}</button>
      ${copies().length ? `<button class="row act" data-a="copies">${tr('Copie automatiche', 'Automatic copies')}</button>` : ''}</div>
    <p class="foot">${exportText()} ${tr('Per passare i dati a un altro dispositivo, esporta qui, importa di là e scegli Unisci. L’app tiene anche una copia al giorno, ma solo su questo dispositivo.', 'To move your data to another device, export here, import there and choose Merge. The app also keeps one copy a day, but only on this device.')}</p>
    <h3 style="margin:24px 0 10px">${tr('Abitudini', 'Habits')}</h3>${byPeriod(hs, (h, i) => `<div class="row c-${h.color}"><span class="badge">${icon(h.icon)}</span><button class="t" data-a="h-edit" data-id="${esc(h.id)}" style="text-align:left"><b>${esc(tx(h, 'name'))}</b>${C.isPaused(h, day) ? `<span>${tr('In pausa', 'Paused')}</span>` : ''}</button>${i ? `<button class="round" data-a="h-up" data-id="${esc(h.id)}" aria-label="${tr('Sposta su', 'Move up')} ${esc(tx(h, 'name'))}">${svg(UI.su)}</button>` : ''}</div>`, 'card')}<div class="btns"><button class="btn wide" data-a="h-new">${tr('Aggiungi abitudine', 'Add habit')}</button></div>
    <div class="btns"><button class="btn wide" data-a="pause-all" data-v="${all ? 'off' : 'on'}">${all ? tr('Riprendi tutte le abitudini', 'Resume all habits') : tr('Metti tutto in pausa', 'Pause everything')}</button></div>
    <p class="foot">${tr('In pausa le serie restano ferme: utile per malattia, viaggi o sessione d’esame. Il giorno cambia alle 3 di notte.', 'While paused, streaks stay as they are: useful when you’re ill, travelling or in exam season. The day changes at 3 am.')}</p>
    <p class="foot">Goals, ${tr('versione', 'version')} ${APP_VERSION}</p>`);
}
function sCopies() {
  open(tr('Copie automatiche', 'Automatic copies'), `<p class="sub" style="margin-bottom:12px">${tr('I dati com’erano prima della prima modifica di ogni giorno.', 'Your data as it was before the first change of each day.')}</p><div class="card">${copies().map((x, i) => `<button class="row act" data-a="restore" data-v="${i}">${esc(long(x.day))}, ${tr('ore', 'at')} ${esc(new Date(x.at).toLocaleTimeString(tr('it-IT', 'en-GB'), { hour: '2-digit', minute: '2-digit' }))}</button>`).join('')}</div>`);
}

/* ---------- Backup ---------- */
const backupText = () => JSON.stringify({ app: 'goals', exported: new Date().toISOString(), ...state });
async function exportBackup() {
  const name = `goals-backup-${day}.json`, file = new File([backupText()], name, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; return download(file); }
  } else download(file);
  exported();
}
function download(file) { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); exported(); }
function exported() { put(KEY_EXPORT, day); render(); if (sheet.open) sSettings(); toast(tr('Backup esportato.', 'Backup exported.')); }
let incoming = null;
function offer(text) {
  const s = C.clean(readJson(text));
  if (!s) return toast(tr('Questo non è un backup di Goals.', 'This isn’t a Goals backup.'));
  if (s.tooNew) return toast(tr('Il backup viene da una versione più recente. Aggiorna l’app.', 'This backup comes from a newer version. Update the app.'));
  incoming = s;
  const days = Object.keys(s.log).length;
  open(tr('Importa backup', 'Import backup'), `<p class="sub">${tr('Contiene', 'It contains')} ${num(C.active(s.habits).length, 'abitudine', 'abitudini', 'habit', 'habits')}, ${num(s.deadlines.filter((x) => !x.del).length, 'scadenza', 'scadenze', 'deadline', 'deadlines')} ${tr('e', 'and')} ${num(days, 'giorno segnato', 'giorni segnati', 'marked day', 'marked days')}.</p>
    <div class="btns"><button class="btn main wide" data-a="imp-merge">${tr('Unisci ai dati di questo dispositivo', 'Merge with the data on this device')}</button><button class="btn wide" data-a="imp-replace">${tr('Sostituisci tutto', 'Replace everything')}</button></div>
    <p class="foot">${tr('Unendo, di ogni voce resta la modifica più recente. Prima di importare l’app salva una copia dei dati attuali.', 'When merging, the latest edit of each item wins. Before importing, the app saves a copy of your current data.')}</p>`);
}
function applyImport(replace) {
  if (!incoming) return;
  autoCopy(true); state = replace ? incoming : C.merge(state, incoming); incoming = null;
  put(KEY_HELLO, '1'); save(); close(); render(); toast(replace ? tr('Backup ripristinato.', 'Backup restored.') : tr('Dati uniti.', 'Data merged.'));
}
$('#file').addEventListener('change', async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (f.size > 2e7) return toast(tr('Il file è troppo grande.', 'The file is too large.')); offer(await f.text()); });

/* ---------- Actions ---------- */
let sure = null;
function confirmTap(el, label) { /* a second tap confirms, without browser dialogs */
  if (sure === el) { sure = null; return true; }
  sure = el; const t = el.textContent; el.textContent = label; setTimeout(() => { if (sure === el) sure = null; el.textContent = t; }, 3500); return false;
}
const find = (id) => state.deadlines.find((x) => x.id === id);
const A = {
  tab(el) { hideToast(); tab = el.dataset.v; if (tab === 'revisione') revWeek = C.monday(day); if (tab === 'oggi') sel = day; $('#scroll').scrollTop = 0; render(); },
  day(el) { sel = el.dataset.v; render(); },
  tap(el) { const h = H(el.dataset.id), full = C.count(C.entry(state, h.id, sel)) >= C.dayMax(h); change(`${tx(h, 'name')}: ${full ? tr('segno tolto.', 'mark removed.') : tr('segnato.', 'marked.')}`, () => C.tap(state, h, sel)); },
  habit: (el) => sHabit(el.dataset.id), close, settings: sSettings, 'h-new': () => sHabitForm(), 'h-edit': (el) => sHabitForm(el.dataset.id),
  add: () => (tab === 'oggi' ? sHabitForm() : sDeadForm()), 'dl-edit': (el) => sDeadForm(el.dataset.id),
  'd-plus'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); if (C.count(e) >= 50) return; change('', () => C.setEntry(state, h.id, sel, { n: e.n + 1, m: e.m })); sHabit(h.id); },
  'd-min'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); change('', () => C.setEntry(state, h.id, sel, { n: e.n, m: e.m + 1 })); sHabit(h.id); },
  'd-minus'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); change('', () => C.setEntry(state, h.id, sel, e.m ? { n: e.n, m: e.m - 1 } : { n: e.n - 1, m: 0 })); sHabit(h.id); },
  'd-skip'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); change('', () => C.setEntry(state, h.id, sel, { n: e.n, m: e.m, s: !e.s })); sHabit(h.id); },
  'h-pause'(el) { const h = H(el.dataset.id); change('', () => (C.isPaused(h, day) ? C.resume(h, day) : C.pause(h, day))); sHabit(h.id); },
  'h-del'(el) { if (!confirmTap(el, tr('Tocca ancora per rimuovere', 'Tap again to remove'))) return; const h = H(el.dataset.id); close(); change(`${tx(h, 'name')}: ${tr('rimossa.', 'removed.')}`, () => { h.del = 1; h.u = Date.now(); }); },
  'h-up'(el) { const hs = habits(), i = hs.findIndex((h) => h.id === el.dataset.id), j = hs.findLastIndex((h, k) => k < i && h.period === hs[i].period); if (j < 0) return; const now = Date.now(); [hs[j], hs[i]] = [hs[i], hs[j]]; hs.forEach((h, k) => { if (h.order !== k) { h.order = k; h.u = now; } }); save(); render(); const y = sheet.scrollTop; sSettings(); sheet.scrollTop = y; },
  'pause-all'(el) { const on = el.dataset.v === 'on'; close(); change(on ? tr('Tutto in pausa.', 'Everything is paused.') : tr('Si riparte.', 'Back on track.'), () => habits().forEach((h) => { if (on) C.pause(h, day); else if (C.isPaused(h, day)) C.resume(h, day); })); },
  'dl-done'(el) { const x = find(el.dataset.id); change(x.done ? tr('Riaperta.', 'Reopened.') : tr('Fatto!', 'Done!'), () => { x.done = x.done ? null : day; x.u = Date.now(); }); },
  'dl-del'(el) { if (!confirmTap(el, tr('Tocca ancora per eliminare', 'Tap again to delete'))) return; const x = find(el.dataset.id); close(); change(tr('Scadenza eliminata.', 'Deadline deleted.'), () => { x.del = 1; x.u = Date.now(); }); },
  'toggle-done'() { showDone = !showDone; render(); },
  rev(el) { revWeek = C.add(revWeek, +el.dataset.v); render(); },
  export: exportBackup, import: () => $('#file').click(),
  async copy() { try { await navigator.clipboard.writeText(backupText()); toast(tr('Backup copiato: incollalo in una nota.', 'Backup copied: paste it into a note.')); } catch (e) { toast(tr('Copia non riuscita: usa Esporta backup.', 'Copy failed: use Export backup.')); } },
  paste: () => open(tr('Incolla backup', 'Paste backup'), `<form data-form="paste"><textarea name="text" required style="min-height:160px;margin:0 0 14px" aria-label="${tr('Testo del backup', 'Backup text')}"></textarea><button class="btn main wide">${tr('Continua', 'Continue')}</button></form>`),
  copies: sCopies, restore(el) { const c = copies()[+el.dataset.v]; if (c) offer(c.data); },
  'imp-merge': () => applyImport(false), 'imp-replace': () => applyImport(true),
  lang(el) { lang = el.dataset.v; put(KEY_LANG, lang); applyLang(); render(); sSettings(); },
  hello() { put(KEY_HELLO, '1'); render(); }, update() { if (updateReady) updateReady.postMessage({ type: 'SKIP_WAITING' }); },
  undo() { hideToast(); if (toast.undo) toast.undo(); }
};
let held = false;
document.addEventListener('click', (e) => { if (held) { held = false; e.preventDefault(); return; } const el = e.target.closest('[data-a]'); if (el && Object.hasOwn(A, el.dataset.a)) A[el.dataset.a](el); });
document.addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target, v = new FormData(f), id = f.dataset.id, int = (k) => Math.min(50, Math.max(0, parseInt(v.get(k), 10) || 0)), txt = (k) => String(v.get(k) || '').trim();
  if (f.dataset.form === 'paste') return offer(txt('text'));
  if (f.dataset.form === 'habit') {
    if (!txt('name')) return;
    const o = { name: txt('name'), goal: txt('goal'), period: v.get('period'), target: Math.max(1, int('target')), perDay: Math.max(1, int('perDay')), unit: txt('unit'), min: int('min'), minText: txt('minText'), note: txt('note'), icon: v.get('icon') || 'stella', color: v.get('color') || 'blu', u: Date.now() };
    close(); change(id ? tr('Abitudine modificata.', 'Habit updated.') : tr('Abitudine aggiunta.', 'Habit added.'), () => { if (id) Object.assign(H(id), o); else state.habits.push({ id: uid(), pauses: [], created: day, order: Math.max(-1, ...state.habits.map((h) => h.order)) + 1, ...o }); });
  } else {
    if (!txt('title') || !C.isDate(v.get('date'))) return;
    const o = { title: txt('title'), date: v.get('date'), approx: v.get('approx') ? 1 : 0, area: v.get('area'), note: txt('note'), u: Date.now() };
    close(); change(id ? tr('Scadenza modificata.', 'Deadline updated.') : tr('Scadenza aggiunta.', 'Deadline added.'), () => { if (id) Object.assign(find(id), o); else state.deadlines.push({ id: uid(), done: null, ...o }); });
  }
});
document.addEventListener('input', (e) => {
  const i = e.target.dataset && e.target.dataset.q; if (i === undefined) return;
  const r = state.reviews[revWeek] || { a: Array(C.QUESTIONS).fill('') }; r.a[+i] = e.target.value; r.u = Date.now(); state.reviews[revWeek] = r; save();
});
/* Long press (or right click on a computer): minimum version, or the details if the habit has none */
let hold = null;
const endHold = () => { if (hold) { clearTimeout(hold.t); hold = null; } };
function minimum(id) {
  const h = H(id); if (!h) return;
  if (!h.minText) return sHabit(id);
  if (C.count(C.entry(state, id, sel)) >= C.dayMax(h)) return toast(tr('Per questo giorno è già segnato.', 'Already marked for this day.'));
  change(`${tx(h, 'name')}: ${tr('versione minima.', 'minimum version.')}`, () => C.tapMin(state, h, sel));
}
document.addEventListener('pointerdown', (e) => { held = false; endHold(); const el = e.target.closest('[data-hold]'); if (!el || e.button) return; hold = { x: e.clientX, y: e.clientY, t: setTimeout(() => { hold = null; held = true; minimum(el.dataset.hold); }, 480) }; });
document.addEventListener('pointermove', (e) => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 10) endHold(); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, endHold);
document.addEventListener('contextmenu', (e) => { const el = e.target.closest('[data-hold]'); if (!el) return; e.preventDefault(); if (e.pointerType !== 'touch' && e.button === 2) minimum(el.dataset.hold); });

/* When coming back to the app, the day may have changed */
document.addEventListener('visibilitychange', () => { if (document.hidden) return; const d = C.today(); if (d !== day) { if (sel === day) sel = d; if (revWeek === C.monday(day)) revWeek = C.monday(d); day = d; if (!sheet.open) render(); } });
render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then((r) => {
    const ready = () => { if (r.waiting && navigator.serviceWorker.controller) { updateReady = r.waiting; if (!sheet.open && tab !== 'revisione') render(); } };
    ready(); r.addEventListener('updatefound', () => { const w = r.installing; if (w) w.addEventListener('statechange', ready); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had || updateReady) location.reload(); });
}
})();
