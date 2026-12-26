// Halaman alat waktu.
import { seg, e } from './20-teks.mjs';
import { tbl } from './10-uang.mjs';
const PENUH = '<button type="button" class="btn btn-ghost" data-penuh>Layar penuh</button>';
const ACARA = [['2027-01-01', 'Tahun Baru 2027'], ['2027-02-06', 'Imlek 2578'], ['2027-02-08', 'Ramadan 1448 H'], ['2027-03-08', 'Nyepi'], ['2027-03-10', 'Idulfitri 1448 H'], ['2027-05-17', 'Iduladha 1448 H'], ['2027-05-20', 'Waisak'], ['2027-06-06', 'Tahun Baru Islam 1449 H'], ['2027-08-17', 'HUT RI ke-82'], ['2027-12-25', 'Natal 2027'], ['2028-01-01', 'Tahun Baru 2028']];
export default [
  {
    id: 'stopwatch', cat: 'waktu', ikon: 'timer', name: 'Stopwatch Online', short: 'Hitung waktu dengan catatan putaran.', kata: 'stopwatch online lap putaran lari hitung waktu detik',
    title: 'Stopwatch Online dengan Catatan Putaran', desc: 'Stopwatch online sampai seperseratus detik, dengan catatan putaran (lap) dan layar penuh. Tetap berjalan walau tab tertutup.',
    js: ['t-waktu.js'],
    panel: `<div class="panggung-jam" data-panggung><p class="jam-besar" data-jam role="timer">00:00,00</p></div>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai</button><button type="button" class="btn btn-ghost" data-lap>Catat putaran</button><button type="button" class="btn btn-ghost" data-nol>Nol</button><button type="button" class="btn btn-ghost" data-salin>Salin</button>${PENUH}</div>
<ol class="putaran" data-putaran></ol>`,
    how: ['Klik <strong>Mulai</strong> atau tekan spasi.', 'Klik <strong>Catat putaran</strong> setiap satu putaran lari atau satu peserta selesai.', 'Klik <strong>Salin</strong> untuk membawa semua catatan ke WhatsApp atau Excel.'],
    faq: [['Apakah tetap jalan kalau HP terkunci?', 'Ya. Waktu dihitung dari jam perangkat, jadi saat halaman dibuka lagi angkanya tetap benar.'], ['Seberapa teliti?', 'Tampil sampai seperseratus detik. Jeda jari menekan tombol biasanya sekitar 0,2 detik.']],
    terkait: ['timer', 'papan-skor', 'pomodoro'],
  },
  {
    id: 'timer', cat: 'waktu', ikon: 'alarm-clock-check', name: 'Timer Online', short: 'Hitung mundur 1, 5, 10, 25 menit dengan bunyi.', kata: 'timer online hitung mundur 5 menit 10 menit 1 menit alarm masak ujian presentasi',
    title: 'Timer Online: Hitung Mundur 1, 5, 10, 30 Menit', desc: 'Timer hitung mundur online dengan bunyi alarm dan layar penuh. Pilih 1, 3, 5, 10, 15, 30 menit atau atur sendiri. Cocok untuk masak, ujian, dan presentasi.',
    js: ['t-waktu.js'],
    panel: `<div class="panggung-jam" data-panggung><p class="jam-besar" data-jam role="timer">05:00</p><div class="batang-waktu"><i data-batang></i></div></div>
<div class="atur-waktu"><label>Jam<input type="number" data-j min="0" max="23" value="0" inputmode="numeric"></label><label>Menit<input type="number" data-m min="0" max="59" value="5" inputmode="numeric"></label><label>Detik<input type="number" data-d min="0" max="59" value="0" inputmode="numeric"></label></div>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai</button><button type="button" class="btn btn-ghost" data-nol>Ulang</button>${PENUH}</div>
<div class="chips tengah" aria-label="Waktu cepat">${[[30, '30 detik'], [60, '1 menit'], [180, '3 menit'], [300, '5 menit'], [600, '10 menit'], [900, '15 menit'], [1200, '20 menit'], [1800, '30 menit'], [2700, '45 menit'], [3600, '1 jam'], [5400, '1,5 jam'], [7200, '2 jam']].map(([d, n]) => `<button type="button" data-atur="${d}">${n}</button>`).join('')}</div>`,
    how: ['Pilih waktu cepat di bawah, atau isi jam, menit, dan detiknya.', 'Klik <strong>Mulai</strong>. Bunyi terdengar saat waktunya habis.', 'Untuk ujian atau presentasi, pakai layar penuh supaya terlihat dari jauh.'],
    faq: [['Kenapa tidak berbunyi?', 'Pastikan volume perangkat menyala dan tab tidak dibisukan. Biarkan halaman tetap terbuka sampai waktunya habis.'], ['Berapa lama merebus telur?', 'Setengah matang sekitar 6 menit dan matang sekitar 10 menit setelah air mendidih.']],
    terkait: ['stopwatch', 'pomodoro', 'alarm-online', 'hitung-mundur'],
  },
  {
    id: 'jam-online', cat: 'waktu', ikon: 'clock-3', name: 'Jam Sekarang', short: 'Jam WIB, WITA, WIT, dan kota dunia.', kata: 'jam digital sekarang wib wita wit jam berapa detik makkah jepang korea london',
    title: 'Jam Sekarang WIB, WITA, WIT, dan Kota Dunia', desc: 'Jam digital sekarang dengan detik untuk WIB, WITA, WIT, dan 25 kota dunia seperti Makkah, Tokyo, Seoul, dan London. Dicocokkan dengan jam server.',
    js: ['t-waktu.js'],
    panel: `<div class="panggung-jam" data-panggung><p class="jam-besar" data-jam role="timer">--:--:--</p><p class="jam-tgl" data-tgl></p></div>
<p class="hint tengah" data-ket></p>
<div class="tiles">${[['WIB', 'Asia/Jakarta', 'Jakarta, Medan, Pontianak'], ['WITA', 'Asia/Makassar', 'Makassar, Bali, Banjarmasin'], ['WIT', 'Asia/Jayapura', 'Jayapura, Ambon']].map(([n, z, k]) => `<div class="tile"><span class="k">${n}</span><span class="v" data-zona="${z}">--:--:--</span><small>${k}</small></div>`).join('')}</div>
<h2 class="k-judul">Jam kota dunia</h2><div class="tiles" data-dunia></div>
<div class="actions">${PENUH}</div>`,
    isi: `<h2>Pembagian waktu Indonesia</h2>${tbl(['Zona', 'Selisih UTC', 'Wilayah'], [['WIB', '+7', 'Sumatera, Jawa, Kalimantan Barat, Kalimantan Tengah'], ['WITA', '+8', 'Bali, NTB, NTT, Kalimantan Selatan, Kalimantan Timur, Kalimantan Utara, seluruh Sulawesi'], ['WIT', '+9', 'Maluku, Maluku Utara, seluruh Papua']])}`,
    faq: [['Selisih WIB dan Makkah berapa?', 'Makkah 4 jam lebih lambat dari WIB. Pukul 12.00 WIB sama dengan 08.00 di Makkah.'], ['Selisih WIB dengan Korea dan Jepang?', 'Keduanya 2 jam lebih cepat dari WIB, sama dengan WIT.']],
    terkait: ['konversi-zona-waktu', 'tanggal-hari-ini', 'alarm-online'],
  },
  {
    id: 'konversi-zona-waktu', cat: 'waktu', ikon: 'globe', name: 'Konversi Zona Waktu', short: 'Ubah jam WIB ke WITA, KST, EST, dan lainnya.', kata: 'konversi waktu wib wita wit utc gmt kst jst est pst jadwal meeting rapat selisih',
    title: 'Konversi Zona Waktu: WIB ke WITA, KST, EST, GMT', desc: 'Ubah jam WIB, WITA, atau WIT ke zona waktu negara lain, atau sebaliknya. Waktu musim panas dihitung otomatis. Cocok untuk jadwal rapat dan konser.',
    js: ['t-waktu.js'],
    panel: `<div class="opts"><div class="field"><label class="label" for="zw-t">Tanggal</label><input type="date" id="zw-t" data-tgl></div><div class="field"><label class="label" for="zw-j">Pukul</label><input type="time" id="zw-j" data-pukul></div><div class="field"><label class="label" for="zw-d">Di kota atau zona</label><select id="zw-d" data-dari></select></div></div>
<div class="gulung"><table class="tabel"><thead><tr><th>Kota</th><th>Pukul</th><th>Hari</th><th>Keterangan</th></tr></thead><tbody data-hasil></tbody></table></div>`,
    how: ['Isi tanggal dan jamnya.', 'Pilih kota atau zona asalnya.', 'Lihat jam di semua kota pada tabel, termasuk kalau harinya berbeda.'],
    faq: [['Kenapa selisih dengan Eropa dan Amerika berubah-ubah?', 'Mereka memakai waktu musim panas, jadi jamnya maju satu jam di sebagian tahun. Alat ini sudah memperhitungkannya sesuai tanggal yang kamu isi.'], ['KST dan JST itu apa?', 'Korea Standard Time dan Japan Standard Time. Keduanya UTC+9, sama dengan WIT.']],
    terkait: ['jam-online', 'tanggal-hari-ini', 'hitung-mundur'],
  },
  {
    id: 'alarm-online', cat: 'waktu', ikon: 'alarm-clock', name: 'Alarm Online', short: 'Pasang alarm di laptop atau komputer.', kata: 'alarm online laptop pc bangun tidur pengingat jam',
    title: 'Alarm Online untuk Laptop dan Komputer', desc: 'Pasang beberapa alarm di browser dengan bunyi, nama, dan tunda 5 menit. Biarkan tabnya terbuka dan alarm berbunyi tepat waktu.',
    js: ['t-waktu.js'],
    panel: `<p class="jam-besar kecil" data-jam role="timer">--:--:--</p>
<div class="kotak-alarm" data-bunyi hidden role="alertdialog" aria-label="Alarm berbunyi"><strong></strong><div class="actions"><button type="button" class="btn btn-primary" data-henti>Matikan</button><button type="button" class="btn btn-ghost" data-tunda>Tunda 5 menit</button></div></div>
<div class="opts"><div class="field"><label class="label" for="al-j">Berbunyi pukul</label><input type="time" id="al-j" data-pukul></div><div class="field"><label class="label" for="al-n">Nama (boleh kosong)</label><input type="text" id="al-n" data-nama placeholder="Misalnya: jemput anak" maxlength="50" autocomplete="off"></div></div>
<div class="actions"><button type="button" class="btn btn-primary" data-tambah>Pasang alarm</button><button type="button" class="btn btn-ghost" data-uji>Uji bunyi</button></div>
<ul class="flist" data-daftar></ul>`,
    how: ['Isi jamnya, lalu klik <strong>Pasang alarm</strong>.', 'Klik <strong>Uji bunyi</strong> untuk memastikan volume cukup keras.', 'Biarkan tab ini terbuka dan komputer tidak tidur.'],
    faq: [['Bisa untuk bangun pagi?', 'Untuk hal penting, pakai alarm di HP. Alarm di browser berhenti kalau komputer tidur, tabnya ditutup, atau listrik padam.'], ['Alarmnya hilang setelah browser ditutup?', 'Daftarnya tersimpan, tetapi baru berbunyi lagi saat halaman ini terbuka.']],
    terkait: ['timer', 'jam-online', 'jam-tidur'],
  },
  {
    id: 'pomodoro', cat: 'waktu', ikon: 'brain', name: 'Pomodoro Timer', short: 'Fokus 25 menit, istirahat 5 menit.', kata: 'pomodoro belajar fokus 25 menit istirahat teknik belajar timer',
    title: 'Pomodoro Timer Online untuk Belajar dan Bekerja', desc: 'Timer pomodoro bahasa Indonesia: fokus 25 menit, istirahat 5 menit, dan istirahat panjang setiap empat sesi. Durasinya bisa diubah.',
    js: ['t-waktu.js'],
    panel: `<div class="panggung-jam pomo" data-panggung data-mode="f"><p class="jam-fase" data-fase>Fokus</p><p class="jam-besar" data-jam role="timer">25:00</p><p class="jam-tgl" data-selesai></p></div>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai</button><button type="button" class="btn btn-ghost" data-lewati>Lewati</button><button type="button" class="btn btn-ghost" data-nol>Ulang</button></div>
<div class="atur-waktu"><label>Fokus (menit)<input type="number" data-f min="1" max="120" value="25" inputmode="numeric"></label><label>Istirahat<input type="number" data-i min="1" max="60" value="5" inputmode="numeric"></label><label>Istirahat panjang<input type="number" data-p min="1" max="90" value="15" inputmode="numeric"></label></div>`,
    how: ['Tentukan satu tugas yang mau dikerjakan.', 'Klik <strong>Mulai</strong> dan kerjakan tanpa membuka hal lain sampai berbunyi.', 'Istirahat sebentar: berdiri, minum, lihat ke kejauhan. Setelah empat sesi, ambil istirahat panjang.'],
    faq: [['Kenapa 25 menit?', 'Cukup panjang untuk mengerjakan sesuatu dan cukup pendek supaya tidak terasa berat. Kalau tugasmu butuh konsentrasi panjang, coba 50 menit fokus dan 10 menit istirahat.'], ['Kalau di tengah fokus ada gangguan?', 'Catat dulu di kertas, lalu lanjutkan. Kerjakan catatan itu saat istirahat.']],
    terkait: ['timer', 'stopwatch', 'tes-mengetik'],
  },
  {
    id: 'metronom', cat: 'waktu', ikon: 'metronome', name: 'Metronom Online', short: 'Ketukan 20 sampai 300 BPM untuk latihan musik.', kata: 'metronome bpm tempo ketukan gitar piano drum latihan tap tempo',
    title: 'Metronom Online: 20-300 BPM dengan Tap Tempo', desc: 'Metronom online dengan ketukan stabil 20 sampai 300 BPM, birama 2/4, 3/4, 4/4, 6/8, dan tap tempo untuk mencari tempo lagu.',
    js: ['t-waktu.js'],
    panel: `<div class="panggung-jam"><p class="jam-besar"><span data-angka>100</span> <small>BPM</small></p><p class="jam-tgl" data-istilah></p><div class="titik-metro" data-titik aria-hidden="true"></div></div>
<div class="slider"><button type="button" class="icon-btn" data-geser="-1" aria-label="Kurangi satu">-</button><input type="range" data-bpm min="20" max="300" value="100" aria-label="Tempo"><button type="button" class="icon-btn" data-geser="1" aria-label="Tambah satu">+</button></div>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai</button><button type="button" class="btn btn-ghost" data-tap>Ketuk tempo</button></div>
<div class="field" style="max-width:220px"><label class="label" for="mt-k">Ketukan per birama</label><select id="mt-k" data-ketukan><option value="1">1</option><option value="2">2 (2/4)</option><option value="3">3 (3/4)</option><option value="4" selected>4 (4/4)</option><option value="5">5 (5/4)</option><option value="6">6 (6/8)</option></select></div>`,
    isi: `<h2>Istilah tempo</h2>${tbl(['Istilah', 'BPM', 'Artinya'], [['Largo', '45-60', 'sangat lambat'], ['Adagio', '60-76', 'lambat'], ['Andante', '76-108', 'seperti orang berjalan'], ['Moderato', '108-120', 'sedang'], ['Allegro', '120-156', 'cepat dan riang'], ['Vivace', '156-176', 'hidup dan cepat'], ['Presto', '176-200', 'sangat cepat']])}`,
    faq: [['Bagaimana mencari tempo sebuah lagu?', 'Putar lagunya, lalu tekan <strong>Ketuk tempo</strong> mengikuti ketukan minimal empat kali.'], ['Bagaimana berlatih yang benar?', 'Mulai dari tempo yang membuatmu bisa bermain tanpa salah, lalu naikkan 5 BPM setiap kali sudah lancar.']],
    terkait: ['sandi-morse', 'timer', 'tes-speaker'],
  },
  {
    id: 'hitung-mundur', cat: 'waktu', ikon: 'calendar-days', name: 'Hitung Mundur Tanggal', short: 'Berapa hari lagi menuju Lebaran, ujian, atau acaramu.', kata: 'berapa hari lagi lebaran ramadan 2027 countdown natal tahun baru ulang tahun pernikahan',
    title: 'Hitung Mundur: Berapa Hari Lagi ke Lebaran dan Ramadan 2027', desc: 'Lihat berapa hari lagi menuju Ramadan, Idulfitri, tahun baru, ulang tahun, atau tanggal pilihanmu. Bisa dibagikan lewat tautan.',
    js: ['t-waktu.js'],
    panel: `<div class="panggung-jam" data-panggung><p class="jam-fase" data-judul></p><div class="mundur">${['hari', 'jam', 'menit', 'detik'].map((k) => `<div><b data-n="${k}">0</b><span>${k}</span></div>`).join('')}</div><p class="jam-tgl" data-ket></p></div>
<div class="opts"><div class="field"><label class="label" for="hm-n">Nama acara</label><input type="text" id="hm-n" data-nama maxlength="60" autocomplete="off"></div><div class="field"><label class="label" for="hm-t">Tanggal</label><input type="date" id="hm-t" data-tgl></div><div class="field"><label class="label" for="hm-j">Pukul</label><input type="time" id="hm-j" data-pukul value="00:00"></div></div>
<div class="chips" aria-label="Pilih acara">${ACARA.map(([t, n]) => `<button type="button" data-acara="${t}">${e(n)}</button>`).join('')}</div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin tautan</button>${PENUH}</div>`,
    how: ['Pilih acara yang sudah ada, atau isi nama dan tanggalmu sendiri.', 'Klik <strong>Salin tautan</strong> untuk membagikannya ke keluarga atau teman.'],
    faq: [['Tanggal Ramadan dan Lebaran 2027 dari mana?', 'Tanggal libur mengikuti SKB 3 Menteri. Awal Ramadan memakai kalender Hijriah Kementerian Agama, 8 Februari 2027. Kepastiannya tetap menunggu sidang isbat.'], ['Bisa untuk tanggal yang sudah lewat?', 'Bisa. Hitungannya berubah menjadi sudah berapa lama sejak tanggal itu.']],
    terkait: ['hitung-mundur-tahun-baru', 'hitung-umur', 'tanggal-hari-ini', 'timer'],
  },
  {
    id: 'tanggal-hari-ini', cat: 'waktu', ikon: 'calendar-1', name: 'Tanggal Hijriah & Jawa Hari Ini', short: 'Masehi, Hijriah, pasaran Jawa, dan minggu ke berapa.', kata: 'tanggal hijriyah hari ini islam jawa pasaran weton minggu ke berapa hari ke kalender',
    title: 'Tanggal Hijriah dan Jawa Hari Ini, Hari ke Berapa', desc: 'Lihat tanggal hari ini dalam Masehi, Hijriah, dan Jawa lengkap dengan pasaran, hari ke berapa dalam setahun, dan minggu ke berapa.',
    js: ['t-waktu.js'],
    panel: `<dl class="k-rinci besar" data-hasil aria-live="polite"></dl>
<div class="opts"><div class="field"><label class="label" for="th-t">Lihat tanggal lain</label><input type="date" id="th-t" data-tgl></div><div class="field"><label class="label" for="th-g">Penyesuaian Hijriah</label><select id="th-g" data-geser><option value="-1">Mundur 1 hari</option><option value="0" selected>Tanpa penyesuaian</option><option value="1">Maju 1 hari</option></select></div></div>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-maju="-1">Kemarin</button><button type="button" class="btn btn-ghost btn-sm" data-hariini>Hari ini</button><button type="button" class="btn btn-ghost btn-sm" data-maju="1">Besok</button><button type="button" class="btn btn-ghost btn-sm" data-salin>Salin</button></div>`,
    faq: [['Kenapa bisa berbeda sehari dengan kalender di rumah?', 'Tanggal Hijriah di sini memakai kalender Umm al-Qura. Kalender Kementerian Agama memakai kriteria hilal sendiri, jadi kadang berbeda satu hari. Pakai penyesuaian kalau perlu, dan untuk ibadah ikuti pengumuman resmi.'], ['Tanggal Jawa dihitung dari mana?', 'Bulan Jawa berjalan bersama bulan Hijriah sejak zaman Sultan Agung, dan tahunnya selisih 512. Pasarannya berulang setiap lima hari. Perhitungan Aboge bisa berbeda satu atau dua hari.']],
    how: ['Buka halaman ini untuk melihat tanggal hari ini.', 'Isi tanggal lain untuk melihat padanannya.'],
    terkait: ['hitung-mundur-tahun-baru', 'kalkulator-weton', 'jam-online', 'hitung-mundur'],
  },
];
