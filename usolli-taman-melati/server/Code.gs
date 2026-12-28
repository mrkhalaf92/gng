/**
 * Pendaftaran Usolli Taman Melati. Tampal dalam Extensions > Apps Script pada Google Sheet PRIVATE.
 * Jangan guna "Publish to web" dan jangan kongsi Sheet dengan "Anyone with the link".
 */
var TETAPAN_SERVER = {
  TUTUP: '2027-01-25T23:59:59+08:00',
  PADAM_SELEPAS: '2027-04-30T23:59:59+08:00', // 90 hari selepas program
  HAD_DEWASA: 300,
  HAD_KANAK: 100,
  MAKS_SEKALI: 20,      // setiap kategori, setiap borang
  MAKS_SETIAP_NOMBOR: 3 // pendaftaran aktif
};

var LAJUR = {
  Pendaftaran: ['Diterima', 'Rujukan', 'Status', 'Nama', 'WhatsApp', 'Emel', 'Dewasa', 'Kanak-kanak', 'Jumlah (RM)', 'Pilihan bayaran', 'Deposit (RM)', 'Baki (RM)', 'Alahan / keperluan khas', 'Pegawai', 'Sumber', 'Kod rujukan', 'UTM', 'ID'],
  Peserta: ['Rujukan', 'Kategori', 'Nama', 'Umur', 'Jantina'],
  Jabatan: ['Diterima', 'Rujukan', 'Status', 'Nama pegawai', 'Jabatan / syarikat', 'WhatsApp', 'Emel', 'Staff', 'Anggaran (RM)', 'Catatan', 'Pegawai', 'Sumber', 'Kod rujukan', 'UTM', 'ID']
};

/* Sama seperti yuran.js */
function kiraYuran(dewasa, kanak) {
  var kadarDewasa = dewasa >= 3 ? 115 : dewasa === 2 ? 120 : 125;
  var kadarKanak = kanak >= 2 ? 85 : 89;
  return dewasa * kadarDewasa + kanak * kadarKanak;
}

function Ralat(mesej) { this.mesej = mesej; }
function perlu(syarat, mesej) { if (!syarat) throw new Ralat(mesej); }

function teks(v, had, nama, wajib) {
  var s = typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
  perlu(!wajib || s.length >= 2, 'Sila isi ' + nama + '.');
  perlu(s.length <= had, nama + ' terlalu panjang.');
  return s;
}
function sumber(v) { return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, 200) : ''; }

/** Semak semua medan dan pulangkan data bersih. Angka yuran dari browser tidak dibaca. */
function sahkan(b) {
  perlu(b && typeof b === 'object', 'Borang tidak lengkap.');
  perlu(!b.laman, 'Pendaftaran tidak dapat diterima. Sila hubungi kami di WhatsApp.');
  perlu(typeof b.id === 'string' && /^[\w-]{8,64}$/.test(b.id), 'Borang tidak lengkap. Muat semula page dan cuba lagi.');
  perlu(b.jenis === 'keluarga' || b.jenis === 'jabatan', 'Pilih jenis pendaftaran.');
  perlu(b.setuju === true, 'Persetujuan diperlukan.');
  var d = { id: b.id, jenis: b.jenis, nama: teks(b.nama, 120, 'nama', true) };
  d.wa = String(b.wa || '').replace(/\D/g, '').replace(/^0/, '60');
  perlu(/^601\d{8,9}$/.test(d.wa), 'Semak nombor WhatsApp.');
  d.emel = teks(b.emel, 150, 'emel', b.jenis === 'jabatan');
  perlu(!d.emel || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.emel), 'Semak alamat emel.');
  d.pegawai = sumber(b.pegawai); d.sumber = sumber(b.sumber); d.rujuk = sumber(b.rujuk); d.utm = sumber(b.utm);

  if (b.jenis === 'jabatan') {
    d.organisasi = teks(b.organisasi, 200, 'nama jabatan atau syarikat', true);
    d.staff = Number(b.staff);
    perlu(Math.floor(d.staff) === d.staff && d.staff >= 1 && d.staff <= TETAPAN_SERVER.HAD_DEWASA, 'Semak bilangan staff.');
    d.catatan = teks(b.catatan, 500, 'catatan', false);
    return d;
  }

  perlu(Array.isArray(b.dewasa) && Array.isArray(b.kanak), 'Semak senarai peserta.');
  perlu(b.dewasa.length + b.kanak.length > 0, 'Pilih sekurang-kurangnya seorang peserta.');
  perlu(Math.max(b.dewasa.length, b.kanak.length) <= TETAPAN_SERVER.MAKS_SEKALI, 'Maksimum ' + TETAPAN_SERVER.MAKS_SEKALI + ' orang setiap kategori dalam satu borang.');
  var orang = function (p, anak) {
    perlu(p && typeof p === 'object', 'Semak senarai peserta.');
    var o = { nama: teks(p.nama, 120, 'nama setiap peserta', true), jantina: p.jantina, umur: '' };
    perlu(o.jantina === 'Lelaki' || o.jantina === 'Perempuan', 'Pilih jantina setiap peserta.');
    if (anak) {
      o.umur = p.umur === '' || p.umur == null ? NaN : Number(p.umur);
      perlu(Math.floor(o.umur) === o.umur && o.umur >= 6 && o.umur <= 13, 'Umur kanak-kanak mesti 6 hingga 13 tahun.');
    }
    return o;
  };
  d.dewasa = b.dewasa.map(function (p) { return orang(p, false); });
  d.kanak = b.kanak.map(function (p) { return orang(p, true); });
  perlu(!d.kanak.length || b.penjaga === true, 'Pendaftar mesti ibu bapa atau penjaga kanak-kanak.');
  perlu(b.bayar === 'penuh' || b.bayar === 'deposit', 'Pilih cara bayaran.');
  d.bayar = b.bayar;
  d.alahan = teks(b.alahan, 500, 'maklumat alahan', false);
  perlu(!d.alahan || b.setujuKesihatan === true, 'Persetujuan untuk maklumat kesihatan diperlukan.');
  return d;
}

function tab(nama) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = ss.getSheetByName(nama);
  if (!t) { t = ss.insertSheet(nama); t.appendRow(LAJUR[nama]); t.setFrozenRows(1); }
  return t;
}
function baca(nama) {
  var t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nama);
  if (!t || t.getLastRow() < 2) return [];
  var v = t.getDataRange().getValues(), h = v.shift();
  return v.map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = r[i]; }); return o; });
}
function status(r) { return String(r.Status).trim().toLowerCase(); }
function selamat(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; }
function tambah(nama, rows) {
  if (!rows.length) return;
  var t = tab(nama);
  t.getRange(t.getLastRow() + 1, 1, rows.length, LAJUR[nama].length).setValues(rows.map(function (r) { return r.map(selamat); }));
}
function baki(daftar, jabatan) {
  var b = { dewasa: TETAPAN_SERVER.HAD_DEWASA, kanak: TETAPAN_SERVER.HAD_KANAK };
  daftar.forEach(function (r) { if (status(r) !== 'batal') { b.dewasa -= Number(r.Dewasa) || 0; b.kanak -= Number(r['Kanak-kanak']) || 0; } });
  jabatan.forEach(function (r) { if (status(r) === 'sah') b.dewasa -= Number(r.Staff) || 0; });
  return b;
}
function rujukan(awalan) {
  var p = PropertiesService.getScriptProperties(), n = (Number(p.getProperty(awalan)) || 0) + 1;
  p.setProperty(awalan, String(n));
  return awalan + '-' + ('0000' + n).slice(-Math.max(4, String(n).length));
}
function dibuka() { return Date.now() <= new Date(TETAPAN_SERVER.TUTUP).getTime(); }

function simpan(d) {
  var daftar = baca('Pendaftaran'), jabatan = baca('Jabatan');
  var sama = function (r) { return r.ID === d.id; };
  if (d.jenis === 'jabatan') {
    var ada = jabatan.filter(sama)[0];
    if (ada) return { ok: true, rujukan: ada.Rujukan, jumlah: Number(ada['Anggaran (RM)']) };
    perlu(dibuka(), 'Pendaftaran telah ditutup.');
    var rj = rujukan('TMJ'), anggaran = kiraYuran(d.staff, 0);
    tambah('Jabatan', [[new Date(), rj, 'Baru', d.nama, d.organisasi, d.wa, d.emel, d.staff, anggaran, d.catatan, d.pegawai, d.sumber, d.rujuk, d.utm, d.id]]);
    return { ok: true, rujukan: rj, jumlah: anggaran };
  }
  var lama = daftar.filter(sama)[0];
  if (lama) return { ok: true, rujukan: lama.Rujukan, jumlah: Number(lama['Jumlah (RM)']), deposit: Number(lama['Deposit (RM)']), baki: Number(lama['Baki (RM)']) };
  perlu(dibuka(), 'Pendaftaran telah ditutup.');
  var aktif = daftar.filter(function (r) { return String(r.WhatsApp) === d.wa && status(r) !== 'batal'; });
  perlu(aktif.length < TETAPAN_SERVER.MAKS_SETIAP_NOMBOR, 'Nombor ini sudah ada beberapa pendaftaran. Sila hubungi kami di WhatsApp.');
  var b = baki(daftar, jabatan);
  [['dewasa', 'dewasa'], ['kanak', 'kanak-kanak']].forEach(function (k) {
    var tinggal = Math.max(0, b[k[0]]);
    perlu(!d[k[0]].length || d[k[0]].length <= tinggal, tinggal ? 'Tempat ' + k[1] + ' tinggal ' + tinggal + ' sahaja.' : 'Tempat ' + k[1] + ' sudah penuh.');
  });
  var r = rujukan('TM'), jumlah = kiraYuran(d.dewasa.length, d.kanak.length);
  var deposit = d.bayar === 'deposit' ? Math.round(jumlah * 50) / 100 : 0, bakiBayar = d.bayar === 'deposit' ? jumlah - deposit : 0;
  var baris = function (kategori) { return function (p) { return [r, kategori, p.nama, p.umur, p.jantina]; }; };
  tambah('Peserta', d.dewasa.map(baris('Dewasa')).concat(d.kanak.map(baris('Kanak-kanak'))));
  tambah('Pendaftaran', [[new Date(), r, 'Baru', d.nama, d.wa, d.emel, d.dewasa.length, d.kanak.length, jumlah, d.bayar === 'deposit' ? 'Deposit 50%' : 'Penuh', deposit, bakiBayar, d.alahan, d.pegawai, d.sumber, d.rujuk, d.utm, d.id]]);
  return { ok: true, rujukan: r, jumlah: jumlah, deposit: deposit, baki: bakiBayar };
}

function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Status sahaja. Jangan tambah apa-apa yang memulangkan data peserta di sini. */
function doGet() {
  var b = baki(baca('Pendaftaran'), baca('Jabatan'));
  return json({ ok: true, buka: dibuka(), dewasa: b.dewasa > 0, kanak: b.kanak > 0 });
}

function doPost(e) {
  try {
    var b;
    try { b = JSON.parse(e.postData.contents); } catch (x) { throw new Ralat('Borang tidak lengkap.'); }
    var d = sahkan(b), kunci = LockService.getScriptLock();
    kunci.waitLock(20000);
    try { var hasil = simpan(d); SpreadsheetApp.flush(); return json(hasil); } finally { kunci.releaseLock(); }
  } catch (err) {
    if (err instanceof Ralat) return json({ ok: false, ralat: err.mesej });
    console.error(err);
    return json({ ok: false, ralat: 'Sistem sibuk. Cuba sekali lagi, atau hubungi kami di WhatsApp.' });
  }
}

/** Jalankan sendiri dari Apps Script selepas 30/04/2027, seperti dijanjikan dalam notis privasi. */
function padamDataPeserta() {
  if (Date.now() <= new Date(TETAPAN_SERVER.PADAM_SELEPAS).getTime()) throw new Error('Belum tamat tempoh simpan (30/04/2027).');
  Object.keys(LAJUR).forEach(function (n) {
    var t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(n);
    if (t && t.getLastRow() > 1) t.deleteRows(2, t.getLastRow() - 1);
  });
}
