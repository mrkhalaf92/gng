/* Tiruan perkhidmatan Google untuk uji server/Code.gs */
const assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const kod = fs.readFileSync(path.join(__dirname, '../server/Code.gs'), 'utf8');

function sedia(now = '2027-01-10T10:00:00+08:00') {
  const tabs = {}, props = {};
  let kunci = 0;
  class D extends Date { constructor(...a) { a.length ? super(...a) : super(now); } static now() { return +new Date(now); } }
  const tab = n => ({
    rows: [],
    appendRow(r) { this.rows.push(r.slice()); },
    getLastRow() { return this.rows.length; },
    setFrozenRows() {},
    getDataRange() { return { getValues: () => this.rows.map(r => r.slice()) }; },
    getRange(r, c, nr, nc) { return { setValues: v => { assert.equal(v.length, nr); v.forEach((x, i) => { assert.equal(x.length, nc); this.rows[r - 1 + i] = x.slice(); }); } }; },
    deleteRows(s, n) { this.rows.splice(s - 1, n); },
  });
  const ctx = vm.createContext({ console, JSON, Math, Date: D,
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: n => tabs[n] || null, insertSheet: n => (tabs[n] = tab(n)) }), flush() {} },
    LockService: { getScriptLock: () => ({ waitLock() { kunci++; }, releaseLock() { kunci--; } }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = String(v); } }) },
    ContentService: { MimeType: { JSON: 'j' }, createTextOutput: t => ({ t, setMimeType() { return this; } }) },
  });
  vm.runInContext(kod, ctx);
  const post = b => JSON.parse(ctx.doPost({ postData: { contents: typeof b === 'string' ? b : JSON.stringify(b) } }).t);
  return { ctx, tabs, post, get: () => JSON.parse(ctx.doGet({ parameter: {} }).t), kunci: () => kunci };
}
module.exports = sedia;
