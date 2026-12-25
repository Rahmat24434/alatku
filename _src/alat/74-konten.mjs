// Halaman studio konten: editor video, alat video sekali jalan, efek suara, dan musik.
import fs from 'node:fs';
import vm from 'node:vm';
import { DROP, F, fPilih, fGeser, fIsi, fSeg, fWarna, CEK, LARI, LU, e, STUDIO_VIDEO as STUDIO, MESIN_VIDEO as MESIN } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
import { barisTemplat } from './79-templat.mjs';
const P = '{{PESAN}}', KARTU = '<div class="filecard" data-info hidden></div>', DAFTAR = '<ol class="flist" data-list hidden></ol>', LAYAR = '<div data-layar></div>', KET = '<p class="hint" data-ket></p>';
const EF = JSON.parse(fs.readFileSync(new URL('../efek.json', import.meta.url), 'utf8')), GAYAT = (fs.readFileSync(new URL('../../assets/studio-ui.js', import.meta.url), 'utf8').match(/U\.GAYA_TEKS = (\[\[.*?\]\]);/s)[1].match(/\['[^']+', \{/g) || []).length, TPL = (fs.readFileSync(new URL('../../assets/template-video.js', import.meta.url), 'utf8').match(/^  t\('/gm) || []).length;
const V = 'video/*,image/*,.mkv,.heic,.heif', VS = 'video/*,.mkv,.avi,.3gp,.ts,.m4v', FT = 'image/*,.heic,.heif', S = 'audio/*,.m4a,.opus,.ogg,.oga,.flac,.aac,.amr';
// daftar bunyi dan musik dibaca langsung dari skripnya supaya halaman selalu cocok dengan isinya
const kotak = { window: { Alatku: {} }, console, Math, Float32Array, setTimeout }; vm.createContext(kotak); for (const f of ['bunyi.js', 'musik.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), kotak, { filename: f });
const { bunyi: BUNYI, musik: MUSIK } = kotak.window.Alatku, OPM = MUSIK.daftar.map((g) => [g.id, g.nama]);
const FITUR = (l) => `<ul class="fitur-kisi">${l.map(([i, j, k]) => `<li>${LU(i)}<span><b>${j}</b>${k}</span></li>`).join('')}</ul>`;
const MAIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>', EDITOR = '<button type="button" class="btn btn-ghost" data-editor>Sunting di editor lengkap</button>';
const SISI = (id, awal = 1080) => fPilih(id, 'sisi', 'Resolusi hasil', [[720, '720p (lebih cepat)'], [1080, '1080p (tajam)'], [2160, '4K']], awal);
const PRIV = ['Apakah videonya diunggah?', 'Tidak. Semua dikerjakan di HP atau laptopmu sendiri, jadi tidak ada antrean dan video pribadi tetap di tanganmu.'];
const BROWSER = ['Browser apa yang didukung?', 'Chrome dan Edge terbaru di laptop maupun Android. Safari di iPhone butuh iOS 26 ke atas.'];
const LAMA = ['Kenapa prosesnya lama?', 'Karena perangkatmu yang bekerja, bukan server. Laptop biasanya selesai kira-kira secepat durasi videonya, HP lama bisa dua atau tiga kalinya. Jangan tutup tabnya sampai selesai.'];
const HAK = ['Musik dan efek suaranya aman dari hak cipta?', 'Ya. Semuanya digubah langsung oleh browser dari rumus gelombang suara, bukan rekaman orang lain. Boleh dipakai di video yang dimonetisasi, tanpa perlu mencantumkan sumber.'];
const mulaiVideo = (id, { judul = 'Pilih video dan foto', ket = 'Boleh beberapa sekaligus. MP4, MOV, MKV, WebM, JPG, PNG, atau GIF', tambahan = '' } = {}) => `${DROP(id, { judul, ket, accept: V, banyak: true })}
${fSeg('rasio', 'Ukuran video', [['oto', 'Ikut video pertama'], ['9:16', '9:16 TikTok, Reels'], ['4:5', '4:5 Feed'], ['1:1', '1:1 Kotak'], ['16:9', '16:9 YouTube']], 'oto')}
<div class="mulai-studio"><button type="button" class="kartu-mulai" data-lanjut hidden><img alt="" width="46" height="62"><span><b>Lanjutkan proyek terakhir</b><small></small></span></button><button type="button" class="kartu-mulai" data-kosong><span class="ik">${LU('clapperboard')}</span><span><b>Mulai dari kosong</b><small>Buka editornya dulu, bahannya menyusul</small></span></button></div>
${tambahan}${P}`;
const GAYA = (l) => `<div class="gaya-kisi" data-gaya>${l.map(([id, n, k]) => `<button type="button" data-g="${id}" aria-pressed="false"><b>${e(n)}</b><small>${e(k)}</small></button>`).join('')}</div>`;
const RASIO = (awal = '9:16') => fSeg('rasio', 'Ukuran video', [['9:16', '9:16 TikTok, Reels'], ['4:5', '4:5 Feed'], ['1:1', '1:1 Kotak'], ['16:9', '16:9 YouTube']], awal);

export default [
  {
    id: 'edit-video', cat: 'kon', ikon: 'clapperboard', name: 'Editor Video', short: 'Potong, gabung, teks, musik, transisi, efek, dan subtitle.', kata: 'edit video online gratis tanpa watermark capcut web editor video tiktok reels shorts youtube video editor canva inshot kinemaster vn aplikasi edit video laptop tanpa aplikasi tanpa login',
    title: 'Edit Video Online Gratis Tanpa Watermark dan Tanpa Login', desc: `Editor video lengkap di browser: potong, gabung, subtitle, musik, ${TPL} template, ${EF.efek.n} efek, ${EF.transisi.n} transisi, dan ${EF.filter.n} filter. Tanpa watermark, tanpa daftar.`,
    js: ['media.js', 't-editvideo.js'], malas: STUDIO, panel: mulaiVideo('edit-video', { tambahan: barisTemplat() }),
    isi: `<h2>Yang bisa dilakukan</h2>${FITUR([['scissors', 'Potong dan gabung', 'Klip tanpa batas jumlah, urutannya tinggal digeser.'], ['layout-template', `${TPL} template`, 'Jedag jedug, ulang tahun, promo, dan lainnya. Fotomu disusun otomatis.'], ['type', `${EF.judul.n} judul bergerak`, `Ditambah ${GAYAT} gaya teks dan ${EF.animasi.n} animasi, sampai per huruf.`], ['captions', 'Subtitle otomatis', 'Browser mendengarkan videonya lalu menulis ucapannya (Chrome di laptop).'], ['blend', `${EF.transisi.n} transisi`, 'Pudar, zoom, kamera cepat, glitch, kubus 3D, sampai bentuk hati.'], ['palette', `${EF.filter.n} filter dan pengaturan warna`, 'Terang, kontras, hangat, tajam, dan butir film.'], ['wand-sparkles', `${EF.efek.n} efek layar`, 'Zoom beat, VHS, neon, salju, konfeti, cahaya bocor, dan lainnya.'], ['activity', 'Ikut ketukan musik', 'Tempo lagumu dicari otomatis, klip dan efeknya jatuh tepat di ketukan.'], ['music', `Musik dan ${BUNYI.daftar.length} efek suara`, 'Digubah di perangkatmu, bebas klaim hak cipta.'], ['mic', 'Rekam narasi', 'Bicara sambil melihat videonya berjalan.'], ['gauge', 'Kecepatan dan mundur', 'Gerak lambat 0,1x sampai 10x, dan video terbalik.'], ['pipette', 'Latar hijau dan sisipan', 'Tempel video di atas video, hapus latar hijaunya.'], ['smile', 'Stiker, bentuk, dan GIF', 'Emoji, panah, label promo, serta logo sendiri.'], ['download', 'Ekspor sampai 4K', 'MP4 24, 30, atau 60 bingkai per detik, tanpa watermark.']])}`,
    how: ['Pilih video dan foto, editornya langsung terbuka satu layar penuh.', 'Ketuk klip di garis waktu untuk memotong, mengatur kecepatan, filter, dan suaranya. Ketuk tanda + di antara klip untuk transisi.', 'Tambah <strong>Teks</strong>, <strong>Audio</strong>, <strong>Stiker</strong>, atau <strong>Efek</strong> dari deretan alat.', 'Klik <strong>Ekspor</strong>, pilih resolusi, lalu unduh videonya.'],
    faq: [['Benar tanpa watermark?', 'Benar. Tidak ada logo yang ditempel, tidak ada batas jumlah ekspor, dan tidak perlu membuat akun.'], ['Proyeknya bisa dilanjutkan besok?', 'Bisa, selama memakai browser dan perangkat yang sama. Tersimpan otomatis, dan muncul di tombol <strong>Lanjutkan proyek terakhir</strong>.'], ['Berapa panjang video yang sanggup diolah?', 'Di HP, video sampai sekitar 10 menit masih nyaman. Laptop sanggup lebih panjang. Kalau terasa berat, ekspor di 720p.'], HAK, PRIV, BROWSER],
    terkait: ['template-video', 'efek-video', 'gabung-video', 'subtitle-video', 'efek-suara', 'desain-gambar'],
  },
  {
    id: 'gabung-video', cat: 'kon', ikon: 'combine', name: 'Gabung Video', short: 'Satukan beberapa video dan foto jadi satu file.', kata: 'gabung video online menggabungkan 2 video jadi satu merge video joiner satukan video mp4 transisi menyambung video',
    title: 'Gabung Video Online: Satukan Beberapa Video Jadi Satu', desc: 'Satukan beberapa video dan foto jadi satu MP4. Urutannya bisa diatur, bisa diberi transisi dan musik. Tanpa watermark, langsung di HP atau laptop.',
    js: ['media.js', 't-videomudah.js'], malas: STUDIO,
    panel: `${DROP('gabung-video', { judul: 'Pilih video dan foto', ket: 'Pilih dua atau lebih, urutannya bisa diubah', accept: V, banyak: true })}${DAFTAR}<div data-kerja hidden>${LAYAR}${KET}</div>
<div class="opts">${fPilih('gabung-video', 'trans', 'Transisi', [['', 'Tanpa, langsung sambung'], ['pudar', 'Pudar'], ['hitam', 'Lewat hitam'], ['kiri', 'Dorong ke kiri'], ['zoom', 'Zoom masuk'], ['sapu', 'Kamera cepat'], ['lingkar', 'Lingkaran'], ['kabur', 'Kabur'], ['zoomkabur', 'Zoom kabur'], ['putarzoom', 'Berputar'], ['sapuatas', 'Kamera ke atas'], ['kubus', 'Kubus 3D'], ['halaman', 'Membalik halaman'], ['cahayabocor', 'Cahaya bocor'], ['bokehlarut', 'Bokeh'], ['usapkabur', 'Usap halus'], ['cair', 'Cairan'], ['bentukhati', 'Bentuk hati'], ['sobek', 'Sobekan kertas'], ['gulirfilm', 'Rol film'], ['lempar', 'Kartu dilempar'], ['tumpukatas', 'Tumpuk dari bawah']], '')}${fPilih('gabung-video', 'rasio', 'Ukuran', [['oto', 'Ikut video pertama'], ['9:16', '9:16 TikTok, Reels'], ['4:5', '4:5 Feed'], ['1:1', '1:1 Kotak'], ['16:9', '16:9 YouTube']], 'oto')}${fPilih('gabung-video', 'muat', 'Kalau ukurannya beda', [['kabur', 'Utuh, sisinya dikaburkan'], ['hitam', 'Utuh, sisinya hitam'], ['penuh', 'Penuhi layar, tepinya terpotong']], 'kabur')}${fPilih('gabung-video', 'musik', 'Musik latar', [['', 'Tanpa musik'], ...OPM], '')}${fGeser('gabung-video', 'vol', 'Suara asli', 0, 1.5, 1, 0.05)}${SISI('gabung-video')}</div>
${LARI('Gabung video', { lain: EDITOR })}${P}`,
    how: ['Pilih semua video yang mau disatukan.', 'Atur urutannya dengan tombol panah di daftar.', 'Pilih transisi dan musik kalau perlu, lihat hasilnya di pratinjau, lalu klik <strong>Gabung video</strong>.'],
    faq: [['Apakah kualitasnya turun?', 'Kalau semua video direkam dengan HP dan pengaturan yang sama, tanpa transisi dan musik, gambarnya disalin apa adanya sehingga kualitasnya tetap asli dan selesai dalam hitungan detik. Selain itu videonya disusun ulang dengan kualitas tinggi.'], ['Bisa untuk video berbeda ukuran?', 'Bisa. Video tegak dan mendatar disesuaikan ke satu ukuran, sisa ruangnya diisi gambar yang dikaburkan.'], LAMA, PRIV, BROWSER],
    terkait: ['edit-video', 'foto-jadi-video', 'tambah-musik-video', 'potong-video', 'kompres-video'],
  },
  {
    id: 'foto-jadi-video', cat: 'kon', ikon: 'images', name: 'Foto Jadi Video', short: 'Kumpulan foto jadi video dengan musik, termasuk gaya jedag jedug.', kata: 'foto jadi video buat video dari foto dan musik slideshow maker jedag jedug jj foto video kenangan video ulang tahun video pernikahan template capcut foto bergerak preset jj',
    title: 'Foto Jadi Video dengan Musik, Termasuk Jedag Jedug', desc: 'Ubah kumpulan foto jadi video bermusik: gaya jedag jedug, romantis, kenangan, sinematik, atau promo. Otomatis mengikuti ketukan lagu, tanpa watermark.',
    js: ['media.js', 't-videomudah.js'], malas: STUDIO,
    panel: `${DROP('foto-jadi-video', { judul: 'Pilih foto', ket: 'Boleh puluhan sekaligus, video pendek juga bisa', accept: V, banyak: true })}${DAFTAR}
${F('Gaya video', GAYA([['santai', 'Santai', 'Pudar lembut, musik lo-fi'], ['jedag', 'Jedag jedug', 'Potongan pas di ketukan, zoom beat'], ['ceria', 'Ceria', 'Warna segar, konfeti di akhir'], ['romantis', 'Romantis', 'Hati melayang, piano dan biola'], ['kenangan', 'Kenangan', 'Warna film lama, piano tenang'], ['sinematik', 'Sinematik', 'Layar lebar, musik megah'], ['promo', 'Promo jualan', 'Cepat dan tegas, cocok untuk produk'], ['ramadan', 'Ramadan', 'Hangat berkilau, gambus dan rebana']]), { lebar: true })}
<div data-kerja hidden>${LAYAR}${KET}</div>
${RASIO()}
<div class="opts">${fIsi('foto-jadi-video', 'judul', 'Tulisan di awal', '', { contoh: 'Liburan ke Loksado', maks: 60 })}${fIsi('foto-jadi-video', 'tutup', 'Tulisan di akhir', '', { contoh: 'Terima kasih', maks: 60 })}${F('Lama tiap foto', `<select id="foto-jadi-video--d">${[[0, 'Ikut gaya'], [1.5, '1,5 detik'], [2, '2 detik'], [3, '3 detik'], [4, '4 detik'], [5, '5 detik'], [7, '7 detik']].map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>`, { untuk: 'foto-jadi-video--d', attr: 'data-lama' })}${fPilih('foto-jadi-video', 'musik', 'Musik', [['gaya', 'Musik sesuai gaya'], ['file', 'Lagu dari perangkat'], ['tanpa', 'Tanpa musik']], 'gaya')}${F('Ketukan lagu per menit', `<input type="number" id="foto-jadi-video--bpm" value="130" min="60" max="200" inputmode="numeric">`, { untuk: 'foto-jadi-video--bpm', attr: 'data-bpm hidden' })}${fPilih('foto-jadi-video', 'muat', 'Foto', [['penuh', 'Memenuhi layar'], ['pas', 'Utuh, sisinya dikaburkan']], 'penuh')}${SISI('foto-jadi-video')}</div>
${DROP('foto-jadi-video', { judul: 'Lagu sendiri (opsional)', ket: 'MP3, M4A, atau video yang diambil suaranya', accept: `${S},${VS}`, attr: 'data-lagu', k: 'lagu', kelas: 'kecil' })}
${LARI('Buat video', { lain: `<button type="button" class="btn btn-ghost" data-acak>Ganti musiknya</button>${EDITOR}` })}${P}`,
    how: ['Pilih foto-fotonya, urutannya bisa diubah di daftar.', 'Pilih gaya videonya. Musik, transisi, dan geraknya diatur otomatis.', 'Beri tulisan di awal dan akhir kalau perlu, lalu klik <strong>Buat video</strong>.'],
    faq: [['Bagaimana membuat jedag jedug?', 'Pilih gaya <strong>Jedag jedug</strong>. Musiknya digubah sekaligus dengan potongan fotonya, jadi pergantian foto pasti jatuh di ketukan. Klik <strong>Ganti musiknya</strong> sampai ketemu yang pas.'], ['Bisa pakai lagu sendiri?', 'Bisa. Untuk gaya jedag jedug, isi ketukan per menit lagunya supaya potongannya pas. Lagu DJ umumnya 125 sampai 140.'], ['Berapa foto paling banyak?', 'Tidak dibatasi, tetapi 10 sampai 40 foto sudah cukup untuk video satu atau dua menit.'], HAK, PRIV, BROWSER],
    terkait: ['edit-video', 'tambah-musik-video', 'gabung-video', 'musik-latar', 'buat-gif', 'gabung-foto'],
  },
  {
    id: 'tambah-musik-video', cat: 'kon', ikon: 'music', name: 'Tambah Musik ke Video', short: 'Pasang lagu atau ganti suara video tanpa menurunkan kualitas.', kata: 'tambah musik ke video online menambahkan lagu ke video ganti suara video add music to video backsound video tempel lagu',
    title: 'Tambah Musik ke Video Online Tanpa Watermark', desc: 'Tambahkan lagu atau musik latar ke video. Volume musik dan suara asli bisa diatur, musik mengecil saat ada yang bicara. Kualitas gambarnya tetap asli.',
    js: ['media.js', 't-videomudah.js'], malas: STUDIO,
    panel: `${DROP('tambah-musik-video', { judul: 'Pilih video', ket: 'MP4, MOV, MKV, WebM, dan lainnya', accept: VS })}${KARTU}<div data-kerja hidden>${LAYAR}
<div class="opts">${fPilih('tambah-musik-video', 'musik', 'Musik', [['file', 'Lagu dari perangkat'], ...OPM.map(([a, b]) => [a, b + ' (buatan sini)'])], 'lofi')}${F('Mulai dari detik ke', `<input type="text" id="tambah-musik-video--mulai" value="00:00" inputmode="decimal" autocomplete="off">`, { untuk: 'tambah-musik-video--mulai', attr: 'data-mulai hidden', ket: 'Bagian lagu yang jadi awal' })}${fGeser('tambah-musik-video', 'vm', 'Volume musik', 0, 1.5, 0.6, 0.05)}${fGeser('tambah-musik-video', 'vv', 'Volume suara asli', 0, 1.5, 1, 0.05)}</div>
${DROP('tambah-musik-video', { judul: 'Pilih lagunya', ket: 'MP3, M4A, WAV, atau video yang diambil suaranya', accept: `${S},${VS}`, attr: 'data-lagu', k: 'lagu', kelas: 'kecil' })}
<div class="checks">${CEK('tambah-musik-video', 'redam', 'Musik mengecil saat ada yang bicara', true)}${CEK('tambah-musik-video', 'halus', 'Pelan di awal dan akhir', true)}</div></div>
${LARI('Pasang musik', { lain: `<button type="button" class="btn btn-ghost" data-acak>Versi lain</button>${EDITOR}` })}${P}`,
    how: ['Pilih videonya.', 'Pilih musik buatan sini, atau <strong>Lagu dari perangkat</strong> untuk memakai lagumu sendiri.', 'Atur volumenya sambil mendengarkan pratinjau, lalu klik <strong>Pasang musik</strong>.'],
    faq: [['Bagaimana mengganti suara asli sepenuhnya?', 'Geser <strong>Volume suara asli</strong> ke 0. Suara lama hilang dan tinggal musiknya.'], ['Kalau lagunya lebih pendek dari video?', 'Lagunya diulang sampai video selesai.'], ['Apakah gambarnya ikut dikompres?', 'Tidak untuk MP4 dan MOV. Gambarnya disalin apa adanya, hanya suaranya yang diganti, jadi selesainya juga cepat.'], HAK, PRIV],
    terkait: ['musik-latar', 'edit-video', 'hapus-suara-video', 'video-ke-mp3', 'efek-suara'],
  },
  {
    id: 'ubah-ukuran-video', cat: 'kon', ikon: 'proportions', name: 'Ubah Ukuran Video', short: 'Jadikan 9:16, 1:1, 4:5, atau 16:9 untuk tiap media sosial.', kata: 'ubah ukuran video 9:16 resize video tiktok rasio video 16:9 ke 9:16 video landscape jadi portrait crop video instagram reels blur samping atas bawah',
    title: 'Ubah Ukuran Video ke 9:16, 1:1, atau 16:9 Online', desc: 'Ubah video mendatar jadi tegak atau sebaliknya untuk TikTok, Reels, Shorts, feed, dan YouTube. Sisinya bisa dikaburkan, diwarnai, atau dipenuhi gambar.',
    js: ['media.js', 't-videomudah.js'], malas: STUDIO,
    panel: `${DROP('ubah-ukuran-video', { judul: 'Pilih video', ket: 'MP4, MOV, MKV, WebM, dan lainnya', accept: VS })}${KARTU}<div data-kerja hidden>${LAYAR}${RASIO()}
${fSeg('muat', 'Isi layarnya', [['kabur', 'Utuh, sisi kabur'], ['warna', 'Utuh, sisi berwarna'], ['penuh', 'Penuhi layar']], 'kabur')}
<div class="opts">${fWarna('latar', 'Warna sisi', { when: 'muat:warna' })}${fGeser('ubah-ukuran-video', 'letak', 'Bagian yang diambil', -1, 1, 0, 0.02, { when: 'muat:penuh' })}${SISI('ubah-ukuran-video')}</div></div>
${LARI('Ubah ukuran', { lain: EDITOR })}${P}`,
    isi: `<h2>Ukuran video tiap media sosial</h2>${tbl(['Dipakai untuk', 'Bentuk', 'Piksel'], [['TikTok, Reels, Shorts, Story, Status WhatsApp', '9:16', '1080 × 1920'], ['Feed Instagram dan Facebook', '4:5', '1080 × 1350'], ['Feed kotak, katalog toko', '1:1', '1080 × 1080'], ['YouTube, laptop, TV, presentasi', '16:9', '1920 × 1080']])}`,
    how: ['Pilih videonya.', 'Pilih bentuk layar yang dituju.', 'Pilih <strong>Utuh, sisi kabur</strong> supaya tidak ada yang terpotong, atau <strong>Penuhi layar</strong> lalu geser bagian yang mau diambil.', 'Klik <strong>Ubah ukuran</strong>.'],
    faq: [['Video mendatar jadi tegak, apa yang hilang?', 'Tidak ada kalau memilih sisi kabur. Kalau memilih Penuhi layar, bagian kiri dan kanan terpotong, jadi geser dulu ke orang atau benda utamanya.'], LAMA, PRIV, BROWSER],
    terkait: ['edit-video', 'kompres-video', 'putar-video', 'ukuran-konten', 'potong-video'],
  },
  {
    id: 'kecepatan-video', cat: 'kon', ikon: 'gauge', name: 'Percepat & Perlambat Video', short: 'Slow motion atau timelapse, nada suaranya tetap wajar.', kata: 'slow motion video online percepat video perlambat video timelapse speed up video 2x kecepatan video gerak lambat',
    title: 'Percepat atau Perlambat Video Online (Slow Motion)', desc: 'Ubah kecepatan video dari 0,1x sampai 10x: slow motion, percepat 2x, atau timelapse. Suara ikut menyesuaikan tanpa jadi seperti tupai. Tanpa watermark.',
    js: ['media.js', 't-videomudah.js'], malas: STUDIO,
    panel: `${DROP('kecepatan-video', { judul: 'Pilih video', ket: 'MP4, MOV, MKV, WebM, dan lainnya', accept: VS })}${KARTU}<div data-kerja hidden>${LAYAR}
<div class="field wide"><span class="label">Kecepatan</span><div class="chips" data-laju>${[[0.25, '0,25x'], [0.5, '0,5x'], [0.75, '0,75x'], [1.25, '1,25x'], [1.5, '1,5x'], [2, '2x'], [3, '3x'], [5, '5x'], [10, '10x']].map(([v, n]) => `<button type="button" data-v="${v}">${n}</button>`).join('')}</div><div class="slider"><input type="range" id="kecepatan-video--laju" min="-3.32" max="3.33" value="1" step="0.01" aria-label="Kecepatan"><output></output></div></div>${KET}
<div class="checks">${CEK('kecepatan-video', 'nada', 'Nada suara ikut berubah')}${CEK('kecepatan-video', 'bisu', 'Tanpa suara')}</div><div class="opts">${SISI('kecepatan-video')}</div></div>
${LARI('Ubah kecepatan', { lain: EDITOR })}${P}`,
    how: ['Pilih videonya.', 'Klik kecepatan yang diinginkan. Di bawah 1x jadi gerak lambat, di atas 1x jadi lebih cepat.', 'Putar pratinjaunya, lalu klik <strong>Ubah kecepatan</strong>.'],
    faq: [['Kenapa gerak lambatnya patah-patah?', 'Video biasa berisi 30 gambar per detik. Pada 0,25x tinggal sekitar 7 gambar per detik. Rekam dengan mode 60 atau 120 fps di HP supaya gerak lambatnya halus.'], ['Hanya sebagian yang mau diperlambat?', 'Buka <strong>Sunting di editor lengkap</strong>, pisahkan bagiannya, lalu atur kecepatan klip itu saja.'], LAMA, PRIV],
    terkait: ['edit-video', 'balik-video', 'potong-video', 'video-ke-gif'],
  },
  {
    id: 'balik-video', cat: 'kon', ikon: 'rewind', name: 'Video Mundur & Bolak-balik', short: 'Putar video terbalik atau jadikan boomerang.', kata: 'reverse video online video mundur video terbalik boomerang instagram bolak balik memutar video dari belakang',
    title: 'Video Mundur Online: Reverse dan Boomerang', desc: 'Putar video dari belakang ke depan, atau buat efek bolak-balik seperti boomerang. Pilih bagiannya, suaranya bisa ikut dibalik. Gratis tanpa watermark.',
    js: ['media.js', 't-videomudah.js'], malas: MESIN,
    panel: `${DROP('balik-video', { judul: 'Pilih video', ket: 'MP4, MOV, MKV, WebM, dan lainnya', accept: VS })}${KARTU}<div data-kerja hidden><div class="pemutar" data-pemutar></div><div data-garis></div>
${fSeg('cara', 'Hasilnya', [['mundur', 'Mundur'], ['bolak', 'Bolak-balik (boomerang)']], 'mundur')}
<div class="opts">${fPilih('balik-video', 'suara', 'Suara', [['tanpa', 'Tanpa suara'], ['balik', 'Ikut dibalik']], 'tanpa', { when: 'cara:mundur' })}${fPilih('balik-video', 'kali', 'Diulang', [[1, '1 kali'], [2, '2 kali'], [3, '3 kali'], [5, '5 kali']], 3, { when: 'cara:bolak' })}${fPilih('balik-video', 'cepat', 'Kecepatan', [[1, 'Normal'], [1.5, '1,5x'], [2, '2x (khas boomerang)']], 1.5, { when: 'cara:bolak' })}</div></div>
${LARI('Buat videonya')}${P}`,
    how: ['Pilih video, lalu geser pegangan biru ke bagian yang mau dibalik.', 'Pilih <strong>Mundur</strong> atau <strong>Bolak-balik</strong>.', 'Klik <strong>Buat videonya</strong>.'],
    faq: [['Berapa panjang bagian yang bisa dibalik?', 'Sampai 2 menit untuk mundur, dan 15 detik untuk bolak-balik. Boomerang paling enak dilihat pada gerakan 1 sampai 3 detik.'], ['Video apa yang bagus dimundurkan?', 'Air yang dituang, orang melompat, cat yang disiram, atau kertas yang disobek.'], LAMA, PRIV],
    terkait: ['kecepatan-video', 'edit-video', 'video-ke-gif', 'potong-video'],
  },
  {
    id: 'subtitle-video', cat: 'kon', ikon: 'captions', name: 'Subtitle Video', short: 'Buat teks berjalan otomatis, dari naskah, atau dari file SRT.', kata: 'subtitle otomatis bahasa indonesia auto caption video tambah subtitle video online teks berjalan caption tiktok srt burn hardsub transkrip video',
    title: 'Subtitle Otomatis Bahasa Indonesia untuk Video, Gratis', desc: 'Tambahkan subtitle ke video: otomatis dari ucapan, dari naskah yang ditempel, atau dari file SRT. Kata yang diucapkan bisa menyala seperti di TikTok.',
    js: ['media.js', 't-editvideo.js'], malas: STUDIO, tool: 'edit-video', atur: { panel: 'subtitle', tab: 'otomatis' }, panel: mulaiVideo('edit-video', { judul: 'Pilih video', ket: 'MP4, MOV, MKV, atau WebM' }),
    isi: `<h2>Tiga cara membuat subtitle</h2>${tbl(['Cara', 'Cocok untuk', 'Yang dibutuhkan'], [['Otomatis', 'Vlog, tutorial, ceramah', 'Chrome atau Edge di laptop, suara jelas'], ['Dari naskah', 'Video dengan naskah siap, atau dari HP', 'Teks ucapannya, waktunya dibagi otomatis'], ['Dari SRT', 'Subtitle yang sudah ada', 'File .srt, bisa juga disimpan jadi .srt']])}`,
    how: ['Pilih videonya, editor terbuka di bagian <strong>Subtitle</strong>.', 'Klik <strong>Dengarkan dan tulis</strong>, atau tempel ucapannya di <strong>Dari naskah</strong>.', 'Periksa tulisannya, lalu pilih tampilannya di <strong>Gaya</strong>: biasa, kata menyala, kotak berjalan, atau satu kata.', 'Klik <strong>Ekspor</strong> untuk menempelkan subtitle ke video, atau <strong>Simpan SRT</strong>.'],
    faq: [['Seberapa tepat subtitle otomatisnya?', 'Ucapan bahasa Indonesia yang jelas umumnya dikenali dengan baik. Nama orang, istilah daerah, dan suara yang tertutup musik perlu dibetulkan sendiri.'], ['Kenapa harus menunggu selama videonya?', 'Karena browser mendengarkan videonya dari awal sampai akhir pada kecepatan normal.'], ['Apakah suaranya dikirim ke internet?', 'Untuk cara otomatis, ya. Chrome memakai layanan pengenal ucapan Google. Cara naskah dan SRT sepenuhnya dikerjakan di perangkatmu.'], BROWSER],
    terkait: ['edit-video', 'suara-ke-teks', 'kompres-video', 'ubah-ukuran-video'],
  },
  {
    id: 'efek-suara', cat: 'kon', ikon: 'audio-lines', name: 'Efek Suara Gratis', short: `${BUNYI.daftar.length} bunyi untuk video: whoosh, boom, ba dum tss, tepuk tangan.`, kata: 'sound effect gratis efek suara lucu download mp3 tanpa copyright whoosh vine boom jeng jeng ba dum tss tepuk tangan drum roll airhorn notifikasi bel suara hujan petir jangkrik',
    title: `${BUNYI.daftar.length} Efek Suara Gratis untuk Video (MP3, Bebas Hak Cipta)`, desc: 'Dengarkan dan unduh efek suara gratis: whoosh, boom, jeng jeng, ba dum tss, tepuk tangan, bedug, hujan, dan lainnya. Format MP3 atau WAV, bebas hak cipta.',
    js: ['media.js', 'bunyi.js', 't-bunyi.js'],
    panel: `<div class="field wide"><label class="label" for="efek-suara--cari">Cari bunyi</label><input type="search" id="efek-suara--cari" data-cari placeholder="Misalnya whoosh, lucu, atau hujan" autocomplete="off"></div>
<div class="chips" data-kel><button type="button" data-v="" aria-pressed="true">Semua</button>${Object.entries(BUNYI.kelompok).map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="false">${e(n)}</button>`).join('')}</div>
<ul class="bunyi-daftar" data-bunyi>${BUNYI.daftar.map((b) => `<li data-b="${b.id}" data-kel="${b.kel}" data-k="${e((b.nama + ' ' + b.kata + ' ' + BUNYI.kelompok[b.kel]).toLowerCase())}"><button type="button" class="bp" aria-label="Putar ${e(b.nama)}">${MAIN}</button><span><b>${e(b.nama)}</b><small>${String(b.d.toFixed(1)).replace('.', ',')} detik</small></span><button type="button" class="btn btn-ghost btn-sm" data-unduh aria-label="Unduh ${e(b.nama)}">Unduh</button></li>`).join('')}</ul>
<p class="hint" data-kosong hidden>Belum ada bunyi seperti itu. Tulis permintaanmu di kolom komentar di bawah.</p>
<div class="opts">${fPilih('efek-suara', 'fmt', 'Format unduhan', [['mp3', 'MP3 (untuk semua aplikasi)'], ['wav', 'WAV (untuk aplikasi edit)']], 'mp3')}</div><div class="actions"><button type="button" class="btn btn-primary" data-semua>Unduh semua (ZIP)</button></div>${P}`,
    how: ['Klik tombol putar untuk mendengar bunyinya.', 'Klik <strong>Unduh</strong> untuk menyimpannya, lalu masukkan ke CapCut, Premiere, atau aplikasi lain.', 'Mau langsung dipakai? Buka <a href="edit-video.html">Editor Video</a>, semua bunyi ini sudah ada di menu Audio.'],
    faq: [HAK, ['Boleh dipakai untuk iklan dan video klien?', 'Boleh, termasuk untuk siaran, gim, dan presentasi. Yang tidak boleh hanya menjual ulang bunyinya sebagai paket efek suara.'], ['Kenapa tidak ada suara tokoh atau potongan film?', 'Karena rekaman itu milik orang lain dan videomu bisa kena klaim. Bunyi di sini dibuat sendiri supaya aman.']],
    terkait: ['musik-latar', 'edit-video', 'pengubah-suara', 'potong-mp3', 'nada-dering'],
  },
  {
    id: 'musik-latar', cat: 'kon', ikon: 'list-music', name: 'Pembuat Musik Latar', short: 'Musik baru sekali klik, panjangnya bisa diatur, bebas klaim.', kata: 'musik latar bebas hak cipta backsound no copyright free music generator musik untuk video lofi musik ramadan dj jedag jedug instrumen gamelan presentasi pembuat musik ai',
    title: 'Musik Latar Bebas Hak Cipta: Buat Sendiri Sekali Klik', desc: 'Buat musik latar untuk video dan presentasi: lo-fi, ceria, sinematik, jedag jedug, piano, Ramadan, sampai gamelan. Panjangnya diatur, unduh MP3 gratis.',
    js: ['media.js', 'bunyi.js', 'musik.js', 't-bunyi.js'],
    panel: `${F('Pilih suasananya', GAYA(MUSIK.daftar.map((g) => [g.id, g.nama, g.ket])), { lebar: true })}
<div class="opts">${fPilih('musik-latar', 'lama', 'Panjang', [[15, '15 detik'], [30, '30 detik'], [60, '1 menit'], [90, '1,5 menit'], [120, '2 menit'], [180, '3 menit'], [300, '5 menit'], [600, '10 menit']], 30)}${fPilih('musik-latar', 'tempo', 'Tempo', [[0.88, 'Lebih pelan'], [1, 'Sesuai gaya'], [1.12, 'Lebih cepat']], 1)}</div>
<div class="checks">${CEK('musik-latar', 'ulang', 'Bisa diulang tanpa putus (untuk latar permainan atau siaran)')}</div>
${LARI('Buat musik', { mati: false })}${P}`,
    how: ['Klik suasana yang cocok, musiknya langsung digubah dan diputar.', 'Belum pas? Klik <strong>Buat versi lain</strong>. Akor, melodi, dan drumnya selalu baru.', 'Unduh MP3, atau WAV kalau mau diolah lagi.'],
    faq: [HAK, ['Bagaimana musiknya dibuat?', 'Browser menyusun akor, bas, drum, dan melodi menurut aturan musik tiap gaya, lalu menghitung bunyinya. Tidak ada rekaman yang dipakai dan tidak ada yang diunduh.'], ['Bisa pas dengan panjang video?', 'Bisa. Pilih panjang yang mendekati, atau pakai langsung di <a href="edit-video.html">Editor Video</a> supaya panjangnya otomatis sama dan musiknya punya penutup.']],
    terkait: ['efek-suara', 'tambah-musik-video', 'edit-video', 'foto-jadi-video', 'gabung-mp3'],
  },
  {
    id: 'pengubah-suara', cat: 'kon', ikon: 'mic-vocal', name: 'Pengubah Suara', short: 'Jadi robot, tupai, raksasa, radio lama, atau bergema.', kata: 'voice changer online ubah suara cowok jadi cewek suara robot suara tupai chipmunk monster telepon efek gema rekam suara lucu',
    title: 'Pengubah Suara Online: Robot, Tupai, Monster, dan Lainnya', desc: 'Rekam atau pilih suara, lalu ubah jadi robot, tupai, raksasa, telepon, radio lama, atau bergema. Dengarkan langsung dan unduh MP3. Gratis tanpa aplikasi.',
    js: ['media.js', 'suara.js', 't-bunyi.js'],
    panel: `<div class="mulai-studio"><button type="button" class="kartu-mulai" data-rekam><span class="ik">${LU('mic')}</span><span><b>Rekam suaraku</b><small>Klik, bicara, lalu klik lagi</small></span></button></div>
${DROP('pengubah-suara', { judul: 'Atau pilih rekaman', ket: 'MP3, M4A, WAV, OGG, atau video', accept: `${S},${VS}` })}${KARTU}
${F('Pilih suaranya', `<div class="gaya-kisi" data-efek>${[['tupai', 'Tupai', 'Tinggi dan cepat'], ['bocah', 'Bocah', 'Seperti anak kecil'], ['cewek', 'Lebih tinggi', 'Naik sedikit, tetap wajar'], ['cowok', 'Lebih berat', 'Turun sedikit, tetap wajar'], ['raksasa', 'Raksasa', 'Berat dan bergema'], ['monster', 'Monster', 'Serak menyeramkan'], ['robot', 'Robot', 'Kaku seperti mesin'], ['alien', 'Alien', 'Bergetar'], ['telepon', 'Telepon', 'Suara dari seberang'], ['radio', 'Radio lama', 'Kresek siaran lawas'], ['toa', 'Toa', 'Pengumuman pengeras suara'], ['gema', 'Gema gua', 'Memantul berulang'], ['aula', 'Aula', 'Ruang besar'], ['kamarmandi', 'Kamar mandi', 'Bergaung pendek'], ['air', 'Dalam air', 'Teredam'], ['studio', 'Suara studio', 'Lebih jernih dan tebal']].map(([id, n, k]) => `<button type="button" data-e="${id}" aria-pressed="false"><i>${MAIN}</i><b>${n}</b><small>${k}</small></button>`).join('')}</div>`, { lebar: true })}
<div data-kerja hidden><div class="opts">${fGeser('pengubah-suara', 'nada', 'Tinggi nada', -12, 12, 0)}${fGeser('pengubah-suara', 'tempo', 'Kecepatan bicara', 0.6, 1.6, 1, 0.05)}${fPilih('pengubah-suara', 'fmt', 'Format hasil', [['mp3', 'MP3'], ['m4a', 'M4A'], ['wav', 'WAV']], 'mp3')}</div></div>
${LARI('Simpan suara ini')}${P}`,
    how: ['Klik <strong>Rekam suaraku</strong>, atau pilih rekaman yang sudah ada.', 'Klik salah satu suara untuk langsung mendengarnya.', 'Atur tinggi nada kalau perlu, lalu klik <strong>Simpan suara ini</strong>.'],
    faq: [['Bisa mengubah suara di dalam video?', 'Bisa. Buka <a href="edit-video.html">Editor Video</a>, ketuk klipnya, pilih Suara, lalu Ubah suara.'], ['Apakah rekamannya diunggah?', 'Tidak. Suaramu direkam dan diolah di perangkat sendiri.'], ['Bolehkah dipakai untuk menipu orang?', 'Jangan. Alat ini untuk konten, dongeng, dan bercanda. Menyamar untuk menipu adalah tindak pidana.']],
    terkait: ['rekam-suara', 'efek-suara', 'ubah-tempo-lagu', 'hapus-noise-suara'],
  },
  {
    id: 'hapus-noise-suara', cat: 'kon', ikon: 'audio-waveform', name: 'Hapus Noise Suara', short: 'Buang desis, dengung kipas, dan suara latar rekaman.', kata: 'hapus noise audio online noise remover menghilangkan suara bising video bersihkan suara rekaman desis dengung kipas ac podcast jernihkan suara',
    title: 'Hapus Noise Audio dan Video Online: Suara Lebih Jernih', desc: 'Bersihkan desis, dengung AC, dan kipas dari rekaman suara atau video. Volumenya diratakan sekalian. Unduh MP3, WAV, atau video dengan suara yang bersih.',
    js: ['media.js', 'suara.js', 't-bunyi.js'],
    panel: `${DROP('hapus-noise-suara', { judul: 'Pilih rekaman atau video', ket: 'MP3, M4A, WAV, MP4, MOV, dan lainnya', accept: `${S},${VS}` })}${KARTU}<div data-kerja hidden><div class="pemutar" data-pemutar></div>
${fSeg('kuat', 'Seberapa kuat', [['0.45', 'Ringan'], ['0.68', 'Sedang'], ['0.88', 'Kuat']], '0.68')}
<div class="opts">${F('Simpan sebagai', `<select id="hapus-noise-suara--fmt"><option value="mp3">MP3</option><option value="m4a">M4A</option><option value="wav">WAV</option><option value="video" data-video hidden>Video dengan suara bersih (MP4)</option></select>`, { untuk: 'hapus-noise-suara--fmt' })}</div><div class="checks">${CEK('hapus-noise-suara', 'ratakan', 'Ratakan volume suara', true)}</div></div>
${LARI('Bersihkan suara')}${P}`,
    how: ['Pilih rekaman atau videonya.', 'Mulai dari <strong>Sedang</strong>. Kalau suaranya terdengar seperti dalam air, turunkan ke <strong>Ringan</strong>.', 'Klik <strong>Bersihkan suara</strong>, bandingkan, lalu unduh.'],
    faq: [['Bising apa yang bisa dibuang?', 'Yang terus-menerus dan suaranya tetap: desis mikrofon, AC, kipas, dan dengung listrik. Suara yang berubah-ubah seperti klakson, orang lain bicara, atau musik tidak bisa dipisahkan.'], ['Bagaimana supaya hasilnya paling bagus?', 'Sisakan satu atau dua detik hening di rekaman. Dari bagian itulah suara bisingnya dikenali.'], PRIV],
    terkait: ['pengubah-suara', 'rekam-suara', 'perbesar-volume-mp3', 'edit-video'],
  },
];
