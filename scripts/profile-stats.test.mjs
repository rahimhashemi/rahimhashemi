import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSnapshot, renderStats } from './profile-stats.mjs';

const repository = (name, overrides = {}) => ({ name, owner: { login: 'example' }, private: false, fork: false, archived: false, language: 'Java', pushed_at: '2026-12-01T10:00:00Z', ...overrides });

test('only owned public non-fork non-archived non-profile repositories count', () => {
  const snapshot = buildSnapshot([repository('one'), repository('two', { language: null }), repository('example'), repository('private', { private: true }), repository('fork', { fork: true }), repository('archived', { archived: true }), repository('foreign', { owner: { login: 'other' } })], 'example');
  assert.deepEqual(snapshot, { repositoryCount: 2, languages: [{ name: 'Java', count: 1 }], unclassified: 1, latestPushDate: '2026-12-01' });
});
test('ordering is deterministic and latest push uses UTC dates', () => {
  const repos = [repository('a', { language: 'Python' }), repository('b'), repository('c', { language: 'Java', pushed_at: '2026-12-09T00:00:00Z' })];
  const snapshot = buildSnapshot(repos, 'example');
  assert.deepEqual(snapshot.languages, [{ name: 'Java', count: 2 }, { name: 'Python', count: 1 }]);
  assert.equal(snapshot.latestPushDate, '2026-12-09');
  assert.deepEqual(snapshot, buildSnapshot([...repos].reverse(), 'example'));
});
test('duplicate repositories and malformed timestamps fail closed', () => {
  assert.throws(() => buildSnapshot([repository('a'), repository('A')], 'example'), /Duplicate/);
  assert.throws(() => buildSnapshot([repository('a', { pushed_at: 'invalid' })], 'example'), /timestamp/);
});
test('SVG escapes language labels and handles empty data', () => {
  const snapshot = buildSnapshot([repository('a', { language: '<script>&' })], 'example');
  const svg = renderStats(snapshot);
  assert.ok(svg.includes('&lt;script&gt;&amp;'));
  assert.ok(!svg.includes('<script>'));
  assert.ok(!renderStats(buildSnapshot([], 'example')).includes('NaN'));
  assert.throws(() => renderStats({ ...snapshot, repositoryCount: 2 }), /Invalid snapshot/);
});
