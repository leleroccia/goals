/* Goal 2027: interfaccia. Le regole stanno in core.js. */
'use strict';
(() => {
const C = window.Core;
const APP_VERSION = '1.0.0'; /* uguale a VERSION in sw.js */
const KEY = 'goal-2027-v1', KEY_COPIES = KEY + '-copie', KEY_EXPORT = KEY + '-ultimo-backup', KEY_HELLO = KEY + '-benvenuto';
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
const fmt = (d, o) => new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...o }).format(new Date(d + 'T00:00:00Z'));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const long = (d) => cap(fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }));
const short = (d) => fmt(d, { day: 'numeric', month: 'short' });
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- Salvataggio ---------- */
let storageOk = true;
const get = (k) => { try { return localStorage.getItem(k); } catch (e) { storageOk = false; return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { storageOk = false; return false; } };
const readJson = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
let day = C.today(), sel = day, tab = 'oggi', revWeek = C.monday(day), showDone = false, updateReady = null;
let state;
{
  const raw = get(KEY), parsed = raw && C.clean(readJson(raw));
  if (raw && (!parsed || parsed.tooNew)) put(KEY + '-illeggibile', raw); /* non si butta mai via niente */
  state = parsed && !parsed.tooNew ? parsed : C.defaults(day);
}
const copies = () => { const c = readJson(get(KEY_COPIES)); return Array.isArray(c) ? c.filter((x) => x && C.isDate(x.day) && typeof x.data === 'string') : []; };
/* Copia automatica: una al giorno, le ultime 5. La prima modifica del giorno salva i dati com'erano prima. */
function autoCopy(force) {
  const list = copies(), cur = get(KEY);
  if (!cur || (!force && list.some((x) => x.day === day))) return;
  list.unshift({ day, at: new Date().toISOString(), data: cur });
  put(KEY_COPIES, JSON.stringify(list.slice(0, 5)));
}
function save() { autoCopy(); if (!put(KEY, JSON.stringify(state))) toast('Non riesco a salvare su questo dispositivo: esporta un backup.'); }
/* Se l'app è aperta in due finestre, quella ferma riprende i dati dell'altra invece di sovrascriverli */
addEventListener('storage', (e) => { if (e.key !== KEY || !e.newValue) return; const s = C.clean(readJson(e.newValue)); if (s && !s.tooNew) { state = C.merge(state, s); if (!$('#sheet').open) render(); } });

/* ---------- Avvisi ---------- */
let toastTimer;
function hideToast() { const t = $('#toast'); t.classList.remove('on'); if (t.hidePopover) { try { t.hidePopover(); } catch (e) { /* era chiuso */ } } }
function toast(msg, undo) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button data-a="undo">Annulla</button>' : ''}`;
  toast.undo = undo; t.classList.add('on'); if (t.showPopover) { try { t.hidePopover(); } catch (e) { /* era chiuso */ } t.showPopover(); } /* sopra i pannelli */ clearTimeout(toastTimer); toastTimer = setTimeout(() => hideToast(), undo ? 5000 : 3500);
}
/* Modifica con Annulla: l'annullamento riceve un orario nuovo, così vince anche unendo i dispositivi */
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
    state = old; save(); render(); toast('Annullato.');
  });
}

/* ---------- Pezzi ---------- */
function ringSvg(f, w, segs) {
  const r = 50 - w / 2, len = 2 * Math.PI * r;
  const gap = segs > 1 && segs <= 8 ? `<g stroke="#000" stroke-width="2.5">${Array.from({ length: segs }, (_, i) => `<path d="M50 -1V${w + 1}" transform="rotate(${360 / segs * i} 50 50)"/>`).join('')}</g>` : '';
  return `<svg class="r" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-width="${w}"><circle cx="50" cy="50" r="${r}" stroke="var(--track)"/>${f > 0 ? `<circle class="arc" cx="50" cy="50" r="${r}" stroke="currentColor" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - Math.min(1, f))}" transform="rotate(-90 50 50)"/>` : ''}</g>${gap}</svg>`;
}
const habits = () => C.active(state.habits);
const H = (id) => state.habits.find((h) => h.id === id && !h.del);
const streakText = (n, h) => (h.period === 'week' ? (n === 1 ? '1 settimana' : `${n} settimane`) : (n === 1 ? '1 giorno' : `${n} giorni`));
function progress(h, d) {
  const c = h.period === 'week' ? C.weekCount(state, h, C.monday(d)) : C.count(C.entry(state, h.id, d));
  return { c, f: c / h.target };
}
const AREA_COLOR = { esami: 'blu', tesi: 'viola', lavoro: 'verde', viaggi: 'arancio', altro: 'azzurro' };
function when(x) {
  const n = C.diff(day, x.date);
  if (x.done) return ['Fatto', ''];
  if (n < 0) return [n === -1 ? 'Ieri' : `${-n} giorni fa`, 'late'];
  return n === 0 ? ['Oggi', ''] : n === 1 ? ['Domani', ''] : [`${n} giorni`, ''];
}
const deadRow = (x) => { const [w, cls] = when(x); return `<div class="row c-${AREA_COLOR[x.area]} ${x.done ? 'isdone' : ''}">
  <button class="check" data-a="dl-done" data-id="${esc(x.id)}" aria-pressed="${!!x.done}" aria-label="${esc(x.title)}: segna come fatto"><i>${x.done ? svg(UI.ok) : ''}</i></button>
  <button class="t" data-a="dl-edit" data-id="${esc(x.id)}" style="text-align:left"><b>${esc(x.title)}</b><span>${x.approx ? 'circa ' : ''}${esc(fmt(x.date, { weekday: 'short', day: 'numeric', month: 'long' }))}${x.note ? ' · ' + esc(x.note) : ''}</span></button>
  <span class="big ${cls}">${w}</span></div>`; };
const deadlines = () => state.deadlines.filter((x) => !x.del).sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
const head = (t, s, btn) => `<header class="head"><div><h1>${t}</h1><p class="sub">${s}</p></div>${btn || `<button class="round" data-a="settings" aria-label="Impostazioni">${svg(UI.cog)}</button>`}</header>`;
const notice = (t, b) => `<div class="notice">${t}${b ? `<div class="btns">${b}</div>` : ''}</div>`;
const exportAge = () => { const v = get(KEY_EXPORT); return v && C.isDate(v) ? C.diff(v, day) : null; };
const hasMarks = () => Object.keys(state.log).length > 0;
const iosBrowser = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;

/* ---------- Schermate ---------- */
function vOggi() {
  const mon = C.monday(sel), list = habits(), daily = list.filter((h) => h.period === 'day');
  let o = head(sel === day ? 'Oggi' : sel === C.add(day, -1) ? 'Ieri' : cap(fmt(sel, { weekday: 'long' })), esc(long(sel)));
  if (!storageOk) o += notice('Questo dispositivo non permette di salvare i dati, per esempio perché la navigazione è privata.');
  if (updateReady) o += notice('È pronta una nuova versione.', '<button class="btn main" data-a="update">Aggiorna</button>');
  if (!get(KEY_HELLO) && !hasMarks()) o += iosBrowser
    ? notice('Prima di iniziare tocca <b>Condividi</b> e poi <b>Aggiungi alla schermata Home</b>. L’app installata ha un archivio suo: quello che segni qui in Safari non ci arriva.', '<button class="btn" data-a="hello">Ho capito</button>')
    : notice('Tocca un cerchio per segnare. Tienilo premuto per la versione minima, tocca il nome per i dettagli. Se hai già un file con i tuoi dati, importalo.', '<button class="btn main" data-a="import">Importa i dati</button><button class="btn" data-a="hello">Inizio da qui</button>');
  const sunday = new Date(day + 'T00:00:00Z').getUTCDay() === 0 && sel === day && !(state.reviews[C.monday(day)] || { a: [] }).a.some(Boolean);
  if (!sunday && hasMarks() && (exportAge() === null ? Object.keys(state.log).length >= EXPORT_DAYS : exportAge() >= EXPORT_DAYS))
    o += notice(exportAge() === null ? 'Non hai ancora esportato un backup.' : `Ultimo backup esportato ${exportAge()} giorni fa.`, '<button class="btn main" data-a="export">Esporta backup</button>');
  if (sunday)
    o += notice('È domenica: 15 minuti per la revisione della settimana.', '<button class="btn main" data-a="tab" data-v="revisione">Rispondi alle 5 domande</button>');

  o += `<div class="strip" role="group" aria-label="Giorni della settimana">` + Array.from({ length: 7 }, (_, i) => {
    const d = C.add(mon, i), valid = daily.filter((h) => C.dayStatus(state, h, d) !== 'skip');
    const f = valid.length ? valid.reduce((t, h) => t + Math.min(1, progress(h, d).f), 0) / valid.length : 0;
    return `<button data-a="day" data-v="${d}" ${d > day ? 'disabled' : ''} ${d === sel ? 'aria-current="date"' : ''} aria-label="${esc(long(d))}"><span>${'LMMGVSD'[i]}</span><span class="n c-blu" style="${d === sel ? '' : 'color:var(--ink)'}"><span style="color:var(--blu);position:absolute;inset:0">${d > day ? '' : ringSvg(f, 7)}</span><span style="position:relative">${+d.slice(8)}</span></span></button>`;
  }).join('') + '</div>';

  o += list.length ? '<div class="grid">' + list.map((h) => {
    const p = progress(h, sel), st = C.dayStatus(state, h, sel), sk = C.streak(state, h, day);
    const week = h.period === 'week', full = p.c >= h.target;
    const cnt = h.target > 1 || week ? `${p.c} di ${h.target}${h.unit ? ' ' + h.unit : ''}${week ? (h.unit ? '' : ' in settimana') : ''}` : '';
    const info = st === 'skip' ? (C.isPaused(h, sel) ? 'In pausa' : 'Non previsto') : cnt || (st === 'min' ? 'Versione minima' : st === 'done' ? 'Fatto' : 'Da fare');
    const line2 = sel === day && sk.risk ? '<span class="info risk">Non saltare due volte di fila</span>' : sk.n > 0 ? `<span class="info">Serie: ${streakText(sk.n, h)}</span>` : '';
    return `<div class="habit c-${h.color}"><button class="ring ${st}" data-a="tap" data-hold="${esc(h.id)}" data-id="${esc(h.id)}" aria-label="${esc(h.name)}, ${esc(info)}. Tocca per segnare">${ringSvg(p.f, 6, h.target)}<span class="disc">${icon(h.icon)}</span></button>
      <button class="label" data-a="habit" data-id="${esc(h.id)}" aria-label="Dettagli di ${esc(h.name)}"><span class="name">${esc(h.name)}</span><span class="info">${esc(info)}${week && full ? ' ✓' : ''}</span>${line2}</button></div>`;
  }).join('') + '</div>' : '<p class="empty">Nessuna abitudine. Tocca + per aggiungerne una.</p>';

  const next = deadlines().filter((x) => !x.done).slice(0, 3);
  if (next.length) o += `<section class="sec"><h2>Prossime scadenze</h2><div class="card">${next.map(deadRow).join('')}</div></section>`;
  return o;
}
function vScadenze() {
  const all = deadlines(), open = all.filter((x) => !x.done), done = all.filter((x) => x.done);
  const next = open.find((x) => x.date >= day);
  let o = head('Scadenze', next ? `La prossima: ${esc(next.title)}` : 'Esami, tesi, lavoro e viaggi');
  if (!open.length) o += '<p class="empty">Nessuna scadenza aperta. Tocca + per aggiungerne una.</p>';
  const groups = new Map();
  for (const x of open) { const k = x.date < day ? 'Da recuperare' : cap(fmt(x.date, { month: 'long', year: 'numeric' })); groups.set(k, [...(groups.get(k) || []), x]); }
  for (const [k, xs] of groups) o += `<section class="sec"><h2>${k}</h2><div class="card">${xs.map(deadRow).join('')}</div></section>`;
  if (done.length) o += `<section class="sec"><button class="btn" data-a="toggle-done" aria-expanded="${showDone}">${showDone ? 'Nascondi' : 'Mostra'} completate (${done.length})</button>${showDone ? `<div class="card" style="margin-top:12px">${done.map(deadRow).join('')}</div>` : ''}</section>`;
  return o;
}
function hints(mon) {
  const c = (id) => { const h = H(id); return h ? C.weekCount(state, h, mon) : null; };
  const st = c('studio'), ri = c('ricerca'), or = c('orario'), al = c('allenamenti');
  return [[st !== null && `${st} ${st === 1 ? 'blocco' : 'blocchi'} di studio`, ri !== null && `${ri} di ricerca`].filter(Boolean).join(', '), or !== null ? `${or} sere su 7` : '', al !== null ? `${al} allenamenti segnati` : '', '', ''];
}
function vRevisione() {
  const cur = C.monday(day), end = C.add(revWeek, 6), rv = state.reviews[revWeek] || { a: [] }, hs = hints(revWeek);
  let o = head('Revisione', 'Ogni domenica, 15 minuti');
  o += `<div class="weeknav"><button class="round" data-a="rev" data-v="-7" aria-label="Settimana precedente">${svg(UI.sx)}</button><span>${short(revWeek)} – ${short(end)}</span><button class="round" data-a="rev" data-v="7" aria-label="Settimana successiva" ${revWeek >= cur ? 'disabled' : ''}>${svg(UI.dx)}</button></div>`;
  o += '<div class="card">' + (habits().map((h) => {
    const n = h.period === 'week' ? C.weekCount(state, h, revWeek) : Array.from({ length: 7 }, (_, i) => C.dayStatus(state, h, C.add(revWeek, i))).filter((s) => s === 'done' || s === 'min').length;
    return `<button class="row c-${h.color}" data-a="habit" data-id="${esc(h.id)}"><span class="badge">${icon(h.icon)}</span><span class="t"><b>${esc(h.name)}</b><span class="dots">${Array.from({ length: 7 }, (_, i) => `<i class="${C.dayStatus(state, h, C.add(revWeek, i))}"></i>`).join('')}</span></span><span class="big">${n}/${h.period === 'week' ? h.target : 7}<small>${h.period === 'week' ? esc(h.unit || 'volte') : 'giorni'}</small></span></button>`;
  }).join('') || '<p class="empty">Nessuna abitudine.</p>') + '</div><p class="foot">Colore pieno: fatto. Colore scuro: versione minima. Cerchio vuoto: pausa o non previsto.</p>';
  o += '<section class="sec"><h2>Le 5 domande</h2><div class="card">' + C.QUESTIONS.map((q, i) => `<div class="q"><label for="q${i}">${q}</label>${hs[i] ? `<p class="hint">${esc(hs[i])}</p>` : ''}<textarea id="q${i}" data-q="${i}" maxlength="2000">${esc(rv.a[i] || '')}</textarea></div>`).join('') + '</div><p class="foot">Le risposte si salvano mentre scrivi.</p></section>';
  o += `<div class="btns"><button class="btn main wide" data-a="export">Esporta backup</button></div>`;
  return o;
}
function render() {
  const s = $('#scroll'), y = s.scrollTop;
  $('#view').innerHTML = tab === 'oggi' ? vOggi() : tab === 'scadenze' ? vScadenze() : vRevisione();
  $('#dock').innerHTML = `<div class="tabs">${[['oggi', 'Oggi'], ['scadenze', 'Scadenze'], ['revisione', 'Revisione']].map(([k, l]) => `<button data-a="tab" data-v="${k}" ${tab === k ? 'aria-current="page"' : ''}>${svg(UI[k])}${l}</button>`).join('')}</div>${tab === 'revisione' ? '' : `<button class="fab" data-a="add" aria-label="${tab === 'oggi' ? 'Nuova abitudine' : 'Nuova scadenza'}">${svg(UI.piu)}</button>`}`;
  s.scrollTop = y;
}

/* ---------- Pannelli ---------- */
const sheet = $('#sheet');
function open(title, body) {
  $('#sheet-body').innerHTML = `<div class="sh"><h2 id="sheet-title" tabindex="-1" autofocus style="outline:0">${esc(title)}</h2><button class="round" data-a="close" aria-label="Chiudi">${svg(UI.x)}</button></div>${body}`;
  if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0;
}
const close = () => { if (sheet.open) sheet.close(); };
sheet.addEventListener('click', (e) => { if (e.target === sheet) close(); });

function sHabit(id) {
  const h = H(id); if (!h) return close();
  const sk = C.streak(state, h, day), e = C.entry(state, id, sel), paused = C.isPaused(h, day);
  const m0 = sel.slice(0, 8) + '01', next = C.add(m0, 32).slice(0, 8) + '01', lead = C.diff(C.monday(m0), m0);
  let cal = [...'LMMGVSD'].map((x) => `<span>${x}</span>`).join('') + '<b></b>'.repeat(lead);
  for (let d = m0; d < next; d = C.add(d, 1)) cal += `<i class="${C.dayStatus(state, h, d)} ${d > day ? 'off' : ''} ${d === sel ? 'now' : ''}">${+d.slice(8)}</i>`;
  open(h.name, `<div class="c-${h.color}">${h.note ? `<p class="sub">${esc(h.note)}</p>` : ''}${h.minText || (h.min && h.min < h.target) ? `<p class="sub">Versione minima: ${esc(h.minText || `${h.min} di ${h.target} ${h.unit}`)}</p>` : ''}
    <div class="stats"><div><b>${sk.n}</b><span>serie ora</span></div><div><b>${sk.best}</b><span>serie migliore</span></div><div><b>${sk.tot ? Math.round(sk.ok / sk.tot * 100) + '%' : '–'}</b><span>${h.period === 'week' ? 'settimane' : 'giorni'} riusciti</span></div></div>
    <h3 style="margin:18px 0 10px">${cap(fmt(sel, { month: 'long', year: 'numeric' }))}</h3><div class="cal">${cal}</div>
    <h3 style="margin:22px 0 10px">${esc(long(sel))}</h3><div class="card">
      <button class="row act" data-a="d-plus" data-id="${esc(id)}">Aggiungi un segno (ora ${C.count(e)})</button>
      ${h.minText ? `<button class="row act" data-a="d-min" data-id="${esc(id)}">Segna la versione minima</button>` : ''}
      ${C.count(e) ? `<button class="row act" data-a="d-minus" data-id="${esc(id)}">Togli un segno</button>` : ''}
      <button class="row act" data-a="d-skip" data-id="${esc(id)}">${e.s ? 'Rimetti come previsto' : 'Non previsto in questo giorno'}</button></div>
    <p class="foot">Un giorno non previsto, per esempio con molte lezioni, non interrompe la serie.</p>
    <div class="btns"><button class="btn main" data-a="h-edit" data-id="${esc(id)}">Modifica</button><button class="btn" data-a="h-pause" data-id="${esc(id)}">${paused ? 'Riprendi' : 'Metti in pausa'}</button></div></div>`);
}
const field = (l, inner) => `<label class="f"><span>${l}</span>${inner}</label>`;
function sHabitForm(id) {
  const h = id ? H(id) : { name: '', icon: 'stella', color: C.COLORS[habits().length % 8], period: 'day', target: 1, perDay: 1, unit: '', min: 0, minText: '', note: '' };
  if (!h) return;
  open(id ? 'Modifica abitudine' : 'Nuova abitudine', `<form data-form="habit" data-id="${esc(id || '')}">
    ${field('Nome', `<input type="text" name="name" required maxlength="40" value="${esc(h.name)}" autocomplete="off">`)}
    <fieldset class="f"><legend>Quando</legend><div class="seg">${[['day', 'Ogni giorno'], ['week', 'Ogni settimana']].map(([v, l]) => `<label><input type="radio" name="period" value="${v}" ${h.period === v ? 'checked' : ''}>${l}</label>`).join('')}</div></fieldset>
    <div class="two">${field('Quante volte', `<input type="number" name="target" min="1" max="50" required inputmode="numeric" value="${h.target}">`)}${field('Unità (facoltativa)', `<input type="text" name="unit" maxlength="20" placeholder="blocchi, sere…" value="${esc(h.unit)}">`)}</div>
    <div class="only-week">${field('Massimo al giorno', `<input type="number" name="perDay" min="1" max="50" required inputmode="numeric" value="${h.perDay}">`)}</div>
    <div class="two">${field('Minimo per salvare la serie', `<input type="number" name="min" min="0" max="50" required inputmode="numeric" value="${h.min}">`)}${field('Versione minima', `<input type="text" name="minText" maxlength="80" placeholder="20 minuti a casa" value="${esc(h.minText)}">`)}</div>
    <p class="foot" style="padding:0 0 14px">Il minimo è un numero di volte: 0 se non serve. La versione minima è una forma più leggera, che segni tenendo premuto il cerchio.</p>
    ${field('Nota', `<input type="text" name="note" maxlength="300" value="${esc(h.note)}">`)}
    <fieldset class="f"><legend>Icona</legend><div class="pick">${Object.keys(ICONS).map((k) => `<label><input type="radio" name="icon" value="${k}" aria-label="${k}" ${h.icon === k ? 'checked' : ''}>${icon(k)}</label>`).join('')}</div></fieldset>
    <fieldset class="f"><legend>Colore</legend><div class="pick">${C.COLORS.map((k) => `<label class="sw c-${k}"><input type="radio" name="color" value="${k}" aria-label="${k}" ${h.color === k ? 'checked' : ''}></label>`).join('')}</div></fieldset>
    <button class="btn main wide">Salva</button></form>${id ? `<div class="btns"><button class="btn danger wide" data-a="h-del" data-id="${esc(id)}">Rimuovi abitudine</button></div>` : ''}`);
}
function sDeadForm(id) {
  const x = id ? state.deadlines.find((y) => y.id === id) : { title: '', date: day, approx: 0, area: 'esami', note: '' };
  if (!x) return;
  open(id ? 'Modifica scadenza' : 'Nuova scadenza', `<form data-form="dead" data-id="${esc(id || '')}">
    ${field('Titolo', `<input type="text" name="title" required maxlength="100" value="${esc(x.title)}" autocomplete="off">`)}
    <div class="two">${field('Data', `<input type="date" name="date" required value="${x.date}">`)}${field('Area', `<select name="area">${Object.entries(C.AREAS).map(([k, l]) => `<option value="${k}" ${x.area === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}</div>
    <label class="sw-row"><input type="checkbox" name="approx" ${x.approx ? 'checked' : ''}>Data indicativa</label>
    ${field('Nota', `<input type="text" name="note" maxlength="300" value="${esc(x.note)}">`)}
    <button class="btn main wide">Salva</button></form>${id ? `<div class="btns"><button class="btn danger wide" data-a="dl-del" data-id="${esc(id)}">Elimina scadenza</button></div>` : ''}`);
}
function sSettings() {
  const hs = habits(), a = exportAge(), all = hs.length && hs.every((h) => C.isPaused(h, day));
  open('Impostazioni', `<h3 style="margin-bottom:10px">Backup</h3><div class="card">
      <button class="row act" data-a="export">Esporta backup</button><button class="row act" data-a="import">Importa backup</button>
      <button class="row act" data-a="copy">Copia backup come testo</button><button class="row act" data-a="paste">Incolla backup</button>
      ${copies().length ? '<button class="row act" data-a="copies">Copie automatiche</button>' : ''}</div>
    <p class="foot">${a === null ? 'Non hai ancora esportato un backup.' : a === 0 ? 'Ultimo backup esportato oggi.' : a === 1 ? 'Ultimo backup esportato ieri.' : `Ultimo backup esportato ${a} giorni fa.`} Per passare i dati a un altro dispositivo, esporta qui, importa di là e scegli Unisci. L’app tiene anche una copia al giorno, ma solo su questo dispositivo.</p>
    <h3 style="margin:24px 0 10px">Abitudini</h3><div class="card">${hs.map((h, i) => `<div class="row c-${h.color}"><span class="badge">${icon(h.icon)}</span><button class="t" data-a="h-edit" data-id="${esc(h.id)}" style="text-align:left"><b>${esc(h.name)}</b>${C.isPaused(h, day) ? '<span>In pausa</span>' : ''}</button>${i ? `<button class="round" data-a="h-up" data-id="${esc(h.id)}" aria-label="Sposta su ${esc(h.name)}">${svg(UI.su)}</button>` : ''}</div>`).join('')}<button class="row act" data-a="h-new">Aggiungi abitudine</button></div>
    <div class="btns"><button class="btn wide" data-a="pause-all" data-v="${all ? 'off' : 'on'}">${all ? 'Riprendi tutte le abitudini' : 'Metti tutto in pausa'}</button></div>
    <p class="foot">In pausa le serie restano ferme: utile per malattia, viaggi o sessione d’esame. Il giorno cambia alle 3 di notte.</p>
    <p class="foot">Goal 2027, versione ${APP_VERSION}</p>`);
}
function sCopies() {
  open('Copie automatiche', `<p class="sub" style="margin-bottom:12px">I dati com’erano prima della prima modifica di ogni giorno.</p><div class="card">${copies().map((x, i) => `<button class="row act" data-a="restore" data-v="${i}">${esc(long(x.day))}, ore ${esc(new Date(x.at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }))}</button>`).join('')}</div>`);
}

/* ---------- Backup ---------- */
const backupText = () => JSON.stringify({ app: 'goal-2027', esportato: new Date().toISOString(), ...state });
async function exportBackup() {
  const name = `goal-2027-backup-${day}.json`, file = new File([backupText()], name, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; return download(file); }
  } else download(file);
  exported();
}
function download(file) { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); exported(); }
function exported() { put(KEY_EXPORT, day); render(); if (sheet.open) sSettings(); toast('Backup esportato.'); }
let incoming = null;
function offer(text) {
  const s = C.clean(readJson(text));
  if (!s) return toast('Questo non è un backup di Goal 2027.');
  if (s.tooNew) return toast('Il backup viene da una versione più recente. Aggiorna l’app.');
  incoming = s;
  const days = Object.keys(s.log).length;
  open('Importa backup', `<p class="sub">Contiene ${C.active(s.habits).length} abitudini, ${s.deadlines.filter((x) => !x.del).length} scadenze e ${days} ${days === 1 ? 'giorno segnato' : 'giorni segnati'}.</p>
    <div class="btns"><button class="btn main wide" data-a="imp-merge">Unisci ai dati di questo dispositivo</button><button class="btn wide" data-a="imp-replace">Sostituisci tutto</button></div>
    <p class="foot">Unendo, di ogni voce resta la modifica più recente. Prima di importare l’app salva una copia dei dati attuali.</p>`);
}
function applyImport(replace) {
  if (!incoming) return;
  autoCopy(true); state = replace ? incoming : C.merge(state, incoming); incoming = null;
  put(KEY_HELLO, '1'); save(); close(); render(); toast(replace ? 'Backup ripristinato.' : 'Dati uniti.');
}
$('#file').addEventListener('change', async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (f.size > 2e7) return toast('Il file è troppo grande.'); offer(await f.text()); });

/* ---------- Azioni ---------- */
let sure = null;
function confirmTap(el, label) { /* secondo tocco per confermare, senza finestre del browser */
  if (sure === el) { sure = null; return true; }
  sure = el; const t = el.textContent; el.textContent = label; setTimeout(() => { if (sure === el) sure = null; el.textContent = t; }, 3500); return false;
}
const find = (id) => state.deadlines.find((x) => x.id === id);
const A = {
  tab(el) { hideToast(); tab = el.dataset.v; if (tab === 'revisione') revWeek = C.monday(day); if (tab === 'oggi') sel = day; $('#scroll').scrollTop = 0; render(); },
  day(el) { sel = el.dataset.v; render(); },
  tap(el) { const h = H(el.dataset.id), full = C.count(C.entry(state, h.id, sel)) >= C.dayMax(h); change(full ? `${h.name}: segno tolto.` : `${h.name}: segnato.`, () => C.tap(state, h, sel)); },
  habit: (el) => sHabit(el.dataset.id), close, settings: sSettings, 'h-new': () => sHabitForm(), 'h-edit': (el) => sHabitForm(el.dataset.id),
  add: () => (tab === 'oggi' ? sHabitForm() : sDeadForm()), 'dl-edit': (el) => sDeadForm(el.dataset.id),
  'd-plus'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); if (C.count(e) >= 50) return; change('', () => C.setEntry(state, h.id, sel, { n: e.n + 1, m: e.m })); sHabit(h.id); },
  'd-min'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); change('', () => C.setEntry(state, h.id, sel, { n: e.n, m: e.m + 1 })); sHabit(h.id); },
  'd-minus'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); change('', () => C.setEntry(state, h.id, sel, e.m ? { n: e.n, m: e.m - 1 } : { n: e.n - 1, m: 0 })); sHabit(h.id); },
  'd-skip'(el) { const h = H(el.dataset.id), e = C.entry(state, h.id, sel); change('', () => C.setEntry(state, h.id, sel, { n: e.n, m: e.m, s: !e.s })); sHabit(h.id); },
  'h-pause'(el) { const h = H(el.dataset.id); change('', () => (C.isPaused(h, day) ? C.resume(h, day) : C.pause(h, day))); sHabit(h.id); },
  'h-del'(el) { if (!confirmTap(el, 'Tocca ancora per rimuovere')) return; const h = H(el.dataset.id); close(); change(`${h.name}: rimossa.`, () => { h.del = 1; h.u = Date.now(); }); },
  'h-up'(el) { const hs = habits(), i = hs.findIndex((h) => h.id === el.dataset.id); if (i < 1) return; const now = Date.now(); [hs[i - 1], hs[i]] = [hs[i], hs[i - 1]]; hs.forEach((h, k) => { if (h.order !== k) { h.order = k; h.u = now; } }); save(); render(); const y = sheet.scrollTop; sSettings(); sheet.scrollTop = y; },
  'pause-all'(el) { const on = el.dataset.v === 'on'; close(); change(on ? 'Tutto in pausa.' : 'Si riparte.', () => habits().forEach((h) => { if (on) C.pause(h, day); else if (C.isPaused(h, day)) C.resume(h, day); })); },
  'dl-done'(el) { const x = find(el.dataset.id); change(x.done ? 'Riaperta.' : 'Fatto!', () => { x.done = x.done ? null : day; x.u = Date.now(); }); },
  'dl-del'(el) { if (!confirmTap(el, 'Tocca ancora per eliminare')) return; const x = find(el.dataset.id); close(); change('Scadenza eliminata.', () => { x.del = 1; x.u = Date.now(); }); },
  'toggle-done'() { showDone = !showDone; render(); },
  rev(el) { revWeek = C.add(revWeek, +el.dataset.v); render(); },
  export: exportBackup, import: () => $('#file').click(),
  async copy() { try { await navigator.clipboard.writeText(backupText()); toast('Backup copiato: incollalo in una nota.'); } catch (e) { toast('Copia non riuscita: usa Esporta backup.'); } },
  paste: () => open('Incolla backup', '<form data-form="paste"><textarea name="text" required style="min-height:160px;margin:0 0 14px" aria-label="Testo del backup"></textarea><button class="btn main wide">Continua</button></form>'),
  copies: sCopies, restore(el) { const c = copies()[+el.dataset.v]; if (c) offer(c.data); },
  'imp-merge': () => applyImport(false), 'imp-replace': () => applyImport(true),
  hello() { put(KEY_HELLO, '1'); render(); }, update() { if (updateReady) updateReady.postMessage({ type: 'SKIP_WAITING' }); },
  undo() { hideToast(); if (toast.undo) toast.undo(); }
};
let held = false;
document.addEventListener('click', (e) => { if (held) { held = false; e.preventDefault(); return; } const el = e.target.closest('[data-a]'); if (el && Object.hasOwn(A, el.dataset.a)) A[el.dataset.a](el); });
document.addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target, v = new FormData(f), id = f.dataset.id, num = (k) => Math.min(50, Math.max(0, parseInt(v.get(k), 10) || 0)), txt = (k) => String(v.get(k) || '').trim();
  if (f.dataset.form === 'paste') return offer(txt('text'));
  if (f.dataset.form === 'habit') {
    if (!txt('name')) return;
    const o = { name: txt('name'), period: v.get('period'), target: Math.max(1, num('target')), perDay: Math.max(1, num('perDay')), unit: txt('unit'), min: num('min'), minText: txt('minText'), note: txt('note'), icon: v.get('icon') || 'stella', color: v.get('color') || 'blu', u: Date.now() };
    close(); change(id ? 'Abitudine modificata.' : 'Abitudine aggiunta.', () => { if (id) Object.assign(H(id), o); else state.habits.push({ id: uid(), pauses: [], created: day, order: Math.max(-1, ...state.habits.map((h) => h.order)) + 1, ...o }); });
  } else {
    if (!txt('title') || !C.isDate(v.get('date'))) return;
    const o = { title: txt('title'), date: v.get('date'), approx: v.get('approx') ? 1 : 0, area: v.get('area'), note: txt('note'), u: Date.now() };
    close(); change(id ? 'Scadenza modificata.' : 'Scadenza aggiunta.', () => { if (id) Object.assign(find(id), o); else state.deadlines.push({ id: uid(), done: null, ...o }); });
  }
});
document.addEventListener('input', (e) => {
  const i = e.target.dataset && e.target.dataset.q; if (i === undefined) return;
  const r = state.reviews[revWeek] || { a: C.QUESTIONS.map(() => '') }; r.a[+i] = e.target.value; r.u = Date.now(); state.reviews[revWeek] = r; save();
});
/* Pressione lunga (o tasto destro sul PC): versione minima, oppure i dettagli se l'abitudine non ne ha una */
let hold = null;
const endHold = () => { if (hold) { clearTimeout(hold.t); hold = null; } };
function minimum(id) {
  const h = H(id); if (!h) return;
  if (!h.minText) return sHabit(id);
  if (C.count(C.entry(state, id, sel)) >= C.dayMax(h)) return toast('Per questo giorno è già segnato.');
  change(`${h.name}: versione minima.`, () => C.tapMin(state, h, sel));
}
document.addEventListener('pointerdown', (e) => { held = false; endHold(); const el = e.target.closest('[data-hold]'); if (!el || e.button) return; hold = { x: e.clientX, y: e.clientY, t: setTimeout(() => { hold = null; held = true; minimum(el.dataset.hold); }, 480) }; });
document.addEventListener('pointermove', (e) => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 10) endHold(); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, endHold);
document.addEventListener('contextmenu', (e) => { const el = e.target.closest('[data-hold]'); if (!el) return; e.preventDefault(); if (e.pointerType !== 'touch' && e.button === 2) minimum(el.dataset.hold); });

/* Al ritorno nell'app il giorno può essere cambiato */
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
