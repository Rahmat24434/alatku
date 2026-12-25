// Halaman alat dokumen: pengenal huruf, tabel, dan ubah format kantor.
import { DROP, F, fPilih, fSeg, CEK, LARI } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}';
const PRIV = ['Apakah filenya diunggah?', 'Tidak. File dibuka dan diolah di browser perangkatmu sendiri.'];
const MESIN = ['dok-susun.js', 'pdf-tulis.js', 'docx-baca.js', 'bentuk.js', 'format-angka.js', 'bagan.js', 'metafile.js'];
const BAHASA = [['ind+eng', 'Indonesia dan Inggris'], ['ind', 'Indonesia saja'], ['eng', 'Inggris saja']];
export default [
  {
    id: 'gambar-ke-teks', cat: 'doc', ikon: 'scan-text', name: 'Gambar ke Teks (OCR)', short: 'Salin tulisan dari foto, tangkapan layar, atau hasil scan.', kata: 'ocr online foto ke teks image to text salin tulisan dari gambar jpg ke word scan ke word foto jadi tulisan ketik',
    title: 'Gambar ke Teks Online: Salin Tulisan dari Foto', desc: 'Ubah foto, tangkapan layar, atau hasil scan jadi teks yang bisa disalin dan diedit. Mengenali bahasa Indonesia dan Inggris, bisa banyak gambar.',
    js: ['foto.js', 't-ocr.js'],
    panel: `${DROP('gambar-ke-teks', { judul: 'Pilih foto atau PDF hasil scan', accept: 'image/*,.heic,.heif,.pdf,application/pdf', banyak: true })}
<div class="opts">${fPilih('gambar-ke-teks', 'bahasa', 'Bahasa tulisan', BAHASA, 'ind+eng')}</div>${CEK('gambar-ke-teks', 'rapi', 'Sambungkan baris yang terpotong jadi paragraf', true)}
${LARI('Ambil teksnya')}${P}`,
    how: ['Pilih foto dokumen, tangkapan layar, atau PDF hasil scan.', 'Klik <strong>Ambil teksnya</strong>. Pertama kali akan mengunduh pembaca huruf sekitar 8 MB.', 'Perbaiki kalau ada yang keliru, lalu salin atau unduh ke Word.'],
    faq: [['Bagaimana supaya hasilnya akurat?', 'Foto tegak lurus dari atas, cahaya merata, dan tulisan memenuhi foto. Tangkapan layar hampir selalu terbaca lebih baik daripada foto layar.'], ['Bisa membaca tulisan tangan?', 'Hanya sedikit. Alat ini dibuat untuk huruf cetak. Tulisan tangan yang rapi pun sering salah baca.'], ['Untuk tabel?', 'Pakai <a href="foto-ke-excel.html">Foto Tabel ke Excel</a> supaya kolomnya tetap terpisah.'], PRIV],
    terkait: ['foto-ke-excel', 'pdf-ke-teks', 'pdf-ke-word', 'scan-ke-pdf'],
  },
  {
    id: 'foto-ke-excel', cat: 'doc', ikon: 'table', name: 'Foto Tabel ke Excel', short: 'Tabel di foto atau scan jadi file XLSX yang bisa dihitung.', kata: 'gambar ke excel jpg ke excel foto ke excel ocr tabel scan ke excel image to excel xlsx convert',
    title: 'Foto Tabel ke Excel Online: JPG Jadi XLSX', desc: 'Ubah foto atau scan tabel jadi Excel. Baris dan kolom disusun otomatis, angka langsung bisa dijumlahkan, dan isinya bisa diperbaiki dulu.',
    js: ['foto.js', 'xlsx-tulis.js', 't-ocr.js'],
    panel: `${DROP('foto-ke-excel', { judul: 'Pilih foto tabel', ket: 'JPG, PNG, HEIC, tangkapan layar, atau PDF hasil scan', accept: 'image/*,.heic,.heif,.pdf,application/pdf', banyak: true })}
<div class="opts">${fPilih('foto-ke-excel', 'bahasa', 'Bahasa tulisan', BAHASA, 'ind+eng')}</div>${CEK('foto-ke-excel', 'angka', 'Ubah angka seperti 1.250.000 jadi angka Excel yang bisa dihitung', true)}
${LARI('Ubah ke Excel')}${P}`,
    how: ['Foto tabelnya dari atas dengan cahaya merata, lalu pilih fotonya di sini.', 'Klik <strong>Ubah ke Excel</strong>.', 'Periksa dan perbaiki isi sel langsung di layar, lalu unduh.'],
    faq: [['Kolomnya tergabung atau bergeser, kenapa?', 'Biasanya karena foto miring atau jarak antarkolom sangat rapat. Luruskan dulu dengan <a href="scan-ke-pdf.html">Scan ke PDF</a> atau <a href="crop-foto.html">Crop Foto</a>.'], ['PDF-nya bukan hasil scan, pakai yang mana?', 'Pakai <a href="pdf-ke-excel.html">PDF ke Excel</a>. Teksnya diambil langsung, jadi jauh lebih akurat.'], PRIV],
    terkait: ['pdf-ke-excel', 'gambar-ke-teks', 'csv-json', 'scan-ke-pdf'],
  },
  // ---------- Office ke PDF ----------
  {
    id: 'word-ke-pdf', cat: 'pdf', ikon: 'file-text', name: 'Word ke PDF', short: 'DOCX jadi PDF, tata letaknya tetap sama.', kata: 'word to pdf convert docx ke pdf doc ke pdf ubah word menjadi pdf konversi file word jadikan pdf skripsi makalah surat cv word2pdf',
    title: 'Word ke PDF Online Gratis: Rapi dan Tanpa Watermark', desc: 'Ubah Word (DOCX) ke PDF langsung di HP atau laptop. Kop surat, tabel, gambar, rumus, daftar isi, dan nomor halaman tetap pada tempatnya. Tanpa daftar.',
    js: [...MESIN, 'rumus.js', 'docx-pdf.js', 't-dokpdf.js'],
    panel: `${DROP('word-ke-pdf', { judul: 'Pilih file Word', ket: 'DOCX, boleh beberapa sekaligus. Atau seret dan lepas ke sini', accept: '.docx,.docm,.dotx,.dotm,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword', banyak: true })}<ol class="flist" data-list hidden></ol>
${LARI('Ubah ke PDF')}${P}`,
    isi: `<h2>Yang ikut terbawa ke PDF</h2>${tbl(['Bagian', 'Hasilnya'], [['Kop surat, logo, dan garis tepi', 'Sama seperti di Word'], ['Tabel, sel gabung, dan warna sel', 'Tetap tabel, tidak jadi gambar'], ['Nomor halaman, kop, kaki, dan catatan kaki', 'Muncul di setiap halaman'], ['Daftar isi dan tautan', 'Bisa diklik, judul bab jadi penanda PDF'], ['Rumus matematika dan grafik', 'Digambar ulang, tetap tajam saat diperbesar'], ['Tulisan Arab', 'Ikut, tampil sebagai gambar'], ['Komentar dan coretan revisi', 'Tidak ikut, hasilnya versi bersih']])}<p>Teksnya tetap teks, jadi PDF-nya bisa dicari, disalin, dan ukurannya kecil. Mau mengubahnya lagi nanti? Pakai <a href="pdf-ke-word.html">PDF ke Word</a>.</p>`,
    how: ['Pilih satu atau beberapa file Word (.docx).', 'Klik <strong>Ubah ke PDF</strong>. Dokumen puluhan halaman biasanya selesai dalam hitungan detik.', 'Klik <strong>Lihat hasilnya</strong> untuk memeriksa, lalu unduh.'],
    faq: [['Hurufnya jadi berbeda, kenapa?', 'Huruf umum seperti Times New Roman, Arial, Calibri, Cambria, Bookman Old Style, dan Tahoma dipasangkan dengan huruf yang lebarnya sama, jadi susunan barisnya tidak berubah. Untuk huruf khusus, buka lewat Chrome atau Edge di laptop lalu pilih <strong>Pakai huruf asli dari komputer ini</strong> yang muncul setelah file diubah.'], ['Bisa untuk file .doc lama?', 'Belum. Buka file .doc di Word atau Google Drive, simpan sebagai .docx, lalu pilih di sini.'], ['File Word-ku dikunci kata sandi, bagaimana?', 'Buka dulu di Word, hapus kata sandinya lewat menu File, Info, Protect Document, lalu simpan. Setelah jadi PDF bisa dikunci lagi dengan <a href="kunci-pdf.html">Kunci PDF</a>.'], ['Hasilnya terlalu besar untuk diunggah?', 'Perkecil dengan <a href="kompres-pdf.html">Kompres PDF</a>, atau langsung ke batas tertentu lewat <a href="kompres-pdf-200kb.html">Kompres PDF 200 KB</a>.'], PRIV],
    terkait: ['pdf-ke-word', 'kompres-pdf', 'gabung-pdf', 'excel-ke-pdf'],
  },
  {
    id: 'excel-ke-pdf', cat: 'pdf', ikon: 'file-spreadsheet', name: 'Excel ke PDF', short: 'XLSX jadi PDF, semua kolom muat di satu halaman.', kata: 'excel to pdf xlsx ke pdf convert excel ubah excel menjadi pdf agar tidak terpotong satu halaman kolom muat spreadsheet laporan keuangan rab cetak excel',
    title: 'Excel ke PDF Online: Kolom Muat, Tidak Terpotong', desc: 'Ubah Excel (XLSX) ke PDF tanpa kolom yang terpotong ke halaman lain. Bisa pilih lembar, kertas A4 atau F4, dan format angka Indonesia. Gratis.',
    js: [...MESIN, 'rumus-excel.js', 'xlsx-pdf.js', 't-dokpdf.js'],
    panel: `${DROP('excel-ke-pdf', { judul: 'Pilih file Excel', ket: 'XLSX, boleh beberapa sekaligus. Atau seret dan lepas ke sini', accept: '.xlsx,.xlsm,.xltx,.xltm,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel', banyak: true })}<ol class="flist" data-list hidden></ol>
<div class="field wide" data-lembar hidden><span class="label">Lembar yang diubah</span><div class="pilih-lembar" data-isi></div></div>
<div class="opts">${fPilih('excel-ke-pdf', 'cara', 'Susunan', [['oto', 'Otomatis, kolom tidak terpotong'], ['lebar', 'Semua kolom di satu halaman'], ['satu', 'Satu lembar jadi satu halaman'], ['file', 'Persis pengaturan cetak Excel']], 'oto')}${fPilih('excel-ke-pdf', 'kertas', 'Kertas', [['file', 'Ikuti file'], ['a4', 'A4'], ['f4', 'F4 (Folio)'], ['legal', 'Legal'], ['letter', 'Letter'], ['a3', 'A3']], 'file')}${fPilih('excel-ke-pdf', 'arah', 'Arah kertas', [['oto', 'Otomatis'], ['portrait', 'Tegak'], ['landscape', 'Mendatar']], 'oto')}${fPilih('excel-ke-pdf', 'angka', 'Tulisan angka', [['id', '1.250.000,50 (Indonesia)'], ['en', '1,250,000.50 (Inggris)']], 'id')}</div>${CEK('excel-ke-pdf', 'garis', 'Tampilkan garis kotak di semua sel')}
${LARI('Ubah ke PDF')}${P}`,
    isi: `<h2>Memilih susunan</h2>${tbl(['Pilihan', 'Cocok untuk'], [['Otomatis', 'Kebanyakan file. Area cetak, skala, dan judul berulang dari Excel tetap dipakai, kolom yang lebar dikecilkan supaya muat.'], ['Semua kolom di satu halaman', 'Tabel panjang ke bawah, misalnya daftar aset atau absensi.'], ['Satu lembar jadi satu halaman', 'RAB, dasbor, atau formulir yang harus terlihat utuh.'], ['Persis pengaturan cetak Excel', 'File yang jeda halaman dan skalanya sudah kamu atur sendiri.']])}<p>Warna sel, garis, sel gabung, gambar, grafik, format bersyarat, serta kop dan kaki halaman ikut terbawa. Rumus ditulis sebagai hasilnya.</p>`,
    how: ['Pilih file Excel (.xlsx). Kalau lembarnya lebih dari satu, centang yang ingin diubah.', 'Biarkan pengaturannya otomatis, atau pilih kertas F4 dan arah mendatar kalau perlu.', 'Klik <strong>Ubah ke PDF</strong>, periksa lewat <strong>Lihat hasilnya</strong>, lalu unduh.'],
    faq: [['Kenapa di Excel kolomnya terpotong ke halaman lain?', 'Karena lebar tabel melebihi lebar kertas. Di sini tabelnya dikecilkan atau kertasnya diputar otomatis supaya semua kolom muat di satu halaman.'], ['Tulisannya jadi terlalu kecil?', 'Pilih arah <strong>Mendatar</strong> atau kertas yang lebih besar. Menyembunyikan kolom yang tidak perlu di Excel juga membantu.'], ['Bisa untuk file .xls lama?', 'Belum. Buka di Excel atau Google Drive, simpan sebagai .xlsx, lalu pilih di sini.'], ['Kenapa ada sel yang isinya ####?', 'Sama seperti di Excel, itu tanda kolomnya terlalu sempit untuk angkanya. Lebarkan kolomnya di Excel lalu ubah lagi.'], PRIV],
    terkait: ['pdf-ke-excel', 'word-ke-pdf', 'kompres-pdf', 'csv-ke-excel'],
  },
  {
    id: 'ppt-ke-pdf', cat: 'pdf', ikon: 'presentation', name: 'PPT ke PDF', short: 'Slide PowerPoint jadi PDF, bisa beberapa slide per halaman.', kata: 'powerpoint ke pdf pptx to pdf convert ppt ubah ppt menjadi pdf slide presentasi handout cetak 2 slide 4 slide 6 slide per halaman',
    title: 'PPT ke PDF Online: Ubah PowerPoint, Bisa Handout', desc: 'Ubah PowerPoint (PPTX) ke PDF dengan tampilan yang sama. Bisa 1 slide per halaman, atau 2, 3, 4, 6, dan 9 slide per lembar untuk dicetak.',
    js: [...MESIN, 'rumus.js', 'pptx-pdf.js', 't-dokpdf.js'],
    panel: `${DROP('ppt-ke-pdf', { judul: 'Pilih file PowerPoint', ket: 'PPTX, boleh beberapa sekaligus. Atau seret dan lepas ke sini', accept: '.pptx,.pptm,.ppsx,.ppsm,.potx,.ppt,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.ms-powerpoint', banyak: true })}<ol class="flist" data-list hidden></ol>
<div class="opts">${fPilih('ppt-ke-pdf', 'perhal', 'Slide per halaman', [[1, '1 slide (ukuran slide)'], [2, '2 slide'], [3, '3 slide dengan garis catatan'], [4, '4 slide'], [6, '6 slide'], [9, '9 slide']], 1)}${fPilih('ppt-ke-pdf', 'kertas', 'Kertas', [['a4', 'A4'], ['f4', 'F4 (Folio)']], 'a4')}</div>${CEK('ppt-ke-pdf', 'sembunyi', 'Sertakan slide yang disembunyikan')}
${LARI('Ubah ke PDF')}${P}`,
    how: ['Pilih file PowerPoint (.pptx).', 'Pilih jumlah slide per halaman. Untuk dibagikan lewat WhatsApp pakai 1, untuk dicetak pakai 4 atau 6.', 'Klik <strong>Ubah ke PDF</strong>, lihat hasilnya, lalu unduh.'],
    faq: [['Animasinya bagaimana?', 'PDF tidak punya animasi, jadi semua isi slide tampil sekaligus seperti saat slide sudah selesai diputar.'], ['Hurufnya bergeser sedikit, kenapa?', 'Biasanya karena slide memakai huruf khusus yang tidak umum. Buka lewat Chrome atau Edge di laptop yang punya huruf itu, lalu pilih <strong>Pakai huruf asli dari komputer ini</strong> setelah file diubah.'], ['Bisa untuk file .ppt lama?', 'Belum. Buka di PowerPoint atau Google Drive, simpan sebagai .pptx, lalu pilih di sini.'], ['Ukuran PDF-nya besar?', 'Slide dengan banyak foto memang besar. Perkecil dengan <a href="kompres-pdf.html">Kompres PDF</a>.'], PRIV],
    terkait: ['edit-ppt', 'pdf-ke-ppt', 'buat-presentasi', 'halaman-per-lembar', 'kompres-pdf', 'word-ke-pdf'],
  },
  {
    id: 'csv-ke-excel', cat: 'doc', ikon: 'file-input', name: 'CSV ke Excel', short: 'CSV jadi XLSX rapi, nol di depan dan NIK tidak rusak.', kata: 'csv to excel xlsx convert csv berantakan satu kolom buka csv di excel pisah kolom titik koma tsv txt nik jadi e+15 angka nol hilang',
    title: 'CSV ke Excel Online: Kolom Rapi, NIK Tetap Utuh', desc: 'Ubah CSV ke Excel (XLSX) dengan kolom yang langsung terpisah. Nol di depan nomor HP dan angka NIK 16 digit tidak berubah. Bisa banyak file.',
    js: ['xlsx-tulis.js', 't-csv.js'],
    panel: `${DROP('csv-ke-excel', { judul: 'Pilih file CSV', ket: 'CSV, TSV, atau TXT. Beberapa file jadi beberapa lembar', accept: '.csv,.tsv,.txt,.tab,text/csv,text/plain', banyak: true })}<ol class="flist" data-list hidden></ol>
<div data-pra hidden></div>
<div class="opts">${fPilih('csv-ke-excel', 'pisah', 'Pemisah kolom', [['oto', 'Otomatis'], [',', 'Koma ( , )'], [';', 'Titik koma ( ; )'], ['tab', 'Tab'], ['|', 'Garis tegak ( | )']], 'oto')}${fPilih('csv-ke-excel', 'format', 'Tulisan angka di CSV', [['oto', 'Otomatis'], ['id', '1.250,50 (Indonesia)'], ['en', '1,250.50 (Inggris)']], 'oto')}</div>
<div class="cek-baris">${CEK('csv-ke-excel', 'judul', 'Baris pertama adalah judul kolom', true)}${CEK('csv-ke-excel', 'angka', 'Ubah angka supaya bisa dihitung', true)}${CEK('csv-ke-excel', 'tgl', 'Kenali tanggal', true)}</div>
${LARI('Ubah ke Excel')}${P}`,
    how: ['Pilih file CSV. Isinya langsung ditampilkan supaya bisa diperiksa.', 'Kalau kolomnya belum terpisah, ganti pemisah kolomnya.', 'Klik <strong>Ubah ke Excel</strong> lalu unduh.'],
    faq: [['Kenapa CSV-ku menumpuk di satu kolom kalau dibuka di Excel?', 'Excel berbahasa Indonesia mengharapkan pemisah titik koma, sedangkan banyak aplikasi memakai koma. Di sini pemisahnya dikenali otomatis.'], ['Kenapa NIK berubah jadi 6,30912E+15?', 'Excel hanya menyimpan 15 angka pertama. Alat ini menyimpan nomor yang panjang dan nomor yang diawali 0 sebagai teks, jadi tetap utuh.'], ['Tanda bacanya jadi aneh, bagaimana?', 'CSV lama sering memakai sandi huruf Windows. Alat ini mengenali UTF-8, UTF-16, dan Windows secara otomatis.'], PRIV],
    terkait: ['excel-ke-csv', 'csv-json', 'excel-ke-pdf', 'pdf-ke-excel'],
  },
  {
    id: 'excel-ke-csv', cat: 'doc', ikon: 'file-output', name: 'Excel ke CSV', short: 'Lembar Excel jadi CSV siap diimpor ke aplikasi.', kata: 'excel to csv xlsx ke csv convert impor data utf-8 titik koma koma export csv marketplace dapodik',
    title: 'Excel ke CSV Online: UTF-8, Koma atau Titik Koma', desc: 'Ubah lembar Excel (XLSX) ke CSV UTF-8 dengan pemisah koma, titik koma, atau tab. Rumus ditulis hasilnya, setiap lembar jadi satu file.',
    js: ['docx-baca.js', 'bentuk.js', 'format-angka.js', 'rumus-excel.js', 'xlsx-pdf.js', 't-csv.js'],
    panel: `${DROP('excel-ke-csv', { judul: 'Pilih file Excel', ket: 'XLSX. Atau seret dan lepas ke sini', accept: '.xlsx,.xlsm,.xltx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })}<div class="filecard" data-info hidden></div>
<div class="field wide" data-lembar hidden><span class="label">Lembar yang diubah</span><div class="pilih-lembar" data-isi></div></div>
<div class="opts">${fPilih('excel-ke-csv', 'pisah', 'Pemisah kolom', [[',', 'Koma ( , )'], [';', 'Titik koma ( ; )'], ['tab', 'Tab']], ',')}${fPilih('excel-ke-csv', 'nilai', 'Isi sel', [['mentah', 'Angka asli, tanpa titik ribuan'], ['tampil', 'Seperti yang terlihat di Excel']], 'mentah')}</div>
${LARI('Ubah ke CSV')}${P}`,
    how: ['Pilih file Excel (.xlsx), lalu centang lembar yang dibutuhkan.', 'Pilih pemisah kolom sesuai permintaan aplikasi tujuan. Kebanyakan memakai koma.', 'Klik <strong>Ubah ke CSV</strong> lalu unduh.'],
    faq: [['Pilih koma atau titik koma?', 'Ikuti petunjuk aplikasi tujuannya. Untuk dibuka lagi di Excel berbahasa Indonesia, titik koma biasanya langsung terpisah rapi.'], ['Apakah huruf khusus aman?', 'Ya. Hasilnya UTF-8 dengan penanda di awal file, sehingga Excel juga mengenalinya.'], PRIV],
    terkait: ['csv-ke-excel', 'csv-json', 'excel-ke-pdf', 'pdf-ke-excel'],
  },
];
