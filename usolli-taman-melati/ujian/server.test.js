const test = require('node:test'), assert = require('node:assert');
const sedia = require('./tiruan.js');
const Y = require('../yuran.js');

let n = 0;
const org = (d, k) => ({
  jenis: 'keluarga', id: 'ujian-id-' + (++n), nama: 'Aminah Ali', wa: '012-345 6' + String(100 + n), emel: '',
  dewasa: Array.from({ length: d }, (_, i) => ({ nama: 'Dewasa ' + i, jantina: 'Perempuan' })),
  kanak: Array.from({ length: k }, (_, i) => ({ nama: 'Anak ' + i, umur: 7, jantina: 'Lelaki' })),
  penjaga: k > 0, bayar: 'penuh', setuju: true });
const jab = s => ({ jenis: 'jabatan', id: 'jabatan-id-' + (++n), nama: 'Pn Siti', organisasi: 'Jabatan X', wa: '0123456789', emel: 'siti@x.gov.my', staff: s, setuju: true });

test('server dan page kira yuran sama', () => {
  const { ctx } = sedia();
  for (let d = 0; d <= 12; d++) for (let k = 0; k <= 12; k++) assert.equal(ctx.kiraYuran(d, k), Y.kiraYuran(d, k));
});
test('daftar keluarga: simpan, abaikan jumlah palsu, kira deposit', () => {
  const s = sedia();
  const r = s.post({ ...org(2, 2), jumlah: 1, bayar: 'deposit' });
  assert.deepEqual([r.ok, r.rujukan, r.jumlah, r.deposit, r.baki], [true, 'TM-0001', 410, 205, 205]);
  assert.equal(s.tabs.Pendaftaran.rows.length, 2);
  assert.equal(s.tabs.Peserta.rows.length, 5);
  assert.equal(s.kunci(), 0);
});
test('anak sahaja boleh, dengan pengesahan penjaga', () => {
  const s = sedia();
  assert.equal(s.post(org(0, 1)).jumlah, 89);
  assert.equal(s.post({ ...org(0, 1), penjaga: false }).ok, false);
});
test('hantar semula id sama tidak menggandakan rekod', () => {
  const s = sedia(), b = org(1, 1);
  assert.deepEqual(s.post(b), s.post(b));
  assert.equal(s.tabs.Pendaftaran.rows.length, 2);
  assert.equal(s.tabs.Peserta.rows.length, 3);
});
test('tolak input tidak sah', () => {
  const s = sedia(), b = org(1, 1);
  const buruk = [{ nama: '' }, { nama: 'x'.repeat(500) }, { wa: '123' }, { emel: 'abc' }, { setuju: false }, { bayar: 'percuma' }, { id: '' },
    { dewasa: [], kanak: [] }, { dewasa: 'x' }, { dewasa: [null] }, { jenis: 'lain' }, { laman: 'bot' }, { alahan: 'Kacang', setujuKesihatan: false },
    ...[5, 14, 7.5, '', 'tujuh'].map(umur => ({ kanak: [{ nama: 'Anak', umur, jantina: 'Lelaki' }] })),
    { dewasa: Array(21).fill({ nama: 'Ali', jantina: 'Lelaki' }) }, { dewasa: [{ nama: 'Ali', jantina: '?' }] }];
  for (const x of buruk) assert.equal(s.post({ ...b, ...x }).ok, false, JSON.stringify(x).slice(0, 80));
  assert.equal(s.post('bukan json').ok, false);
  assert.equal(s.post('null').ok, false);
  assert.equal(s.tabs.Pendaftaran, undefined);
  for (const umur of [6, 13]) assert.equal(s.post({ ...org(0, 1), kanak: [{ nama: 'Anak', umur, jantina: 'Lelaki' }] }).ok, true);
});
test('kapasiti kanak-kanak: tepat 100 boleh, lebih ditolak, Batal melepaskan tempat', () => {
  const s = sedia();
  for (let i = 0; i < 9; i++) assert.equal(s.post(org(0, 10)).ok, true);
  assert.equal(s.post(org(0, 9)).ok, true);
  const r = s.post(org(1, 2));
  assert.equal(r.ok, false); assert.match(r.ralat, /tinggal 1/);
  assert.equal(s.post(org(0, 1)).ok, true);
  assert.deepEqual(s.get(), { ok: true, buka: true, dewasa: true, kanak: false });
  const t = s.tabs.Pendaftaran.rows; t[1][t[0].indexOf('Status')] = ' batal ';
  assert.equal(s.post(org(0, 10)).ok, true);
});
test('jabatan: hanya status Sah memegang tempat', () => {
  const s = sedia(), r = s.post(jab(200));
  assert.deepEqual([r.ok, r.rujukan, r.jumlah], [true, 'TMJ-0001', 23000]);
  assert.equal(s.post(org(1, 0)).ok, true);
  const t = s.tabs.Jabatan.rows; t[1][t[0].indexOf('Status')] = 'Sah';
  assert.equal(s.post(org(1, 0)).ok, false);
  assert.equal(s.post({ ...jab(5), emel: '' }).ok, false);
  assert.equal(s.post(jab(0)).ok, false);
  assert.equal(s.post(jab(201)).ok, false);
});
test('formula dijadikan teks', () => {
  const s = sedia();
  s.post({ ...org(1, 0), nama: '=IMPORTXML("x")', dewasa: [{ nama: '@cmd', jantina: 'Lelaki' }] });
  for (const t of ['Pendaftaran', 'Peserta']) for (const c of s.tabs[t].rows[1]) assert.doesNotMatch(String(c), /^[=+\-@]/);
});
test('had 3 pendaftaran aktif setiap nombor', () => {
  const s = sedia();
  for (let i = 0; i < 3; i++) assert.equal(s.post({ ...org(1, 0), wa: '0123456789' }).ok, true);
  assert.equal(s.post({ ...org(1, 0), wa: '+60 12-345 6789' }).ok, false);
});
test('tutup selepas 25 Januari 11.59 malam', () => {
  assert.equal(sedia('2027-01-25T23:59:00+08:00').post(org(1, 0)).ok, true);
  const s = sedia('2027-01-26T00:00:01+08:00');
  assert.equal(s.post(org(1, 0)).ok, false); assert.equal(s.post(jab(3)).ok, false); assert.equal(s.get().buka, false);
});
test('padam data hanya selepas tempoh simpan', () => {
  const s = sedia(); s.post(org(1, 1));
  assert.throws(() => s.ctx.padamDataPeserta());
  const l = sedia('2027-05-01T00:00:00+08:00');
  l.ctx.SpreadsheetApp.getActiveSpreadsheet = s.ctx.SpreadsheetApp.getActiveSpreadsheet;
  l.ctx.padamDataPeserta();
  assert.equal(s.tabs.Pendaftaran.rows.length, 1); assert.equal(s.tabs.Peserta.rows.length, 1);
});
