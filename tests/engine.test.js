import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCron, validate, matches, nextRuns, humanize, conflicts, forecast, demoExpressions } from '../src/cron/engine.js';

test('parse valid', () => {
  const c = parseCron('0 9 * * 1-5');
  assert.ok(c.fields);
  assert.equal(c.fields[1].size, 1);
});

test('validate invalid', () => {
  const r = validate('bad cron');
  assert.equal(r.valid, false);
});

test('validate valid', () => {
  const r = validate('*/15 * * * *');
  assert.equal(r.valid, true);
});

test('next runs', () => {
  const runs = nextRuns('0 9 * * 1-5', 3, new Date('2026-01-01T00:00:00'));
  assert.equal(runs.length, 3);
  assert.ok(runs.every(d => d.getHours() === 9 && d.getMinutes() === 0));
});

test('matches', () => {
  const c = parseCron('0 9 * * *');
  assert.ok(matches(c, new Date('2026-01-01T09:00:00')));
  assert.ok(!matches(c, new Date('2026-01-01T10:00:00')));
});

test('humanize', () => {
  const h = humanize('0 9 * * 1-5');
  assert.match(h, /09:00/);
});

test('conflicts', () => {
  const o = conflicts(['* * * * *', '* * * * *']);
  assert.ok(o.length > 0);
});

test('forecast', () => {
  const g = forecast(['* * * * *'], 1);
  assert.equal(g.length, 7);
  assert.equal(g[0].length, 24);
  assert.ok(g.flat().some(v => v > 0));
});

test('demo', () => {
  const d = demoExpressions();
  assert.ok(d.length >= 3);
  for (const e of d) assert.equal(validate(e).valid, true);
});

test('names', () => {
  const r = validate('0 9 * JAN MON');
  assert.equal(r.valid, true);
});
