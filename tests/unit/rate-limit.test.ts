import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRateLimiter } from '../../src/lib/rate-limit';

test('allows requests up to the limit then blocks', () => {
  const check = createRateLimiter({ limit: 3, windowMs: 1000 });
  assert.equal(check('ip', 0).allowed, true);
  assert.equal(check('ip', 10).allowed, true);
  const third = check('ip', 20);
  assert.equal(third.allowed, true);
  assert.equal(third.remaining, 0);
  const blocked = check('ip', 30);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
});

test('frees capacity after the window passes', () => {
  const check = createRateLimiter({ limit: 1, windowMs: 1000 });
  assert.equal(check('ip', 0).allowed, true);
  assert.equal(check('ip', 500).allowed, false);
  assert.equal(check('ip', 1001).allowed, true);
});

test('tracks each key independently', () => {
  const check = createRateLimiter({ limit: 1, windowMs: 1000 });
  assert.equal(check('a', 0).allowed, true);
  assert.equal(check('b', 0).allowed, true);
  assert.equal(check('a', 1).allowed, false);
});

test('blocked requests do not extend the window', () => {
  const check = createRateLimiter({ limit: 1, windowMs: 1000 });
  check('ip', 0);
  for (let t = 100; t < 900; t += 100) assert.equal(check('ip', t).allowed, false);
  assert.equal(check('ip', 1001).allowed, true);
});

test('bounds memory by evicting old keys', () => {
  const check = createRateLimiter({ limit: 1, windowMs: 1000, maxTrackedKeys: 10 });
  for (let i = 0; i < 100; i++) check(`ip-${i}`, i);
  assert.equal(check('ip-99', 100).allowed, false);
});
