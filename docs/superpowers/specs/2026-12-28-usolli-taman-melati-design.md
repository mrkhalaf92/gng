# Design: Landing page Usolli Dewasa & Kanak-kanak, Taman Melati

Status: diluluskan dengan perubahan pada 28/12/2026. Sumber fakta dan copy: `landing-page-usolli-taman-melati.md` yang diberi pengguna (disalin ke `usolli-taman-melati/brief.md` semasa bina). Kalau dokumen ini bercanggah dengan brief tentang fakta atau copy, brief menang.

## Tujuan

Bengkel solat awam sehari di Masjid Salahuddin Al-Ayyubi, Taman Melati. Pengunjung daftar melalui satu page. Sasaran utama ibu bapa yang belajar bersama anak, kedua orang dewasa. Jabatan dan agensi boleh hantar staff ke bengkel dewasa yang sama.

- **Matlamat:** daftar terus dari telefon, jumlah yuran jelas sebelum hantar, lead jabatan boleh di-follow-up.
- **Bukan matlamat:** page khas agensi, dashboard admin, login, payment gateway pada versi pertama.
- **Gagal kalau:** kurungan `[...]` terpapar kepada orang awam, fakta direka, data kanak-kanak terdedah, atau tempat terlebih jual.

## Pendekatan

1. **Satu page, borang dua pilihan (dipilih pengguna).** Satu link, satu tempat update. Mesej jabatan kurang kuat berbanding page khas.
2. Dua page berasingan. Mesej lebih tepat, tapi dua tempat kena update.
3. Page asal dengan butang WhatsApp untuk jabatan. Cepat, tapi lead jabatan tak direkod.

## Page

Susunan dan copy ikut Bahagian B brief: hero, masalah, apa itu Usolli, dua bengkel, atur cara (kiri dan kanan), yuran dan kalkulator, **Hantar staff anda (baru)**, penganjur, testimoni, soalan lazim, borang, penutup, footer. Butang "Daftar sekarang" melekat di bawah skrin telefon dan hilang bila borang kelihatan.

Rupa (dikemas kini 28/12/2026 atas permintaan pengguna) ikut page Usolli rasmi, menggantikan palet teal dalam brief: hijau gelap, emas dan krim; Lora untuk tajuk, Montserrat untuk butang, Open Sans untuk isi. Page dibuka dengan papan "Solat Sempurna", soalan untuk dewasa, soalan untuk anak, satu ayat penyataan, dan kad daftar ringkas yang membawa maklumat ke borang penuh. Kad itu tidak menghantar apa-apa. Selepasnya "Semua Yang Anda Perlu Tahu". Atur cara dewasa di kiri dan kanak-kanak di kanan, bertindan pada telefon.

Jalur angka (17,862 peserta, ikut page rasmi 28/12/2026) dan galeri bergerak dewasa ikut page rasmi. Galeri anak guna gaya sendiri: hijau, huruf bulat, bingkai lengkung. Kedua-duanya boleh dihentikan, dan tidak bergerak bila peranti minta kurang gerakan. Kit Peserta termasuk untuk dewasa dan kanak-kanak.

Bahagian staff ditujukan kepada pekerja dan integriti (amanah, disiplin, fokus). Petikan peserta diambil daripada templat kertas cadangan GNG, gambar daripada laman utama GNG.

Gambar kanak-kanak digunakan selepas pengguna mengesahkan kebenaran ibu bapa. Gambar yang menunjukkan tag nama tidak digunakan.

## Borang

```
[ Diri sendiri / keluarga ]   [ Jabatan / syarikat ]
```

**Diri sendiri / keluarga** ikut medan dan peraturan brief. Medan nama, umur dan jantina muncul ikut bilangan yang dipilih. Pendaftar yang membawa kanak-kanak mesti mengesahkan dia ibu bapa atau penjaga.

**Jabatan / syarikat:** nama pegawai, jabatan atau syarikat, No. WhatsApp, emel, bilangan staff, catatan (pilihan), persetujuan. Nama staff tidak diminta di sini.

- Kadar jabatan ikut jadual dewasa (3 ke atas RM115); anggaran dipaparkan sebagai anggaran.
- Pertanyaan jabatan tidak memegang tempat sehingga GNG menukar statusnya kepada "Sah" dalam Sheet.
- Butang seksyen jabatan membuka pilihan jabatan terus.

**Selepas hantar:** page tunggu jawapan server, kemudian papar ringkasan, nombor rujukan, jumlah yang dikira server dan butang WhatsApp dengan mesej siap. Kalau hantar gagal, isian kekal dan ralat jelas dipaparkan; jangan papar berjaya. Mesej WhatsApp tidak membawa nama atau umur kanak-kanak.

**Bayaran:** versi pertama melalui arahan pasukan GNG di WhatsApp, sama seperti bengkel sedia ada. Pendaftar pilih bayar penuh atau deposit 50% dahulu; server kira deposit dan baki. Yuran tidak dipulangkan, dan ini dinyatakan sebelum butang hantar serta dalam soalan lazim. Baki perlu dijelaskan sebelum 25 Januari 2027. Event "bayaran selesai" hanya boleh dijejak selepas ada gateway.

## Server dan data

Google Apps Script dengan Google Sheet **private** (bukan Publish to Web), sama jenis seperti page asal.

- Semak semua medan, umur 6 hingga 13, had panjang teks, dan kira semula yuran. Angka dari browser diabaikan.
- `LockService` semasa semak kapasiti dan simpan. Had 300 dewasa dan 100 kanak-kanak. Pendaftaran keluarga memegang tempat sehingga statusnya "Batal".
- Page boleh minta status buka atau penuh sahaja. Tiada endpoint yang memulangkan data peserta.
- ID pendaftaran dari browser menghalang rekod berganda bila orang tekan dua kali atau cuba semula.
- Teks yang bermula dengan `=`, `+`, `-`, `@` dijadikan teks biasa. Ada medan perangkap untuk bot.
- Tab berasingan: Pendaftaran, Peserta, Jabatan.
- Kod sumber `s`, UTM dan kod rujukan `r` disimpan seperti page asal.

## Privasi

- Notis privasi dalam page: apa dikumpul, tujuan, siapa boleh lihat, tempoh simpan dan cara minta padam. Tempoh cadangan: padam 90 hari selepas program.
- Alahan dan keperluan khas ialah maklumat kesihatan, jadi ada ayat persetujuan sendiri bila medan itu diisi.
- Tiada nombor kad pengenalan. Pixel tidak menerima nama, telefon atau data kanak-kanak.

## Tetapan dan maklumat belum ada

Semua fakta sesi duduk dalam satu fail tetapan. Seksyen, soalan atau pixel yang belum ada maklumat disembunyikan automatik.

**Sudah disahkan:** Sabtu 30 Januari 2027. Pendaftaran tutup 25 Januari 2027, 11.59 malam. WhatsApp: Ust Khalaf 018-202 7396 (utama) dan Ust Ridzwan 017-884 6727. Pautan `?c=ridzwan` menjadikan Ust Ridzwan yang utama.

**Wajib sebelum live:** URL Apps Script. Selagi kosong, borang tidak menerima pendaftaran dan pengunjung diarah ke WhatsApp.

**Boleh menyusul:** bahan atau sijil, penceramah, testimoni, jawapan uzur, parking, pixel, bahan tambahan untuk dibawa.

**Anak sahaja:** dibenarkan. Pendaftar tetap ibu bapa atau penjaga, dan perlu sahkan.

Bukti peserta: 17,862, ikut page asal. Ini menggantikan "lebih 10,000" dalam brief.

## Fail

`usolli-taman-melati/`: `index.html`, `tetapan.js`, `yuran.js`, `app.js`, `gaya.css`, `aset/`, `server/Code.gs`, `brief.md`, dan panduan pasang ringkas. HTML, CSS dan JavaScript biasa, tiada build step.

## Ujian

- Enam contoh yuran dalam brief, di page dan di server.
- Server: umur luar had, medan kosong, kapasiti tepat penuh dan terlebih, hantar berganda, angka yuran dipalsukan, teks formula.
- Browser pada saiz telefon dan desktop: dua pilihan borang, tab, kalkulator, ralat server, tetapan kosong tidak memaparkan kurungan.

## Diserahkan kepada pembina

Jarak, saiz, animasi ringan, susunan kad, dan ayat mesej ralat.


## Perubahan yuran, 28/12/2026

Kanak-kanak RM 89 seorang, 2 orang ke atas RM 85 seorang (sebelum ini RM 69 dan RM 65). Dewasa tidak berubah. Kadar ini mengatasi angka dalam brief. Dewasa di Dewan Utama, kanak-kanak di Dewan Solat.

Umur: dewasa 18 tahun ke atas, kanak-kanak 6 hingga 13 tahun. Umur 14 hingga 17 tidak dibuka untuk sesi ini. Borang tidak meminta umur dewasa, jadi had ini dinyatakan sahaja.
