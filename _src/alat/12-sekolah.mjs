// Halaman kalkulator pelajaran dan konversi satuan.
import { tbl } from './10-uang.mjs';
const S = [
  {
    id: 'kalkulator-pecahan', cat: 'hit', kalk: 'kalkulator-pecahan', ikon: 'divide', name: 'Kalkulator Pecahan',
    short: 'Tambah, kurang, kali, bagi pecahan dengan caranya.', kata: 'pecahan campuran sederhanakan penyebut matematika sd',
    title: 'Kalkulator Pecahan Biasa dan Campuran dengan Caranya', desc: 'Hitung penjumlahan, pengurangan, perkalian, dan pembagian pecahan biasa, campuran, atau desimal, lengkap dengan langkah pengerjaannya.',
    isi: `<h2>Aturan singkat menghitung pecahan</h2>
<ul><li><strong>Tambah dan kurang</strong>: samakan penyebutnya dulu dengan KPK, lalu hitung pembilangnya.</li><li><strong>Kali</strong>: pembilang dikali pembilang, penyebut dikali penyebut.</li><li><strong>Bagi</strong>: balik pecahan kedua, lalu kalikan.</li><li><strong>Pecahan campuran</strong>: ubah dulu ke pecahan biasa. 1 1/2 menjadi 3/2 karena (1 × 2) + 1 = 3.</li></ul>
<h2>Pecahan yang sering muncul</h2>${tbl(['Pecahan', 'Desimal', 'Persen'], [['1/2', '0,5', '50%'], ['1/3', '0,3333', '33,33%'], ['1/4', '0,25', '25%'], ['3/4', '0,75', '75%'], ['1/5', '0,2', '20%'], ['1/8', '0,125', '12,5%'], ['3/8', '0,375', '37,5%'], ['2/3', '0,6667', '66,67%']], [1, 2])}`,
    faq: [['Bagaimana menulis pecahan campuran?', 'Tulis angka bulatnya, spasi, lalu pecahannya. Contoh: 2 3/4.'], ['Bisa untuk pecahan negatif?', 'Bisa. Tulis tanda minus di depan, misalnya -3/5.']],
    terkait: ['kpk-fpb', 'persamaan-kuadrat', 'kalkulator-persen'],
  },
  {
    id: 'kpk-fpb', cat: 'hit', kalk: 'kpk-fpb', ikon: 'sigma', name: 'Kalkulator KPK dan FPB',
    short: 'Cari KPK dan FPB dengan faktorisasi prima.', kata: 'kelipatan persekutuan terkecil faktor persekutuan terbesar pohon faktor prima',
    title: 'Kalkulator KPK dan FPB dengan Faktorisasi Prima', desc: 'Cari KPK dan FPB dari dua sampai delapan bilangan, lengkap dengan faktorisasi prima dan langkah pengerjaan untuk PR matematika.',
    isi: `<h2>Kapan memakai KPK, kapan memakai FPB?</h2>
<p><strong>KPK</strong> dipakai untuk soal tentang kejadian yang berulang dan bertemu lagi. Contoh: lampu merah menyala tiap 12 detik dan lampu hijau tiap 18 detik, kapan menyala bersama lagi? Jawabannya KPK 12 dan 18, yaitu 36 detik.</p>
<p><strong>FPB</strong> dipakai untuk soal membagi rata sebanyak-banyaknya. Contoh: 24 buku dan 36 pensil dibagi ke sebanyak mungkin anak dengan jumlah sama. Jawabannya FPB 24 dan 36, yaitu 12 anak.</p>`,
    faq: [['Apakah 1 bisa menjadi FPB?', 'Bisa. Kalau dua bilangan tidak punya faktor yang sama selain 1, FPB-nya 1. Contohnya 8 dan 15.'], ['Berapa bilangan yang bisa dihitung sekaligus?', 'Dua sampai delapan bilangan bulat positif, masing-masing sampai satu miliar.']],
    terkait: ['kalkulator-pecahan', 'kalkulator-rata-rata', 'persamaan-kuadrat'],
  },
  {
    id: 'persamaan-kuadrat', cat: 'hit', kalk: 'persamaan-kuadrat', ikon: 'square-function', name: 'Kalkulator Persamaan Kuadrat',
    short: 'Akar, diskriminan, titik puncak, dan langkahnya.', kata: 'rumus abc akar diskriminan parabola titik puncak faktor',
    title: 'Kalkulator Persamaan Kuadrat: Akar dan Langkahnya', desc: 'Cari akar persamaan kuadrat dengan rumus abc, lengkap dengan diskriminan, titik puncak, sumbu simetri, dan bentuk faktornya.',
    isi: `<h2>Membaca nilai diskriminan</h2>${tbl(['Diskriminan (D)', 'Artinya'], [['D lebih dari 0', 'Dua akar real yang berbeda. Grafik memotong sumbu x di dua titik.'], ['D sama dengan 0', 'Dua akar kembar. Grafik menyinggung sumbu x di satu titik.'], ['D kurang dari 0', 'Tidak ada akar real. Grafik tidak menyentuh sumbu x.']])}`,
    faq: [['Bagaimana kalau soalnya belum berbentuk ax² + bx + c = 0?', 'Pindahkan semua suku ke satu sisi dulu. Misalnya x² = 5x - 6 menjadi x² - 5x + 6 = 0, jadi a = 1, b = -5, c = 6.'], ['Apa arti hasil dengan huruf i?', 'Itu akar kompleks, muncul kalau diskriminannya negatif. Untuk pelajaran SMP dan sebagian besar SMA, cukup ditulis tidak punya akar real.']],
    terkait: ['kalkulator-pecahan', 'kpk-fpb', 'luas-bangun-datar'],
  },
  {
    id: 'luas-bangun-datar', cat: 'hit', kalk: 'luas-bangun-datar', ikon: 'triangle-right', name: 'Luas & Keliling Bangun Datar',
    short: 'Segitiga, lingkaran, trapesium, dan lainnya.', kata: 'rumus luas segitiga lingkaran persegi trapesium jajar genjang belah ketupat layang-layang keliling',
    title: 'Kalkulator Luas dan Keliling Bangun Datar dengan Rumus', desc: 'Hitung luas dan keliling persegi, persegi panjang, segitiga, lingkaran, jajar genjang, trapesium, belah ketupat, dan layang-layang.',
    isi: `<h2>Rumus bangun datar</h2>${tbl(['Bangun', 'Luas', 'Keliling'], [['Persegi', 's × s', '4 × s'], ['Persegi panjang', 'p × l', '2 × (p + l)'], ['Segitiga', '½ × alas × tinggi', 'jumlah ketiga sisi'], ['Lingkaran', 'π × r²', '2 × π × r'], ['Jajar genjang', 'alas × tinggi', '2 × (alas + sisi miring)'], ['Trapesium', '½ × (a + b) × tinggi', 'jumlah semua sisi'], ['Belah ketupat', '½ × d₁ × d₂', '4 × sisi'], ['Layang-layang', '½ × d₁ × d₂', '2 × (sisi pendek + sisi panjang)']])}`,
    faq: [['Pakai π = 22/7 atau 3,14?', 'Kalau jari-jarinya kelipatan 7, pakai 22/7 supaya hasilnya bulat. Selain itu pakai 3,14. Alat ini memakai nilai π yang lengkap dan menampilkan hasil 22/7 kalau jari-jarinya kelipatan 7.'], ['Menghitung luas tanah yang bentuknya tidak beraturan?', 'Pakai <a href="/tanahku/">Tanahku</a>, alat khusus untuk luas tanah segi empat dan segi banyak.']],
    terkait: ['volume-bangun-ruang', 'konversi-luas', 'kebutuhan-keramik'],
  },
  {
    id: 'volume-bangun-ruang', cat: 'hit', kalk: 'volume-bangun-ruang', ikon: 'box', name: 'Volume & Luas Bangun Ruang',
    short: 'Kubus, balok, tabung, kerucut, limas, bola, prisma.', kata: 'rumus volume tabung kerucut bola limas prisma kubus balok luas permukaan liter',
    title: 'Kalkulator Volume Bangun Ruang: Tabung, Bola, Kerucut', desc: 'Hitung volume dan luas permukaan kubus, balok, tabung, kerucut, bola, limas, dan prisma. Hasil volume juga dalam liter.',
    isi: `<h2>Rumus volume</h2>${tbl(['Bangun', 'Volume'], [['Kubus', 's³'], ['Balok', 'p × l × t'], ['Tabung', 'π × r² × t'], ['Kerucut', '⅓ × π × r² × t'], ['Bola', '⁴⁄₃ × π × r³'], ['Limas segi empat', '⅓ × luas alas × t'], ['Prisma segitiga', 'luas segitiga × panjang']])}`,
    faq: [['1 m³ berapa liter?', '1.000 liter. Kalau ukurannya dalam cm, 1.000 cm³ sama dengan 1 liter.'], ['Bagaimana menghitung isi tandon atau bak?', 'Ukur bagian dalamnya. Untuk tandon bulat pilih tabung, untuk bak kotak pilih balok, lalu lihat hasil dalam liter.']],
    terkait: ['luas-bangun-datar', 'konversi-volume', 'kebutuhan-beton'],
  },
  {
    id: 'konversi-bilangan', cat: 'hit', kalk: 'konversi-bilangan', ikon: 'binary', name: 'Konversi Bilangan Biner & Heksa',
    short: 'Desimal, biner, oktal, dan heksadesimal.', kata: 'biner desimal oktal heksadesimal hexadecimal informatika tik basis',
    title: 'Konversi Bilangan: Desimal, Biner, Oktal, Heksadesimal', desc: 'Ubah bilangan desimal ke biner, oktal, dan heksadesimal atau sebaliknya, lengkap dengan cara pengerjaan untuk pelajaran informatika.',
    isi: `<h2>Tabel bilangan 0 sampai 15</h2>${tbl(['Desimal', 'Biner', 'Oktal', 'Heksa'], Array.from({ length: 16 }, (_, i) => [i, i.toString(2).padStart(4, '0'), i.toString(8), i.toString(16).toUpperCase()]))}`,
    faq: [['Kenapa heksadesimal memakai huruf?', 'Heksadesimal punya 16 angka, sedangkan angka biasa hanya 0 sampai 9. Sisanya memakai huruf A sampai F untuk nilai 10 sampai 15.'], ['Di mana bilangan ini dipakai?', 'Komputer menyimpan data dalam biner. Heksadesimal dipakai untuk menuliskannya lebih pendek, misalnya kode warna #FF5733 dan alamat MAC.']],
    terkait: ['angka-romawi', 'konversi-data', 'kpk-fpb'],
  },
  {
    id: 'angka-romawi', cat: 'hit', kalk: 'angka-romawi', ikon: 'columns-3', name: 'Angka Romawi',
    short: 'Ubah angka ke Romawi dan sebaliknya.', kata: 'romawi roman numeral abad bab surat bulan romawi',
    title: 'Konversi Angka Romawi 1 sampai 3999', desc: 'Ubah angka biasa ke angka Romawi dan sebaliknya, dari 1 sampai 3.999. Ada tabel bulan Romawi untuk nomor surat.',
    isi: `<h2>Bulan Romawi untuk nomor surat</h2>${tbl(['Bulan', 'Romawi', 'Bulan', 'Romawi'], [['Januari', 'I', 'Juli', 'VII'], ['Februari', 'II', 'Agustus', 'VIII'], ['Maret', 'III', 'September', 'IX'], ['April', 'IV', 'Oktober', 'X'], ['Mei', 'V', 'November', 'XI'], ['Juni', 'VI', 'Desember', 'XII']])}
<h2>Aturan menulisnya</h2><ul><li>Hurufnya I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1.000.</li><li>Huruf kecil di sebelah kanan berarti ditambah: VI = 6.</li><li>Huruf kecil di sebelah kiri berarti dikurangi: IV = 4, IX = 9, XL = 40, XC = 90.</li><li>Satu huruf paling banyak diulang tiga kali, jadi 4 ditulis IV, bukan IIII.</li></ul>`,
    faq: [['Bagaimana menulis tahun 2027 dalam Romawi?', 'MMXXVII, yaitu 1.000 + 1.000 + 10 + 10 + 5 + 1 + 1.'], ['Kenapa tidak ada angka nol?', 'Sistem Romawi memang tidak punya lambang nol. Karena itu alat ini mulai dari 1.']],
    terkait: ['konversi-bilangan', 'terbilang', 'kpk-fpb'],
  },
  {
    id: 'kalkulator-rata-rata', cat: 'hit', kalk: 'kalkulator-rata-rata', ikon: 'chart-no-axes-column', name: 'Rata-rata, Median, dan Modus',
    short: 'Statistik nilai, sampai simpangan baku dan kuartil.', kata: 'mean median modus rata-rata nilai statistik simpangan baku standar deviasi kuartil varians',
    title: 'Kalkulator Rata-rata, Median, Modus, dan Simpangan Baku', desc: 'Tempel daftar angka untuk menghitung rata-rata, median, modus, jangkauan, kuartil, varians, dan simpangan baku.',
    faq: [['Apa beda simpangan baku sampel dan populasi?', 'Pakai rumus sampel (dibagi n - 1) kalau datamu hanya sebagian dari seluruh kelompok, misalnya survei 30 siswa. Pakai rumus populasi (dibagi n) kalau semua anggota kelompok sudah masuk.'], ['Kapan median lebih baik daripada rata-rata?', 'Saat ada nilai yang jauh sekali dari yang lain. Rata-rata gaji 10 orang bisa melonjak karena satu orang bergaji sangat besar, sedangkan mediannya tidak terpengaruh.']],
    how: ['Ketik atau tempel angkanya. Pisahkan dengan spasi, titik koma, atau baris baru.', 'Untuk angka desimal, pakai koma seperti 7,5.', 'Lihat hasilnya langsung di bawah.'],
    terkait: ['kalkulator-persen', 'kpk-fpb', 'kalkulator-pecahan'],
  },
];

const K = (id, ikon, name, short, kata, title, desc, kepala, baris, faq, terkait, isiTambah = '') => ({
  id, cat: 'hit', kalk: id, ikon, name, short, kata, title, desc, isi: `<h2>${kepala[0]}</h2>${tbl(kepala.slice(1), baris, [1])}${isiTambah}`, faq, terkait,
});
const U = [
  K('konversi-panjang', 'ruler', 'Konversi Panjang', 'Cm ke inci, km ke mil, meter ke kaki.', 'cm inci inch meter feet kaki km mil yard satuan', 'Konversi Satuan Panjang: cm ke Inci, Meter ke Kaki, km ke Mil', 'Ubah satuan panjang: mm, cm, meter, km, inci, kaki, yard, mil, dan mil laut. Hasil untuk semua satuan tampil sekaligus.',
    ['Yang sering ditanyakan', 'Ukuran', 'Sama dengan'], [['1 inci', '2,54 cm'], ['10 cm', '3,937 inci'], ['1 meter', '3,2808 kaki'], ['1 kaki', '30,48 cm'], ['1 km', '1.000 m'], ['1 mil', '1,6093 km'], ['1 yard', '0,9144 m'], ['1 mil laut', '1,852 km']],
    [['Layar 14 inci itu berapa cm?', '35,56 cm, diukur miring dari sudut ke sudut, bukan lebarnya.'], ['Berapa urutan tangga satuan panjang?', 'km, hm, dam, m, dm, cm, mm. Turun satu tangga dikali 10, naik satu tangga dibagi 10.']], ['konversi-luas', 'konversi-berat', 'konversi-kecepatan']),
  K('konversi-berat', 'weight', 'Konversi Berat', 'Kg ke gram, ons, pon, lb, dan mayam.', 'kg gram ons pon ton kuintal pound lb oz mayam satuan', 'Konversi Satuan Berat: kg, Gram, Ons, Pon, lb, Ton', 'Ubah satuan berat: mg, gram, ons, kg, kuintal, ton, ounce, pound, dan mayam emas. Hasil untuk semua satuan tampil sekaligus.',
    ['Yang sering ditanyakan', 'Berat', 'Sama dengan'], [['1 kg', '1.000 gram'], ['1 ons', '100 gram'], ['1 kg', '10 ons'], ['1 kuintal', '100 kg'], ['1 ton', '1.000 kg'], ['1 lb (pound)', '0,4536 kg'], ['1 oz (ounce)', '28,35 gram'], ['1 mayam emas', '3,33 gram']],
    [['Apakah pon sama dengan pound?', 'Tidak. Di Indonesia satu pon biasanya setengah kilogram, sedangkan pound (lb) dari Amerika 0,4536 kg.'], ['Apakah ons sama dengan ounce?', 'Tidak. Satu ons di Indonesia 100 gram, sedangkan satu ounce (oz) hanya 28,35 gram.']], ['konversi-volume', 'konversi-panjang', 'kalkulator-bmi']),
  K('konversi-volume', 'flask-conical', 'Konversi Volume', 'Ml ke liter, sendok makan ke ml, m³ ke liter.', 'ml liter cc sendok makan sendok teh gelas galon m3 dm3 resep satuan', 'Konversi Volume: ml ke Liter, Sendok Makan ke ml, m³ ke Liter', 'Ubah satuan volume: ml, cc, liter, m³, sendok teh, sendok makan, gelas takar, galon, dan barel. Cocok untuk resep dan pelajaran.',
    ['Yang sering ditanyakan', 'Ukuran', 'Sama dengan'], [['1 liter', '1.000 ml'], ['1 ml', '1 cc'], ['1 m³', '1.000 liter'], ['1 dm³', '1 liter'], ['1 sendok makan', '15 ml'], ['1 sendok teh', '5 ml'], ['1 gelas takar', '240 ml'], ['1 galon air minum', '19 liter']],
    [['Satu gelas belimbing berapa ml?', 'Biasanya sekitar 200 sampai 250 ml. Untuk resep, pakai gelas takar 240 ml supaya hasilnya sama.'], ['Apakah 1 liter air sama dengan 1 kg?', 'Untuk air ya, sekitar 1 kg. Untuk minyak lebih ringan, dan untuk susu atau madu lebih berat.']], ['konversi-berat', 'volume-bangun-ruang', 'konversi-suhu']),
  K('konversi-luas', 'land-plot', 'Konversi Luas', 'Hektare ke m², are, tumbak, dan acre.', 'hektar are m2 tumbak bata acre km2 tanah sawah satuan', 'Konversi Luas: Hektare ke m², Are, Tumbak, dan Acre', 'Ubah satuan luas: m², are, hektare, km², tumbak, bata, kaki persegi, dan acre. Cocok untuk tanah, sawah, dan kebun.',
    ['Yang sering ditanyakan', 'Luas', 'Sama dengan'], [['1 hektare', '10.000 m²'], ['1 are', '100 m²'], ['1 hektare', '100 are'], ['1 km²', '100 hektare'], ['1 tumbak', '14 m² (14,0625 m² di sebagian daerah)'], ['1 acre', '4.046,86 m²']],
    [['Berapa m² satu tumbak?', 'Di Jawa Barat umumnya 14 m². Sebagian orang memakai 14,0625 m² karena satu tumbak dihitung 3,75 × 3,75 m. Tanyakan yang dipakai di daerahmu sebelum jual beli.'], ['Ada satuan daerah lain?', 'Ada, misalnya borong, ubin, kesuk, dan bahu. Pakai <a href="/tanahku/">Tanahku</a> untuk satuan tanah daerah.']], ['luas-bangun-datar', 'konversi-panjang', 'kebutuhan-keramik']),
  K('konversi-kecepatan', 'gauge', 'Konversi Kecepatan', 'Km/jam ke m/s, knot, dan mph.', 'km/jam m/s mph knot kecepatan fisika satuan', 'Konversi Kecepatan: km/jam ke m/s, Knot, dan mph', 'Ubah km/jam ke meter per detik, knot, dan mil per jam atau sebaliknya. Dilengkapi tabel kecepatan yang sering muncul di soal.',
    ['Yang sering ditanyakan', 'Kecepatan', 'Sama dengan'], [['36 km/jam', '10 m/s'], ['54 km/jam', '15 m/s'], ['60 km/jam', '16,6667 m/s'], ['72 km/jam', '20 m/s'], ['90 km/jam', '25 m/s'], ['108 km/jam', '30 m/s'], ['1 knot', '1,852 km/jam']],
    [['Cara cepat mengubah km/jam ke m/s?', 'Bagi dengan 3,6. Contoh 72 ÷ 3,6 = 20 m/s. Sebaliknya, kalikan m/s dengan 3,6.'], ['Di mana knot dipakai?', 'Untuk kecepatan kapal, pesawat, dan angin. Satu knot adalah satu mil laut per jam.']], ['konversi-panjang', 'konversi-waktu', 'kalkulator-bensin']),
  K('konversi-waktu', 'hourglass', 'Konversi Waktu', 'Jam ke menit, hari ke jam, tahun ke hari.', 'jam menit detik hari minggu bulan tahun abad windu satuan', 'Konversi Satuan Waktu: Jam, Menit, Detik, Hari, Tahun', 'Ubah satuan waktu: detik, menit, jam, hari, minggu, bulan, tahun, windu, dan abad. Hasil untuk semua satuan tampil sekaligus.',
    ['Yang sering ditanyakan', 'Waktu', 'Sama dengan'], [['1 jam', '3.600 detik'], ['1 hari', '1.440 menit'], ['1 minggu', '168 jam'], ['1 tahun', '365 hari'], ['1 windu', '8 tahun'], ['1 dekade (dasawarsa)', '10 tahun'], ['1 abad', '100 tahun'], ['1 milenium', '1.000 tahun']],
    [['Kenapa satu bulan dihitung 30 hari?', 'Panjang bulan berbeda-beda, jadi soal konversi biasanya memakai 30 hari. Untuk selisih tanggal yang tepat, pakai <a href="hitung-umur.html">Hitung Umur dan Tanggal</a>.'], ['Bagaimana mengubah 1,5 jam ke menit?', 'Kalikan 60. Jadi 1,5 × 60 = 90 menit, bukan 1 jam 50 menit.']], ['hitung-umur', 'konversi-kecepatan', 'konversi-data']),
  K('konversi-data', 'hard-drive', 'Konversi MB ke GB', 'KB, MB, GB, TB, dan Mbps ke MB.', 'mb gb kb tb byte bit mbps kuota data internet satuan', 'Konversi MB ke GB, KB ke MB, dan GB ke TB', 'Ubah satuan data: byte, KB, MB, GB, TB, KiB, MiB, GiB, dan megabit. Berguna untuk kuota internet dan ukuran file.',
    ['Yang sering ditanyakan', 'Ukuran', 'Sama dengan'], [['1 GB', '1.000 MB'], ['1 TB', '1.000 GB'], ['1 GiB', '1.024 MiB'], ['1 MB', '8 megabit'], ['500 MB', '0,5 GB'], ['2.048 MB', '2,048 GB']],
    [['1 GB itu 1.000 MB atau 1.024 MB?', 'Keduanya dipakai. Pabrik flashdisk dan hard disk memakai 1.000, sedangkan Windows menghitung dengan 1.024. Karena itu flashdisk 32 GB terbaca sekitar 29,8 GB di komputer.'], ['Internet 20 Mbps bisa mengunduh berapa MB per detik?', 'Bagi 8, jadi sekitar 2,5 MB per detik dalam keadaan terbaik.']], ['konversi-bilangan', 'konversi-waktu', 'kompres-pdf']),
  K('konversi-tekanan', 'circle-gauge', 'Konversi Tekanan', 'Psi ke bar untuk ban, atm ke Pa.', 'psi bar pascal atm mmhg ban angin tekanan fisika satuan', 'Konversi Tekanan: psi ke Bar, atm ke Pascal, mmHg', 'Ubah tekanan psi ke bar, kPa, atm, kg/cm², dan mmHg. Lengkap dengan tabel tekanan angin ban.',
    ['Tekanan ban: psi ke bar', 'psi', 'bar'], [['28 psi', '1,93 bar'], ['30 psi', '2,07 bar'], ['32 psi', '2,21 bar'], ['33 psi', '2,28 bar'], ['35 psi', '2,41 bar'], ['36 psi', '2,48 bar'], ['40 psi', '2,76 bar']],
    [['Tekanan ban mobil yang benar berapa?', 'Ikuti stiker di pintu pengemudi atau buku manual. Banyak mobil keluarga memakai 30 sampai 36 psi, dan ukur saat ban masih dingin.'], ['1 atm berapa Pascal?', '101.325 Pa, atau 1,01325 bar.']], ['konversi-suhu', 'konversi-daya', 'konversi-energi']),
  K('konversi-daya', 'power', 'Konversi PK ke Watt', 'PK, HP, kW, dan BTU per jam.', 'pk watt hp kw btu ac pompa mesin daya satuan', 'Konversi PK ke Watt, HP ke kW, dan BTU per Jam', 'Ubah satuan daya: watt, kW, PK, HP, PS, dan BTU per jam. Ada tabel ukuran AC dari 1/2 PK sampai 2 PK.',
    ['Ukuran AC yang umum', 'AC', 'Daya dingin'], [['1/2 PK', 'sekitar 5.000 BTU/jam'], ['3/4 PK', 'sekitar 7.000 BTU/jam'], ['1 PK', 'sekitar 9.000 BTU/jam'], ['1,5 PK', 'sekitar 12.000 BTU/jam'], ['2 PK', 'sekitar 18.000 BTU/jam']],
    [['Kenapa AC 1 PK tidak memakan 746 watt?', 'PK pada AC menyebut ukuran kompresor dan kemampuan mendinginkan, bukan pemakaian listriknya. Daya listrik sebenarnya ada di label, untuk AC 1 PK biasanya 700 sampai 900 watt.'], ['Berapa PK AC untuk kamarku?', 'Patokan kasar: luas kamar (m²) × 500 sampai 600 BTU. Kamar 3 × 3 m butuh sekitar 5.000 BTU, jadi 1/2 PK cukup.']], ['biaya-listrik-alat', 'konversi-energi', 'kalkulator-token-listrik']),
  K('konversi-energi', 'flame', 'Konversi Kalori ke Joule', 'Kkal, kalori, joule, kWh, dan BTU.', 'kalori joule kkal kwh energi fisika makanan satuan', 'Konversi Kalori ke Joule, kkal ke kJ, dan kWh', 'Ubah satuan energi: joule, kilojoule, kalori, kilokalori, watt jam, kWh, dan BTU. Cocok untuk pelajaran fisika dan label makanan.',
    ['Yang sering ditanyakan', 'Energi', 'Sama dengan'], [['1 kalori', '4,184 joule'], ['1 kkal', '1.000 kalori'], ['1 kkal', '4,184 kJ'], ['1 joule', '0,239 kalori'], ['1 kWh', '3.600.000 joule'], ['1 kWh', '860,4 kkal']],
    [['Kalori di kemasan makanan itu kal atau kkal?', 'Yang dimaksud kilokalori (kkal). Orang biasa menyebutnya kalori saja.'], ['Kenapa di sekolah 1 kalori = 4,2 joule?', 'Itu pembulatan dari 4,184 supaya mudah dihitung. Ikuti angka yang diminta di soal.']], ['konversi-daya', 'kebutuhan-kalori', 'konversi-suhu']),
  K('konversi-suhu', 'thermometer', 'Konversi Suhu', 'Celsius, Fahrenheit, Reamur, dan Kelvin.', 'celsius fahrenheit reamur kelvin derajat suhu rumus', 'Konversi Suhu: Celsius, Fahrenheit, Reamur, Kelvin', 'Ubah suhu Celsius ke Fahrenheit, Reamur, dan Kelvin atau sebaliknya, lengkap dengan rumus dan langkahnya.',
    ['Suhu yang sering dipakai', 'Celsius', 'Fahrenheit, Reamur, Kelvin'], [['0 °C (air membeku)', '32 °F, 0 °R, 273,15 K'], ['27 °C (suhu ruangan)', '80,6 °F, 21,6 °R, 300,15 K'], ['37 °C (suhu tubuh)', '98,6 °F, 29,6 °R, 310,15 K'], ['100 °C (air mendidih)', '212 °F, 80 °R, 373,15 K'], ['180 °C (oven kue)', '356 °F, 144 °R, 453,15 K']],
    [['Perbandingan C, R, F, K berapa?', 'C : R : (F - 32) : (K - 273) = 5 : 4 : 9 : 5. Dari sini semua rumusnya bisa diturunkan.'], ['350 °F di resep berapa Celsius?', 'Sekitar 177 °C. Biasanya dibulatkan ke 175 atau 180 °C.']], ['konversi-tekanan', 'konversi-energi', 'konversi-volume']),
];
export default [...S, ...U];
