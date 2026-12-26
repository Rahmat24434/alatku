// Halaman undian dan bahan kelas.
import { area, seg, e } from './20-teks.mjs';
const num = (id, label, attr, v, min, max, lebar = 160) => `<div class="field" style="max-width:${lebar}px"><label class="label" for="${id}">${label}</label><input type="number" id="${id}" ${attr} value="${v}"${min != null ? ` min="${min}"` : ''}${max != null ? ` max="${max}"` : ''} inputmode="numeric"></div>`;
const NAMA10 = 'Andi\nBudi\nCitra\nDewi\nEko\nFitri\nGilang\nHana';
export default [
  {
    id: 'roda-undian', cat: 'acak', ikon: 'loader-pinwheel', name: 'Spin Roda Undian', short: 'Putar roda berisi nama atau hadiah pilihanmu.', kata: 'spin wheel roda putar nama hadiah doorprize giveaway acak undian live tiktok',
    title: 'Spin Wheel Online: Roda Undian Nama dan Hadiah', desc: 'Putar roda undian untuk memilih nama, hadiah, atau tugas secara acak. Isi sendiri, pemenang bisa dibuang otomatis, ada mode layar penuh untuk acara.',
    js: ['t-acak.js'],
    panel: `<div class="roda-kisi"><div class="roda-panggung" data-panggung><div class="roda"><canvas width="760" height="760" role="img" aria-label="Roda undian, klik untuk memutar"></canvas><i class="jarum" aria-hidden="true"></i></div><div class="menang" data-menang hidden aria-live="assertive"><span>Terpilih</span><strong></strong></div><button type="button" class="btn btn-primary btn-besar" data-putar>Putar</button></div>
<div class="roda-isi">${area('ru-isi', 'Isi roda, satu per baris', NAMA10, '', 'data-isi', 9)}<p class="hint" data-jumlah></p>
<div class="chips" aria-label="Contoh isi"><button type="button" data-isi-contoh="Ya|Tidak|Ya|Tidak|Ya|Tidak">Ya atau tidak</button><button type="button" data-isi-contoh="Nasi goreng|Bakso|Soto|Mie ayam|Sate|Gado-gado|Ayam geprek|Pecel lele">Makan apa</button><button type="button" data-isi-contoh="Voucher Rp10.000|Coba lagi|Kaus|Coba lagi|Tumbler|Coba lagi|Voucher Rp50.000|Coba lagi">Hadiah</button><button type="button" data-isi-contoh="1|2|3|4|5|6|7|8|9|10">Angka 1-10</button></div>
<div class="checks"><label class="check"><input type="checkbox" data-buang> Buang yang sudah terpilih</label><label class="check"><input type="checkbox" data-senyap> Tanpa suara</label></div>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-kocok>Acak urutan</button><button type="button" class="btn btn-ghost btn-sm" data-kosong>Kosongkan</button><button type="button" class="btn btn-ghost btn-sm" data-penuh>Layar penuh</button></div>
<p class="hint" hidden>Riwayat: <span data-riwayat></span></p></div></div>`,
    how: ['Ganti daftar di samping roda dengan nama atau hadiahmu.', 'Klik <strong>Putar</strong> atau klik rodanya.', 'Untuk undian berhadiah, centang <strong>Buang yang sudah terpilih</strong> supaya satu orang tidak menang dua kali.'],
    faq: [['Apakah hasilnya benar-benar acak?', 'Ya. Pemenang dipilih dulu memakai sumber acak bawaan perangkatmu, lalu roda berputar menuju pilihan itu. Kami tidak bisa mengatur siapa yang menang.'], ['Berapa nama yang bisa dimasukkan?', 'Sampai 300 nama. Di atas 60 nama tulisannya jadi kecil, tetapi peluangnya tetap sama.'], ['Apakah daftarnya tersimpan?', 'Tersimpan di browser perangkat ini supaya tidak perlu mengetik ulang. Tidak dikirim ke mana pun.']],
    terkait: ['undian-bebek', 'spin-angka', 'spin-huruf', 'spin-makanan', 'spin-hukuman', 'undian-doorprize', 'kocok-arisan', 'bagi-kelompok'],
  },
  {
    id: 'kocok-arisan', cat: 'acak', ikon: 'coins', name: 'Kocok Arisan Online', short: 'Undi pemenang arisan dan urutan bulannya.', kata: 'arisan kocokan undian ibu rt keluarga urutan pemenang',
    title: 'Kocok Arisan Online: Undi Pemenang dan Urutan Bulan', desc: 'Kocok arisan online dengan adil. Pilih satu pemenang tiap pertemuan atau langsung buat urutan semua bulan. Yang sudah dapat tidak ikut dikocok lagi.',
    js: ['t-acak.js'],
    panel: `<p class="layar-undi" data-layar aria-live="assertive">Siap dikocok</p>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-kocok>Kocok</button></div>
${seg('mode', 'Cara mengocok', [['satu', 'Satu pemenang'], ['urut', 'Urutan semua bulan']], 'satu')}
<div class="opts">${area('ka2-isi', 'Nama anggota, satu per baris', 'Bu Ani\nBu Dewi\nBu Erna\nBu Fatimah\nBu Ida\nBu Lilis\nBu Nur\nBu Sri', '', 'data-isi', 8)}<div class="field"><label class="label" for="ka2-iuran">Iuran per orang (boleh kosong)</label><div class="unit"><span>Rp</span><input type="text" id="ka2-iuran" data-iuran inputmode="numeric" placeholder="100.000"></div><label class="label" for="ka2-mulai" style="margin-top:10px">Bulan pertama</label><input type="month" id="ka2-mulai" data-mulai><p class="hint" data-ikut></p><p class="hint" data-sudah></p></div></div>
<div data-hasil></div>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-salin>Salin hasil</button><button type="button" class="btn btn-ghost btn-sm" data-cetak>Cetak</button><button type="button" class="btn btn-ghost btn-sm" data-batal>Batalkan pemenang terakhir</button><button type="button" class="btn btn-ghost btn-sm" data-baru>Mulai putaran baru</button></div>`,
    how: ['Tulis nama anggota, satu per baris.', 'Klik <strong>Kocok</strong> saat pertemuan. Pemenangnya dicatat dan tidak ikut kocokan berikutnya.', 'Kalau ingin adil sejak awal, pilih <strong>Urutan semua bulan</strong> lalu bagikan hasilnya ke grup.'],
    faq: [['Bagaimana kalau browser ditutup?', 'Daftar dan pemenangnya tersimpan di perangkat ini, jadi bulan depan tinggal dibuka lagi. Pakai HP atau komputer yang sama.'], ['Satu orang ikut dua nama, bisa?', 'Bisa. Tulis dua baris, misalnya "Bu Ani 1" dan "Bu Ani 2".'], ['Supaya tidak ada yang curiga?', 'Kocok di depan semua anggota, atau rekam layarnya. Pilihannya memakai sumber acak perangkat dan tidak bisa diatur.']],
    terkait: ['roda-undian', 'acak-nama', 'kalkulator-persen'],
  },
  {
    id: 'bagi-kelompok', cat: 'acak', ikon: 'users', name: 'Bagi Kelompok Acak', short: 'Bagi siswa atau peserta ke kelompok dengan adil.', kata: 'pembagian kelompok acak siswa kelas random team generator regu',
    title: 'Pembagian Kelompok Acak untuk Kelas dan Acara', desc: 'Bagi daftar nama menjadi beberapa kelompok secara acak. Atur jumlah kelompok atau anggota, ratakan laki-laki dan perempuan, lalu salin atau cetak.',
    js: ['t-acak.js'],
    panel: `${area('bk-isi', 'Daftar nama, satu per baris', 'Andi (L)\nBudi (L)\nCitra (P)\nDewi (P)\nEko (L)\nFitri (P)\nGilang (L)\nHana (P)\nIndra (L)\nJoko (L)\nKartika (P)\nLina (P)', '', 'data-isi', 8)}
<div class="opts">${seg('cara', 'Bagi berdasarkan', [['kelompok', 'Jumlah kelompok'], ['anggota', 'Anggota per kelompok']], 'kelompok')}<div class="field" style="max-width:200px"><label class="label" for="bk-n" data-label-n>Jumlah kelompok</label><input type="number" id="bk-n" data-n value="3" min="1" max="60" inputmode="numeric"></div></div>
<div class="checks"><label class="check"><input type="checkbox" data-rata checked> Ratakan L dan P (tulis L atau P di belakang nama)</label><label class="check"><input type="checkbox" data-ketua> Pilihkan ketua</label></div>
<div class="actions"><button type="button" class="btn btn-primary" data-buat>Bagi kelompok</button><button type="button" class="btn btn-ghost" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-cetak>Cetak</button></div>
<div class="kelompok-kisi" data-hasil aria-live="polite"></div>`,
    how: ['Tempel daftar nama dari Excel atau WhatsApp.', 'Pilih jumlah kelompok atau jumlah anggotanya.', 'Klik <strong>Bagi kelompok</strong>. Klik lagi kalau ingin hasil lain.'],
    faq: [['Kalau jumlahnya tidak habis dibagi?', 'Sisanya disebar satu per satu, jadi selisih antarkelompok paling banyak satu orang.'], ['Bisa mengunci dua orang di kelompok berbeda?', 'Belum bisa otomatis. Acak lagi sampai cocok, atau pindahkan sendiri setelah disalin.']],
    terkait: ['acak-nama', 'roda-undian', 'papan-skor'],
  },
  {
    id: 'acak-nama', cat: 'acak', ikon: 'shuffle', name: 'Acak Nama & Urutan', short: 'Acak urutan presentasi atau ambil beberapa nama.', kata: 'random nama urutan acak pilih pemenang giveaway urutan maju presentasi',
    title: 'Acak Nama Online: Urutan Presentasi dan Pemenang Giveaway', desc: 'Acak urutan nama atau ambil beberapa pemenang sekaligus dari daftar. Cocok untuk urutan presentasi, giveaway, dan giliran tugas.',
    js: ['t-acak.js'],
    panel: `${area('an-isi', 'Daftar nama, satu per baris', NAMA10, '', 'data-isi', 8)}
<div class="opts">${seg('mode', 'Hasil', [['urut', 'Acak semua urutan'], ['pilih', 'Ambil beberapa nama']], 'urut')}<div data-kolom-n hidden>${num('an-n', 'Berapa nama', 'data-n', 1, 1, 500)}</div></div>
<div class="actions"><button type="button" class="btn btn-primary" data-buat>Acak sekarang</button><button type="button" class="btn btn-ghost" data-salin>Salin hasil</button></div>
<ol class="hasil-urut" data-hasil aria-live="polite"></ol>`,
    how: ['Tempel daftar namanya.', 'Pilih mengacak semua urutan atau mengambil beberapa nama saja.', 'Klik <strong>Acak sekarang</strong>, lalu salin hasilnya.'],
    faq: [['Cocok untuk giveaway Instagram?', 'Bisa. Kumpulkan nama akun dari komentar, tempel di sini satu per baris, lalu ambil pemenangnya. Rekam layar supaya peserta percaya.'], ['Nama ganda dihitung dua kali?', 'Ya, setiap baris satu kesempatan. Hapus yang ganda dulu lewat <a href="alat-teks.html">Rapikan Teks</a> kalau tidak diinginkan.']],
    terkait: ['roda-undian', 'bagi-kelompok', 'angka-acak'],
  },
  {
    id: 'angka-acak', cat: 'acak', ikon: 'hash', name: 'Angka Acak', short: 'Undi nomor kupon atau pilih angka 1 sampai 100.', kata: 'random number generator nomor undian kupon doorprize acak 1-10 1-100',
    title: 'Angka Acak 1-10, 1-100, dan Nomor Undian Doorprize', desc: 'Buat angka acak dari rentang yang kamu tentukan, tanpa angka ganda, sampai 1.000 angka sekaligus. Ada layar penuh untuk undian doorprize.',
    js: ['t-acak.js'],
    panel: `<div class="panggung-angka" data-panggung><p class="layar-undi" data-hasil aria-live="assertive">?</p></div>
<div class="opts">${num('aa-a', 'Dari', 'data-a', 1)}${num('aa-b', 'Sampai', 'data-b', 100)}${num('aa-n', 'Berapa angka', 'data-n', 1, 1, 1000)}</div>
<div class="chips" aria-label="Rentang cepat"><button type="button" data-rentang="1-10">1-10</button><button type="button" data-rentang="1-100">1-100</button><button type="button" data-rentang="1-500">1-500</button><button type="button" data-rentang="0-9-4">4 angka</button><button type="button" data-rentang="1-6-2">Dua dadu</button></div>
<div class="checks"><label class="check"><input type="checkbox" data-unik checked> Tanpa angka ganda</label><label class="check"><input type="checkbox" data-urut> Urutkan</label></div>
<p class="msg" data-msg hidden></p>
<div class="actions"><button type="button" class="btn btn-primary" data-buat>Acak</button><button type="button" class="btn btn-ghost" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-penuh>Layar penuh</button></div>
<p class="hint" data-riwayat></p>`,
    how: ['Isi angka terkecil dan terbesar, misalnya nomor kupon 1 sampai 350.', 'Tentukan berapa angka yang diambil.', 'Klik <strong>Acak</strong>. Pakai layar penuh saat ditampilkan di proyektor.'],
    faq: [['Apa beda angka acak di sini dengan yang di Excel?', 'Excel memakai rumus yang polanya bisa ditebak. Di sini dipakai sumber acak bawaan perangkat yang juga dipakai untuk membuat kata sandi.'], ['Bisa untuk memilih nomor lotre?', 'Alat ini untuk undian acara, kelas, dan permainan. Judi dilarang di Indonesia dan peluangnya selalu merugikan pemain.']],
    terkait: ['roda-undian', 'lempar-dadu', 'acak-nama'],
  },
  {
    id: 'lempar-dadu', cat: 'acak', ikon: 'dices', name: 'Lempar Dadu', short: 'Satu sampai enam dadu, juga dadu 4 sampai 100 sisi.', kata: 'dadu online ular tangga ludo monopoli roll dice d20',
    title: 'Lempar Dadu Online: 1 sampai 6 Dadu', desc: 'Lempar dadu online untuk ular tangga, ludo, monopoli, dan permainan papan. Bisa 1 sampai 6 dadu, dan dadu 4, 8, 10, 12, 20, atau 100 sisi.',
    js: ['t-acak.js'],
    panel: `<div class="meja-dadu" data-meja></div><p class="ket-undi" data-ket aria-live="polite"></p>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-lempar>Lempar</button></div>
<div class="opts">${seg('jumlah', 'Jumlah dadu', [1, 2, 3, 4, 5, 6].map((n) => [String(n), String(n)]), '2')}<div class="field" style="max-width:220px"><label class="label" for="ld-s">Sisi dadu</label><select id="ld-s" data-sisi>${[6, 4, 8, 10, 12, 20, 100].map((n) => `<option value="${n}">${n} sisi</option>`).join('')}</select></div></div>
<p class="hint" data-riwayat></p>`,
    how: ['Pilih jumlah dadu.', 'Klik <strong>Lempar</strong> atau ketuk dadunya.'],
    faq: [['Jumlah berapa yang paling sering muncul dari dua dadu?', 'Tujuh, dengan peluang 6 dari 36. Paling jarang 2 dan 12, masing-masing 1 dari 36.'], ['Apakah dadunya adil?', 'Ya, setiap sisi punya peluang yang sama persis.']],
    terkait: ['lempar-koin', 'angka-acak', 'papan-skor'],
  },
  {
    id: 'lempar-koin', cat: 'acak', ikon: 'circle-dollar-sign', name: 'Lempar Koin', short: 'Angka atau gambar, lengkap dengan hitungannya.', kata: 'koin flip coin angka gambar heads tails peluang',
    title: 'Lempar Koin Online: Angka atau Gambar', desc: 'Lempar koin online untuk memilih angka atau gambar. Ada hitungan persentase dan 100 lemparan sekaligus untuk pelajaran peluang.',
    js: ['t-acak.js'],
    panel: `<div class="koin-wadah"><div class="koin" data-koin><span class="sisi">500</span><span class="sisi belakang"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-5 0-8-3-8-7 3 0 5 1 6 3-1-5 0-9 2-13 2 4 3 8 2 13 1-2 3-3 6-3 0 4-3 7-8 7z"/></svg></span></div></div>
<p class="ket-undi" data-ket aria-live="polite">Siap dilempar</p>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-lempar>Lempar koin</button></div>
<div class="tiles"><div class="tile"><span class="k">Angka</span><span class="v" data-angka>0</span></div><div class="tile"><span class="k">Gambar</span><span class="v" data-gambar>0</span></div></div>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-seratus>Tambah 100 lemparan</button><button type="button" class="btn btn-ghost btn-sm" data-nol>Mulai dari nol</button></div>`,
    how: ['Tentukan dulu pilihanmu: angka atau gambar.', 'Klik <strong>Lempar koin</strong>.'],
    faq: [['Kenapa hasilnya tidak tepat 50%?', 'Pada lemparan sedikit, selisihnya bisa besar. Tekan tombol 100 lemparan beberapa kali dan lihat persentasenya makin mendekati 50%. Ini contoh hukum bilangan besar.']],
    terkait: ['lempar-dadu', 'roda-undian', 'angka-acak'],
  },
  {
    id: 'papan-skor', cat: 'acak', ikon: 'trophy', name: 'Papan Skor', short: 'Skor badminton, voli, futsal, dan lomba.', kata: 'papan skor digital scoreboard badminton voli futsal tenis meja set lomba 17an',
    title: 'Papan Skor Digital Online untuk Badminton, Voli, Futsal', desc: 'Papan skor digital dengan set dan waktu, bisa layar penuh di HP, laptop, atau TV. Cocok untuk badminton, voli, futsal, tenis meja, dan lomba.',
    js: ['t-acak.js'],
    panel: `<div class="skor" data-panggung><div class="skor-tim a"><input type="text" data-nama="0" aria-label="Nama tim kiri" maxlength="24"><button type="button" class="skor-angka" data-aksi="tambah:0" aria-label="Tambah skor tim kiri"><span data-skor="0">0</span></button><p>Set <b data-set="0">0</b></p><div class="skor-tb"><button type="button" data-aksi="kurang:0" aria-label="Kurangi skor tim kiri">-1</button><button type="button" data-aksi="tambah:0:2">+2</button><button type="button" data-aksi="tambah:0:3">+3</button><button type="button" data-aksi="set:0">Menang set</button></div></div>
<div class="skor-tim b"><input type="text" data-nama="1" aria-label="Nama tim kanan" maxlength="24"><button type="button" class="skor-angka" data-aksi="tambah:1" aria-label="Tambah skor tim kanan"><span data-skor="1">0</span></button><p>Set <b data-set="1">0</b></p><div class="skor-tb"><button type="button" data-aksi="kurang:1" aria-label="Kurangi skor tim kanan">-1</button><button type="button" data-aksi="tambah:1:2">+2</button><button type="button" data-aksi="tambah:1:3">+3</button><button type="button" data-aksi="set:1">Menang set</button></div></div>
<div class="skor-jam"><span data-jam>00:00</span><button type="button" data-aksi="waktu">Mulai waktu</button></div></div>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-aksi="urung">Batalkan</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="tukar">Tukar sisi</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="penuh">Layar penuh</button><button type="button" class="btn btn-ghost btn-sm" data-aksi="nol">Mulai dari nol</button></div>`,
    how: ['Ketik nama kedua tim.', 'Ketuk angka skornya untuk menambah satu poin. Untuk basket, pakai +2 atau +3.', 'Tekan <strong>Menang set</strong> saat satu set selesai. Skor kembali nol dan jumlah set bertambah.'],
    faq: [['Bisa ditampilkan di TV?', 'Bisa. Sambungkan laptop ke TV lalu pilih layar penuh, atau cerminkan layar HP ke TV.'], ['Skornya hilang kalau halaman tertutup?', 'Tidak. Skor tersimpan di perangkat ini sampai kamu menekan Mulai dari nol.']],
    terkait: ['stopwatch', 'timer', 'bagi-kelompok'],
  },
  {
    id: 'tasbih-digital', cat: 'iba', ikon: 'circle-dot', name: 'Tasbih Digital', short: 'Penghitung zikir 33, 99, atau 100 dengan getar.', kata: 'tasbih online dzikir zikir counter penghitung 33 99 istighfar sholawat',
    title: 'Tasbih Digital Online: Penghitung Zikir 33, 99, 100', desc: 'Tasbih digital di browser untuk menghitung zikir, istigfar, dan selawat. Target 33, 99, atau 100, dengan getar dan hitungan yang tersimpan.',
    js: ['t-acak.js'],
    panel: `<div class="field" style="max-width:420px"><label class="label" for="td-b">Bacaan</label><select id="td-b" data-bacaan><option value="0" data-arab="سُبْحَانَ اللهِ" data-arti="Mahasuci Allah">Subhanallah</option><option value="1" data-arab="اَلْحَمْدُ لِلّٰهِ" data-arti="Segala puji bagi Allah">Alhamdulillah</option><option value="2" data-arab="اَللهُ أَكْبَرُ" data-arti="Allah Mahabesar">Allahu akbar</option><option value="3" data-arab="لَا إِلٰهَ إِلَّا اللهُ" data-arti="Tiada tuhan selain Allah">La ilaha illallah</option><option value="4" data-arab="أَسْتَغْفِرُ اللهَ الْعَظِيْمَ" data-arti="Aku memohon ampun kepada Allah Yang Mahaagung">Astagfirullahal azim</option><option value="5" data-arab="اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ" data-arti="Ya Allah, limpahkan rahmat kepada junjungan kami Nabi Muhammad">Selawat Nabi</option><option value="6">Hitungan bebas</option></select></div>
<p class="tasbih-arab arab" lang="ar" dir="rtl" data-tampil="arab"></p><p class="hint tengah" data-tampil="arti"></p>
<button type="button" class="tasbih" data-tekan aria-label="Tambah satu hitungan"><b data-angka aria-live="off">0</b><small>ketuk</small></button>
<p class="hint tengah" data-putaran></p>
${seg('target', 'Target', [['33', '33'], ['99', '99'], ['100', '100'], ['0', 'Tanpa target']], '33')}
<div class="checks"><label class="check"><input type="checkbox" data-getar checked> Getar</label><label class="check"><input type="checkbox" data-suara> Bunyi</label></div>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-kurang>Kurangi satu</button><button type="button" class="btn btn-ghost btn-sm" data-nol>Mulai dari nol</button><button type="button" class="btn btn-ghost btn-sm" data-nolsemua>Hapus total</button></div>`,
    how: ['Pilih bacaannya.', 'Ketuk lingkaran besar setiap satu bacaan. Di komputer bisa memakai tombol spasi.', 'HP bergetar lebih panjang saat target tercapai.'],
    faq: [['Apakah hitungannya hilang kalau ditutup?', 'Tidak. Hitungan terakhir dan totalnya tersimpan di perangkatmu.'], ['Bisa dipakai tanpa internet?', 'Bisa, setelah halaman ini pernah dibuka sekali saat ada internet.'], ['Kenapa tidak bergetar?', 'iPhone tidak mengizinkan getar dari browser. Di Android, pastikan mode getar aktif.']],
    terkait: ['dzikir-setelah-sholat', 'dzikir-pagi-petang', 'doa-harian', 'asmaul-husna'],
  },
  {
    id: 'soal-matematika-sd', cat: 'acak', ikon: 'notebook-pen', name: 'Soal Matematika SD', short: 'Buat lembar soal acak dengan kunci jawaban, siap cetak.', kata: 'lembar kerja penjumlahan pengurangan perkalian pembagian latihan anak kelas 1 2 3 worksheet',
    title: 'Pembuat Soal Matematika SD: Siap Cetak dengan Kunci', desc: 'Buat soal penjumlahan, pengurangan, perkalian, dan pembagian acak untuk SD kelas 1 sampai 6. Bisa dikerjakan di layar atau dicetak dengan kunci jawaban.',
    js: ['t-kelas.js'],
    panel: `<div class="cetak-tidak kontrol">${seg('op', 'Jenis hitungan', [['+', 'Tambah'], ['-', 'Kurang'], ['×', 'Kali'], [':', 'Bagi'], ['campur', 'Campuran']], '+')}
<div class="opts"><div class="field"><label class="label" for="sm-t">Tingkat</label><select id="sm-t" data-tingkat><option value="0">Mudah, sampai 10 (kelas 1)</option><option value="1" selected>Sedang, sampai 20 (kelas 1-2)</option><option value="2">Lanjut, sampai 100 (kelas 2-3)</option><option value="3">Sulit, sampai 1.000 (kelas 4-6)</option></select></div>${num('sm-n', 'Jumlah soal', 'data-n', 20, 5, 100)}<div class="field"><label class="label" for="sm-j">Judul lembar</label><input type="text" id="sm-j" data-judul value="Latihan Matematika" maxlength="60"></div></div>
<label class="check"><input type="checkbox" data-pinjam checked> Boleh menyimpan dan meminjam</label>
<div class="actions"><button type="button" class="btn btn-primary" data-buat>Buat soal baru</button><button type="button" class="btn btn-ghost" data-cetak>Cetak</button><button type="button" class="btn btn-ghost" data-lihat>Lihat kunci jawaban</button></div><p class="hint" data-nilai></p></div>
<div class="lembar-soal" data-lembar></div>
<div class="lembar-kunci" data-kotak-kunci hidden><h2 class="k-judul">Kunci jawaban</h2><ol data-kunci></ol></div>`,
    how: ['Pilih jenis hitungan dan tingkatnya.', 'Kerjakan langsung di layar (jawaban benar jadi hijau) atau cetak.', 'Untuk guru: buka kunci jawaban sebelum mencetak kalau kuncinya ingin ikut tercetak.'],
    faq: [['Apa maksud menyimpan dan meminjam?', 'Menyimpan: 8 + 5 = 13, puluhannya disimpan. Meminjam: 13 - 5, satuannya meminjam puluhan. Matikan pilihan ini untuk anak yang baru belajar.'], ['Boleh dibagikan ke siswa?', 'Boleh, gratis untuk kelas, les, dan di rumah.']],
    isi: `<h2>Soal per kelas, lengkap dengan soal cerita</h2><p>Halaman ini khusus hitungan dasar. Untuk soal cerita, pecahan, bangun datar, waktu, dan materi lain, buka halaman kelasnya:</p><ul>${[1, 2, 3, 4, 5, 6].map((k) => `<li><a href="soal-matematika-kelas-${k}.html">Soal matematika kelas ${k} SD</a></li>`).join('')}</ul>`,
    terkait: ['soal-matematika-kelas-3', 'game-matematika', 'tabel-perkalian', 'kalkulator-pecahan', 'teka-teki-silang'],
  },
  {
    id: 'tabel-perkalian', cat: 'acak', ikon: 'table-2', name: 'Tabel & Latihan Perkalian', short: 'Tabel perkalian 1-10 dan latihan cepat.', kata: 'perkalian 1 sampai 10 tabel kali hafalan anak sd latihan',
    title: 'Tabel Perkalian 1 sampai 10 dan Latihan Hafalan', desc: 'Tabel perkalian 1 sampai 10 yang bisa dicetak, dengan latihan hafalan perkalian. Pilih angka yang ingin dilatih dan lihat kecepatannya.',
    js: ['t-kelas.js'],
    panel: `<div class="latih-kali cetak-tidak"><div class="field" style="max-width:220px"><label class="label" for="tp-p">Latih perkalian</label><select id="tp-p" data-pilih><option value="0">Semua (1-10)</option>${Array.from({ length: 9 }, (_, i) => `<option value="${i + 2}">Perkalian ${i + 2}</option>`).join('')}</select></div><p class="soal-kali"><span data-tanya></span><input type="text" data-jawab inputmode="numeric" maxlength="3" aria-label="Jawaban" autocomplete="off"></p><p class="msg" data-ket hidden></p></div>
<div class="gulung"><table class="tabel-kali"><thead><tr><th>×</th>${Array.from({ length: 10 }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 10 }, (_, r) => `<tr><th>${r + 1}</th>${Array.from({ length: 10 }, (_, c) => `<td class="tk${r === c ? ' kuadrat' : ''}" data-r="${r + 1}" data-c="${c + 1}">${(r + 1) * (c + 1)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<div class="actions"><button type="button" class="btn btn-ghost" data-cetak>Cetak tabel</button></div>`,
    isi: `<h2>Perkalian 1 sampai 10</h2><div class="kali-daftar">${Array.from({ length: 10 }, (_, a) => `<ul>${Array.from({ length: 10 }, (_, b) => `<li>${a + 1} × ${b + 1} = ${(a + 1) * (b + 1)}</li>`).join('')}</ul>`).join('')}</div>
<h2>Cara cepat menghafal</h2><ul><li>Mulai dari yang mudah: 1, 2, 5, dan 10.</li><li>Urutannya boleh dibalik: 7 × 3 sama dengan 3 × 7. Jadi yang dihafal hanya setengahnya.</li><li>Perkalian 9: puluhannya kurang satu, dan jumlah kedua angkanya selalu 9. Contoh 9 × 6 = 54, karena 5 + 4 = 9.</li><li>Latihan 5 menit setiap hari lebih baik daripada satu jam seminggu sekali.</li></ul>`,
    how: ['Pilih perkalian yang ingin dilatih.', 'Ketik jawabannya. Soal berganti sendiri setelah angkanya lengkap.', 'Arahkan kursor ke tabel untuk melihat baris dan kolomnya.'],
    faq: [['Kelas berapa anak mulai menghafal perkalian?', 'Biasanya mulai kelas 2 SD, dan diharapkan lancar di kelas 3.']],
    terkait: ['soal-matematika-sd', 'kpk-fpb', 'sudoku'],
  },
  {
    id: 'teka-teki-silang', cat: 'acak', ikon: 'puzzle', name: 'Pembuat TTS', short: 'Buat teka-teki silang dari kata dan petunjukmu.', kata: 'teka teki silang tts generator pembuat guru crossword media pembelajaran cetak',
    title: 'Pembuat Teka-Teki Silang (TTS) Otomatis, Siap Cetak', desc: 'Buat teka-teki silang otomatis dari daftar kata dan petunjuk. Bisa dimainkan di layar, dicetak, dan ada kunci jawabannya. Gratis untuk guru.',
    js: ['t-acak.js', 't-kelas.js'],
    panel: `<div class="cetak-tidak kontrol">${area('tk-isi', 'Kata dan petunjuk, satu per baris', 'PANCASILA: Dasar negara Indonesia\nGARUDA: Lambang negara Indonesia\nJAKARTA: Kota tempat proklamasi dibacakan\nSOEKARNO: Presiden pertama Indonesia\nMERAH PUTIH: Warna bendera Indonesia\nAGUSTUS: Bulan kemerdekaan Indonesia\nHATTA: Wakil presiden pertama\nPROKLAMASI: Pernyataan kemerdekaan\nSUPRATMAN: Pencipta lagu Indonesia Raya', '', 'data-isi', 9)}
<div class="field" style="max-width:420px"><label class="label" for="tk-j">Judul</label><input type="text" id="tk-j" data-judul value="Teka-Teki Silang Kemerdekaan" maxlength="70"></div>
<div class="actions"><button type="button" class="btn btn-primary" data-buat>Susun TTS</button><button type="button" class="btn btn-ghost" data-cek>Periksa jawaban</button><button type="button" class="btn btn-ghost" data-kunci>Lihat kunci</button><button type="button" class="btn btn-ghost" data-cetak>Cetak</button></div></div>
<p class="msg cetak-tidak" data-msg hidden></p>
<div class="tts-kisi"><div data-papan></div><div class="tts-petunjuk" data-petunjuk></div></div>`,
    how: ['Tulis <strong>KATA: petunjuknya</strong>, satu per baris. Sepuluh sampai dua puluh kata biasanya pas.', 'Klik <strong>Susun TTS</strong>. Klik lagi untuk susunan lain.', 'Cetak untuk dibagikan, atau kerjakan langsung di layar.'],
    faq: [['Kenapa ada kata yang tidak masuk?', 'Setiap kata harus punya huruf yang sama dengan kata lain supaya bisa bersilangan. Susun ulang, atau ganti dengan kata yang punya huruf hidup umum seperti A dan I.'], ['Bisa memakai kata dua suku seperti MERAH PUTIH?', 'Bisa. Spasinya dihilangkan otomatis.'], ['Bagaimana mencetak kuncinya?', 'Klik <strong>Lihat kunci</strong> dulu, lalu cetak.']],
    terkait: ['cari-kata', 'soal-matematika-sd', 'sudoku'],
  },
  {
    id: 'cari-kata', cat: 'acak', ikon: 'text-search', name: 'Pembuat Cari Kata', short: 'Kotak huruf untuk mencari kata tersembunyi.', kata: 'word search cari kata acak huruf tersembunyi permainan kelas guru cetak',
    title: 'Pembuat Permainan Cari Kata (Word Search), Siap Cetak', desc: 'Buat permainan cari kata dari daftar katamu sendiri. Atur ukuran dan arah kata, mainkan di layar, atau cetak dengan kuncinya.',
    js: ['t-acak.js', 't-kelas.js'],
    panel: `<div class="cetak-tidak kontrol">${area('ck-isi', 'Daftar kata, pisahkan dengan baris atau koma', 'gajah, harimau, komodo, orangutan, cenderawasih, badak, anoa, kucing, elang, penyu', '', 'data-isi', 4)}
<div class="opts"><div class="field" style="max-width:220px"><label class="label" for="ck-u">Ukuran kotak</label><select id="ck-u" data-ukuran>${[8, 10, 12, 14, 16, 18, 20].map((n) => `<option value="${n}"${n === 14 ? ' selected' : ''}>${n} × ${n}</option>`).join('')}</select></div>${seg('arah', 'Kesulitan', [['mudah', 'Mudah'], ['sedang', 'Sedang'], ['sulit', 'Sulit']], 'sedang')}<div class="field"><label class="label" for="ck-j">Judul</label><input type="text" id="ck-j" data-judul value="Cari Nama Hewan" maxlength="60"></div></div>
<div class="actions"><button type="button" class="btn btn-primary" data-buat>Buat lagi</button><button type="button" class="btn btn-ghost" data-kunci>Tampilkan kunci</button><button type="button" class="btn btn-ghost" data-cetak>Cetak</button></div></div>
<p class="msg cetak-tidak" data-msg hidden></p>
<div data-papan></div><ul class="ck-daftar" data-daftar></ul>`,
    how: ['Tulis katanya, lalu pilih ukuran dan kesulitan.', 'Untuk bermain, tarik dari huruf pertama sampai huruf terakhir kata yang ditemukan.', 'Mudah hanya mendatar dan menurun. Sedang menambah miring. Sulit menambah arah terbalik.'],
    faq: [['Berapa kata yang pas untuk satu kotak?', 'Untuk 14 × 14 sekitar 8 sampai 15 kata. Kalau ada yang tidak muat, besarkan kotaknya.']],
    terkait: ['teka-teki-silang', 'sudoku', 'soal-matematika-sd'],
  },
  {
    id: 'sudoku', cat: 'acak', ikon: 'grid-2x2', name: 'Sudoku', short: 'Main sudoku tiga tingkat atau cetak soalnya.', kata: 'sudoku online mudah sedang sulit cetak asah otak',
    title: 'Sudoku Online Bahasa Indonesia: Mudah, Sedang, Sulit', desc: 'Main sudoku online gratis tanpa iklan yang mengganggu. Tiga tingkat, ada bantuan dan waktu, setiap soal hanya punya satu jawaban. Bisa dicetak.',
    js: ['t-acak.js', 't-kelas.js'],
    panel: `<div class="cetak-tidak">${seg('tingkat', 'Tingkat', [['mudah', 'Mudah'], ['sedang', 'Sedang'], ['sulit', 'Sulit']], 'mudah')}</div>
<div class="sudoku-kisi"><div class="sudoku" data-papan role="grid" aria-label="Papan sudoku"></div>
<div class="sudoku-alat cetak-tidak"><p class="jam-kecil" data-jam>00:00</p><div class="angka-kisi">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-angka="${n}">${n}</button>`).join('')}<button type="button" data-angka="0" class="lebar">Hapus</button></div><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-bantu>Bantu satu kotak</button><button type="button" class="btn btn-ghost btn-sm" data-kunci>Lihat jawaban</button><button type="button" class="btn btn-ghost btn-sm" data-cetak>Cetak</button><button type="button" class="btn btn-primary btn-sm" data-baru>Soal baru</button></div></div></div>
<p class="msg cetak-tidak" data-msg hidden></p>`,
    how: ['Isi kotak kosong dengan angka 1 sampai 9.', 'Setiap baris, kolom, dan kotak 3 × 3 tidak boleh berisi angka yang sama.', 'Klik kotaknya lalu pilih angka, atau ketik dari keyboard. Angka yang bentrok jadi merah.'],
    faq: [['Mulai dari mana supaya cepat?', 'Cari baris, kolom, atau kotak yang sudah terisi 7 atau 8 angka. Lalu cari angka yang sudah muncul banyak dan lihat di mana ia masih bisa ditaruh.'], ['Apakah semua soal pasti bisa diselesaikan?', 'Ya. Setiap soal diperiksa dulu dan hanya punya satu jawaban, jadi tidak perlu menebak.']],
    terkait: ['teka-teki-silang', 'cari-kata', 'tabel-perkalian'],
  },
];
