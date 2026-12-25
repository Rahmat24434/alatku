// Alat video sekali jalan bagian dua, hapus objek, dan pembuat stiker.
import fs from 'node:fs';
import vm from 'node:vm';
import { DROP, F, fPilih, fGeser, fIsi, fSeg, fWarna, CEK, LARI, LU, STAGE, FMT, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}', KARTU = '<div class="filecard" data-info hidden></div>', DAFTAR = '<ol class="flist" data-list hidden></ol>', LAYAR = '<div data-layar></div>', KET = '<p class="hint" data-ket></p>', GARIS = '<div data-garis></div>', PEMUTAR = '<div data-pemutar></div>';
const V = 'video/*,image/*,.mkv,.heic,.heif', VS = 'video/*,.mkv,.avi,.3gp,.ts,.m4v', FT = 'image/*,.heic,.heif', S = 'audio/*,video/*,.m4a,.opus,.ogg,.oga,.flac,.aac,.amr';
const MESIN = ['lapis.js', 'suara.js', 'bunyi.js', 'musik.js', 'foto.js', 'mesin-video.js'], STUDIO = [...MESIN, 'ucapan.js', 'ikon-studio.js', 'studio-ui.js', 'studio.js', 'studio.css'], JSV = ['foto.js', 'lapis.js', 'media.js', 't-videomudah.js', 't-videolain.js'];
const kotak = { window: { Alatku: {} }, console, Math, Float32Array, setTimeout }; vm.createContext(kotak); for (const f of ['bunyi.js', 'musik.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), kotak, { filename: f }); const OPM = kotak.window.Alatku.musik.daftar.map((g) => [g.id, g.nama]);
const EDITOR = '<button type="button" class="btn btn-ghost" data-editor>Sunting di editor lengkap</button>';
const SISI = (id, awal = 1080) => fPilih(id, 'sisi', 'Resolusi hasil', [[720, '720p (lebih cepat)'], [1080, '1080p (tajam)'], [2160, '4K']], awal);
const LETAK = (nama, awal, label) => F(label, `<div class="letak9" role="group" aria-label="${label}" data-letak="${nama}">${[['ka', 'Kiri atas'], ['ta', 'Tengah atas'], ['na', 'Kanan atas'], ['kt', 'Kiri tengah'], ['tt', 'Tengah'], ['nt', 'Kanan tengah'], ['kb', 'Kiri bawah'], ['tb', 'Tengah bawah'], ['nb', 'Kanan bawah']].map(([v, n]) => `<button type="button" data-v="${v}" title="${n}" aria-label="${n}" aria-pressed="${v === awal}"></button>`).join('')}</div>`);
const RASIO = (awal, tambah = []) => fSeg('rasio', 'Ukuran video', [...tambah, ['9:16', '9:16 TikTok, Reels'], ['4:5', '4:5 Feed'], ['1:1', '1:1 Kotak'], ['16:9', '16:9 YouTube']], awal);
const HURUF = [['poppins', 'Poppins'], ['montserrat', 'Montserrat tebal'], ['anton', 'Anton'], ['bebas', 'Bebas Neue'], ['playfair', 'Playfair'], ['lobster', 'Lobster'], ['pacifico', 'Pacifico'], ['dancing', 'Dancing Script']];
const PRIV = ['Apakah videonya diunggah?', 'Tidak. Semua dikerjakan di HP atau laptopmu sendiri, jadi tidak ada antrean dan video pribadi tetap di tanganmu.'], PRIVF = ['Fotonya diunggah?', 'Tidak. Fotonya diolah di browsermu sendiri dan tidak dikirim ke mana pun.'];
const LAMA = ['Kenapa prosesnya lama?', 'Karena perangkatmu yang bekerja, bukan server. Laptop biasanya selesai kira-kira secepat durasi videonya, HP lama bisa dua atau tiga kalinya. Jangan tutup tabnya sampai selesai.'];
const pilihV = (id, judul = 'Pilih video', ket = 'MP4, MOV, MKV, WebM, dan lainnya') => DROP(id, { judul, ket, accept: VS });

export default [
  {
    id: 'teks-di-video', cat: 'kon', ikon: 'type', name: 'Tambah Teks di Video', short: 'Tulisan bergaya dan bergerak, letaknya tinggal digeser.', kata: 'tambah tulisan di video menambahkan teks ke video edit teks video tulisan bergerak judul video caption video online add text to video',
    title: 'Tambah Teks di Video Online, Gratis Tanpa Watermark', desc: 'Tulis judul atau keterangan di atas video, pilih dari 24 gaya teks, geser letaknya langsung di layar, dan atur kapan muncul. Hasil MP4 tanpa watermark.',
    js: JSV, malas: STUDIO,
    panel: `${pilihV('teks-di-video')}${KARTU}<div data-kerja hidden>${LAYAR}<p class="hint">Seret tulisannya di layar untuk memindahkan.</p>
<div class="chips pilih-teks" data-daftar></div>
${F('Tulisannya', '<textarea id="teks-di-video--teks" rows="2" maxlength="300">Tulis di sini</textarea>', { untuk: 'teks-di-video--teks', lebar: true })}
<div class="field wide"><span class="label">Gaya</span><div class="gt-kisi" data-gayateks></div></div>
<div class="opts">${fGeser('teks-di-video', 'ukuran', 'Ukuran', 3, 24, 8, 0.5)}${fPilih('teks-di-video', 'animasi', 'Cara muncul', [['', 'Langsung ada'], ['pudar', 'Pudar'], ['naik', 'Naik dari bawah'], ['pop', 'Pop'], ['pantul', 'Memantul'], ['ketik', 'Mengetik'], ['kata', 'Kata per kata'], ['besar', 'Membesar'], ['kiri', 'Dari kiri']], 'pop')}${LETAK('posisi', 'tb', 'Letak')}${SISI('teks-di-video')}</div>
<div class="field wide"><span class="label">Kapan tulisan ini tampil</span>${GARIS}</div></div>
${LARI('Buat video', { lain: EDITOR })}${P}`,
    how: ['Pilih videonya, lalu ganti tulisannya.', 'Pilih gaya, ukuran, dan letaknya. Bisa juga diseret langsung di pratinjau.', 'Geser pegangan biru untuk menentukan kapan tulisan itu muncul dan hilang.', 'Klik <strong>+ Teks</strong> kalau perlu lebih dari satu, lalu klik <strong>Buat video</strong>.'],
    faq: [['Bisa membuat tulisan mengikuti ucapan?', 'Bisa, lewat <a href="subtitle-video.html">Subtitle Video</a>. Alat itu menulis ucapannya otomatis dan mengatur waktunya.'], ['Tulisannya tertutup tombol TikTok. Harus di mana?', 'Hindari seperempat bagian bawah dan pinggir kanan. Bagian tengah agak ke atas paling aman.'], ['Mutu videonya turun?', 'Videonya dibuat ulang dengan mutu tinggi, jadi bedanya hampir tidak terlihat. Pilih resolusi yang sama dengan aslinya.'], LAMA, PRIV],
    terkait: ['subtitle-video', 'edit-video', 'watermark-video', 'desain-gambar', 'ubah-ukuran-video'],
  },
  {
    id: 'watermark-video', cat: 'kon', ikon: 'stamp', name: 'Watermark & Logo Video', short: 'Tempel nama akun atau logo di video, bisa berpindah-pindah.', kata: 'watermark video online tambah logo di video tempel nama akun video anti maling konten watermark bergerak cara membuat watermark video tiktok',
    title: 'Tambah Watermark dan Logo di Video Online Gratis', desc: 'Tempel nama akun atau logo ke video supaya tidak dicuri orang. Letak, ukuran, dan transparansi bisa diatur, bisa berpindah sendiri atau memenuhi layar.',
    js: JSV, malas: STUDIO,
    panel: `${pilihV('watermark-video')}${KARTU}<div data-kerja hidden>${LAYAR}
${fSeg('jenis', 'Yang ditempel', [['teks', 'Tulisan'], ['logo', 'Gambar logo']], 'teks')}
<div class="opts">${fIsi('watermark-video', 'teks', 'Tulisan', '@namaakunmu', { when: 'jenis:teks', maks: 60 }).replace(' hidden>', '>')}${fPilih('watermark-video', 'huruf', 'Huruf', HURUF, 'poppins', { when: 'jenis:teks' }).replace(' hidden>', '>')}${fWarna('warna', 'Warna tulisan', { when: 'jenis:teks' }).replace(' hidden>', '>')}
<div class="field wide" data-when="jenis:logo" hidden>${DROP('watermark-video', { judul: 'Pilih gambar logo', ket: 'PNG dengan latar transparan paling bagus', accept: FT, attr: 'data-logo', k: 'logo', kelas: 'kecil' })}</div>
${fGeser('watermark-video', 'ukuran', 'Ukuran', 5, 80, 18)}${fGeser('watermark-video', 'tembus', 'Ketebalan', 10, 100, 70, 5)}${fPilih('watermark-video', 'gerak', 'Tampilan', [['', 'Diam di satu tempat'], ['pindah', 'Berpindah-pindah (susah dipotong)'], ['ubin', 'Berulang memenuhi layar']], '')}${LETAK('posisi', 'nb', 'Letak')}${SISI('watermark-video')}</div></div>
${LARI('Pasang watermark', { lain: EDITOR })}${P}`,
    how: ['Pilih videonya, lalu tulis nama akunmu atau pilih gambar logo.', 'Atur ukuran, ketebalan, dan letaknya. Bisa diseret langsung di layar.', 'Klik <strong>Pasang watermark</strong> dan unduh hasilnya.'],
    faq: [['Mana yang paling susah dihapus orang?', 'Yang berpindah-pindah. Kalau diam di pojok, orang tinggal memotong pinggir videonya.'], ['Logo saya punya kotak putih di belakangnya', 'Hapus dulu latarnya lewat <a href="hapus-background.html">Hapus Background</a>, simpan sebagai PNG, lalu pilih file itu.'], ['Bisa menghapus watermark orang lain?', 'Tidak disediakan. Watermark dipasang pemiliknya untuk menjaga karyanya.'], LAMA, PRIV],
    terkait: ['watermark-foto', 'teks-di-video', 'edit-video', 'buat-logo', 'crop-video'],
  },
  {
    id: 'crop-video', cat: 'kon', ikon: 'crop', name: 'Crop Video', short: 'Buang pinggir video, ambil bagian yang perlu saja.', kata: 'crop video online potong bingkai video memotong pinggir video hilangkan garis hitam video crop video tiktok crop frame video mp4 zoom video',
    title: 'Crop Video Online: Potong Pinggir dan Bingkai Video', desc: 'Buang pinggir hitam atau bagian yang mengganggu dari video. Geser kotaknya, pilih bebas atau 9:16, 4:5, 1:1, 16:9, lalu unduh MP4 tanpa watermark.',
    js: JSV, malas: MESIN,
    panel: `${pilihV('crop-video')}${KARTU}<div data-kerja hidden>${fSeg('rasio', 'Bentuk potongan', [['bebas', 'Bebas'], ['9:16', '9:16'], ['4:5', '4:5'], ['1:1', '1:1'], ['16:9', '16:9'], ['4:3', '4:3']], 'bebas')}${STAGE('Bidang potong video. Seret sudut kotaknya')}
<div class="opts">${fGeser('crop-video', 'saat', 'Lihat di menit', 0, 1, 0.05, 0.002, { lebar: true })}</div>${KET}</div>
${LARI('Crop video')}${P}`,
    how: ['Pilih videonya.', 'Seret sudut kotak ke bagian yang mau diambil. Geser <strong>Lihat di menit</strong> untuk memastikan tidak ada yang terpotong di bagian lain.', 'Klik <strong>Crop video</strong>.'],
    faq: [['Bedanya dengan potong video?', '<a href="potong-video.html">Potong Video</a> memotong durasinya. Crop memotong gambarnya, durasinya tetap.'], ['Mau dari mendatar jadi tegak tanpa terpotong?', 'Pakai <a href="ubah-ukuran-video.html">Ubah Ukuran Video</a>. Videonya tetap utuh, sisanya diisi latar kabur.'], ['Hasilnya jadi buram?', 'Kalau bagian yang diambil kecil lalu ditonton satu layar penuh, gambarnya memang terlihat lebih lembut. Rekam dengan resolusi tinggi kalau berencana memotongnya.'], LAMA, PRIV],
    terkait: ['potong-video', 'ubah-ukuran-video', 'putar-video', 'edit-video', 'crop-foto'],
  },
  {
    id: 'pecah-video', cat: 'kon', ikon: 'scissors-line-dashed', name: 'Pecah Video Jadi Part', short: 'Bagi video panjang jadi beberapa bagian untuk status WA.', kata: 'potong video untuk status wa 30 detik 60 detik 90 detik bagi video jadi beberapa bagian split video part 1 part 2 potong video otomatis story wa panjang memecah video',
    title: 'Pecah Video Jadi Beberapa Part untuk Status WA', desc: 'Bagi video panjang otomatis per 30, 60, atau 90 detik untuk status WhatsApp dan story. Bisa diberi tulisan Part 1, Part 2, dan diunduh sekaligus.',
    js: JSV, malas: [...MESIN],
    panel: `${pilihV('pecah-video')}${KARTU}<div data-kerja hidden>${PEMUTAR}${fSeg('cara', 'Cara membagi', [['detik', 'Tiap sekian detik'], ['jumlah', 'Jadi sekian bagian']], 'detik')}
<div class="opts">${fPilih('pecah-video', 'detik', 'Panjang tiap bagian', [[15, '15 detik'], [30, '30 detik'], [60, '60 detik'], [90, '90 detik'], [180, '3 menit'], [600, '10 menit'], [0, 'Tentukan sendiri']], 60, { when: 'cara:detik' }).replace(' hidden>', '>')}${fIsi('pecah-video', 'lain', 'Berapa detik', '45', { tipe: 'number', min: 1 })}${fIsi('pecah-video', 'jumlah', 'Jumlah bagian', '3', { tipe: 'number', min: 2, atas: 60, when: 'cara:jumlah' })}${fPilih('pecah-video', 'mutu', 'Cara memotong', [['tepat', 'Tepat di detiknya'], ['cepat', 'Cepat, titik potong bisa bergeser sedikit']], 'tepat')}</div>
<div class="tbtns">${CEK('pecah-video', 'label', 'Tulis Part 1, Part 2, dan seterusnya di video')}</div>${KET}</div>
${LARI('Pecah video')}${P}`,
    how: ['Pilih video yang panjang.', 'Pilih panjang tiap bagian sesuai batas aplikasinya.', 'Klik <strong>Pecah video</strong>. Di HP, bagikan langsung ke WhatsApp. Di laptop, unduh ZIP-nya.', 'Unggah mulai dari part 1 supaya urutannya benar.'],
    faq: [['Berapa detik batas status WhatsApp?', 'Batasnya pernah berubah dan bisa berbeda antarversi. Coba 60 detik dulu. Kalau videonya terpotong saat dipilih, pakai 30 detik.'], ['Video saya hanya terkirim sebagian di status', 'Itu karena panjangnya melewati batas, jadi sisanya dibuang. Pecah dulu di sini, lalu pilih semua bagiannya sekaligus saat membuat status.'], ['Kenapa ada pilihan cepat?', 'Cara cepat menyalin videonya tanpa diolah ulang, jadi selesai dalam hitungan detik dan mutunya sama persis. Akibatnya, potongan hanya bisa jatuh di titik tertentu dan ada bagian yang sedikit terulang.'], PRIV],
    terkait: ['potong-video', 'kompres-video', 'edit-video', 'teks-di-video', 'gabung-video'],
  },
  {
    id: 'kolase-video', cat: 'kon', ikon: 'layout-panel-left', name: 'Kolase Video', short: 'Beberapa video tampil bersamaan dalam satu layar.', kata: 'kolase video gabung 2 video kiri kanan video berdampingan split screen video satu layar before after video reaction video picture in picture duet',
    title: 'Kolase Video: Gabung 2 Video Kiri Kanan Satu Layar', desc: 'Tampilkan 2 sampai 6 video atau foto bersamaan dalam satu layar: kiri kanan, atas bawah, atau gambar dalam gambar. Cocok untuk sebelum sesudah dan reaksi.',
    js: JSV, malas: STUDIO,
    panel: `${DROP('kolase-video', { judul: 'Pilih 2 sampai 6 video atau foto', ket: 'Urutannya bisa diubah sesudahnya', accept: V, banyak: true })}${DAFTAR}<div data-kerja hidden>${LAYAR}${KET}
${F('Susunan', '<div class="pola-pilih" data-tata></div>', { lebar: true })}${RASIO('9:16')}
<div class="opts">${fGeser('kolase-video', 'jarak', 'Jarak', 0, 6, 1, 0.5)}${fGeser('kolase-video', 'sudut', 'Sudut melengkung', 0, 60, 0, 2)}${fWarna('warna', 'Warna sela')}${fPilih('kolase-video', 'suara', 'Suara dari', [['semua', 'Semua video'], ['', 'Tanpa suara asli']], 'semua')}${fPilih('kolase-video', 'lama', 'Panjang video', [['panjang', 'Ikut yang terpanjang'], ['pendek', 'Ikut yang terpendek']], 'panjang')}${fPilih('kolase-video', 'musik', 'Musik latar', [['', 'Tanpa musik'], ...OPM], '')}${SISI('kolase-video')}</div></div>
${LARI('Buat kolase', { lain: EDITOR })}${P}`,
    how: ['Pilih dua sampai enam video. Foto juga boleh dicampur.', 'Pilih susunan dan ukuran layarnya.', 'Seret gambar di pratinjau kalau bagian pentingnya terpotong.', 'Tentukan suara siapa yang dipakai, lalu klik <strong>Buat kolase</strong>. Video yang lebih pendek diulang sampai yang terpanjang selesai.'],
    faq: [['Bisa untuk video reaksi?', 'Bisa. Pilih susunan <strong>Gambar dalam gambar</strong>, taruh video utama di urutan pertama dan wajahmu di urutan kedua.'], ['Mau disambung, bukan ditampilkan bersamaan', 'Pakai <a href="gabung-video.html">Gabung Video</a>.'], ['Videonya tersendat saat dipratinjau', 'Memutar beberapa video sekaligus cukup berat, terutama di HP. Hasil akhirnya tetap lancar karena dibuat gambar demi gambar.'], LAMA, PRIV],
    terkait: ['gabung-video', 'gabung-foto', 'edit-video', 'ubah-ukuran-video', 'foto-jadi-video'],
  },
  {
    id: 'green-screen-video', cat: 'kon', ikon: 'pipette', name: 'Ganti Latar Green Screen', short: 'Hapus latar hijau di video lalu ganti foto atau video lain.', kata: 'green screen online ganti background video hapus latar hijau chroma key video layar hijau blue screen efek green screen tiktok ganti latar belakang video',
    title: 'Ganti Background Video Green Screen Online Gratis', desc: 'Hapus latar hijau atau biru dari video, lalu ganti dengan foto, video, atau warna. Ukuran dan letak orangnya bisa digeser. Tanpa aplikasi dan watermark.',
    js: JSV, malas: STUDIO,
    panel: `${pilihV('green-screen-video', 'Pilih video berlatar hijau', 'Atau biru. MP4, MOV, MKV, WebM, dan lainnya')}${KARTU}<div data-kerja hidden>${LAYAR}
<div class="field wide">${DROP('green-screen-video', { judul: 'Pilih latar baru', ket: 'Foto atau video. Kosongkan untuk memakai warna polos', accept: V, attr: 'data-latarfile', k: 'latar', kelas: 'kecil' })}</div>
${RASIO('latar', [['latar', 'Ikut latarnya'], ['video', 'Ikut videonya']])}
<div class="opts">${fGeser('green-screen-video', 'kuat', 'Kekuatan hapus', 5, 45, 19)}${fGeser('green-screen-video', 'halus', 'Kehalusan tepi', 1, 30, 9)}${fGeser('green-screen-video', 'besar', 'Besar orangnya', 20, 200, 100, 2)}${fWarna('kunci', 'Warna yang dihapus', { pilihan: ['#17a34a', '#1463e8'] })}${fWarna('latar', 'Warna latar polos')}${fGeser('green-screen-video', 'volb', 'Suara video latar', 0, 1, 0, 0.05)}${SISI('green-screen-video')}</div></div>
${LARI('Ganti latar', { lain: EDITOR })}${P}`,
    isi: '<h2>Supaya hasilnya rapi</h2><ul><li>Kainnya rata, tidak kusut, dan tidak mengilap.</li><li>Terangi kainnya merata. Bayangan membuat warna hijaunya belang.</li><li>Berdiri satu sampai dua meter di depan kain supaya pantulan hijau tidak mengenai badan.</li><li>Jangan memakai baju atau kerudung sewarna kainnya.</li></ul>',
    how: ['Pilih video yang direkam di depan kain hijau atau biru. Warnanya dikenali otomatis.', 'Pilih foto atau video untuk latar barunya.', 'Kalau masih ada sisa hijau, naikkan <strong>Kekuatan hapus</strong>. Kalau badannya ikut hilang, turunkan.', 'Seret orangnya ke tempat yang pas, lalu klik <strong>Ganti latar</strong>.'],
    faq: [['Tidak punya kain hijau, bisa?', 'Belum bisa untuk video. Untuk foto, latar apa pun bisa dihapus lewat <a href="hapus-background.html">Hapus Background</a>.'], ['Video saya sudah punya efek green screen di TikTok', 'Yang dibutuhkan adalah rekaman aslinya, sebelum latarnya diganti.'], LAMA, PRIV],
    terkait: ['hapus-background', 'edit-video', 'kolase-video', 'teleprompter', 'rekam-layar'],
  },
  {
    id: 'mp3-ke-mp4', cat: 'kon', ikon: 'audio-lines', name: 'Lagu Jadi Video (MP3 ke MP4)', short: 'MP3 jadi video dengan sampul dan gelombang yang ikut musik.', kata: 'mp3 ke mp4 ubah lagu jadi video audio visualizer online spektrum musik video lirik gelombang suara upload lagu ke youtube podcast jadi video avee player',
    title: 'MP3 ke MP4: Lagu Jadi Video dengan Gelombang Musik', desc: 'Ubah MP3 jadi video MP4 untuk YouTube, Reels, atau status WA. Ada sampul, judul, dan gelombang yang bergerak mengikuti musik. Gratis tanpa watermark.',
    js: JSV, malas: STUDIO,
    panel: `${DROP('mp3-ke-mp4', { judul: 'Pilih lagu atau rekaman', ket: 'MP3, M4A, WAV, OGG, FLAC, atau video', accept: S })}${KARTU}<div data-kerja hidden>${LAYAR}
<div class="field wide">${DROP('mp3-ke-mp4', { judul: 'Pilih gambar sampul', ket: 'Boleh dikosongkan', accept: FT, attr: 'data-cover', k: 'cover', kelas: 'kecil' })}</div>
<div class="opts">${fIsi('mp3-ke-mp4', 'judul', 'Judul', '', { maks: 80 })}${fIsi('mp3-ke-mp4', 'artis', 'Penyanyi atau keterangan', '', { maks: 80 })}</div>
<div class="field wide"><span class="label">Gaya gelombang</span><div class="gaya-kisi" data-gaya>${[['batang', 'Batang', 'Paling umum dipakai'], ['cermin', 'Batang cermin', 'Naik turun dari tengah'], ['garis', 'Gelombang', 'Garis berombak halus'], ['titik', 'Lampu', 'Seperti pengukur suara'], ['lingkar', 'Lingkaran', 'Mengelilingi piringan'], ['tanpa', 'Tanpa gelombang', 'Sampul dan judul saja']].map(([g, n, k]) => `<button type="button" data-g="${g}" aria-pressed="${g === 'batang'}"><b>${n}</b><small>${k}</small></button>`).join('')}</div></div>
<div class="field wide"><span class="label">Warna</span><div class="suasana" data-suasana></div></div>
${RASIO('16:9')}<div class="tbtns">${CEK('mp3-ke-mp4', 'bas', 'Sampul berdenyut mengikuti bas', true)}</div><div class="opts">${SISI('mp3-ke-mp4')}</div></div>
${LARI('Buat video')}${P}`,
    how: ['Pilih lagunya. Judul dan sampulnya diisi otomatis kalau ada di dalam file.', 'Pilih gambar sampul, gaya gelombang, dan warnanya.', 'Pilih ukuran: 16:9 untuk YouTube, 9:16 untuk Reels dan status.', 'Klik <strong>Buat video</strong>.'],
    faq: [['Boleh mengunggah lagu orang ke YouTube?', 'Hanya kalau kamu punya izin. YouTube mengenali lagu otomatis, sehingga videonya bisa diblokir atau iklannya masuk ke pemilik lagu. Untuk musik bebas klaim, coba <a href="musik-latar.html">Pembuat Musik Latar</a>.'], ['Cocok untuk podcast atau ceramah?', 'Cocok. Pilih gaya <strong>Gelombang</strong>, isi judul dan nama pembicaranya, lalu unggah videonya.'], ['Berapa lama membuatnya?', 'Lagu 4 menit biasanya selesai dalam 2 sampai 5 menit di laptop. Pilih 720p kalau ingin lebih cepat.'], PRIV],
    terkait: ['musik-latar', 'foto-jadi-video', 'potong-mp3', 'subtitle-video', 'thumbnail-youtube'],
  },
  {
    id: 'gif-ke-mp4', cat: 'kon', ikon: 'image-play', name: 'GIF ke MP4', short: 'Ubah GIF jadi video supaya bisa jadi status dan story.', kata: 'gif ke mp4 convert gif to video ubah gif jadi video gif ke video wa instagram kirim gif status',
    title: 'GIF ke MP4 Online: Ubah GIF Jadi Video', desc: 'Ubah gambar bergerak GIF jadi video MP4 yang bisa dipasang di status WhatsApp, Instagram, dan TikTok. Jumlah putarannya bisa diatur. Gratis.',
    js: JSV, malas: MESIN,
    panel: `${DROP('gif-ke-mp4', { judul: 'Pilih GIF', ket: 'Gambar bergerak berformat GIF', accept: 'image/gif,.gif' })}${KARTU}<div data-kerja hidden>${LAYAR}${KET}<div class="opts">${fPilih('gif-ke-mp4', 'ulang', 'Diputar berapa kali', [[0, 'Sampai minimal 6 detik'], [1, '1 kali'], [2, '2 kali'], [3, '3 kali'], [5, '5 kali'], [10, '10 kali']], 0)}${fPilih('gif-ke-mp4', 'latar', 'Kalau latarnya transparan', [['#ffffff', 'Putih'], ['#000000', 'Hitam']], '#ffffff')}</div></div>
${LARI('Ubah ke MP4')}${P}`,
    how: ['Pilih file GIF-nya.', 'Tentukan berapa kali diputar.', 'Klik <strong>Ubah ke MP4</strong>.'],
    faq: [['Kenapa GIF saya tidak bergerak di Instagram?', 'Instagram menganggap GIF sebagai foto biasa. Sesudah menjadi MP4, gerakannya ikut tampil.'], ['Mau sebaliknya, video jadi GIF?', 'Pakai <a href="video-ke-gif.html">Video ke GIF</a>.'], PRIV],
    terkait: ['video-ke-gif', 'buat-gif', 'gabung-video', 'edit-video'],
  },
  {
    id: 'buat-stiker', cat: 'kon', ikon: 'sticker', name: 'Buat Stiker WA', short: 'Foto jadi stiker dengan garis tepi dan tulisan.', kata: 'buat stiker wa dari foto sendiri stiker whatsapp online bikin stiker telegram sticker maker foto jadi stiker wa png 512x512 stiker wajah',
    title: 'Buat Stiker WA dari Foto Sendiri Online Gratis', desc: 'Ubah foto jadi stiker WhatsApp dan Telegram: latarnya dihapus otomatis, diberi garis tepi putih dan tulisan, ukuran pas 512×512. Tanpa aplikasi.',
    js: ['foto.js', 'lapis.js', 't-latar.js', 't-stiker.js'], malas: ['latar-worker.js'],
    panel: `${DROP('buat-stiker')}
<div data-kerja hidden>${fSeg('bentuk', 'Bentuk', [['oto', 'Ikut bentuk objeknya'], ['bulat', 'Bulat'], ['kotak', 'Kotak'], ['hati', 'Hati'], ['bintang', 'Bintang']], 'oto')}
${STAGE('Pratinjau stiker. Seret untuk menggeser')}<div class="tbtns tengah"><button type="button" class="btn btn-ghost btn-sm" data-tengah>Kembalikan ke tengah</button></div>
<div class="opts">${fIsi('buat-stiker', 'teks', 'Tulisan', '', { maks: 60, contoh: 'Otw!' })}${fPilih('buat-stiker', 'huruf', 'Huruf', HURUF, 'anton')}${fGeser('buat-stiker', 'ukuran', 'Ukuran tulisan', 40, 180, 100, 5)}${fWarna('isi', 'Warna tulisan')}${fSeg('letak', 'Letak tulisan', [['bawah', 'Bawah'], ['atas', 'Atas']], 'bawah')}
${fGeser('buat-stiker', 'tebal', 'Garis tepi', 0, 28, 11)}${fWarna('tepi', 'Warna garis tepi')}${fGeser('buat-stiker', 'besar', 'Besar gambar', 40, 220, 100, 2)}${fGeser('buat-stiker', 'putar', 'Putar', -180, 180, 0)}</div>
<div class="tbtns">${CEK('buat-stiker', 'bayang', 'Bayangan tipis', true)}</div></div>
${LARI('Simpan stiker')}${P}`,
    isi: `<h2>Memasang stikernya</h2>${tbl(['Aplikasi', 'Caranya'], [['WhatsApp Web', 'Buka chat, klik tanda tambah, pilih stiker baru, lalu pilih file PNG-nya. Sesudah terkirim, ketuk stikernya di HP dan tambahkan ke favorit.'], ['WhatsApp di HP', 'Buka stiker, pilih buat, lalu ambil PNG-nya dari galeri. Atau pakai aplikasi pembuat stiker dan pilih file WebP.'], ['Telegram', 'Buka bot @Stickers, kirim /newpack, lalu kirim file PNG-nya sebagai file.']])}`,
    how: ['Pilih foto dengan objek yang jelas, misalnya wajah, hewan, atau makanan.', 'Tunggu latarnya hilang, lalu atur garis tepi dan tulisannya.', 'Klik <strong>Simpan stiker</strong> dan pilih file sesuai aplikasinya.'],
    faq: [['Kenapa pertama kali agak lama?', 'Browser mengunduh model pemisah latar satu kali. Sesudah itu cepat, bahkan tanpa internet.'], ['Bagian yang hilang terlalu banyak', 'Pilih bentuk <strong>Bulat</strong> atau <strong>Kotak</strong>, atau rapikan dulu di <a href="hapus-background.html">Hapus Background</a>, simpan PNG, lalu buka PNG itu di sini.'], ['Mau dicetak jadi stiker tempel?', 'Unduh PNG besar, lalu susun beberapa buah dalam satu lembar di <a href="cetak-foto.html">Cetak Foto</a>.'], PRIVF],
    terkait: ['hapus-background', 'buat-meme', 'desain-gambar', 'cetak-foto', 'hapus-objek'],
  },
  {
    id: 'hapus-objek', cat: 'img', ikon: 'eraser', name: 'Hapus Objek di Foto', short: 'Coret benda atau orang yang mengganggu, langsung hilang.', kata: 'hapus objek di foto hapus orang di foto online magic eraser menghilangkan benda di foto hapus tulisan di foto tanggal di foto cleanup picture hapus bayangan inpaint',
    title: 'Hapus Objek dan Orang di Foto Online Gratis', desc: 'Coret benda, orang, atau tulisan yang mengganggu di foto, lalu bagian itu diisi otomatis mengikuti sekitarnya. Resolusi tetap, tanpa watermark dan daftar.',
    js: ['foto.js', 't-hapusobjek.js'], malas: ['isi-objek.js'],
    panel: `${DROP('hapus-objek')}
<div data-kerja hidden>${fSeg('alat', 'Cara menandai', [['kuas', 'Kuas'], ['lingkar', 'Lingkari'], ['hapus', 'Hapus tanda']], 'kuas')}
<div class="opts">${fGeser('hapus-objek', 'kuas', 'Besar kuas', 8, 120, 36, 2)}<div class="field"><span class="label">Perbesar</span><div class="tbtns zum"><button type="button" class="btn btn-ghost btn-sm" data-zk aria-label="Perkecil">−</button><span data-zoom>100%</span><button type="button" class="btn btn-ghost btn-sm" data-zm aria-label="Perbesar">+</button></div></div></div>
${STAGE('Foto. Coret benda yang mau dihapus')}
<p class="hint">Coret sampai seluruh bendanya tertutup, termasuk bayangannya. Di HP, cubit dengan dua jari untuk memperbesar.</p>
<div class="actions"><button type="button" class="btn btn-primary" data-run disabled>Hapus yang ditandai</button><button type="button" class="btn btn-ghost" data-lain disabled>Coba hasil lain</button><button type="button" class="btn btn-ghost" data-urung disabled>Urungkan</button><button type="button" class="btn btn-ghost" data-bersih disabled>Bersihkan tanda</button><button type="button" class="btn btn-ghost" data-asli>Tahan untuk lihat aslinya</button></div>
<div class="opts">${FMT('hapus-objek')}</div><div class="actions"><button type="button" class="btn btn-primary" data-simpan disabled>Simpan foto</button></div></div>${P}`,
    how: ['Pilih fotonya, lalu coret benda yang mau dihapus. Untuk benda besar, cukup lingkari.', 'Klik <strong>Hapus yang ditandai</strong>. Kalau kurang pas, klik <strong>Coba hasil lain</strong>.', 'Ulangi untuk benda lain, lalu klik <strong>Simpan foto</strong>.'],
    faq: [['Foto seperti apa yang hasilnya paling bagus?', 'Benda di depan latar yang seragam: langit, dinding, rumput, pasir, laut, lantai, atau kain. Kalau bendanya menutupi wajah atau bangunan, bagian di baliknya tidak bisa ditebak dengan benar.'], ['Masih ada bekasnya', 'Coret lagi bagian bekasnya sedikit lebih lebar, lalu hapus sekali lagi. Benda besar lebih rapi kalau dihapus sebagian demi sebagian.'], ['Boleh untuk menghapus watermark?', 'Pakai untuk fotomu sendiri. Menghapus tanda pemilik dari foto orang lain bisa melanggar hak cipta.'], PRIVF],
    terkait: ['hapus-background', 'perjelas-foto', 'edit-foto', 'crop-foto', 'sensor-foto'],
  },
];
