/* Alatku: Pertolongan Pertama. Pilih kejadian, kerjakan satu langkah besar, lengkap dengan ketukan pijat jantung dan hitung mundur. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, P = A.P3K = {};
  // langkah: [gambar, judul, isi, {tel: tombol 119, t2: [nama, nomor], m: hitung mundur menit, met: ketukan, ke: kejadian lain, l: daftar}]
  P.K = [
    { id: 'tidak-bernapas', g: 'rjp', n: 'Tidak sadar dan tidak bernapas', c: 'henti jantung rjp cpr pijat jantung kompresi dada koma pingsan meninggal', L: [
      ['cek', 'Tepuk bahunya dan panggil keras-keras', 'Pastikan dulu tempatnya aman untukmu. Tidak ada jawaban? Teriak minta tolong.'],
      ['telepon', 'Telepon 119, nyalakan pengeras suara', 'Petugasnya bisa menuntunmu sambil tanganmu bekerja. Ada orang lain? Suruh ia mencari AED, alat kejut jantung yang biasanya ada di kantor, mal, bandara, dan stasiun.', { tel: 1 }],
      ['dengar', 'Lihat dadanya, paling lama 10 detik', 'Tidak naik turun, atau hanya tersengal sesekali? Itu bukan napas, langsung tekan dadanya. Bernapas normal? Miringkan badannya dan tunggu bantuan.'],
      ['rjp', 'Tekan tengah dadanya, kuat dan cepat', 'Tumit tangan di tengah dada, tangan satunya di atasnya, siku lurus. Tekan sedalam 5 sampai 6 cm, lalu lepaskan penuh. Anak: satu atau dua tangan, sedalam sepertiga tebal dadanya.', { met: 1 }],
      ['napas', 'Pernah dilatih? Beri 2 napas tiap 30 tekanan', 'Dongakkan kepalanya, pencet hidungnya, lalu tiup sampai dadanya naik. Belum pernah dilatih? Tekan terus tanpa berhenti.'],
      ['aed', 'AED datang? Nyalakan dan ikuti suaranya', 'Tempelkan kedua bantalannya di dada yang kering, sesuai gambarnya. Jangan ada yang menyentuh korban saat alatnya bekerja. Teruskan sampai ia bernapas atau petugas mengambil alih.']],
      j: ['Menunggu sampai benar-benar yakin', 'Berhenti lama untuk memeriksa lagi', 'Memberi minum atau menyiram air'] },
    { id: 'tersedak', g: 'punggung', n: 'Tersedak', c: 'keselek makanan nyangkut tenggorokan heimlich tidak bisa bicara', L: [
      ['batuk', 'Masih bisa batuk? Suruh terus batuk', 'Batuknya sendiri lebih kuat daripada tepukanmu. Temani sampai lega.'],
      ['punggung', 'Tidak bisa batuk atau bicara? Tepuk punggungnya 5 kali', 'Condongkan badannya ke depan. Tepuk kuat dengan tumit tangan, tepat di antara kedua tulang belikatnya.'],
      ['perut', 'Belum keluar? Hentak perutnya 5 kali', 'Berdiri di belakangnya. Kepalkan tangan di antara pusar dan ujung tulang dada, lalu hentakkan ke dalam dan ke atas. Orang hamil atau badannya terlalu besar: hentakkan di tengah dada.'],
      ['telepon', 'Ulangi 5 dan 5, minta orang menelepon 119', 'Bergantian 5 tepukan dan 5 hentakan sampai bendanya keluar.', { tel: 1 }],
      ['rjp', 'Jatuh tidak sadar? Mulai tekan dadanya', 'Baringkan di lantai. Ambil bendanya hanya kalau terlihat jelas di mulut.', { ke: ['tidak-bernapas', 'Buka langkah pijat jantung'] }],
      ['rs', 'Sudah lega? Tetap periksa ke dokter', 'Hentakan di perut bisa melukai bagian dalam. Periksakan juga kalau ia masih batuk atau sulit menelan.']],
      j: ['Mengorek mulutnya kalau bendanya tidak terlihat', 'Memberi minum atau nasi untuk mendorong', 'Menepuk orang yang masih bisa batuk kuat'] },
    { id: 'bayi-tersedak', g: 'bayi', n: 'Bayi tersedak', c: 'keselek asi susu bayi biru rjp bayi', L: [
      ['bayi', 'Tengkurapkan di lenganmu, tepuk punggungnya 5 kali', 'Untuk bayi di bawah 1 tahun. Topang rahangnya, kepala lebih rendah daripada badan. Tepuk dengan tumit tangan di antara tulang belikatnya.'],
      ['bayidada', 'Belum keluar? Balikkan, tekan dadanya 5 kali', 'Pakai tumit satu tangan di tengah dada, sedikit di bawah garis puting. Kepalanya tetap ditopang dan tetap rendah.'],
      ['telepon', 'Ulangi 5 dan 5 sambil menelepon 119', 'Nyalakan pengeras suara. Bergantian sampai bendanya keluar atau bayinya menangis.', { tel: 1 }],
      ['bayidada', 'Lemas dan tidak menangis? Mulai pijat jantung bayi', 'Baringkan di alas yang keras. Tekan tengah dadanya dengan dua jempol atau tumit satu tangan, sedalam sepertiga tebal dadanya. Setelah 30 tekanan, tiup 2 kali sedikit-sedikit dengan mulutmu menutup mulut dan hidungnya.', { met: 1 }],
      ['rs', 'Sudah lega? Tetap periksakan', 'Ceritakan apa yang tertelan dan apa yang sudah kamu lakukan.']],
      j: ['Menekan perut bayi', 'Mengorek mulutnya dengan jari', 'Mengangkat bayi dengan memegang kakinya'] },
    { id: 'luka-berdarah', g: 'tekan', n: 'Luka berdarah banyak', c: 'perdarahan pendarahan luka dalam sobek terpotong jari putus kecelakaan torniket', L: [
      ['tekan', 'Tekan lukanya kuat-kuat', 'Pakai kain bersih. Lapisi tanganmu dengan sarung tangan atau kantong plastik kalau ada. Jangan diintip, tekan terus.'],
      ['telepon', 'Telepon 119 sambil terus menekan', 'Darahnya tembus? Tambah kain di atasnya, jangan lepas yang pertama. Baringkan dan selimuti orangnya.', { tel: 1 }],
      ['balut', 'Balut dengan kencang', 'Lilitkan perban di atas bantalannya supaya tetap tertekan. Jari di ujungnya harus tetap hangat dan tidak membiru.'],
      ['torniket', 'Tetap mengucur deras? Pasang torniket', 'Hanya di lengan atau tungkai, 5 sampai 7 cm di atas luka dan tidak di sendi. Kencangkan sampai darahnya berhenti, lalu tulis jamnya. Yang boleh melepas hanya petugas medis.'],
      ['rs', 'Ada benda menancap? Biarkan di tempatnya', 'Tekan di sekelilingnya dan ganjal supaya tidak goyang. Jari yang terputus: bungkus kain bersih, masukkan kantong plastik, lalu dinginkan tanpa menyentuh es.']],
      j: ['Mencabut benda yang menancap', 'Membuka kain untuk melihat lukanya', 'Menaburkan kopi, abu, atau bubuk obat'] },
    { id: 'serangan-jantung', g: 'dada', n: 'Nyeri dada seperti ditindih', c: 'serangan jantung angin duduk dada sakit keringat dingin', L: [
      ['dada', 'Telepon 119 sekarang', 'Curigai serangan jantung kalau dadanya terasa ditindih lebih dari beberapa menit, menjalar ke lengan, leher, rahang, atau punggung, atau disertai keringat dingin dan sesak.', { tel: 1 }],
      ['dada', 'Dudukkan bersandar, longgarkan bajunya', 'Di lantai paling aman, dengan lutut ditekuk. Jangan disuruh berjalan, walaupun hanya ke mobil.'],
      ['pil', 'Tanyakan soal aspirin ke petugas 119', 'Panduan Eropa 2025 menyarankan 300 mg dikunyah untuk orang dewasa yang sadar. Jangan diberikan kalau ia alergi aspirin atau pernah mengalami perdarahan.'],
      ['rjp', 'Temani terus sampai bantuan datang', 'Tiba-tiba tidak sadar dan tidak bernapas? Mulai tekan dadanya.', { ke: ['tidak-bernapas', 'Buka langkah pijat jantung'] }]],
      j: ['Mengeroknya karena dikira masuk angin', 'Menyuruhnya berjalan atau naik tangga', 'Menunggu sampai besok'] },
    { id: 'stroke', g: 'stroke', n: 'Curiga stroke', c: 'mulut mencong pelo lumpuh sebelah segera ke rs', L: [
      ['stroke', 'Periksa senyum, tangan, dan bicaranya', 'Minta ia tersenyum, mengangkat kedua tangan, dan mengulang satu kalimat. Anggap stroke kalau ada satu saja:', { l: ['Mulutnya mencong', 'Satu tangan lemah atau jatuh', 'Bicaranya pelo atau tidak nyambung', 'Mendadak kebas, rabun, atau sakit kepala hebat'] }],
      ['telepon', 'Telepon 119 dan catat jamnya', 'Dokter perlu tahu kapan gejalanya mulai. Obat untuk melarutkan sumbatannya hanya bisa diberikan pada beberapa jam pertama.', { tel: 1, jam: 1 }],
      ['miring', 'Baringkan, jangan diberi makan atau minum', 'Ia bisa tersedak. Muntah, atau tidak sadar tetapi bernapas? Miringkan badannya.']],
      j: ['Menusuk jarinya dengan jarum', 'Memberi obat darah tinggi tanpa petunjuk dokter', 'Menunggu gejalanya hilang sendiri'] },
    { id: 'tenggelam', g: 'tenggelam', n: 'Orang tenggelam', c: 'hanyut kolam sungai laut anak tercebur', L: [
      ['tenggelam', 'Jangan terjun, lempar sesuatu yang mengapung', 'Pelampung, jeriken kosong, atau ban. Bisa juga mengulurkan bambu dari tepi. Penolong yang tidak terlatih sering ikut tenggelam.'],
      ['dengar', 'Sudah di darat? Lihat napasnya', 'Baringkan telentang dan minta orang menelepon 119. Tidak sadar dan tidak bernapas normal? Lanjut ke langkah berikutnya.', { tel: 1 }],
      ['lima', 'Beri 5 napas buatan dulu', 'Tubuhnya kehabisan oksigen. Dongakkan kepalanya, pencet hidungnya, lalu tiup sampai dadanya naik.'],
      ['rjp', 'Lanjutkan 30 tekanan dan 2 napas', 'Tekan tengah dadanya mengikuti ketukan. Jangan berhenti sampai ia bernapas atau petugas datang.', { met: 1 }],
      ['miring', 'Sudah bernapas? Miringkan dan selimuti', 'Lepas baju basahnya. Bawa ke rumah sakit walaupun sudah sadar, karena sesaknya bisa muncul belakangan.']],
      j: ['Menekan perutnya untuk mengeluarkan air', 'Menggendongnya terbalik sambil berlari', 'Berenang mendekat tanpa pelampung'] },
    { id: 'tersengat-listrik', g: 'listrik', n: 'Tersengat listrik', c: 'kesetrum setrum kabel korsleting', L: [
      ['listrik', 'Jangan sentuh orangnya, matikan listriknya', 'Turunkan MCB atau cabut stekernya. Tidak bisa? Berdiri di alas kering, lalu dorong kabelnya dengan gagang sapu kayu yang kering.'],
      ['telepon', 'Telepon 119', 'Kabel besar di jalan atau di tiang? Jauhi, suruh orang lain menjauh, dan minta PLN memutus alirannya.', { tel: 1, t2: ['PLN', '123'] }],
      ['dengar', 'Listriknya sudah mati? Lihat napasnya', 'Tidak bernapas, atau hanya tersengal? Tekan dadanya.', { ke: ['tidak-bernapas', 'Buka langkah pijat jantung'] }],
      ['air', 'Alirkan air ke luka bakarnya 20 menit', 'Air keran biasa. Lalu tutup longgar dengan plastik bersih.', { m: 20 }],
      ['rs', 'Periksa ke dokter walau terasa sehat', 'Arus listrik bisa mengganggu irama jantung dan melukai bagian dalam tubuh.']],
      j: ['Menariknya selagi listrik masih menyala', 'Memakai benda basah atau logam', 'Menyiram air di dekat listrik'] },
    { id: 'luka-bakar', g: 'air', k: 1, n: 'Luka bakar, tersiram air panas', c: 'tersiram minyak panas kena knalpot setrika api melepuh', L: [
      ['air', 'Alirkan air bersih selama 20 menit', 'Air keran biasa, bukan air es. Makin cepat dimulai makin baik. Bagian badan lain dijaga tetap hangat.', { m: 20 }],
      ['lepas', 'Lepas cincin, jam, dan baju di sekitarnya', 'Kerjakan sebelum bengkak. Kain yang sudah menempel di kulit dibiarkan.'],
      ['tutup', 'Tutup longgar dengan plastik bersih', 'Plastik pembungkus makanan tidak lengket dan mengurangi perih. Tidak ada? Pakai kain bersih yang tidak berbulu.'],
      ['rs', 'Ke dokter hari ini juga kalau', '', { l: ['Lebih besar daripada telapak tangan penderitanya', 'Di wajah, leher, tangan, kaki, sendi, atau kelamin', 'Kulitnya putih, cokelat, atau hangus', 'Karena listrik atau bahan kimia', 'Yang terkena bayi, orang lanjut usia, atau ibu hamil'] }]],
      j: ['Mengoles pasta gigi, kecap, mentega, atau minyak', 'Menempelkan es batu', 'Memecahkan lepuhnya'] },
    { id: 'patah-tulang', g: 'bidai', k: 1, n: 'Patah tulang atau terkilir', c: 'keseleo jatuh retak bengkak kaki tangan leher bidai', L: [
      ['mitella', 'Tahan di posisi yang paling tidak sakit', 'Lengan: gendong dengan kain segitiga atau sarung. Tungkai: ganjal kiri dan kanannya dengan bantal atau baju yang digulung.'],
      ['bidai', 'Harus dipindah? Pasang bidai', 'Papan, kardus tebal, atau majalah yang digulung, melewati sendi di atas dan di bawahnya. Ikat di beberapa tempat, jangan tepat di bagian yang sakit.'],
      ['kompres', 'Kompres dingin 20 menit', 'Bungkus esnya dengan kain. Kalau hanya terkilir, istirahatkan dan tinggikan.', { m: 20 }],
      ['rs', 'Telepon 119 atau ke IGD kalau', '', { l: ['Tulangnya terlihat atau ada luka terbuka', 'Bentuknya berubah atau tidak bisa digerakkan', 'Jarinya dingin, pucat, atau mati rasa', 'Yang sakit leher, punggung, panggul, atau paha'], tel: 1 }]],
      j: ['Mengurutnya sebelum diperiksa', 'Menarik atau meluruskan tulangnya', 'Memindahkan orang yang lehernya cedera, kecuali tempatnya berbahaya'] },
    { id: 'gigitan-hewan', g: 'anjing', k: 1, n: 'Digigit anjing, kucing, atau monyet', c: 'rabies anjing gila cakaran var vaksin', L: [
      ['cuci', 'Cuci dengan sabun dan air mengalir 15 menit', 'Walaupun lukanya kecil atau hanya cakaran. Inilah langkah terpenting untuk membuang virus rabies.', { m: 15 }],
      ['obat', 'Beri antiseptik', 'Povidone iodine atau alkohol 70%. Jangan ditutup rapat.'],
      ['rs', 'Ke puskesmas atau rumah sakit hari ini juga', 'Tanyakan vaksin antirabies. Begitu gejalanya muncul, rabies hampir selalu mematikan, jadi jangan ditunda.'],
      ['anjing', 'Ingat hewannya, jangan dibunuh', 'Minta pemiliknya mengurungnya dan laporkan ke dinas peternakan supaya bisa diamati.']],
      j: ['Menunggu sampai hewannya terbukti rabies', 'Menaburkan kopi, cabai, atau bawang', 'Membalutnya rapat-rapat'] },
    { id: 'digigit-ular', g: 'ular', k: 1, n: 'Digigit ular', c: 'ular berbisa kobra antibisa', L: [
      ['ular', 'Menjauh, lalu diam di tempat', 'Berbaring atau duduk dan tenangkan diri. Makin banyak bergerak, makin cepat bisanya menyebar.'],
      ['lepas', 'Lepas cincin, jam, dan gelang kaki', 'Bagian yang digigit akan membengkak.'],
      ['bidai', 'Pasang bidai supaya tidak bergerak', 'Sama seperti patah tulang. Jaga bagian yang digigit tetap diam sampai di rumah sakit.'],
      ['telepon', 'Telepon 119, tanyakan rumah sakit yang punya antibisa', 'Ingat jam gigitannya. Foto ularnya hanya kalau aman dari jauh.', { tel: 1, jam: 1 }]],
      j: ['Menyedot atau menyayat lukanya', 'Mengikatnya kencang', 'Memberi es, garam, atau ramuan', 'Mengejar ularnya'] },
    { id: 'disengat-lebah', g: 'sengat', k: 1, n: 'Disengat lebah atau tawon', c: 'tawon vespa sengatan serangga lebah', L: [
      ['sengat', 'Kerok sengatnya keluar', 'Menjauh dulu dari sarangnya. Lalu kerok dengan pinggir kartu atau kuku, secepatnya.'],
      ['kompres', 'Cuci, lalu kompres dingin 20 menit', 'Pakai sabun dan air. Bungkus esnya dengan kain.', { m: 20 }],
      ['bengkak', 'Awasi satu jam pertama', 'Wajah atau bibir bengkak, sesak, pusing, atau gatal di sekujur badan berarti alergi berat.', { ke: ['alergi-berat', 'Buka langkah alergi berat'] }],
      ['rs', 'Ke dokter kalau', '', { l: ['Disengat di mulut, tenggorokan, atau dekat mata', 'Disengat banyak sekaligus', 'Bengkaknya makin luas setelah sehari'] }]],
      j: ['Mencabut sengatnya dengan dijepit', 'Menggaruknya', 'Memukul sarangnya'] },
    { id: 'mimisan', g: 'mimisan', k: 1, n: 'Mimisan', c: 'hidung berdarah', L: [
      ['mimisan', 'Duduk, condongkan badan ke depan', 'Supaya darahnya tidak tertelan. Napas lewat mulut.'],
      ['mimisan', 'Pencet hidungnya 10 menit tanpa dilepas', 'Di bagian yang lunak, tepat di atas lubang hidung. Jangan mengintip sebelum waktunya habis.', { m: 10 }],
      ['rs', 'Ke IGD kalau', '', { l: ['Lebih dari 15 menit belum berhenti', 'Darahnya sangat banyak atau tertelan sampai muntah', 'Terjadi setelah kepala terbentur', 'Sedang minum obat pengencer darah', 'Yang mimisan anak di bawah 2 tahun'] }]],
      j: ['Mendongak atau berbaring', 'Mengorek hidung selama sehari', 'Membuang ingus keras-keras'] },
    { id: 'mata', g: 'matabilas', k: 1, n: 'Mata kemasukan benda atau cairan', c: 'kelilipan kena sabun semen getah aki debu', L: [
      ['matabilas', 'Jangan dikucek, alirkan air bersih', 'Miringkan kepala dengan mata yang sakit di bawah, lalu buka kelopaknya. Lepas lensa kontak kalau mudah dilepas.'],
      ['mata', 'Cairan kimia? Bilas 20 menit penuh', 'Pembersih lantai, semen, getah, atau air aki. Airnya mengalir pelan, jangan panas. Bawa kemasannya ke IGD.', { m: 20 }],
      ['rs', 'Ada yang menancap? Langsung ke IGD', 'Jangan dicabut dan jangan ditekan. Tutup dengan gelas kertas, dan jangan menyetir sendiri.']],
      j: ['Mengucek matanya', 'Mencabut benda yang menancap', 'Memakai obat tetes milik orang lain'] },
    { id: 'kejang', g: 'kejang', k: 2, n: 'Kejang atau step', c: 'epilepsi ayan step demam anak', L: [
      ['kejang', 'Jauhkan benda keras, alasi kepalanya', 'Longgarkan baju di lehernya. Biarkan kejangnya selesai sendiri.'],
      ['kejang2', 'Hitung lamanya', 'Lebih dari 5 menit, berulang sebelum sadar, atau bibirnya membiru? Telepon 119.', { m: 5, tel: 1 }],
      ['miring', 'Sudah berhenti? Miringkan badannya', 'Supaya ludah atau muntahnya keluar. Temani sampai ia sadar penuh.'],
      ['rs', 'Kejang karena demam? Periksakan hari itu juga', 'Pada anak, kejang demam biasanya berhenti sendiri dalam beberapa menit. Kejang yang pertama kali juga perlu diperiksa, pada umur berapa pun.']],
      j: ['Memasukkan sendok, kain, atau jari ke mulutnya', 'Menahan tangan dan kakinya', 'Memberi minum atau kopi sebelum sadar penuh'] },
    { id: 'pingsan', g: 'kaki', k: 2, n: 'Pingsan', c: 'semaput lemas upacara', L: [
      ['kaki', 'Baringkan dan angkat kakinya', 'Sekitar 30 cm, di atas tas atau bangku kecil. Longgarkan bajunya dan beri ruang.'],
      ['cek', 'Panggil dan lihat napasnya', 'Belum sadar dalam 1 menit? Miringkan badannya dan telepon 119. Tidak bernapas? Tekan dadanya.', { tel: 1, ke: ['tidak-bernapas', 'Buka langkah pijat jantung'] }],
      ['minum', 'Sudah sadar? Jangan langsung berdiri', 'Tetap berbaring sebentar, lalu duduk pelan-pelan. Beri minum setelah ia sadar penuh.'],
      ['rs', 'Ke dokter kalau', '', { l: ['Pingsan saat olahraga atau sedang berbaring', 'Disertai nyeri dada atau jantung berdebar', 'Kepalanya terbentur', 'Sedang hamil, punya diabetes, atau punya penyakit jantung', 'Sering berulang'] }]],
      j: ['Memberi minum sebelum ia sadar', 'Menyiram atau menamparnya', 'Mengerubunginya'] },
    { id: 'alergi-berat', g: 'bengkak', k: 2, n: 'Alergi berat', c: 'anafilaksis bibir bengkak sesak setelah makan udang obat', L: [
      ['bengkak', 'Kenali tandanya', 'Biasanya muncul beberapa menit setelah makan, minum obat, atau disengat.', { l: ['Bibir, lidah, atau wajah membengkak', 'Sesak atau suaranya serak', 'Pusing, pucat, atau hampir pingsan', 'Bentol dan gatal di banyak tempat'] }],
      ['telepon', 'Telepon 119', 'Sebut alergi berat atau anafilaksis, dan apa yang baru dimakan atau diminum.', { tel: 1 }],
      ['kaki', 'Baringkan dan angkat kakinya', 'Kalau sesak, ia boleh duduk. Jangan berdiri atau berjalan mendadak walaupun terasa membaik.'],
      ['suntik', 'Punya suntikan epinefrin? Pakai sekarang', 'Tekan ke paha luar, boleh menembus celana. Belum membaik setelah 5 menit? Beri suntikan kedua kalau ada.', { m: 5 }]],
      j: ['Menunggu obat gatal bekerja', 'Menyuruhnya berdiri atau berjalan', 'Meninggalkannya sendirian'] },
    { id: 'asma', g: 'inhaler', k: 2, n: 'Sesak karena asma', c: 'bengek mengi napas bunyi inhaler', L: [
      ['inhaler', 'Dudukkan tegak dan tenangkan', 'Longgarkan bajunya. Jangan dibaringkan.'],
      ['inhaler', 'Bantu memakai inhaler pelega miliknya', 'Yang biru: kocok, 1 semprot tiap 30 sampai 60 detik, paling banyak 10 semprot. Inhaler kombinasi takarannya berbeda. Ada rencana dari dokternya? Ikuti yang itu.'],
      ['telepon', 'Belum lega? Telepon 119', 'Juga kalau tidak ada inhaler, sulit bicara, bibirnya membiru, atau mulai mengantuk. Bantuan belum datang setelah 10 menit? Ulangi semprotannya.', { tel: 1, m: 10 }]],
      j: ['Membaringkannya', 'Meninggalkannya sendirian', 'Menunda karena merasa nanti juga reda'] },
    { id: 'keracunan', g: 'racun', k: 2, n: 'Menelan racun atau obat', c: 'keracunan makanan pembersih lantai pestisida minum bensin tertelan overdosis baterai', L: [
      ['racun', 'Jangan dimuntahkan', 'Cairan yang membakar saat ditelan akan membakar lagi saat keluar. Ludahkan sisa yang masih di mulut.'],
      ['telepon', 'Telepon 119 atau Halo BPOM', 'Siapkan nama bahannya, berapa banyak, jam berapa, serta umur dan berat badannya. Simpan kemasannya.', { tel: 1, t2: ['Halo BPOM', '1500533'] }],
      ['air', 'Kena kulit? Bilas 20 menit', 'Lepas baju yang terkena. Terhirup? Pindahkan ke udara segar.', { m: 20 }],
      ['miring', 'Tidak sadar tetapi bernapas? Miringkan', 'Tidak bernapas? Tekan dadanya. Kalau ia sengaja menelannya, jangan tinggalkan sendirian.', { ke: ['tidak-bernapas', 'Buka langkah pijat jantung'] }]],
      j: ['Memberi susu, air kelapa, atau minyak tanpa petunjuk', 'Memancing muntah dengan jari', 'Menunggu gejalanya muncul'] },
    { id: 'gula-turun', g: 'minum', k: 2, n: 'Gula darah turun', c: 'hipoglikemia diabetes gemetar keringat dingin insulin', L: [
      ['minum', 'Sadar? Beri minuman manis sekarang', 'Untuk penderita diabetes yang gemetar, berkeringat dingin, atau bingung. Setengah gelas jus, atau teh dengan 3 sampai 4 sendok teh gula. Bukan minuman diet.'],
      ['gula', 'Tunggu 15 menit', 'Belum membaik? Beri sekali lagi.', { m: 15 }],
      ['makan', 'Sudah baik? Beri makan', 'Nasi, roti, atau biskuit, supaya gulanya tidak turun lagi.'],
      ['miring', 'Tidak sadar? Jangan diberi apa pun', 'Miringkan badannya dan telepon 119.', { tel: 1 }]],
      j: ['Menyuapi orang yang tidak sadar', 'Menyuntikkan insulin', 'Meninggalkannya sendirian'] },
    { id: 'kepanasan', g: 'teduh', k: 2, n: 'Kepanasan sampai bingung', c: 'heat stroke sengatan panas dehidrasi terik', L: [
      ['teduh', 'Pindahkan ke tempat teduh', 'Badannya sangat panas dan bicaranya kacau setelah bekerja, berolahraga, atau di dalam mobil? Itu keadaan darurat. Lepas baju luarnya.'],
      ['telepon', 'Telepon 119', 'Sebutkan bahwa ia kepanasan dan kesadarannya menurun.', { tel: 1 }],
      ['panas', 'Dinginkan dulu, baru dibawa', 'Rendam sampai leher di air dingin. Tidak ada bak? Siram terus, kipasi, dan tempelkan es berbungkus kain di leher, ketiak, dan pangkal paha.', { m: 15 }],
      ['minum', 'Sadar penuh? Beri minum sedikit-sedikit', 'Air putih atau oralit. Masih bingung? Jangan diberi minum dulu.']],
      j: ['Menyelimutinya', 'Memberi obat penurun panas', 'Memaksanya minum saat bingung'] },
  ];
  P.satu = function (i) { return P.K.filter(function (x) { return x.id === i; })[0]; };
  // isi kotak P3K, Lampiran II Permenakertrans 15/2008: [nama, kotak A, kotak B, kotak C]
  P.ISI = [['Kasa steril terbungkus', 20, 40, 40], ['Perban lebar 5 cm', 2, 4, 6], ['Perban lebar 10 cm', 2, 4, 6], ['Plester lebar 1,25 cm', 2, 4, 6], ['Plester cepat', 10, 15, 20], ['Kapas 25 gram', 1, 2, 3], ['Kain segitiga (mitella)', 2, 4, 6], ['Gunting', 1, 1, 1], ['Peniti', 12, 12, 12], ['Sarung tangan sekali pakai (pasang)', 2, 3, 4], ['Masker', 2, 4, 6], ['Pinset', 1, 1, 1], ['Lampu senter', 1, 1, 1], ['Gelas cuci mata', 1, 1, 1], ['Kantong plastik bersih', 1, 2, 3], ['Aquades atau larutan saline 100 ml', 1, 1, 1], ['Povidone iodine 60 ml', 1, 1, 1], ['Alkohol 70%', 1, 1, 1], ['Buku panduan P3K', 1, 1, 1], ['Buku catatan', 1, 1, 1], ['Daftar isi kotak', 1, 1, 1]];
  // jumlah kotak dan petugas menurut jumlah pekerja
  P.butuh = function (n) { var h = n < 26 ? ['A', 1, ''] : n <= 50 ? ['B', 1, 'atau 2 kotak A'] : n <= 100 ? ['C', 1, 'atau 2 kotak B'] : ['C', Math.ceil(n / 100), 'atau ' + Math.ceil(n / 100) * 2 + ' kotak B']; return { jenis: h[0], kotak: h[1], lain: h[2], rendah: n < 25 ? 0 : Math.ceil(n / 150), tinggi: Math.max(1, Math.ceil(n / 100)) }; };
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); } P.esc = esc;
  if (!A.register) return;

  var h = A.h, TEMPO = 110;
  function dua(n) { return ('0' + n).slice(-2); } function jamKini() { var d = new Date(); return dua(d.getHours()) + '.' + dua(d.getMinutes()); }
  // ---------- lembar A4 untuk ditempel ----------
  var KV = {}; function kanvas(g) { if (KV[g]) return KV[g]; return (KV[g] = new Promise(function (ok, no) { var s = A.P3KG.svg(g).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="550" ').replace('font-family="inherit"', 'font-family="Arial, Liberation Sans, sans-serif"'), im = new Image(); im.onload = function () { var c = document.createElement('canvas'); c.width = 900; c.height = 550; var x = c.getContext('2d'); x.fillStyle = '#e6f3ec'; x.fillRect(0, 0, 900, 550); x.drawImage(im, 0, 0, 900, 550); ok(c); }; im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); })); }
  P.lembar = async function (K, nm) {
    await A.lib('qrcode'); var k = new A.GA.Kertas(), U = A.KS(), HJ = '#0b7a53', T = '#16241e', n = K.L.length, br = Math.ceil(n / 2), i, r; function pecah(t, u, lb, b) { return U.pecah(t, u, lb, b); }
    k.kotak(0, 0, 210, 36, 0, { isi: HJ, garis: null }); k.kotak(14, 9, 18, 18, 3, { isi: '#ffffff', garis: null }); k.kotak(21, 11.5, 4, 13, 0, { isi: HJ, garis: null }); k.kotak(16.5, 16, 13, 4, 0, { isi: HJ, garis: null });
    var uj = 10.5; while (uj > 6 && U.ukur(K.n, uj, 1) > 112) uj -= 0.25; k.teks(K.n, 38, 18 + uj * 0.14, uj, { b: 1, w: '#ffffff' }); k.teks('Pertolongan pertama', 38, 27, 4.6, { w: '#ffffff' }); k.kotak(156, 8, 40, 20, 4, { isi: '#c42b22', garis: null }); k.teks('Telepon', 176, 14.5, 4.4, { a: 'tengah', w: '#ffffff' }); k.teks('119', 176, 25, 11.5, { b: 1, a: 'tengah', w: '#ffffff' });
    var bw = 266 - Math.ceil(K.j.length / 2) * 5.6 - 11, atas = 42, tb = (bw - atas) / br, S, f, cukup;
    for (f = 1.36; f >= 1; f -= 0.06) { var u1 = 4.7 * Math.min(f, 1.2), u2 = 3.5 * f, t1 = u1 * 1.2, t2 = u2 * 1.34; S = K.L.map(function (l) { var j = pecah(l[1], u1, 77, 1), t = (l[2] ? pecah(l[2], u2, 86) : []).map(function (z) { return [z, 0]; }); ((l[3] && l[3].l) || []).forEach(function (x) { pecah(x, u2, 81).forEach(function (z, q) { t.push([z, q ? 2 : 1]); }); }); return { j: j, t: t, tg: j.length * t1 + t.length * t2 + 6.4 }; }); cukup = true; for (r = 0; r < br; r++) if (tb - Math.max(S[r * 2].tg, S[r * 2 + 1] ? S[r * 2 + 1].tg : 0) - 3 < (br > 2 ? 27 : 47)) cukup = false; if (cukup) break; }
    for (r = 0; r < br; r++) { var tx = Math.max(S[r * 2].tg, S[r * 2 + 1] ? S[r * 2 + 1].tg : 0), tgb = Math.min(54, tb - tx - 3), lb = tgb * 900 / 550; for (i = r * 2; i < r * 2 + 2 && i < n; i++) { var x = i % 2 ? 110 : 14, y = atas + r * tb; k.kotak(x, y, 86, tgb, 3, { isi: '#e6f3ec', garis: null }); k.o.push({ k: 'im', c: await kanvas(K.L[i][0]), x: x + (86 - Math.min(86, lb)) / 2, y: y + (lb > 86 ? (tgb - 86 * 550 / 900) / 2 : 0), w: Math.min(86, lb), t: Math.min(tgb, 86 * 550 / 900) }); var yy = y + tgb + u1 * 1.28; k.bulat(x + 3.2, yy - u1 * 0.34, 3.4, { isi: HJ, garis: null }); k.teks(String(i + 1), x + 3.2, yy, 4.6, { b: 1, a: 'tengah', w: '#ffffff' }); S[i].j.forEach(function (s, a) { k.teks(s, x + 9, yy + a * t1, u1, { b: 1, w: T }); }); yy += S[i].j.length * t1 - 0.2; S[i].t.forEach(function (s, a) { if (s[1] === 1) k.bulat(x + 1.5, yy + a * t2 - u2 * 0.34, 0.85, { isi: HJ, garis: null }); k.teks(s[0], x + (s[1] ? 5 : 0), yy + a * t2, u2, { w: T }); }); } }
    var tj = Math.ceil(K.j.length / 2) * 5.6 + 11; k.kotak(14, bw, 182, tj, 3, { isi: '#fbe9e7', garis: null }); k.teks('Jangan', 19, bw + 7.2, 5, { b: 1, w: '#a3211b' }); K.j.forEach(function (s, a) { var X = 19 + (a % 2) * 88, Y = bw + 13 + Math.floor(a / 2) * 5.6; k.garis(X, Y - 2.6, X + 2.4, Y - 0.2, { garis: '#a3211b', tebal: 0.7 }); k.garis(X + 2.4, Y - 2.6, X, Y - 0.2, { garis: '#a3211b', tebal: 0.7 }); var u = 3.7; while (u > 2.9 && U.ukur(s, u) > 80) u -= 0.1; k.teks(s, X + 5, Y, u, { w: T }); });
    var Q = w.qrcode(0, 'M'); Q.addData('https://urusanku.id/p3k/#' + K.id); Q.make(); var m = Q.getModuleCount(), sk = 20 / m, d = ''; for (var a = 0; a < m; a++) for (var b = 0; b < m; b++) if (Q.isDark(a, b)) d += 'M' + b + ' ' + a + 'h1v1h-1z'; k.jalur(d, 176, 270, sk, { isi: T });
    k.teks(nm || 'Panduan bergerak, suara, dan hitung mundur: urusanku.id/p3k', 14, 276, nm ? 5 : 4.1, { b: 1, w: T }); if (nm) k.teks('Panduan bergerak, suara, dan hitung mundur: urusanku.id/p3k', 14, 281.500, 3.5, { w: T }); k.teks('Disarikan dari Resuscitation Council UK 2025, American Heart Association 2025, NHS, dan Kemenkes.', 14, nm ? 286 : 282, 3.1, { w: '#4b5a53' }); k.teks('Tidak menggantikan pelatihan dan petunjuk petugas 119.', 14, nm ? 290 : 286.500, 3.1, { w: '#4b5a53' }); return k;
  };
  // kartu pemeriksaan kotak P3K
  P.kartu = function (jn, nm) { var i = 'ABC'.indexOf(jn) + 1, S = A.KS({ atas: 22, kaki: 'Isi menurut Lampiran II Permenakertrans PER.15/MEN/VIII/2008. Dibuat di urusanku.id/p3k.' }); S.judul('Kartu isi kotak P3K, kotak ' + jn, 6.6).data([['Instansi', nm || ''], ['Letak kotak', ''], ['Petugas P3K', ''], ['Diperiksa bulan', '']], { label: 36 }).tabel([['No', 9], ['Isi', 66], ['Standar', 17, 'kanan'], ['Ada', 15, 'kanan'], ['Kedaluwarsa', 28], ['Perlu ditambah', 31]], P.ISI.map(function (x, n) { return [n + 1, x[0], x[i], '', '', '']; }), { u: 3.5, tinggi: 6.9 }); S.jarak(1); S.p('Kotak tidak boleh diisi bahan atau alat selain yang dibutuhkan untuk P3K. Ganti isinya begitu terpakai atau kedaluwarsa.', { u: 3.5 }); S.jarak(3).ttd([['', 'Petugas P3K', ''], ['Mengetahui', 'Pimpinan', '']], { tinggi: 14 }); return S.hasil(); };

  A.register('pertolongan-pertama', function (root) {
    var q = function (x) { return root.querySelector(x); }, B = A.BEL, K = null, n = 0, T = null, bacakan = false, jaga = null, lepasMet = null, tenang = w.matchMedia('(prefers-reduced-motion: reduce)').matches, KY = 'alatku:p3k';
    A.$$('[data-gb]', root).forEach(function (e) { e.innerHTML = A.P3KG.svg(e.dataset.gb).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"'); });
    // ---------- hitung mundur: tetap jalan walau pindah langkah ----------
    function bip() { try { var c = B.siap(), t = c.currentTime; [0, 0.28, 0.56, 1.1, 1.38, 1.66].forEach(function (d) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = 940; g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.32, t + d + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.2); o.connect(g).connect(c.destination); o.start(t + d); o.stop(t + d + 0.22); }); } catch (e) { /* tanpa suara */ } if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 500]); }
    function mm(d) { d = Math.max(0, Math.ceil(d)); return Math.floor(d / 60) + ':' + dua(d % 60); }
    function jalanT(m, nama) { hentiT(); B.siap(); T = { akhir: Date.now() + m * 60000, lama: m * 60, nama: nama, id: K.id, n: n }; T.iv = setInterval(detak, 250); detak(); hidup(); }
    function hentiT() { if (T) clearInterval(T.iv); T = null; var c = q('[data-chip]'); c.hidden = true; hidup(); }
    function detak() { if (!T) return; var s = (T.akhir - Date.now()) / 1000, c = q('[data-chip]'), e = q('[data-waktu]'), sini = K && K.id === T.id && n === T.n; if (s <= 0) { var x = T; hentiT(); bip(); A.toast(x.nama + ': waktunya habis.'); if (K && K.id === x.id && n === x.n) gambar(); return; } c.hidden = sini; if (!sini) c.lastChild.textContent = mm(s); if (sini && e) { e.firstChild.textContent = mm(s); e.style.setProperty('--p', 1 - s / T.lama); } }
    q('[data-chip]').addEventListener('click', function () { if (T) { buka(T.id, T.n); } });
    // ---------- ketukan pijat jantung ----------
    function pasangMet(wadah) {
      var on = false, i = 0, nt = 0, iv = 0, raf = 0, mulai = 0, antre = [], napas = false, hanya = false, bt = h('button', { type: 'button', class: 'pk-dt', 'aria-label': 'Mulai ketukan' }, [h('b', { text: 'Mulai' }), h('span', { text: 'ketukannya' })]), ket = h('p', { class: 'pk-mk', role: 'status', text: TEMPO + ' tekanan per menit, dihitung sampai 30.' }), sg = h('div', { class: 'pk-sg', role: 'group', 'aria-label': 'Cara menekan' }, [['30 tekanan, 2 napas', false], ['Hanya menekan', true]].map(function (z) { return h('button', { type: 'button', 'aria-pressed': String(z[1] === hanya), text: z[0], onclick: function () { hanya = z[1]; A.$$('button', sg).forEach(function (b, a) { b.setAttribute('aria-pressed', String((a === 1) === hanya)); }); if (on) { henti(); mulaiMet(); } } }); }));
      function klik(c, t, kuat) { var o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = kuat ? 1180 : 820; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kuat ? 0.6 : 0.42, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.09); }
      function jadwal() { var c = B.siap(); while (nt < c.currentTime + 0.35) { if (!hanya && i === 30) { antre.push({ t: nt, x: 'napas' }); i = 0; nt += 5; continue; } i++; klik(c, nt, i === 1 || i % 10 === 0); antre.push({ t: nt, x: hanya ? (i - 1) % 30 + 1 : i }); nt += 60 / TEMPO; } }
      function lukis() { if (!on) return; var c = B.ac, t = c.currentTime; while (antre.length && antre[0].t <= t) { var z = antre.shift(); napas = z.x === 'napas'; bt.classList.toggle('np', napas); bt.firstChild.textContent = napas ? '2 napas' : z.x; bt.lastChild.textContent = napas ? 'lalu tekan lagi' : 'tekan'; if (!napas && !tenang) { bt.classList.remove('dk'); void bt.offsetWidth; bt.classList.add('dk'); } } var d = Math.floor((Date.now() - mulai) / 1000), g = d % 120; ket.textContent = d >= 120 && g < 12 ? 'Sudah ' + Math.floor(d / 60) + ' menit. Gantian dengan orang lain supaya tekanannya tetap kuat.' : 'Sudah ' + mm(d) + '. Gantian tiap 2 menit kalau ada orang lain.'; raf = requestAnimationFrame(lukis); }
      function mulaiMet() { var c = B.siap(); on = true; i = 0; antre = []; nt = c.currentTime + 0.12; mulai = Date.now(); jadwal(); iv = setInterval(jadwal, 90); lukis(); bt.setAttribute('aria-label', 'Hentikan ketukan'); bt.classList.add('on'); hidup(); }
      function henti() { on = false; clearInterval(iv); cancelAnimationFrame(raf); bt.className = 'pk-dt'; bt.firstChild.textContent = 'Mulai'; bt.lastChild.textContent = 'ketukannya'; bt.setAttribute('aria-label', 'Mulai ketukan'); ket.textContent = TEMPO + ' tekanan per menit, dihitung sampai 30.'; hidup(); }
      bt.addEventListener('click', function () { if (on) henti(); else { B.diam(); mulaiMet(); } }); wadah.append(h('div', { class: 'pk-mt' }, [bt, h('div', {}, [sg, ket])])); lepasMet = function () { if (on) henti(); lepasMet = null; }; lepasMet.on = function () { return on; };
    }
    // layar tetap menyala selama ada yang berjalan atau langkahnya terbuka
    function hidup() { var perlu = !!K || !!T; if (perlu && !jaga && B.jaga) jaga = B.jaga(); else if (!perlu && jaga) { jaga(); jaga = null; } }
    function ucapkan() { if (!bacakan || !K) return; var l = K.L[n]; B.diam(); B.ucap(l[1] + '. ' + (l[2] || '') + ' ' + (((l[3] || {}).l || []).join('. ')), { laju: 1 }).then(function (ada) { if (!ada && bacakan) { bacakan = false; tandaSuara(); A.toast('Perangkat ini belum punya suara Bahasa Indonesia.'); } }); } function tandaSuara() { q('[data-suara]').setAttribute('aria-pressed', String(bacakan)); }
    function tel(nm, no, u) { return h('a', { class: 'btn pk-119' + (u ? ' pk-lain' : ''), href: 'tel:' + no }, [h('span', { text: 'Telepon' + (u ? ' ' + nm : '') }), h('b', { text: no })]); }
    function buka(id, ke, gulir) { var x = P.satu(id); if (!x) return; K = x; n = Math.min(ke || 0, x.L.length - 1); q('[data-baki]').hidden = true; q('[data-kerja]').hidden = false; root.querySelector('.pk-box').classList.add('buka'); gambar(); hidup(); if (location.hash.slice(1) !== id) history.pushState(null, '', '#' + id); if (gulir) { var r = q('.pk-box').getBoundingClientRect(); if (r.top < 0 || r.top > w.innerHeight * 0.3) w.scrollTo({ top: r.top + w.scrollY - 10, behavior: tenang ? 'auto' : 'smooth' }); } }
    function tutup(h2) { if (lepasMet) lepasMet(); B.diam(); var id = K && K.id; K = null; q('[data-baki]').hidden = false; q('[data-kerja]').hidden = true; q('.pk-box').classList.remove('buka'); hidup(); if (T) q('[data-chip]').hidden = false; if (h2 !== 'riwayat') history.replaceState(null, '', location.pathname + location.search); var b = id && q('[data-id="' + id + '"]'); if (b) { b.focus({ preventScroll: true }); if (b.getBoundingClientRect().top < 0) q('.pk-box').scrollIntoView({ block: 'start' }); } }
    function pindah(i) { n = i; gambar(); var j = q('.pk-is h3'); if (j) j.focus({ preventScroll: true }); var r = q('.pk-k').getBoundingClientRect(); if (r.top < -40 || r.top > w.innerHeight * 0.55) q('.pk-k').scrollIntoView({ block: 'start', behavior: tenang ? 'auto' : 'smooth' }); }
    function gambar() {
      if (lepasMet) lepasMet(); var l = K.L[n], o = l[3] || {}, C = q('[data-kartu]'), F = q('[data-film]'), is = h('div', { class: 'pk-is' }); C.textContent = ''; F.textContent = ''; q('[data-nama]').textContent = K.n;
      C.appendChild(h('div', { class: 'pk-gb', html: A.P3KG.svg(l[0], l[1]) })); C.appendChild(is); is.appendChild(h('p', { class: 'pk-ke', text: 'Langkah ' + (n + 1) + ' dari ' + K.L.length })); is.appendChild(h('h3', { tabindex: '-1', text: l[1] })); if (l[2]) is.appendChild(h('p', { class: 'pk-t', text: l[2] })); if (o.l) is.appendChild(h('ul', { class: 'pk-l' }, o.l.map(function (x) { return h('li', { text: x }); })));
      if (o.met) pasangMet(is); if (o.tel || o.t2) is.appendChild(h('div', { class: 'pk-a' }, [o.tel ? tel('119', '119') : null, o.t2 ? tel(o.t2[0], o.t2[1], 1) : null].filter(Boolean)));
      if (o.jam) { var ct = null; try { ct = sessionStorage.getItem(KY + K.id); } catch (e) { /* abaikan */ } var jb = h('button', { type: 'button', class: 'btn btn-ghost', text: ct ? 'Tercatat pukul ' + ct + ', catat ulang' : 'Catat jam sekarang', onclick: function () { ct = jamKini(); try { sessionStorage.setItem(KY + K.id, ct); } catch (e) { /* abaikan */ } jb.textContent = 'Tercatat pukul ' + ct + ', catat ulang'; } }); is.appendChild(jb); }
      if (o.m) { var jl = T && T.id === K.id && T.n === n; is.appendChild(h('div', { class: 'pk-w' }, [h('div', { class: 'pk-wt' + (jl ? ' on' : ''), 'data-waktu': '', role: 'timer' }, [h('b', { text: mm(o.m * 60) }), h('i', {})]), h('button', { type: 'button', class: 'btn ' + (jl ? 'btn-ghost' : 'pk-hj'), text: jl ? 'Hentikan' : 'Mulai hitung ' + o.m + ' menit', onclick: function () { if (T && T.id === K.id && T.n === n) hentiT(); else jalanT(o.m, K.n); gambar(); } })])); }
      if (o.ke) is.appendChild(h('button', { type: 'button', class: 'btn btn-ghost', text: o.ke[1], onclick: function () { buka(o.ke[0], 0, true); } }));
      is.appendChild(h('div', { class: 'pk-nv' }, [h('button', { type: 'button', class: 'btn btn-ghost', disabled: n ? null : '', text: 'Sebelumnya', onclick: function () { pindah(n - 1); } }), n < K.L.length - 1 ? h('button', { type: 'button', class: 'btn pk-hj pk-lj', text: 'Berikutnya', onclick: function () { pindah(n + 1); } }) : h('button', { type: 'button', class: 'btn pk-hj pk-lj', text: 'Ke daftar kejadian', onclick: function () { tutup(); } })]));
      K.L.forEach(function (x, i) { F.appendChild(h('li', {}, [h('button', { type: 'button', 'aria-current': i === n ? 'step' : null, onclick: function () { pindah(i); } }, [h('span', { html: A.P3KG.svg(x[0]).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"') }), h('b', { text: i + 1 + '. ' + x[1] })])])); });
      var J = q('[data-jangan]'); J.textContent = ''; K.j.forEach(function (x) { J.appendChild(h('li', { text: x })); }); detak(); ucapkan(); var ak = F.querySelector('[aria-current]'); if (ak && F.scrollWidth > F.clientWidth) F.scrollLeft = ak.parentNode.offsetLeft - F.offsetLeft - 20;
    }
    A.$$('[data-id]', root).forEach(function (b) { b.addEventListener('click', function () { buka(b.dataset.id, 0, true); }); }); q('[data-tutup]').addEventListener('click', function () { tutup(); }); A.$$('[data-ke]', root).forEach(function (b) { b.addEventListener('click', function () { q('[data-bagian=' + b.dataset.ke + ']').scrollIntoView({ block: 'start', behavior: tenang ? 'auto' : 'smooth' }); }); });
    q('[data-suara]').addEventListener('click', function () { bacakan = !bacakan; tandaSuara(); if (bacakan) ucapkan(); else B.diam(); });
    root.addEventListener('keydown', function (e) { if (!K || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight' && n < K.L.length - 1) pindah(n + 1); else if (e.key === 'ArrowLeft' && n) pindah(n - 1); else if (e.key === 'Escape') tutup(); });
    var sx = null; q('[data-kartu]').addEventListener('touchstart', function (e) { sx = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true }); q('[data-kartu]').addEventListener('touchend', function (e) { if (!sx || !K) return; var dx = e.changedTouches[0].clientX - sx[0], dy = e.changedTouches[0].clientY - sx[1]; sx = null; if (Math.abs(dx) < 70 || Math.abs(dy) > 50) return; if (dx < 0 && n < K.L.length - 1) pindah(n + 1); else if (dx > 0 && n) pindah(n - 1); }, { passive: true });
    // ---------- cari ----------
    var cr = q('[data-cari]'); cr.addEventListener('input', function () { var t = cr.value.trim().toLowerCase().split(/\s+/).filter(Boolean), ada = 0; A.$$('[data-id]', root).forEach(function (b) { var x = P.satu(b.dataset.id), s = (x.n + ' ' + x.c).toLowerCase(), ok = t.every(function (z) { return s.indexOf(z) >= 0; }); b.hidden = !ok; if (ok) ada++; }); A.$$('[data-ke]', root).forEach(function (b) { b.hidden = !!t.length; }); q('[data-kosong]').hidden = !!ada; }); cr.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = A.$$('[data-id]', root).filter(function (z) { return !z.hidden; }); if (b.length) buka(b[0].dataset.id, 0, true); } });
    // ---------- lokasi untuk petugas 119 ----------
    q('[data-lokasi]').addEventListener('click', function () { var b = this, L = q('[data-letak]'); if (!navigator.geolocation) { A.toast('Browser ini tidak bisa membaca lokasi. Sebutkan nama jalan dan patokan terdekat.'); return; } A.busy(b, true, 'Mencari…'); navigator.geolocation.getCurrentPosition(function (p) { A.busy(b, false); var a = p.coords.latitude.toFixed(5), o = p.coords.longitude.toFixed(5), u = 'https://maps.google.com/?q=' + a + ',' + o; L.hidden = false; L.textContent = ''; L.append(h('p', {}, ['Bacakan ke petugas 119: lintang ', h('b', { text: a.replace('.', ',') }), ', bujur ', h('b', { text: o.replace('.', ',') }), '. Sebutkan juga patokan yang mudah dilihat, misalnya masjid atau sekolah.']), h('div', { class: 'pk-a' }, [h('a', { class: 'btn btn-ghost', href: u, target: '_blank', rel: 'noopener noreferrer', text: 'Lihat di peta' }), h('button', { type: 'button', class: 'btn btn-ghost', text: 'Kirim lokasinya', onclick: function () { var t = 'Butuh bantuan di sini: ' + u; if (navigator.share) navigator.share({ text: t }).catch(function () { /* batal */ }); else A.copy(t); } })])); }, function (e) { A.busy(b, false); A.toast(e.code === 1 ? 'Izinkan akses lokasi di browser, lalu coba lagi.' : 'Lokasinya belum terbaca. Coba di tempat terbuka.'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }); });
    // ---------- lembar cetak ----------
    function nmInst() { return q('#pk-inst').value.trim(); }
    q('[data-cetak]').addEventListener('click', async function () { var b = this; A.busy(b, true, 'Membuat…'); try { A.save(await A.GA.pdf([await P.lembar(K, nmInst())], K.n), 'p3k-' + K.id + '.pdf'); } catch (e) { console.error(e); A.toast('Lembarnya gagal dibuat. Coba lagi.'); } A.busy(b, false); });
    q('[data-semua]').addEventListener('click', async function () { var b = this; A.busy(b, true, 'Membuat 22 lembar…'); try { var H = []; for (var i = 0; i < P.K.length; i++) H.push(await P.lembar(P.K[i], nmInst())); A.save(await A.GA.pdf(H, 'Pertolongan pertama'), 'pertolongan-pertama-22-lembar.pdf'); } catch (e) { console.error(e); A.toast('Lembarnya gagal dibuat. Coba lagi.'); } A.busy(b, false); });
    // ---------- isi kotak P3K ----------
    var jm = q('#pk-orang'); function kotak() { var x = Math.max(1, Math.min(100000, parseInt(jm.value, 10) || 1)), t = P.butuh(x), i = 'ABC'.indexOf(t.jenis) + 1; q('[data-butuh]').innerHTML = '<b>' + A.num(t.kotak) + ' kotak ' + t.jenis + '</b>' + (t.lain ? '<span>' + esc(t.lain) + '</span>' : ''); q('[data-petugas]').textContent = (t.rendah ? 'Petugas P3K terlatih: paling sedikit ' + A.num(t.rendah) + ' orang' + (t.tinggi === t.rendah ? '' : ', atau ' + A.num(t.tinggi) + ' orang kalau pekerjaannya berbahaya') + '.' : 'Petugas P3K terlatih diwajibkan mulai 25 pekerja, atau untuk pekerjaan berbahaya.'); A.$$('[data-jml]', root).forEach(function (e, a) { e.textContent = P.ISI[a][i]; }); q('[data-jenis]').textContent = 'Isi kotak ' + t.jenis; return t; }
    jm.addEventListener('input', kotak); kotak(); q('[data-kartu-isi]').addEventListener('click', async function () { var b = this; A.busy(b, true, 'Membuat…'); try { A.save(await A.GA.pdf(P.kartu(kotak().jenis, nmInst()), 'Kartu isi kotak P3K'), 'kartu-isi-kotak-p3k.pdf'); } catch (e) { console.error(e); A.toast('Kartunya gagal dibuat. Coba lagi.'); } A.busy(b, false); });
    if (P.satu(location.hash.slice(1))) buka(location.hash.slice(1)); w.addEventListener('popstate', function () { var i = location.hash.slice(1); if (P.satu(i)) { if (!K || K.id !== i) buka(i); } else if (K) tutup('riwayat'); }); w.addEventListener('pagehide', function () { B.diam(); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
