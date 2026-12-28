/* Perlu Playwright. Borang disambung kepada server/Code.gs sebenar melalui tiruan.js. */
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const sedia = require('./tiruan.js');
const AKAR = path.join(__dirname, '..'), API = 'https://api.test/exec', GAMBAR = process.env.GAMBAR;
const JENIS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
let b; test.before(async () => { b = await chromium.launch(); }); test.after(() => b.close());

async function buka({ lebar = 390, api = API, now = '2027-01-10T10:00:00+08:00', q = '', s = sedia(now), gagal = { n: 0 }, gerakan = 'reduce' } = {}) {
  const c = await b.newContext({ viewport: { width: lebar, height: 844 }, reducedMotion: gerakan }), p = await c.newPage();
  p.setDefaultTimeout(6000);
  p.ralat = []; p.on('pageerror', e => p.ralat.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) p.ralat.push(m.text()); });
  await p.clock.setFixedTime(new Date(now));
  await p.route('**/*', r => {
    const u = new URL(r.request().url()), h = { 'access-control-allow-origin': '*' };
    if (u.host === 'api.test') {
      if (r.request().method() === 'GET') return r.fulfill({ json: s.get(), headers: h });
      const jawab = s.post(r.request().postData());
      if (gagal.n-- > 0) return r.abort(); // server sudah simpan, jawapan hilang
      return r.fulfill({ json: jawab, headers: h });
    }
    if (u.host !== 'page.test') return r.abort();
    const f = path.join(AKAR, u.pathname === '/' ? 'index.html' : u.pathname);
    if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
    let isi = fs.readFileSync(f);
    if (u.pathname === '/tetapan.js') isi = String(isi).replace(/api: '[^']*'/, `api: '${api}'`);
    return r.fulfill({ body: isi, contentType: JENIS[path.extname(f)] });
  });
  await p.goto('https://page.test/' + q, { waitUntil: 'load' });
  return { p, s };
}
async function isiKeluarga(p, d, k) {
  await p.fill('#nama', 'Aminah Ali'); await p.fill('#wa', '012-345 6789'); await p.locator('#wa').blur();
  for (let i = 1; i < d; i++) await p.click('#borang [data-bilang=dewasa] button:last-child');
  if (!d) await p.click('#borang [data-bilang=dewasa] button:first-child');
  for (let i = 0; i < k; i++) await p.click('#borang [data-bilang=kanak] button:last-child');
  for (let i = 1; i <= d; i++) { if (i > 1) await p.fill(`#dewasa${i}-nama`, 'Dewasa ' + i); await p.selectOption(`#dewasa${i}-jantina`, 'Perempuan'); }
  for (let i = 1; i <= k; i++) { await p.fill(`#kanak${i}-nama`, 'RahsiaAnak ' + i); await p.selectOption(`#kanak${i}-umur`, '7'); await p.selectOption(`#kanak${i}-jantina`, 'Lelaki'); }
  if (k) await p.check('[name=penjaga]');
  await p.check('[name=setuju]');
}
const jumlah = (p, s) => p.locator(s + ' .jumlah span:last-child').innerText();

for (const lebar of [360, 390, 744, 1280]) test('rupa pada lebar ' + lebar, async () => {
  const { p } = await buka({ lebar });
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), lebar);
  const t = await p.evaluate(() => document.body.innerText);
  assert.doesNotMatch(t, /\[[A-Z]|undefined|null|NaN/);
  assert.match(t, /17,862/);
  assert.equal(await p.locator('[data-perlu=penceramah]').isVisible(), false);
  await p.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; await i.decode(); } });
  const [kiri, kanan] = await p.locator('.tentatif > div').evaluateAll(e => e.map(x => x.getBoundingClientRect()));
  assert.equal(kiri.top === kanan.top && kiri.right <= kanan.left, lebar >= 680);
  assert.equal(await p.locator('.info > div').count(), 6);
  if (GAMBAR) await p.screenshot({ path: `${GAMBAR}/${lebar}.png`, fullPage: true });
  assert.deepEqual(p.ralat, []);
});
test('butang melekat: sorok di hero, muncul di tengah, sorok di borang', async () => {
  const { p } = await buka();
  const lihat = sel => p.evaluate(async s => { document.querySelector(s).scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 400)); return getComputedStyle(document.querySelector('#lekat')).visibility; }, sel);
  assert.equal(await lihat('.hero .emas'), 'hidden');
  assert.equal(await lihat('.dua'), 'visible');
  assert.equal(await lihat('#borang'), 'hidden');
});
test('kad di atas: semak, kemudian bawa maklumat ke borang tanpa hantar', async () => {
  const { p, s } = await buka();
  await p.click('#mula [type=submit]'); assert.equal(await p.getAttribute('#m-nama', 'aria-invalid'), 'true');
  await p.fill('#m-nama', 'Aminah Ali'); await p.fill('#m-wa', '0123456789');
  await p.click('#mula [data-bilang=kanak] button:last-child');
  assert.equal(await jumlah(p, '#mula'), 'RM 214');
  await p.click('#mula [type=submit]');
  assert.deepEqual([await p.inputValue('#nama'), await p.inputValue('#wa'), await p.inputValue('#dewasa1-nama')], ['Aminah Ali', '0123456789', 'Aminah Ali']);
  assert.equal(await p.locator('#senarai-kanak .peserta').count(), 1);
  assert.equal(await p.evaluate(() => document.activeElement.id), 'dewasa1-jantina');
  assert.equal(s.tabs.Pendaftaran, undefined);
});
test('gambar bergerak: pusingan digandakan dan boleh dihentikan', async () => {
  const diam = (await buka()).p;
  assert.equal(await diam.locator('[data-reel] figure').count(), 14);
  assert.equal(await diam.locator('.henti-btn').count(), 0);
  const { p } = await buka({ gerakan: 'no-preference' });
  assert.deepEqual(await p.locator('[data-reel]').evaluateAll(r => r.map(x => [x.querySelectorAll('figure').length, x.querySelectorAll('figure[aria-hidden]').length])), [[12, 6], [16, 8]]);
  const gerak = () => p.locator('.reel-anak .landasan').evaluate(e => getComputedStyle(e).animationPlayState);
  assert.equal(await gerak(), 'running');
  await p.click('.reel-anak .henti-btn'); assert.equal(await gerak(), 'paused');
});
test('kira yuran: ramai dewasa dan anak, terus dibawa ke borang', async () => {
  const { p } = await buka();
  for (let i = 0; i < 4; i++) await p.click('#kira [data-bilang=dewasa] button:last-child');
  for (let i = 0; i < 6; i++) await p.click('#kira [data-bilang=kanak] button:last-child');
  assert.equal(await jumlah(p, '#kira'), 'RM 1,085');
  assert.match(await p.innerText('#kira'), /5 dewasa × RM 115[\s\S]*RM 575[\s\S]*6 kanak-kanak × RM 85[\s\S]*RM 510[\s\S]*RM 542\.50/);
  if (GAMBAR) await p.locator('#kira').screenshot({ path: GAMBAR + '/kira.png' });
  await p.click('#kira .btn');
  assert.equal(await p.locator('#senarai-dewasa .peserta').count(), 5);
  assert.equal(await p.locator('#senarai-kanak .peserta').count(), 6);
  assert.equal(await jumlah(p, '[data-pecahan-borang]'), 'RM 1,085');
});
test('daftar keluarga dengan deposit; mesej WhatsApp tiada nama anak', async () => {
  const { p, s } = await buka({ q: '?s=th&c=ridzwan' });
  await isiKeluarga(p, 2, 2); await p.check('[value=deposit]');
  await p.click('#hantar'); await p.waitForSelector('#berjaya:not([hidden])');
  const t = await p.innerText('#berjaya');
  for (const x of ['TM-0001', 'RM 410', 'RM 205', '2 dewasa, 2 kanak-kanak', 'sebelum 25 Januari 2027']) assert.ok(t.includes(x), x);
  const h = decodeURIComponent(await p.getAttribute('#b-wa', 'href'));
  assert.match(h, /wa\.me\/60178846727/); assert.match(h, /TM-0001/); assert.doesNotMatch(h, /RahsiaAnak/);
  assert.ok(s.tabs.Pendaftaran.rows[1].includes('Threads')); assert.ok(s.tabs.Pendaftaran.rows[1].includes('Ust Ridzwan'));
  if (GAMBAR) await p.locator('#daftar').screenshot({ path: GAMBAR + '/berjaya.png' });
  assert.deepEqual(p.ralat, []);
});
test('anak sahaja', async () => {
  const { p } = await buka(); await isiKeluarga(p, 0, 1);
  await p.click('#hantar'); await p.waitForSelector('#berjaya:not([hidden])');
  assert.match(await p.innerText('#berjaya'), /RM 89/);
});
test('jabatan', async () => {
  const { p, s } = await buka();
  await p.click('.staff .btn');
  assert.equal(await p.locator('#senarai-dewasa').isVisible(), false);
  await p.click('#hantar'); assert.equal(await p.locator('#organisasi').getAttribute('aria-invalid'), 'true');
  await p.fill('#organisasi', 'Jabatan X'); await p.fill('#nama', 'Siti'); await p.fill('#wa', '0123456789'); await p.fill('#emel', 'a@b.my'); await p.fill('#staff', '20');
  assert.equal(await jumlah(p, '[data-pecahan-borang]'), 'RM 2,300'); assert.match(await p.innerText('[data-pecahan-borang]'), /20 staff/);
  if (GAMBAR) await p.locator('#daftar').screenshot({ path: GAMBAR + '/jabatan.png' });
  await p.check('[name=setuju]'); await p.click('#hantar'); await p.waitForSelector('#berjaya:not([hidden])');
  assert.match(await p.innerText('#berjaya'), /TMJ-0001/); assert.equal(s.tabs.Jabatan.rows.length, 2);
});
test('jawapan server hilang: isian kekal, cuba semula tidak menggandakan', async () => {
  const { p, s } = await buka({ gagal: { n: 1 } }); await isiKeluarga(p, 1, 1);
  await p.click('#hantar'); await p.waitForFunction(() => document.querySelector('#salah-hantar').textContent);
  assert.equal(await p.locator('#berjaya').isVisible(), false); assert.equal(await p.inputValue('#kanak1-nama'), 'RahsiaAnak 1');
  await p.click('#hantar'); await p.waitForSelector('#berjaya:not([hidden])');
  assert.equal(s.tabs.Pendaftaran.rows.length, 2);
});
test('tukar bilangan tidak padam nama; borang kosong tunjuk ralat; alahan minta persetujuan', async () => {
  const { p, s } = await buka();
  await p.click('#hantar'); assert.equal(await p.evaluate(() => document.activeElement.id), 'nama');
  if (GAMBAR) await p.locator('#daftar').screenshot({ path: GAMBAR + '/ralat.png' });
  await isiKeluarga(p, 1, 0); await p.click('#borang [data-bilang=dewasa] button:last-child');
  assert.equal(await p.inputValue('#dewasa1-nama'), 'Aminah Ali');
  await p.click('#borang [data-bilang=dewasa] button:first-child');
  await p.fill('#alahan', 'Kacang'); await p.click('#hantar');
  assert.equal(await p.getAttribute('[name=setujuKesihatan]', 'aria-invalid'), 'true'); assert.equal(s.tabs.Pendaftaran, undefined);
});
test('API kosong: borang tidak boleh dihantar. Selepas tarikh tutup: borang hilang', async () => {
  const a = await buka({ api: '' }); assert.equal(await a.p.isDisabled('#hantar'), true); assert.match(await a.p.innerText('#notis'), /belum dibuka/);
  const t = await buka({ now: '2027-01-26T08:00:00+08:00' }); assert.equal(await t.p.locator('#borang').isVisible(), false); assert.equal(await t.p.locator('#mula').isVisible(), false); assert.match(await t.p.innerText('#notis'), /ditutup/);
});
test('deposit: ada sampai 24 Januari, disorok pada 25 Januari', async () => {
  const x = await buka({ now: '2027-01-24T23:59:00+08:00' });
  assert.equal(await x.p.locator('[name=bayar][value=deposit]').isVisible(), true);
  assert.match(await x.p.innerText('#kira'), /Deposit 50%/);
  // Page dibuka malam 24, dihantar selepas tengah malam: jumlah penuh ditunjuk dahulu
  await isiKeluarga(x.p, 1, 0); await x.p.check('[value=deposit]');
  await x.p.clock.setFixedTime(new Date('2027-01-25T00:01:00+08:00'));
  await x.p.click('#hantar');
  assert.match(await x.p.innerText('#salah-hantar'), /deposit sudah tamat/);
  assert.equal(await x.p.locator('#berjaya').isVisible(), false);
  await x.p.click('#hantar'); await x.p.waitForSelector('#berjaya:not([hidden])');
  assert.doesNotMatch(await x.p.innerText('#b-ringkasan'), /Deposit/);
  const { p } = await buka({ now: '2027-01-25T09:00:00+08:00' });
  const teks = await p.evaluate(() => { document.querySelectorAll('details').forEach(d => d.open = true); return document.body.innerText; });
  assert.doesNotMatch(teks, /Deposit 50%|deposit 50%|Baki deposit/);
  assert.match(teks, /bayaran penuh sahaja/);
  assert.equal(await p.locator('#borang').isVisible(), true);
  await p.locator('.bayar').screenshot({ path: process.env.BAYAR || '/dev/null', type: 'png' });
});
