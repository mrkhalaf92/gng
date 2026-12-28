const test = require('node:test'), assert = require('node:assert');
const Y = require('../yuran.js');
test('contoh yuran dalam brief', () => {
  for (const [d, k, j] of [[1,0,125],[2,0,240],[3,0,345],[1,1,214],[2,1,329],[2,2,410],[0,1,89],[0,2,170],[0,0,0]])
    assert.equal(Y.kiraYuran(d, k), j, `${d} dewasa ${k} kanak`);
});
test('deposit 50%', () => {
  assert.equal(Y.kiraDeposit(410), 205);
  assert.equal(Y.kiraDeposit(125), 62.5);
});
