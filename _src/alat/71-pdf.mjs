// Halaman alat PDF baru.
import fs from 'node:fs';
import { DROP, F, fPilih, fGeser, fIsi, fSeg, fWarna, CHIPS, CEK, LARI, STAGE, PANEL_TEKS, PANEL_OBJEK, TAMBAH_BERKAS, I, LU, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}';
const PRIV = ['Apakah PDF-ku diunggah?', 'Tidak. File dibuka dan diolah di browser perangkatmu sendiri, jadi aman untuk dokumen pribadi.'];
const PDF = (id, o = {}) => DROP(id, { judul: 'Pilih file PDF', ket: 'atau seret dan lepas ke sini', accept: '.pdf,application/pdf', ...o });
const KARTU = '<div class="filecard" data-info hidden></div>';
const NAV = '<div class="nav-hal" data-nav-hal hidden><button type="button" class="btn btn-ghost btn-sm">Sebelumnya</button><span></span><button type="button" class="btn btn-ghost btn-sm">Berikutnya</button></div>';
const lama = JSON.parse(fs.readFileSync(new URL('../lama.json', import.meta.url), 'utf8'));
const panelLama = (id) => { const s = lama[id].isi, a = s.indexOf('<div class="panel-body">') + 24, b = s.indexOf('</section>', a); return s.slice(a, b).replace(/<\/div>\s*$/, '').trim(); };
const HURUF_PDF = [['sans', 'Arial / Helvetica'], ['sansb', 'Arial tebal'], ['sansi', 'Arial miring'], ['sansbi', 'Arial tebal miring'], ['serif', 'Times New Roman'], ['serifb', 'Times tebal'], ['serifi', 'Times miring'], ['serifbi', 'Times tebal miring'], ['mono', 'Courier'], ['monob', 'Courier tebal']];
const alat = (k, n, ik) => `<button type="button" class="alat-tb" data-alat="${k}" aria-pressed="${k === 'pilih'}">${LU(ik)}<span>${e(n)}</span></button>`;
const tambah = (k, n, ik) => `<button type="button" class="alat-tb" data-tambah="${k}">${LU(ik)}<span>${e(n)}</span></button>`;
const TTD = (terbuka) => `<${terbuka ? 'section' : 'details'} class="kartu-panel ttd" data-ttd>${terbuka ? '<h2 class="label">Buat tanda tangan</h2>' : '<summary>Buat tanda tangan</summary>'}
<div class="seg" role="group" aria-label="Cara membuat tanda tangan" data-seg="ttdcara"><button type="button" data-v="coret" aria-pressed="true">Coret</button><button type="button" data-v="unggah" aria-pressed="false">Dari foto</button><button type="button" data-v="ketik" aria-pressed="false">Ketik</button></div>
<div data-when="ttdcara:coret"><canvas class="ttd-pad" data-pad aria-label="Bidang tanda tangan. Coret dengan jari atau mouse."></canvas><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-mundur>Hapus goresan terakhir</button><button type="button" class="btn btn-ghost btn-sm" data-bersih>Bersihkan</button></div></div>
<div data-when="ttdcara:unggah" hidden>${DROP('edit-pdf', { judul: 'Pilih foto tanda tangan', ket: 'di kertas putih, latarnya dihapus otomatis', attr: 'data-foto-ttd', k: 'ttdf', kelas: 'kecil' })}<div data-pra-foto hidden></div></div>
<div data-when="ttdcara:ketik" hidden><input type="text" data-ketik maxlength="40" placeholder="Ketik namamu" aria-label="Nama untuk tanda tangan"><div class="gaya-ttd" data-gaya-ttd></div></div>
${fWarna('tinta', 'Warna tinta', { pilihan: ['#111827', '#1d3fa8', '#0b5ed7'] })}
<div class="actions"><button type="button" class="btn btn-primary btn-sm" data-pakai>Tempel ke dokumen</button></div></${terbuka ? 'section' : 'details'}>`;
const EDITOR = `<div class="bidang gulir halaman-pdf"><canvas data-stage aria-label="Halaman PDF"></canvas></div>
<div class="nav-edit">${NAV}<div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-zoom="-" aria-label="Perkecil tampilan">−</button><button type="button" class="btn btn-ghost btn-sm" data-zoom="0">Pas</button><button type="button" class="btn btn-ghost btn-sm" data-zoom="+" aria-label="Perbesar tampilan">+</button></div></div>`;
const NUP = (id, buku) => `${PDF('halaman-per-lembar')}${KARTU}
<div class="opts">${fSeg('cara', 'Susunan', [['nup', 'Beberapa halaman per lembar'], ['buku', 'Buku kecil (lipat tengah)']], buku ? 'buku' : 'nup')}${fPilih('halaman-per-lembar', 'n', 'Halaman per lembar', [2, 3, 4, 6, 8, 9, 16].map((n) => [n, `${n} halaman`]), 2)}${fPilih('halaman-per-lembar', 'kertas', 'Ukuran kertas', [['a4', 'A4'], ['f4', 'F4'], ['letter', 'Letter'], ['legal', 'Legal']], 'a4')}${fPilih('halaman-per-lembar', 'urut', 'Urutan', [['samping', 'Ke samping dulu'], ['turun', 'Ke bawah dulu']], 'samping')}${fPilih('halaman-per-lembar', 'jarak', 'Jarak antarhalaman', [[0, 'Rapat'], [3, '3 mm'], [6, '6 mm']], 3)}</div>${CEK('halaman-per-lembar', 'garis', 'Beri garis tepi tiap halaman')}
<div class="lembar-pra" data-pra></div><p class="hint" data-ket></p>${LARI('Susun PDF')}${P}`;

export default [
  {
    id: 'edit-pdf', cat: 'pdf', ikon: 'file-pen-line', name: 'Edit PDF', short: 'Ganti tulisan, tambah teks, gambar, stabilo, dan coretan.', kata: 'edit pdf online ubah tulisan pdf mengedit pdf tambah teks tip ex hapus tulisan highlight coret isi formulir annotate',
    title: 'Edit PDF Online Gratis: Ubah Tulisan dan Isi Formulir', desc: 'Ganti tulisan di PDF, tambah teks, gambar, tanda tangan, stabilo, kotak penutup, dan centang. Langsung di browser, tanpa daftar dan tanpa watermark.',
    js: ['lapis.js', 'foto.js', 'pdf-tools.js', 't-pdfubah.js', 't-fototeks.js', 't-pdfedit.js'],
    panel: `${PDF('edit-pdf')}${KARTU}
<div data-kerja hidden><div class="alat-baris" role="toolbar" aria-label="Alat edit">${alat('pilih', 'Pilih', 'mouse-pointer-2')}${alat('ubahteks', 'Ganti tulisan', 'text-cursor-input')}${tambah('teks', 'Tambah teks', 'type')}${tambah('centang', 'Centang', 'check')}${tambah('silang', 'Silang', 'x')}${alat('tutup', 'Tutup putih', 'eraser')}${alat('hitam', 'Hitamkan', 'square')}${alat('stabilo', 'Stabilo', 'highlighter')}${alat('sorot', 'Sorot', 'rectangle-horizontal')}${alat('pena', 'Pena', 'pencil')}${alat('garis', 'Garis', 'minus')}${alat('panah', 'Panah', 'move-right')}${alat('kotak', 'Kotak', 'square-dashed')}${alat('bulat', 'Lingkaran', 'circle')}<label class="alat-tb berkas" data-tambah="gambar">${LU('image')}<span>Gambar</span><input type="file" class="sr-only" accept="image/*,.heic,.heif"></label></div>
<p class="hint" data-ket-alat>Ketuk objek untuk memilih, lalu seret atau ubah.</p>
${EDITOR}
<div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-aksi="urung">Urungkan</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="ulang">Ulangi</button></div>
${PANEL_TEKS('edit-pdf', { huruf: HURUF_PDF, tepi: false }).replace('max="40"', 'max="12" ').replace('min="1"', 'min="0.6"').replace('step="0.5"', 'step="0.1"')}${PANEL_OBJEK('edit-pdf')}
<div class="opts">${fWarna('alat', 'Warna pena dan bentuk')}${fGeser('edit-pdf', 'tebal', 'Tebal garis', 0.5, 12, 2, 0.5)}</div>${TTD(false)}
${CEK('edit-pdf', 'permanen', 'Buang permanen isi yang ditutup (halamannya jadi gambar)')}</div>
${LARI('Simpan PDF')}${P}`,
    isi: `<h2>Yang bisa dilakukan</h2>${tbl(['Keperluan', 'Pakai alat'], [['Memperbaiki salah ketik atau tanggal', 'Ganti tulisan'], ['Mengisi formulir', 'Tambah teks dan Centang'], ['Menghapus tulisan', 'Tutup putih'], ['Menyembunyikan NIK atau nomor rekening', 'Hitamkan, lalu centang buang permanen'], ['Menandai bagian penting', 'Stabilo atau Sorot'], ['Menandatangani', 'Buat tanda tangan']])}<p>Mengubah banyak paragraf sekaligus lebih mudah di Word. Ubah dulu lewat <a href="pdf-ke-word.html">PDF ke Word</a>, edit, lalu jadikan PDF lagi dengan <a href="word-ke-pdf.html">Word ke PDF</a>.</p>`,
    how: ['Pilih file PDF, lalu buka halaman yang ingin diubah.', 'Pilih alatnya. Untuk memperbaiki tulisan, klik <strong>Ganti tulisan</strong> lalu klik baris yang salah.', 'Seret untuk memindahkan, tarik titik biru untuk mengubah ukuran, lalu klik <strong>Simpan PDF</strong>.'],
    faq: [['Hurufnya jadi sedikit berbeda, kenapa?', 'Pengganti tulisan memakai huruf standar PDF: Arial, Times, atau Courier. Kalau dokumennya memakai huruf lain, pilih yang paling mirip di panel teks.'], ['Apakah tulisan yang ditutup benar-benar hilang?', 'Secara tampilan ya, tetapi teks aslinya masih ada di dalam file. Untuk data rahasia, centang <strong>Buang permanen isi yang ditutup</strong> supaya halaman itu dijadikan gambar.'], PRIV],
    terkait: ['tanda-tangan-pdf', 'pdf-ke-word', 'atur-halaman-pdf', 'kunci-pdf'],
  },
  {
    id: 'tanda-tangan-pdf', cat: 'pdf', ikon: 'signature', name: 'Tanda Tangan PDF', short: 'Coret, unggah, atau ketik tanda tangan lalu tempel.', kata: 'ttd pdf online tanda tangan digital elektronik sign pdf paraf semua halaman tanda tangani dokumen esign', tool: 'edit-pdf', atur: { ttd: true },
    title: 'Tanda Tangan PDF Online: Coret, Tempel, Unduh', desc: 'Bubuhkan tanda tangan di PDF dari HP atau laptop. Coret langsung, ambil dari foto, atau ketik. Bisa paraf semua halaman sekaligus, gratis.',
    js: ['lapis.js', 'foto.js', 'pdf-tools.js', 't-pdfubah.js', 't-fototeks.js', 't-pdfedit.js'],
    panel: `${PDF('edit-pdf')}${KARTU}
<div data-kerja hidden>${TTD(true)}
<div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-tambah="teks">${LU('type')}Tambah nama atau teks</button><button type="button" class="btn btn-ghost btn-sm" data-tambah="tanggal">${LU('calendar')}Tanggal hari ini</button><button type="button" class="btn btn-ghost btn-sm" data-tambah="centang">${LU('check')}Centang</button><button type="button" class="btn btn-ghost btn-sm" data-semua-hal hidden>${LU('copy')}Tempel di semua halaman</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="urung">Urungkan</button></div>
${EDITOR}
${PANEL_TEKS('edit-pdf', { huruf: HURUF_PDF, tepi: false, latar: false }).replace('max="40"', 'max="12" ').replace('min="1"', 'min="0.6"').replace('step="0.5"', 'step="0.1"')}${PANEL_OBJEK('edit-pdf')}</div>
${LARI('Simpan PDF')}${P}`,
    how: ['Pilih PDF yang akan ditandatangani.', 'Coret tanda tanganmu, ambil dari foto, atau ketik nama, lalu klik <strong>Tempel ke dokumen</strong>.', 'Seret ke tempatnya dan atur ukurannya. Untuk paraf, klik <strong>Tempel di semua halaman</strong>, lalu simpan.'],
    faq: [['Apakah tanda tangan ini sah?', 'Ini gambar tanda tangan, setara dengan menandatangani hasil cetak lalu memindainya. Untuk dokumen yang mewajibkan tanda tangan elektronik tersertifikasi, gunakan penyelenggara resmi yang terdaftar di Komdigi atau BSrE untuk instansi pemerintah.'], ['Apakah tanda tanganku disimpan?', 'Tidak. Setelah halaman ditutup, tidak ada yang tersisa di perangkat maupun di internet.'], ['Coretan di laptop kaku, bagaimana?', 'Tanda tangani di kertas putih, foto dengan HP, lalu pilih <strong>Dari foto</strong>. Latarnya dihapus otomatis.'], PRIV],
    terkait: ['tanda-tangan', 'edit-pdf', 'kunci-pdf', 'scan-ke-pdf'],
  },
  {
    id: 'pdf-ke-excel', cat: 'pdf', ikon: 'file-spreadsheet', name: 'PDF ke Excel', short: 'Tabel di PDF jadi file XLSX yang bisa dihitung.', kata: 'convert pdf to excel xlsx pdf ke xls ubah pdf jadi excel tabel rekening koran',
    title: 'PDF ke Excel Online: Ubah Tabel PDF Jadi XLSX', desc: 'Ubah tabel di PDF jadi Excel lengkap dengan kolom, sel gabung, dan garisnya. Angka Rupiah langsung jadi angka yang bisa dijumlahkan.',
    js: ['pdf-tools.js', 'xlsx-tulis.js', 't-pdfubah.js'],
    panel: `${PDF('pdf-ke-excel')}${KARTU}<div class="opts">${fPilih('pdf-ke-excel', 'lembar', 'Susunan hasil', [['pisah', 'Satu lembar tiap halaman'], ['satu', 'Semua halaman di satu lembar']], 'pisah')}</div>${CEK('pdf-ke-excel', 'angka', 'Ubah angka seperti 1.250.000 dan 12,5% jadi angka Excel', true)}${CEK('pdf-ke-excel', 'tabel', 'Hanya tabel, lewati paragraf')}${CEK('pdf-ke-excel', 'rapat', 'Tanpa baris kosong antarhalaman')}
${LARI('Ubah ke Excel')}${P}`,
    how: ['Pilih PDF yang berisi tabel.', 'Pilih susunan hasilnya, lalu klik <strong>Ubah ke Excel</strong>.', 'Periksa contoh barisnya, lalu unduh file Excel.'],
    faq: [['PDF hasil scan bisa?', 'Untuk halaman hasil scan, pakai <a href="foto-ke-excel.html">Foto Tabel ke Excel</a> karena hurufnya harus dikenali dulu.'], ['Kolomnya tergabung, kenapa?', 'Biasanya terjadi pada tabel tanpa garis yang jarak kolomnya rapat. Pisahkan di Excel lewat Data, Text to Columns.'], ['Nomor rekening atau NIK berubah jadi 1,23E+15?', 'Tidak, angka lebih dari 15 digit dan yang diawali nol dibiarkan sebagai teks supaya tidak berubah.'], PRIV],
    terkait: ['foto-ke-excel', 'pdf-ke-word', 'excel-ke-pdf', 'csv-json'],
  },
  {
    id: 'pdf-ke-ppt', cat: 'pdf', ikon: 'presentation', name: 'PDF ke PowerPoint', short: 'Setiap halaman jadi slide yang tulisannya bisa diedit.', kata: 'convert pdf to ppt pptx ubah pdf jadi powerpoint slide presentasi',
    title: 'PDF ke PPT Online: Jadikan PowerPoint yang Bisa Diedit', desc: 'Ubah PDF jadi PowerPoint. Tulisannya bisa langsung diedit, gambar dan garis tetap di tempatnya, ukuran slide mengikuti PDF.',
    js: ['pdf-tools.js', 't-pdfubah.js'],
    panel: `${PDF('pdf-ke-ppt')}${KARTU}<div class="opts">${fSeg('cara', 'Hasil', [['edit', 'Tulisan bisa diedit'], ['gambar', 'Setiap halaman jadi gambar']], 'edit')}</div>${LARI('Ubah ke PowerPoint')}${P}`,
    how: ['Pilih PDF, misalnya paparan yang tersimpan sebagai PDF.', 'Pilih tulisan bisa diedit, atau gambar kalau yang penting tampilannya persis.', 'Klik <strong>Ubah ke PowerPoint</strong>, lalu buka di PowerPoint, WPS, atau Google Slides.'],
    faq: [['Kenapa hurufnya berbeda di komputerku?', 'PowerPoint memakai huruf yang terpasang di komputer. Kalau huruf aslinya tidak ada, dipakai huruf pengganti sehingga lebarnya bisa sedikit berubah.'], ['Bisakah memindahkan gambarnya satu per satu?', 'Tidak. Gambar, garis, dan latar menyatu sebagai satu gambar di belakang tulisan. Yang terpisah hanya kotak teksnya.'], PRIV],
    terkait: ['edit-ppt', 'buat-presentasi', 'pdf-ke-word', 'pdf-ke-jpg', 'pdf-ke-excel', 'kompres-dokumen'],
  },
  {
    id: 'scan-ke-pdf', cat: 'pdf', ikon: 'scan', name: 'Scan Dokumen ke PDF', short: 'Foto kertas jadi PDF lurus, putih, dan bersih.', kata: 'scan dokumen online pakai hp camscanner foto dokumen jadi pdf scanner kamera scan ktp ijazah',
    title: 'Scan Dokumen Online Pakai HP, Langsung Jadi PDF', desc: 'Foto dokumen dengan kamera HP, tepi kertas dicari dan diluruskan otomatis, bayangan dihapus, lalu jadi PDF. Tanpa aplikasi dan tanpa watermark.',
    js: ['foto.js', 't-scan.js'],
    panel: `<div class="tbtns"><label class="btn btn-primary berkas" data-kamera>${LU('camera')}Foto dokumen<input type="file" class="sr-only" accept="image/*" capture="environment"></label></div>
${DROP('scan-ke-pdf', { judul: 'Atau pilih foto yang sudah ada', banyak: true })}
<div data-kerja hidden><div class="halaman-scan" data-halaman></div>
<div class="dua-kolom"><div><span class="label">Tarik titik ke sudut kertas</span><div class="bidang"><canvas data-stage aria-label="Foto dokumen dengan empat titik sudut"></canvas></div><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-hal="otomatis">Cari tepi lagi</button><button type="button" class="btn btn-ghost btn-sm" data-hal="penuh">Pakai seluruh foto</button></div></div>
<div><span class="label">Hasil</span><div class="bidang" data-pra></div><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-hal="kiri">Putar kiri</button><button type="button" class="btn btn-ghost btn-sm" data-hal="kanan">Putar kanan</button><button type="button" class="btn btn-ghost btn-sm" data-hal="maju">Pindah maju</button><button type="button" class="btn btn-ghost btn-sm" data-hal="mundur">Pindah mundur</button><button type="button" class="btn btn-ghost btn-sm" data-hal="hapus">Hapus halaman</button></div></div></div>
<div class="opts">${fSeg('gaya', 'Tampilan', [['warna', 'Bersih berwarna'], ['abu', 'Abu-abu'], ['hp', 'Hitam putih'], ['asli', 'Asli']], 'warna')}${fPilih('scan-ke-pdf', 'kertas', 'Ukuran halaman', [['a4', 'A4'], ['f4', 'F4'], ['pas', 'Mengikuti kertasnya'], ['kartu', 'KTP atau kartu ukuran asli di A4']], 'a4')}</div>${CEK('scan-ke-pdf', 'semua', 'Pakai tampilan yang sama untuk semua halaman', true)}</div>
${LARI('Jadikan PDF', { lain: '<button type="button" class="btn btn-ghost" data-jpg>Simpan sebagai JPG</button>' })}${P}`,
    how: ['Klik <strong>Foto dokumen</strong> dan foto kertasnya dari atas di meja berwarna gelap. Ulangi untuk halaman berikutnya.', 'Periksa keempat titik sudutnya. Tarik kalau belum pas.', 'Pilih tampilannya, lalu klik <strong>Jadikan PDF</strong>.'],
    faq: [['Untuk syarat unggah 200 KB, bagaimana?', 'Pilih tampilan Hitam putih atau Abu-abu, simpan PDF-nya, lalu kecilkan dengan <a href="kompres-pdf-200kb.html">Kompres PDF 200 KB</a>.'], ['Tepi kertas tidak terdeteksi, kenapa?', 'Biasanya karena meja dan kertas sama-sama putih. Letakkan kertas di atas permukaan gelap, atau tarik titiknya sendiri.'], ['Scan KTP depan dan belakang di satu halaman, bagaimana?', 'Foto sisi depan dan belakangnya, lalu pilih ukuran halaman <strong>KTP atau kartu ukuran asli di A4</strong>. Dua kartu otomatis masuk satu halaman.'], ['Supaya teksnya bisa disalin?', 'Buka hasilnya di <a href="gambar-ke-teks.html">Gambar ke Teks</a>.'], PRIV],
    terkait: ['jpg-ke-pdf', 'kompres-pdf-200kb', 'gambar-ke-teks', 'tanda-tangan-pdf'],
  },
  {
    id: 'kunci-pdf', cat: 'pdf', ikon: 'lock', name: 'Kunci PDF dengan Sandi', short: 'Pasang kata sandi supaya hanya penerima yang bisa membuka.', kata: 'password pdf protect pdf proteksi enkripsi kasih sandi pdf mengunci file aes',
    title: 'Kunci PDF dengan Password Online (AES 256-bit)', desc: 'Pasang kata sandi di PDF supaya tidak bisa dibuka sembarang orang. Enkripsi AES 256-bit, bisa membatasi cetak dan salin. File tidak diunggah.',
    js: ['pdf-tools.js', 't-pdfubah.js'],
    panel: `${PDF('kunci-pdf')}${KARTU}
<div class="opts">${fIsi('kunci-pdf', 'sandi', 'Kata sandi', '', { tipe: 'password', maks: 64 }).replace('autocomplete="off"', 'autocomplete="new-password"')}${fIsi('kunci-pdf', 'ulang', 'Ulangi kata sandi', '', { tipe: 'password', maks: 64 }).replace('autocomplete="off"', 'autocomplete="new-password"')}</div><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-acak>Buatkan sandi acak</button></div>${CEK('kunci-pdf', 'lihat', 'Tampilkan kata sandi')}
${CEK('kunci-pdf', 'batas', 'Batasi juga setelah dibuka')}<div class="checks">${CEK('kunci-pdf', 'cetak', 'Boleh dicetak', true)}${CEK('kunci-pdf', 'salin', 'Boleh disalin')}${CEK('kunci-pdf', 'ubah', 'Boleh diubah')}</div>
${LARI('Kunci PDF')}${P}`,
    how: ['Pilih PDF.', 'Isi kata sandi dua kali, atau klik <strong>Buatkan sandi acak</strong>.', 'Klik <strong>Kunci PDF</strong>, unduh, lalu coba buka hasilnya sebelum dikirim.'],
    faq: [['Kalau lupa sandinya, bisa dibuka lagi?', 'Tidak bisa. Enkripsi AES 256-bit tidak punya pintu belakang, jadi simpan juga file aslinya.'], ['Sandi seperti apa yang aman?', 'Minimal 10 karakter dan bukan tanggal lahir atau nomor HP. Kirim sandinya lewat jalur lain, misalnya file lewat email dan sandi lewat telepon.'], ['Apakah pembatasan cetak dan salin benar-benar kuat?', 'Tidak sepenuhnya. Aplikasi resmi mematuhinya, tetapi ada program yang mengabaikannya. Yang benar-benar mengamankan isi adalah kata sandi pembuka.'], PRIV],
    terkait: ['buka-kunci-pdf', 'watermark-pdf', 'buat-sandi', 'arsip-7z'],
  },
  {
    id: 'buka-kunci-pdf', cat: 'pdf', ikon: 'lock-open', name: 'Buka Kunci PDF', short: 'Hilangkan kata sandi PDF milikmu.', kata: 'unlock pdf hapus password pdf buka pdf terkunci tidak bisa dicetak disalin remove password e-statement',
    title: 'Buka Kunci PDF: Hapus Password PDF Milikmu', desc: 'Hilangkan kata sandi dari PDF milikmu supaya tidak perlu mengetiknya setiap kali, atau buka PDF yang tidak bisa dicetak dan disalin.',
    js: ['pdf-tools.js', 't-pdfubah.js'],
    panel: `${PDF('buka-kunci-pdf')}${KARTU}<div class="opts">${fIsi('buka-kunci-pdf', 'sandi', 'Kata sandi PDF ini', '', { tipe: 'password', maks: 128, ket: 'Kosongkan kalau PDF-nya bisa dibuka tetapi tidak bisa dicetak atau disalin.' })}</div>${LARI('Buka kunci')}${P}`,
    how: ['Pilih PDF yang terkunci.', 'Isi kata sandinya. Kosongkan kalau yang terkunci hanya cetak dan salinnya.', 'Klik <strong>Buka kunci</strong>, lalu unduh.'],
    faq: [['Lupa kata sandinya, bisa dibuka?', 'Tidak. Alat ini tidak menebak sandi. Hubungi pengirim filenya.'], ['Berapa sandi rekening koran atau slip gaji?', 'Biasanya tanggal lahir atau gabungan angka tertentu. Aturannya tertulis di email dari bank atau kantormu.'], ['Bolehkah membuka kunci PDF orang lain?', 'Pakai hanya untuk dokumenmu sendiri atau yang sudah diizinkan pemiliknya.'], PRIV],
    terkait: ['kunci-pdf', 'edit-pdf', 'gabung-pdf', 'pdf-ke-word'],
  },
  {
    id: 'halaman-per-lembar', cat: 'pdf', ikon: 'columns-2', name: 'Beberapa Halaman per Lembar', short: 'Cetak 2, 4, 6, atau 9 halaman di satu kertas.', kata: '2 halaman 1 lembar pdf 2 in 1 4 in 1 nup hemat kertas print pdf 2 slide per halaman',
    title: 'Cetak 2 atau 4 Halaman PDF dalam 1 Lembar', desc: 'Susun 2, 4, 6, 8, 9, atau 16 halaman PDF di satu lembar A4 atau F4 supaya hemat kertas. Bisa juga dijadikan buku kecil lipat tengah.',
    js: ['pdf-tools.js', 't-pdfubah.js'], panel: NUP('halaman-per-lembar', false),
    how: ['Pilih PDF.', 'Pilih jumlah halaman per lembar dan ukuran kertasnya. Contoh susunannya langsung terlihat.', 'Klik <strong>Susun PDF</strong>, lalu cetak seperti biasa.'],
    faq: [['Untuk handout paparan, pilih berapa?', 'Pilih 3 atau 6 halaman per lembar, lalu centang garis tepi supaya batas slide terlihat.'], ['Tulisannya jadi terlalu kecil?', 'Potong dulu tepi putihnya dengan <a href="potong-pdf.html">Potong Tepi PDF</a>, baru disusun. Hurufnya bisa jauh lebih besar.'], PRIV],
    terkait: ['buku-kecil-pdf', 'potong-pdf', 'atur-halaman-pdf', 'nomor-halaman-pdf'],
  },
  {
    id: 'buku-kecil-pdf', cat: 'pdf', ikon: 'book-open', name: 'PDF Jadi Buku Kecil', short: 'Atur urutan halaman untuk dicetak bolak-balik lalu dilipat.', kata: 'booklet pdf cetak buku a5 lipat tengah jilid tengah buku saku yasin bolak balik', tool: 'halaman-per-lembar', atur: { buku: true },
    title: 'Cetak Booklet PDF: Jadi Buku Kecil Lipat Tengah', desc: 'Susun ulang halaman PDF supaya bisa dicetak bolak-balik, dilipat, dan dijilid tengah jadi buku A5. Urutan halaman dihitung otomatis.',
    js: ['pdf-tools.js', 't-pdfubah.js'], panel: NUP('halaman-per-lembar', true),
    how: ['Pilih PDF. Halamannya paling pas berukuran A5 atau A4 tegak.', 'Klik <strong>Susun PDF</strong>.', 'Cetak dua sisi dengan pilihan balik di sisi pendek (flip on short edge), tumpuk, lipat di tengah, lalu staples di lipatannya.'],
    faq: [['Printerku tidak bisa bolak-balik otomatis, bagaimana?', 'Cetak halaman ganjil dulu, balik tumpukannya, lalu cetak halaman genap. Coba dengan 2 lembar dulu untuk memastikan arahnya.'], ['Kenapa ada halaman kosong di belakang?', 'Buku lipat butuh jumlah halaman kelipatan empat. Kekurangannya diisi halaman kosong.'], PRIV],
    terkait: ['halaman-per-lembar', 'nomor-halaman-pdf', 'potong-pdf', 'gabung-pdf'],
  },
  {
    id: 'potong-pdf', cat: 'pdf', ikon: 'crop', name: 'Potong Tepi PDF', short: 'Buang tepi putih atau ambil sebagian halaman.', kata: 'crop pdf potong halaman pdf hapus margin tepi putih resi shopee label pengiriman a6',
    title: 'Potong Tepi PDF Online: Crop Margin dan Label', desc: 'Potong tepi putih PDF atau ambil sebagian halaman saja, misalnya label pengiriman. Berlaku untuk satu atau semua halaman, teks tetap tajam.',
    js: ['lapis.js', 'pdf-tools.js', 't-pdfubah.js'],
    panel: `${PDF('potong-pdf')}${KARTU}<div data-kerja hidden>${NAV}${STAGE('Halaman PDF dan kotak potongnya')}<div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-otomatis>Pas ke isinya otomatis</button></div><div class="opts">${fPilih('potong-pdf', 'sasaran', 'Berlaku untuk', [['semua', 'Semua halaman'], ['ini', 'Halaman ini saja']], 'semua')}</div></div>
${LARI('Potong PDF')}${P}`,
    how: ['Pilih PDF.', 'Klik <strong>Pas ke isinya otomatis</strong>, atau tarik kotaknya sendiri.', 'Pilih semua halaman atau halaman ini saja, lalu klik <strong>Potong PDF</strong>.'],
    faq: [['Apakah bagian yang terpotong hilang dari file?', 'Tidak sepenuhnya. Bagian itu hanya tidak ditampilkan lagi. Kalau isinya rahasia, ubah dulu halamannya jadi gambar dengan <a href="pdf-ke-jpg.html">PDF ke JPG</a>.'], PRIV],
    terkait: ['halaman-per-lembar', 'atur-halaman-pdf', 'pisah-pdf', 'kompres-pdf'],
  },
  {
    id: 'pdf-hitam-putih', cat: 'pdf', ikon: 'contrast', name: 'PDF Hitam Putih', short: 'Hemat tinta warna, scan jadi lebih bersih.', kata: 'pdf grayscale abu abu print hitam putih hemat tinta ubah warna pdf',
    title: 'PDF Hitam Putih Online: Hemat Tinta Warna', desc: 'Ubah PDF berwarna jadi abu-abu atau hitam putih tegas sebelum dicetak atau difotokopi. Cocok juga untuk membersihkan PDF hasil scan.',
    js: ['pdf-tools.js', 't-pdfubah.js'],
    panel: `${PDF('pdf-hitam-putih')}${KARTU}<div class="opts">${fSeg('gaya', 'Tampilan', [['abu', 'Abu-abu'], ['tegas', 'Hitam putih tegas']], 'abu')}${fPilih('pdf-hitam-putih', 'mutu', 'Ketajaman', [[130, 'Sedang, ukuran kecil'], [200, 'Tajam, untuk dicetak'], [280, 'Sangat tajam']], 200)}</div><div data-pra hidden></div>${LARI('Ubah PDF')}${P}`,
    how: ['Pilih PDF. Contoh halaman pertama langsung tampil.', 'Pilih abu-abu untuk foto dan grafik, atau tegas untuk dokumen dan hasil scan.', 'Klik <strong>Ubah PDF</strong>.'],
    faq: [['Apakah teksnya masih bisa disalin?', 'Tidak, halamannya dijadikan gambar. Simpan juga file aslinya. Kalau hanya untuk mencetak, kamu juga bisa memilih cetak hitam putih di pengaturan printer.'], PRIV],
    terkait: ['kompres-pdf', 'foto-hitam-putih', 'halaman-per-lembar', 'scan-ke-pdf'],
  },
  {
    id: 'pdf-ke-teks', cat: 'pdf', ikon: 'file-text', name: 'PDF ke Teks', short: 'Ambil semua tulisan PDF, termasuk hasil scan.', kata: 'pdf to text txt salin teks pdf copy tulisan pdf tidak bisa dicopy ocr pdf',
    title: 'PDF ke Teks (TXT) Online, Termasuk PDF Hasil Scan', desc: 'Ambil semua tulisan dari PDF jadi teks yang bisa disalin. Halaman hasil scan dibaca dengan pengenal huruf Indonesia dan Inggris.',
    js: ['foto.js', 't-ocr.js'],
    panel: `${PDF('pdf-ke-teks', { banyak: true })}${CEK('pdf-ke-teks', 'gabung', 'Sambungkan baris jadi paragraf', true)}${CEK('pdf-ke-teks', 'ocr', 'Baca halaman hasil scan (lebih lama)', true)}${CEK('pdf-ke-teks', 'nomor', 'Tulis nomor halaman')}
${LARI('Ambil teks')}${P}`,
    how: ['Pilih PDF.', 'Klik <strong>Ambil teks</strong>.', 'Salin hasilnya, atau unduh sebagai TXT dan Word.'],
    faq: [['Kenapa teks PDF tidak bisa disalin di aplikasi lain?', 'Kemungkinan PDF itu hasil scan, jadi isinya gambar. Centang baca halaman hasil scan supaya hurufnya dikenali.'], ['Ingin tata letaknya tetap?', 'Pakai <a href="pdf-ke-word.html">PDF ke Word</a>, tabel dan gambarnya ikut terbawa.'], PRIV],
    terkait: ['pdf-ke-word', 'gambar-ke-teks', 'pdf-ke-excel', 'hitung-kata'],
  },
  {
    id: 'hapus-halaman-pdf', cat: 'pdf', ikon: 'file-x', name: 'Hapus Halaman PDF', short: 'Buang halaman kosong atau yang tidak perlu.', kata: 'delete page pdf buang halaman kosong pdf menghapus lembar', tool: 'atur-halaman-pdf',
    title: 'Hapus Halaman PDF Online: Buang yang Tidak Perlu', desc: 'Lihat semua halaman PDF, tandai yang ingin dibuang, lalu simpan. Cocok untuk membuang halaman kosong atau lampiran yang tidak perlu dikirim.',
    js: ['pdf-tools.js'], panel: panelLama('atur-halaman-pdf'),
    how: ['Pilih PDF dan tunggu gambar halamannya muncul.', 'Klik ikon tempat sampah di halaman yang ingin dibuang. Klik lagi untuk membatalkan.', 'Simpan PDF-nya.'],
    faq: [['Bisakah menghapus banyak halaman berurutan?', 'Lebih cepat lewat <a href="pisah-pdf.html">Pisah PDF</a>. Tulis halaman yang ingin disimpan, misalnya 1-5, 9-20.'], ['Apakah kualitas halaman lain berubah?', 'Tidak. Halaman yang tersisa disalin apa adanya.'], PRIV],
    terkait: ['pisah-pdf', 'putar-pdf', 'gabung-pdf', 'atur-halaman-pdf'],
  },
  {
    id: 'putar-pdf', cat: 'pdf', ikon: 'rotate-cw-square', name: 'Putar PDF', short: 'Luruskan halaman PDF yang miring atau terbalik.', kata: 'rotate pdf memutar halaman pdf terbalik miring landscape potrait simpan permanen', tool: 'atur-halaman-pdf',
    title: 'Putar PDF Online dan Simpan Permanen', desc: 'Putar halaman PDF yang terbalik atau menyamping, satu halaman atau semuanya, lalu simpan permanen. Tidak perlu aplikasi dan tidak ada watermark.',
    js: ['pdf-tools.js'], panel: panelLama('atur-halaman-pdf'),
    how: ['Pilih PDF dan tunggu gambar halamannya muncul.', 'Klik panah putar di halaman yang miring.', 'Simpan PDF-nya.'],
    faq: [['Kenapa di aplikasi pembaca PDF putarannya tidak tersimpan?', 'Kebanyakan aplikasi hanya memutar tampilannya. Di sini arah halaman disimpan ke dalam file, jadi tetap benar di perangkat lain.'], PRIV],
    terkait: ['atur-halaman-pdf', 'hapus-halaman-pdf', 'putar-foto', 'potong-pdf'],
  },
];
