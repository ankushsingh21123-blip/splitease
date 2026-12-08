const test = require('node:test');
const assert = require('node:assert');
const { parseAmount, splitBill, money } = require('./logic');

test('parseAmount accepts numbers and rejects junk', () => {
  assert.strictEqual(parseAmount('12.5'), 1250);
  assert.strictEqual(parseAmount(' 0 '), 0);
  assert.strictEqual(parseAmount('abc'), null);
  assert.strictEqual(parseAmount('-3'), null);
});
test('even split with tip', () => {
  const r = splitBill({ total: 10000, tipPct: 10, people: 2, roundUp: false });
  assert.deepStrictEqual(r.shares, [5500, 5500]);
  assert.strictEqual(r.tip, 1000);
});
test('remainder cents go to first people and sum matches', () => {
  const r = splitBill({ total: 10000, tipPct: 0, people: 3, roundUp: false });
  assert.deepStrictEqual(r.shares, [3334, 3333, 3333]);
  assert.strictEqual(r.shares.reduce((a, b) => a + b), 10000);
});
test('round up shares', () => {
  const r = splitBill({ total: 10000, tipPct: 0, people: 3, roundUp: true });
  assert.deepStrictEqual(r.shares, [3334, 3334, 3334]);
  assert.strictEqual(r.grand, 10002);
});
test('invalid inputs return null', () => {
  assert.strictEqual(splitBill({ total: null, tipPct: 10, people: 2 }), null);
  assert.strictEqual(splitBill({ total: 100, tipPct: 10, people: 0 }), null);
  assert.strictEqual(splitBill({ total: 100, tipPct: 101, people: 2 }), null);
  assert.strictEqual(splitBill({ total: 100, tipPct: 10, people: 51 }), null);
});
test('money formats cents', () => { assert.strictEqual(money(5), '0.05'); assert.strictEqual(money(123456), '1234.56'); });
test('zero total is allowed', () => {
  assert.deepStrictEqual(splitBill({ total: 0, tipPct: 15, people: 2, roundUp: false }).shares, [0, 0]);
});
