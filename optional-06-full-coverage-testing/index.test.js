import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('sum dua angka positif', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum dengan salah satu bukan number', () => {
  assert.strictEqual(sum('2', 3), 0);
  assert.strictEqual(sum(2, '3'), 0);
  assert.strictEqual(sum('2', '3'), 0);
});

test('sum dengan angka negatif', () => {
  assert.strictEqual(sum(-2, 3), 0);
  assert.strictEqual(sum(2, -3), 0);
  assert.strictEqual(sum(-2, -3), 0);
});

test('sum dengan angka nol', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
});