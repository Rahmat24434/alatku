// Membangun semua halaman Alatku di akar repo ini.
//   node _src/build.mjs            (perlu: npm i lucide-static di folder mana pun, lalu LUCIDE=<folder>/node_modules/lucide-static)
// Sumber: _src/lama.json (halaman lama), _src/alat/*.mjs (alat baru), assets/k-*.js (kalkulator: dibaca juga di sini
// supaya formulir dan contoh hasilnya sudah ada di HTML tanpa menunggu JavaScript).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LAMA } from './lama-alat.mjs';
import { UCAPAN } from './ucapan.mjs';

const SRC = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SRC, '..');
const DASAR = 'https://urusanku.id/alatku/';
const LUCIDE = process.env.LUCIDE || '/home/claude/alat-libs/node_modules/lucide-static';
const hariIni = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'assets/ucapan-teks.js'), '/* Contoh ucapan untuk web ucapan, dibuat build.mjs dari _src/ucapan.mjs. */\nwindow.AlatkuUcapan=' + JSON.stringify(UCAPAN) + ';\n');
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const baca = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const v = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 8);

export const KATEGORI = [
  ['pdf', 'PDF', 'Kompres, ubah, gabung, dan edit PDF'],
  ['doc', 'Dokumen & Arsip', 'Word, Excel, ZIP, dan RAR'],
  ['usaha', 'Usaha & Excel', 'Kasir, catatan keuangan, 25 template Excel, dan rumusnya'],
  ['img', 'Foto & Gambar', 'Kompres, potong, ganti latar, dan ubah format'],
  ['kon', 'Konten & Medsos', 'Editor video, desain gambar, musik, dan efek suara'],
  ['av', 'Video & Audio', 'Kompres video, potong lagu, rekam layar, piano, dan stem gitar'],
  ['txt', 'Teks & Tulisan', 'Huruf unik, simbol, aksara, dan daftar pustaka'],
  ['hit', 'Kalkulator', 'Uang, listrik, kesehatan, sekolah, dan satuan'],
  ['sek', 'Sekolah & Guru', 'Koreksi LJK, latihan TKA, peta buta, dan lembar kerja anak'],
  ['acak', 'Undian & Acak', 'Spin, arisan, bagan turnamen, dan pembagi kelompok'],
  ['main', 'Game & Kuis', 'Truth or dare, game klasik, kuis, dan permainan kelas'],
  ['waktu', 'Waktu', 'Stopwatch, timer, jam, dan hitung mundur'],
  ['iba', 'Doa & Ibadah', 'Doa harian, bacaan sholat, dzikir, asmaul husna, dan tasbih'],
  ['uji', 'Tes Online', 'Tes otak, cek keyboard, layar, kamera, internet, dan buta warna'],
  ['ref', 'Info & Layanan', 'Cuaca, gempa terkini, kode bank, plat nomor, dan situs resmi'],
  ['dev', 'Keamanan & Pengembang', 'Kata sandi, hash, JSON, dan Base64'],
];

// ---------- kalkulator ----------
const kotak = { console, Math, Date, JSON, Intl, Number, String, Array, Object, isFinite, isNaN, parseFloat, parseInt };
kotak.window = kotak; kotak.globalThis = kotak;
vm.createContext(kotak);
const berkasKalk = {}; // kalkulator -> berkas skripnya
for (const f of ['kalk.js', ...fs.readdirSync(path.join(ROOT, 'assets')).filter((f) => /^k-.*\.js$/.test(f)).sort()]) {
  vm.runInContext(baca('assets/' + f), kotak, { filename: f });
  for (const id of Object.keys(kotak.Alatku._kalk)) berkasKalk[id] ??= f;
}
const K = kotak.Alatku || {};

// ---------- daftar alat ----------
const lama = JSON.parse(fs.readFileSync(path.join(SRC, 'lama.json'), 'utf8'));
const ALAT = LAMA.map((t) => ({ ...t, title: lama[t.id].title, desc: lama[t.id].desc, isi: lama[t.id].isi, js: lama[t.id].skrip, ld: lama[t.id].ld }));
for (const f of fs.readdirSync(path.join(SRC, 'alat')).filter((f) => f.endsWith('.mjs')).sort()) {
  const m = await import(pathToFileURL(path.join(SRC, 'alat', f)).href);
  for (const t of m.default) ALAT.push(t);
}
// alat sekolah dikumpulkan di satu kategori
const SEKOLAH = 'soal-matematika-sd tabel-perkalian jadwal-pelajaran game-edukasi-anak belajar-membaca belajar-hiragana lembar-kerja-anak mewarnai-gambar menebalkan-huruf-hijaiyah latihan-tka peta-buta bel-sekolah kalkulator-snbp irregular-verb teka-teki-silang cari-kata jadwal-piket kartu-pelajar nilai-akhir sampul-makalah'.split(' ');
for (const t of ALAT) if (SEKOLAH.includes(t.id)) t.cat = 'sek';
// urutan di dalam kategori: yang paling sering dicari lebih dulu, sisanya mengikuti urutan berkas
const URUT = {
  pdf: 'kompres-pdf gabung-pdf pdf-ke-word word-ke-pdf jpg-ke-pdf pdf-ke-jpg edit-pdf tanda-tangan-pdf pisah-pdf pdf-ke-excel excel-ke-pdf kompres-pdf-200kb kompres-pdf-1mb kompres-pdf-500kb kompres-pdf-100kb perbesar-ukuran-pdf scan-ke-pdf ppt-ke-pdf pdf-ke-ppt kunci-pdf buka-kunci-pdf ocr-pdf hapus-halaman-pdf putar-pdf atur-halaman-pdf nomor-halaman-pdf watermark-pdf pdf-ke-teks potong-pdf ubah-ukuran-pdf ambil-gambar-pdf sensor-pdf halaman-per-lembar',
  doc: 'kirim-file proposal-kegiatan laporan-kegiatan-harian kop-surat label-ordner buat-formulir formulir-pendaftaran-anggota papan-tanda tulisan-dilarang-merokok tulisan-toilet harap-tenang-ujian cetak-amplop papan-nama-meja agenda-surat inventaris-ruangan gambar-ke-teks markdown-ke-word jpg-ke-word word-ke-jpg nomor-halaman-word daftar-isi-word gabung-word foto-ke-excel excel-ke-word word-ke-excel cetak-ktp label-undangan gabung-excel peta-tematik word-ke-ppt ppt-ke-word excel-ke-jpg ppt-ke-jpg excel-ke-vcf vcf-ke-excel kompres-dokumen kertas-bergaris kertas-milimeter-blok kertas-not-balok',
  usaha: 'kasir-gratis modal-hampers kurva-s kelola-kos stok-barang kartu-stempel kartu-garansi kartu-iuran ceklis-kebersihan-toilet ceklis-kebersihan ceklis-kendaraan ceklis-apar label-pengiriman stiker-fragile catatan-pesanan aplikasi-servis aplikasi-laundry aplikasi-rental jadwal-booking upah-tukang simpan-pinjam catatan-ternak-ayam hitung-uang-tunai catatan-utang daftar-belanja jadwal-shift bagi-hasil-usaha jurnal-umum label-harga proposal-usaha absensi-qr buku-tamu nomor-antrian catatan-keuangan template-excel template-keuangan-excel template-stok-barang template-slip-gaji template-absensi template-jadwal-kerja template-rab template-nilai-siswa rumus-excel',
  txt: 'catatan-online emoji kata-kata-hari-ini arti-bahasa-gaul teks-mc teks-pidato susunan-acara kamus-krama kamus-sunda kamus-banjar kamus-bahasa-daerah kamus-minang kamus-batak kamus-bali kamus-madura kamus-aceh kamus-bugis kamus-dayak-ngaju cek-ejaan prompt-chatgpt kumpulan-pantun huruf-aesthetic kaomoji teks-zalgo ascii-art ucapan-tahun-baru ucapan-isra-miraj ucapan-imlek ucapan-ramadan kumpulan-ucapan ucapan-ulang-tahun nama-bayi nama-usaha nama-grup-wa nama-kucing username-keren nama-ff-keren simbol-copy-paste link-wa resolusi-tahun-baru ucapan-pernikahan ucapan-duka-cita ucapan-idul-fitri arab-melayu aksara-jawa aksara-bali aksara-sunda aksara-lontara nama-dalam-bahasa nulis-online daftar-pustaka',
  img: 'hapus-background fotoku ikon-gratis gambar-gratis hapus-objek buka-psd gambar-ke-svg kompres-gambar kompres-foto-200kb kompres-foto-1mb perbesar-ukuran-foto perjelas-foto foto-jadi-kartun crop-foto ubah-ukuran-gambar teks-di-foto gabung-foto edit-foto scan-qr qr-code heic-ke-jpg webp-ke-jpg jpg-ke-png png-ke-jpg jpg-ke-webp konversi-gambar svg-ke-png svg-ke-pdf foto-tanpa-crop twibbon twibbon-tahun-baru twibbon-isra-miraj twibbon-imlek twibbon-ramadan twibbon-idul-fitri twibbon-ulang-tahun twibbon-wisuda twibbon-acara sensor-foto watermark-foto buat-barcode putar-foto crop-foto-bulat tanda-tangan foto-hitam-putih foto-ke-sketsa buat-meme buat-gif cetak-poster-besar cetak-huruf-besar',
  kon: 'edit-video desainku dimensiku tulisan-3d logo-3d ikon-3d buka-file-3d menggambar-online pixel-art perjelas-video teks-berjalan denah-rumah prompt-foto-ai photobooth kartu-ucapan-online template-video desain-gambar rasio-aspek buat-presentasi edit-ppt video-tahun-baru video-ramadan jedag-jedug gabung-video foto-jadi-video video-ulang-tahun undangan-video prompt-video-ai video-promosi video-ucapan intro-video efek-video efek-foto tambah-musik-video ubah-ukuran-video kecepatan-video subtitle-video efek-suara musik-latar pengubah-suara teks-di-video crop-video pecah-video kolase-video watermark-video mp3-ke-mp4 green-screen-video buat-stiker buat-carousel buat-infografis papan-tulis mockup-desain template-dokumen buat-planner kalender-foto kalender-toko kalender-meja kalender-saku wallpaper-kalender thumbnail-youtube buat-quotes buat-poster kartu-ucapan buat-undangan undangan-tahlil undangan-syukuran undangan-aqiqah undangan-khitanan undangan-pengajian undangan-cetak denah-lokasi buat-sertifikat daftar-menu template-story buat-logo kartu-nama buat-spanduk potong-feed susun-feed ukuran-konten hashtag buat-caption buat-bio ide-konten teleprompter balik-video gif-ke-mp4 hapus-noise-suara monetisasi-youtube penghasilan-youtube engagement-rate',
  av: 'radio-online buku-audio pembuat-lagu kompres-video potong-video video-ke-mp3 potong-mp3 gabung-mp3 konversi-mp3 konversi-video-mp4 video-ke-gif hapus-suara-video hapus-vokal transkrip-audio kunci-gitar transpose-chord stem-gitar drum-online piano-online angklung-online gamelan-online kalimba-online cek-bpm-lagu kompres-mp3 rekam-suara rekam-layar rekam-video suara-ke-teks teks-ke-suara',
  sek: 'spmb belajar-koding koding-unplugged kuis-langsung polling-langsung kuis-video layar-kelas kartu-jawaban simulasi-ipa laut-terdalam peta-bintang penulis-rumus belajar-not-balok latihan-tka soal-cerdas-cermat formulir-pendaftaran-siswa buat-kuesioner buat-lkpd buku-nilai jurnal-pkl logbook-magang narasi-rapor-paud pemenggalan-suku-kata jadwal-petugas-upacara kartu-spp kartu-bimbingan-skripsi papan-bintang tulisan-tegak-bersambung label-nama-anak rumus-matematika rumus-fisika rumus-kimia jaring-jaring-bangun-ruang bel-cerdas-cermat buat-flashcard kisi-kisi-soal kata-baku peribahasa majas ungkapan kata-kerja-operasional kosakata-bahasa-arab kosakata-bahasa-jepang kosakata-bahasa-korea kosakata-bahasa-mandarin buat-grafik diagram-lingkaran diagram-batang diagram-garis teks-upacara pembukaan-uud-1945 teks-pancasila ikrar-pelajar-indonesia teks-proklamasi teks-sumpah-pemuda dasadarma-pramuka panca-prasetya-korpri doa-upacara huruf-braille tata-surya negara-di-dunia negara-asean negara-asia negara-eropa negara-afrika negara-amerika negara-oseania latihan-snbt latihan-toefl latihan-tenses kosakata-bahasa-inggris denah-tempat-duduk tabungan-siswa aplikasi-perpustakaan program-semester jurnal-mengajar modul-ajar deskripsi-rapor analisis-butir-soal koreksi-ljk buat-ljk buat-soal hitung-bersusun belajar-membaca-jam tabel-kebenaran belajar-hangul catatan-wali-kelas jurnal-7-kebiasaan sinonim-antonim peta-buta soal-matematika-kelas-1 soal-matematika-kelas-2 soal-matematika-kelas-3 soal-matematika-kelas-4 soal-matematika-kelas-5 soal-matematika-kelas-6 soal-matematika-sd jadwal-pelajaran kalkulator-snbp nilai-akhir irregular-verb game-edukasi-anak belajar-membaca lembar-kerja-anak mewarnai-gambar menebalkan-huruf-hijaiyah belajar-hiragana tabel-perkalian teka-teki-silang cari-kata bel-sekolah jadwal-piket kartu-pelajar sampul-makalah',
  acak: 'roda-undian kata-acak undian-bebek spin-angka kocok-arisan undian-doorprize spin-huruf spin-makanan spin-kelompok spin-hukuman spin-ya-tidak spin-gambar bagan-turnamen formulir-pendaftaran-lomba nomor-dada bagi-kelompok acak-nama angka-acak bingo batu-gunting-kertas pilih-jari sudoku lempar-dadu lempar-koin papan-skor',
  main: 'game-online habiskan-1-triliun lingkaran-sempurna game-pesawat game-retro kuis-pengetahuan-umum parkir-mobil sambung-warna nonogram lima-sejajar halma dam-daman game-sos puzzle-angka menara-hanoi game-mobil-balap billiard game-2-pemain game-matematika tembak-gelembung susun-warna-air adu-penalti hoki-meja game-motor lari-kancil pecah-bata gaple main-dam reversi titik-kotak perang-kapal cari-perbedaan cari-benda cangkulan balap-bebek-matematika pukul-tikus pasangkan-gambar susun-balok ludo solitaire spider-solitaire freecell sambung-kata pencari-kata tebak-kata tebak-emoji tebak-provinsi tebak-bendera tebak-tebakan siapa-mata-mata tebak-di-dahi werewolf truth-or-dare aku-belum-pernah pilih-mana siapa-paling catur gabung-angka game-ular sapu-ranjau congklak tic-tac-toe empat-sejajar memori deep-talk tarik-tambang-matematika tarik-tambang-kuis ular-tangga mancing-kata buat-kuis belajar-mengetik puzzle-foto',
  waktu: 'perencana-mudik surat-masa-depan cari-waktu-kumpul rencana-perjalanan pengingat-dokumen catatan-servis-kendaraan hitung-mundur-ramadhan hitung-mundur-tahun-baru fase-bulan kalender-jawa-2027 kalender-bali-2027 stopwatch timer jam-online hitung-mundur tanggal-hari-ini alarm-online konversi-zona-waktu pomodoro metronom',
  ref: 'shortcut-keyboard alfabet-fonetik daftar-provinsi jarak-antar-kota cuaca-hari-ini gempa-terkini matahari-terbit koordinat-lokasi cek-operator kode-bank plat-nomor kode-telepon layanan-resmi',
  iba: 'doa-harian soal-cerdas-cermat-islam kas-masjid niat-puasa-ramadhan niat-sholat-tarawih niat-zakat-fitrah takbiran-idul-fitri niat-puasa-sunah huruf-hijaiyah tulisan-arab tulisan-arab-bismillah tulisan-arab-assalamualaikum tulisan-arab-insyaallah tulisan-arab-barakallah-fii-umrik tulisan-arab-jazakallah tulisan-arab-innalillahi tulisan-arab-masyaallah tulisan-arab-alhamdulillah tulisan-arab-syafakallah bacaan-sholat dzikir-setelah-sholat dzikir-pagi-petang asmaul-husna tasbih-digital',
  uji: 'tes-kecepatan-internet tes-kebal-tipu tes-otak cek-website-down cermin-online kaca-pembesar cek-imei penghitung-angka tes-buta-warna tes-vokal tes-layar-sentuh layar-putih tes-warna tes-mata cek-ip tes-keyboard tes-mouse tes-cps tes-reaksi tes-layar tes-kamera tes-mikrofon kompas-online',
  dev: 'lab-keamanan lacak-link email-sementara pesan-rahasia python-online sql-online gambar-kode cek-apk diagram-erd cek-link cek-file cek-pesan-penipuan cek-domain cek-sandi-bocor buat-sandi editor-html rapikan-kode gradien-css bayangan-css meta-tag jadwal-cron',
  hit: 'kalkulator-online olahraga-di-rumah masak-dari-bahan bandingkan-harga kebutuhan-plafon kebutuhan-paving kebutuhan-plester kebutuhan-pondasi urugan-tanah kebutuhan-lampu potong-besi-kayu potong-triplek potong-kertas volume-tandon kapasitas-genset ukuran-tv berat-volumetrik kalkulator-komisi tebal-punggung-buku penyimpanan-cctv waktu-unduh kuota-internet pakan-ikan analisa-usaha-tani olah-data-skripsi kalkulator-fisika uji-normalitas uji-t regresi-berganda uji-n-gain uji-anova uji-korelasi uji-chi-square distribusi-frekuensi laba-rugi pph-final-umkm cek-kolesterol cek-asam-urat mcb-dan-kabel kode-ban ukuran-celana ukuran-baju ukuran-bra kalkulator-tangga langkah-ke-km dana-pendidikan dana-pensiun kebutuhan-wallpaper ukuran-helm konversi-takaran skala-resep shio-2027 kalori-makanan kalkulator-haid pelunasan-utang kalkulator-inflasi kalkulator-roas kalkulator-cc-motor jangka-sorong mikrometer-sekrup kalkulator-molaritas numerologi kalkulator-right-issue kalkulator-ilmiah hitung-umur kalkulator-persen kalkulator-diskon kurs-dollar selisih-tanggal kalkulator-jam split-bill kalkulator-bmi kalkulator-cicilan simulasi-kredit-motor simulasi-kredit-mobil simulasi-kur kalkulator-token-listrik kalkulator-weton hitung-selamatan status-gizi-anak jadwal-imunisasi hari-perkiraan-lahir kalkulator-masa-subur kalkulator-ppn kalkulator-harga-jual hpp-makanan biaya-admin-marketplace kalkulator-emas tabel-periodik kalkulator-turunan kalkulator-integral grafik-fungsi rumus-slovin uji-validitas tabel-statistik kebutuhan-pk-ac biaya-listrik-alat kalkulator-bensin kalkulator-panel-surya kalkulator-aki kebutuhan-gorden kalkulator-berat-sapi kalkulator-panen-padi jarak-tanam kalkulator-tetesan-infus',
};
for (const [k, d] of Object.entries(URUT)) {
  const u = d.split(' '), n = (t) => { const i = u.indexOf(t.id); return i < 0 ? 999 : i; };
  const isi = ALAT.filter((t) => t.cat === k).map((t, i) => [n(t), i, t]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
  let j = 0; for (let i = 0; i < ALAT.length; i++) if (ALAT[i].cat === k) ALAT[i] = isi[j++];
}
const idSudah = new Set();
for (const t of ALAT) {
  if (idSudah.has(t.id)) throw new Error('id ganda: ' + t.id);
  idSudah.add(t.id);
  if (!KATEGORI.some((c) => c[0] === t.cat)) throw new Error('kategori tidak dikenal: ' + t.id);
  for (const k of ['name', 'short', 'title', 'desc']) if (!t[k]) throw new Error(`${t.id} belum punya ${k}`);
  if (t.title.length > 68) console.warn('judul panjang', t.id, t.title.length);
  if (t.desc.length > 170) console.warn('deskripsi panjang', t.id, t.desc.length);
}
const belum = new Set(); // alat yang disebut tetapi belum dibuat
const cari = (id) => { const t = ALAT.find((x) => x.id === id); if (!t) throw new Error('alat tidak ada: ' + id); return t; };

function ikon(t) {
  if (!t.ikonSvg) {
    const s = fs.readFileSync(path.join(LUCIDE, 'icons', t.ikon + '.svg'), 'utf8');
    t.ikonSvg = s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').replace(/\s*\n\s*/g, '').trim();
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${t.ikonSvg}</svg>`;
}
const ubin = (t, kelas = '') => `<span class="ticon cat-${t.cat}${kelas}">${ikon(t)}</span>`;
const url = (t) => t.id + '.html';

fs.writeFileSync(path.join(ROOT, 'assets/nav.js'), '/* Daftar alat untuk menu samping, dibuat build.mjs. */\nwindow.AlatkuNav=' + JSON.stringify(Object.fromEntries(KATEGORI.map(([id]) => [id, ALAT.filter((t) => t.cat === id && !t.sembunyi).map((t) => [t.id, t.name, t.kata || ''])]))) + ';\n');
// ---------- kerangka ----------
const RUMAH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg>';
function rel(aktif) {
  const kat = aktif && aktif.cat;
  return `<nav class="rail" id="rail" aria-label="Semua alat" data-nav="assets/nav.js?v=${v('nav.js')}">
  <div class="rail-head"><b>Semua alat</b><button type="button" class="rail-close" data-close-nav aria-label="Tutup daftar alat">×</button></div>
  <div class="rail-cari"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="rail-cari" data-cari="assets/cari.js?v=${v('cari.js')}" placeholder="Cari alat" aria-label="Cari alat" autocomplete="off"></div>
  <a class="navlink navhome" href="./"${aktif ? '' : ' aria-current="page"'}><span class="ticon cat-home">${RUMAH}</span><span>Beranda</span></a>
${KATEGORI.map(([id, nama]) => {
    const ts = ALAT.filter((t) => t.cat === id && !t.sembunyi);
    if (!ts.length) return '';
    // hanya kelompok alat yang sedang dibuka ditulis lengkap; kelompok lain diisi core.js dari nav.js saat dibuka atau dicari
    return `  <details class="rail-grup cat-g-${id}" data-kat="${id}"${id === kat ? ' open' : ''}><summary>${e(nama)}<small>${ts.length}</small></summary>${id === kat ? ts.map((t) => `<a href="${url(t)}"${t.id === aktif.id ? ' aria-current="page"' : ''}>${e(t.name)}</a>`).join('') : `<a href="./#${id}" data-semua>Semua alat ${e(nama)}</a>`}</details>`;
  }).filter(Boolean).join('\n')}
  <p class="rail-kosong" hidden>Tidak ada alat yang cocok.</p>
</nav>`;
}

const FOOT = `<footer class="foot">
  <p class="privacy-note"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 4v5c0 4-3 7-7 9-4-2-7-5-7-9V7l7-4z"/><path d="M9 12l2 2 4-4"/></svg><span>File dan isianmu diolah di perangkatmu sendiri, tidak diunggah ke server. Alat yang butuh internet, seperti kurs dan tes kecepatan, memberi tahu di halamannya.</span></p>
  <nav class="foot-links" aria-label="Tautan situs"><a href="./">Beranda</a><a href="tentang.html">Tentang</a><a href="kebijakan-privasi.html">Kebijakan Privasi</a><a href="/siapcpns/">Latihan CPNS</a><a href="/hitungku/">Kalkulator gaji &amp; pajak</a><a href="/cvku/">Buat CV</a><a href="/pasfotoku/">Ganti latar pas foto</a><a href="/suratku/">Surat &amp; kuitansi</a><a href="/psikotesku/">Latihan psikotes</a><a href="/tanahku/">Hitung luas tanah</a><a href="/pangkatku/">Angka kredit &amp; pangkat PNS</a><a href="/bendaharaku/">Pajak bendahara</a><a href="https://github.com/Rahmat24434/alatku" rel="noopener">Kode sumber</a><a class="donate" data-donate hidden href="#">Dukung Alatku</a></nav>
  <p class="copy">© 2026 Alatku, bagian dari <a href="https://urusanku.id/">Urusanku</a>. <span style="white-space:nowrap">Created by Rahmat Ridhatullah</span></p>
</footer>`;

// Desainku dan Editor Video tampil sebagai aplikasi sendiri: ikon tab, pemasangan di HP, dan gambar pratinjau tautan.
const APL = {
  desainku: { ikon: 'ikon-desainku', manifes: 'desainku.webmanifest', nama: 'Desainku', warna: '#ff6a3d', latar: '#ff8152', isi: 'Studio desain grafis: presentasi, poster, undangan, feed, dokumen, dan papan tulis.' },
  'edit-video': { ikon: 'ikon-video', manifes: 'editor-video.webmanifest', nama: 'Editor Video', warna: '#12152b', latar: '#12152b', isi: 'Potong, gabung, beri teks, musik, dan efek pada video langsung di browser.' },
  'radio-online': { ikon: 'ikon-radio', manifes: 'radio.webmanifest', nama: 'Radio Online', warna: '#d8391f', latar: '#2a1712', isi: 'Radio Indonesia dan dunia: berita, dangdut, islami, rohani, pop, dan tembang kenangan.' },
  dimensiku: { ikon: 'ikon-dimensiku', manifes: 'dimensiku.webmanifest', nama: 'Dimensiku', warna: '#0b8fa3', latar: '#e8edf2', isi: 'Studio 3D: model, tulisan, logo, bahan, animasi, gambar, video, GLB, dan STL.' },
  fotoku: { ikon: 'ikon-fotoku', manifes: 'fotoku.webmanifest', nama: 'Fotoku', warna: '#2b2b2b', latar: '#2b2b2b', isi: 'Editor foto berlapis: topeng, kurva, penghilang noda, filter, efek teks, dan berkas PSD.' },
};
const OG_SENDIRI = { 'laut-terdalam': 'og-laut.jpg', 'tes-otak': 'og-otak.jpg', 'habiskan-1-triliun': 'og-triliun.jpg', 'olahraga-di-rumah': 'og-olahraga.jpg', 'surat-masa-depan': 'og-surat.jpg', 'perencana-mudik': 'og-mudik.jpg', 'modal-hampers': 'og-hampers.jpg', spmb: 'og-spmb.jpg', 'tes-kebal-tipu': 'og-tipu.jpg', 'darurat-digital': 'og-darurat.jpg', 'pertolongan-pertama': 'og-p3k.jpg', 'isi-spt-coretax': 'og-spt.jpg', 'jadwal-kuliah-beasiswa': 'og-kuliah.jpg', 'panitia-kurban': 'og-kurban.jpg', 'tidur-cepat': 'og-tidur.jpg', 'rencana-kebun': 'og-kebun.jpg', 'resep-viral': 'og-resep.jpg', 'kuis-iseng': 'og-kuis.jpg', 'kucing-oren': 'og-oren.jpg', 'kenapa-aku-jomblo': 'og-jomblo.jpg' }; // dibuat _src/gambar-bagikan2.cjs
const gambarBagikan = (t) => (t && OG_SENDIRI[t.id] ? OG_SENDIRI[t.id] : t && (t.js || []).includes('desain.js') ? 'og-desain.jpg' : t && (t.js || []).includes('t-fotoku.js') ? 'og-foto.jpg' : t && (t.js || []).includes('t-dimensiku.js') ? 'og-3d.jpg' : t && t.id === 'radio-online' ? 'og-radio.jpg' : t && t.cat === 'kon' && /video|jedag/.test(t.id || '') ? 'og-video.jpg' : 'og.png');

function halaman({ judul, desc, kanonik, isi, js = [], malas = [], aktif, ld = [], kepala = '', robots = '' }) {
  const apl = APL[aktif && aktif.id];
  const V = v('core.js');
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(judul)}</title>
<meta name="description" content="${e(desc)}">
${robots}${kanonik ? `<link rel="canonical" href="${kanonik}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Alatku">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="${e(judul)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${kanonik}">
<meta property="og:image" content="${DASAR}assets/${gambarBagikan(aktif)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
` : ''}${ld.map((x) => `<script type="application/ld+json">${typeof x === 'string' ? x : JSON.stringify(x)}</script>\n`).join('')}<meta name="author" content="Rahmat Ridhatullah">
<meta name="theme-color" content="#2f6fe0">
<link rel="icon" href="assets/${apl ? apl.ikon : 'favicon'}.svg" type="image/svg+xml">
<link rel="preload" href="assets/hanken-grotesk-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css?v=${v('style.css')}">${((aktif && aktif.css) || []).map((f) => `\n<link rel="stylesheet" href="assets/${f}?v=${v(f)}">`).join('')}
${kepala}<link rel="manifest" href="${apl ? apl.manifes : 'manifest.webmanifest'}">
<link rel="apple-touch-icon" href="assets/${apl ? apl.ikon + '-180' : 'icon-180'}.png">
<meta name="apple-mobile-web-app-title" content="${apl ? apl.nama : 'Alatku'}">
</head>
<body class="mode-site">
<a class="skip" href="#main">Langsung ke isi</a>
<header class="topbar">
  <a class="brand" href="./" data-nav-home>
    <span class="brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6 3 3 6-6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.4-.6-.6-2.4z"/></svg></span>
    <span class="brand-text"><b>Alatku</b><small>${ALAT.filter((t) => !t.sembunyi).length} alat online gratis, langsung di browser</small></span>
  </a>
  <a class="tag" href="https://urusanku.id/">Bagian dari Urusanku</a>
  <button type="button" class="nav-toggle" aria-controls="rail" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Semua alat</span></button>
</header>
<div class="shell">
${rel(aktif)}
<main id="main" class="stage">
${isi}
</main>
</div>
${FOOT}
<div class="scrim" data-close-nav hidden></div>
<div class="toast" role="status" aria-live="polite"></div>
<script>window.ALATKU_MODE="site";window.ALATKU_ASSETS="assets/";window.ALATKU_V="${V}";${malas.length ? `window.ALATKU_S=${JSON.stringify(Object.fromEntries(malas.map((f) => [f, v(f)])))};` : ''}</script>
<script src="assets/config.js?v=${v('config.js')}"></script>
<script src="assets/core.js?v=${V}"></script>
${js.map((f) => `<script src="assets/${f}?v=${v(f)}"></script>\n`).join('')}<script>Alatku.boot();</script>
<script>if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}</script>
</body>
</html>
`;
}

// ---------- halaman alat ----------
function terkait(t) {
  const lain = ALAT.filter((x) => x.cat === t.cat && x.id !== t.id && !x.sembunyi);
  const i = lain.findIndex((x) => ALAT.indexOf(x) > ALAT.indexOf(t));
  const urut = [...lain.slice(Math.max(0, i)), ...lain.slice(0, Math.max(0, i))];
  const pilih = [...new Set([...(t.terkait || []).filter((id) => ALAT.some((x) => x.id === id) || void belum.add(id)).map(cari), ...urut])].filter((x) => x.id !== t.id).slice(0, 10);
  if (!pilih.length) return '';
  return `<section class="related"><h2>Alat lain yang sering dipakai bersama</h2><div class="rel-list">${pilih.map((x) => `<a class="rel-link" href="${url(x)}">${ubin(x)}<span>${e(x.name)}</span></a>`).join('')}</div></section>`;
}
const PESAN = `<div class="progress" data-progress hidden><div class="bar"><i></i></div><span></span></div>
<p class="msg" data-msg role="status" aria-live="polite" hidden></p>
<div class="result" data-out hidden></div>`;

function isiAlat(t) {
  const kat = KATEGORI.find((c) => c[0] === t.cat);
  const remah = `<nav class="crumbs" aria-label="Lokasi"><a href="./">Beranda</a><span aria-hidden="true">/</span><a href="./#${t.cat}">${e(kat[1])}</a></nav>`;
  if (t.lama) return `<article class="view" data-view="${t.id}">${remah}\n${t.isi}\n${terkait(t)}</article>`;
  let badan = t.panel || '';
  if (t.kalk) {
    const spec = K._kalk && K._kalk[t.kalk];
    if (!spec) throw new Error('kalkulator belum didaftarkan: ' + t.kalk);
    badan = K.kalkHtml(t.kalk, spec);
  }
  const tool = t.kalk || t.tool || t.id;
  const how = t.how ? `<div><h2>${e(t.howJudul || 'Cara memakai')}</h2><ol class="how">${t.how.map((x) => `<li>${x}</li>`).join('')}</ol></div>` : '';
  const faq = t.faq ? `<div><h2>Pertanyaan umum</h2><dl class="faq">${t.faq.map(([q, a]) => `<dt>${e(q)}</dt><dd>${a}</dd>`).join('')}</dl></div>` : '';
  const sumber = t.sumber ? `<p class="sumber">Sumber: ${t.sumber.map(([l, u]) => (u ? `<a href="${u}" rel="noopener">${e(l)}</a>` : e(l))).join(', ')}.</p>` : '';
  const kepalaPanel = t.kepalaSendiri || `<header class="panel-head">${ubin(t)}<div><h1>${e(t.h1 || t.name)}</h1><p>${t.intro || e(t.short)}</p></div></header>`;
  return `<article class="view" data-view="${t.id}">${remah}
<section class="panel${t.kepalaSendiri ? ' panel-luas' : ''}" data-tool="${tool}"${t.atur ? ` data-atur="${e(JSON.stringify(t.atur))}"` : ''}>
  ${kepalaPanel}
  <div class="panel-body">
${badan.replace('{{PESAN}}', PESAN)}</div>
</section>
<div class="ad-slot" data-ad hidden></div>
${t.isi ? `<section class="prose isi">${t.isi}${sumber}</section>\n` : ''}${how || faq ? `<section class="guide">\n  ${how}\n  ${faq}\n</section>\n` : ''}${!t.isi && sumber ? sumber : ''}${terkait(t)}</article>`;
}

function ldAlat(t) {
  const kat = KATEGORI.find((c) => c[0] === t.cat);
  return [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: `${t.name} | Alatku`, url: DASAR + url(t), description: t.desc, applicationCategory: ['av', 'img', 'kon'].includes(t.cat) ? 'MultimediaApplication' : 'UtilitiesApplication', operatingSystem: 'Web', inLanguage: 'id', offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Alatku', DASAR], [kat[1], DASAR + '#' + t.cat], [t.name, DASAR + url(t)]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ];
}

const adaHal = (f) => ALAT.some((t) => url(t) === f) || ['tentang.html', 'kebijakan-privasi.html', '404.html'].includes(f);
const tulis = (f, s) => fs.writeFileSync(path.join(ROOT, f), !f.endsWith('.html') ? s : s.replace(/<a href="([a-z0-9-]+\.html)">([^<]*)<\/a>/g, (m, u, t) => (adaHal(u) ? m : (belum.add(u), t))));
const SYARAT = { 'k-kalkulus.js': ['k-aljabar.js'] }; // berkas yang harus dimuat lebih dulu
const jsAlat = (t) => [...new Set([...(t.kalk ? ['kalk.js', ...(SYARAT[berkasKalk[t.kalk]] || []), berkasKalk[t.kalk]] : []), ...(t.js || [])])];
for (const t of ALAT) tulis(url(t), halaman({ judul: /\| Alatku$/.test(t.title) ? t.title : `${t.title} | Alatku`, desc: t.desc, kanonik: DASAR + url(t), isi: isiAlat(t), js: jsAlat(t), malas: t.malas || [], aktif: t, ld: ldAlat(t) }));

for (const [id, a] of Object.entries(APL)) {
  const g = (f, s, purpose) => ({ src: `assets/${a.ikon}-${f}.png`, sizes: s, type: 'image/png', purpose });
  tulis(a.manifes, JSON.stringify({ id: `/alatku/${id}.html`, name: a.nama, short_name: a.nama, description: a.isi, lang: 'id', start_url: `${id}.html`, scope: './', display: 'standalone', background_color: a.latar, theme_color: a.warna, icons: [g('192', '192x192', 'any'), g('512', '512x512', 'any'), g('maskable-512', '512x512', 'maskable')] }, null, 2) + '\n');
}

// ---------- beranda ----------
const tampak = ALAT.filter((t) => !t.sembunyi);
const adaAv = tampak.some((t) => t.cat === 'av'), adaWord = tampak.some((t) => t.id === 'word-ke-pdf');
const POPULER = ['word-ke-pdf', 'kompres-pdf', 'edit-video', 'desainku', 'perjelas-video', 'hitung-mundur-tahun-baru', 'hitung-mundur-ramadhan', 'perencana-mudik', 'spmb', 'tes-kebal-tipu', 'isi-spt-coretax', 'jadwal-kuliah-beasiswa', 'pertolongan-pertama', 'darurat-digital', 'tidur-cepat', 'resep-viral', 'kuis-iseng', 'rencana-kebun', 'modal-hampers', 'undian-bebek', 'roda-undian', 'kartu-ucapan-online', 'jpg-ke-word', 'photobooth', 'template-excel', 'kasir-gratis', 'buat-presentasi', 'edit-ppt', 'hapus-background', 'kurs-dollar', 'huruf-aesthetic', 'gambar-ke-teks', 'edit-pdf', 'perjelas-foto', 'hapus-objek', 'buat-stiker', 'game-online', 'game-mobil-balap', 'game-2-pemain', 'game-matematika', 'mewarnai-gambar', 'lembar-kerja-anak', 'tebak-kata', 'cek-ejaan', 'kalkulator-snbp', 'foto-jadi-kartun', 'catatan-online', 'kompres-video', 'roda-undian'].filter((id) => tampak.some((t) => t.id === id));
const kartu = (t) => `<a class="tool-card" href="${url(t)}" data-search="${e([t.name, t.short, t.kata || '', t.id.replace(/-/g, ' ')].join(' ').toLowerCase())}">
  ${ubin(t)}<span class="tc-text"><b>${e(t.name)}</b><span>${e(t.short)}</span></span>
</a>`;
const LUAR = `<section class="cat-block" data-cat-block>
  <h2>Aplikasi lain dari Urusanku <small>Situs gratis dari pembuat yang sama</small></h2>
  <div class="tool-grid">${[['/hitungku/', 'Hitungku', 'PPh 21, THR, gaji PNS, KPR, zakat, dan imsakiyah.', 'gaji pajak thr zakat kpr pensiun'], ['/suratku/', 'Suratku', 'Surat izin, surat kuasa, kuitansi, dan kalender 2027.', 'surat kuitansi nota kalender'], ['/siapcpns/', 'SiapCPNS', 'Simulasi CAT SKD dan latihan TWK, TIU, TKP.', 'cpns skd cat'], ['/pasfotoku/', 'PasFotoku', 'Ganti latar pas foto merah, biru, atau putih.', 'pas foto latar merah biru'], ['/cvku/', 'CVku', 'CV ramah ATS dan surat lamaran kerja.', 'cv lamaran kerja'], ['/psikotesku/', 'Psikotesku', 'Latihan Kraepelin, Pauli, dan psikotes kerja.', 'psikotes kraepelin pauli']].map(([u, n, s, k]) => `<a class="tool-card" href="${u}" data-search="${e([n, s, k].join(' ').toLowerCase())}">
  <span class="ticon cat-home"><img src="${u}assets/${u === '/hitungku/' ? '' : 'img/'}favicon.svg" alt="" width="24" height="24" loading="lazy"></span><span class="tc-text"><b>${n}</b><span>${s}</span></span>
</a>`).join('')}</div>
</section>`;
const beranda = `<div class="view" data-view="beranda"><section class="hero">
  <h1>${tampak.length} alat online gratis untuk pekerjaan sehari-hari</h1>
  <p>${adaAv ? 'Kompres dan ubah PDF, edit foto dan video, desain poster, potong lagu, hitung tagihan, sampai spin undian.' : 'Kompres dan edit PDF, hapus latar foto, scan dokumen, hitung tagihan, sampai spin undian.'} File yang kamu pilih diolah di perangkatmu sendiri, tidak diunggah ke server.</p>
  <div class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="tool-search" placeholder="Cari alat, misalnya: ${adaWord ? 'word ke pdf' : 'kompres foto'}" aria-label="Cari alat" autocomplete="off"></div>
  <ul class="cepat" aria-label="Sering dicari">${POPULER.map((id) => `<li><a href="${id}.html">${e(cari(id).name)}</a></li>`).join('')}</ul>
</section>
<nav class="lompat-kat" aria-label="Kategori alat">${KATEGORI.map(([id, n]) => (tampak.some((t) => t.cat === id) ? `<a href="#${id}" class="cat-${id}">${e(n)}</a>` : '')).join('')}</nav>
${KATEGORI.map(([id, n, b]) => { const ts = tampak.filter((t) => t.cat === id); return ts.length ? `<section class="cat-block" data-cat-block id="${id}">
  <h2>${e(n)} <small>${e(b)}</small></h2>
  <div class="tool-grid">${ts.map(kartu).join('')}</div>
</section>` : ''; }).filter(Boolean).join('\n')}
<div class="ad-slot" data-ad hidden></div>
${LUAR}
<p class="noresult" data-noresult hidden>Belum ada alat yang cocok. Coba kata lain, atau minta dibuatkan lewat tombol komentar di bawah.</p>
</div>`;
tulis('index.html', halaman({ judul: `Alatku: ${tampak.length} Alat Online Gratis untuk PDF, Foto, ${adaAv ? 'Video, ' : ''}dan Hitungan`, desc: `${tampak.length} alat online gratis berbahasa Indonesia: kompres PDF, ${adaWord ? 'Word ke PDF' : 'edit PDF'}, hapus background, ${adaAv ? 'edit video, desain gambar' : 'scan dokumen'}, kurs dolar, spin undian, dan banyak lagi. Tanpa daftar.`, kanonik: DASAR, isi: beranda, aktif: null,
  ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Alatku', url: DASAR, inLanguage: 'id', creator: { '@type': 'Person', name: 'Rahmat Ridhatullah' } }, { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: tampak.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: DASAR + url(t) })) }] }));

// ---------- halaman yang dibuka penerima web ucapan (isinya di belakang tanda #) ----------
tulis('untukmu.html', `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ada ucapan untukmu</title>
<meta name="robots" content="noindex">
<meta property="og:title" content="Ada ucapan untukmu">
<meta property="og:description" content="Ketuk untuk membukanya. Nyalakan suaranya, ya.">
<meta property="og:image" content="${DASAR}assets/og-ucapan.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#171048">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<style>html,body{margin:0;height:100%;background:#171048;overscroll-behavior:none}#p{position:fixed;inset:0}.kosong{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;color:#fff;font:18px/1.5 system-ui,sans-serif}.kosong a{background:#ffd166;color:#2b1636;font-weight:700;text-decoration:none;padding:.7em 1.5em;border-radius:99px}</style>
</head>
<body>
<div id="p"><noscript><div class="kosong"><p>Nyalakan JavaScript di browsermu untuk membuka ucapan ini.</p></div></noscript></div>
<script src="assets/kejutan.js?v=${v('kejutan.js')}"></script>
<script>(function(){var p=document.getElementById('p'),d=Kejutan.baca(location.hash);if(d){if(d.untuk)document.title='Untuk '+d.untuk;document.querySelector('meta[name=theme-color]').content=Kejutan.TEMA[d.tema].w[0];Kejutan.buka(p,d,{})}else{p.innerHTML='<div class="kosong"><p>Tautan ucapan ini tidak lengkap. Minta pengirimnya menyalin ulang, atau buat ucapanmu sendiri.</p><a href="kartu-ucapan-online.html">Buat ucapan</a></div>'}addEventListener('hashchange',function(){location.reload()});try{if(d&&location.hostname==='urusanku.id'&&localStorage.getItem('skipgc')!=='t')new Image().src='https://rahmat24434.goatcounter.com/count?p=%2Falatku%2Funtukmu.html&t=Ucapan%20dibuka&rnd='+Math.random().toString(36).slice(2)}catch(e){}})()</script>
</body>
</html>
`);

// ---------- halaman yang dibuka peserta kuis (isinya di belakang tanda #) ----------
tulis('kuis.html', `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Kuis</title>
<meta name="robots" content="noindex">
<meta property="og:title" content="Ada kuis untukmu">
<meta property="og:description" content="Buka tautannya, isi nama, lalu kerjakan.">
<meta property="og:image" content="${DASAR}assets/og-kuis.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1e2a5a">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/style.css?v=${v('style.css')}">
<style>html,body{margin:0;min-height:100%;background:#1e2a5a}.kosong{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;color:#fff;font-size:18px}.kosong a{background:#ffd166;color:#1e2a5a;font-weight:700;text-decoration:none;padding:.7em 1.5em;border-radius:99px}</style>
</head>
<body>
<noscript><div class="kosong"><p>Nyalakan JavaScript di browsermu untuk membuka kuis ini.</p></div></noscript>
<script>window.Alatku={$$:function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},h:function(t,a,k){var e=document.createElement(t);Object.keys(a||{}).forEach(function(n){var v=a[n];if(v==null||v===false)return;if(n==='text')e.textContent=v;else if(n==='html')e.innerHTML=v;else if(n==='class')e.className=v;else if(n.slice(0,2)==='on'&&typeof v==='function')e.addEventListener(n.slice(2),v);else e.setAttribute(n,v===true?'':v)});(k||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}}</script>
<script src="assets/main-inti.js?v=${v('main-inti.js')}"></script>
<script src="assets/t-main-kuis.js?v=${v('t-main-kuis.js')}"></script>
<script>Alatku.main.kuis.baca(location.hash).then(function(k){if(k){document.title=k.judul||'Kuis';Alatku.main.kuis.main(k,{polos:true})}else{var d=document.createElement('div');d.className='kosong';d.innerHTML='<p>Tautan kuis ini tidak lengkap. Minta pembuatnya menyalin ulang tautannya.</p><a href="buat-kuis.html">Buat kuis sendiri</a>';document.body.appendChild(d)}try{if(k&&location.hostname==='urusanku.id'&&localStorage.getItem('skipgc')!=='t')new Image().src='https://rahmat24434.goatcounter.com/count?p=%2Falatku%2Fkuis.html&t=Kuis%20dibuka&rnd='+Math.random().toString(36).slice(2)}catch(e){}});addEventListener('hashchange',function(){location.reload()})</script>
</body>
</html>
`);

// ---------- halaman teks ----------
const teks = fs.existsSync(path.join(SRC, 'teks.mjs')) ? (await import('./teks.mjs')).default : {};
for (const id of ['tentang', 'kebijakan-privasi']) {
  const t = { ...lama[id], ...(teks[id] || {}) };
  tulis(id + '.html', halaman({ judul: t.title, desc: t.desc, kanonik: DASAR + id + '.html', isi: t.isi, aktif: { id, cat: '' } }));
}

// ---------- peta situs ----------
const tglLama = {};
for (const m of (fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? baca('sitemap.xml') : '').matchAll(/<loc>[^<]*\/alatku\/([^<]*)<\/loc><lastmod>([^<]+)/g)) tglLama[m[1]] = m[2];
const sidikFile = path.join(SRC, 'sidik.json');
const sidikLama = fs.existsSync(sidikFile) ? JSON.parse(fs.readFileSync(sidikFile, 'utf8')) : {};
const sidikBaru = {};
const daftar = ['', ...ALAT.map(url), 'tentang.html', 'kebijakan-privasi.html'];
const baris = daftar.map((u) => {
  const s = baca(u || 'index.html');
  const inti = s.slice(s.indexOf('<main'), s.indexOf('</main>')).replace(/<section class="related">[\s\S]*?<\/section>/, '');
  const h = crypto.createHash('sha1').update(inti).digest('hex').slice(0, 10);
  const lm = sidikLama[u] && sidikLama[u][0] === h ? sidikLama[u][1] : (!sidikLama[u] && tglLama[u] && ALAT.find((t) => url(t) === u && t.lama) ? tglLama[u] : hariIni);
  sidikBaru[u] = [h, lm];
  return `  <url><loc>${DASAR}${u}</loc><lastmod>${lm}</lastmod></url>`;
});
fs.writeFileSync(sidikFile, JSON.stringify(sidikBaru, null, 0));
tulis('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${baris.join('\n')}\n</urlset>\n`);

// ---------- README ----------
tulis('README.md', `# Alatku\n\n${tampak.length} alat online gratis berbahasa Indonesia, bagian dari [Urusanku](https://urusanku.id/). Created by Rahmat Ridhatullah.\n\nBuka: ${DASAR}\n\nFile dan isian diolah di perangkat pengguna. Halaman dibangun dari \`_src/\` dengan \`node _src/build.mjs\`.\n\n${KATEGORI.map(([id, n]) => { const ts = tampak.filter((t) => t.cat === id); return ts.length ? `**${n}**\n\n${ts.map((t) => `- [${t.name}](${DASAR}${url(t)}): ${t.short}`).join('\n')}` : ''; }).filter(Boolean).join('\n\n')}\n`);
console.log(`${ALAT.length} alat (${tampak.length} tampil), ${daftar.length} URL di peta situs`);
if (belum.size) console.log('disebut tetapi belum ada:', [...belum].join(', '));
