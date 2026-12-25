// Halaman alat video dan audio.
import { DROP, F, fPilih, fGeser, fIsi, fSeg, CEK, LARI, LU, tArah } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}', KARTU = '<div class="filecard" data-info hidden></div>', MB = ['media.js'];
const V = 'video/*,.mkv,.avi,.3gp,.ts,.flv,.wmv,.m4v', S = 'audio/*,.m4a,.opus,.ogg,.oga,.flac,.aac,.amr';
const VID = (id, o = {}) => DROP(id, { judul: 'Pilih video', ket: 'MP4, MOV, MKV, WebM, dan lainnya', accept: V, ...o });
const LAGU = (id, o = {}) => DROP(id, { judul: 'Pilih lagu atau rekaman', ket: 'MP3, M4A, WAV, OGG, FLAC, atau video', accept: `${S},${V}`, ...o });
const DAFTAR = '<ol class="flist" data-list hidden></ol>', PEMUTAR = '<div class="pemutar" data-pemutar></div>', GARIS = '<div data-garis></div>';
const PRIV = ['Apakah filenya diunggah?', 'Tidak. File diolah di HP atau laptopmu sendiri, jadi tidak ada batas ukuran dari server dan video pribadi tetap di tanganmu.'];
const LAMA = ['Kenapa prosesnya lama?', 'Karena perangkatmu yang bekerja, bukan server. Laptop biasanya mengolah lebih cepat daripada durasi videonya, HP lama bisa beberapa menit. Jangan tutup tabnya sampai selesai.'];
const BROWSER = ['Browser apa yang didukung?', 'Chrome dan Edge terbaru di laptop maupun Android paling lancar. Safari di iPhone butuh iOS versi baru.'];
const FA = (id, awal = 'mp3', tambah = []) => fPilih(id, 'fmt', 'Format hasil', [...tambah, ['mp3', 'MP3'], ['m4a', 'M4A (AAC)'], ['wav', 'WAV (tanpa kompresi)']], awal);

export default [
  {
    id: 'kompres-video', cat: 'av', ikon: 'file-video', name: 'Kompres Video', short: 'Perkecil ukuran video untuk WhatsApp, email, atau unggahan.', kata: 'kompres video online perkecil ukuran video mp4 compress video wa status 16mb 25mb memperkecil resize video hp',
    title: 'Kompres Video Online: Kecilkan MP4 ke 16 MB atau Bebas', desc: 'Perkecil ukuran video MP4 dan MOV tanpa aplikasi. Tentukan batas ukurannya, misalnya 16 MB atau 25 MB, resolusinya diatur otomatis. Gratis, tanpa watermark.',
    js: [...MB, 't-media.js'],
    panel: `${VID('kompres-video')}${KARTU}<div data-kerja hidden>${PEMUTAR}${GARIS}
<div class="opts">${fPilih('kompres-video', 'target', 'Ukuran hasil', [['oto', 'Otomatis, kualitas tetap bagus'], ['8', 'Di bawah 8 MB'], ['10', 'Di bawah 10 MB'], ['16', 'Di bawah 16 MB'], ['25', 'Di bawah 25 MB (email)'], ['50', 'Di bawah 50 MB'], ['100', 'Di bawah 100 MB'], ['lain', 'Tentukan sendiri']], 'oto')}${fIsi('kompres-video', 'lain', 'Batas ukuran (MB)', '20', { tipe: 'number', min: 1 })}${fPilih('kompres-video', 'tinggi', 'Resolusi', [['oto', 'Otomatis'], ['1080', '1080p'], ['720', '720p'], ['480', '480p'], ['360', '360p']], 'oto')}</div><p class="hint" data-ket></p></div>
${LARI('Kompres video')}${P}`,
    isi: `<h2>Patokan ukuran</h2>${tbl(['Untuk', 'Pilih'], [['Dikirim lewat email', 'Di bawah 25 MB'], ['Formulir dan tugas sekolah', 'Ikuti batas di formulirnya, biasanya 10 MB'], ['Status dan grup WhatsApp', 'Otomatis, atau 16 MB kalau sinyal lemah'], ['Arsip pribadi', 'Otomatis, resolusi 1080p']])}<p>Makin panjang videonya, makin kecil kualitas yang tersisa di ukuran yang sama. Memotong bagian yang tidak perlu dengan pegangan biru memberi hasil jauh lebih tajam.</p>`,
    how: ['Pilih video dari galeri atau folder.', 'Pilih batas ukuran. Kalau ragu, biarkan <strong>Otomatis</strong>.', 'Klik <strong>Kompres video</strong>, tunggu sampai selesai, lalu unduh atau bagikan.'],
    faq: [['Apakah kualitasnya turun?', 'Sedikit, dan hampir tidak terlihat di layar HP kalau memakai pilihan otomatis. Pada batas yang sangat kecil, resolusinya diturunkan supaya gambarnya tidak kotak-kotak.'], LAMA, BROWSER, PRIV],
    terkait: ['potong-video', 'konversi-video-mp4', 'video-ke-mp3', 'hapus-suara-video'],
  },
  {
    id: 'potong-video', cat: 'av', ikon: 'scissors', name: 'Potong Video', short: 'Ambil bagian yang penting saja, bisa tanpa menurunkan kualitas.', kata: 'potong video online cut trim video mp4 memotong durasi video cutter pangkas video tiktok story',
    title: 'Potong Video Online Gratis: Cepat dan Tanpa Watermark', desc: 'Potong video MP4, MOV, atau MKV langsung di browser. Geser pegangan ke bagian yang diinginkan, simpan tanpa menurunkan kualitas. Tanpa watermark.',
    js: [...MB, 't-media.js'],
    panel: `${VID('potong-video')}${KARTU}<div data-kerja hidden>${PEMUTAR}${GARIS}${fSeg('cara', 'Cara memotong', [['tepat', 'Tepat di titiknya'], ['cepat', 'Cepat, kualitas asli']], 'tepat')}<p class="hint" data-when="cara:cepat" hidden>Selesai dalam hitungan detik. Awalnya bisa mundur satu atau dua detik karena mengikuti susunan videonya.</p><p class="hint" data-when="cara:tepat">Videonya disusun ulang supaya mulai persis di titik yang kamu pilih.</p></div>
${LARI('Potong video')}${P}`,
    how: ['Pilih videonya, lalu putar untuk mencari bagiannya.', 'Geser dua pegangan biru, atau klik <strong>Pakai posisi putar</strong> saat video sampai di titik yang pas.', 'Klik <strong>Putar potongan</strong> untuk memeriksa, lalu <strong>Potong video</strong>.'],
    faq: [['Pilih Tepat atau Cepat?', '<strong>Cepat</strong> cocok untuk video panjang karena gambarnya hanya disalin. <strong>Tepat</strong> cocok kalau awal potongannya harus pas, misalnya untuk dipadukan dengan lagu.'], ['Bagaimana menghapus bagian tengah?', 'Potong dua kali, bagian awal dan bagian akhir, lalu satukan.'], LAMA, PRIV],
    terkait: ['kompres-video', 'video-ke-gif', 'video-ke-mp3', 'putar-video'],
  },
  {
    id: 'video-ke-mp3', cat: 'av', ikon: 'file-music', name: 'Video ke MP3', short: 'Ambil suara dari video jadi MP3, M4A, atau WAV.', kata: 'convert video ke mp3 mp4 to mp3 ubah video menjadi lagu ambil suara dari video ekstrak audio mov ke mp3',
    title: 'Video ke MP3 Online: Ubah MP4 Jadi Lagu Gratis', desc: 'Ambil suara dari video MP4, MOV, atau MKV dan simpan jadi MP3 sampai 320 kbps, M4A, atau WAV. Bisa banyak video sekaligus, langsung di HP.',
    js: [...MB, 't-media.js'],
    panel: `${VID('video-ke-mp3', { ket: 'Boleh beberapa sekaligus', banyak: true })}${DAFTAR}<div class="opts">${FA('video-ke-mp3')}${fPilih('video-ke-mp3', 'kbps', 'Kualitas', [[128, '128 kbps (kecil)'], [192, '192 kbps (bagus)'], [256, '256 kbps'], [320, '320 kbps (terbaik)']], 192)}</div>
${LARI('Ambil suaranya')}${P}`,
    how: ['Pilih satu atau beberapa video.', 'Pilih MP3 supaya bisa diputar di mana saja.', 'Klik <strong>Ambil suaranya</strong>, dengarkan hasilnya, lalu unduh.'],
    faq: [['Pilih berapa kbps?', '192 kbps sudah bagus untuk lagu. Untuk rekaman ceramah atau rapat, 128 kbps cukup dan ukurannya lebih kecil.'], ['Bisa mengambil dari link YouTube atau TikTok?', 'Tidak. Alat ini bekerja dengan video yang sudah ada di perangkatmu. Gunakan hanya untuk konten milikmu atau yang memang boleh dipakai.'], ['Hanya butuh sebagian lagunya?', 'Setelah jadi MP3, buka <a href="potong-mp3.html">Potong MP3</a> untuk mengambil bagian yang diinginkan.'], PRIV],
    terkait: ['potong-mp3', 'konversi-mp3', 'kompres-video', 'hapus-suara-video'],
  },
  {
    id: 'potong-mp3', cat: 'av', ikon: 'audio-lines', name: 'Potong MP3', short: 'Potong lagu dan rekaman dengan gelombang suara.', kata: 'potong lagu online mp3 cutter memotong lagu cut audio trim musik potong rekaman suara wav m4a fade in fade out',
    title: 'Potong MP3 Online: Potong Lagu dengan Mudah', desc: 'Potong lagu MP3, M4A, atau WAV dengan melihat gelombang suaranya. Bisa memudarkan awal dan akhir, atau membuang bagian tengah. Kualitas tetap asli.',
    js: [...MB, 't-audio.js'],
    panel: `${LAGU('potong-mp3')}${KARTU}<div data-kerja hidden>${PEMUTAR}${GARIS}${fSeg('cara', 'Bagian yang dipilih', [['ambil', 'Diambil'], ['buang', 'Dibuang']], 'ambil')}<div class="opts">${fPilih('potong-mp3', 'masuk', 'Pelan di awal', [[0, 'Tidak'], [1, '1 detik'], [2, '2 detik'], [3, '3 detik'], [5, '5 detik']], 0)}${fPilih('potong-mp3', 'keluar', 'Pelan di akhir', [[0, 'Tidak'], [1, '1 detik'], [2, '2 detik'], [3, '3 detik'], [5, '5 detik']], 0)}${FA('potong-mp3', 'asli', [['asli', 'Sama seperti aslinya']])}</div></div>
${LARI('Potong lagu')}${P}`,
    how: ['Pilih lagu atau rekamannya.', 'Geser pegangan biru di gelombang suara. Tombol − dan + menggeser 0,1 detik supaya pas.', 'Klik <strong>Putar potongan</strong> untuk mendengar, lalu <strong>Potong lagu</strong>.'],
    faq: [['Apakah kualitasnya berubah?', 'Tidak, selama formatnya sama dan tanpa efek pelan di awal atau akhir. Bagian yang dipilih disalin apa adanya.'], ['Bisa untuk rekaman berjam-jam?', 'Bisa. File dibaca sedikit demi sedikit, jadi rekaman rapat dua jam pun tidak masalah.'], ['Mau jadi nada dering?', 'Pakai <a href="nada-dering.html">Buat Nada Dering</a>, formatnya sudah disiapkan untuk iPhone dan Android.'], PRIV],
    terkait: ['gabung-mp3', 'nada-dering', 'video-ke-mp3', 'ubah-tempo-lagu'],
  },
  {
    id: 'gabung-mp3', cat: 'av', ikon: 'combine', name: 'Gabung MP3', short: 'Satukan beberapa lagu atau rekaman jadi satu file.', kata: 'gabung lagu online merge mp3 joiner menggabungkan lagu satukan audio medley crossfade senam',
    title: 'Gabung MP3 Online: Satukan Lagu Jadi Satu File', desc: 'Gabungkan beberapa lagu atau rekaman jadi satu MP3. Urutannya bisa diatur, sambungannya bisa halus tanpa jeda, dan volumenya bisa disamakan.',
    js: [...MB, 'suara.js', 't-audio.js'],
    panel: `${LAGU('gabung-mp3', { ket: 'Pilih 2 file atau lebih', banyak: true })}${DAFTAR}<div class="opts">${fPilih('gabung-mp3', 'sambung', 'Sambungan', [['s0', 'Langsung, tanpa jeda'], ['s2', 'Halus, bertumpuk 2 detik'], ['s4', 'Halus, bertumpuk 4 detik'], ['s7', 'Halus, bertumpuk 7 detik'], ['j1', 'Jeda 1 detik'], ['j3', 'Jeda 3 detik']], 's0')}${FA('gabung-mp3')}</div>${CEK('gabung-mp3', 'rata', 'Samakan volumenya', true)}
${LARI('Gabungkan')}${P}`,
    how: ['Pilih semua lagunya, lalu atur urutan dengan tombol panah.', 'Pilih sambungan. Untuk musik senam atau pesta, pakai yang bertumpuk supaya mengalir.', 'Klik <strong>Gabungkan</strong> lalu unduh.'],
    faq: [['Boleh beda format?', 'Boleh. MP3, M4A, WAV, dan rekaman WhatsApp bisa digabung jadi satu MP3.'], ['Berapa banyak lagu yang bisa digabung?', 'Tidak dibatasi. Lagu diolah bergantian, jadi puluhan lagu tetap bisa asalkan perangkatnya cukup kuat.'], PRIV],
    terkait: ['potong-mp3', 'ubah-tempo-lagu', 'konversi-mp3', 'perbesar-volume-mp3'],
  },
  {
    id: 'konversi-mp3', cat: 'av', ikon: 'file-audio', name: 'Ubah Format Audio', short: 'M4A, WAV, OPUS, OGG, dan FLAC ke MP3 atau sebaliknya.', kata: 'convert audio m4a ke mp3 wav ke mp3 opus ke mp3 ogg ke mp3 voice note whatsapp ke mp3 flac aac amr converter mp3 ke wav',
    title: 'Ubah Audio ke MP3: M4A, WAV, OPUS, OGG, FLAC', desc: 'Ubah rekaman HP, voice note WhatsApp (OPUS), M4A, WAV, atau FLAC ke MP3. Bisa juga MP3 ke WAV, M4A, atau OGG. Banyak file sekaligus.',
    js: [...MB, 't-media.js'],
    panel: `${LAGU('konversi-mp3', { ket: 'M4A, WAV, OPUS, OGG, FLAC, AAC. Boleh beberapa sekaligus', banyak: true })}${DAFTAR}<div class="opts">${fPilih('konversi-mp3', 'fmt', 'Ubah ke', [['mp3', 'MP3'], ['m4a', 'M4A (AAC)'], ['wav', 'WAV'], ['ogg', 'OGG (Opus)']], 'mp3')}${fPilih('konversi-mp3', 'kbps', 'Kualitas', [[96, '96 kbps (rekaman suara)'], [128, '128 kbps'], [192, '192 kbps (bagus)'], [256, '256 kbps'], [320, '320 kbps (terbaik)']], 192)}</div>
${LARI('Ubah format')}${P}`,
    how: ['Pilih file audionya, boleh banyak.', 'Pilih format tujuan dan kualitasnya.', 'Klik <strong>Ubah format</strong> lalu unduh satu per satu atau sekaligus dalam ZIP.'],
    faq: [['Bagaimana mengambil voice note WhatsApp?', 'Di Android, buka folder WhatsApp Voice Notes lewat pengelola file. Di iPhone atau WhatsApp Web, pakai menu bagikan atau unduh pada pesannya.'], ['Kualitasnya jadi lebih bagus kalau dipilih 320 kbps?', 'Tidak bisa melebihi aslinya. Rekaman kecil yang diubah ke 320 kbps hanya jadi lebih besar ukurannya.'], PRIV],
    terkait: ['video-ke-mp3', 'potong-mp3', 'gabung-mp3', 'rekam-suara'],
  },
  {
    id: 'konversi-video-mp4', cat: 'av', ikon: 'clapperboard', name: 'Ubah Video ke MP4', short: 'MOV iPhone, MKV, dan WebM jadi MP4 yang bisa dibuka di mana saja.', kata: 'mov ke mp4 mkv ke mp4 webm ke mp4 convert video format hevc h265 ke h264 iphone video tidak bisa dibuka',
    title: 'Ubah Video ke MP4 Online: MOV, MKV, WebM, HEVC', desc: 'Ubah video MOV dari iPhone, MKV, atau WebM ke MP4 yang bisa diputar di semua HP, TV, dan PowerPoint. Kualitas dijaga, bisa beberapa video.',
    js: [...MB, 't-media.js'],
    panel: `${VID('konversi-video-mp4', { ket: 'MOV, MKV, WebM, dan lainnya. Boleh beberapa sekaligus', banyak: true })}${DAFTAR}<div class="opts">${fPilih('konversi-video-mp4', 'tinggi', 'Resolusi', [['0', 'Sama seperti aslinya'], ['1080', 'Paling tinggi 1080p'], ['720', 'Paling tinggi 720p'], ['480', 'Paling tinggi 480p']], '0')}</div>${CEK('konversi-video-mp4', 'aman', 'Buat bisa dibuka di semua perangkat (H.264)', true)}
${LARI('Ubah ke MP4')}${P}`,
    how: ['Pilih videonya.', 'Biarkan pilihan H.264 tercentang supaya bisa dibuka di HP lama, TV, dan PowerPoint.', 'Klik <strong>Ubah ke MP4</strong> lalu unduh.'],
    faq: [['Kenapa video iPhone tidak bisa dibuka di laptop?', 'Karena iPhone merekam dengan kodek HEVC (H.265). Ubah di sini ke H.264, dan video itu bisa dibuka di mana saja.'], ['Kenapa ada video yang selesai dalam beberapa detik?', 'Kalau isinya sudah H.264, videonya cukup dipindah ke wadah MP4 tanpa disusun ulang. Kualitasnya sama persis.'], BROWSER, PRIV],
    terkait: ['kompres-video', 'potong-video', 'video-ke-mp3', 'video-ke-gif'],
  },
  {
    id: 'video-ke-gif', cat: 'av', ikon: 'image-play', name: 'Video ke GIF', short: 'Potongan video jadi GIF bergerak.', kata: 'mp4 to gif video jadi gif membuat gif dari video animasi stiker konversi gif maker',
    title: 'Video ke GIF Online: Ubah MP4 Jadi GIF Bergerak', desc: 'Ambil potongan video dan jadikan GIF. Atur lebar, kehalusan gerak, dan kecepatannya, lalu lihat perkiraan ukurannya sebelum dibuat.',
    js: [...MB, 't-media.js'],
    panel: `${VID('video-ke-gif')}${KARTU}<div data-kerja hidden>${PEMUTAR}${GARIS}<div class="opts">${fPilih('video-ke-gif', 'lebar', 'Lebar', [[240, '240 piksel (ringan)'], [320, '320 piksel'], [480, '480 piksel'], [640, '640 piksel (besar)']], 320)}${fPilih('video-ke-gif', 'fps', 'Kehalusan gerak', [[8, '8 bingkai per detik'], [10, '10 bingkai per detik'], [12, '12 bingkai per detik'], [15, '15 bingkai per detik'], [20, '20 bingkai per detik']], 10)}${fPilih('video-ke-gif', 'cepat', 'Kecepatan', [[0.5, 'Lambat 0,5×'], [1, 'Normal'], [1.5, 'Cepat 1,5×'], [2, 'Cepat 2×']], 1)}</div><p class="hint" data-ket></p></div>
${LARI('Buat GIF')}${P}`,
    how: ['Pilih video, lalu geser pegangan ke bagian yang lucu atau penting, paling panjang 30 detik.', 'Pilih lebar dan kehalusan gerak. Perkiraan ukurannya langsung terlihat.', 'Klik <strong>Buat GIF</strong> lalu unduh.'],
    faq: [['Kenapa GIF-nya besar sekali?', 'GIF adalah format lama yang boros. Potong jadi 3 sampai 5 detik, pakai lebar 320 piksel dan 10 bingkai per detik.'], ['Mau membuat GIF dari foto?', 'Pakai <a href="buat-gif.html">Buat GIF dari Foto</a>.'], PRIV],
    terkait: ['buat-gif', 'potong-video', 'video-ke-jpg', 'kompres-video'],
  },
  {
    id: 'hapus-suara-video', cat: 'av', ikon: 'volume-x', name: 'Hapus Suara Video', short: 'Bisukan video tanpa mengubah gambarnya.', kata: 'hilangkan suara video online mute video remove audio bisukan video tanpa suara',
    title: 'Hapus Suara Video Online: Bisukan MP4 Sekejap', desc: 'Hilangkan suara dari video MP4 atau MOV dalam hitungan detik. Gambarnya disalin apa adanya, jadi kualitasnya tidak turun sedikit pun.',
    js: [...MB, 't-media.js'],
    panel: `${VID('hapus-suara-video')}${KARTU}<div data-kerja hidden>${PEMUTAR}</div>${LARI('Hapus suaranya')}${P}`,
    how: ['Pilih videonya.', 'Klik <strong>Hapus suaranya</strong>.', 'Putar hasilnya, lalu unduh atau bagikan.'],
    faq: [['Suaranya bisa diselamatkan?', 'Bisa. Sebelum dihapus, ambil dulu suaranya lewat <a href="video-ke-mp3.html">Video ke MP3</a>.'], PRIV],
    terkait: ['video-ke-mp3', 'potong-video', 'kompres-video', 'konversi-video-mp4'],
  },
  {
    id: 'putar-video', cat: 'av', ikon: 'rotate-cw', name: 'Putar Video', short: 'Betulkan video yang miring, terbalik, atau seperti cermin.', kata: 'rotate video online memutar video miring terbalik 90 derajat mirror flip video cermin selfie',
    title: 'Putar Video Online: Betulkan yang Miring atau Terbalik', desc: 'Putar video 90 atau 180 derajat, atau balik seperti cermin. Hasilnya tegak di semua aplikasi, termasuk WhatsApp dan PowerPoint.',
    js: [...MB, 't-media.js'],
    panel: `${VID('putar-video')}${KARTU}<div data-kerja hidden>${PEMUTAR}<div class="tbtns">${tArah('kiri', 'Putar kiri')}${tArah('kanan', 'Putar kanan')}${tArah('balik', 'Balik 180°')}${tArah('h', 'Cermin')}</div></div>
${LARI('Simpan video')}${P}`,
    how: ['Pilih video yang posisinya salah.', 'Klik arah putarannya sampai terlihat tegak.', 'Klik <strong>Simpan video</strong> lalu unduh.'],
    faq: [['Sudah diputar di galeri, kenapa miring lagi saat dikirim?', 'Galeri HP hanya menulis catatan arah, dan sebagian aplikasi mengabaikannya. Di sini gambarnya benar-benar diputar.'], LAMA, PRIV],
    terkait: ['potong-video', 'kompres-video', 'putar-foto', 'konversi-video-mp4'],
  },
  {
    id: 'video-ke-jpg', cat: 'av', ikon: 'images', name: 'Ambil Gambar dari Video', short: 'Simpan adegan video jadi foto resolusi penuh.', kata: 'screenshot video video ke jpg video to image ambil foto dari video ekstrak frame tangkap layar video jernih thumbnail',
    title: 'Ambil Gambar dari Video: Video ke JPG Resolusi Penuh', desc: 'Simpan adegan video jadi foto JPG atau PNG dengan resolusi asli, lebih jernih daripada tangkapan layar. Bisa otomatis setiap beberapa detik.',
    js: [...MB, 't-media.js'],
    panel: `${VID('video-ke-jpg')}${KARTU}<div data-kerja hidden>${PEMUTAR}<div class="tbtns"><button type="button" class="btn btn-primary btn-sm" data-ambil>${LU('camera')}Ambil gambar di posisi ini</button><button type="button" class="btn btn-ghost btn-sm" data-geser="-1">Mundur 1 bingkai</button><button type="button" class="btn btn-ghost btn-sm" data-geser="1">Maju 1 bingkai</button></div><div class="galeri" data-galeri hidden></div><button type="button" class="btn btn-ghost btn-sm" data-semua hidden>Unduh semua (ZIP)</button><div class="opts">${fPilih('video-ke-jpg', 'jeda', 'Ambil otomatis setiap', [[0.5, '0,5 detik'], [1, '1 detik'], [2, '2 detik'], [5, '5 detik'], [10, '10 detik'], [30, '30 detik'], [60, '1 menit']], 5)}${fPilih('video-ke-jpg', 'fmt', 'Format', [['image/jpeg', 'JPG'], ['image/png', 'PNG']], 'image/jpeg')}</div></div>
${LARI('Ambil otomatis')}${P}`,
    how: ['Pilih video, putar, lalu hentikan di adegan yang diinginkan.', 'Geser per bingkai supaya pas, lalu klik <strong>Ambil gambar di posisi ini</strong>.', 'Unduh gambarnya, atau pakai <strong>Ambil otomatis</strong> untuk banyak gambar sekaligus.'],
    faq: [['Kenapa gambarnya agak buram?', 'Biasanya karena objeknya sedang bergerak. Maju atau mundur beberapa bingkai untuk mencari yang paling tajam, lalu pertajam dengan <a href="perjelas-foto.html">Perjelas Foto</a>.'], PRIV],
    terkait: ['video-ke-gif', 'perjelas-foto', 'potong-video', 'kompres-gambar'],
  },
  {
    id: 'nada-dering', cat: 'av', ikon: 'bell-ring', name: 'Buat Nada Dering', short: 'Potong lagu jadi nada dering Android dan iPhone.', kata: 'ringtone maker nada dering iphone m4r nada dering wa android potong lagu reff', tool: 'potong-mp3', atur: { nada: true },
    title: 'Buat Nada Dering dari Lagu: MP3 dan M4R iPhone', desc: 'Ambil bagian reff lagu favorit jadi nada dering. MP3 untuk Android dan WhatsApp, M4R untuk iPhone, lengkap dengan akhir yang memudar halus.',
    js: [...MB, 't-audio.js'],
    panel: `${LAGU('potong-mp3')}${KARTU}<div data-kerja hidden>${PEMUTAR}${GARIS}<div hidden>${fSeg('cara', '', [['ambil', 'Diambil']], 'ambil')}</div><div class="opts">${fPilih('potong-mp3', 'fmt', 'Untuk HP', [['mp3', 'Android (MP3)'], ['m4r', 'iPhone (M4R)']], 'mp3')}${fPilih('potong-mp3', 'masuk', 'Pelan di awal', [[0, 'Tidak'], [1, '1 detik'], [2, '2 detik']], 0)}${fPilih('potong-mp3', 'keluar', 'Pelan di akhir', [[0, 'Tidak'], [1, '1 detik'], [2, '2 detik'], [3, '3 detik']], 2)}</div></div>
${LARI('Buat nada dering')}${P}`,
    how: ['Pilih lagunya, lalu geser pegangan ke bagian reff, sekitar 20 sampai 30 detik.', 'Pilih Android atau iPhone.', 'Unduh, lalu pasang lewat pengaturan suara di HP.'],
    faq: [['Bagaimana memasangnya di Android?', 'Buka Setelan, Suara, Nada dering, lalu pilih file dari penyimpanan. Untuk satu kontak di WhatsApp, buka info kontak lalu Notifikasi khusus.'], ['Bagaimana memasangnya di iPhone?', 'Pindahkan file M4R lewat aplikasi Finder atau iTunes di laptop, atau impor lewat GarageBand di iPhone, lalu pilih di Pengaturan, Suara.'], PRIV],
    terkait: ['potong-mp3', 'video-ke-mp3', 'gabung-mp3', 'perbesar-volume-mp3'],
  },
  {
    id: 'ubah-tempo-lagu', cat: 'av', ikon: 'gauge', name: 'Ubah Tempo dan Nada Lagu', short: 'Percepat atau pelankan lagu, naik atau turunkan nadanya.', kata: 'percepat lagu pelankan lagu speed up slowed pitch changer ubah nada dasar tempo changer karaoke nada pria wanita transpose', tool: 'atur-lagu',
    title: 'Ubah Tempo dan Nada Lagu Online: Speed Up, Slowed', desc: 'Percepat atau pelankan lagu tanpa mengubah nadanya, atau naik turunkan nada dasarnya untuk karaoke. Dengarkan contohnya dulu, lalu simpan MP3.',
    js: [...MB, 'suara.js', 't-audio.js'],
    panel: `${LAGU('atur-lagu')}${KARTU}<div data-kerja hidden>${PEMUTAR}<div class="opts">${fGeser('atur-lagu', 'tempo', 'Tempo', 0.5, 2, 1, 0.05)}${fGeser('atur-lagu', 'nada', 'Nada (semiton)', -12, 12, 0, 1)}${FA('atur-lagu')}</div></div>
${LARI('Simpan lagu', { lain: '<button type="button" class="btn btn-ghost" data-coba>Dengarkan contoh</button>' })}${P}`,
    isi: `<h2>Patokan yang sering dipakai</h2>${tbl(['Keperluan', 'Tempo', 'Nada'], [['Gaya speed up TikTok', '1,2× sampai 1,3×', '+2 sampai +3'], ['Gaya slowed', '0,8× sampai 0,85×', '−2 sampai −3'], ['Belajar kunci gitar', '0,7×', '0'], ['Lagu pria dinyanyikan wanita', '1×', '+3 sampai +5'], ['Lagu wanita dinyanyikan pria', '1×', '−3 sampai −5']])}`,
    how: ['Pilih lagunya.', 'Geser tempo dan nada, lalu klik <strong>Dengarkan contoh</strong> untuk mendengar 12 detik dari posisi putar.', 'Kalau sudah pas, klik <strong>Simpan lagu</strong>.'],
    faq: [['Berapa semiton dalam satu nada?', 'Satu nada penuh sama dengan 2 semiton. Dari C ke D adalah +2, dari C ke G adalah +7.'], PRIV],
    terkait: ['hapus-vokal', 'potong-mp3', 'gabung-mp3', 'perbesar-volume-mp3'],
  },
  {
    id: 'perbesar-volume-mp3', cat: 'av', ikon: 'volume-2', name: 'Perbesar Volume MP3', short: 'Keraskan rekaman yang pelan, tambah bas, tanpa pecah.', kata: 'volume booster mp3 online memperbesar suara mp3 keraskan rekaman pelan bass booster penguat suara audio', tool: 'atur-lagu',
    title: 'Perbesar Volume MP3 Online: Keras Tanpa Pecah', desc: 'Keraskan lagu atau rekaman yang terlalu pelan sampai 20 dB. Ada penambah bas dan pembatas otomatis supaya suaranya tidak pecah.',
    js: [...MB, 'suara.js', 't-audio.js'],
    panel: `${LAGU('atur-lagu')}${KARTU}<div data-kerja hidden>${PEMUTAR}<div class="opts">${fGeser('atur-lagu', 'volume', 'Volume', -10, 20, 6, 1)}${fGeser('atur-lagu', 'bas', 'Bas', -10, 12, 0, 1)}${fGeser('atur-lagu', 'treb', 'Suara tinggi', -10, 12, 0, 1)}${FA('atur-lagu')}</div>${CEK('atur-lagu', 'ratakan', 'Samakan dulu ke volume standar (untuk rekaman yang sangat pelan)')}</div>
${LARI('Simpan hasil', { lain: '<button type="button" class="btn btn-ghost" data-coba>Dengarkan contoh</button>' })}${P}`,
    how: ['Pilih lagu atau rekamannya.', 'Geser volume. Tambahan 6 dB terdengar kira-kira dua kali lebih keras.', 'Klik <strong>Dengarkan contoh</strong>, lalu simpan.'],
    faq: [['Rekamannya jadi berdesis, kenapa?', 'Desisnya memang sudah ada di rekaman asli dan ikut dikeraskan. Turunkan suara tinggi beberapa dB untuk menguranginya.'], PRIV],
    terkait: ['ubah-tempo-lagu', 'potong-mp3', 'konversi-mp3', 'rekam-suara'],
  },
  {
    id: 'hapus-vokal', cat: 'av', ikon: 'mic-off', name: 'Hapus Vokal Lagu', short: 'Lagu jadi karaoke, atau ambil vokalnya saja.', kata: 'karaoke maker hilangkan vokal remove vocal online minus one pisah vokal dan musik instrumental acapella',
    title: 'Hapus Vokal Lagu Online: Jadikan Karaoke', desc: 'Lemahkan suara penyanyi supaya lagu bisa dipakai karaoke, atau ambil vokalnya saja. Diolah di perangkatmu, tanpa batas jumlah lagu.',
    js: [...MB, 'suara.js', 't-audio.js'],
    panel: `${LAGU('hapus-vokal')}${KARTU}<div data-kerja hidden>${PEMUTAR}${fSeg('cara', 'Yang diinginkan', [['musik', 'Musiknya (karaoke)'], ['vokal', 'Vokalnya']], 'musik')}<div class="opts">${fGeser('hapus-vokal', 'kuat', 'Kekuatan', 20, 100, 75, 5)}${FA('hapus-vokal')}</div></div>
${LARI('Pisahkan')}${P}`,
    how: ['Pilih lagu versi stereo, sebaiknya dengan kualitas bagus.', 'Pilih mau diambil musiknya atau vokalnya.', 'Klik <strong>Pisahkan</strong>, dengarkan, lalu ubah kekuatannya kalau perlu.'],
    faq: [['Kenapa vokalnya masih terdengar samar?', 'Alat ini melemahkan suara yang posisinya tepat di tengah, tempat vokal biasanya berada. Gema dan suara latar penyanyi yang tersebar ke samping masih tersisa.'], ['Kenapa sebagian musik ikut hilang?', 'Drum dan bas juga sering diletakkan di tengah. Nada rendah sengaja dipertahankan, selebihnya turunkan kekuatannya.'], ['Nadanya terlalu tinggi untukku?', 'Turunkan dengan <a href="ubah-tempo-lagu.html">Ubah Tempo dan Nada Lagu</a>.'], PRIV],
    terkait: ['ubah-tempo-lagu', 'potong-mp3', 'video-ke-mp3', 'gabung-mp3'],
  },
  {
    id: 'rekam-suara', cat: 'av', ikon: 'mic', name: 'Rekam Suara', short: 'Perekam suara online, simpan MP3 atau WAV.', kata: 'perekam suara online voice recorder mp3 rekam audio laptop hp mikrofon rekaman podcast',
    title: 'Rekam Suara Online: Simpan MP3, Tanpa Aplikasi', desc: 'Rekam suara langsung dari browser HP atau laptop, bisa dijeda, lalu simpan sebagai MP3, WAV, atau M4A. Tanpa batas durasi dan tanpa daftar.',
    js: [...MB, 't-rekam.js'],
    panel: `<div class="perekam"><button type="button" class="tb-rekam" data-rekam data-status="siap" aria-label="Mulai merekam"><i></i></button><div class="rek-waktu" data-waktu>00:00,0</div><canvas class="rek-meter" data-meter aria-hidden="true"></canvas><p class="hint" data-ket>Klik tombol merah untuk mulai.</p><button type="button" class="btn btn-ghost btn-sm" data-jeda hidden>Jeda</button></div>${CEK('rekam-suara', 'bersih', 'Kurangi suara bising (matikan untuk merekam musik)', true)}<div class="rek-daftar" data-daftar></div>${P}`,
    how: ['Klik tombol merah dan izinkan mikrofon.', 'Bicara. Gelombang suara di layar menandakan suaranya masuk.', 'Klik lagi untuk selesai, dengarkan, lalu unduh MP3.'],
    faq: [['Bisa merekam sambil layar HP mati?', 'Tidak selalu. Kebanyakan HP menghentikan browser saat layar mati, jadi biarkan layarnya menyala.'], ['Rekamannya disimpan di mana?', 'Hanya di halaman ini sampai ditutup. Unduh dulu sebelum menutup tab.'], ['Suaranya pelan?', 'Dekatkan mikrofon, atau keraskan hasilnya di <a href="perbesar-volume-mp3.html">Perbesar Volume MP3</a>.']],
    terkait: ['potong-mp3', 'konversi-mp3', 'suara-ke-teks', 'perbesar-volume-mp3'],
  },
  {
    id: 'rekam-layar', cat: 'av', ikon: 'monitor-play', name: 'Rekam Layar', short: 'Rekam layar laptop dengan suara, hasilnya MP4.', kata: 'screen recorder online perekam layar laptop pc rekam layar dengan suara tutorial presentasi zoom mp4',
    title: 'Rekam Layar Laptop Online: MP4 dengan Suara', desc: 'Rekam layar, jendela, atau tab laptop tanpa memasang aplikasi. Bisa dengan suara mikrofon, suara komputer, dan kamera melayang. Tanpa watermark.',
    js: [...MB, 't-rekam.js'],
    panel: `<div class="opts">${fPilih('rekam-layar', 'fps', 'Kehalusan', [[15, '15 fps (ringan, untuk dokumen)'], [30, '30 fps (umum)'], [60, '60 fps (gim)']], 30)}</div><div class="cek-baris">${CEK('rekam-layar', 'mik', 'Rekam suaraku lewat mikrofon', true)}${CEK('rekam-layar', 'sistem', 'Rekam suara komputer', true)}</div><div class="tbtns"><button type="button" class="btn btn-ghost btn-sm" data-kamera>${LU('picture-in-picture-2')}Tampilkan kamera melayang</button></div><video data-pip muted playsinline hidden></video>
<div class="rek-layar"><span class="rek-waktu" data-waktu>00:00</span>${LARI('Mulai rekam layar', { mati: false, lain: '<button type="button" class="btn btn-ghost" data-jeda hidden>Jeda</button>' })}</div>${P}`,
    how: ['Klik <strong>Mulai rekam layar</strong>, lalu pilih seluruh layar, satu jendela, atau satu tab.', 'Centang <strong>Bagikan audio</strong> di jendela itu kalau suara komputer perlu ikut.', 'Setelah selesai, kembali ke tab ini dan klik <strong>Selesai merekam</strong>. Hasilnya langsung MP4.'],
    faq: [['Bisa di HP?', 'Browser HP belum mengizinkan. Pakai fitur Rekam Layar bawaan di panel atas Android atau Pusat Kontrol iPhone.'], ['Suara komputernya tidak masuk?', 'Di Windows, suara ikut kalau yang direkam seluruh layar atau tab dan <strong>Bagikan audio</strong> dicentang. Merekam satu jendela aplikasi tidak membawa suaranya.'], ['Ada batas waktunya?', 'Tidak ada. Rekaman disimpan di memori, jadi untuk rekaman lebih dari satu jam sebaiknya dibagi dua.'], PRIV],
    terkait: ['kompres-video', 'potong-video', 'rekam-suara', 'video-ke-gif'],
  },
  {
    id: 'suara-ke-teks', cat: 'av', ikon: 'captions', name: 'Suara ke Teks', short: 'Ketik pakai suara dalam bahasa Indonesia.', kata: 'voice typing speech to text bahasa indonesia ketik pakai suara dikte notulen rapat mengubah suara menjadi tulisan',
    title: 'Suara ke Teks Bahasa Indonesia: Ketik Pakai Suara', desc: 'Bicara dan tulisannya muncul sendiri. Mendukung bahasa Indonesia, Jawa, Sunda, dan Inggris. Ucapkan titik atau koma untuk tanda baca, lalu salin.',
    js: [...MB, 't-rekam.js'],
    panel: `<div class="perekam"><button type="button" class="tb-rekam" data-rekam data-status="siap" aria-label="Mulai atau berhenti mendengarkan"><i></i></button><p class="hint" data-ket>Klik tombol merah lalu mulai bicara.</p><p class="sementara" data-sementara aria-live="polite"></p></div>
${F('Hasil', '<textarea id="suara-ke-teks--hasil" rows="9" placeholder="Tulisannya muncul di sini dan bisa langsung diperbaiki."></textarea>', { untuk: 'suara-ke-teks--hasil', lebar: true })}<p class="hint" data-jumlah></p>
<div class="opts">${fPilih('suara-ke-teks', 'bahasa', 'Bahasa', [['id-ID', 'Indonesia'], ['jv-ID', 'Jawa'], ['su-ID', 'Sunda'], ['en-US', 'Inggris'], ['ar-SA', 'Arab']], 'id-ID')}</div>${CEK('suara-ke-teks', 'tandabaca', 'Ubah ucapan "titik", "koma", dan "baris baru" jadi tanda baca', true)}
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-simpan>Simpan TXT</button><button type="button" class="btn btn-ghost" data-kosong>Kosongkan</button></div>${P}`,
    how: ['Klik tombol merah dan izinkan mikrofon.', 'Bicara dengan jelas. Ucapkan <strong>titik</strong>, <strong>koma</strong>, atau <strong>baris baru</strong> untuk tanda baca.', 'Perbaiki kalau ada yang keliru, lalu salin.'],
    faq: [['Apakah suaraku dikirim ke internet?', 'Ya, khusus alat ini. Pengenalan suara dikerjakan oleh layanan milik browser, misalnya Google di Chrome. Alatku sendiri tidak menerima atau menyimpan suaramu. Untuk hal rahasia, sebaiknya ketik manual.'], ['Bisa mengubah file rekaman jadi teks?', 'Belum bisa langsung. Putar rekamannya lewat pengeras suara di dekat mikrofon, atau dengarkan sambil mengucapkannya ulang.'], ['Kenapa berhenti sendiri?', 'Browser menutup sambungan kalau hening cukup lama. Alat ini menyambung lagi otomatis, tetapi kata pertama setelah hening bisa terlewat.']],
    terkait: ['teks-ke-suara', 'rekam-suara', 'gambar-ke-teks', 'pdf-ke-teks'],
  },
  {
    id: 'teks-ke-suara', cat: 'av', ikon: 'speech', name: 'Teks ke Suara', short: 'Teks dibacakan dalam bahasa Indonesia.', kata: 'text to speech bahasa indonesia tts pembaca teks online bacakan tulisan suara google natural reader',
    title: 'Teks ke Suara Bahasa Indonesia: Dibacakan Gratis', desc: 'Tempel teks, lalu dengarkan dibacakan dalam bahasa Indonesia. Atur kecepatan dan nadanya. Cocok untuk memeriksa naskah pidato dan belajar.',
    js: [...MB, 't-rekam.js'],
    panel: `${F('Teks', '<textarea id="teks-ke-suara--teks" rows="7" placeholder="Tulis atau tempel teks di sini"></textarea>', { untuk: 'teks-ke-suara--teks', lebar: true })}<p class="hint" data-panjang></p>
<div class="opts">${F('Suara', '<select id="teks-ke-suara--suara"></select>', { untuk: 'teks-ke-suara--suara' })}${fGeser('teks-ke-suara', 'laju', 'Kecepatan', 0.5, 2, 1, 0.1)}${fGeser('teks-ke-suara', 'nada', 'Nada', 0.5, 1.6, 1, 0.1)}</div>
${LARI('Bacakan', { mati: false, lain: '<button type="button" class="btn btn-primary" data-jeda hidden>Jeda</button><button type="button" class="btn btn-ghost" data-henti hidden>Berhenti</button>' })}${P}`,
    how: ['Tulis atau tempel teksnya.', 'Pilih suara bahasa Indonesia dan atur kecepatannya.', 'Klik <strong>Bacakan</strong>.'],
    faq: [['Bisa diunduh jadi MP3?', 'Belum bisa. Suaranya berasal dari perangkat atau browsermu, dan browser tidak mengizinkan suaranya disimpan.'], ['Suaranya kaku, ada yang lebih alami?', 'Buka halaman ini di Microsoft Edge. Pilihan suara Ardi dan Gadis di sana terdengar seperti orang sungguhan. Di Android, suara Google juga cukup alami.'], ['Tidak ada suara bahasa Indonesia?', 'Di Windows, tambahkan lewat Pengaturan, Waktu dan bahasa, Ucapan. Di Android, perbarui aplikasi Speech Recognition and Synthesis dari Google.']],
    terkait: ['suara-ke-teks', 'rekam-suara', 'gambar-ke-teks', 'alat-teks'],
  },
];
