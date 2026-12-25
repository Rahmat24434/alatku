// Halaman kalkulator kesehatan, keluarga, dan penanggalan.
import { tbl } from './10-uang.mjs';
export default [
  {
    id: 'kalkulator-bmi', cat: 'hit', kalk: 'kalkulator-bmi', ikon: 'person-standing', name: 'Kalkulator BMI / IMT',
    short: 'Cek indeks massa tubuh dewasa menurut Kemenkes.', kata: 'bmi imt indeks massa tubuh berat badan tinggi obesitas gemuk kurus',
    title: 'Kalkulator BMI (IMT) Dewasa Standar Kemenkes', desc: 'Hitung indeks massa tubuh dari berat dan tinggi badan, lihat kelompoknya menurut Kemenkes, dan rentang berat normal untuk tinggimu.',
    isi: `<h2>Apa itu IMT?</h2><p>Indeks massa tubuh membandingkan berat dengan tinggi badan: berat dalam kilogram dibagi tinggi dalam meter yang dikuadratkan. Angkanya dipakai puskesmas sebagai saringan awal, bukan untuk memastikan penyakit. Ukuran lingkar perut, tekanan darah, dan kebiasaan sehari-hari ikut menentukan.</p>`,
    faq: [['Kenapa batas IMT di sini beda dengan situs luar?', 'Banyak situs memakai batas WHO umum, yaitu 25 ke atas gemuk dan 30 ke atas obesitas. Kemenkes memakai batas yang disesuaikan untuk orang Indonesia: di atas 25 gemuk dan di atas 27 obesitas.'], ['Apakah berlaku untuk anak?', 'Tidak. Anak dan remaja memakai kurva pertumbuhan menurut umur dan jenis kelamin. Tanyakan ke posyandu, puskesmas, atau dokter anak.']],
    sumber: [['Permenkes Nomor 41 Tahun 2014 tentang Pedoman Gizi Seimbang', '']], terkait: ['berat-badan-ideal', 'kebutuhan-kalori', 'hitung-umur'],
  },
  {
    id: 'berat-badan-ideal', cat: 'hit', kalk: 'berat-badan-ideal', ikon: 'scale', name: 'Berat Badan Ideal',
    short: 'Dari tinggi badan pria dan wanita, cara Broca.', kata: 'berat ideal tinggi badan pria wanita rumus broca',
    title: 'Kalkulator Berat Badan Ideal Pria dan Wanita', desc: 'Hitung berat badan ideal dari tinggi badan untuk laki-laki dan perempuan dewasa dengan rumus Broca, lengkap dengan kisaran wajarnya.',
    isi: `<h2>Tabel berat badan ideal</h2>${tbl(['Tinggi', 'Laki-laki', 'Perempuan'], [150, 155, 160, 165, 170, 175, 180].map((t) => { const f = (n) => String(Math.round(n * 10) / 10).replace('.', ','); return [`${t} cm`, `${f(t < 160 ? t - 100 : 0.9 * (t - 100))} kg`, `${f(t < 150 ? t - 100 : 0.9 * (t - 100))} kg`]; }), [1, 2])}`,
    faq: [['Kenapa ada kisaran 10%?', 'Rangka dan otot tiap orang berbeda, jadi satu angka tidak cocok untuk semua. Selisih 10% dari hasil masih dianggap wajar.'], ['Kalau hasilku jauh di luar kisaran?', 'Jangan buru-buru diet ketat. Periksa dulu ke dokter atau ahli gizi, apalagi kalau beratmu berubah cepat tanpa sebab yang jelas.']],
    terkait: ['kalkulator-bmi', 'kebutuhan-kalori', 'konversi-berat'],
  },
  {
    id: 'kebutuhan-kalori', cat: 'hit', kalk: 'kebutuhan-kalori', ikon: 'utensils', name: 'Kalkulator Kebutuhan Kalori',
    short: 'Perkiraan energi harian orang dewasa.', kata: 'kalori harian bmr tdee mifflin energi kkal',
    title: 'Kalkulator Kebutuhan Kalori Harian (BMR dan TDEE)', desc: 'Perkirakan kebutuhan energi harian orang dewasa dari umur, berat, tinggi, dan kegiatan dengan rumus Mifflin-St Jeor.',
    isi: `<h2>BMR dan kebutuhan harian</h2><p>BMR adalah energi yang dipakai tubuh saat beristirahat penuh: untuk bernapas, memompa darah, dan menjaga suhu. Kebutuhan harian didapat dengan mengalikan BMR dengan faktor kegiatan. Orang yang banyak bergerak membutuhkan lebih banyak energi walau berat badannya sama.</p>`,
    faq: [['Seberapa tepat hasilnya?', 'Rumus ini termasuk yang paling mendekati untuk orang dewasa sehat, tetapi tetap bisa meleset sekitar 10%. Lihat perubahan berat badanmu beberapa minggu untuk menyesuaikan.'], ['Boleh dipakai untuk menurunkan berat badan?', 'Angka ini untuk menjaga berat tetap. Untuk menurunkan atau menaikkan berat, minta rencana makan dari ahli gizi atau dokter supaya aman.']],
    terkait: ['kalkulator-bmi', 'berat-badan-ideal', 'konversi-energi'],
  },
  {
    id: 'hari-perkiraan-lahir', cat: 'hit', kalk: 'hari-perkiraan-lahir', ikon: 'baby', name: 'Kalkulator Kehamilan (HPL)',
    short: 'Usia kandungan dan hari perkiraan lahir.', kata: 'hpl hpht usia kehamilan minggu trimester usg bayi lahir',
    title: 'Kalkulator HPL: Usia Kehamilan dan Perkiraan Lahir', desc: 'Hitung hari perkiraan lahir dan usia kehamilan dalam minggu dari HPHT atau hasil USG, dengan jadwal tiap trimester.',
    isi: `<h2>Kapan harus segera ke bidan atau rumah sakit?</h2><ul><li>Keluar darah dari jalan lahir</li><li>Sakit kepala hebat, pandangan kabur, atau bengkak mendadak di wajah dan tangan</li><li>Gerakan bayi berkurang atau tidak terasa setelah biasanya aktif</li><li>Air ketuban keluar sebelum waktunya</li><li>Demam tinggi atau muntah terus sampai tidak bisa minum</li></ul>
<h2>Pemeriksaan kehamilan</h2><p>Kementerian Kesehatan menganjurkan paling sedikit enam kali pemeriksaan: satu kali di trimester pertama, dua kali di trimester kedua, dan tiga kali di trimester ketiga. Bawa Buku KIA setiap kali periksa.</p>`,
    faq: [['Apa itu HPHT?', 'Hari pertama haid terakhir, yaitu hari pertama keluarnya darah haid sebelum hamil. Usia kehamilan dihitung dari tanggal ini, jadi sekitar dua minggu lebih awal dari pembuahan.'], ['HPL dari dokter berbeda, pakai yang mana?', 'Pakai yang dari dokter atau bidan. USG di trimester pertama biasanya lebih tepat daripada hitungan haid, terutama kalau siklusmu tidak teratur.']],
    terkait: ['kalkulator-masa-subur', 'hitung-umur', 'kalkulator-weton'],
  },
  {
    id: 'kalkulator-masa-subur', cat: 'hit', kalk: 'kalkulator-masa-subur', ikon: 'calendar-heart', name: 'Kalkulator Masa Subur',
    short: 'Perkiraan masa subur dan haid berikutnya.', kata: 'ovulasi haid menstruasi siklus program hamil kalender',
    title: 'Kalkulator Masa Subur dan Jadwal Haid Berikutnya', desc: 'Perkirakan masa subur, tanggal ovulasi, dan haid berikutnya dari hari pertama haid terakhir dan lama siklus, untuk enam siklus ke depan.',
    faq: [['Apakah aman dipakai untuk menunda kehamilan?', 'Tidak sebagai satu-satunya cara. Ovulasi bisa bergeser, jadi risikonya besar. Bicarakan pilihan kontrasepsi dengan bidan atau dokter.'], ['Bagaimana tahu lama siklusku?', 'Hitung dari hari pertama haid sampai sehari sebelum haid berikutnya. Catat tiga sampai enam bulan lalu ambil rata-ratanya.'], ['Kapan sebaiknya periksa ke dokter?', 'Kalau siklusmu kurang dari 21 hari atau lebih dari 35 hari terus-menerus, haid sangat banyak atau nyeri berat, atau belum hamil setelah setahun mencoba (enam bulan kalau umurmu di atas 35 tahun).']],
    how: ['Isi tanggal hari pertama haid terakhir.', 'Isi lama siklusmu. Kalau belum tahu, biarkan 28 hari.', 'Lihat perkiraan enam siklus ke depan di tabel.'],
    terkait: ['hari-perkiraan-lahir', 'hitung-umur', 'berat-badan-ideal'],
  },
  {
    id: 'umur-kucing-anjing', cat: 'hit', kalk: 'umur-kucing-anjing', ikon: 'cat', name: 'Umur Kucing & Anjing',
    short: 'Setara berapa tahun umur manusia.', kata: 'umur kucing anjing manusia hewan peliharaan',
    title: 'Umur Kucing dan Anjing dalam Umur Manusia', desc: 'Hitung umur kucing atau anjing setara berapa tahun umur manusia, lengkap dengan tabel dari 6 bulan sampai 18 tahun.',
    faq: [['Apakah benar 1 tahun kucing sama dengan 7 tahun manusia?', 'Tidak tepat. Kucing tumbuh cepat di dua tahun pertama: umur 1 tahun setara sekitar 15 tahun dan umur 2 tahun setara 24 tahun. Setelah itu bertambah sekitar 4 tahun per tahun.'], ['Kapan kucing disebut tua?', 'Mulai umur 11 tahun biasanya masuk lansia. Bawa periksa ke dokter hewan lebih sering, misalnya dua kali setahun.']],
    how: ['Pilih hewannya. Untuk anjing, pilih ukuran tubuhnya.', 'Isi umur dalam tahun dan tambahan bulannya.'],
    terkait: ['hitung-umur', 'kalkulator-weton', 'konversi-waktu'],
  },
  {
    id: 'kalkulator-weton', cat: 'hit', kalk: 'kalkulator-weton', ikon: 'moon-star', name: 'Kalkulator Weton Jawa',
    short: 'Weton, neptu, wuku, dan hitungan jodoh.', kata: 'weton neptu pasaran pahing pon wage kliwon legi primbon jodoh wuku kalender jawa',
    title: 'Kalkulator Weton Jawa: Neptu, Pasaran, dan Jodoh', desc: 'Cari weton dari tanggal lahir: hari, pasaran, neptu, dan wuku. Bisa juga menghitung jumlah neptu berdua menurut primbon.',
    isi: `<h2>Nilai neptu</h2>${tbl(['Hari', 'Neptu', 'Pasaran', 'Neptu'], [['Minggu', '5', 'Legi', '5'], ['Senin', '4', 'Pahing', '9'], ['Selasa', '3', 'Pon', '7'], ['Rabu', '7', 'Wage', '4'], ['Kamis', '8', 'Kliwon', '8'], ['Jumat', '6', '', ''], ['Sabtu', '9', '', '']])}
<p>Neptu weton adalah jumlah neptu hari dan pasaran. Contoh: Jumat Legi = 6 + 5 = 11, hari Proklamasi 17 Agustus 1945. Weton yang sama berulang setiap 35 hari, yang disebut selapan.</p>`,
    faq: [['Kenapa lahir setelah magrib dihitung hari berikutnya?', 'Dalam penanggalan Jawa, seperti kalender Hijriah, hari baru dimulai saat matahari terbenam. Jadi bayi yang lahir Senin malam ikut weton hari Selasa.'], ['Apakah hitungan jodoh ini bisa dipercaya?', 'Itu tradisi dari primbon, bukan ilmu pasti. Banyak pasangan dengan hitungan kurang baik hidup rukun. Pakai sebagai pengetahuan budaya saja.']],
    terkait: ['cek-zodiak-shio', 'hitung-umur', 'aksara-jawa'],
  },
  {
    id: 'cek-zodiak-shio', cat: 'hit', kalk: 'cek-zodiak-shio', ikon: 'sparkles', name: 'Cek Zodiak & Shio',
    short: 'Zodiak, shio, unsur, dan weton dari tanggal lahir.', kata: 'zodiak shio bintang imlek kelinci naga ular kuda aries leo',
    title: 'Cek Zodiak dan Shio dari Tanggal Lahir', desc: 'Lihat zodiak, shio, unsur, dan weton dari tanggal lahir. Shio dihitung dari tanggal Imlek, jadi tepat untuk kelahiran Januari dan Februari.',
    isi: `<h2>Tanggal zodiak</h2>${tbl(['Zodiak', 'Lahir'], [['Capricorn', '22 Desember - 19 Januari'], ['Aquarius', '20 Januari - 18 Februari'], ['Pisces', '19 Februari - 20 Maret'], ['Aries', '21 Maret - 19 April'], ['Taurus', '20 April - 20 Mei'], ['Gemini', '21 Mei - 20 Juni'], ['Cancer', '21 Juni - 22 Juli'], ['Leo', '23 Juli - 22 Agustus'], ['Virgo', '23 Agustus - 22 September'], ['Libra', '23 September - 22 Oktober'], ['Scorpio', '23 Oktober - 21 November'], ['Sagitarius', '22 November - 21 Desember']])}`,
    faq: [['Kenapa shioku berbeda dari situs lain?', 'Banyak situs hanya melihat tahun lahir. Padahal tahun shio dimulai saat Imlek, antara 21 Januari dan 20 Februari. Kelahiran sebelum Imlek masih ikut shio tahun sebelumnya.'], ['Tahun 2027 shio apa?', 'Kambing, dimulai 6 Februari 2027. Sebelum tanggal itu masih tahun Kuda.']],
    terkait: ['kalkulator-weton', 'hitung-umur', 'umur-kucing-anjing'],
  },
  {
    id: 'ukuran-sepatu', cat: 'hit', kalk: 'ukuran-sepatu', ikon: 'footprints', name: 'Konversi Ukuran Sepatu',
    short: 'Panjang kaki cm ke EU, US, dan UK.', kata: 'ukuran sepatu cm eu us uk pria wanita size chart',
    title: 'Konversi Ukuran Sepatu: cm ke EU, US, dan UK', desc: 'Ubah panjang kaki dalam cm ke ukuran sepatu EU, US, dan UK untuk pria dan wanita. Ada cara mengukur kaki yang benar.',
    faq: [['Bagaimana mengukur kaki yang benar?', 'Berdiri di atas kertas dengan tumit menempel ke dinding. Tandai ujung jari terpanjang, lalu ukur jaraknya. Ukur kedua kaki di sore hari dan pakai yang lebih panjang.'], ['Kenapa ukuran merek berbeda?', 'Setiap merek punya cetakan sendiri. Selalu cek tabel ukuran di halaman tokonya, terutama angka cm-nya, sebelum membeli.']],
    how: ['Ukur panjang kakimu dalam cm.', 'Pilih pria atau wanita, karena ukuran US berbeda.', 'Cocokkan hasilnya dengan tabel ukuran merek yang mau dibeli.'],
    terkait: ['konversi-panjang', 'konversi-berat', 'hitung-umur'],
  },
];
