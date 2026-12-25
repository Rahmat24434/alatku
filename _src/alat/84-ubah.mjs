// Ubah format dokumen: Office jadi gambar, Office ke Office, dan foto ke Word (t-rantai.js, t-fotoword.js).
import { DROP, F, fPilih, fSeg, CEK, LARI } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}', PRIV = ['Apakah filenya diunggah?', 'Tidak. File dibuka dan diolah di browser perangkatmu sendiri.'];
const MESIN = ['dok-susun.js', 'pdf-tulis.js', 'docx-baca.js', 'bentuk.js', 'format-angka.js', 'bagan.js', 'metafile.js'];
const JS = { word: [...MESIN, 'rumus.js', 'docx-pdf.js'], excel: [...MESIN, 'rumus-excel.js', 'xlsx-pdf.js'], ppt: [...MESIN, 'rumus.js', 'pptx-pdf.js'] };
const TERIMA = { word: '.docx,.docm,.dotx,.dotm,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword', excel: '.xlsx,.xlsm,.xltx,.xltm,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel', ppt: '.pptx,.pptm,.ppsx,.ppsm,.potx,.ppt,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.ms-powerpoint' };
const NAMA = { word: ['Word', 'DOCX'], excel: ['Excel', 'XLSX'], ppt: ['PowerPoint', 'PPTX'] };
const PILIH = (id, j) => `${DROP(id, { judul: `Pilih file ${NAMA[j][0]}`, ket: `${NAMA[j][1]}, boleh beberapa sekaligus. Atau seret dan lepas ke sini`, accept: TERIMA[j], banyak: true })}<ol class="flist" data-list hidden></ol>`;
const GAMBAR = (id, lain = '') => `<div class="opts">${fPilih(id, 'fmt', 'Format gambar', [['jpg', 'JPG'], ['png', 'PNG, paling tajam']], 'jpg')}${fPilih(id, 'dpi', 'Ketajaman', [[110, 'Ringan, untuk WhatsApp'], [170, 'Tajam'], [300, 'Sangat tajam, untuk dicetak']], 170)}${lain}</div>${CEK(id, 'satu', 'Gabungkan semua halaman jadi satu gambar memanjang')}`;
const LAMA = (n, a) => [`Bisa untuk file ${a.slice(0, -1)} lama?`, `Belum. Buka di ${n} atau Google Drive, simpan sebagai ${a}, lalu pilih di sini.`];

const BAHASA = [['ind+eng', 'Indonesia dan Inggris'], ['ind', 'Indonesia saja'], ['eng', 'Inggris saja']];
const FOTO = (id, j, k) => `${DROP(id, { judul: j, ket: k, accept: 'image/*,.heic,.heif,.pdf,application/pdf', banyak: true })}<ol class="flist" data-list hidden></ol>`;

export default [
  {
    id: 'jpg-ke-word', cat: 'doc', ikon: 'file-scan', name: 'JPG ke Word', short: 'Foto atau scan jadi Word, susunannya ikut.', kata: 'jpg ke word foto ke word gambar ke word scan ke word jpg to word convert foto surat jadi word ocr pdf scan ke word tidak berantakan bisa diedit png ke word',
    title: 'JPG ke Word Online: Foto dan Scan Jadi Bisa Diedit', desc: 'Ubah foto surat, hasil scan, atau PDF gambar jadi Word yang bisa diedit. Paragraf, tabel, logo, tebal tipis huruf, dan letaknya mengikuti aslinya.',
    js: ['foto.js', 'pdf-tools.js', 't-ocr.js', 't-scan.js', 't-fotoword.js'],
    panel: `${FOTO('jpg-ke-word', 'Pilih foto atau hasil scan', 'JPG, PNG, HEIC, atau PDF hasil scan. Beberapa foto jadi beberapa halaman')}
<div class="opts">${fPilih('jpg-ke-word', 'bahasa', 'Bahasa tulisan', BAHASA, 'ind+eng')}${fPilih('jpg-ke-word', 'huruf', 'Huruf di Word', [['oto', 'Otomatis'], ['arial', 'Arial'], ['times', 'Times New Roman']], 'oto')}</div>${CEK('jpg-ke-word', 'rapikan', 'Potong tepi kertas dan luruskan fotonya', true)}
${LARI('Ubah ke Word')}${P}`,
    isi: `<h2>Yang ikut terbawa</h2>${tbl(['Bagian', 'Hasilnya di Word'], [['Paragraf dan perataan', 'Jadi paragraf biasa, bukan kotak teks'], ['Tabel bergaris', 'Jadi tabel Word yang bisa diedit'], ['Logo, foto, cap, dan tanda tangan', 'Jadi gambar di letak yang sama'], ['Huruf tebal dan ukuran judul', 'Diperkirakan dari ketebalan hurufnya'], ['Tulisan tangan', 'Tidak terbaca, ikut sebagai gambar']])}`,
    how: ['Foto dokumennya dari atas dengan cahaya merata, atau pilih hasil scan.', 'Klik <strong>Ubah ke Word</strong>. Pertama kali akan mengunduh pembaca huruf sekitar 8 MB.', 'Periksa teksnya, lalu unduh.'],
    faq: [['Kenapa ada huruf yang salah?', 'Foto yang buram, miring, atau berbayang membuat huruf sulit dibaca. Foto ulang lebih dekat, atau rapikan dulu dengan <a href="scan-ke-pdf.html">Scan ke PDF</a>.'], ['PDF-ku bukan hasil scan, pakai ini juga?', 'Pakai <a href="pdf-ke-word.html">PDF ke Word</a>. Teksnya diambil langsung, jadi pasti tepat.'], ['Yang dibutuhkan hanya tabelnya?', 'Pakai <a href="foto-ke-excel.html">Foto Tabel ke Excel</a>.'], PRIV],
    terkait: ['gambar-ke-teks', 'pdf-ke-word', 'foto-ke-excel', 'scan-ke-pdf', 'ocr-pdf'],
  },
  {
    id: 'ocr-pdf', cat: 'pdf', ikon: 'text-search', name: 'OCR PDF', short: 'PDF hasil scan jadi bisa dicari dan disalin.', kata: 'ocr pdf online pdf scan bisa dicari searchable pdf bisa copy teks pdf hasil scan tidak bisa diblok disalin recognize text',
    title: 'OCR PDF Online: Hasil Scan Jadi Bisa Dicari, Disalin', desc: 'Tambahkan lapisan teks ke PDF hasil scan supaya isinya bisa dicari dengan Ctrl+F, disorot, dan disalin. Tampilan halamannya tidak berubah.',
    js: ['foto.js', 'pdf-tools.js', 't-ocr.js', 't-fotoword.js'],
    panel: `${FOTO('ocr-pdf', 'Pilih PDF hasil scan', 'PDF, atau foto JPG, PNG, dan HEIC')}
<div class="opts">${fPilih('ocr-pdf', 'bahasa', 'Bahasa tulisan', BAHASA, 'ind+eng')}</div>
${LARI('Baca hurufnya')}${P}`,
    how: ['Pilih PDF hasil scan.', 'Klik <strong>Baca hurufnya</strong>. Kira-kira beberapa detik per halaman.', 'Unduh PDF-nya, lalu coba cari kata di dalamnya.'],
    faq: [['Apa bedanya dengan PDF ke Word?', 'Di sini hasilnya tetap PDF dengan tampilan asli, hanya teksnya bisa dicari dan disalin. Kalau mau mengubah isinya, pakai <a href="jpg-ke-word.html">JPG ke Word</a>.'], ['Ukuran PDF-nya bertambah?', 'Sedikit sekali, karena yang ditambahkan hanya teks.'], ['Berapa halaman paling banyak?', 'Delapan puluh halaman sekali proses. Untuk yang lebih tebal, bagi dulu dengan <a href="pisah-pdf.html">Pisah PDF</a>.'], PRIV],
    terkait: ['pdf-ke-teks', 'jpg-ke-word', 'scan-ke-pdf', 'kompres-pdf', 'gambar-ke-teks'],
  },
  {
    id: 'word-ke-jpg', cat: 'doc', ikon: 'image-down', name: 'Word ke JPG', short: 'Tiap halaman Word jadi gambar JPG atau PNG.', kata: 'word ke jpg word to jpg docx ke gambar word jadi foto convert word ke png mengubah file word menjadi jpg surat jadi gambar kirim wa',
    title: 'Word ke JPG Online: Ubah DOCX Jadi Gambar', desc: 'Ubah file Word jadi gambar JPG atau PNG, satu gambar per halaman atau satu gambar memanjang. Tata letak, kop surat, dan tabelnya tetap sama.',
    js: ['pdf-tools.js', ...JS.word, 't-rantai.js'], panel: `${PILIH('word-ke-jpg', 'word')}${GAMBAR('word-ke-jpg')}${LARI('Ubah jadi gambar')}${P}`,
    how: ['Pilih file Word (.docx).', 'Pilih JPG untuk dikirim, atau PNG kalau tulisannya kecil.', 'Klik <strong>Ubah jadi gambar</strong>, lalu unduh satu per satu atau sekaligus.'],
    faq: [['Gambarnya buram setelah dikirim lewat WhatsApp?', 'WhatsApp mengecilkan foto. Kirim sebagai dokumen, atau pilih kualitas HD sebelum mengirim.'], ['Untuk status atau story, bisa memanjang?', 'Bisa. Centang <strong>Gabungkan semua halaman</strong>.'], LAMA('Word', '.docx'), PRIV],
    terkait: ['word-ke-pdf', 'jpg-ke-word', 'ppt-ke-jpg', 'pdf-ke-jpg', 'kompres-foto-200kb'],
  },
  {
    id: 'ppt-ke-jpg', cat: 'doc', ikon: 'images', name: 'PPT ke JPG', short: 'Setiap slide PowerPoint jadi gambar.', kata: 'ppt ke jpg powerpoint to jpg pptx ke gambar slide jadi foto ppt ke png slide ke gambar convert',
    title: 'PPT ke JPG Online: Ubah Slide PowerPoint Jadi Gambar', desc: 'Ubah PowerPoint jadi gambar JPG atau PNG, satu gambar per slide. Cocok untuk dikirim ke grup WhatsApp atau diunggah sebagai feed.',
    js: ['pdf-tools.js', ...JS.ppt, 't-rantai.js'], panel: `${PILIH('ppt-ke-jpg', 'ppt')}${GAMBAR('ppt-ke-jpg')}${LARI('Ubah jadi gambar')}${P}`,
    how: ['Pilih file PowerPoint (.pptx).', 'Pilih format dan ketajamannya.', 'Klik <strong>Ubah jadi gambar</strong>, lalu unduh.'],
    faq: [['Animasinya ikut?', 'Tidak. Gambarnya menampilkan slide setelah semua animasi selesai.'], ['Ukuran gambarnya berapa?', 'Slide 16:9 pada pilihan Tajam sekitar 2266 × 1275 piksel.'], LAMA('PowerPoint', '.pptx'), PRIV],
    terkait: ['ppt-ke-pdf', 'edit-ppt', 'word-ke-jpg', 'buat-presentasi', 'buat-carousel'],
  },
  {
    id: 'excel-ke-jpg', cat: 'doc', ikon: 'image-plus', name: 'Excel ke JPG', short: 'Tabel Excel jadi gambar yang utuh.', kata: 'excel ke jpg excel to jpg xlsx ke gambar tabel excel jadi foto excel ke png kirim tabel lewat wa',
    title: 'Excel ke JPG Online: Tabel Jadi Gambar Utuh', desc: 'Ubah tabel Excel jadi gambar JPG atau PNG tanpa kolom terpotong. Tinggal kirim ke grup, tidak perlu tangkapan layar satu per satu.',
    js: ['pdf-tools.js', ...JS.excel, 't-rantai.js'], panel: `${PILIH('excel-ke-jpg', 'excel')}${GAMBAR('excel-ke-jpg', fPilih('excel-ke-jpg', 'cara', 'Susunan', [['satu', 'Satu lembar jadi satu gambar'], ['lebar', 'Dibagi per halaman, kolom tetap utuh'], ['file', 'Persis pengaturan cetak Excel']], 'satu'))}${LARI('Ubah jadi gambar')}${P}`,
    how: ['Pilih file Excel (.xlsx).', 'Untuk tabel pendek pilih satu lembar jadi satu gambar. Untuk tabel panjang pilih dibagi per halaman.', 'Klik <strong>Ubah jadi gambar</strong>, lalu unduh.'],
    faq: [['Tulisannya kecil sekali?', 'Tabelnya panjang atau lebar. Pilih <strong>Dibagi per halaman</strong> atau ketajaman paling tinggi.'], ['Semua lembar ikut?', 'Ya, tiap lembar menjadi gambar sendiri. Hapus lembar yang tidak perlu di Excel lebih dulu.'], LAMA('Excel', '.xlsx'), PRIV],
    terkait: ['excel-ke-pdf', 'foto-ke-excel', 'word-ke-jpg', 'excel-ke-word'],
  },
  {
    id: 'excel-ke-word', cat: 'doc', ikon: 'file-symlink', name: 'Excel ke Word', short: 'Tabel Excel pindah ke Word, tetap bisa diedit.', kata: 'excel ke word excel to word xlsx ke docx pindahkan tabel excel ke word convert tabel tidak berantakan',
    title: 'Excel ke Word Online: Tabel Tetap Rapi dan Bisa Diedit', desc: 'Pindahkan tabel Excel ke Word tanpa berantakan. Garis, warna sel, sel gabung, dan lebar kolomnya ikut, dan semua isinya tetap bisa diedit.',
    js: ['pdf-tools.js', ...JS.excel, 't-rantai.js'], panel: `${PILIH('excel-ke-word', 'excel')}<div class="opts">${fPilih('excel-ke-word', 'kertas', 'Kertas', [['file', 'Ikuti file'], ['a4', 'A4'], ['f4', 'F4 (Folio)'], ['legal', 'Legal']], 'a4')}${fPilih('excel-ke-word', 'arah', 'Arah kertas', [['oto', 'Otomatis'], ['portrait', 'Tegak'], ['landscape', 'Mendatar']], 'oto')}</div>${CEK('excel-ke-word', 'nama', 'Tulis nama lembar di atas tabelnya')}${LARI('Ubah ke Word')}${P}`,
    how: ['Pilih file Excel (.xlsx).', 'Pilih kertas yang dipakai di Word.', 'Klik <strong>Ubah ke Word</strong>, lalu unduh.'],
    faq: [['Rumusnya ikut?', 'Tidak. Yang dipindahkan hasil hitungannya, karena Word tidak menjalankan rumus Excel.'], ['Kolomnya banyak sekali, bagaimana?', 'Pilih arah mendatar. Tabelnya dikecilkan supaya semua kolom muat di halaman.'], LAMA('Excel', '.xlsx'), PRIV],
    terkait: ['word-ke-excel', 'excel-ke-pdf', 'pdf-ke-word', 'excel-ke-jpg'],
  },
  {
    id: 'word-ke-excel', cat: 'doc', ikon: 'sheet', name: 'Word ke Excel', short: 'Tabel di Word jadi baris dan kolom Excel.', kata: 'word ke excel word to excel docx ke xlsx pindahkan tabel word ke excel convert tabel',
    title: 'Word ke Excel Online: Tabel Word Jadi XLSX', desc: 'Ambil semua tabel di file Word dan jadikan Excel. Angka langsung bisa dijumlahkan, sel gabung dan garisnya ikut.',
    js: ['pdf-tools.js', 'xlsx-tulis.js', 't-pdfubah.js', ...JS.word, 't-rantai.js'], panel: `${PILIH('word-ke-excel', 'word')}<div class="opts">${fPilih('word-ke-excel', 'lembar', 'Susunan lembar', [['satu', 'Semua di satu lembar'], ['halaman', 'Satu lembar per halaman']], 'satu')}</div>${CEK('word-ke-excel', 'tabel', 'Hanya tabelnya, tulisan lain dilewati', true)}${CEK('word-ke-excel', 'angka', 'Ubah angka seperti 1.250.000 supaya bisa dihitung', true)}${LARI('Ubah ke Excel')}${P}`,
    how: ['Pilih file Word (.docx) yang berisi tabel.', 'Hilangkan centang <strong>Hanya tabelnya</strong> kalau tulisan di luar tabel juga dibutuhkan.', 'Klik <strong>Ubah ke Excel</strong>, periksa contohnya, lalu unduh.'],
    faq: [['Tabelnya berupa gambar, bisa?', 'Pakai <a href="foto-ke-excel.html">Foto Tabel ke Excel</a>, karena hurufnya harus dibaca dulu.'], LAMA('Word', '.docx'), PRIV],
    terkait: ['excel-ke-word', 'pdf-ke-excel', 'foto-ke-excel', 'gabung-excel'],
  },
  {
    id: 'word-ke-ppt', cat: 'doc', ikon: 'presentation', name: 'Word ke PPT', short: 'Judul jadi slide, isinya jadi poin.', kata: 'word ke ppt word to ppt docx ke pptx skripsi ke ppt makalah jadi powerpoint otomatis convert word ke powerpoint slide',
    title: 'Word ke PPT Online: Makalah dan Skripsi Jadi Slide', desc: 'Ubah Word jadi PowerPoint. Judul bab jadi slide, isinya jadi poin, tabel dan gambarnya ikut. Pilih warnanya, hasilnya bisa diedit.',
    js: ['pdf-tools.js', 't-pdfubah.js', ...JS.word, 'pptx-pdf.js', 't-dokpdf.js', 't-rantai.js'], panel: `${PILIH('word-ke-ppt', 'word')}<div class="opts">${fSeg('cara', 'Cara mengubah', [['susun', 'Judul jadi slide'], ['halaman', 'Satu halaman satu slide']], 'susun')}${fPilih('word-ke-ppt', 'tema', 'Warna slide', [['biru', 'Putih dan biru'], ['gelap', 'Gelap'], ['hijau', 'Putih dan hijau'], ['hangat', 'Krem dan oranye'], ['ungu', 'Putih dan ungu'], ['polos', 'Hitam putih']], 'biru')}${fPilih('word-ke-ppt', 'maks', 'Poin per slide', [[4, 'Sedikit, tulisan besar'], [6, 'Sedang'], [8, 'Banyak']], 6)}</div>${LARI('Ubah ke PowerPoint')}${P}`,
    isi: `<h2>Supaya slidenya langsung rapi</h2><p>Di Word, beri gaya <strong>Heading 1</strong> untuk judul bab dan <strong>Heading 2</strong> untuk subjudul. Kalau dokumennya belum memakai gaya itu, judul dikenali dari tulisan tebal, ukuran huruf, dan penomoran seperti BAB I atau 1.1.</p>`,
    how: ['Pilih file Word (.docx).', 'Pilih <strong>Judul jadi slide</strong> untuk bahan presentasi, atau <strong>Satu halaman satu slide</strong> supaya tampilannya persis.', 'Pilih warna dan jumlah poin.', 'Klik <strong>Ubah ke PowerPoint</strong>, lihat hasilnya, lalu unduh.'],
    faq: [['Paragraf panjang jadi apa?', 'Dipecah per kalimat menjadi poin. Ringkas lagi di PowerPoint, karena slide yang baik hanya memuat inti kalimatnya.'], ['Hasilnya bisa dipercantik?', 'Bisa. Buka di <a href="edit-ppt.html">Edit PPT</a> untuk mengganti template, warna, dan menambah gambar.'], LAMA('Word', '.docx'), PRIV],
    terkait: ['edit-ppt', 'buat-presentasi', 'pdf-ke-ppt', 'ppt-ke-pdf', 'word-ke-pdf'],
  },
  {
    id: 'ppt-ke-word', cat: 'doc', ikon: 'file-output', name: 'PPT ke Word', short: 'Slide jadi dokumen Word yang bisa diedit.', kata: 'ppt ke word powerpoint to word pptx ke docx convert ppt jadi word materi slide',
    title: 'PPT ke Word Online: Slide Jadi Dokumen yang Bisa Diedit', desc: 'Ubah PowerPoint jadi Word. Setiap slide menjadi satu halaman, tulisannya bisa langsung diedit, dan gambarnya tetap di tempat.',
    js: ['pdf-tools.js', ...JS.ppt, 't-rantai.js'], panel: `${PILIH('ppt-ke-word', 'ppt')}${LARI('Ubah ke Word')}${P}`,
    how: ['Pilih file PowerPoint (.pptx).', 'Klik <strong>Ubah ke Word</strong>.', 'Unduh, lalu sunting di Word.'],
    faq: [['Kertasnya mendatar?', 'Ya, mengikuti ukuran slide. Ganti lewat menu Layout, Size di Word kalau perlu tegak.'], LAMA('PowerPoint', '.pptx'), PRIV],
    terkait: ['ppt-ke-pdf', 'word-ke-ppt', 'ppt-ke-jpg', 'pdf-ke-word'],
  },
];
