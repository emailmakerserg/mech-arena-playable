import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Flow } from '../src/core/flow.js';

const make = () => new Flow({ introSeconds: 1, timeLimit: 30, strikeAfterKills: 3, endCardDelay: 1, enemyCount: 5 });
const states = (flow) => flow.drain().filter((e) => e.type === 'state').map((e) => e.to);

test('happy path: intro → tutorial → battle → strike → won → end card', () => {
  const flow = make();
  flow.tick(1.01);
  assert.equal(flow.state, 'tutorial');
  assert.equal(flow.tap(), true);
  for (let i = 0; i < 3; i++) flow.kill();
  assert.ok(flow.drain().some((e) => e.type === 'strike_ready'));
  assert.deepEqual(flow.useStrike(), { ok: true });
  flow.kill();
  flow.kill();
  assert.equal(flow.state, 'won');
  assert.deepEqual(flow.result, { won: true, cause: 'all_destroyed' });
  flow.tick(1.01);
  assert.equal(flow.state, 'end');
});

test('strike cannot be used before three kills and cannot be used twice', () => {
  const flow = make();
  flow.tick(1.01);
  flow.tap();
  flow.kill();
  assert.equal(flow.useStrike().code, 'not_charged');
  flow.kill();
  flow.kill();
  assert.equal(flow.useStrike().ok, true);
  assert.equal(flow.useStrike().code, 'not_in_battle');
});

test('timeout and player defeat lead to lost; no transitions occur after finish', () => {
  const timeout = make();
  timeout.tick(1.01);
  timeout.tap();
  timeout.tick(30);
  assert.deepEqual(timeout.result, { won: false, cause: 'timeout' });

  const down = make();
  down.tick(1.01);
  down.tap();
  down.playerDown();
  assert.equal(down.state, 'lost');
  down.kill();
  down.playerDown();
  assert.equal(down.state, 'lost');
  assert.deepEqual(states(down), ['tutorial', 'battle', 'lost']);
});

test('battle does not start before the first tap: timer stays at zero and intro taps are ignored', () => {
  const flow = make();
  assert.equal(flow.tap(), false);
  flow.tick(1.01);
  flow.tick(100);
  assert.equal(flow.state, 'tutorial');
  assert.equal(flow.elapsed, 0);
});
