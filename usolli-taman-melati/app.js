(function () {
  'use strict';
  var T = window.TETAPAN, Y = window.YURAN;
  var $ = function (s, a) { return (a || document).querySelector(s); };
  var $$ = function (s, a) { return Array.prototype.slice.call((a || document).querySelectorAll(s)); };
  function el(tag, attr, teks) {
    var e = document.createElement(tag);
    for (var k in attr || {}) e.setAttribute(k, attr[k]);
    if (teks != null) e.textContent = teks;
    return e;
  }
  function rm(n) { return 'RM ' + (n % 1 ? n.toFixed(2) : String(n).replace(/\B(?=(\d{3})+$)/g, ',')); }

  /* Maklumat sesi */
  $$('[data-isi]').forEach(function (e) { e.textContent = T[e.dataset.isi] || ''; });
  $$('[data-perlu]').forEach(function (e) { var v = T[e.dataset.perlu]; e.hidden = !(v && v.length); });
  T.penceramah.forEach(function (p) {
    var d = el('div', { 'class': 'orang' }), t = el('div');
    if (p.gambar) d.appendChild(el('img', { src: p.gambar, alt: p.nama }));
    t.appendChild(el('b', null, p.nama)); t.appendChild(el('p', null, p.latar || '')); d.appendChild(t); $('#penceramah').appendChild(d);
  });
  T.testimoni.forEach(function (p) {
    var q = el('blockquote'); q.appendChild(el('p', null, p.petikan)); q.appendChild(el('b', null, p.nama)); $('#testimoni').appendChild(q);
  });

  /* Sumber dan pegawai */
  var q = new URLSearchParams(location.search);
  var KOD = { tt: 'TikTok', fb: 'Facebook', ig: 'Instagram', th: 'Threads', wa: 'WhatsApp', iklan: 'Iklan', web: 'Web' };
  var sumber = KOD[(q.get('s') || '').toLowerCase()] || q.get('utm_source') || 'Web';
  var utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].filter(function (k) { return q.get(k); }).map(function (k) { return k + '=' + q.get(k); }).join(' ');
  var pilih = (q.get('c') || '').toLowerCase();
  var pegawai = T.pegawai.slice().sort(function (a, b) { return (b.kod === pilih) - (a.kod === pilih); });
  function wa(p, mesej) { return 'https://wa.me/' + p.wa + '?text=' + encodeURIComponent(mesej); }
  var TANYA = 'Assalamualaikum, saya nak tanya tentang Bengkel Usolli Taman Melati, ' + T.tarikh + '.';
  $$('[data-wa]').forEach(function (a) { a.href = wa(pegawai[0], TANYA); a.dataset.klik = 'whatsapp'; });
  var sw = $('#senarai-wa'); sw.textContent = '';
  pegawai.forEach(function (p, i) { if (i) sw.append(' atau '); sw.appendChild(el('a', { href: wa(p, TANYA), 'data-klik': 'whatsapp' }, p.nama + ' ' + p.papar)); });

  /* Tracking. Tiada nama, telefon atau data peserta dihantar. */
  if (T.metaPixel) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('set', 'autoConfig', false, T.metaPixel); fbq('init', T.metaPixel); fbq('track', 'PageView');
  }
  if (T.tiktokPixel) {
    !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track'];ttq.setAndDefer=function(o,m){o[m]=function(){o.push([m].concat(Array.prototype.slice.call(arguments,0)))}};ttq.methods.forEach(function(m){ttq.setAndDefer(ttq,m)});ttq.load=function(id){var u='https://analytics.tiktok.com/i18n/pixel/events.js';ttq._i=ttq._i||{};ttq._i[id]=[];ttq._i[id]._u=u;ttq._t=ttq._t||{};ttq._t[id]=+new Date;ttq._o=ttq._o||{};var s=d.createElement('script');s.async=!0;s.src=u+'?sdkid='+id+'&lib='+t;d.head.appendChild(s)};ttq.load(T.tiktokPixel);ttq.page()}(window,document,'ttq');
  }
  function jejak(nama, meta, tt) {
    (window.dataLayer = window.dataLayer || []).push({ event: nama });
    if (window.fbq) fbq(meta === 'Lead' ? 'track' : 'trackCustom', meta);
    if (window.ttq) ttq.track(tt);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    if (a.dataset.jenis) tukarJenis(a.dataset.jenis);
    if (a.dataset.klik === 'daftar') jejak('klik_daftar', 'KlikDaftar', 'ClickButton');
    if (a.dataset.klik === 'whatsapp' || 'waSiap' in a.dataset) jejak('klik_whatsapp', 'KlikWhatsApp', 'Contact');
    if (a.getAttribute('href') === '#privasi') $('#privasi').open = true;
  });

  /* Gambar bergerak: salinan kedua buat pusingan tidak putus. Kalau peranti minta kurang gerakan, leret sendiri. */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $$('[data-reel]').forEach(function (r) {
    var l = r.firstElementChild;
    Array.prototype.slice.call(l.children).forEach(function (f) {
      var s = f.cloneNode(true); s.setAttribute('aria-hidden', 'true'); s.firstElementChild.alt = ''; l.appendChild(s);
    });
    var b = el('button', { type: 'button', 'class': 'henti-btn' }, 'Hentikan gambar');
    b.addEventListener('click', function () { b.textContent = r.classList.toggle('henti') ? 'Gerakkan gambar' : 'Hentikan gambar'; });
    r.after(b);
  });

  /* Bilangan peserta: kalkulator dan borang berkongsi angka yang sama */
  var borang = $('#borang'), F = borang.elements;
  var bil = { dewasa: 1, kanak: 0 }, penuh = { dewasa: false, kanak: false };
  var LABEL = { dewasa: 'dewasa', kanak: 'kanak-kanak' };
  $$('[data-bilang]').forEach(function (k) {
    var jenis = k.dataset.bilang;
    [['−', -1, 'Kurangkan '], ['+', 1, 'Tambah ']].forEach(function (x, i) {
      var b = el('button', { type: 'button', 'aria-label': x[2] + LABEL[jenis] }, x[0]);
      b.addEventListener('click', function () { bil[jenis] = Math.max(0, Math.min(T.maksSekali, bil[jenis] + x[1])); segar(); });
      if (i) k.appendChild(el('output'));
      k.appendChild(b);
    });
  });
  function baris(ke, kiri, kanan, kelas) { var d = el('div', kelas ? { 'class': kelas } : null); d.appendChild(el('span', null, kiri)); d.appendChild(el('span', null, kanan)); ke.appendChild(d); }
  function pecahan(ke, d, k, deposit, sebut) {
    ke.textContent = '';
    if (!d && !k) { ke.appendChild(el('p', null, 'Pilih bilangan untuk nampak jumlah.')); return; }
    if (d) baris(ke, d + (sebut || ' dewasa') + ' × ' + rm(Y.kadarDewasa(d)), rm(d * Y.kadarDewasa(d)));
    if (k) baris(ke, k + ' kanak-kanak × ' + rm(Y.kadarKanak(k)), rm(k * Y.kadarKanak(k)));
    var j = Y.kiraYuran(d, k);
    baris(ke, 'Jumlah', rm(j), 'jumlah');
    if (deposit) baris(ke, deposit, rm(Y.kiraDeposit(j)));
  }
  function medan(label, input) {
    var d = el('div', { 'class': 'medan' }); d.appendChild(el('label', { 'for': input.id }, label)); d.appendChild(input); return d;
  }
  function pilihan(id, kunci, isi) {
    var s = el('select', { id: id, 'data-p': kunci }); s.appendChild(el('option', { value: '' }, 'Pilih'));
    isi.forEach(function (v) { s.appendChild(el('option', { value: v }, v)); }); return s;
  }
  function senarai(jenis) {
    var ke = $('#senarai-' + jenis);
    while (ke.children.length > bil[jenis]) ke.lastChild.remove();
    while (ke.children.length < bil[jenis]) {
      var n = ke.children.length + 1, id = jenis + n, f = el('fieldset', { 'class': 'peserta' }), b = el('div', { 'class': jenis === 'kanak' ? 'butir' : 'butir satu' });
      f.appendChild(el('legend', null, (jenis === 'kanak' ? 'Kanak-kanak ' : 'Dewasa ') + n));
      f.appendChild(medan('Nama', el('input', { id: id + '-nama', 'data-p': 'nama', maxlength: 120, autocomplete: 'off' })));
      if (jenis === 'kanak') b.appendChild(medan('Umur', pilihan(id + '-umur', 'umur', [6, 7, 8, 9, 10, 11, 12, 13])));
      b.appendChild(medan('Jantina', pilihan(id + '-jantina', 'jantina', ['Lelaki', 'Perempuan'])));
      f.appendChild(b); ke.appendChild(f);
    }
  }
  function jenis() { return F.jenis.value; }
  /* Hari terakhir: baki deposit perlu selesai sebelum hari ini, jadi pilihan deposit disorokkan. */
  function depositBuka() { return Date.now() < Date.parse(T.depositTamat); }
  function segar() {
    var dep = depositBuka();
    if (!dep) F.bayar.value = 'penuh';
    $$('[data-deposit]').forEach(function (e) { e.hidden = !dep; });
    $$('[data-hari-akhir]').forEach(function (e) { e.hidden = dep; });
    $$('[data-bilang]').forEach(function (k) {
      var j = k.dataset.bilang, b = $$('button', k);
      $('output', k).textContent = bil[j]; b[0].disabled = bil[j] <= 0; b[1].disabled = penuh[j] || bil[j] >= T.maksSekali;
    });
    senarai('dewasa'); senarai('kanak');
    $('#medan-penjaga').hidden = !bil.kanak;
    $('#medan-kesihatan').hidden = !F.alahan.value.trim();
    $('#salah-bilangan').textContent = '';
    $$('[data-pecahan]').forEach(function (k) { pecahan(k, bil.dewasa, bil.kanak, dep ? 'Deposit 50%' : ''); });
    var j = jenis(), pb = $('[data-pecahan-borang]');
    $$('[data-untuk]').forEach(function (e) { e.hidden = e.dataset.untuk !== j; });
    if (j === 'keluarga') pecahan(pb, bil.dewasa, bil.kanak, F.bayar.value === 'deposit' ? 'Bayar sekarang (50%)' : '');
    else {
      var s = Number(F.staff.value); pecahan(pb, s > 0 && s <= 300 && s % 1 === 0 ? s : 0, 0, '', ' staff');
      if (pb.children.length > 1) pb.appendChild(el('p', null, 'Anggaran sahaja. Sebut harga rasmi akan dihantar oleh pasukan kami.'));
      else pb.firstChild.textContent = 'Isi bilangan staff untuk nampak anggaran.';
    }
    if (!sibuk) $('#hantar').textContent = j === 'jabatan' ? 'Minta sebut harga' : 'Hantar pendaftaran';
  }
  function tukarJenis(j) { F.jenis.value = j; segar(); }

  /* Semakan borang */
  function tanda(input, mesej) {
    var m = input.closest('.medan'), s = $('.salah', m);
    if (!s) { s = el('p', { 'class': 'salah', id: (input.id || input.name) + '-salah' }); m.appendChild(s); }
    s.textContent = mesej;
    if (mesej) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', s.id); }
    else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
  }
  var SALAH_WA = 'Semak nombor ini, contoh 012 345 6789.';
  function waSah(v) { return /^601\d{8,9}$/.test(v.replace(/\D/g, '').replace(/^0/, '60')); }
  function semak() {
    var pertama = null, jb = jenis() === 'jabatan';
    function uji(input, ok, mesej) { tanda(input, ok ? '' : mesej); if (!ok && !pertama) pertama = input; }
    if (jb) uji(F.organisasi, F.organisasi.value.trim().length > 1, 'Isi nama jabatan atau syarikat.');
    uji(F.nama, F.nama.value.trim().length > 1, 'Isi nama anda.');
    uji(F.wa, waSah(F.wa.value), SALAH_WA);
    var em = F.emel.value.trim();
    uji(F.emel, em ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) : !jb, em ? 'Semak alamat emel ini.' : 'Isi emel untuk kami hantar sebut harga.');
    if (jb) { var s = Number(F.staff.value); uji(F.staff, s >= 1 && s <= 300 && s % 1 === 0, 'Isi bilangan staff, 1 hingga 300.'); }
    else {
      $$('.peserta [data-p]').forEach(function (i) {
        var p = i.dataset.p;
        uji(i, i.value.trim().length > (p === 'nama' ? 1 : 0), p === 'nama' ? 'Isi nama peserta.' : p === 'umur' ? 'Pilih umur.' : 'Pilih jantina.');
      });
      if (!bil.dewasa && !bil.kanak) { $('#salah-bilangan').textContent = 'Pilih sekurang-kurangnya seorang peserta.'; pertama = pertama || $('#borang [data-bilang] button:not(:disabled)'); }
      if (bil.kanak) uji(F.penjaga, F.penjaga.checked, 'Pendaftar mesti ibu bapa atau penjaga.');
      if (F.alahan.value.trim()) uji(F.setujuKesihatan, F.setujuKesihatan.checked, 'Tandakan persetujuan ini, atau kosongkan ruangan alahan.');
    }
    uji(F.setuju, F.setuju.checked, 'Tandakan persetujuan untuk teruskan.');
    if (pertama) pertama.focus();
    return !pertama;
  }
  function kumpul() {
    var b = { jenis: jenis(), nama: F.nama.value, wa: F.wa.value, emel: F.emel.value, laman: F.laman.value, setuju: F.setuju.checked,
      pegawai: pegawai[0].nama, sumber: sumber, rujuk: q.get('r') || '', utm: utm };
    if (b.jenis === 'jabatan') { b.organisasi = F.organisasi.value; b.staff = Number(F.staff.value); b.catatan = F.catatan.value; return b; }
    ['dewasa', 'kanak'].forEach(function (j) {
      b[j] = $$('#senarai-' + j + ' .peserta').map(function (f) { var o = {}; $$('[data-p]', f).forEach(function (i) { o[i.dataset.p] = i.dataset.p === 'umur' ? Number(i.value) : i.value; }); return o; });
    });
    b.penjaga = F.penjaga.checked; b.alahan = F.alahan.value; b.setujuKesihatan = F.setujuKesihatan.checked; b.bayar = F.bayar.value;
    return b;
  }

  /* Hantar. ID kekal bila cuba semula isi yang sama, supaya server tidak simpan dua kali. */
  var sibuk = false, akhir = '', idAkhir = '';
  function idBaru() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  borang.addEventListener('submit', function (e) {
    e.preventDefault();
    var ralat = $('#salah-hantar'), btn = $('#hantar');
    if (sibuk || !T.api) return;
    ralat.textContent = '';
    if (jenis() === 'keluarga' && F.bayar.value === 'deposit' && !depositBuka()) { segar(); ralat.textContent = 'Pilihan deposit sudah tamat. Jumlah di atas ialah bayaran penuh. Tekan hantar sekali lagi kalau setuju.'; return; }
    if (!semak()) return;
    var b = kumpul(), isi = JSON.stringify(b);
    if (isi !== akhir) { akhir = isi; idAkhir = idBaru(); }
    b.id = idAkhir;
    sibuk = true; btn.disabled = true; btn.textContent = 'Sedang hantar…';
    var had = new AbortController(), masa = setTimeout(function () { had.abort(); }, 40000);
    fetch(T.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b), signal: had.signal })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (r) { if (r.ok === true && r.rujukan) selesai(b, r); else ralat.textContent = r.ralat || 'Pendaftaran tidak diterima. Hubungi kami di WhatsApp.'; })
      .catch(function () { ralat.textContent = 'Pendaftaran belum dapat disahkan. Maklumat anda masih ada di sini, jadi tekan hantar sekali lagi atau hubungi ' + pegawai[0].nama + ' di WhatsApp ' + pegawai[0].papar + '.'; })
      .then(function () { clearTimeout(masa); sibuk = false; btn.disabled = false; segar(); });
  });
  function selesai(b, r) {
    var jb = b.jenis === 'jabatan', dl = $('#b-ringkasan'), m;
    var peserta = jb ? b.staff + ' staff' : [b.dewasa.length && b.dewasa.length + ' dewasa', b.kanak.length && b.kanak.length + ' kanak-kanak'].filter(Boolean).join(', ');
    var isi = [['No. rujukan', r.rujukan], ['Nama', b.nama.trim()]];
    if (jb) isi.push(['Jabatan / syarikat', b.organisasi.trim()]);
    isi.push(['Peserta', peserta], [jb ? 'Anggaran' : 'Jumlah yuran', rm(r.jumlah)]);
    if (r.deposit) isi.push(['Deposit 50%', rm(r.deposit)], ['Baki', rm(r.baki)]);
    dl.textContent = '';
    isi.forEach(function (x) { var d = el('div'); d.appendChild(el('dt', null, x[0])); d.appendChild(el('dd', null, x[1])); dl.appendChild(d); });
    $('#b-tajuk').textContent = jb ? 'Permintaan anda sudah diterima' : 'Pendaftaran anda sudah diterima';
    $('#b-teks').textContent = jb ? 'Tekan butang di bawah untuk terus berhubung dengan kami. Tempat staff disahkan selepas urusan sebut harga selesai.' : 'Satu langkah lagi: hubungi kami di WhatsApp untuk dapatkan arahan bayaran.' + (r.deposit && T.bakiBayaran ? ' ' + T.bakiBayaran : '');
    m = 'Assalamualaikum, ' + (jb ? 'saya nak minta sebut harga Bengkel Usolli Taman Melati, ' : 'saya sudah daftar Bengkel Usolli Taman Melati, ') + T.tarikh + '.\n\n' +
      isi.map(function (x) { return x[0] + ': ' + x[1]; }).join('\n') + (jb ? '' : '\n\nMohon arahan bayaran.');
    $('#b-wa').textContent = 'WhatsApp ' + pegawai[0].nama; $('#b-wa').href = wa(pegawai[0], m);
    if (pegawai[1]) { $('#b-wa2').textContent = 'Atau hubungi ' + pegawai[1].nama + '.'; $('#b-wa2').href = wa(pegawai[1], m); }
    borang.hidden = true; $('#berjaya').hidden = false; $('#berjaya').focus(); $('#daftar').scrollIntoView();
    jejak('borang_dihantar', 'Lead', 'SubmitForm');
  }

  borang.addEventListener('input', function (e) {
    var t = e.target;
    if (t.getAttribute('aria-invalid')) tanda(t, '');
    if (['staff', 'alahan', 'bayar', 'jenis'].indexOf(t.name) > -1) segar();
  });
  /* Pendaftar dewasa biasanya peserta pertama. Isi sekali sahaja, masih boleh ditukar. */
  function isiPertama() { var i = $('#dewasa1-nama'); if (i && !i.value) i.value = F.nama.value.trim(); }
  F.nama.addEventListener('change', isiPertama);

  /* Kad di atas hanya memulakan borang. Tiada apa dihantar dari sini. */
  var mula = $('#mula'), mNama = $('#m-nama'), mWa = $('#m-wa');
  mula.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) tanda(e.target, ''); });
  mula.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = mNama.value.trim().length > 1, w = waSah(mWa.value);
    tanda(mNama, n ? '' : 'Isi nama anda.'); tanda(mWa, w ? '' : SALAH_WA);
    if (!n || !w) { (n ? mWa : mNama).focus(); return; }
    F.nama.value = mNama.value.trim(); F.wa.value = mWa.value;
    [F.nama, F.wa].forEach(function (i) { tanda(i, ''); });
    tukarJenis('keluarga'); isiPertama(); jejak('klik_daftar', 'KlikDaftar', 'ClickButton');
    var i = $$('.peserta [data-p]').filter(function (x) { return !x.value; })[0] || F.emel;
    i.focus({ preventScroll: true }); (i.closest('.peserta') || $('#daftar')).scrollIntoView({ block: 'center' });
  });

  if (/\.netlify\.app$/.test(location.hostname)) document.documentElement.classList.add('netlify');

  /* Butang melekat hilang bila borang atau butang daftar lain kelihatan */
  if ('IntersectionObserver' in window) {
    var nampak = new Set(), io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { nampak[x.isIntersecting ? 'add' : 'delete'](x.target); });
      $('#lekat').classList.toggle('sorok', nampak.size > 0);
    });
    $$('.hero .emas, #kira .btn, #daftar, .penutup .emas').forEach(function (x) { io.observe(x); });
  }

  /* Status pendaftaran */
  function notis(t) { $('#notis').textContent = t; $('#notis').hidden = false; }
  var hubungi = ' Hubungi ' + pegawai.map(function (p) { return p.nama + ' ' + p.papar; }).join(' atau ') + '.';
  function tutup() { borang.hidden = true; $('#mula').hidden = true; notis('Pendaftaran telah ditutup pada ' + T.tarikhTutup + '.' + hubungi); }
  segar();
  if (Date.now() > Date.parse(T.tutup)) tutup();
  else if (!T.api) { $('#hantar').disabled = true; notis('Pendaftaran online belum dibuka.' + hubungi); }
  else fetch(T.api).then(function (r) { return r.json(); }).then(function (r) {
    if (r.ok !== true || !$('#berjaya').hidden) return;
    if (!r.buka) return tutup();
    penuh = { dewasa: !r.dewasa, kanak: !r.kanak };
    if (penuh.dewasa && penuh.kanak) notis('Semua tempat sudah penuh.' + hubungi);
    else if (penuh.dewasa) notis('Tempat dewasa sudah penuh. Tempat kanak-kanak masih ada.');
    else if (penuh.kanak) notis('Tempat kanak-kanak sudah penuh. Tempat dewasa masih ada.');
    if (penuh.dewasa) bil.dewasa = 0; if (penuh.kanak) bil.kanak = 0;
    segar();
  }).catch(function () { /* server akan semak semula semasa hantar */ });
})();
