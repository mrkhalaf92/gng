# Panduan pasang: Usolli Taman Melati

## 1. Sambung borang ke Google Sheet
1. Buka Google Sheet baru dalam akaun GNG. Biarkan private. Jangan guna "Publish to web".
2. Extensions > Apps Script. Padam kod asal, tampal isi `server/Code.gs`, Save.
3. Project Settings: tukar time zone kepada Kuala Lumpur.
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Benarkan akses bila diminta.
5. Salin URL yang berakhir dengan `/exec`, tampal di `api: ''` dalam `tetapan.js`.

"Anyone" hanya membenarkan orang hantar borang. Sheet kekal private dan tiada data peserta dipulangkan.
Kalau `Code.gs` diubah kemudian: Deploy > Manage deployments > Edit > **New version**, supaya URL kekal sama.

## 2. Naikkan page (Netlify)
1. Extract zip page. Log masuk Netlify, Projects > Add new project > Deploy manually, dan tarik folder tadi ke ruang upload. `index.html` mesti terus nampak bila folder dibuka.
2. Tukar nama project kepada `usolli-tamanmelati`. Kalau nama lain digunakan, tukar `og:image` dalam `index.html`.
3. Untuk update: buka project yang sama > Deploys, dan tarik folder baru. Jangan buat project baru, sebab link akan berubah. Pelan percuma ada 300 kredit sebulan dan setiap upload guna 15. Bila kredit habis, page dihentikan sampai bulan berikutnya.

Jangan upload `server`, `ujian` dan `brief.md`.

## 3. Uji sebelum kongsi
Buat satu pendaftaran keluarga dan satu jabatan dari telefon. Semak Sheet dan WhatsApp, kemudian padam baris ujian dalam ketiga-tiga tab.

## 4. Kerja harian dalam Sheet
- **Pendaftaran:** tukar Status kepada `Batal` untuk lepaskan tempat. Status lain, contohnya `Deposit` atau `Lunas`, untuk rekod sendiri.
- **Jabatan:** tempat hanya ditolak daripada 300 bila Status ditulis `Sah`.
- Jangan tukar nama tab atau tajuk lajur.

## 5. Link untuk setiap saluran
Tambah `?s=th` Threads, `?s=tt` TikTok, `?s=fb` Facebook, `?s=ig` Instagram, `?s=wa` WhatsApp, `?s=iklan` iklan.
Tambah `&c=ridzwan` supaya WhatsApp pergi kepada Ust Ridzwan. Tanpa itu, ia pergi kepada Ust Khalaf.

## 6. Tukar maklumat
Penceramah, testimoni, parking, uzur dan lain-lain: isi dalam `tetapan.js`, bahagian itu terus muncul.
- Tukar **yuran**: `yuran.js`, `server/Code.gs`, dan jadual, contoh serta "dari RM" dalam `index.html`.
- Tukar **tarikh**: `tetapan.js`, `TUTUP` dalam `server/Code.gs`, bahagian atas `index.html` dan `aset/share.jpg` (untuk preview WhatsApp).

## 7. Selepas program
Selepas 30 April 2027, jalankan `padamDataPeserta` dalam Apps Script. Ini dijanjikan dalam notis privasi.

## Ujian
`node --test ujian/*.test.js` (ujian browser perlukan Playwright).
