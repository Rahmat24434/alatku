// Halaman kalkulator uang, usaha, listrik, dan rumah.
export const tbl = (kepala, baris, kanan = []) => `<div class="gulung"><table class="tabel"><thead><tr>${kepala.map((k, i) => `<th${kanan.includes(i) ? ' class="a"' : ''}>${k}</th>`).join('')}</tr></thead><tbody>${baris.map((b) => `<tr>${b.map((x, i) => `<td${kanan.includes(i) ? ' class="a"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const PLN = ['Tarif tenaga listrik PLN Oktober sampai Desember 2026', 'https://web.pln.co.id/'];

export default [
  {
    id: 'kalkulator-ppn', cat: 'hit', kalk: 'kalkulator-ppn', ikon: 'receipt', name: 'Kalkulator PPN 12% & 11%',
    short: 'Hitung PPN, DPP nilai lain 11/12, dan harga sebelum pajak.', kata: 'pajak dpp 11/12 harga sebelum ppn faktur',
    title: 'Kalkulator PPN 12% (DPP 11/12) dan Harga Sebelum PPN', desc: 'Hitung PPN 12% dengan DPP nilai lain 11/12, harga termasuk PPN, dan harga sebelum PPN. Lengkap dengan langkah hitungannya.',
    isi: `<h2>Kenapa tarifnya 12% tetapi yang dibayar 11%?</h2>
<p>Sejak 1 Januari 2025 tarif PPN adalah 12%. Untuk barang dan jasa selain barang mewah, pajaknya dihitung dari dasar pengenaan pajak (DPP) nilai lain, yaitu 11/12 dari harga jual. Karena 12% dikali 11/12 sama dengan 11%, jumlah yang dibayar pembeli tidak berubah dari sebelumnya.</p>
<p>Untuk barang mewah yang kena PPnBM, PPN dihitung 12% dari harga penuh.</p>
<h2>Contoh hitungan</h2>${tbl(['Harga sebelum PPN', 'DPP 11/12', 'PPN', 'Harga termasuk PPN'], [['Rp100.000', 'Rp91.667', 'Rp11.000', 'Rp111.000'], ['Rp500.000', 'Rp458.333', 'Rp55.000', 'Rp555.000'], ['Rp1.000.000', 'Rp916.667', 'Rp110.000', 'Rp1.110.000'], ['Rp5.000.000', 'Rp4.583.333', 'Rp550.000', 'Rp5.550.000'], ['Rp10.000.000', 'Rp9.166.667', 'Rp1.100.000', 'Rp11.100.000']], [0, 1, 2, 3])}`,
    faq: [['Bagaimana mencari harga sebelum PPN?', 'Bagi harga yang sudah termasuk PPN dengan 1,11. Misalnya Rp1.110.000 ÷ 1,11 = Rp1.000.000. Untuk barang mewah, bagi dengan 1,12.'], ['Apa itu DPP nilai lain?', 'Angka yang dipakai sebagai dasar menghitung pajak selain harga jual. Untuk barang nonmewah besarnya 11/12 dari harga jual, dan angka inilah yang ditulis di faktur pajak.'], ['Apakah semua barang kena PPN?', 'Tidak. Beras, sayur, telur, jasa kesehatan, jasa pendidikan, dan beberapa kebutuhan pokok lain bebas atau tidak dikenai PPN.']],
    sumber: [['PMK 131 Tahun 2024', 'https://jdih.kemenkeu.go.id/']], terkait: ['kalkulator-persen', 'kalkulator-harga-jual', 'terbilang'],
  },
  {
    id: 'kalkulator-harga-jual', cat: 'hit', kalk: 'kalkulator-harga-jual', ikon: 'tags', name: 'Kalkulator HPP & Harga Jual',
    short: 'Tentukan harga jual, margin, dan balik modal usaha kecil.', kata: 'hpp margin markup laba untung usaha jualan shopee',
    title: 'Kalkulator HPP, Margin, dan Harga Jual Produk', desc: 'Hitung HPP per pcs, harga jual dari margin atau markup, potongan marketplace, laba bersih, dan jumlah terjual untuk balik modal.',
    isi: `<h2>Beda margin dan markup</h2>
<p>Margin dihitung dari harga jual, markup dihitung dari modal. Barang bermodal Rp10.000 yang dijual Rp15.000 punya laba Rp5.000. Marginnya 33,3% (5.000 ÷ 15.000), sedangkan markupnya 50% (5.000 ÷ 10.000). Banyak usaha merasa untung 30% padahal yang dihitung markup, bukan margin.</p>
<h2>Biaya yang sering lupa dimasukkan</h2>
<ul><li>Kemasan, stiker, dan plastik</li><li>Gas, listrik, dan air</li><li>Upah sendiri dan orang yang membantu</li><li>Potongan marketplace, biaya layanan, dan ongkir yang ditanggung penjual</li><li>Bahan yang terbuang atau produk gagal</li></ul>`,
    faq: [['Margin berapa yang wajar?', 'Tergantung jenis usahanya. Makanan rumahan sering memakai 30% sampai 60%, sedangkan sembako jauh lebih tipis. Bandingkan juga dengan harga pesaing di daerahmu.'], ['Apakah modal alat ikut dihitung?', 'Alat seperti oven atau mesin jahit dipakai berkali-kali, jadi bagi harganya dengan perkiraan masa pakai, lalu masukkan bagian per produksinya ke biaya lain.']],
    terkait: ['hpp-makanan', 'biaya-admin-marketplace', 'kalkulator-bep', 'kalkulator-persen', 'kalkulator-ppn', 'kalkulator-cicilan'],
  },
  {
    id: 'kalkulator-cicilan', cat: 'hit', kalk: 'kalkulator-cicilan', ikon: 'calendar-clock', name: 'Kalkulator Cicilan & Pinjaman',
    short: 'Cicilan per bulan dengan bunga flat, anuitas, atau efektif.', kata: 'kredit pinjaman bunga angsuran simulasi motor flat anuitas efektif',
    title: 'Kalkulator Cicilan: Bunga Flat, Anuitas, dan Efektif', desc: 'Simulasi cicilan pinjaman per bulan dengan bunga flat, anuitas, atau efektif menurun. Ada tabel sisa pinjaman dan setara bunga efektifnya.',
    isi: `<h2>Flat, anuitas, atau efektif?</h2>
<ul><li><strong>Flat</strong>: bunga selalu dihitung dari pinjaman awal, walau pokoknya sudah berkurang. Terlihat murah, padahal bunga sebenarnya hampir dua kali lipat.</li><li><strong>Anuitas</strong>: bunga dihitung dari sisa pinjaman, tetapi cicilan dibuat sama setiap bulan. Di awal porsi bunganya besar.</li><li><strong>Efektif menurun</strong>: bunga dihitung dari sisa pinjaman dan cicilannya makin lama makin kecil.</li></ul>
<p>Sebelum memilih kredit, bandingkan bunga efektifnya, bukan angka flat di brosur. Di atas, hitungan flat selalu disertai bunga efektif yang setara.</p>`,
    faq: [['Kenapa bunga flat 1% per bulan tidak sama dengan 12% efektif?', 'Karena flat tetap menagih bunga dari pinjaman awal. Untuk cicilan 24 bulan, flat 12% per tahun setara bunga efektif sekitar 21,6% per tahun.'], ['Apakah melunasi lebih cepat selalu untung?', 'Pada anuitas dan efektif biasanya ya, karena bunga dihitung dari sisa pokok. Cek dulu denda pelunasan dipercepat di perjanjian kreditmu.']],
    terkait: ['simulasi-kur', 'kalkulator-investasi', 'kalkulator-persen'],
  },
  {
    id: 'simulasi-kur', cat: 'hit', kalk: 'simulasi-kur', ikon: 'landmark', name: 'Simulasi KUR 2026',
    short: 'Tabel angsuran KUR 5 juta sampai 500 juta per bulan.', kata: 'kur bri bni mandiri bsi tabel angsuran pinjaman usaha mikro kecil 50 juta 100 juta',
    title: 'Simulasi KUR 2026: Tabel Angsuran 5 Juta sampai 500 Juta', desc: 'Hitung angsuran KUR per bulan untuk plafon 5 juta sampai 500 juta dan tenor 12 sampai 60 bulan. Bunga 3% dan 6% sesuai aturan 2026.',
    isi: `<h2>Jenis KUR dan bunganya</h2>${tbl(['Jenis', 'Plafon', 'Bunga pengajuan pertama'], [['KUR Super Mikro', 'sampai Rp10 juta', '3% efektif per tahun'], ['KUR Mikro', 'di atas Rp10 juta sampai Rp100 juta', '6% efektif per tahun'], ['KUR Kecil', 'di atas Rp100 juta sampai Rp500 juta', '6% efektif per tahun']])}
<p>Yang meminjam lagi bisa kena bunga lebih tinggi, tergantung sektor usaha dan berapa kali pernah menerima KUR. Angka akhirnya ada di surat perjanjian kredit dari bank.</p>
<h2>Yang biasanya diminta bank</h2>
<ul><li>KTP, KK, dan NPWP (untuk plafon tertentu)</li><li>Usaha yang sudah berjalan, biasanya minimal 6 bulan</li><li>Surat keterangan usaha atau NIB</li><li>Tidak sedang punya kredit produktif lain, dan riwayat kreditnya baik</li></ul>`,
    faq: [['Apakah KUR perlu agunan?', 'Untuk KUR Super Mikro dan Mikro, bank tidak boleh meminta agunan tambahan. Untuk KUR Kecil, bank bisa meminta agunan sesuai penilaiannya.'], ['Kenapa angsuran dari bank sedikit berbeda?', 'Pembulatan, tanggal cair, dan cara hitung hari di tiap bank bisa berbeda. Selisihnya biasanya hanya ratusan sampai beberapa ribu rupiah.'], ['Apakah halaman ini milik bank?', 'Bukan. Ini alat hitung independen. Pengajuan KUR hanya lewat kantor atau aplikasi resmi bank penyalur, dan tidak ada biaya untuk calo.']],
    sumber: [['Peraturan Menteri Koordinator Bidang Perekonomian Nomor 1 Tahun 2026 tentang KUR', 'https://kur.ekon.go.id/']], terkait: ['kalkulator-cicilan', 'kalkulator-harga-jual', 'terbilang'],
  },
  {
    id: 'kalkulator-investasi', cat: 'hit', kalk: 'kalkulator-investasi', ikon: 'trending-up', name: 'Kalkulator Investasi & Bunga Majemuk',
    short: 'Perkiraan nilai tabungan rutin dengan bunga berbunga.', kata: 'compound interest reksa dana menabung bunga berbunga target dana',
    title: 'Kalkulator Investasi dan Bunga Majemuk', desc: 'Hitung nilai akhir uang awal dan setoran bulanan dengan bunga berbunga, lengkap dengan perkembangan per tahun dan nilai setelah inflasi.',
    isi: `<h2>Cara kerja bunga majemuk</h2>
<p>Hasil bulan ini ditambahkan ke modal, lalu bulan depan ikut menghasilkan. Karena itu waktu lebih berpengaruh daripada besarnya setoran. Setoran Rp500.000 per bulan dengan imbal hasil 6% menjadi sekitar Rp82 juta dalam 10 tahun dan sekitar Rp231 juta dalam 20 tahun, padahal uang yang disetor hanya dua kali lipat.</p>
<h2>Kenapa inflasi ikut dihitung?</h2>
<p>Harga barang naik setiap tahun, jadi Rp100 juta sepuluh tahun lagi tidak bisa membeli sebanyak Rp100 juta sekarang. Angka daya beli membantu menilai apakah targetmu masih cukup.</p>`,
    faq: [['Imbal hasil berapa yang masuk akal?', 'Sebagai gambaran, deposito dan reksa dana pasar uang biasanya beberapa persen per tahun, obligasi negara sedikit di atasnya, dan saham bisa lebih tinggi atau malah rugi. Pakai angka yang hati-hati.'], ['Apakah hasil ini pasti?', 'Tidak. Hitungan memakai imbal hasil tetap, sedangkan hasil investasi sebenarnya naik turun. Janji untung tetap dan besar justru tanda penipuan; cek izinnya di OJK.']],
    terkait: ['kalkulator-deposito', 'kalkulator-cicilan', 'kalkulator-persen'],
  },
  {
    id: 'kalkulator-deposito', cat: 'hit', kalk: 'kalkulator-deposito', ikon: 'piggy-bank', name: 'Kalkulator Bunga Deposito',
    short: 'Bunga bersih deposito setelah pajak 20%.', kata: 'deposito bank bunga pajak tabungan berjangka',
    title: 'Kalkulator Bunga Deposito Setelah Pajak', desc: 'Hitung bunga deposito bersih per bulan setelah potongan pajak 20%, termasuk kalau bunganya ditambahkan ke pokok (ARO).',
    faq: [['Berapa pajak bunga deposito?', '20% dari bunga, dipotong langsung oleh bank dan bersifat final. Simpanan yang jumlahnya tidak lebih dari Rp7,5 juta dan bukan pecahan tidak dipotong.'], ['Apa itu ARO?', 'Automatic roll over: deposito diperpanjang otomatis saat jatuh tempo. Pada ARO pokok dan bunga, bunganya ikut disimpan dan berbunga lagi.'], ['Apakah deposito dijamin?', 'LPS menjamin sampai Rp2 miliar per nasabah per bank, asalkan bunganya tidak melebihi tingkat bunga penjaminan. Cek angka terbarunya di situs LPS.']],
    how: ['Isi uang yang didepositokan dan bunga per tahun dari bank.', 'Pilih jangka waktunya.', 'Centang pilihan bunga ditambahkan ke pokok kalau kamu memakai ARO pokok dan bunga.'],
    terkait: ['kalkulator-investasi', 'kalkulator-cicilan', 'kalkulator-persen'],
  },
  {
    id: 'kalkulator-token-listrik', cat: 'hit', kalk: 'kalkulator-token-listrik', ikon: 'zap', name: 'Kalkulator Token Listrik',
    short: 'Token 50 ribu, 100 ribu, atau 200 ribu dapat berapa kWh.', kata: 'pln kwh token 100 ribu 50 ribu 20 ribu pulsa listrik tarif 1300 900 450 va',
    title: 'Token Listrik 100 Ribu Dapat Berapa kWh? Hitung di Sini', desc: 'Hitung token listrik 20 ribu sampai 1 juta dapat berapa kWh untuk daya 450, 900, 1.300, 2.200 VA ke atas, sudah dikurangi pajak daerah.',
    isi: `<h2>Tarif listrik rumah tangga per kWh</h2>${tbl(['Golongan', 'Tarif per kWh', 'Token Rp100.000 dapat'], [['450 VA bersubsidi', 'Rp415', '219,1 kWh'], ['900 VA bersubsidi', 'Rp605', '150,3 kWh'], ['900 VA nonsubsidi (RTM)', 'Rp1.352', '67,2 kWh'], ['1.300 VA dan 2.200 VA', 'Rp1.444,70', '62,9 kWh'], ['3.500 VA ke atas', 'Rp1.699,53', '53,5 kWh']], [1, 2])}
<p>Kolom terakhir memakai pajak daerah 10%. Di daerah dengan pajak lebih rendah, kWh yang didapat sedikit lebih banyak. Tarif ini berlaku sampai 31 Desember 2026.</p>`,
    faq: [['Kenapa kWh yang masuk lebih sedikit dari hitungan harga dibagi tarif?', 'Karena nominal token dipotong pajak listrik daerah (PPJ atau PBJT) lebih dulu. Besarnya ditetapkan pemerintah daerah, paling tinggi 10%.'], ['Bagaimana supaya token lebih awet?', 'Lihat alat yang paling boros di <a href="biaya-listrik-alat.html">kalkulator biaya listrik per alat</a>. Biasanya AC, pemanas air, dan dispenser yang paling banyak memakan daya.'], ['Apakah biaya admin mengurangi kWh?', 'Tidak. Biaya admin dibayar terpisah di aplikasi atau loket, jadi tidak mengurangi nominal token.']],
    sumber: [PLN], terkait: ['biaya-listrik-alat', 'konversi-daya', 'konversi-energi'],
  },
  {
    id: 'biaya-listrik-alat', cat: 'hit', kalk: 'biaya-listrik-alat', ikon: 'plug-zap', name: 'Biaya Listrik per Alat',
    short: 'Berapa biaya AC, kulkas, atau rice cooker sebulan.', kata: 'ac 1 pk kulkas rice cooker watt hemat listrik tagihan',
    title: 'Hitung Biaya Listrik AC, Kulkas, dan Alat Rumah per Bulan', desc: 'Hitung biaya listrik per bulan untuk AC 1/2 PK, 1 PK, kulkas, rice cooker, setrika, dan alat lain dari daya watt dan lama pemakaian.',
    faq: [['Bagaimana menghitung biaya listrik satu alat?', 'Daya (watt) × jam pakai per hari ÷ 1.000 = kWh per hari. Kalikan 30 hari dan tarif per kWh.'], ['AC inverter kok lebih kecil dari hasil hitungan?', 'Inverter menurunkan dayanya setelah ruangan dingin, jadi pemakaian sebenarnya bisa jauh di bawah angka di label. Hitungan di sini memakai daya yang kamu tulis sepanjang waktu.'], ['Kulkas menyala 24 jam, kenapa dayanya dihitung setengah?', 'Kompresor kulkas menyala dan mati sendiri. Rata-ratanya sekitar separuh waktu, jadi contoh di sini memakai daya rata-rata.']],
    how: ['Pilih alatnya, atau pilih "Alat lain" lalu tulis dayanya sendiri.', 'Sesuaikan jam pakai per hari.', 'Pilih daya listrik rumahmu supaya tarifnya tepat.'],
    sumber: [PLN], terkait: ['kalkulator-token-listrik', 'konversi-daya', 'konversi-energi'],
  },
  {
    id: 'kalkulator-bensin', cat: 'hit', kalk: 'kalkulator-bensin', ikon: 'fuel', name: 'Kalkulator Biaya Bensin',
    short: 'Biaya BBM perjalanan dan patungan per orang.', kata: 'bbm pertalite pertamax solar mudik jarak km per liter patungan',
    title: 'Kalkulator Biaya Bensin Perjalanan dan Mudik', desc: 'Hitung liter dan biaya BBM dari jarak dan irit kendaraan, tambah tol, lalu bagi patungan per orang. Untuk motor dan mobil.',
    faq: [['Bagaimana tahu irit kendaraanku?', 'Isi tangki sampai penuh dan catat kilometernya. Setelah dipakai, isi penuh lagi. Bagi jarak yang ditempuh dengan liter yang diisikan. Lebih tepat daripada angka brosur.'], ['Kenapa hasil di jalan bisa lebih boros?', 'Macet, tanjakan, muatan, ban kurang angin, dan AC membuat BBM lebih cepat habis. Untuk mudik, tambahkan cadangan 10% sampai 20%.']],
    how: ['Isi jarak sekali jalan dan centang pulang pergi kalau perlu.', 'Isi irit kendaraan, atau pilih contoh di bawah kolomnya.', 'Isi harga BBM di SPBU, tol, dan jumlah orang yang patungan.'],
    terkait: ['perencana-mudik', 'konversi-panjang', 'konversi-volume', 'kalkulator-persen'],
  },
  {
    id: 'kebutuhan-keramik', cat: 'hit', kalk: 'kebutuhan-keramik', ikon: 'grid-3x3', name: 'Hitung Kebutuhan Keramik',
    short: 'Berapa dus keramik untuk lantai atau dinding.', kata: 'lantai granit dus 40x40 60x60 ubin tukang bangunan',
    title: 'Cara Menghitung Kebutuhan Keramik Lantai per Dus', desc: 'Hitung jumlah dus keramik 30x30, 40x40, 50x50, 60x60, sampai 60x120 dari ukuran ruangan, sudah dengan cadangan potongan.',
    faq: [['Berapa cadangan yang sebaiknya dibeli?', 'Untuk pemasangan lurus biasanya 5% sampai 10%, untuk pola miring 15%. Simpan beberapa keping untuk mengganti yang pecah nanti, karena motif lama sering sudah tidak dijual.'], ['Bagaimana kalau ruangannya tidak kotak?', 'Bagi menjadi beberapa kotak, hitung satu per satu, lalu jumlahkan dusnya. Atau hitung luas totalnya dulu di <a href="luas-bangun-datar.html">kalkulator luas bangun datar</a>.']],
    how: ['Ukur panjang dan lebar ruangan dalam meter.', 'Pilih ukuran keramik. Cocokkan isi per dus dengan tulisan di kemasan.', 'Isi harga per dus kalau ingin tahu biayanya.'],
    terkait: ['kebutuhan-cat', 'kebutuhan-bata', 'kebutuhan-beton'],
  },
  {
    id: 'kebutuhan-cat', cat: 'hit', kalk: 'kebutuhan-cat', ikon: 'paint-roller', name: 'Hitung Kebutuhan Cat Tembok',
    short: 'Berapa liter dan kaleng cat untuk satu ruangan.', kata: 'cat dinding 5 kg 25 kg liter daya sebar plafon',
    title: 'Kalkulator Kebutuhan Cat Tembok per Ruangan', desc: 'Hitung berapa liter dan kilogram cat untuk dinding dan plafon dari ukuran ruangan, jumlah lapis, dan daya sebar cat.',
    faq: [['Berapa m² untuk cat 5 kg?', 'Cat 5 kg kira-kira 3,5 liter. Dengan daya sebar 10 m² per liter, cukup untuk sekitar 35 m² satu lapis atau 17 m² dua lapis.'], ['Perlu cat dasar?', 'Dinding baru atau yang pernah lembap sebaiknya diberi cat dasar (alkali resisting primer) dulu supaya cat tembok tidak belang dan lebih irit.']],
    how: ['Isi ukuran ruangan dan tinggi dinding.', 'Kurangi luas pintu dan jendela. Satu pintu kira-kira 2 m², satu jendela 1 sampai 1,5 m².', 'Lihat daya sebar di kaleng cat dan sesuaikan angkanya.'],
    terkait: ['kebutuhan-keramik', 'kebutuhan-bata', 'luas-bangun-datar'],
  },
  {
    id: 'kebutuhan-bata', cat: 'hit', kalk: 'kebutuhan-bata', ikon: 'brick-wall', name: 'Hitung Kebutuhan Bata',
    short: 'Bata merah, batako, atau hebel untuk dinding.', kata: 'bata merah batako hebel bata ringan per meter persegi dinding semen pasir',
    title: 'Hitung Kebutuhan Bata Merah, Batako, dan Hebel per m²', desc: 'Hitung jumlah bata merah, batako, atau bata ringan (hebel) untuk dinding, lengkap dengan semen dan pasir pasangan bata merah.',
    faq: [['Berapa bata merah per meter persegi?', 'Sekitar 70 buah untuk pasangan setengah bata dengan ukuran bata umum. Batako 40 × 20 cm sekitar 12,5 buah dan bata ringan 60 × 20 cm sekitar 8,33 buah.'], ['Lebih murah mana, bata merah atau hebel?', 'Harga per m² hebel sering mirip bata merah, tetapi pemasangannya lebih cepat dan plesterannya lebih tipis. Bandingkan total bahan dan upah di tokomu.']],
    how: ['Isi panjang dan tinggi dinding.', 'Kurangi luas pintu dan jendela.', 'Pilih jenis bata dan cadangan untuk yang pecah.'],
    terkait: ['kebutuhan-beton', 'kebutuhan-keramik', 'kebutuhan-cat'],
  },
  {
    id: 'kebutuhan-beton', cat: 'hit', kalk: 'kebutuhan-beton', ikon: 'cuboid', name: 'Kalkulator Cor Beton',
    short: 'Semen, pasir, dan kerikil untuk cor dak, lantai, atau kolom.', kata: 'cor dak lantai kolom k225 k250 k300 sak semen pasir kerikil volume',
    title: 'Kalkulator Cor Beton: Semen, Pasir, dan Kerikil', desc: 'Hitung volume cor beton dan kebutuhan semen (sak), pasir, kerikil, serta air untuk mutu K100 sampai K350 sesuai SNI 7394:2008.',
    faq: [['Mutu beton apa untuk rumah tinggal?', 'Lantai kerja biasanya K100 sampai K125. Kolom, balok, dan dak rumah umumnya K225 ke atas. Untuk struktur, ikuti gambar dan saran perencana atau tukang yang berpengalaman.'], ['1 m³ beton butuh berapa sak semen?', 'Untuk K225 sekitar 371 kg, yaitu 7 sampai 8 sak 50 kg. Makin tinggi mutunya, makin banyak semennya.']],
    how: ['Isi panjang dan lebar dalam meter, tebal dalam sentimeter.', 'Isi jumlah bagian kalau ada beberapa kolom atau pelat yang sama.', 'Pilih mutu beton.'],
    sumber: [['SNI 7394:2008, analisa harga satuan pekerjaan beton', '']], terkait: ['kebutuhan-bata', 'volume-bangun-ruang', 'kebutuhan-keramik'],
  },
];
