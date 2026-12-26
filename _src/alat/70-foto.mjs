// Halaman alat foto dan gambar.
import fs from 'node:fs';
import { e, DROP, F, PILIH, fPilih, fGeser, fIsi, CHIPS, fSeg, fWarna, CEK, LARI, STAGE, FMT, tArah, fHuruf, AKSI, PANEL_TEKS, PANEL_OBJEK, TAMBAH, TAMBAH_BERKAS, I, HURUF_OPSI } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}';
const RASIO = (daftar, awal) => `<div class="chips" data-rasio>${daftar.map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${v === awal}">${n}</button>`).join('')}</div>`;
const PRIV = ['Apakah fotoku diunggah?', 'Tidak. Foto dibuka dan diolah di browser perangkatmu sendiri, lalu hasilnya langsung diunduh dari sana.'];
const lama = JSON.parse(fs.readFileSync(new URL('../lama.json', import.meta.url), 'utf8'));
const panelLama = (id) => { const s = lama[id].isi, a = s.indexOf('<div class="panel-body">') + 24, b = s.indexOf('</section>', a); return s.slice(a, b).replace(/<\/div>\s*$/, '').trim(); };
const FILTER = [['asli', 'Asli'], ['cerah', 'Cerah'], ['hd', 'Jernih'], ['hangat', 'Hangat'], ['dingin', 'Dingin'], ['hp', 'Hitam putih'], ['noir', 'Noir'], ['lawas', 'Lawas'], ['sepia', 'Sepia'], ['pudar', 'Pudar'], ['dramatis', 'Dramatis'], ['pop', 'Pop']];
const SETEL = [['terang', 'Kecerahan'], ['kontras', 'Kontras'], ['bayangan', 'Area gelap'], ['sorotan', 'Area terang'], ['warna', 'Kepekatan warna'], ['hangat', 'Suhu warna'], ['tajam', 'Ketajaman'], ['pudar', 'Pudar'], ['vinyet', 'Tepi gelap']];
const panelEdit = (id) => `${DROP(id)}
<div data-kerja hidden>${STAGE('Foto yang sedang diedit').replace('class="bidang"','class="bidang lengket"')}
<div class="filter-pilih" data-filter>${FILTER.map(([v, n]) => `<button type="button" data-v="${v}"><canvas width="74" height="74" aria-hidden="true"></canvas>${n}</button>`).join('')}</div>
<div class="opts">${SETEL.map(([k, n]) => fGeser(id, k, n, -100, 100, 0)).join('')}${FMT(id)}</div>
<div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-banding>Tahan untuk melihat aslinya</button><button type="button" class="btn btn-ghost btn-sm" data-reset>Kembalikan semua</button></div></div>
${LARI('Simpan foto')}${P}`;
const panelCrop = (id, bulat) => `${DROP(id)}
<div data-kerja hidden>${bulat ? '' : `<div><span class="label">Perbandingan</span>${RASIO([['bebas', 'Bebas'], ['1:1', '1:1'], ['4:5', '4:5'], ['3:4', '3:4'], ['2:3', '2:3'], ['9:16', '9:16'], ['16:9', '16:9'], ['3:2', '3:2'], ['4:3', '4:3']], 'bebas')}</div>`}
${STAGE('Bidang potong')}
<div class="tbtns">${tArah('kiri', 'Putar kiri')}${tArah('kanan', 'Putar kanan')}${tArah('h', 'Cermin')}${tArah('v', 'Balik atas bawah')}<button type="button" class="btn btn-ghost btn-sm" data-arah="reset">Ulang</button></div>
<div class="opts">${fGeser(id, 'miring', 'Luruskan', -20, 20, 0, 0.5)}${bulat ? fGeser(id, 'tepi', 'Tebal garis tepi', 0, 10, 0, 0.5) + fWarna('tepi', 'Warna garis tepi') : `${fIsi(id, 'w', 'Lebar hasil (px)', '', { tipe: 'number', min: 1 })}${fIsi(id, 'h', 'Tinggi hasil (px)', '', { tipe: 'number', min: 1 })}${FMT(id)}`}</div></div>
${LARI(bulat ? 'Potong bulat' : 'Potong foto')}${P}`;
const panelFormat = (id, { ket, mutu = true, latar = false, accept }) => `${DROP(id, { judul: 'Pilih gambar (bisa banyak)', ket, accept, banyak: true })}
<div class="opts">${mutu ? fGeser(id, 'mutu', 'Kualitas', 40, 100, 90, 5) : ''}${fPilih(id, 'sisi', 'Ukuran maksimal', [[0, 'Ukuran asli'], [3000, 'Sisi terpanjang 3000 px'], [1920, 'Sisi terpanjang 1920 px'], [1280, 'Sisi terpanjang 1280 px'], [800, 'Sisi terpanjang 800 px']], 0)}${latar ? fWarna('latar', 'Warna pengganti bagian transparan', { pilihan: ['#ffffff', '#000000'] }) : ''}</div>
${LARI('Ubah sekarang')}${P}`;
const UKFOTO = [['2R', 6, 9], ['3R', 8.9, 12.7], ['4R', 10.2, 15.2], ['5R', 12.7, 17.8], ['6R', 15.2, 20.3], ['8R', 20.3, 25.4], ['8R plus', 20.3, 30.5], ['10R', 25.4, 30.5], ['10R plus', 25.4, 38.1], ['12R', 30.5, 40.6], ['12R plus', 30.5, 45.7], ['16R', 40.6, 50.8], ['20R', 50.8, 60.9], ['24R', 60.9, 80]];
const n1 = (x) => String(x).replace('.', ',');

export default [
  {
    id: 'hapus-background', cat: 'img', ikon: 'scissors', name: 'Hapus Background Foto', short: 'Latar foto jadi transparan, putih, atau diganti gambar lain.', kata: 'remove bg background remover hapus latar belakang foto transparan png potong objek produk shopee ganti background',
    title: 'Hapus Background Foto Otomatis, Gratis, Tanpa Batas', desc: 'Hapus latar belakang foto orang, produk, hewan, atau logo secara otomatis. Hasil PNG transparan ukuran penuh, tanpa daftar dan tanpa unggah.',
    js: ['lapis.js', 'foto.js', 't-latar.js'],
    panel: `${DROP('hapus-background')}
<div data-kerja hidden><div class="opts">${fSeg('jenis', 'Isi foto', [['auto', 'Otomatis'], ['orang', 'Orang'], ['benda', 'Barang, hewan, logo']], 'auto')}</div>
${STAGE('Hasil tanpa latar')}
<div class="opts">${F('Rapikan sendiri', `<div class="seg" role="group" aria-label="Kuas" data-kuas><button type="button" data-v="pindah" aria-pressed="true">Lihat</button><button type="button" data-v="hapus" aria-pressed="false">Hapus</button><button type="button" data-v="kembali" aria-pressed="false">Kembalikan</button></div><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-urung>Urungkan</button><button type="button" class="btn btn-ghost btn-sm" data-awal>Ulang dari hasil otomatis</button></div>`, { lebar: true, ket: 'Pilih Hapus atau Kembalikan, lalu usap bagian yang kurang pas di foto.' })}
${fGeser('hapus-background', 'kuas', 'Ukuran kuas', 6, 120, 34)}${fGeser('hapus-background', 'tepi', 'Geser tepi', -10, 10, 0)}
${fSeg('latar', 'Latar baru', [['kosong', 'Transparan'], ['warna', 'Warna'], ['foto', 'Foto lain'], ['kabur', 'Kaburkan']], 'kosong')}${fWarna('latar', 'Warna latar', { when: 'latar:warna', lebar: true })}</div>
<div data-latar-foto-wadah>${DROP('hapus-background', { judul: 'Pilih foto latar', ket: 'misalnya pemandangan atau studio', attr: 'data-latar-foto hidden', k: 'latarf', kelas: 'kecil' })}</div>
${CEK('hapus-background', 'pas', 'Potong pas ke objeknya')}</div>
${LARI('Simpan hasil')}${P}`,
    how: ['Pilih foto. Latar langsung dihapus otomatis.', 'Kalau ada bagian yang kurang pas, pilih kuas <strong>Hapus</strong> atau <strong>Kembalikan</strong> lalu usap di foto.', 'Biarkan transparan, atau ganti latarnya dengan warna atau foto lain, lalu klik <strong>Simpan hasil</strong>.'],
    faq: [['Kenapa pertama kali agak lama?', 'Alat ini mengunduh model pemisah sekitar 5 sampai 12 MB ke perangkatmu. Setelah itu prosesnya cepat, dan fotomu tidak pernah dikirim ke mana pun.'], ['Tepi rambut masih ada sisa latar, bagaimana?', 'Geser pengaturan <strong>Geser tepi</strong> ke kiri sedikit, atau usap dengan kuas Hapus berukuran kecil.'], ['Bisa untuk foto produk marketplace?', 'Bisa. Pilih Barang, hewan, logo, lalu latar warna putih dan centang potong pas ke objeknya.'], ['Untuk pas foto latar merah atau biru?', 'Pakai <a href="/pasfotoku/">PasFotoku</a>, karena di sana ukurannya langsung pas 2×3, 3×4, atau 4×6 dan siap cetak.']],
    terkait: ['crop-foto', 'foto-tanpa-crop', 'perjelas-foto', 'konversi-gambar'],
  },
  {
    id: 'perjelas-foto', cat: 'img', ikon: 'sparkles', name: 'Perjelas Foto (HD)', short: 'Foto buram atau pecah jadi lebih tajam dan besar.', kata: 'hd foto online ai enhancer upscale jernihkan foto burik blur pecah perbesar tanpa pecah remini unblur tajamkan resolusi',
    title: 'Perjelas Foto Buram Jadi HD Online, Perbesar 4×', desc: 'Perjelas foto buram, pecah, atau hasil unduhan jadi lebih tajam, dan perbesar sampai 4 kali. Diolah AI di perangkatmu, tanpa daftar dan tanpa watermark.',
    js: ['foto.js', 'sr-gl.js', 't-perjelas.js'],
    panel: `${DROP('perjelas-foto')}
<div data-kerja hidden><div class="opts">${fPilih('perjelas-foto', 'skala', 'Ukuran hasil', [['4', '4 kali lebih besar'], ['2', '2 kali lebih besar'], ['0', 'Ukuran tetap, lebih jernih']], '2')}${FMT('perjelas-foto')}${fGeser('perjelas-foto', 'kuat', 'Kekuatan', 20, 100, 90, 5)}</div><p class="hint" data-ket></p></div>
${LARI('Perjelas foto', { lain: '<button type="button" class="btn btn-ghost" data-batal hidden>Batalkan</button>' })}{{PESAN}}<div data-hasil hidden></div>`,
    isi: '<h2>Apa yang bisa dan tidak bisa diperbaiki?</h2><p>Alat ini cocok untuk foto beresolusi kecil, foto yang rusak karena sering dikirim lewat chat, gambar produk lama, dan ilustrasi. AI-nya menebak detail halus seperti garis rambut dan tekstur, jadi hasilnya tampak tajam tetapi bukan data asli. Jangan dipakai untuk bukti atau dokumen resmi yang tulisannya harus persis.</p><p>Foto yang buram karena kamera goyang hanya membaik sedikit, dan wajah yang sangat kecil bisa terlihat berubah. Turunkan <strong>Kekuatan</strong> kalau hasilnya terasa terlalu halus seperti lukisan.</p>',
    how: ['Pilih foto. Ukuran hasil yang cocok dipilih otomatis.', 'Klik <strong>Perjelas foto</strong>. Di laptop biasanya selesai dalam beberapa detik, di HP bisa sampai satu menit.', 'Geser garis di tengah untuk membandingkan, atur kekuatannya, lalu unduh.'],
    faq: [['Kenapa prosesnya memakai kartu grafis?', 'Setiap foto dihitung miliaran kali. Kartu grafis di HP atau laptopmu mengerjakannya jauh lebih cepat, dan fotomu tidak perlu dikirim ke server mana pun.'], ['Prosesnya lama atau berhenti, bagaimana?', 'Pilih ukuran hasil yang lebih kecil, tutup tab lain, atau potong dulu bagian yang penting dengan <a href="crop-foto.html">Crop Foto</a>.'], PRIV],
    terkait: ['edit-foto', 'hapus-background', 'ubah-ukuran-gambar', 'kompres-gambar'],
  },
  {
    id: 'crop-foto', cat: 'img', ikon: 'crop', name: 'Crop Foto', short: 'Potong, putar, dan luruskan foto dengan ukuran pas.', kata: 'potong gambar crop online 1:1 16:9 9:16 4:5 luruskan cut foto',
    title: 'Crop Foto Online: Potong Gambar Sesuai Ukuran', desc: 'Potong foto bebas atau dengan perbandingan 1:1, 4:5, 9:16, 16:9, dan 3:4. Bisa diputar, dicermin, diluruskan, dan diatur ukuran pikselnya.',
    js: ['lapis.js', 'foto.js', 't-foto.js'], panel: panelCrop('crop-foto'),
    isi: `<h2>Perbandingan yang sering dipakai</h2>${tbl(['Untuk', 'Perbandingan', 'Ukuran yang disarankan'], [['Feed Instagram', '4:5 atau 3:4', '1080 × 1350 px'], ['Story, Reels, TikTok, Shorts', '9:16', '1080 × 1920 px'], ['Thumbnail YouTube', '16:9', '1280 × 720 px'], ['Foto profil', '1:1', '1080 × 1080 px'], ['Cetak 4R', '3:2 atau 2:3', '1200 × 1800 px'], ['Foto produk marketplace', '1:1', '1024 × 1024 px atau lebih']])}`,
    how: ['Pilih foto, lalu pilih perbandingannya atau biarkan bebas.', 'Seret kotaknya, atau tarik titik di sudut dan tepinya.', 'Klik <strong>Potong foto</strong> lalu unduh.'],
    faq: [['Apakah kualitas fotonya turun?', 'Tidak. Bagian yang dipilih disimpan dengan ukuran piksel aslinya. Pilih PNG kalau ingin hasil tanpa kompresi.'], ['Bagaimana memotong dengan ukuran piksel tertentu?', 'Isi lebar dan tinggi hasil di bawah foto, lalu geser kotaknya ke bagian yang diinginkan.'], PRIV],
    terkait: ['crop-foto-bulat', 'ubah-ukuran-gambar', 'foto-tanpa-crop', 'putar-foto'],
  },
  {
    id: 'gabung-foto', cat: 'img', ikon: 'layout-grid', name: 'Gabung Foto & Kolase', short: 'Satukan 2 sampai 12 foto jadi satu gambar.', kata: 'kolase foto collage menggabungkan gambar grid sebelum sesudah before after photo grid',
    title: 'Gabung Foto Online: Kolase 2 sampai 12 Foto', desc: 'Gabungkan beberapa foto jadi satu gambar, berjajar, menurun, atau kolase dengan puluhan susunan. Atur jarak, warna, dan sudut. Gratis.',
    js: ['foto.js', 'lapis.js', 't-kolase.js'],
    panel: `${DROP('gabung-foto', { judul: 'Pilih 2 sampai 12 foto', banyak: true })}<ol class="flist" data-list hidden></ol>
<div data-kerja hidden><div class="opts">${fSeg('cara', 'Cara menggabung', [['kolase', 'Kolase'], ['datar', 'Berjajar'], ['tegak', 'Ke bawah']], 'kolase')}
${F('Susunan', '<div class="pola-pilih" data-pola></div>', { lebar: true, attr: 'data-when="cara:kolase"' })}
${F('Ukuran', PILIH('gabung-foto', 'rasio', [['1:1', 'Persegi 1:1'], ['4:5', 'Feed Instagram 4:5'], ['3:4', 'Tegak 3:4'], ['9:16', 'Story 9:16'], ['16:9', 'Mendatar 16:9'], ['4:3', 'Mendatar 4:3'], ['210:297', 'Kertas A4 tegak'], ['297:210', 'Kertas A4 mendatar']], '1:1'), { untuk: 'gabung-foto--rasio', attr: 'data-when="cara:kolase"' })}
${fGeser('gabung-foto', 'jarak', 'Jarak antarfoto', 0, 8, 1.5, 0.5)}${fGeser('gabung-foto', 'sudut', 'Sudut melengkung', 0, 50, 0)}${fWarna('latar', 'Warna sela')}</div>
<div class="bidang gulir"><canvas data-stage aria-label="Kolase. Ketuk foto untuk mengatur posisinya."></canvas></div>
<div class="opts kartu-panel" data-panel="sel" hidden>${fGeser('gabung-foto', 'zoom', 'Perbesar foto terpilih', 100, 400, 100)}${F('Foto terpilih', '<button type="button" class="btn btn-ghost btn-sm" data-tukar>Tukar dengan foto berikutnya</button>', { ket: 'Seret fotonya untuk menggeser bagian yang terlihat.' })}</div>
<div class="opts">${fPilih('gabung-foto', 'mutu', 'Resolusi', [[1600, 'Sedang, untuk chat'], [2400, 'Tinggi'], [4000, 'Sangat tinggi, untuk cetak']], 2400)}${FMT('gabung-foto')}</div></div>
${LARI('Gabung foto')}${P}`,
    how: ['Pilih beberapa foto sekaligus. Urutannya bisa diubah dengan tombol panah.', 'Pilih susunan kolase, atau pilih berjajar dan ke bawah supaya tidak ada yang terpotong.', 'Ketuk sebuah foto untuk menggeser dan memperbesarnya, lalu klik <strong>Gabung foto</strong>.'],
    faq: [['Bagaimana membuat foto sebelum dan sesudah?', 'Pilih dua foto, lalu cara <strong>Berjajar</strong>. Keduanya disamakan tingginya tanpa dipotong.'], ['Bagaimana menyatukan tangkapan layar chat yang panjang?', 'Pilih cara <strong>Ke bawah</strong> dengan jarak 0%.'], PRIV],
    terkait: ['foto-tanpa-crop', 'cetak-foto', 'jpg-ke-pdf', 'foto-polaroid'],
  },
  {
    id: 'teks-di-foto', cat: 'img', ikon: 'type', name: 'Tulis Teks di Foto', short: 'Tambah tulisan, logo, dan stiker di atas foto.', kata: 'edit foto tambah tulisan add text to photo quotes caption gambar kata kata logo stiker',
    title: 'Edit Foto Tambah Tulisan Online, 10 Jenis Huruf', desc: 'Tambahkan tulisan ke foto dengan 10 jenis huruf, warna, garis tepi, dan kotak latar. Bisa menempel logo dan memutar teks. Gratis tanpa watermark.',
    js: ['lapis.js', 'foto.js', 't-fototeks.js'],
    panel: `${DROP('teks-di-foto')}
<div data-kerja hidden><div class="tbtns">${TAMBAH('teks', 'Tambah teks', I.teks)}${TAMBAH_BERKAS('teks-di-foto', 'gambar', 'Tambah logo atau gambar', I.gambar)}<button type="button" class="btn btn-ghost btn-sm" data-aksi="urung">Urungkan</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="ulang">Ulangi</button></div>
${STAGE('Foto. Ketuk tulisan untuk memilih, seret untuk memindahkan.')}
${PANEL_TEKS('teks-di-foto')}${PANEL_OBJEK('teks-di-foto', { balik: true })}
<div class="opts">${FMT('teks-di-foto')}</div></div>
${LARI('Simpan foto')}${P}`,
    how: ['Pilih foto, lalu ganti tulisan contohnya.', 'Seret tulisan untuk memindahkan. Tarik titik biru untuk mengubah ukuran atau memutar.', 'Klik <strong>Simpan foto</strong>. Hasilnya memakai ukuran foto asli.'],
    faq: [['Apakah ada watermark dari situs ini?', 'Tidak ada. Hasilnya bersih.'], ['Tulisan sulit dibaca di atas foto ramai, bagaimana?', 'Aktifkan <strong>Garis tepi</strong> hitam atau <strong>Kotak latar</strong>, lalu pilih warna tulisan yang berlawanan.'], PRIV],
    terkait: ['buat-meme', 'watermark-foto', 'huruf-aesthetic', 'gabung-foto'],
  },
  {
    id: 'edit-foto', cat: 'img', ikon: 'sliders-horizontal', name: 'Edit Foto & Filter', short: 'Kecerahan, kontras, warna, ketajaman, dan 12 filter.', kata: 'photo editor filter cerahkan foto gelap kontras saturasi vintage lightroom preset edit gambar online',
    title: 'Edit Foto Online: Filter, Cerahkan, dan Pertajam', desc: 'Cerahkan foto gelap, atur kontras, warna, dan ketajaman, atau pakai 12 filter siap pakai. Langsung di browser, tanpa aplikasi dan tanpa login.',
    js: ['foto.js', 't-foto.js'], panel: panelEdit('edit-foto'),
    how: ['Pilih foto, lalu pilih salah satu filter sebagai awal.', 'Atur penggesernya sampai pas. Tahan tombol di bawah untuk membandingkan dengan aslinya.', 'Klik <strong>Simpan foto</strong>.'],
    faq: [['Foto terlalu gelap, geser yang mana?', 'Naikkan <strong>Area gelap</strong> dulu supaya bagian terangnya tidak ikut putih, baru tambah Kecerahan bila masih kurang.'], ['Wajah tampak kekuningan, bagaimana?', 'Geser <strong>Suhu warna</strong> ke kiri sampai warna kulit terlihat wajar.'], PRIV],
    terkait: ['foto-hitam-putih', 'perjelas-foto', 'teks-di-foto', 'crop-foto'],
  },
  {
    id: 'watermark-foto', cat: 'img', ikon: 'copyright', name: 'Watermark Foto & KTP', short: 'Beri tanda di foto, dokumen, atau KTP sebelum dikirim.', kata: 'watermark ktp online tanda air foto produk logo cap hak cipta copyright pinjol verifikasi',
    title: 'Watermark KTP dan Foto Online, Banyak Sekaligus', desc: 'Beri watermark berulang di foto KTP, KK, atau dokumen supaya tidak disalahgunakan, atau pasang logo di foto produk. Bisa banyak foto sekaligus.',
    js: ['lapis.js', 'foto.js', 't-foto.js'],
    panel: `${DROP('watermark-foto', { judul: 'Pilih foto (bisa banyak)', banyak: true })}<div class="pra-lengket" data-pra hidden></div>
<div class="opts">${fSeg('jenis', 'Isi watermark', [['teks', 'Tulisan'], ['logo', 'Logo']], 'teks')}
${F('Tulisan', `<input type="text" id="watermark-foto--teks" value="© Nama Tokomu" maxlength="120" autocomplete="off">${CHIPS(['© Nama Tokomu', 'CONTOH', 'SALINAN', 'JANGAN DIPAKAI ULANG'])}`, { untuk: 'watermark-foto--teks', lebar: true, attr: 'data-when="jenis:teks"' })}
${F('Untuk KTP atau dokumen', '<div class="btn-row" data-ktp><input type="text" id="watermark-foto--untuk" placeholder="misalnya: verifikasi rekening Bank X" maxlength="60" aria-label="Keperluan dokumen"><button type="button" class="btn btn-ghost btn-sm">Pakai tulisan KTP</button></div>', { lebar: true, attr: 'data-when="jenis:teks"', ket: 'Tulisannya menjadi "HANYA UNTUK ..." beserta tanggal hari ini, berulang di seluruh foto.' })}
<div class="field wide" data-when="jenis:logo" hidden>${DROP('watermark-foto', { judul: 'Pilih logo', ket: 'PNG transparan paling bagus', attr: 'data-logo', k: 'logo', kelas: 'kecil' })}</div>
${fPilih('watermark-foto', 'pola', 'Posisi', [['kananbawah', 'Kanan bawah'], ['kiribawah', 'Kiri bawah'], ['kananatas', 'Kanan atas'], ['kiriatas', 'Kiri atas'], ['tengah', 'Tengah'], ['miring', 'Diagonal besar'], ['ulang', 'Berulang di seluruh foto']], 'kananbawah')}
${fHuruf('watermark-foto', 'huruf', 'poppins')}${fGeser('watermark-foto', 'besar', 'Ukuran', 3, 30, 11)}${fGeser('watermark-foto', 'pekat', 'Kepekatan', 10, 100, 65, 5)}${fWarna('teks', 'Warna tulisan')}</div>
${LARI('Pasang watermark')}${P}`,
    isi: '<h2>Kenapa KTP perlu diberi watermark?</h2><p>Foto KTP yang polos bisa dipakai orang lain untuk mendaftar pinjaman atau akun. Tulis keperluan dan tanggalnya, misalnya "HANYA UNTUK VERIFIKASI REKENING BANK X 25/12/2026", lalu ulangi di seluruh foto. NIK, nama, dan wajah tetap harus terbaca supaya petugas bisa memeriksa.</p>',
    how: ['Pilih satu atau beberapa foto.', 'Tulis watermarknya, atau isi keperluan dokumen lalu klik <strong>Pakai tulisan KTP</strong>.', 'Atur posisi dan kepekatan sambil melihat contohnya, lalu klik <strong>Pasang watermark</strong>.'],
    faq: [['Apakah KTP bertanda air tetap diterima?', 'Kebanyakan layanan menerimanya selama data dan wajah terbaca jelas. Beberapa aplikasi yang membaca KTP secara otomatis meminta foto tanpa tanda, jadi kirim hanya lewat aplikasi resminya.'], ['Bisakah watermark dihapus orang?', 'Yang di pojok mudah dipotong. Pola berulang di seluruh foto jauh lebih sulit dihilangkan.'], PRIV],
    terkait: ['sensor-foto', 'watermark-pdf', 'teks-di-foto', 'kompres-gambar'],
  },
  {
    id: 'sensor-foto', cat: 'img', ikon: 'eye-off', name: 'Sensor Foto & Blur Wajah', short: 'Tutup wajah, plat nomor, atau nomor di tangkapan layar.', kata: 'blur foto sensor wajah pixelate mosaik kaburkan nomor rekening plat nomor screenshot censor',
    title: 'Sensor Foto Online: Blur Wajah dan Nomor Otomatis', desc: 'Tutup wajah, plat nomor, NIK, atau isi chat dengan kotak-kotak, blur, atau hitam penuh. Wajah bisa dicari otomatis. Foto tidak diunggah.',
    js: ['lapis.js', 'foto.js', 't-latar.js', 't-fototeks.js'],
    panel: `${DROP('sensor-foto')}
<div data-kerja hidden><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-wajah>Tutup semua wajah otomatis</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="urung">Urungkan</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="hapus">Hapus yang dipilih</button></div>
${F('Yang dilakukan saat menyentuh foto', '<div class="seg" role="group" aria-label="Mode" data-gb><button type="button" data-v="gambar" aria-pressed="true">Menutup bagian baru</button><button type="button" data-v="geser" aria-pressed="false">Memilih dan menggeser</button></div>')}
${STAGE('Foto. Seret di atas bagian yang ingin ditutup.')}
<div class="opts">${fSeg('cara', 'Cara menutup', [['kotak', 'Kotak-kotak'], ['kabur', 'Blur'], ['hitam', 'Hitam penuh']], 'kotak')}${fSeg('bentuk', 'Bentuk', [['kotak', 'Persegi'], ['bulat', 'Lonjong']], 'kotak')}${fGeser('sensor-foto', 'kuat', 'Kekuatan', 1, 8, 3, 0.5)}${FMT('sensor-foto')}</div></div>
${LARI('Simpan foto')}${P}`,
    how: ['Pilih foto, lalu seret di atas bagian yang ingin ditutup. Ulangi sebanyak yang perlu.', 'Untuk foto ramai-ramai, klik <strong>Tutup semua wajah otomatis</strong>.', 'Klik <strong>Simpan foto</strong>.'],
    faq: [['Mana yang paling aman untuk nomor rekening atau NIK?', 'Hitam penuh. Tulisan yang hanya diblur atau dikotak-kotakkan kadang masih bisa ditebak, terutama angka.'], ['Apakah bagian yang ditutup masih tersimpan di file?', 'Tidak. Hasilnya gambar baru, jadi bagian di bawah sensor sudah tidak ada. Data lokasi foto juga ikut terbuang.'], PRIV],
    terkait: ['watermark-foto', 'crop-foto', 'teks-di-foto', 'edit-pdf'],
  },
  {
    id: 'foto-tanpa-crop', cat: 'img', ikon: 'square', name: 'Foto Kotak Tanpa Crop', short: 'Pas untuk foto profil WA, feed, dan story tanpa terpotong.', kata: 'dp wa tanpa crop full foto profil whatsapp instagram no crop persegi square pas story background blur',
    title: 'Foto DP WA Tanpa Crop: Bikin Foto Kotak Otomatis', desc: 'Jadikan foto berbentuk kotak, feed, atau story tanpa terpotong. Sisi kosong diisi blur dari foto itu sendiri atau warna pilihan. Bisa banyak foto.',
    js: ['lapis.js', 'foto.js', 't-foto.js'],
    panel: `${DROP('foto-tanpa-crop', { judul: 'Pilih foto (bisa banyak)', banyak: true })}<div class="pra-lengket" data-pra hidden></div>
<div class="opts">${fPilih('foto-tanpa-crop', 'rasio', 'Bentuk hasil', [['1:1', 'Kotak 1:1 (DP WA, feed)'], ['4:5', 'Feed tegak 4:5'], ['3:4', 'Tegak 3:4'], ['9:16', 'Story dan Reels 9:16'], ['16:9', 'Mendatar 16:9'], ['3:2', 'Mendatar 3:2']], '1:1')}${fSeg('cara', 'Isi bagian kosong', [['kabur', 'Blur dari foto'], ['warna', 'Warna']], 'kabur')}${fWarna('latar', 'Warna', { when: 'cara:warna', lebar: true })}${fGeser('foto-tanpa-crop', 'ruang', 'Jarak dari tepi', 0, 30, 0)}${fGeser('foto-tanpa-crop', 'sudut', 'Sudut melengkung', 0, 50, 0)}</div>
${LARI('Buat foto')}${P}`,
    how: ['Pilih foto, lalu pilih bentuk hasilnya.', 'Pilih isi bagian kosong: blur atau warna.', 'Klik <strong>Buat foto</strong>, lalu unduh.'],
    faq: [['Kenapa foto profil WhatsApp selalu terpotong?', 'WhatsApp menampilkan foto profil berbentuk kotak dan bulat. Dengan foto kotak dari alat ini, seluruh isi fotomu tetap muat. Beri jarak dari tepi sekitar 15% supaya sudutnya tidak hilang di lingkaran.'], PRIV],
    terkait: ['crop-foto-bulat', 'gabung-foto', 'crop-foto', 'twibbon'],
  },
  {
    id: 'heic-ke-jpg', cat: 'img', ikon: 'smartphone', name: 'HEIC ke JPG', short: 'Ubah foto iPhone supaya bisa dibuka di semua perangkat.', kata: 'convert heic to jpg heif iphone foto tidak bisa dibuka windows ubah format', tool: 'ubah-format', atur: { ke: 'image/jpeg' },
    title: 'HEIC ke JPG: Ubah Foto iPhone Banyak Sekaligus', desc: 'Ubah foto HEIC dari iPhone jadi JPG tanpa aplikasi. Bisa banyak file sekaligus, arah foto tetap benar, dan fotonya tidak diunggah ke server.',
    js: ['foto.js', 't-gambar.js'], panel: panelFormat('ubah-format', { ket: 'File .heic atau .heif dari iPhone', accept: '.heic,.heif,image/heic,image/heif' }),
    how: ['Pilih satu atau banyak foto HEIC.', 'Klik <strong>Ubah sekarang</strong>.', 'Unduh satu per satu, atau semuanya dalam ZIP.'],
    faq: [['Kenapa foto iPhone berformat HEIC?', 'Apple memakainya karena ukurannya sekitar setengah dari JPG. Sayangnya banyak situs pendaftaran dan komputer Windows lama belum bisa membukanya.'], ['Bagaimana supaya iPhone langsung memotret JPG?', 'Buka Pengaturan, Kamera, Format, lalu pilih <strong>Paling Kompatibel</strong>.'], ['Foto Live Photo ikut bergerak?', 'Tidak. Yang diubah hanya gambar diamnya.'], PRIV],
    terkait: ['kompres-gambar', 'jpg-ke-pdf', 'webp-ke-jpg', 'ubah-ukuran-gambar'],
  },
  ...[
    ['webp-ke-jpg', 'WebP ke JPG', 'image/jpeg', 'Ubah gambar WebP dari internet jadi JPG biasa.', 'convert webp to jpg jpeg ubah webp', 'WebP ke JPG: Ubah Gambar WebP Jadi JPG Gratis', 'Ubah gambar WebP jadi JPG supaya bisa dibuka di semua aplikasi, diunggah ke formulir, atau ditempel di Word. Bisa banyak file sekaligus.', 'File .webp, bisa juga AVIF', '.webp,.avif,image/webp,image/avif', true,
      [['Kenapa gambar dari Google berformat WebP?', 'Situs web memakai WebP karena ukurannya lebih kecil. Beberapa aplikasi lama dan formulir pendaftaran belum menerimanya, jadi perlu diubah ke JPG.'], ['Bagian transparan jadi apa?', 'JPG tidak mengenal transparan, jadi diganti warna putih. Kalau ingin tetap transparan, pakai <a href="konversi-gambar.html">Konversi Gambar</a> dan pilih PNG.']], ['jpg-ke-webp', 'png-ke-jpg', 'konversi-gambar', 'kompres-gambar']],
    ['png-ke-jpg', 'PNG ke JPG', 'image/jpeg', 'Ukuran file jadi jauh lebih kecil.', 'convert png to jpg jpeg ubah png tangkapan layar', 'PNG ke JPG: Ubah PNG Jadi JPG, Bisa Banyak File', 'Ubah PNG jadi JPG supaya ukurannya lebih kecil dan diterima formulir pendaftaran. Latar transparan diganti putih atau warna lain.', 'File .png', '.png,image/png', true,
      [['Seberapa kecil hasilnya?', 'Foto berformat PNG biasanya menyusut 70 sampai 90 persen. Tangkapan layar yang isinya hanya teks kadang justru lebih kecil dalam PNG.'], ['Apakah kualitasnya turun?', 'Sedikit, tetapi pada kualitas 90% hampir tidak terlihat.']], ['jpg-ke-png', 'kompres-gambar', 'webp-ke-jpg', 'heic-ke-jpg']],
    ['jpg-ke-png', 'JPG ke PNG', 'image/png', 'Format tanpa kompresi, cocok untuk diedit lagi.', 'convert jpg to png jpeg ubah jpg', 'JPG ke PNG: Ubah JPG Jadi PNG Tanpa Kompresi', 'Ubah gambar JPG jadi PNG tanpa penurunan kualitas lagi. Bisa banyak file sekaligus, langsung di browser dan tanpa unggah.', 'File .jpg atau .jpeg', '.jpg,.jpeg,.jfif,image/jpeg', false,
      [['Apakah latarnya otomatis jadi transparan?', 'Tidak, format PNG hanya memungkinkan transparan. Untuk membuang latarnya, pakai <a href="hapus-background.html">Hapus Background Foto</a>.'], ['Kenapa ukuran filenya membesar?', 'PNG menyimpan setiap piksel tanpa kompresi yang membuang detail, jadi untuk foto ukurannya bisa beberapa kali lipat JPG.']], ['hapus-background', 'png-ke-jpg', 'konversi-gambar', 'gambar-ke-ico']],
    ['jpg-ke-webp', 'JPG ke WebP', 'image/webp', 'Gambar situs web jadi lebih ringan.', 'convert jpg to webp png to webp gambar website ringan', 'JPG dan PNG ke WebP: Gambar Web Lebih Ringan', 'Ubah JPG atau PNG jadi WebP yang 25 sampai 35 persen lebih kecil untuk situs web dan toko online. Bisa banyak file sekaligus.', 'JPG, PNG, atau HEIC', 'image/*,.heic,.heif', true,
      [['Apakah semua browser bisa membuka WebP?', 'Ya, semua browser modern termasuk Safari sejak 2020. Yang belum tentu bisa adalah aplikasi lama dan beberapa formulir pendaftaran.'], ['Apakah transparannya tetap ada?', 'Tetap. WebP mendukung transparan seperti PNG dengan ukuran jauh lebih kecil.']], ['webp-ke-jpg', 'kompres-gambar', 'gambar-ke-ico', 'konversi-gambar']],
  ].map(([id, name, ke, short, kata, title, desc, ket, accept, mutu, faq, terkait]) => ({ id, cat: 'img', ikon: 'file-image', name, short, kata, title, desc, tool: 'ubah-format', atur: { ke }, js: ['foto.js', 't-gambar.js'], panel: panelFormat('ubah-format', { ket, accept, mutu, latar: ke === 'image/jpeg' }), how: ['Pilih satu atau banyak gambar.', mutu ? 'Atur kualitasnya. Angka 90% sudah cukup untuk hampir semua keperluan.' : 'Pilih ukuran asli, atau kecilkan bila perlu.', 'Klik <strong>Ubah sekarang</strong>, lalu unduh satu per satu atau dalam ZIP.'], faq: [...faq, PRIV], terkait })),
  {
    id: 'foto-ke-sketsa', cat: 'img', ikon: 'pencil', name: 'Foto Jadi Sketsa', short: 'Ubah foto jadi gambar pensil atau garis tinta.', kata: 'foto jadi sketsa lukisan pensil sketch pencil line art hitam putih gambar tangan sketsa wajah online',
    title: 'Foto Jadi Sketsa Pensil Online Gratis', desc: 'Ubah foto jadi sketsa pensil, pensil warna, atau garis tinta dalam hitungan detik. Tebal garis bisa diatur. Gratis tanpa aplikasi, foto tidak diunggah.',
    js: ['foto.js', 't-foto.js'],
    panel: `${DROP('foto-ke-sketsa')}
<div data-kerja hidden>${STAGE('Hasil sketsa').replace('class="bidang"','class="bidang lengket"')}<div class="opts">${fSeg('gaya', 'Gaya', [['pensil', 'Pensil'], ['warna', 'Pensil warna'], ['tinta', 'Garis tinta'], ['kartun', 'Kartun']], 'pensil')}${fGeser('foto-ke-sketsa', 'tebal', 'Tebal garis', 10, 100, 50, 5)}${fGeser('foto-ke-sketsa', 'halus', 'Kehalusan', 0, 100, 40, 5)}</div></div>
${LARI('Simpan sketsa')}${P}`,
    how: ['Pilih foto dengan wajah atau objek yang jelas.', 'Pilih gaya, lalu atur tebal garis dan kehalusannya.', 'Klik <strong>Simpan sketsa</strong>.'],
    faq: [['Foto seperti apa yang hasilnya bagus?', 'Foto dengan cahaya cukup dan latar polos. Kalau latarnya ramai, hapus dulu lewat <a href="hapus-background.html">Hapus Background Foto</a> lalu beri latar putih.'], ['Bisa dipakai untuk mewarnai anak?', 'Bisa. Pilih gaya Garis tinta, naikkan kehalusan, lalu cetak hasilnya.'], PRIV],
    terkait: ['foto-jadi-kartun', 'foto-hitam-putih', 'edit-foto', 'hapus-background', 'cetak-foto'],
  },
  {
    id: 'foto-hitam-putih', cat: 'img', ikon: 'contrast', name: 'Foto Hitam Putih', short: 'Ubah foto warna jadi hitam putih yang tegas.', kata: 'black and white grayscale bw foto hitam putih', tool: 'edit-foto', atur: { filter: 'hp' },
    title: 'Foto Hitam Putih Online: Ubah Foto Warna Jadi BW', desc: 'Ubah foto warna jadi hitam putih dengan kontras yang bisa diatur, termasuk gaya noir dan sepia. Simpan dalam ukuran asli tanpa watermark.',
    js: ['foto.js', 't-foto.js'], panel: panelEdit('edit-foto'),
    how: ['Pilih foto. Hasilnya langsung hitam putih.', 'Atur kontras, area gelap, dan area terang supaya tidak kusam.', 'Klik <strong>Simpan foto</strong>.'],
    faq: [['Kenapa hasilnya tampak kusam?', 'Foto hitam putih mengandalkan kontras. Naikkan <strong>Kontras</strong> sekitar 20 sampai 40, atau coba filter Noir.'], ['Untuk mencetak dokumen, apakah hemat tinta warna?', 'Ya. Untuk file PDF, pakai <a href="pdf-hitam-putih.html">PDF hitam putih</a>.'], PRIV],
    terkait: ['edit-foto', 'foto-ke-sketsa', 'crop-foto', 'cetak-foto'],
  },
  {
    id: 'crop-foto-bulat', cat: 'img', ikon: 'circle-user', name: 'Crop Foto Bulat', short: 'Foto profil berbentuk lingkaran, latar transparan.', kata: 'circle crop foto lingkaran bundar foto profil png transparan avatar', tool: 'crop-foto', atur: { bulat: true },
    title: 'Crop Foto Bulat Online, Hasil PNG Transparan', desc: 'Potong foto jadi lingkaran untuk foto profil, CV, struktur organisasi, atau logo. Bisa diberi garis tepi berwarna. Hasil PNG transparan.',
    js: ['lapis.js', 'foto.js', 't-foto.js'], panel: panelCrop('crop-foto', true),
    how: ['Pilih foto, lalu geser lingkarannya ke wajah.', 'Tarik titik di sudut untuk membesarkan atau mengecilkan. Tambahkan garis tepi kalau suka.', 'Klik <strong>Potong bulat</strong>, lalu unduh PNG-nya.'],
    faq: [['Kenapa sudutnya jadi putih di Word atau PowerPoint?', 'Pastikan yang disisipkan file PNG hasil unduhan, bukan tangkapan layar. PNG dari alat ini sudutnya transparan.'], PRIV],
    terkait: ['crop-foto', 'foto-tanpa-crop', 'hapus-background', 'twibbon'],
  },
  {
    id: 'twibbon', cat: 'img', ikon: 'frame', name: 'Buat & Pasang Twibbon', short: 'Pasang fotomu di bingkai acara, tanpa aplikasi.', kata: 'twibbon twibbonize bingkai foto frame kampanye hut ri ramadan idulfitri ospek mpls gratis',
    title: 'Twibbon Online: Pasang Bingkai Foto Tanpa Aplikasi', desc: 'Pasang twibbon PNG ke fotomu, atau buat bingkai sendiri dengan tulisan dan warna pilihan. Geser, perbesar, lalu unduh. Tanpa watermark.',
    js: ['lapis.js', 'foto.js', 't-fototeks.js'],
    panel: `<div><span class="label">1. Pilih bingkai</span><div class="bingkai-pilih" data-bingkai></div><div class="tbtns">${TAMBAH_BERKAS('twibbon', 'bingkai', 'Pakai file twibbon sendiri (PNG)', I.gambar, 'data-berkas')}</div></div>
<div class="opts" data-atur-bingkai>${fIsi('twibbon', 'ta', 'Tulisan atas', '', { maks: 40 })}${fIsi('twibbon', 'tb', 'Tulisan bawah', '', { maks: 40 })}${fWarna('w1', 'Warna bingkai', { pilihan: ['#c0392b', '#0f766e', '#1d4ed8', '#166534', '#7c2d12', '#be185d', '#111827', '#7c3aed'] })}${fWarna('w2', 'Warna hiasan', { pilihan: ['#ffffff', '#fbbf24', '#fde047', '#fcd34d', '#fff1f2', '#111827'] })}</div>
${DROP('twibbon', { judul: '2. Pilih fotomu' })}
${STAGE('Foto dan bingkai. Seret foto untuk menggeser.')}
<div class="opts">${fGeser('twibbon', 'zoom', 'Perbesar foto', 40, 300, 100)}${fGeser('twibbon', 'miring', 'Putar foto', -180, 180, 0)}</div>
${LARI('Simpan hasil')}${P}`,
    how: ['Pilih bingkai bawaan lalu ganti tulisannya, atau pakai file twibbon PNG dari panitia.', 'Pilih fotomu, lalu geser dan perbesar sampai pas.', 'Klik <strong>Simpan hasil</strong>.'],
    faq: [['Panitia hanya memberi tautan twibbon, bagaimana?', 'Minta file PNG bingkainya ke panitia, atau buka tautan mereka. Alat ini memakai file bingkai yang bagian tengahnya transparan.'], ['Bagaimana membuat twibbon untuk acara sendiri?', 'Pilih bingkai bawaan, tulis nama acara, dan pilih warnanya. Teman-temanmu tinggal memakai tulisan yang sama.'], PRIV],
    terkait: ['foto-tanpa-crop', 'crop-foto-bulat', 'teks-di-foto', 'hapus-background'],
  },
  {
    id: 'buat-meme', cat: 'img', ikon: 'laugh', name: 'Buat Meme', short: 'Teks atas bawah gaya meme di gambar apa pun.', kata: 'meme generator indonesia bikin meme lucu teks putih', tool: 'teks-di-foto', atur: { meme: true },
    title: 'Buat Meme Online: Teks Atas Bawah, Tanpa Watermark', desc: 'Buat meme dari gambar apa pun dengan teks putih bergaris hitam. Ukuran, posisi, dan warna bisa diatur. Tanpa watermark dan tanpa daftar.',
    js: ['lapis.js', 'foto.js', 't-fototeks.js'],
    panel: `${DROP('teks-di-foto', { judul: 'Pilih gambar meme' })}
<div data-kerja hidden><div class="tbtns">${TAMBAH('teks', 'Tambah teks', I.teks)}${TAMBAH_BERKAS('teks-di-foto', 'gambar', 'Tambah gambar', I.gambar)}<button type="button" class="btn btn-ghost btn-sm" data-aksi="urung">Urungkan</button></div>
${STAGE('Meme. Ketuk tulisan untuk memilih, seret untuk memindahkan.')}
${PANEL_TEKS('teks-di-foto')}${PANEL_OBJEK('teks-di-foto', { balik: true })}<div class="opts">${FMT('teks-di-foto')}</div></div>
${LARI('Simpan meme')}${P}`,
    how: ['Pilih gambar, lalu ketuk tulisan atas dan bawah untuk menggantinya.', 'Seret dan ubah ukurannya kalau perlu.', 'Klik <strong>Simpan meme</strong>.'],
    faq: [['Boleh memakai gambar dari internet?', 'Untuk bercanda di grup umumnya aman, tetapi hindari foto pribadi orang lain dan jangan membuat meme yang merendahkan atau menyebar kabar bohong.'], PRIV],
    terkait: ['teks-di-foto', 'buat-gif', 'sensor-foto', 'gabung-foto'],
  },
  {
    id: 'foto-polaroid', cat: 'img', ikon: 'image', name: 'Foto Polaroid Siap Cetak', short: 'Susun foto polaroid di kertas A4 dengan tulisan.', kata: 'cetak polaroid online instax a4 gantungan foto ukuran polaroid template estetik', tool: 'cetak-foto', atur: { polaroid: true },
    title: 'Foto Polaroid Online: Susun di A4 Siap Cetak', desc: 'Buat foto bergaya polaroid lengkap dengan tulisan, lalu susun otomatis di kertas A4 atau 4R. Unduh PDF siap cetak dengan garis potong.',
    js: ['foto.js', 'lapis.js', 't-kolase.js'],
    panel: `${DROP('cetak-foto', { judul: 'Pilih foto (bisa banyak)', banyak: true })}<ol class="flist" data-list hidden></ol>
<div data-kerja hidden><div class="opts">${fPilih('cetak-foto', 'ukuran', 'Ukuran polaroid', [['klasik', 'Klasik (8,8×10,7 cm)'], ['mini', 'Mini (5,4×8,6 cm)'], ['persegi', 'Persegi (7,2×8,6 cm)'], ['lebar', 'Lebar (10,8×8,6 cm)'], ['kecil', 'Kecil untuk gantungan (4,4×5,4 cm)']], 'mini')}${fPilih('cetak-foto', 'kertas', 'Kertas', [['a4', 'A4'], ['f4', 'F4'], ['r4', 'Kertas foto 4R'], ['a5', 'A5'], ['a3', 'A3']], 'a4')}${fIsi('cetak-foto', 'salin', 'Cetak tiap foto', '1', { tipe: 'number', min: 1, atas: 100 })}${fPilih('cetak-foto', 'jarak', 'Jarak antarfoto', [[0, 'Rapat'], [2, '2 mm'], [4, '4 mm'], [6, '6 mm']], 2)}${fHuruf('cetak-foto', 'huruf', 'ttd3')}${fWarna('bingkai', 'Warna bingkai', { pilihan: ['#ffffff', '#000000', '#f7e8d0', '#fbcfe8', '#bfdbfe', '#bbf7d0', '#fde68a'] })}
${F('Tulisan di bawah foto', '<div class="kap-daftar" data-kap></div>', { lebar: true })}</div>${CEK('cetak-foto', 'potong', 'Tampilkan garis potong', true)}
<div data-pra></div><div class="nav-hal" data-nav-hal hidden><button type="button" class="btn btn-ghost btn-sm">Sebelumnya</button><span></span><button type="button" class="btn btn-ghost btn-sm">Berikutnya</button></div><p class="hint" data-ket></p></div>
${LARI('Buat PDF siap cetak', { lain: '<button type="button" class="btn btn-ghost" data-jpg>Simpan sebagai JPG</button>' })}${P}`,
    how: ['Pilih foto-fotonya, lalu pilih ukuran polaroid dan kertas.', 'Tulis keterangan di bawah tiap foto kalau mau.', 'Klik <strong>Buat PDF siap cetak</strong>, cetak dengan skala 100%, lalu gunting mengikuti garis.'],
    faq: [['Kertas apa yang cocok?', 'Kertas foto glossy atau art paper 210 sampai 260 gram. Di tukang cetak, sebutkan cetak warna dengan skala 100% tanpa disesuaikan ke halaman.'], ['Satu lembar A4 muat berapa?', 'Ukuran mini muat 10 foto, klasik 4 foto, dan ukuran gantungan 20 foto.'], PRIV],
    terkait: ['cetak-foto', 'gabung-foto', 'edit-foto', 'ukuran-foto'],
  },
  {
    id: 'cetak-foto', cat: 'img', ikon: 'printer', name: 'Susun Foto untuk Dicetak', short: 'Isi satu lembar A4 dengan foto 2R, 3R, 4R, atau 3×4.', kata: 'cetak foto a4 ukuran 2r 3r 4r 3x4 4x6 layout cetak banyak foto satu kertas hemat',
    title: 'Cetak Foto di A4: Susun 2R, 3R, 4R, 3×4 Otomatis', desc: 'Susun banyak foto berbagai ukuran di satu lembar A4 atau F4 supaya hemat kertas. Ukuran cetaknya tepat, lengkap dengan garis potong.',
    js: ['foto.js', 'lapis.js', 't-kolase.js'],
    panel: `${DROP('cetak-foto', { judul: 'Pilih foto (bisa banyak)', banyak: true })}<ol class="flist" data-list hidden></ol>
<div data-kerja hidden><div class="opts">${fPilih('cetak-foto', 'ukuran', 'Ukuran foto', [['2r', '2R (6×9 cm)'], ['3r', '3R (8,9×12,7 cm)'], ['4r', '4R (10,2×15,2 cm)'], ['5r', '5R (12,7×17,8 cm)'], ['6r', '6R (15,2×20,3 cm)'], ['8r', '8R (20,3×25,4 cm)'], ['2x3', '2×3 cm'], ['3x4', '3×4 cm'], ['4x6', '4×6 cm'], ['a6', 'A6 (10,5×14,8 cm)'], ['dompet', 'Dompet (5,4×8,6 cm)'], ['persegi', 'Persegi 9×9 cm']], '4r')}${fPilih('cetak-foto', 'kertas', 'Kertas', [['a4', 'A4'], ['f4', 'F4'], ['r4', 'Kertas foto 4R'], ['a5', 'A5'], ['a3', 'A3'], ['letter', 'Letter']], 'a4')}${fIsi('cetak-foto', 'salin', 'Cetak tiap foto', '1', { tipe: 'number', min: 1, atas: 100 })}${fPilih('cetak-foto', 'pas', 'Bila bentuknya beda', [['putar', 'Putar lalu potong tepinya'], ['potong', 'Potong tepinya'], ['utuh', 'Foto utuh, beri tepi putih']], 'putar')}${fPilih('cetak-foto', 'jarak', 'Jarak antarfoto', [[0, 'Rapat'], [2, '2 mm'], [4, '4 mm']], 2)}</div>${CEK('cetak-foto', 'penuh', 'Penuhi sisa kertas dengan mengulang foto')}${CEK('cetak-foto', 'potong', 'Tampilkan garis potong', true)}
<div data-pra></div><div class="nav-hal" data-nav-hal hidden><button type="button" class="btn btn-ghost btn-sm">Sebelumnya</button><span></span><button type="button" class="btn btn-ghost btn-sm">Berikutnya</button></div><p class="hint" data-ket></p></div>
${LARI('Buat PDF siap cetak', { lain: '<button type="button" class="btn btn-ghost" data-jpg>Simpan sebagai JPG</button>' })}${P}`,
    isi: `<h2>Satu lembar A4 muat berapa foto?</h2>${tbl(['Ukuran foto', 'Isi satu lembar A4'], [['2×3 cm', '80 sampai 90'], ['3×4 cm', '36'], ['4×6 cm', '18'], ['2R', '9'], ['3R', '4'], ['4R', '2'], ['5R', '2'], ['6R', '1']], [1])}<p>Angkanya bisa berkurang bila memakai jarak antarfoto. Untuk pas foto dengan latar merah atau biru, pakai <a href="/pasfotoku/">PasFotoku</a>.</p>`,
    how: ['Pilih foto, ukuran cetak, dan kertasnya.', 'Isi berapa kali tiap foto dicetak, atau centang penuhi sisa kertas.', 'Klik <strong>Buat PDF siap cetak</strong> dan cetak dengan skala 100%.'],
    faq: [['Kenapa ukuran cetaknya sedikit lebih kecil?', 'Biasanya karena printer memakai pilihan "Sesuaikan halaman". Pilih skala 100% atau "Ukuran sebenarnya".'], PRIV],
    terkait: ['foto-polaroid', 'ukuran-foto', 'jpg-ke-pdf', 'ukuran-kertas'],
  },
  {
    id: 'buat-gif', cat: 'img', ikon: 'film', name: 'Buat GIF dari Foto', short: 'Beberapa foto jadi satu animasi bergerak.', kata: 'gif maker foto bergerak animasi jpg ke gif slideshow',
    title: 'Buat GIF dari Foto Online, Atur Kecepatannya', desc: 'Gabungkan beberapa foto jadi GIF bergerak. Atur kecepatan, urutan, ukuran, dan putaran bolak-balik. Tanpa watermark.',
    js: ['foto.js', 't-gambar.js'],
    panel: `${DROP('buat-gif', { judul: 'Pilih minimal 2 gambar', banyak: true })}<ol class="flist" data-list hidden></ol>
<div data-kerja hidden>${STAGE('Pratinjau GIF')}<div class="opts">${fGeser('buat-gif', 'jeda', 'Lama tiap gambar', 50, 3000, 500, 50)}${fPilih('buat-gif', 'ukuran', 'Ukuran', [[320, 'Kecil 320 px'], [480, 'Sedang 480 px'], [640, 'Besar 640 px'], [800, 'Sangat besar 800 px']], 480)}${fPilih('buat-gif', 'pas', 'Foto beda bentuk', [['muat', 'Tampil utuh'], ['penuh', 'Penuhi dan potong tepi']], 'muat')}${fWarna('latar', 'Warna sela', { pilihan: ['#ffffff', '#000000'] })}</div>${CEK('buat-gif', 'bolak', 'Putar bolak-balik')}${CEK('buat-gif', 'sekali', 'Putar sekali saja')}</div>
${LARI('Buat GIF')}${P}`,
    how: ['Pilih gambar, lalu urutkan dengan tombol panah.', 'Atur lama tiap gambar sambil melihat pratinjaunya.', 'Klik <strong>Buat GIF</strong>, lalu unduh.'],
    faq: [['Kenapa ukuran GIF besar?', 'Format GIF menyimpan setiap gambar secara utuh. Kecilkan ukurannya ke 320 atau 480 px, atau kurangi jumlah gambarnya.'], ['Dari video bisa?', 'Bisa, lewat <a href="video-ke-gif.html">Video ke GIF</a>.'], PRIV],
    terkait: ['gabung-foto', 'buat-meme', 'video-ke-gif', 'kompres-gambar'],
  },
  {
    id: 'putar-foto', cat: 'img', ikon: 'rotate-cw', name: 'Putar & Cermin Foto', short: 'Perbaiki foto miring atau terbalik, banyak sekaligus.', kata: 'rotate flip mirror balik gambar foto terbalik cermin kiri kanan',
    title: 'Putar Foto dan Mirror Online, Banyak Sekaligus', desc: 'Putar foto 90 atau 180 derajat, atau balik seperti cermin. Bisa banyak foto sekaligus dan tersimpan dalam format aslinya.',
    js: ['foto.js', 't-foto.js'],
    panel: `${DROP('putar-foto', { judul: 'Pilih foto (bisa banyak)', banyak: true })}<div class="tbtns">${tArah('kiri', 'Kiri 90°')}${tArah('kanan', 'Kanan 90°')}${tArah('balik', '180°')}${tArah('h', 'Cermin kiri kanan')}${tArah('v', 'Balik atas bawah')}</div><div data-pra hidden></div>${LARI('Simpan foto')}${P}`,
    how: ['Pilih fotonya.', 'Klik arah putar atau cermin. Contoh foto pertama langsung berubah.', 'Klik <strong>Simpan foto</strong>. Semua foto diputar dengan arah yang sama.'],
    faq: [['Kenapa tulisan di selfie terbalik?', 'Kamera depan menyimpan foto seperti cermin. Klik <strong>Cermin kiri kanan</strong> supaya tulisannya terbaca normal.'], PRIV],
    terkait: ['crop-foto', 'atur-halaman-pdf', 'ubah-ukuran-gambar', 'edit-foto'],
  },
  {
    id: 'scan-qr', cat: 'img', ikon: 'scan-line', name: 'Scan QR & Barcode', short: 'Baca QR dari kamera, foto, atau tangkapan layar.', kata: 'scan barcode online baca qr code dari galeri foto qris cek nama wifi scanner kamera laptop',
    title: 'Scan QR Code Online dari Kamera atau Galeri', desc: 'Baca QR code dan barcode dari kamera, foto galeri, atau tangkapan layar. Tautan diperiksa dulu, QRIS menampilkan nama penerimanya.',
    js: ['foto.js', 't-kode.js'],
    panel: `<div class="actions"><button type="button" class="btn btn-primary" data-mulai>Buka kamera</button><button type="button" class="btn btn-ghost" data-senter hidden>Senter</button></div>
<div data-kamera hidden><div class="pemindai"><video playsinline muted></video><span class="bidik"></span></div></div>${CEK('scan-qr', 'terus', 'Baca terus-menerus (untuk mendata banyak barang)').replace('type="checkbox"', 'type="checkbox" data-terus')}
${DROP('scan-qr', { judul: 'Atau pilih foto QR', ket: 'Bisa juga tempel tangkapan layar dengan Ctrl+V', banyak: true })}
<p class="msg" data-msg role="status" aria-live="polite" hidden></p><div class="result" data-out hidden></div>
<div data-riwayat hidden><h2 class="label">Yang sudah terbaca</h2><ol class="how daftar-kode"></ol><button type="button" class="btn btn-ghost btn-sm" data-salin-riwayat>Salin semua</button></div>`,
    how: ['Klik <strong>Buka kamera</strong> lalu arahkan ke kodenya, atau pilih foto dari galeri.', 'Isi kode langsung tampil. Periksa alamatnya sebelum membuka tautan.', 'Untuk mendata banyak barang, centang baca terus-menerus lalu salin semua hasilnya.'],
    faq: [['Bagaimana memeriksa QRIS asli atau palsu?', 'Pindai lewat alat ini, lalu cocokkan nama penerima dan kotanya dengan toko tempatmu membayar. Kalau berbeda, tanyakan ke penjual sebelum mentransfer.'], ['Kode apa saja yang bisa dibaca?', 'QR Code, EAN dan UPC di kemasan produk, Code 128, Code 39, ITF, Data Matrix, PDF417, dan Aztec.'], ['Apakah kameranya merekam?', 'Tidak. Gambar kamera dibaca di perangkatmu lalu dibuang.']],
    terkait: ['qr-code', 'buat-barcode', 'link-wa', 'tes-kamera'],
  },
  {
    id: 'buat-barcode', cat: 'img', ikon: 'barcode', name: 'Pembuat Barcode', short: 'EAN-13, Code 128, dan label A4 siap cetak.', kata: 'barcode generator ean13 code128 code39 label harga toko inventaris aset cetak stiker',
    title: 'Buat Barcode Online: EAN-13, Code 128, Label A4', desc: 'Buat barcode untuk toko, gudang, atau aset kantor. Bisa banyak kode sekaligus, unduh PNG dan SVG, atau cetak lembar label A4.',
    js: ['t-kode.js'],
    panel: `<div class="opts">${fPilih('buat-barcode', 'jenis', 'Jenis barcode', [['CODE128', 'Code 128 (serbaguna)'], ['EAN13', 'EAN-13 (kemasan produk)'], ['EAN8', 'EAN-8 (kemasan kecil)'], ['UPC', 'UPC-A'], ['CODE39', 'Code 39 (label aset)'], ['ITF14', 'ITF-14 (kardus)'], ['ITF', 'Interleaved 2 of 5'], ['codabar', 'Codabar']], 'CODE128')}${fGeser('buat-barcode', 'tinggi', 'Tinggi', 30, 160, 80, 5)}${fGeser('buat-barcode', 'tebal', 'Tebal garis', 1, 4, 2)}
${F('Isi kode, satu per baris', '<textarea id="buat-barcode--isi" rows="4" class="mono">BRG-00125</textarea>', { untuk: 'buat-barcode--isi', lebar: true })}</div><p class="hint" data-ket></p>${CEK('buat-barcode', 'teks', 'Tampilkan angkanya di bawah barcode', true)}
<div class="pratinjau-kode" data-pra></div>${LARI('Buat barcode', { mati: false })}<p class="msg" data-msg role="status" aria-live="polite" hidden></p><div class="result" data-out hidden></div>`,
    isi: '<h2>Pilih jenis yang mana?</h2><p>Untuk label internal seperti kode barang toko, inventaris kantor, atau rak gudang, pakai <strong>Code 128</strong>. Untuk produk yang dijual di minimarket dan marketplace, kamu perlu nomor <strong>EAN-13</strong> resmi dari GS1 Indonesia. Gambar barcodenya bisa dibuat di sini, tetapi nomornya tidak boleh dikarang.</p>',
    how: ['Pilih jenis barcode, lalu tulis isinya. Banyak kode ditulis satu per baris.', 'Atur tinggi dan tebal garisnya.', 'Klik <strong>Buat barcode</strong>, lalu unduh gambarnya atau lembar label A4.'],
    faq: [['Barcode tidak terbaca alat scan, kenapa?', 'Biasanya terlalu kecil atau dicetak buram. Pakai lebar minimal 3 cm, tinta hitam di kertas putih, dan sisakan ruang kosong di kiri dan kanannya.'], ['Apa itu angka cek?', 'Angka terakhir EAN dihitung dari angka sebelumnya untuk mendeteksi salah baca. Isi 12 angka saja, angka ke-13 dihitung otomatis.']],
    terkait: ['qr-code', 'scan-qr', 'kalkulator-harga-jual'],
  },
  {
    id: 'kode-warna', cat: 'img', ikon: 'pipette', name: 'Kode Warna & Palet', short: 'Ambil warna dari foto, dapatkan HEX, RGB, HSL, dan CMYK.', kata: 'color picker hex rgb cmyk hsl kode warna html palet warna dari gambar pipet kombinasi warna',
    title: 'Kode Warna HEX, RGB, CMYK dan Palet dari Foto', desc: 'Cari kode warna dari foto atau layar, ubah HEX ke RGB, HSL, dan CMYK, lalu dapatkan kombinasi warna yang serasi. Gratis.',
    js: ['foto.js', 't-gambar.js'],
    panel: `<div class="opts">${F('Kode warna', '<div class="btn-row"><input type="text" id="kode-warna--isi" class="mono" autocomplete="off" spellcheck="false"><input type="color" id="kode-warna--pilih" aria-label="Pilih warna"><button type="button" class="btn btn-ghost btn-sm" data-pipet>Ambil dari layar</button></div>', { untuk: 'kode-warna--isi', lebar: true, ket: 'Tulis HEX seperti #2F6FE0, RGB seperti 47, 111, 224, atau nama Inggris seperti teal.' })}</div>
<div class="petak-besar" data-besar></div><dl class="k-rinci" data-hasil></dl><p class="msg" data-msg hidden></p>
<div><h2 class="label">Tingkat terang gelap</h2><div class="petak-baris" data-tingkat></div></div><div><h2 class="label">Warna yang serasi</h2><div class="petak-baris" data-padu></div></div>
${DROP('kode-warna', { judul: 'Ambil warna dari foto' })}
<div data-kerja hidden>${STAGE('Klik bagian foto untuk mengambil warnanya')}<h2 class="label">Palet dari foto ini</h2><div class="petak-baris" data-palet></div><button type="button" class="btn btn-ghost btn-sm" data-salin-palet>Salin semua kode HEX</button></div>`,
    how: ['Tulis kode warna, atau pilih foto lalu klik bagian yang warnanya ingin diambil.', 'Salin kode HEX, RGB, HSL, atau CMYK-nya.', 'Klik warna lain di palet untuk melihat kodenya.'],
    faq: [['Apa beda RGB dan CMYK?', 'RGB dipakai layar, CMYK dipakai mesin cetak. Nilai CMYK di sini perkiraan, karena hasil cetak tergantung tinta dan kertasnya.'], ['Kenapa warna cetak lebih kusam dari layar?', 'Layar memancarkan cahaya, sedangkan tinta memantulkannya. Warna menyala seperti hijau stabilo tidak bisa dicetak persis dengan tinta biasa.']],
    terkait: ['edit-foto', 'gambar-ke-ico', 'hapus-background'],
  },
  {
    id: 'svg-ke-png', cat: 'img', ikon: 'shapes', name: 'SVG ke PNG', short: 'Ubah gambar vektor jadi PNG ukuran berapa pun.', kata: 'convert svg to png jpg vektor logo ikon tajam',
    title: 'SVG ke PNG Online, Tajam di Ukuran Berapa Pun', desc: 'Ubah file atau kode SVG jadi PNG, JPG, atau WebP dengan lebar pilihanmu, sampai 8000 piksel. Latar bisa tetap transparan.',
    js: ['foto.js', 't-gambar.js'],
    panel: `${DROP('svg-ke-png', { judul: 'Pilih file SVG (bisa banyak)', ket: 'atau tempel kodenya di bawah', accept: '.svg,image/svg+xml', banyak: true })}
<div class="opts">${fIsi('svg-ke-png', 'lebar', 'Lebar hasil (px)', '1024', { tipe: 'number', min: 16, atas: 8000, chips: CHIPS(['256', '512', '1024', '2048', '4096']) })}${FMT('svg-ke-png').replace('value="image/jpeg" selected', 'value="image/jpeg"').replace('value="image/png"', 'value="image/png" selected')}${fWarna('latar', 'Latar', { kosong: 'Transparan', pilihan: ['#ffffff', '#000000'] })}</div>
${LARI('Ubah ke PNG')}
<details class="kartu-panel"><summary>Tempel kode SVG</summary><textarea id="svg-ke-png--kode" rows="5" class="mono" placeholder="&lt;svg ...&gt;" aria-label="Kode SVG"></textarea><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-kode>Ubah kode ini</button></div></details>${P}`,
    how: ['Pilih file SVG, atau tempel kodenya.', 'Isi lebar hasil. Tingginya mengikuti otomatis.', 'Klik <strong>Ubah ke PNG</strong>.'],
    faq: [['Kenapa hurufnya berubah?', 'SVG itu memakai huruf yang tidak terpasang di perangkatmu. Di aplikasi desainnya, ubah teks menjadi path (convert to outlines) lalu simpan ulang.'], PRIV],
    terkait: ['gambar-ke-svg', 'svg-ke-pdf', 'gambar-ke-ico', 'png-ke-jpg', 'qr-code'],
  },
  {
    id: 'gambar-ke-ico', cat: 'img', ikon: 'app-window', name: 'Favicon & ICO', short: 'Ubah logo jadi ikon situs dan ikon Windows.', kata: 'png to ico favicon generator ikon website folder windows',
    title: 'PNG ke ICO: Buat Favicon Situs dan Ikon Windows', desc: 'Ubah logo jadi file ICO berisi beberapa ukuran, atau unduh paket favicon lengkap dengan ikon Apple, Android, dan kode HTML-nya.',
    js: ['lapis.js', 'foto.js', 't-gambar.js'],
    panel: `${DROP('gambar-ke-ico', { judul: 'Pilih logo', ket: 'Bentuk persegi paling bagus. PNG, JPG, atau SVG', accept: 'image/*,.svg' })}
<div data-kerja hidden><div class="ikon-pra" data-pra></div><div class="opts">${fGeser('gambar-ke-ico', 'sudut', 'Sudut melengkung', 0, 50, 0)}${fWarna('latar', 'Latar', { kosong: 'Transparan' })}${F('Ukuran di dalam ICO', `<div class="checks" data-uk>${[16, 32, 48, 64, 128, 256].map((n) => `<label class="check"><input type="checkbox" value="${n}"${n <= 48 || n === 256 ? ' checked' : ''}><span>${n} px</span></label>`).join('')}</div>`, { lebar: true })}</div></div>
${LARI('Buat ikon')}${P}`,
    how: ['Pilih logo, sebaiknya persegi minimal 256 px.', 'Atur sudut dan latarnya sambil melihat tampilan ukuran kecil.', 'Klik <strong>Buat ikon</strong>, lalu unduh ICO atau paket situsnya.'],
    faq: [['Favicon baru tidak muncul di browser, kenapa?', 'Browser menyimpan ikon lama cukup lama. Buka situsnya di jendela penyamaran, atau tambahkan ?v=2 di alamat ikonnya.'], ['Ukuran apa yang wajib ada?', 'Untuk situs web cukup 16, 32, dan 48 px di ICO, ditambah PNG 180 px untuk iPhone dan 192 serta 512 px untuk Android. Semuanya ada di paket situs.']],
    terkait: ['svg-ke-png', 'crop-foto-bulat', 'kode-warna'],
  },
  {
    id: 'kompres-foto-200kb', cat: 'img', ikon: 'image-down', name: 'Kompres Foto 200 KB', short: 'Untuk syarat unggah CPNS, beasiswa, dan lamaran.', kata: 'compress jpg 200kb kecilkan foto cpns sscasn maksimal 200 kb', tool: 'kompres-gambar',
    title: 'Kompres Foto Jadi 200 KB untuk CPNS dan Lamaran', desc: 'Kecilkan foto sampai di bawah 200 KB dengan kualitas sebaik mungkin. Cocok untuk swafoto dan pas foto SSCASN, beasiswa, dan lamaran kerja.',
    js: ['image-tools.js'], panel: panelLama('kompres-gambar'),
    isi: `<h2>Batas ukuran foto yang sering diminta</h2>${tbl(['Keperluan', 'Ukuran file', 'Format'], [['Pas foto SSCASN', 'maksimal 200 KB', 'JPG'], ['Swafoto SSCASN', 'maksimal 200 KB', 'JPG'], ['Dokumen hasil scan', '200 sampai 1.000 KB', 'PDF'], ['Lamaran kerja online', '200 sampai 500 KB', 'JPG atau PNG']])}<p>Angkanya bisa berubah tiap periode, jadi cek lagi petunjuk di halaman pendaftarannya. Kalau minta PDF, pakai <a href="kompres-pdf-200kb.html">Kompres PDF 200 KB</a>.</p>`,
    how: ['Pilih fotonya. Target sudah diisi 200 KB.', 'Klik <strong>Kompres Gambar</strong>.', 'Unduh hasilnya, lalu periksa apakah wajah atau tulisannya masih jelas.'],
    faq: [['Hasilnya buram, bagaimana?', 'Potong dulu bagian yang tidak perlu dengan <a href="crop-foto.html">Crop Foto</a>. Makin sedikit piksel yang disimpan, makin tajam hasilnya di ukuran file yang sama.'], ['Situsnya minta minimal 100 KB, bagaimana?', 'Isi target mendekati batas atasnya, misalnya 190 KB, supaya hasilnya berada di antara keduanya.'], PRIV],
    terkait: ['kompres-foto-100kb', 'crop-foto', 'ubah-ukuran-gambar', 'kompres-pdf-200kb'],
  },
  {
    id: 'kompres-foto-100kb', cat: 'img', ikon: 'image-down', name: 'Kompres Foto 100 KB', short: 'Untuk formulir yang hanya menerima foto kecil.', kata: 'compress jpg 100kb 50kb kecilkan foto maksimal 100 kb bpjs prakerja', tool: 'kompres-gambar', sembunyi: true,
    title: 'Kompres Foto Jadi 100 KB, 50 KB, atau 20 KB', desc: 'Kecilkan foto sampai di bawah 100 KB, 50 KB, atau 20 KB untuk formulir yang batasnya kecil. Kualitas terbaik dicari otomatis.',
    js: ['image-tools.js'], panel: panelLama('kompres-gambar').replace('value="200" inputmode', 'value="100" inputmode').replace('<button type="button" data-v="100">100 KB</button>', '<button type="button" data-v="20">20 KB</button><button type="button" data-v="50">50 KB</button><button type="button" data-v="100">100 KB</button>'),
    how: ['Pilih fotonya, lalu pilih target 100, 50, atau 20 KB.', 'Klik <strong>Kompres Gambar</strong>.', 'Unduh hasilnya.'],
    faq: [['Berapa ukuran piksel yang cocok untuk 100 KB?', 'Untuk pas foto, 400 × 600 px sudah tajam di 100 KB. Untuk foto dokumen, usahakan lebar 1000 px atau kurang.'], ['Bisakah sampai 20 KB?', 'Bisa untuk foto kecil seperti tanda tangan atau pas foto 200 × 300 px. Foto pemandangan akan terlihat pecah.'], PRIV],
    terkait: ['kompres-foto-200kb', 'ubah-ukuran-gambar', 'crop-foto', 'tanda-tangan'],
  },
  {
    id: 'ukuran-foto', cat: 'img', ikon: 'ruler', name: 'Ukuran Foto 2R, 3R, 4R', short: 'Tabel ukuran cetak foto dalam cm, inci, dan piksel.', kata: 'ukuran foto 4r berapa cm 3r 5r 10r 2x3 3x4 4x6 pas foto pixel polaroid ukuran bingkai',
    title: 'Ukuran Foto 2R, 3R, 4R, 5R, 10R dalam cm dan Piksel', desc: 'Tabel lengkap ukuran foto cetak 2R sampai 24R, pas foto 2×3, 3×4, 4×6, dan polaroid dalam cm, inci, serta piksel yang dibutuhkan.',
    panel: `${tbl(['Ukuran', 'cm', 'inci', 'Piksel untuk hasil tajam'], UKFOTO.map(([n, a, b]) => [n, `${n1(a)} × ${n1(b)}`, `${n1(Math.round(a / 2.54 * 10) / 10)} × ${n1(Math.round(b / 2.54 * 10) / 10)}`, `${Math.round(a / 2.54 * 300 / 10) * 10} × ${Math.round(b / 2.54 * 300 / 10) * 10}`]), [3])}`,
    isi: `<h2>Ukuran pas foto dan polaroid</h2>${tbl(['Jenis', 'Ukuran', 'Piksel (300 DPI)'], [['Pas foto 2×3', '2 × 3 cm', '236 × 354'], ['Pas foto 3×4', '3 × 4 cm', '354 × 472'], ['Pas foto 4×6', '4 × 6 cm', '472 × 709'], ['Polaroid klasik', '8,8 × 10,7 cm', 'gambar 7,9 × 7,9 cm'], ['Instax Mini', '5,4 × 8,6 cm', 'gambar 4,6 × 6,2 cm'], ['Foto dompet', '5,4 × 8,6 cm', '638 × 1016']], [2])}<p>Huruf R berasal dari kata <em>rectangle</em>, dan angkanya kira-kira sisi pendek dalam inci. Studio foto di Indonesia kadang memakai ukuran sedikit berbeda, misalnya 4R ditulis 10 × 15 cm.</p>`,
    how: ['Cari ukurannya di tabel.', 'Bandingkan kolom piksel dengan ukuran fotomu. Kalau pikselnya setengah dari angka itu, hasil cetak masih layak dilihat dari jarak normal.', 'Untuk langsung menyusunnya di A4, buka <a href="cetak-foto.html">Susun Foto untuk Dicetak</a>.'],
    faq: [['4R berapa cm?', '4R berukuran 10,2 × 15,2 cm atau 4 × 6 inci. Ini ukuran foto album yang paling umum.'], ['Foto HP cukup tajam untuk dicetak ukuran berapa?', 'Foto 12 megapiksel (4000 × 3000 px) cukup tajam sampai ukuran 10R, dan masih bagus untuk 16R.'], ['Bingkai 10R untuk foto ukuran berapa?', 'Untuk foto 25,4 × 30,5 cm. Kalau memakai paspartu, fotonya biasanya 8R.']],
    howJudul: 'Cara membaca tabel', terkait: ['cetak-foto', 'foto-polaroid', 'ukuran-kertas', 'ubah-ukuran-gambar'],
  },
];
