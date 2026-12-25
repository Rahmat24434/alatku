# Alatku

Perkakas online gratis berbahasa Indonesia untuk PDF, dokumen, gambar, dan teks. Semua alat berjalan langsung di browser, jadi file pengguna tidak pernah diunggah ke server.

**Situs:** https://urusanku.id/alatku/

## Daftar alat (23)

**PDF**

- [Kompres PDF](https://urusanku.id/alatku/kompres-pdf.html): Perkecil ukuran PDF, bisa sampai target seperti di bawah 1 MB.
- [Gabung PDF](https://urusanku.id/alatku/gabung-pdf.html): Satukan beberapa file PDF jadi satu, urutannya bisa diatur.
- [Pisah PDF](https://urusanku.id/alatku/pisah-pdf.html): Ambil halaman tertentu atau pecah PDF per halaman.
- [Putar & Hapus Halaman PDF](https://urusanku.id/alatku/atur-halaman-pdf.html): Putar, hapus, dan urutkan ulang halaman PDF.
- [JPG ke PDF](https://urusanku.id/alatku/jpg-ke-pdf.html): Ubah foto atau gambar jadi PDF ukuran A4 atau F4.
- [PDF ke JPG](https://urusanku.id/alatku/pdf-ke-jpg.html): Ubah setiap halaman PDF jadi gambar JPG atau PNG.
- [PDF ke Word](https://urusanku.id/alatku/pdf-ke-word.html): Ubah PDF jadi Word (.docx) yang bisa diedit dengan tata letak tetap (paragraf, tabel, garis, logo, gambar).
- [Nomor Halaman PDF](https://urusanku.id/alatku/nomor-halaman-pdf.html): Tambahkan nomor halaman di posisi dan format pilihanmu.
- [Watermark PDF](https://urusanku.id/alatku/watermark-pdf.html): Beri tanda seperti RAHASIA atau SALINAN di setiap halaman.

**Dokumen & Arsip**

- [Kompres Word, Excel & PowerPoint](https://urusanku.id/alatku/kompres-dokumen.html): Perkecil file DOCX, XLSX, dan PPTX dengan mengoptimalkan gambarnya.
- [Buat & Buka ZIP](https://urusanku.id/alatku/arsip-zip.html): Satukan banyak file jadi ZIP, atau lihat dan ambil isi ZIP.
- [Buat & Ekstrak 7z / RAR](https://urusanku.id/alatku/arsip-7z.html): Kompres file ke 7z (bisa pakai kata sandi) dan buka 7z, RAR, TAR.

**Gambar**

- [Kompres Gambar](https://urusanku.id/alatku/kompres-gambar.html): Perkecil foto, bisa sampai target seperti di bawah 200 KB.
- [Ubah Ukuran & Pas Foto](https://urusanku.id/alatku/ubah-ukuran-gambar.html): Ubah piksel gambar atau buat pas foto 2×3, 3×4, 4×6.
- [Konversi Gambar](https://urusanku.id/alatku/konversi-gambar.html): Ubah format gambar antara PNG, JPG, dan WebP.
- [Tanda Tangan Online](https://urusanku.id/alatku/tanda-tangan.html): Buat tanda tangan PNG transparan dari coretan atau foto.
- [Pembuat QR Code](https://urusanku.id/alatku/qr-code.html): QR untuk link, WiFi, atau WhatsApp. Unduh PNG/SVG.

**Teks & Hitung**

- [Hitung Kata](https://urusanku.id/alatku/hitung-kata.html): Jumlah kata, karakter, kalimat, dan waktu baca.
- [Ubah Huruf & Rapikan Teks](https://urusanku.id/alatku/alat-teks.html): Huruf besar/kecil, format judul EYD, hapus duplikat, urutkan.
- [Terbilang Rupiah](https://urusanku.id/alatku/terbilang.html): Ubah angka jadi tulisan untuk kuitansi, misalnya "satu juta rupiah".
- [Pembuat Kata Sandi](https://urusanku.id/alatku/buat-sandi.html): Kata sandi acak yang kuat, dibuat dengan pengacak kriptografis.
- [Hitung Umur & Tanggal](https://urusanku.id/alatku/hitung-umur.html): Umur per tanggal tertentu, selisih hari, dan hari kerja.
- [Kalkulator Persen & Diskon](https://urusanku.id/alatku/kalkulator-persen.html): Hitung persen, kenaikan, dan diskon bertingkat.

## Mengubah pengaturan (donasi & iklan)

1. Buka file [`assets/config.js`](assets/config.js), lalu klik ikon pensil (Edit).
2. Isi nilai yang diperlukan:
   - `donateUrl`: link Saweria/Trakteer. Tombol **Dukung Alatku** akan muncul di bagian bawah setiap halaman.
   - `adsenseClient` dan `adsenseSlot`: diisi setelah akun Google AdSense disetujui.
3. Klik **Commit changes**. Situs diperbarui otomatis dalam 1–2 menit.

## Agar muncul di pencarian Google

1. Buka [Google Search Console](https://search.google.com/search-console) dan tambahkan properti jenis **Awalan URL**: `https://urusanku.id/alatku/`
2. Pilih verifikasi **File HTML**, unduh file `google….html`, lalu unggah ke repositori ini (**Add file → Upload files**).
3. Setelah terverifikasi, kirim sitemap: `https://urusanku.id/alatku/sitemap.xml`

## Catatan tentang Google AdSense

AdSense meminta pemohon memiliki atau mengendalikan situsnya, dan banyak laporan bahwa situs di subdomain `github.io` ditolak. Sebelum mendaftar, hubungkan domain sendiri lewat **Settings → Pages → Custom domain**. Halaman [Kebijakan Privasi](kebijakan-privasi.html) sudah memuat keterangan cookie iklan yang dibutuhkan.

## Struktur file

- `index.html`: beranda dengan pencarian alat
- `<nama-alat>.html`: satu halaman per alat, lengkap dengan panduan dan FAQ
- `assets/`: CSS, JavaScript, font, dan pustaka (PDF.js, pdf-lib, JSZip, QR Code Generator)
- `sitemap.xml`: daftar halaman untuk mesin pencari

## Lisensi pihak ketiga

Lihat [`assets/THIRD-PARTY-LICENSES.txt`](assets/THIRD-PARTY-LICENSES.txt).
