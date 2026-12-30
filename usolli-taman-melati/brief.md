# Landing Page: Usolli Dewasa & Kanak-kanak, Taman Melati

Fail ini ada dua bahagian. Bahagian A ialah arahan untuk orang atau AI yang bina page. Bahagian B ialah copy yang dipaparkan kepada pengunjung.

Semua yang dalam `[KURUNGAN]` belum ada maklumat. Jangan reka. Kalau belum diisi, sembunyikan bahagian itu.

---

# BAHAGIAN A: ARAHAN BINA PAGE

## Tujuan

Satu page, satu tindakan: pengunjung daftar dan bayar untuk bengkel solat.

- **Sasaran utama:** ibu bapa yang mahu belajar solat bersama anak
- **Sasaran kedua:** orang dewasa yang datang sendiri, berpasangan atau berkumpulan
- **Sumber trafik:** Threads, TikTok, Facebook dan WhatsApp, jadi reka untuk telefon dahulu
- **Bahasa:** Bahasa Melayu Malaysia

## Fakta program

| Perkara | Dewasa | Kanak-kanak |
|---|---|---|
| Ruang | Dewan | Dewan solat |
| Kapasiti | 200 orang | 100 orang |
| Umur | Dewasa, muslimin dan muslimat | 6 hingga 13 tahun |
| Masa | 8.30 pagi – 4.30 petang | 8.30 pagi – 4.30 petang |

- **Lokasi:** Masjid Salahuddin Al-Ayyubi, Taman Melati, Kuala Lumpur
- **Tarikh:** [TARIKH]
- **Penganjur:** Geng Ngaji Global Sdn Bhd (1435407-W)

## Yuran dan cara kira

| Kategori | Bilangan | Yuran seorang |
|---|---|---|
| Dewasa | 1 | RM 125 |
| Dewasa | 2 | RM 120 |
| Dewasa | 3 ke atas | RM 115 |
| Kanak-kanak | 1 | RM 69 |
| Kanak-kanak | 2 ke atas | RM 65 |

Dewasa dan kanak-kanak dikira berasingan. Kadar diskaun dikenakan kepada semua peserta dalam kategori itu.

```js
function kiraYuran(dewasa, kanak) {
  const kadarDewasa = dewasa >= 3 ? 115 : dewasa === 2 ? 120 : 125;
  const kadarKanak = kanak >= 2 ? 65 : 69;
  return dewasa * kadarDewasa + kanak * kadarKanak;
}
```

Semakan:

| Dewasa | Kanak-kanak | Jumlah |
|---|---|---|
| 1 | 0 | RM 125 |
| 2 | 0 | RM 240 |
| 3 | 0 | RM 345 |
| 1 | 1 | RM 194 |
| 2 | 1 | RM 309 |
| 2 | 2 | RM 370 |

## Rupa

- **Warna:** latar gelap, teal `#2BBBB5`, emas `#E8B53A`, teks tajuk `#F3F1EA`, teks isi `#C9D3D2`
- **Butang utama:** emas dengan teks gelap. Guna emas untuk butang sahaja supaya mudah nampak
- **Font:** Montserrat untuk tajuk, Open Sans untuk isi (minimum 16px)
- **Gambar:** gambar sebenar bengkel GNG. Jangan guna gambar AI atau stok untuk menggambarkan peserta GNG
- **Gambar kanak-kanak:** guna hanya kalau ada kebenaran ibu bapa
- **Logo GNG:** atas kiri
- **Butang daftar:** melekat di bawah skrin telefon

## Borang pendaftaran

1. Nama penuh pendaftar
2. No. WhatsApp
3. Emel (pilihan)
4. Bilangan dewasa, kemudian nama dan jantina setiap seorang
5. Bilangan kanak-kanak, kemudian nama, umur (6 hingga 13) dan jantina setiap seorang
6. Alahan atau keperluan khas (pilihan)
7. Kotak persetujuan: "Saya bersetuju maklumat ini digunakan untuk urusan program ini sahaja."

Peraturan borang:

- Jumlah yuran dipaparkan dan berubah serta-merta bila bilangan ditukar
- Kira semula jumlah di server, jangan percaya angka dari browser
- Minta sekurang-kurangnya seorang ibu bapa atau penjaga sebagai pendaftar untuk setiap kanak-kanak
- Tutup pendaftaran setiap kategori bila kapasiti penuh (200 dan 100)
- Jangan minta nombor kad pengenalan
- Simpan data di tempat yang tidak boleh dibuka oleh orang awam

**Bayaran:** [PAYMENT GATEWAY / PINDAHAN BANK]

**Selepas daftar:** papar halaman terima kasih dengan ringkasan pendaftaran, jumlah dan butang WhatsApp.

## Teknikal

- **Title:** Bengkel Solat Dewasa & Kanak-kanak di Taman Melati | Usolli
- **Meta description:** Belajar solat secara praktikal bersama anak dalam satu hari. Masjid Salahuddin Al-Ayyubi, Taman Melati. Dewasa dari RM 115, kanak-kanak dari RM 65.
- **Gambar share (WhatsApp/FB):** 1200 x 630 px, dengan tajuk, tarikh dan lokasi
- **Tracking:** klik butang daftar, borang dihantar, bayaran selesai, klik WhatsApp
- **Pixel:** [META PIXEL ID] / [TIKTOK PIXEL ID]

---

# BAHAGIAN B: COPY PAGE

## 1. Hero

**Eyebrow:** BENGKEL SOLAT SEHARI · TAMAN MELATI

**Tajuk:** Belajar solat semula, sama-sama dengan anak

**Subtajuk:** Anda di dewan, anak di dewan solat. Dua bengkel praktikal pada hari dan masa yang sama, dibimbing oleh fasi Geng Ngaji Global.

**Maklumat ringkas:**
- [TARIKH], 8.30 pagi – 4.30 petang
- Masjid Salahuddin Al-Ayyubi, Taman Melati
- Dewasa dari RM 115 · Kanak-kanak dari RM 65

**Butang utama:** Daftar sekarang

**Butang kedua:** Tanya di WhatsApp

## 2. Masalah

**Tajuk:** Kali terakhir ada orang semak solat kita, bila agaknya?

Ramai antara kita belajar solat masa sekolah rendah. Lepas tu kita buat ikut apa yang kita ingat, dan jarang ada orang tengok balik betul ke tidak.

Mungkin anda pernah rasa macam ni:

- Tak pasti rukuk dan sujud dah betul ke belum
- Ragu dengan bacaan sendiri
- Susah nak khusyuk
- Nak ajar anak, tapi diri sendiri pun tak yakin

Tak perlu malu. Bengkel ni memang untuk belajar semula dari asas.

## 3. Apa itu Usolli

**Tajuk:** Lebih banyak buat, kurang duduk dengar

Usolli bermaksud Utamakan Solat Latihan Iman. Bengkelnya 80% praktikal dan 20% teori. Anda buat pergerakan, fasi tengok, dan fasi betulkan di situ juga.

**Tiga kad:**

1. **Dari wuduk sampai salam.** Setiap pergerakan dikupas satu per satu.
2. **Dalam kumpulan kecil.** Senang bertanya, senang dibetulkan.
3. **Selesai dalam sehari.** Mula pagi, habis petang.

## 4. Dua bengkel serentak

**Tajuk:** Satu untuk anda, satu untuk anak

**Kad Dewasa**
- Di dewan, untuk muslimin dan muslimat
- Konsep solat sempurna
- Praktikal wuduk
- Praktikal solat, pagi dan petang
- Penghayatan dalam solat

**Kad Kanak-kanak (6 hingga 13 tahun)**
- Di dewan solat, diawasi sepanjang program
- Praktikal wuduk
- Praktikal perbuatan solat
- Bacaan dalam solat secara berkumpulan
- Latihan solat berkumpulan dan kuiz

## 5. Atur cara

**Tajuk:** Perjalanan hari tu

Papar sebagai dua tab: Dewasa dan Kanak-kanak.

**Dewasa**

| Masa | Aktiviti |
|---|---|
| 8.30 – 9.00 pagi | Pendaftaran |
| 9.00 – 9.30 pagi | Pembukaan dan ice breaking |
| 9.30 – 10.30 pagi | Konsep Solat Sempurna |
| 10.30 – 10.45 pagi | Minum pagi |
| 10.45 – 11.30 pagi | Praktikal Wuduk Sempurna |
| 11.30 pagi – 12.45 tengah hari | Praktikal Solat Sempurna (1) |
| 12.45 – 2.15 petang | Makan dan solat Zohor berjemaah |
| 2.15 – 3.45 petang | Praktikal Solat Sempurna (2) |
| 3.45 – 4.15 petang | Penghayatan Solat Sempurna |
| 4.15 – 4.30 petang | Penutup |

**Kanak-kanak**

| Masa | Aktiviti |
|---|---|
| 8.30 – 9.00 pagi | Pendaftaran |
| 9.00 – 9.30 pagi | Pembukaan dan ice breaking |
| 9.30 – 10.15 pagi | Praktikal Wuduk |
| 10.15 – 10.30 pagi | Minum pagi |
| 10.30 – 11.30 pagi | Praktikal Perbuatan Solat |
| 11.30 pagi – 12.30 tengah hari | Bacaan Dalam Solat |
| 12.30 – 2.15 petang | Makan dan solat Zohor berjemaah |
| 2.15 – 3.45 petang | Latihan Solat Berkumpulan |
| 3.45 – 4.15 petang | Kuiz dan rumusan |
| 4.15 – 4.30 petang | Penutup dan ibu bapa ambil anak |

## 6. Yuran

**Tajuk:** Daftar ramai, yuran seorang jadi lebih rendah

| | 1 orang | 2 orang | 3 orang ke atas |
|---|---|---|---|
| **Dewasa** | RM 125 | RM 120 seorang | RM 115 seorang |
| **Kanak-kanak** | RM 69 | RM 65 seorang | RM 65 seorang |

**Contoh:** Suami, isteri dan dua anak: RM 370 semuanya.

**Kalkulator:** pilih bilangan dewasa dan kanak-kanak, jumlah terus keluar.

**Yuran termasuk:** minum pagi, makan tengah hari, [BAHAN BENGKEL / SIJIL]

**Butang:** Daftar sekarang

## 7. Penganjur

**Tajuk:** Siapa Geng Ngaji Global

Kami bergerak dalam pendidikan Al-Quran dan solat sejak 2010. Setakat ini, lebih 10,000 peserta dari sektor awam dan swasta dah belajar bersama kami.

**Penceramah:** [NAMA, GAMBAR, LATAR BELAKANG RINGKAS]

## 8. Testimoni

**Tajuk:** Apa kata peserta sebelum ini

[2 HINGGA 3 TESTIMONI SEBENAR, DENGAN KEBENARAN PESERTA]

## 9. Soalan lazim

**Saya dah lama tak solat. Boleh join?**
Boleh. Bengkel bermula dari asas, dan fasi akan bimbing ikut tahap anda.

**Muslimat boleh datang?**
Boleh. Program ini terbuka untuk muslimin dan muslimat.

**Boleh daftar anak sahaja?**
[YA / TIDAK]

**Anak saya bawah 6 tahun. Boleh bawa?**
Bengkel kanak-kanak untuk umur 6 hingga 13 tahun sahaja. Untuk anak yang lebih kecil, tanya kami dulu di WhatsApp.

**Saya uzur pada hari tu. Macam mana?**
[JAWAPAN SELEPAS SAHKAN DENGAN PIHAK MASJID]

**Apa perlu dibawa?**
Pakaian yang selesa dan menutup aurat. Muslimat bawa telekung. [TAMBAHAN]

**Kalau tak jadi datang, boleh refund?**
[POLISI REFUND / TUKAR NAMA]

**Ada tempat letak kereta?**
[MAKLUMAT PARKING]

## 10. Penutup

**Tajuk:** Jom luangkan satu hari untuk solat kita

Tempat terhad kepada 200 dewasa dan 100 kanak-kanak.

[TARIKH] · 8.30 pagi – 4.30 petang · Masjid Salahuddin Al-Ayyubi, Taman Melati

**Butang utama:** Daftar sekarang

**Butang kedua:** Tanya di WhatsApp: [NO. WHATSAPP]

## Footer

Geng Ngaji Global Sdn Bhd (1435407-W)
No 22A-1 & 26, 1, Jalan 7/7b, Seksyen 7, Bandar Baru Bangi, 43650, Selangor
Tel: 03-89124485
Facebook: GengNgajiGlobal · TikTok dan Threads: @gengngajiglobal
[PAUTAN DASAR PRIVASI]
