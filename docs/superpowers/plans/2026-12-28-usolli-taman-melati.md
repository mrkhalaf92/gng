# Usolli Taman Melati Implementation Plan

**Goal:** Landing page satu page dengan borang keluarga dan jabatan, disimpan ke Google Sheet private.
**Spec:** `docs/superpowers/specs/2026-12-28-usolli-taman-melati-design.md`
**Cara:** dibina terus dalam session ini, test dahulu untuk logik.

## Kekangan
- Tiada build step. Copy ikut `brief.md`. Emas untuk butang sahaja. Isi minimum 16px.
- Tiada `[KURUNGAN]` terpapar. Tiada endpoint memulangkan data peserta.

## Review focus
- Hantar semula selepas timeout: satu rekod sahaja, rujukan sama.
- Kapasiti hampir penuh: tolak keseluruhan, nyatakan baki.
- Angka yuran dipalsukan: server kira sendiri.
- Tukar bilangan peserta: nama yang sudah ditaip kekal.
- Server gagal: isian kekal, tiada mesej berjaya.

## Tugasan
- [x] 1. `yuran.js` `kiraYuran(dewasa,kanak)`, `kiraDeposit(jumlah)` + `ujian/yuran.test.js`
- [x] 2. `server/Code.gs` `sahkan`, `simpan`, `doGet`, `doPost`, `padamDataPeserta` + `ujian/server.test.js`
- [x] 3. `index.html`, `gaya.css`, `tetapan.js`, `app.js`, aset dan gambar share
- [x] 4. `ujian/browser.test.js`: telefon dan desktop, dua borang, ralat, tetapan kosong
- [x] 5. `PANDUAN.md`
