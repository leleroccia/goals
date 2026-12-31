const test = require('node:test'), assert = require('node:assert');
const C = require('../core.js');
const mk = () => { const s = C.defaults('2027-01-04'); return { s, h: (id) => s.habits.find((x) => x.id === id) }; };
const mark = (s, h, ds) => ds.forEach((d) => C.tap(s, h, d, 1));

test('dates: week, daylight saving time and the day changing at 3 am', () => {
  assert.equal(C.monday('2027-01-03'), '2026-12-28');
  assert.equal(C.monday('2027-01-04'), '2027-01-04');
  assert.equal(C.add('2027-03-28', 1), '2027-03-29');
  assert.equal(C.diff('2026-12-30', '2027-01-15'), 16);
  assert.equal(C.today(new Date(2027, 0, 5, 2, 59)), '2027-01-04');
  assert.equal(C.today(new Date(2027, 0, 5, 3, 0)), '2027-01-05');
  assert.equal(C.isDate('2027-02-30'), false);
});
test('daily streak: one miss keeps it, two end it', () => {
  const { s, h } = mk(), x = h('sonno');
  mark(s, x, ['2027-01-04', '2027-01-05', '2027-01-07']);
  assert.equal(C.streak(s, x, '2027-01-07').n, 3);
  assert.equal(C.streak(s, x, '2027-01-08').risk, false);
  assert.deepEqual([C.streak(s, x, '2027-01-09').n, C.streak(s, x, '2027-01-09').risk], [3, true]);
  assert.equal(C.streak(s, x, '2027-01-10').n, 0);
  assert.equal(C.streak(s, x, '2027-01-10').best, 3);
});
test('study: 1 block is the minimum, 4 is full, the fifth tap clears it', () => {
  const { s, h } = mk(), x = h('studio'), d = '2027-01-04';
  C.tap(s, x, d); assert.equal(C.dayStatus(s, x, d), 'min');
  mark(s, x, [d, d, d]); assert.equal(C.dayStatus(s, x, d), 'done');
  C.tap(s, x, d); assert.equal(C.dayStatus(s, x, d), 'none');
});
test('weekly: the week counts, the minimum version counts as a workout', () => {
  const { s, h } = mk(), x = h('allenamenti');
  mark(s, x, ['2027-01-05', '2027-01-07']); C.tapMin(s, x, '2027-01-09');
  assert.equal(C.weekStatus(s, x, '2027-01-04'), 'done');
  assert.equal(C.dayStatus(s, x, '2027-01-09'), 'min');
  assert.equal(C.streak(s, x, '2027-01-20').n, 1);
  assert.equal(C.streak(s, x, '2027-01-20').risk, true);
  assert.equal(C.streak(s, x, '2027-01-25').n, 0);
});
test('pauses and unplanned days don\'t break the streak', () => {
  const { s, h } = mk(), x = h('sonno');
  mark(s, x, ['2027-01-04']);
  C.pause(x, '2027-01-05'); assert.equal(C.streak(s, x, '2027-01-20').n, 1);
  C.resume(x, '2027-01-20'); mark(s, x, ['2027-01-20']);
  assert.equal(C.streak(s, x, '2027-01-20').n, 2);
  assert.equal(C.isPaused(x, '2027-01-20'), false);
  C.pause(x, '2027-01-21'); C.resume(x, '2027-01-21'); assert.equal(x.pauses.length, 1);
  C.setEntry(s, 'sonno', '2027-01-21', { n: 0, m: 0, s: 1 }); C.setEntry(s, 'sonno', '2027-01-22', { n: 0, m: 0, s: 1 });
  assert.equal(C.streak(s, x, '2027-01-23').n, 2);
});
test('backup: identical round trip, foreign files rejected, odd fields cleaned', () => {
  const { s, h } = mk(); mark(s, h('sonno'), ['2027-01-04']);
  s.deadlines.push({ id: 'a1', title: 'Esame', date: '2027-01-15', approx: 0, area: 'esami', note: '', done: null, u: 5 });
  s.reviews['2027-01-04'] = { a: ['a', 'b', 'c', 'd', 'e'], u: 3 };
  assert.deepEqual(C.clean(JSON.parse(JSON.stringify(s))), s);
  assert.equal(C.clean({ v: 2, movimenti: [] }), null);
  assert.equal(C.clean([]), null);
  assert.equal(C.clean({ ...s, v: 99 }).tooNew, true);
  const bad = C.clean({ ...s, habits: [{ id: '"><img>', name: 'x' }, { id: 'ok', color: 'red;', target: -3 }] });
  assert.equal(bad.habits.length, 1); assert.equal(bad.habits[0].color, 'blu'); assert.equal(bad.habits[0].target, 1);
});
test('merge: phone and computer add up, the latest edit wins, deletions stay', () => {
  const a = mk().s, b = mk().s;
  C.setEntry(a, 'sonno', '2027-01-04', { n: 1, m: 0 }, 10); C.setEntry(b, 'studio', '2027-01-04', { n: 2, m: 0 }, 11);
  C.setEntry(a, 'pasti', '2027-01-05', { n: 1, m: 0 }, 10); C.setEntry(b, 'pasti', '2027-01-05', { n: 0, m: 0 }, 20);
  b.habits[5].del = 1; b.habits[5].u = 30;
  const m = C.merge(a, b);
  assert.equal(C.entry(m, 'sonno', '2027-01-04').n, 1); assert.equal(C.entry(m, 'studio', '2027-01-04').n, 2);
  assert.equal(C.entry(m, 'pasti', '2027-01-05').n, 0);
  assert.equal(C.active(m.habits).length, 5);
  const r = C.merge(b, a);
  assert.deepEqual(m.log, C.merge(m, r).log);
  assert.equal(C.active(r.habits).length, 5);
});
test('starting habits are shown in the chosen language, edited texts stay as written', () => {
  const { h } = mk(), x = h('studio');
  assert.deepEqual([C.text(x, 'name', 'it'), C.text(x, 'name', 'en'), C.text(x, 'unit', 'en')], ['Studio', 'Study', 'blocks']);
  x.name = 'Study'; assert.equal(C.text(x, 'name', 'it'), 'Studio');
  x.name = 'Analisi'; assert.equal(C.text(x, 'name', 'en'), 'Analisi');
  assert.equal(C.text(h('sonno'), 'minText', 'en'), '');
  assert.equal(C.text({ id: 'constructor', name: 'a' }, 'name', 'en'), 'a');
});
test('backups made before the rename are still accepted', () => {
  assert.equal(C.clean({ app: 'goal-2027', ...mk().s }).habits.length, 6);
});
test('data saved before 1.2.0 gets the exact goals; edited or emptied goals stay', () => {
  const { s } = mk(); s.habits.forEach((x) => delete x.goal); s.habits[1].goal = '';
  s.habits.push({ id: 'mine', name: 'Mine', period: 'day', target: 1 });
  const c = C.clean(s);
  assert.equal(c.habits[0].goal, 'Blocchi da 50 minuti'); assert.equal(C.text(c.habits[0], 'goal', 'en'), '50-minute blocks');
  assert.equal(c.habits[1].goal, ''); assert.equal(c.habits[6].goal, '');
});
