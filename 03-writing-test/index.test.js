import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum should return correct result', () => {
  assert.strictEqual(sum(2, 3), 5);
  assert.strictEqual(sum(5, 5), 10);
  assert.strictEqual(sum(-1, 1), 0);
});