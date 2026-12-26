/* Alatku: isi kartu truth or dare dan kartu obrolan. Tulisan sendiri. */
window.Alatku.KARTU = (function () {
  'use strict';
  function p(s) { return s.trim().split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  return {
    tod: {
      teman: ['Nongkrong', p(`
Siapa di sini yang paling dulu kamu telepon kalau mobil atau motormu mogok tengah malam?
Kebohongan kecil apa yang pernah kamu katakan ke salah satu dari kami?
Apa hal paling memalukan yang pernah kamu lakukan di depan orang banyak?
Lagu apa yang diam-diam kamu suka tapi malu mengakuinya?
Siapa di sini yang menurutmu paling cocok jadi pelawak?
Apa pesan terakhir yang kamu hapus sebelum terkirim?
Barang apa yang kamu pinjam dari teman dan belum dikembalikan?
Apa alasan paling aneh yang pernah kamu pakai supaya bisa pulang duluan?
Kalau boleh bertukar hidup dengan salah satu orang di sini selama sehari, siapa?
Apa kebiasaan jelekmu yang belum diketahui teman-temanmu?
Siapa artis atau tokoh yang pertama kali kamu taksir?
Pernah pura-pura tidak melihat teman di tempat umum? Siapa dan kenapa?
Apa belanja paling sia-sia yang pernah kamu lakukan?
Apa hal yang kamu cari di internet hari ini?
Siapa di grup ini yang chatnya paling sering kamu biarkan lama?
Apa nama panggilan masa kecil yang tidak kamu suka?
Kapan terakhir kali kamu menangis, dan karena apa?
Apa bakat anehmu yang jarang ditunjukkan?
Apa hal yang kamu iri dari orang di sebelah kananmu?
Pernah menyalahkan orang lain untuk kesalahanmu? Ceritakan.
Kalau tidak ada yang akan tahu, aturan kecil apa yang ingin kamu langgar?
Apa makanan yang kamu bilang enak padahal tidak suka?
Berapa lama rekor terlamamu tidak mandi?
Apa rahasia yang akhirnya ingin kamu ceritakan malam ini?`), p(`
Bicara dengan logat daerah lain sampai giliranmu berikutnya.
Kirim stiker paling aneh di HP-mu ke grup keluarga.
Tirukan gaya bicara salah satu orang di sini sampai yang lain bisa menebak.
Joget 20 detik tanpa musik.
Puji setiap orang di sini, satu kalimat untuk satu orang.
Berpose seperti patung sampai giliran berikutnya selesai.
Baca pesan terakhir yang kamu terima dengan gaya pembaca berita.
Buat pantun dadakan tentang orang di sebelah kirimu.
Jual sandalmu ke kami selama 30 detik seperti penjual siaran langsung.
Ganti foto profilmu dengan foto pilihan teman-teman selama satu jam.
Nyanyikan nama semua orang di sini memakai nada lagu ulang tahun.
Ceritakan harimu hanya dengan gerakan, tanpa suara.
Tunjukkan foto kelima di galerimu dan ceritakan kisahnya.
Tahan tawa selama satu menit sementara yang lain berusaha membuatmu tertawa.
Tulis namamu dengan siku di udara, yang lain menilai kerapiannya.
Ambilkan minum untuk semua orang di sini.
Ucapkan alfabet dari Z ke A secepat mungkin.
Biarkan orang di sebelahmu menata rambutmu.
Lakukan 10 lompatan bintang sambil menyebutkan nama buah.
Bicara berbisik sampai giliranmu berikutnya.
Telepon satu teman yang tidak ada di sini dan bilang kamu kangen.
Tirukan suara tiga hewan, yang lain menebaknya.
Berjalan seperti model dari ujung ke ujung ruangan.
Buat rap empat baris tentang makanan terakhir yang kamu makan.`)],
      kelas: ['Sekolah dan kuliah', p(`
Pelajaran apa yang paling kamu hindari dan kenapa?
Alasan paling kreatif apa yang pernah kamu pakai saat lupa mengerjakan PR?
Siapa guru atau dosen yang paling berkesan buatmu?
Pernah salah masuk kelas? Ceritakan.
Berapa nilai terendah yang pernah kamu dapat, dan di pelajaran apa?
Siapa di kelas ini yang paling rajin menurutmu?
Pernah tertidur di kelas? Apa yang terjadi setelah itu?
Kalau jadi kepala sekolah sehari, aturan apa yang kamu ubah?
Tugas kelompok paling kacau yang pernah kamu ikuti seperti apa?
Siapa teman yang paling sering kamu pinjami catatan?
Apa cita-citamu waktu SD?
Jajanan kantin apa yang paling kamu rindukan?
Kapan terakhir kali kamu terlambat, dan apa penyebabnya?
Apa hal yang ingin kamu sampaikan ke teman sebangkumu?
Kegiatan sekolah apa yang diam-diam kamu nikmati?
Apa julukanmu di kelas?
Kalau bisa mengulang satu ujian, ujian apa?
Apa hal paling nekat yang pernah kamu lakukan di sekolah?
Siapa yang pertama kali kamu ajak bicara di kelas ini?
Pelajaran apa yang menurutmu seharusnya ada tapi belum diajarkan?
Pernah menangis di sekolah? Karena apa?
Apa kebiasaan belajarmu yang aneh?
Hal apa yang membuatmu gugup saat presentasi?
Kalau kelas ini jadi film, judulnya apa?`), p(`
Jelaskan materi terakhir yang kamu pelajari dalam 20 detik.
Presentasikan sebuah pensil seolah itu penemuan terbesar abad ini.
Sebutkan lima nama ibu kota provinsi dalam 10 detik.
Tirukan gaya guru membuka kelas, tanpa menyebut nama.
Hafalkan nomor absen lima temanmu dan sebutkan.
Tulis namamu dengan tangan yang tidak biasa kamu pakai.
Pimpin senam ringan selama 30 detik.
Buat jembatan keledai untuk menghafal warna pelangi.
Berdiri di depan dan beri motivasi satu kelas selama 20 detik.
Sebutkan perkalian 7 sampai 70 tanpa berhenti.
Gambar wajah teman sebangkumu dalam 30 detik.
Nyanyikan satu baris lagu daerah.
Baca satu paragraf buku pelajaran dengan gaya komentator bola.
Ucapkan terima kasih ke satu teman dengan menyebut alasannya.
Buat yel-yel kelas dalam satu menit bersama dua temanmu.
Peragakan sebuah kata kerja, yang lain menebak.
Seimbangkan buku di kepala sambil berjalan lima langkah.
Sebutkan tujuh benda di ruangan ini yang berawalan huruf B.
Bacakan pantun nasihat.
Bereskan satu meja yang paling berantakan.
Tirukan suara bel sekolah.
Eja nama lengkapmu dari belakang.
Ceritakan lelucon. Kalau tidak ada yang tertawa, ceritakan satu lagi.
Beri tepuk tangan ke setiap orang yang kamu lewati menuju kursimu.`)],
      keluarga: ['Keluarga', p(`
Siapa di keluarga ini yang paling mirip denganmu?
Masakan siapa yang paling kamu rindukan?
Kenakalan masa kecil apa yang belum pernah kamu akui?
Siapa yang paling sering menghabiskan makanan di kulkas?
Barang apa yang pernah kamu pecahkan lalu kamu sembunyikan?
Apa nasihat orang tua yang ternyata benar?
Liburan keluarga mana yang paling kamu ingat?
Siapa yang paling susah dibangunkan pagi hari?
Apa hal yang paling kamu banggakan dari orang di sebelahmu?
Kalau rumah ini punya peraturan baru, kamu mau peraturan apa?
Lagu apa yang mengingatkanmu pada keluarga?
Apa hadiah terbaik yang pernah kamu terima dari keluarga?
Siapa yang paling pintar menawar harga?
Apa hal kecil yang membuatmu merasa disayang di rumah?
Pernah pura-pura tidur supaya tidak disuruh? Kapan?
Apa kebiasaan ayah atau ibu yang sekarang kamu tiru?
Tempat mana yang ingin kamu kunjungi bersama keluarga ini?
Siapa yang paling sering kehilangan kunci atau kacamata?
Apa cerita keluarga yang selalu diulang setiap kumpul?
Pekerjaan rumah apa yang paling kamu hindari?
Apa momen paling lucu saat Lebaran atau hari raya?
Kalau bisa makan malam dengan leluhurmu, apa yang ingin kamu tanyakan?
Apa hal yang ingin kamu minta maafkan ke seseorang di sini?
Apa doa atau harapanmu untuk keluarga ini tahun depan?`), p(`
Peluk orang yang paling tua di ruangan ini.
Tirukan gaya bicara salah satu anggota keluarga, yang lain menebak.
Pijat bahu orang di sebelahmu selama 30 detik.
Ceritakan satu kenangan lucu tentang orang di depanmu.
Nyanyikan lagu masa kecil bersama satu orang pilihanmu.
Rapikan bantal dan sandal di ruangan ini dalam satu menit.
Ambil foto bersama dengan gaya paling konyol.
Sebutkan tanggal ulang tahun semua orang di sini.
Tirukan gaya jalan kakek, nenek, atau paman.
Buatkan minum untuk orang di sebelah kananmu.
Bacakan doa atau ucapan syukur untuk keluarga ini.
Telepon satu kerabat yang jauh dan sapa selama satu menit.
Buat iklan 20 detik tentang masakan andalan rumah ini.
Berjoget dengan lagu favorit orang tuamu.
Sebutkan tiga hal yang kamu suka dari kakak, adik, atau anakmu.
Berbicara seperti robot sampai giliranmu berikutnya.
Mainkan suit dengan semua orang, yang kalah merapikan meja.
Peragakan cara ayah atau ibu marah, dengan sopan.
Gambar rumah ini dalam 30 detik.
Tukar tempat duduk dan tirukan pemilik kursi itu.
Ceritakan asal nama lengkapmu.
Tepuk tangan mengikuti irama yang dibuat orang di sebelahmu.
Tahan satu kaki selama 20 detik.
Kirim pesan sayang ke grup keluarga.`)],
      kantor: ['Kantor', p(`
Apa pekerjaan pertama yang pernah kamu jalani?
Siapa di sini yang paling sering membalas pesan kerja tengah malam?
Apa kesalahan kerja yang sekarang bisa kamu tertawakan?
Kalau rapat boleh dihapus satu, rapat apa?
Apa camilan yang selalu ada di lacimu?
Pernah salah kirim pesan ke grup kantor? Isinya apa?
Apa hal yang membuatmu betah bekerja di sini?
Siapa rekan yang paling kamu andalkan saat tenggat mepet?
Apa keahlianmu yang belum diketahui rekan kerja?
Berapa banyak surat elektronik yang belum kamu baca?
Apa alasanmu memilih pekerjaan ini?
Kapan terakhir kali kamu berpura-pura mengerti saat rapat?
Apa benda di meja kerjamu yang paling tidak berguna?
Kalau dapat cuti sebulan, kamu mau ke mana?
Siapa yang paling cepat menghilang saat jam pulang?
Apa istilah kantor yang paling sering kamu dengar dan membosankan?
Pernah mematikan kamera saat rapat daring karena apa?
Apa pujian terbaik yang pernah kamu terima di tempat kerja?
Lagu apa yang kamu putar saat lembur?
Apa kebiasaan pagimu sebelum mulai bekerja?
Kalau bertukar jabatan sehari, kamu mau jadi siapa?
Aplikasi apa yang paling sering kamu buka selain untuk kerja?
Apa saran untuk dirimu di hari pertama bekerja?
Apa hal kecil yang membuat harimu di kantor menyenangkan?`), p(`
Ucapkan terima kasih ke satu rekan dengan alasan yang jelas.
Presentasikan pulpen sebagai produk unggulan tahun ini dalam 30 detik.
Tirukan suara notifikasi yang paling sering kamu dengar.
Bacakan pesan kerja terakhirmu dengan nada sinetron.
Pimpin peregangan leher dan bahu selama satu menit.
Sebutkan lima nama rekan dari bagian lain.
Buat slogan baru untuk tim ini dalam 20 detik.
Berdiri dan beri sambutan 15 detik seolah baru menerima penghargaan.
Ceritakan lelucon yang aman untuk kantor.
Rapikan satu sudut meja sekarang juga.
Ambilkan air minum untuk tiga orang.
Peragakan pekerjaanmu tanpa suara, yang lain menebak tugasnya.
Tulis satu hal positif tentang orang di sebelah kananmu dan bacakan.
Buat pantun pembuka rapat.
Ketik kalimat pilihan rekanmu dengan mata tertutup.
Jelaskan pekerjaanmu seolah kepada anak TK.
Foto bersama dengan pose paling resmi.
Tawarkan bantuan ke satu rekan untuk satu tugas kecil minggu ini.
Sebutkan tiga target tim tanpa melihat catatan.
Tahan tawa selama 30 detik saat ditatap semua orang.
Tirukan gaya pembawa acara membuka seminar.
Beri nama baru untuk ruang rapat.
Tukar tempat duduk dengan orang pilihan tim.
Pimpin tepuk tangan semangat.`)],
      pasangan: ['Pasangan', p(`
Apa kesan pertamamu saat melihatku?
Kapan kamu sadar mulai suka?
Kebiasaanku apa yang diam-diam kamu suka?
Kebiasaanku apa yang ingin kamu ubah, kalau boleh jujur?
Momen kita yang mana yang paling sering kamu ingat?
Apa hal yang membuatmu merasa paling disayang?
Lagu apa yang mengingatkanmu padaku?
Apa hal yang belum pernah kamu ceritakan karena takut aku marah?
Kencan impianmu seperti apa?
Pernah cemburu pada siapa, dan kenapa?
Apa yang kamu pikirkan saat kita bertengkar terakhir kali?
Apa kelebihanku yang jarang kamu ucapkan?
Kalau kita pindah kota, kamu mau ke mana?
Apa hadiah dariku yang paling kamu suka?
Apa hal kecil yang kulakukan dan membuatmu tenang?
Siapa yang lebih dulu minta maaf di antara kita?
Apa mimpi lima tahunmu yang ada akunya?
Kapan terakhir kali kamu bangga padaku?
Apa kebiasaan keluargamu yang ingin kita teruskan?
Apa ketakutanmu tentang hubungan ini?
Makanan buatanku apa yang sebenarnya kurang enak?
Apa kebohongan kecil yang pernah kamu katakan padaku?
Kalau hari ini diulang, apa yang ingin kamu lakukan bersamaku?
Apa satu hal yang ingin kamu minta dariku minggu ini?`), p(`
Tatap mataku selama 30 detik tanpa tertawa.
Tulis tiga hal yang kamu suka dariku dan bacakan.
Nyanyikan satu lagu untukku.
Tirukan caraku berbicara di telepon.
Rekam pesan suara manis dan kirim sekarang.
Tunjukkan foto kita yang paling kamu suka.
Buatkan aku minuman favoritku.
Berdansa pelan denganku selama satu menit.
Ceritakan pertemuan pertama kita dari sudut pandangmu.
Pijat tanganku selama satu menit.
Buat puisi dua baris tentangku.
Pilihkan bajuku untuk besok.
Tebak tiga makanan favoritku.
Tirukan ekspresiku saat marah.
Rencanakan kencan dengan modal lima puluh ribu.
Sebutkan lima tanggal penting kita.
Gambar wajahku dalam 30 detik.
Ucapkan terima kasih untuk satu hal yang kulakukan minggu ini.
Peluk aku selama 20 detik.
Ceritakan lelucon sampai aku tertawa.
Jadikan foto kita sebagai layar kunci selama sehari.
Tulis pesan untuk dibaca kita tahun depan.
Jangan menyentuh HP sampai permainan selesai.
Suapi aku satu camilan.`)],
      anak: ['Anak-anak', p(`
Apa mimpi paling lucu yang pernah kamu alami?
Kalau punya kekuatan super, kamu mau apa?
Siapa teman terbaikmu dan kenapa?
Makanan apa yang tidak kamu suka?
Hewan apa yang ingin kamu pelihara?
Apa hal yang membuatmu takut?
Mainan apa yang paling kamu sayang?
Kalau jadi presiden sehari, kamu mau buat aturan apa?
Apa cita-citamu?
Kapan terakhir kali kamu membantu ayah atau ibu?
Tokoh kartun apa yang paling kamu suka?
Apa rahasia kecilmu yang lucu?
Kalau bisa terbang, kamu mau ke mana dulu?
Apa pelajaran favoritmu?
Siapa yang paling sering membuatmu tertawa?
Apa hal yang kamu sembunyikan di bawah bantal atau kasur?
Kalau punya seratus permen, kamu mau berbagi dengan siapa?
Apa kata pertama yang kamu ucapkan pagi ini?
Pernah menangis karena hal lucu? Apa itu?
Apa hadiah ulang tahun yang kamu inginkan?
Apa hal yang kamu bisa lakukan tapi orang dewasa tidak?
Kalau bertemu dinosaurus, kamu mau bilang apa?
Warna apa yang paling kamu suka dan kenapa?
Apa hal baik yang kamu lakukan hari ini?`), p(`
Lompat seperti katak lima kali.
Tirukan suara kucing, ayam, dan sapi.
Berjalan mundur sepuluh langkah pelan-pelan.
Berpose seperti pahlawan super.
Nyanyikan lagu favoritmu.
Berhitung dari 20 ke 1.
Sentuh hidung dengan lidah, atau coba saja.
Berdiri dengan satu kaki selama 10 detik.
Buat wajah paling lucu.
Berjoget seperti robot.
Sebutkan lima nama buah dengan cepat.
Peluk orang di sebelahmu.
Berjalan seperti penguin mengelilingi ruangan.
Gambar kucing dengan mata tertutup.
Ucapkan "ular melingkar di atas pagar" tiga kali dengan cepat.
Rapikan lima benda dalam satu menit.
Tepuk tangan sambil menyebut nama hari.
Tirukan gaya gurumu mengajar.
Berputar tiga kali lalu berdiri tegak.
Ceritakan dongeng dalam tiga kalimat.
Bisikkan sebuah kata ke temanmu, lalu ia memperagakannya.
Tersenyum tanpa berhenti selama 20 detik.
Sebutkan lima benda berwarna merah di sekitarmu.
Beri tos ke semua orang.`)]
    },
    obrol: {
      kenalan: ['Baru kenal', p(`
Apa hal menyenangkan yang terjadi padamu minggu ini?
Kalau akhir pekan kosong, kamu paling suka melakukan apa?
Makanan apa yang bisa kamu makan setiap hari?
Kota mana yang paling ingin kamu tinggali?
Apa keahlian yang sedang kamu pelajari?
Film atau buku apa yang paling sering kamu rekomendasikan?
Kamu tipe pagi atau tipe malam?
Apa pekerjaan impianmu waktu kecil?
Kalau dapat libur sebulan, kamu mau pergi ke mana?
Apa hal kecil yang selalu membuatmu tersenyum?
Lagu apa yang sedang sering kamu putar?
Apa cerita di balik namamu?
Kopi, teh, atau yang lain?
Apa hobi yang ingin kamu coba tapi belum sempat?
Siapa orang yang paling memengaruhi hidupmu?
Apa barang yang selalu ada di tasmu?
Kalau bisa jago dalam satu hal sejak besok, kamu pilih apa?
Tempat mana di kotamu yang wajib dikunjungi?
Apa kebiasaan unik keluargamu?
Apa pembelian terbaikmu di bawah seratus ribu?
Kamu lebih suka laut atau gunung?
Apa hal yang orang sering salah sangka tentangmu?
Kapan terakhir kali kamu mencoba hal baru?
Apa rutinitas yang membuat harimu terasa lengkap?`)],
      teman: ['Teman dekat', p(`
Hal apa yang paling kamu syukuri tahun ini?
Kapan kamu merasa paling bangga pada dirimu sendiri?
Apa keputusan tersulit yang pernah kamu ambil?
Apa yang sedang kamu khawatirkan akhir-akhir ini?
Hal apa yang ingin kamu maafkan dari masa lalu?
Apa arti teman yang baik menurutmu?
Kapan terakhir kali kamu merasa sangat tenang?
Pelajaran apa yang kamu dapat dengan cara yang berat?
Apa hal yang kamu harap lebih banyak orang tahu tentangmu?
Siapa yang ingin kamu ucapkan terima kasih tapi belum sempat?
Kalau bisa mengirim pesan ke dirimu lima tahun lalu, isinya apa?
Apa ketakutanmu yang jarang kamu ceritakan?
Apa yang membuatmu merasa dihargai?
Kebiasaan apa yang ingin kamu tinggalkan?
Seperti apa hari yang sempurna buatmu?
Apa hal yang dulu kamu kejar, tapi sekarang tidak lagi?
Bagaimana cara terbaik menghiburmu saat kamu sedih?
Apa kritik yang ternyata mengubahmu jadi lebih baik?
Apa hal yang kamu pura-pura tidak peduli, padahal peduli?
Kalau uang bukan masalah, kamu mau mengerjakan apa?
Apa kenangan kita yang paling kamu ingat?
Kapan kamu merasa paling sendirian, dan apa yang menolongmu?
Apa janji pada dirimu yang belum kamu tepati?
Apa yang ingin kamu dengar dari teman-temanmu malam ini?`)],
      pasangan: ['Pasangan', p(`
Apa yang membuatmu merasa aman bersamaku?
Bagaimana cara keluargamu menunjukkan sayang waktu kamu kecil?
Apa kebiasaan kita yang ingin kamu pertahankan sampai tua?
Apa hal yang paling sulit kamu minta dariku?
Menurutmu apa kekuatan terbesar hubungan kita?
Kapan kamu merasa paling dekat denganku?
Bagaimana sebaiknya kita bicara saat sama-sama marah?
Apa yang ingin kita ajarkan kalau punya anak, atau kepada anak kita?
Bagaimana kita sebaiknya mengatur uang bersama?
Apa mimpi yang kamu tunda, dan bagaimana aku bisa membantu?
Apa hal yang kamu rindukan dari awal kita bersama?
Apa batas yang penting buatmu dalam hubungan ini?
Apa ketakutanmu tentang masa depan kita?
Kapan terakhir kali aku membuatmu kecewa, dan apa yang kamu butuhkan saat itu?
Seperti apa rumah yang kamu bayangkan?
Apa tradisi yang ingin kita buat berdua?
Bagaimana cara membagi pekerjaan rumah yang menurutmu adil?
Apa yang kamu pelajari dari hubungan orang tuamu?
Apa hal yang ingin lebih sering kita lakukan bersama?
Apa bentuk perhatian yang paling berarti untukmu?
Kalau kita punya satu hari tanpa kewajiban, kamu mau mengisinya dengan apa?
Apa yang membuatmu yakin memilihku?
Apa kebiasaanku yang paling membantumu?
Seperti apa kita sepuluh tahun lagi menurutmu?`)],
      ortu: ['Orang tua dan keluarga', p(`
Seperti apa masa kecil Ayah atau Ibu?
Apa permainan yang paling sering dimainkan waktu kecil?
Bagaimana Ayah dan Ibu pertama kali bertemu?
Apa pekerjaan pertama yang pernah dijalani, dan berapa gajinya?
Apa keputusan yang paling disyukuri sampai sekarang?
Apa yang dirasakan saat aku lahir?
Siapa guru yang paling berkesan?
Apa resep keluarga yang tidak boleh hilang?
Apa kesulitan terbesar yang pernah dilewati keluarga ini?
Apa mimpi yang belum sempat terwujud?
Bagaimana suasana kampung halaman dulu?
Apa pesan kakek atau nenek yang masih diingat?
Lagu apa yang mengingatkan pada masa muda?
Apa hal yang ingin diajarkan ke cucu nanti?
Apa kebiasaan zaman dulu yang sebaiknya kembali?
Kapan paling bangga pada anak-anaknya?
Apa yang akan dilakukan berbeda kalau bisa mengulang?
Siapa sahabat paling lama, dan bagaimana ceritanya?
Apa barang yang disimpan paling lama, dan kenapa?
Hari raya mana yang paling berkesan?
Apa nasihat tentang memilih pasangan hidup?
Apa yang membuat bahagia akhir-akhir ini?
Apa hal yang ingin kita lakukan bersama tahun depan?
Bagaimana ingin dikenang oleh keluarga?`)],
      diri: ['Diri sendiri', p(`
Apa tiga hal yang kusyukuri hari ini?
Apa yang membuatku lelah minggu ini, dan apakah itu perlu?
Kapan terakhir kali aku beristirahat tanpa merasa bersalah?
Hal apa yang sudah kulakukan dengan baik bulan ini?
Apa yang sebenarnya kuinginkan, bukan yang diharapkan orang lain?
Siapa yang membuatku merasa lebih baik setelah bertemu?
Apa yang akan kulakukan kalau tidak takut gagal?
Kebiasaan kecil apa yang ingin kumulai besok?
Apa yang perlu kuakhiri?
Bagaimana aku bicara pada diriku saat melakukan kesalahan?
Apa hal yang dulu berat, tapi sekarang terasa ringan?
Apa arti cukup buatku?
Apa yang ingin kuingat dari tahun ini?
Kapan aku merasa paling jadi diriku sendiri?
Apa yang sedang kutunda, dan apa langkah pertamanya?
Apa batas yang perlu kujaga?
Siapa yang perlu kuhubungi minggu ini?
Apa yang tubuhku butuhkan hari ini?
Apa pelajaran dari orang yang tidak kusukai?
Kalau hidupku sebuah buku, apa judul bab ini?
Apa keputusan kecil yang akan membuat minggu depan lebih mudah?
Apa yang membuatku tertawa akhir-akhir ini?
Hal apa yang ada di luar kendaliku dan bisa kulepaskan?
Apa pesan baik yang ingin kusampaikan pada diriku?`)],
      pilih: ['Pilih mana', p(`
Bisa terbang tapi pelan, atau bisa menghilang tapi hanya semenit?
Selalu datang 10 menit terlambat, atau selalu datang satu jam lebih awal?
Hidup tanpa musik, atau hidup tanpa film?
Makan pedas selamanya, atau tidak pernah makan pedas lagi?
Punya banyak teman biasa, atau dua sahabat sejati?
Liburan ke luar negeri sekali, atau keliling Indonesia lima kali?
Bisa membaca pikiran, atau bisa melihat masa depan?
Rumah besar di desa, atau apartemen kecil di pusat kota?
Libur empat hari seminggu dengan gaji setengah, atau kerja enam hari dengan gaji dua kali?
Tidak bisa berbohong, atau selalu tahu saat dibohongi?
Mandi air dingin selamanya, atau tidur tanpa bantal selamanya?
Kehilangan HP seharian, atau kehilangan dompet seharian?
Jadi terkenal, atau jadi kaya tanpa dikenal?
Mengulang masa SMA, atau langsung pensiun?
Hanya makan nasi goreng, atau hanya makan mi instan selama sebulan?
Punya tombol jeda, atau punya tombol ulang untuk hidupmu?
Berbicara semua bahasa, atau bisa bicara dengan hewan?
Selalu kepanasan, atau selalu kedinginan?
Menonton akhir film lebih dulu, atau tidak pernah tahu akhirnya?
Kerja di rumah selamanya, atau kerja sambil keliling kota?
Bangun jam 4 setiap hari, atau tidur jam 3 setiap hari?
Tidak pernah macet, atau tidak pernah antre?
Bertemu dirimu umur 10 tahun, atau dirimu umur 70 tahun?
Tidak bisa pakai emoji, atau hanya bisa membalas dengan emoji?`)]
    }
  };
})();
