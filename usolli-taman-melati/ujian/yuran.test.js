const test = require('node:test'), assert = require('node:assert');
const Y = require('../yuran.js');
test('contoh yuran dalam brief', () => {
  for (const [d, k, j] of [[1,0,125],[2,0,240],[3,0,345],[1,1,194],[2,1,309],[2,2,370],[0,1,69],[0,2,130],[0,0,0]])
    assert.equal(Y.kiraYuran(d, k), j, `${d} dewasa ${k} kanak`);
});
test('deposit 50%', () => {
  assert.equal(Y.kiraDeposit(370), 185);
  assert.equal(Y.kiraDeposit(125), 62.5);
});
