/* Alatku: isi permainan kumpul (siapa mata-mata, tebak di dahi, aku belum pernah, pilih mana, siapa paling). Tulisan sendiri. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, K = A.KUMPUL = {};
  function p(s) { return s.trim().split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function k(s) { return s.trim().split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
  // pasangan kata mirip untuk siapa mata-mata
  K.PASANG = {
    'Makanan': 'nasi goreng|mi goreng, bakso|soto, sate|ayam bakar, rendang|gulai, tempe|tahu, donat|roti, martabak|terang bulan, pempek|siomay, gado-gado|pecel, bubur ayam|nasi uduk, es krim|puding, cokelat|permen, piza|burger, telur dadar|telur ceplok, sambal|saus tomat, keju|mentega, lontong|ketupat, pisang goreng|ubi goreng, mi instan|bihun, opor|kari, rawon|sop buntut, keripik|kerupuk, madu|gula, onde-onde|klepon, lemper|arem-arem, risoles|pastel, seblak|mi ayam, nasi padang|nasi kotak',
    'Minuman dan buah': 'kopi|teh, susu|yoghurt, es kelapa|es jeruk, jus mangga|jus alpukat, wedang jahe|teh hangat, cendol|es campur, sirop|soda, apel|pir, mangga|pepaya, durian|nangka, rambutan|lengkeng, semangka|melon, jeruk|lemon, salak|manggis, anggur|stroberi, nanas|belimbing, jambu biji|jambu air, pisang|ubi',
    'Hewan': 'kucing|anjing, ayam|bebek, kuda|keledai, sapi|kerbau, kambing|domba, harimau|singa, buaya|komodo, katak|kadal, lebah|tawon, kupu-kupu|capung, semut|rayap, nyamuk|lalat, paus|hiu, lumba-lumba|anjing laut, burung hantu|elang, kelinci|hamster, monyet|orang utan, gajah|badak, ular|belut, cicak|tokek, kepiting|udang, kura-kura|siput, lele|ikan mas, kunang-kunang|laron, zebra|jerapah, merak|cendrawasih',
    'Tempat': 'pantai|kolam renang, sekolah|tempat les, pasar|supermarket, bioskop|panggung konser, rumah sakit|puskesmas, bandara|stasiun, masjid|musala, hotel|rumah kos, perpustakaan|toko buku, kantor polisi|pos satpam, gunung|bukit, taman|kebun binatang, restoran|warung, kafe|warung kopi, sawah|kebun, terminal|halte, museum|candi, salon|tukang cukur, apotek|klinik, stadion|lapangan desa, dapur|kamar mandi, lift|eskalator, jembatan|terowongan, sungai|danau, hutan|taman kota, balai desa|kelurahan',
    'Benda': 'kipas angin|AC, payung|jas hujan, pulpen|pensil, sepatu|sandal, sapu|kemoceng, kasur|sofa, jam dinding|jam tangan, cermin|kaca jendela, gunting|pisau, ember|gayung, sikat gigi|sisir, bantal|guling, kursi|bangku, lampu|lilin, dompet|tas, helm|topi, selimut|sarung, gelas|cangkir, sendok|garpu, piring|mangkuk, kompor|penanak nasi, televisi|laptop, kunci|gembok, korek api|senter, sabun|sampo, handuk|tisu, koper|ransel, remot|tetikus, setrika|pengering rambut, bola|balon, buku tulis|buku gambar, kacamata|teropong',
    'Kendaraan dan pekerjaan': 'sepeda|motor, mobil|truk, kereta api|bus, pesawat|helikopter, perahu|kapal, becak|delman, ojek|taksi, ambulans|mobil pemadam, skuter|papan seluncur, balon udara|parasut, dokter|perawat, guru|dosen, polisi|tentara, pilot|sopir bus, koki|pelayan, petani|nelayan, penyanyi|pemain film, hakim|pengacara, kasir|teller bank, arsitek|tukang bangunan, montir|tukang las, penulis|wartawan, badut|pesulap, penjahit|tukang sepatu, fotografer|pelukis, kurir|tukang pos, model|pramugari, presiden|raja',
    'Kegiatan dan acara': 'berenang|menyelam, memancing|berkemah, memasak|membuat kue, menyapu|mengepel, menari|senam, bernyanyi|membaca puisi, membaca|menulis, lari|jalan cepat, ulang tahun|pernikahan, ujian|ulangan harian, mudik|liburan, arisan|reuni, gotong royong|piket, sepak bola|futsal, bulu tangkis|tenis, voli|basket, catur|ludo, layang-layang|kelereng, begadang|bangun pagi, upacara bendera|baris-berbaris, tahun baru|malam takbiran, wisuda|perpisahan sekolah, rapat|kerja kelompok, belanja|cuci mata, petak umpet|kejar-kejaran, karaoke|konser',
    'Alam dan perasaan': 'matahari|bulan, hujan|embun, pelangi|senja, gempa|banjir, petir|kembang api, pasir|tanah, es batu|salju, angin|badai, api|asap, bintang|planet, pohon|bunga, mimpi|khayalan, rindu|sayang, marah|kecewa, rahasia|janji, hadiah|kejutan, foto|video, lagu|puisi, komik|novel, film|sinetron, uang|emas, sekolah|kuliah, robot|boneka, kakek|nenek, sahabat|saudara, lapar|haus, malu|gugup, tertawa|tersenyum'
  };
  // kata untuk tebak di dahi
  K.DAHI = {
    'Hewan': k('kucing, anjing, ayam, bebek, kuda, sapi, kerbau, kambing, harimau, singa, gajah, badak, jerapah, zebra, monyet, orang utan, buaya, komodo, ular, kadal, katak, kura-kura, kelinci, tikus, tupai, kelelawar, burung hantu, elang, merak, angsa, pinguin, burung beo, nyamuk, lalat, semut, lebah, kupu-kupu, capung, laba-laba, kecoak, cacing, siput, kepiting, udang, cumi-cumi, gurita, hiu, paus, lumba-lumba, ikan mas, lele, belut, kuda laut, bintang laut, beruang, panda, serigala, rubah, unta, kanguru, koala, landak, trenggiling, cicak, tokek'),
    'Makanan dan minuman': k('nasi goreng, rendang, sate, bakso, soto, gado-gado, pecel, rawon, opor ayam, gudeg, pempek, siomay, martabak, terang bulan, seblak, cilok, cireng, batagor, tahu bulat, tempe mendoan, pisang goreng, klepon, onde-onde, lemper, nagasari, kue lapis, serabi, kerak telor, ketoprak, lontong sayur, ketupat, bubur ayam, mi ayam, mi instan, ayam geprek, sambal, kerupuk, keripik singkong, dodol, rujak, asinan, es campur, es cendol, es teler, es kelapa muda, kopi, teh manis, wedang jahe, jamu, susu, jus alpukat, cokelat, donat, roti bakar, telur dadar, sayur asem, sop buntut, ikan bakar, papeda, coto makassar'),
    'Benda di rumah': k('kasur, bantal, guling, selimut, lemari, meja, kursi, sofa, televisi, kulkas, kompor, panci, wajan, sendok, garpu, piring, gelas, mangkuk, sapu, kain pel, ember, gayung, handuk, sikat gigi, sabun, sampo, cermin, sisir, setrika, mesin cuci, kipas angin, lampu, senter, kunci, gembok, gunting, jarum jahit, payung, jam dinding, kalender, foto keluarga, vas bunga, karpet, gorden, tangga, palu, obeng, paku, korek api, lilin, termos, talenan, ulekan, saringan, tempat sampah, keset, sandal jepit, rak sepatu, stopkontak, remot televisi'),
    'Pekerjaan': k('dokter, perawat, guru, polisi, tentara, pilot, pramugari, masinis, sopir, nelayan, petani, koki, pelayan, kasir, penjahit, tukang cukur, montir, tukang bangunan, arsitek, insinyur, hakim, pengacara, wartawan, penyiar radio, penyanyi, pemain film, pelukis, fotografer, penari, pesulap, badut, atlet, wasit, pelatih, pemadam kebakaran, satpam, kurir, tukang pos, tukang parkir, tukang sayur, tukang bakso, peternak, apoteker, bidan, dokter gigi, ilmuwan, astronaut, programmer, presiden, bupati, lurah, pustakawan, penulis, penerjemah, pemandu wisata, detektif'),
    'Peragakan tanpa suara': k('menggosok gigi, mandi, menyetrika, menyapu, mengepel, mencuci piring, memasak, menggoreng telur, makan bakso panas, minum es, mengupas pisang, memotong bawang, menangis, tertawa terbahak-bahak, bersin, batuk, menguap, mengantuk di kelas, tidur mendengkur, berenang, bersepeda, naik motor, menyetir mobil, memancing, bermain gitar, memukul drum, bermain biola, bernyanyi di kamar mandi, menari, senam, angkat beban, lompat tali, bermain bulu tangkis, menendang bola, memanah, tinju, mendaki gunung, memanjat pohon, dikejar anjing, melihat hantu, kehujanan, kepedasan, kebelet, kepeleset, mencari sinyal, swafoto, menelepon, mengetik, memakai lensa kontak, memasang tenda, menjahit, menggendong bayi, menyuapi anak, menunggu bus, berdesakan di kereta, membuka pintu yang macet, memberi hormat bendera, menjadi robot, menjadi kucing, menjadi penyiar berita'),
    'Tempat': k('sekolah, rumah sakit, pasar, masjid, gereja, pura, bandara, stasiun, terminal, pelabuhan, pantai, gunung, sawah, hutan, sungai, danau, air terjun, kebun binatang, taman bermain, kolam renang, stadion, bioskop, museum, perpustakaan, kantor pos, bank, kantor polisi, pom bensin, bengkel, warung kopi, restoran, hotel, supermarket, toko buku, apotek, salon, tempat cuci motor, lapangan upacara, kantin, laboratorium, ruang tamu, dapur, kamar mandi, garasi, loteng, jembatan, jalan tol, lampu merah, pos ronda, balai desa, candi, istana, gua, pulau, kutub utara, padang pasir, luar angkasa'),
    'Olahraga dan permainan': k('sepak bola, futsal, bulu tangkis, voli, basket, tenis meja, tenis, renang, lari, balap sepeda, pencak silat, karate, tinju, panahan, angkat besi, senam lantai, panjat tebing, selancar, dayung, golf, biliar, catur, ludo, ular tangga, congklak, bekel, petak umpet, lompat tali, gobak sodor, engklek, kelereng, layang-layang, gasing, egrang, balap karung, tarik tambang, panjat pinang, lomba makan kerupuk, balap bakiak, memindahkan kelereng dengan sendok, teka-teki silang, main kartu, domino, puzzle, main boneka, main masak-masakan, yoyo, monopoli, senam pagi, jalan sehat'),
    'Buah dan sayur': k('apel, jeruk, mangga, pisang, pepaya, semangka, melon, durian, rambutan, manggis, salak, nangka, nanas, anggur, stroberi, alpukat, jambu biji, jambu air, belimbing, sawo, sirsak, kelapa, buah naga, kedondong, duku, lengkeng, markisa, lemon, wortel, bayam, kangkung, kol, brokoli, terong, tomat, mentimun, buncis, kacang panjang, labu, jagung, singkong, ubi jalar, kentang, cabai, bawang merah, bawang putih, jahe, kunyit, serai, pare, petai, jengkol, tauge, sawi, daun singkong, jamur'),
    'Indonesia': k('Borobudur, Monas, Danau Toba, Raja Ampat, Gunung Bromo, Pulau Komodo, Malioboro, Jembatan Ampera, Jam Gadang, Tanah Lot, Prambanan, Gunung Rinjani, Pasar Terapung, Kepulauan Seribu, Bunaken, Kawah Ijen, Garuda Pancasila, bendera merah putih, Indonesia Raya, batik, keris, wayang kulit, gamelan, angklung, sasando, ondel-ondel, reog Ponorogo, tari Saman, tari Kecak, tari Piring, rumah gadang, rumah panjang, honai, tongkonan, Soekarno, R.A. Kartini, Diponegoro, Cut Nyak Dien, Pattimura, Ki Hajar Dewantara, B.J. Habibie, Jenderal Sudirman, Jakarta, Surabaya, Bandung, Medan, Makassar, Banjarmasin, Pontianak, Jayapura, Denpasar, Yogyakarta, Palembang, Padang, Aceh, Papua'),
    'Sekolah': k('papan tulis, spidol, penghapus, penggaris, pensil, pulpen, buku tulis, tas sekolah, seragam, dasi, topi upacara, sepatu hitam, rapor, ujian, ulangan mendadak, pekerjaan rumah, piket kelas, ketua kelas, kepala sekolah, guru matematika, guru olahraga, kantin, perpustakaan, laboratorium, lapangan, upacara bendera, bel masuk, jam istirahat, terlambat, remedial, menyontek, mengantuk, kerja kelompok, presentasi, pramuka, study tour, wisuda, seragam batik, kalkulator, jangka, peta, globe, mikroskop, kamus, puisi, pidato, cerdas cermat, matematika, bahasa Inggris, biologi, sejarah, olahraga')
  };
  // aku belum pernah
  K.PERNAH = {
    'Santai': p(`
ketiduran di angkutan umum sampai kelewatan
salah masuk kamar mandi
pura-pura menelepon supaya tidak disapa
tersesat padahal sudah memakai peta
mengirim pesan ke orang yang salah
tertawa di saat yang tidak tepat
memakai baju terbalik seharian tanpa sadar
menjawab salam dari televisi
berbicara dengan hewan peliharaan seperti orang
menangis karena film kartun
memotong rambut sendiri lalu menyesal
menghabiskan satu seri film dalam sehari
berpura-pura mengerti padahal tidak
lupa nama orang yang baru saja berkenalan
melambaikan tangan ke orang yang ternyata tidak menyapaku
bangun tidur dan mengira sudah terlambat padahal hari libur
menyimpan makanan supaya tidak diminta orang lain
makan makanan yang jatuh kurang dari lima detik
bernyanyi keras lalu ketahuan orang
mencari kacamata atau HP yang ternyata sedang dipegang`),
    'Makanan': p(`
makan durian sampai mabuk
memesan pedas level tertinggi dan menyesal
memasak mi instan tengah malam
menggosongkan nasi atau air
makan tiga porsi dalam sekali duduk
minum kopi lalu tidak bisa tidur semalaman
makan jengkol atau petai
mencampur dua makanan yang aneh dan ternyata enak
mengambil makanan teman tanpa bilang
membeli makanan hanya karena videonya ramai
salah memasukkan garam dan gula
makan sambil berdiri karena terburu-buru
menghabiskan camilan sebelum filmnya mulai
puasa dan tidak sengaja minum
makan di warung lalu lupa membawa uang`),
    'Sekolah': p(`
mendapat nilai nol
tertidur di kelas
lupa mengerjakan tugas dan mengerjakannya di sekolah
dihukum berdiri di depan kelas
memakai seragam yang salah hari
salah memanggil guru dengan sebutan mama atau ibu
menjadi ketua kelas
pura-pura sakit supaya tidak ikut olahraga
meminjam pulpen dan tidak mengembalikannya
masuk ke kelas yang salah
belajar sistem kebut semalam
tertawa saat upacara
mendapat hadiah lomba di sekolah
kehilangan rapor atau ijazah
menulis surat atau pesan rahasia di kelas`),
    'Teman dan keluarga': p(`
berpura-pura suka hadiah yang diberikan orang
bertengkar dengan saudara karena remot televisi
menyembunyikan barang saudara
pulang lebih malam dari janji
menghilangkan barang pinjaman
keceplosan membocorkan rahasia
menangis karena bertengkar dengan sahabat
mengerjai teman pada hari ulang tahunnya
diam-diam membaca buku harian orang lain
menyalahkan adik atau kakak atas kesalahanku
lupa ulang tahun orang dekat
memberi nama lucu untuk kontak di HP
tidak membalas pesan lebih dari seminggu
menginap di rumah teman tanpa membawa baju
berjanji datang lalu membatalkan di menit terakhir`),
    'Perjalanan dan alam': p(`
naik pesawat
mendaki gunung sampai puncak
naik kapal lebih dari sehari
melihat matahari terbit di pantai
berkemah di luar rumah
ketinggalan kereta, bus, atau pesawat
mabuk perjalanan
mandi di sungai
naik kuda
memegang ular
dikejar anjing atau angsa
digigit atau dicakar kucing
jatuh dari sepeda atau motor
kehabisan bensin di jalan
pergi ke luar pulau`),
    'Dunia maya': p(`
menghapus unggahan karena sedikit yang suka
tidak sengaja menyukai foto lama orang
berswafoto lebih dari dua puluh kali untuk satu unggahan
ikut membuat video tarian
hampir tertipu lewat pesan
membeli barang yang ternyata berbeda dari fotonya
bermain gim sampai pagi
lupa kata sandi sendiri
keluar dari grup diam-diam
salah mengirim stiker ke grup keluarga atau kantor
menonton video pendek lebih dari dua jam tanpa sadar
belanja karena diskon padahal tidak butuh
memakai foto profil yang bukan diriku
membaca pesan lalu lupa membalas
menelepon tidak sengaja lalu buru-buru mematikan`),
    'Kerja': p(`
tidur saat rapat daring
datang rapat pada hari yang salah
lupa mematikan atau menyalakan mikrofon
mengirim berkas yang salah ke atasan
pura-pura sibuk saat atasan lewat
kehilangan pekerjaan karena berkas tidak tersimpan
mengerjakan tugas di hari libur
tersesat di kantor sendiri
makan siang di meja sambil bekerja
menghabiskan gaji sebelum tanggal lima belas`)
  };
  // pilih mana: A|B
  K.PILIH = {
    'Santai': p(`
Libur di pantai|Libur di gunung
Bangun pagi setiap hari|Begadang setiap malam
Hujan sepanjang tahun|Panas sepanjang tahun
Tidak ada musik selamanya|Tidak ada film selamanya
Rumah besar jauh dari kota|Kamar kecil di tengah kota
Memelihara kucing|Memelihara anjing
Membaca pikiran orang|Bisa menghilang
Terbang|Berbicara dengan hewan
Pergi ke masa lalu|Pergi ke masa depan
Menjadi terkenal|Menjadi kaya tetapi tidak dikenal
Hidup tanpa HP sebulan|Hidup tanpa teman sebulan
Selalu terlambat sepuluh menit|Selalu datang dua jam terlalu cepat
Berjalan kaki ke mana-mana|Naik bus ke mana-mana
Menonton di bioskop|Menonton di rumah
Pesta besar|Kumpul berlima
Punya mesin pembuat makanan|Punya mesin pembersih rumah
Tidur sepuluh jam|Liburan sehari penuh
Menjadi yang paling lucu|Menjadi yang paling pintar
Membaca bukunya|Menonton filmnya
Tahu tanggal semua kejadian penting|Tahu cara mengatasi semua masalah`),
    'Makanan': p(`
Bakso|Mi ayam
Nasi goreng|Mi goreng
Sambal setiap makan|Tidak pernah makan sambal lagi
Manis seumur hidup|Asin seumur hidup
Bubur diaduk|Bubur tidak diaduk
Durian|Mangga
Kopi|Teh
Rendang setiap hari|Sate setiap hari
Kerupuk tanpa nasi|Nasi tanpa kerupuk
Es krim saat hujan|Sop panas saat siang bolong
Gorengan hangat|Kue manis
Makan gratis di warung favorit selamanya|Makan gratis di seratus restoran sekali saja
Tidak makan nasi setahun|Tidak makan mi setahun
Memasak sendiri selamanya|Membeli makanan selamanya
Martabak telur|Terang bulan`),
    'Sulit': p(`
Selalu jujur|Selalu menyenangkan orang lain
Mengulang masa SMP|Langsung menjadi umur 50 tahun
Kehilangan semua foto|Kehilangan semua nomor kontak
Menjadi ketua|Menjadi anggota paling sibuk
Tahu kapan semua rahasia terbongkar|Tidak pernah tahu ada rahasia
Gaji besar dengan waktu kerja panjang|Gaji cukup dengan banyak waktu luang
Punya satu sahabat sejati|Punya seratus teman biasa
Tidak bisa berbohong|Tidak bisa menolak permintaan
Lupa nama semua orang|Semua orang lupa namamu
Pekerjaan yang disukai dengan gaji kecil|Pekerjaan yang membosankan dengan gaji besar
Bicara di depan seribu orang|Bernyanyi di depan lima puluh orang
Bisa semua bahasa|Bisa semua alat musik
Hidup tanpa cermin|Hidup tanpa jam
Mengulang satu hari terbaik|Menghapus satu hari terburuk
Menolong satu orang terdekat|Menolong sepuluh orang yang tidak dikenal`),
    'Aneh dan lucu': p(`
Tangan sepanjang kaki|Kaki sepanjang tangan
Berbicara sambil bernyanyi|Berjalan sambil menari
Bersin setiap lima menit|Cegukan setiap sepuluh menit
Rambut hijau|Alis merah muda
Tertawa saat sedih|Menangis saat senang
Memakai sepatu badut ke kantor|Memakai kostum ayam ke pasar
Mandi air es|Minum kopi asin
Punya ekor kucing|Punya telinga kelinci
Kentut berbunyi klakson|Bersin berbunyi terompet
Hanya boleh berbisik|Hanya boleh berteriak
Dikejar seekor angsa besar|Dikejar sepuluh angsa kecil
Selalu memakai jas hujan|Selalu memakai kacamata renang
Tidur di atas pohon|Tidur di bawah meja
Hidung merah setiap berbohong|Telinga bergerak setiap lapar
Semua makananmu berwarna biru|Semua minumanmu terasa seperti sayur asem`),
    'Sekolah dan kerja': p(`
Libur tambahan setiap Rabu|Pulang lebih awal setiap hari
Kerja kelompok|Kerja sendiri
Ujian lisan|Ujian tertulis
Matematika seharian|Olahraga seharian
Duduk paling depan|Duduk paling belakang
Presentasi pertama|Presentasi terakhir
Kerja dari rumah|Kerja di kantor dengan teman seru
Atasan galak tetapi adil|Atasan baik tetapi pelupa
Rapat singkat setiap hari|Rapat panjang sebulan sekali
Seragam setiap hari|Baju bebas setiap hari
Mengajar|Diajar
Tugas banyak tanpa ujian|Ujian banyak tanpa tugas
Mulai pukul lima pagi|Selesai pukul sepuluh malam
Uang lembur|Hari libur pengganti
Mencatat di buku|Memotret papan tulis`),
    'Akhir tahun': p(`
Kembang api|Bakar jagung
Menyambut tahun baru di rumah|Menyambut tahun baru di keramaian
Mengulang tahun ini|Langsung meloncat ke dua tahun lagi
Menabung lebih banyak|Jalan-jalan lebih banyak
Resolusi satu yang berhasil|Resolusi sepuluh yang setengah jalan
Tidur sebelum tengah malam|Tidak tidur sampai pagi
Kumpul keluarga|Kumpul teman
Belajar keterampilan baru|Memperbaiki yang sudah bisa
Karaoke sampai serak|Main kartu sampai pagi
Tahun depan penuh kejutan|Tahun depan sesuai rencana`)
  };
  // siapa yang paling ...
  K.PALING = {
    'Teman': p(`
sering terlambat
sering mentraktir
mudah tertawa
susah dibangunkan
lama membalas pesan
jago menyimpan rahasia
mungkin tersesat di mal
cocok menjadi pelawak
cocok menjadi pembawa acara
mungkin terkenal lebih dulu
sering lupa membawa barang
bisa diajak pergi mendadak
suka berfoto
berani mencoba makanan aneh
sering kehabisan kuota atau baterai
cocok dimintai nasihat
mungkin menangis saat menonton film
banyak ceritanya
pelit camilan
bisa membuat suasana ramai
mungkin tinggal di luar negeri
rajin menabung
suka berubah pikiran
mungkin menjadi orang kaya
cepat akrab dengan orang baru`),
    'Keluarga': p(`
lama di kamar mandi
sering mencari remot televisi
pintar memasak
paling dulu tertidur saat menonton
sering memutar lagu yang sama
suka bercerita masa lalu
sering mematikan lampu yang lupa dimatikan
banyak makan saat Lebaran
pandai menawar di pasar
cerewet soal kebersihan
sering kehilangan kacamata atau kunci
suka memberi nasihat panjang
sering ketiduran di sofa
jago memperbaiki barang
takut kecoak
suka menyimpan kantong plastik
paling sabar
paling sering difoto
suka membeli oleh-oleh
paling cepat bangun`),
    'Kelas': p(`
sering ditunjuk guru
rapi catatannya
sering meminjam pulpen
cepat selesai mengerjakan soal
sering izin ke toilet
paling ramai di belakang
cocok menjadi kepala sekolah
paling hafal jadwal pelajaran
mungkin menjadi guru
sering lapar sebelum istirahat
jago menggambar
paling rajin piket
pandai membuat alasan
suaranya paling keras
paling sering memakai jaket di kelas
mungkin menjadi atlet
suka menolong teman
paling kreatif mengerjakan tugas
sering salah hari
paling semangat saat olahraga`),
    'Kantor': p(`
sering menemukan jalan keluar
paling dulu tahu kabar terbaru
sering kopinya habis
paling rapi mejanya
paling banyak camilan di laci
sering bilang sebentar lagi
paling jago membuat paparan
paling tepat waktu
sering ditanya soal komputer
paling cepat pulang
cocok menjadi atasan
paling lucu di grup
sering salah kirim pesan
paling rajin olahraga
paling sering mengusulkan makan bersama
paling tenang saat genting
suka mengingatkan tenggat
paling pandai memotret acara
sering kehilangan tutup botol minum
paling siap diajak dinas luar`),
    'Akhir tahun': p(`
resolusinya paling banyak
resolusinya paling cepat dilupakan
paling banyak berubah tahun ini
paling sering jalan-jalan tahun ini
paling banyak kejutan tahun ini
paling mungkin tertidur sebelum tengah malam
paling keras berteriak saat hitung mundur
paling banyak foto malam ini
paling banyak makan jagung bakar
paling mungkin mewujudkan impiannya tahun depan`)
  };
  K.jumlah = function (o) { return Object.keys(o).reduce(function (a, x) { return a + (typeof o[x] === 'string' ? o[x].split(',').length : o[x].length); }, 0); };
})(typeof window !== 'undefined' ? window : globalThis);
