/* Semua maklumat sesi di sini. Bahagian yang dibiarkan kosong ('' atau []) disembunyikan. */
var TETAPAN = {
  api: 'https://script.google.com/macros/s/AKfycbzIPiaAAR77Vgdpov0ke_hif6sGRzyFadJ2P5PNcko6fzE27kh7X9gK7G9RpcpDwbWx/exec', // Web App Apps Script
  tarikh: 'Sabtu, 30 Januari 2027',
  tarikhPendek: 'Sabtu, 30 Jan 2027',
  tarikhTutup: '25 Januari 2027',
  tutup: '2027-01-25T23:59:59+08:00',        // sama dengan TUTUP dalam server/Code.gs
  depositTamat: '2027-01-25T00:00:00+08:00', // mulai masa ini, bayar penuh sahaja
  maksSekali: 20,                            // sama dengan MAKS_SEKALI dalam server/Code.gs
  pegawai: [                                 // yang pertama jadi utama; ?c=ridzwan menukar yang utama
    { kod: 'khalaf', nama: 'Ust Khalaf', wa: '60182027396', papar: '018-202 7396' },
    { kod: 'ridzwan', nama: 'Ust Ridzwan', wa: '60178846727', papar: '017-884 6727' }
  ],
  termasukLain: 'Kit Peserta untuk dewasa dan kanak-kanak (workbook, pen eksklusif dan woven beg)',
  penceramah: [],                            // { nama: '', gambar: 'aset/x.jpg', latar: '' }
  testimoni: [],                             // { petikan: '', nama: '' } dengan kebenaran peserta
  bakiBayaran: 'Baki deposit perlu dijelaskan sebelum 25 Januari 2027.',
  uzur: '',
  parking: '',
  bawaLain: '',
  metaPixel: '',
  tiktokPixel: ''
};
