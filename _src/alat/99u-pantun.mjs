// Kumpulan pantun buatan sendiri dan pembuat pantun dari isi. Tiap pantun: empat baris dipisah " / ".
import { fSeg, LU, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}';
export const PANTUN = [
  ['pembuka', 'Pembuka acara dan presentasi', `Pergi ke pasar membeli ikan / Ikan dibakar di tepi rawa / Assalamualaikum saya ucapkan / Semoga kita sehat semua
Burung merpati terbang ke sawah / Hinggap sebentar di pohon jati / Assalamualaikum warahmatullah / Salam hormat dari lubuk hati
Jalan pagi ke Kota Tanjung / Singgah sebentar membeli roti / Selamat datang para pengunjung / Kehadiran Anda kami nanti
Bunga melati harum baunya / Dipetik satu di pagi hari / Selamat pagi untuk semuanya / Izinkan saya memperkenalkan diri
Ke Martapura membeli intan / Intan dibungkus kain beludru / Assalamualaikum para undangan / Mari mulai acara yang seru
Naik perahu ke Pulau Kembang / Bertemu kera di tepi jalan / Hadirin sekalian yang kami sayang / Mari kita mulai dengan senyuman
Ada pelangi sehabis hujan / Warnanya indah memanjakan mata / Assalamualaikum saya sampaikan / Kepada hadirin yang tercinta
Kain sasirangan warnanya biru / Dijemur siang di halaman / Selamat datang Bapak dan Ibu Guru / Mari belajar dengan nyaman
Buah rambutan di dalam peti / Dibawa kakek dari ladang / Salam sejahtera setulus hati / Untuk Anda yang sudah datang
Minum teh hangat di pagi buta / Ditemani kue rasa pandan / Selamat pagi rekan semua / Semoga hari ini penuh kebaikan`],
  ['penutup', 'Penutup acara dan presentasi', `Beli sepatu di toko baru / Pulangnya hujan turun berderai / Cukup sekian paparan dariku / Terima kasih, acara selesai
Burung pipit mandi di kali / Hinggap kembali di ujung dahan / Kalau ada salah kata kami / Mohon diberi maaf dan ampunan
Ke Banjarbaru membeli kopiah / Kopiah hitam untuk si paman / Wassalamualaikum warahmatullah / Sampai jumpa di lain kesempatan
Matahari tenggelam di barat / Langit jingga perlahan pudar / Semoga paparan ini bermanfaat / Kritik dan saran kami dengar
Petik mangga di kebun belakang / Dimakan bersama garam dan cabai / Terima kasih sudah datang / Acara kita kini usai
Layang-layang putus talinya / Jatuh tersangkut di atas menara / Kalau ada yang ingin bertanya / Silakan angkat tangan dan bicara
Kue lapis manis rasanya / Dipotong rapi di atas nampan / Terima kasih atas perhatiannya / Semoga selalu dalam kebaikan
Pergi ke ladang menanam jagung / Jagungnya tumbuh di tanah rata / Terima kasih para pengunjung / Semoga selamat sampai rumah kita
Air jernih mengalir ke hilir / Singgah sebentar di bawah jembatan / Sampai di sini pertemuan berakhir / Kita bertemu di lain kesempatan`],
  ['lucu', 'Lucu', `Beli bakso di dekat dermaga / Kuahnya tumpah mengenai Dodi / Niat hati ingin olahraga / Baru pemanasan, tidak jadi
Naik sepeda membeli terasi / Rantainya lepas di tengah jalan / Diet dimulai hari Senin nanti / Senin yang mana, itu pertanyaan
Kucing tidur di atas kasur / Bangun sebentar minta makan / Alarm berbunyi sudah teratur / Dimatikan, lanjut mimpi jalan-jalan
Beli pepaya di Pasar Lama / Pulangnya hujan sampai basah / Janji kumpul tepat jam lima / Jam delapan baru keluar rumah
Burung beo pandai bernyanyi / Suaranya merdu dari dahan / Rambut sudah disisir rapi / Ternyata hari ini liburan
Makan rujak pakai petis / Petisnya hitam dari Surabaya / Dompet saya makin tipis / Gajian masih dua minggu, ya
Jalan-jalan ke Kota Medan / Jangan lupa membeli bika / Jangan suka menumpuk cucian / Baju habis baru buka mata
Ada cicak jatuh di nasi / Adik menjerit bukan kepalang / Sinyal hilang saat presentasi / Suara putus, wajah pun hilang
Pohon kelapa tinggi menjulang / Buahnya jatuh menimpa pagar / Bilang cuma lihat-lihat barang / Keluar toko bawa kantong besar
Ke sawah melihat kerbau / Berkubang ia di lumpur dalam / Baterai sisa dua, hati galau / Pengisi daya tertinggal semalam
Nenek menjahit baju batik / Benangnya habis tinggal sejengkal / Merasa masak paling cantik / Garam dikira gula, gagal
Beli gorengan di simpang empat / Tempe satu, tahunya dua / Olahraga saya cukup hebat / Jempol menggulir layar saja`],
  ['nasihat', 'Nasihat', `Menanam padi di tanah datar / Air mengalir dari selokan / Rajin-rajinlah engkau belajar / Supaya cerah masa depan
Burung camar terbang ke laut / Mencari ikan di sela karang / Jika bicara jagalah mulut / Supaya hati tetap tenang
Pohon beringin di tepi ladang / Tempat berteduh di kala hujan / Ayah dan ibu selalu berjuang / Balaslah dengan kasih dan kesopanan
Anyam tikar dari pandan / Dibentang lebar di tengah balai / Sedikit bicara banyak tindakan / Pekerjaan berat akhirnya selesai
Perahu kecil berlayar malam / Bintang utara jadi petunjuk / Jangan menyimpan dendam yang dalam / Maafkan saja supaya hati sejuk
Membeli benang di Pasar Kamis / Benang dipakai menjahit saku / Janji manis mudah ditulis / Yang sulit itu menepati waktu
Bunga sepatu mekar di taman / Kumbang hinggap mencari sari / Uang saku jangan dihabiskan / Sisihkan sedikit untuk esok hari
Rakit bambu hanyut ke muara / Tertahan batu di tikungan / Berkata benar pada siapa saja / Itulah awal kepercayaan
Kayu jati dibuat pintu / Dipahat halus oleh tukangnya / Hargai dulu setiap waktu / Yang sudah lewat tak ada gantinya
Embun turun di daun talas / Berkilau kena sinar mentari / Kalau bekerja jangan malas / Rezeki datang pada yang mencari
Naik bukit lewat setapak / Di atasnya tampak seluruh kota / Semakin berilmu jangan congkak / Padi berisi merunduk juga`],
  ['pendidikan', 'Pendidikan', `Ke toko buku membeli pena / Pena disimpan di dalam tas / Ilmu berguna di mana-mana / Membuat hidup tidak terbatas
Ikan seluang berenang di sungai / Dijala paman waktu pagi / Buku dibaca sampai selesai / Ilmu bertambah setiap hari
Bunga mawar harum mewangi / Dirangkai ibu dengan pita / Ke sekolah berangkat pagi / Demi meraih cita-cita
Kelinci putih makan wortel / Wortelnya manis dari kebun / Kerjakan PR, simpan dulu ponsel / Nilaimu naik tahun ke tahun
Bapak nelayan memperbaiki jala / Ditambal rapi di tepi pantai / Guru mengajar sepenuh jiwa / Supaya murid menjadi pandai
Menyusun batu menjadi pagar / Pagarnya kokoh tak tergoyahkan / Salah itu bagian belajar / Kalau keliru, perbaiki pelan-pelan
Hujan turun membasahi bumi / Tanaman tumbuh menjadi subur / Pelajaran hari ini pahami / Ulangi sedikit sebelum tidur
Lampu minyak menerangi kamar / Cahayanya redup tertiup angin / Bertanya itu tanda belajar / Tanya guru supaya yakin
Dari Paringin ke Kota Tanjung / Singgah sebentar beli ketupat / Ilmu dicari setinggi gunung / Dipakai menolong masyarakat`],
  ['gombal', 'Gombal dan cinta', `Beli martabak di pinggir jalan / Martabaknya manis rasa keju / Wajahmu indah seperti bulan / Bedanya, kamu lebih kutuju
Naik kereta ke Purwokerto / Turun sebentar di Kroya / Sudah kusimpan banyak foto / Tapi yang kurindu tetap orangnya
Hujan rintik di sore hari / Payung tertinggal di kursi taman / Kamu tahu apa yang kucari / Kamu, dan sisanya kemudian
Masak sayur pakai kemiri / Kemirinya satu ditumbuk halus / Kalau kamu jadi matahari / Aku siangnya, supaya terus
Beli gula di warung Bu Tuti / Gulanya tumpah di atas meja / Kopi pahit pun tak berarti / Kalau kamu yang menemani saja
Burung dara terbang berdua / Hinggap di atap rumah tetangga / Aku memang tak punya semua / Tapi waktuku untukmu selalu ada
Main layangan di tanah lapang / Talinya kusut sulit diurai / Rinduku padamu tak pernah kurang / Biarpun chat tadi baru selesai
Kunci motor jatuh ke parit / Dicari-cari sampai petang / Kalau aku boleh pamit / Pamit ke hatimu, lalu tak pulang
Ke Samarinda membeli amplang / Amplang dimakan sambil berlayar / Hatiku senang bukan kepalang / Begitu kamu membalas kabar
Kain songket warnanya merah / Dipakai ibu ke pesta adat / Dekat denganmu hati betah / Jauh sebentar, rindu merambat
Makan ketupat dengan opor / Opornya hangat di panci baja / Aku bukan orang kesohor / Cukup terkenal di hatimu saja`],
  ['ulangtahun', 'Ulang tahun', `Beli balon warnanya merah / Diikat pita di ujung tali / Selamat ulang tahun, semoga berkah / Panjang umur dan sehat sekali
Kue cokelat hiasan ceri / Dipotong kecil dibagi rata / Umur bertambah, bersyukurlah diri / Semoga tercapai segala cita
Burung kenari bernyanyi riang / Menyambut pagi di ranting cemara / Hari ini usiamu berulang / Semoga hidupmu penuh gembira
Pergi ke hutan mencari madu / Madu disimpan di dalam botol / Selamat ulang tahun, sahabatku / Traktirannya jangan sampai nol
Kapal berlabuh di pelabuhan / Membawa kelapa dari seberang / Doa terbaik kami haturkan / Semoga langkahmu selalu terang
Mawar putih di atas meja / Disiram ibu setiap hari / Selamat ulang tahun, Mama tercinta / Kasihmu hangat seperti mentari
Anak kecil bermain gasing / Gasing berputar di lantai papan / Masalah lama biarlah asing / Sambut usia baru dengan harapan
Memetik jambu di kebun paman / Jambunya manis masak di pohon / Selamat ulang tahun, teman / Jangan lupa bayar utang, mohon`],
  ['pernikahan', 'Lamaran dan pernikahan', `Jauh-jauh kami ke sini / Membawa sirih di dalam cerana / Izinkan kami bertanya hari ini / Adakah bunga belum ada yang punya
Air tempayan jernih warnanya / Diambil gayung dari tembaga / Bunga kami belum ada yang punya / Kalau bersungguh, silakan dijaga
Pohon pinang di tepi telaga / Buahnya dipetik satu per satu / Selamat menempuh rumah tangga / Semoga rukun sepanjang waktu
Kain putih ditenun rapi / Dibuat sarung menjelang Ramadan / Dua hati sudah berjanji / Hidup bersama dalam kebaikan
Perahu pinisi berlayar jauh / Layarnya tujuh ditiup angin / Semoga cinta selalu teguh / Dalam hangat maupun dingin
Cincin emas melingkar di jari / Disimpan dulu di kotak kayu / Hari ini resmi suami istri / Saling setia, jangan cari yang baru
Pergi ke pasar membeli kendi / Kendinya pecah terantuk batu / Kepada mempelai yang bahagia ini / Semoga lekas bertambah satu
Merpati putih sepasang terbang / Hinggap berdua di pohon waru / Restu keluarga sudah datang / Selamat memulai hidup baru`],
  ['perpisahan', 'Perpisahan', `Kalau hujan bawalah payung / Payung biru di balik pintu / Kalau nanti hatimu murung / Ingat kami yang di sini selalu
Berlayar jauh ke Pulau Laut / Singgah sebentar di Kotabaru / Air mata boleh larut / Persahabatan jangan berlalu
Burung bangau terbang ke utara / Mencari tempat yang lebih hangat / Walau berpisah kita bersaudara / Kenangan indah tetap melekat
Tiga tahun bukan sebentar / Banyak cerita di bangku kayu / Terima kasih, Guru, sudah mengajar / Jasamu kami kenang selalu
Menulis surat di kertas putih / Ditulis pelan dengan tinta biru / Untuk semua, terima kasih / Semoga sukses di tempat baru
Kelapa muda airnya segar / Diminum siang di bawah pohon / Kalau tutur kami pernah kasar / Maaf yang tulus kami mohon
Jembatan panjang di atas sungai / Dilewati orang setiap hari / Tugas di sini boleh selesai / Silaturahmi jangan berhenti
Senja turun di ujung dermaga / Ombak memecah pelan-pelan / Jarak boleh jauh terasa / Doa tetap kita kirimkan`],
  ['agama', 'Agama dan Ramadan', `Pergi ke surau membawa kitab / Kitab dibaca sehabis Isya / Jaga salat, jagalah adab / Hati tenang, hidup bercahaya
Buah kurma dari Madinah / Dimakan tiga saat berbuka / Ramadan bulan penuh berkah / Perbanyak amal, hati terbuka
Menanak nasi menjelang sahur / Lauknya ikan dan sayur bayam / Jangan lupa untuk bersyukur / Siang bekerja, salat di malam
Bulan sabit di langit barat / Tampak indah dari menara / Tunaikan fitrah, tunaikan zakat / Supaya semua ikut gembira
Memasak ketupat di hari raya / Anyamannya rapi dari janur / Maafkan salah saya semuanya / Mari kembali rukun dan akur
Air wudu membasuh muka / Sejuk terasa sampai ke hati / Berbagi jangan menunggu kaya / Yang sedikit pun sangat berarti
Suara azan terdengar merdu / Memanggil kita dari menara / Tinggalkan sejenak urusanmu / Penuhi saf dengan segera
Naik haji ke Tanah Suci / Berkeliling Ka'bah bersama jemaah / Jagalah lisan, jagalah hati / Itu cermin akhlak yang indah
Pelangi indah berwarna-warni / Melengkung tinggi sehabis hujan / Beda keyakinan di negeri ini / Tetap rukun dalam kebersamaan`],
  ['tahunbaru', 'Tahun baru', `Kembang api mekar di udara / Warnanya merah, hijau, dan biru / Tahun lama banyak cerita / Mari sambut tahun yang baru
Bakar jagung di halaman rumah / Olesi mentega sedikit saja / Tahun baru semoga berkah / Rezeki lancar, sehat semua
Kalender lama turun dari dinding / Diganti baru yang masih rapi / Dua ribu dua tujuh jangan pusing / Kerja tekun, banyak doa lagi
Terompet kertas ditiup adik / Suaranya nyaring sampai ke pasar / Semoga tahun ini lebih baik / Utang lunas, usaha lancar
Menunggu tengah malam berganti / Ditemani teh dan pisang goreng / Kesalahan lama jangan diulangi / Hidup baru jangan oleng
Embun pagi di awal Januari / Menetes pelan di daun sirih / Terima kasih untuk tahun ini / Tahun depan semoga lebih
Menanam cabai di awal musim / Disiram pagi, disiram petang / Doa terbaik sudah kukirim / Semoga bahagia tahun mendatang
Lari pagi mengitari taman / Baru seputar sudah terengah / Resolusi sehat bukan jaminan / Kalau gorengannya tetap ditambah`],
  ['semangat', 'Semangat dan kerja', `Mendaki gunung membawa bekal / Di puncak tampak awan berarak / Kalau gagal jangan menyesal / Ambil napas, kembali bergerak
Batu karang dihantam ombak / Tetap tegak di tepi pantai / Pekerjaan banyak jangan dielak / Satu per satu pasti selesai
Pagi-pagi menimba air / Airnya jernih dari sumur / Setiap usaha ada hasil akhir / Jangan berhenti walau tersungkur
Senin pagi jalanan padat / Klakson berbunyi bersahutan / Minum kopi, kembali semangat / Minggu ini kita taklukkan
Tukang kayu membuat peti / Dipaku rapat supaya kuat / Kerja ikhlas sepenuh hati / Hasilnya nanti pasti terlihat
Semut kecil berbaris rapi / Mengangkut gula ke dalam sarang / Kerja sama lebih berarti / Yang berat pun terasa gampang
Bambu muda dibuat seruling / Ditiup gembala sambil berjalan / Kalau lelah jangan berpaling / Istirahat sebentar, lalu lanjutkan`],
  ['kebersihan', 'Kebersihan dan lingkungan', `Petani menanam padi di sawah / Padinya hijau disiram hujan / Mari bersama memilah sampah / Supaya lestari lingkungan
Ikan berenang di sungai jernih / Batu terlihat sampai ke tepi / Cuci tangan sampai bersih / Sebelum makan setiap hari
Menyapu halaman di hari Jumat / Daun kering dikumpulkan rapi / Rumah bersih badan pun sehat / Nyamuk pergi, tidur bermimpi
Pohon trembesi besar batangnya / Burung bersarang di atas dahan / Tanam satu, rawat semuanya / Supaya anak cucu merasakan
Botol bekas jangan dibakar / Kumpulkan saja di bank sampah / Kalau selokan mengalir lancar / Banjir tak lagi masuk rumah
Naik sampan menyusuri rawa / Bertemu itik berenang riang / Kebersihan tanggung jawab bersama / Jangan menunggu disuruh orang
Kaca jendela dilap mengilap / Kursi disusun lurus ke depan / Kelas bersih hati pun siap / Belajar jadi lebih menyenangkan`],
  ['jualan', 'Jualan dan promosi', `Jalan sore di tepi kota / Melihat anak bermain bola / Mampir dulu ke warung kita / Harganya ramah, rasanya juara
Kelapa parut diperas santan / Dibuat kolak campur labu / Stok terbatas, jangan ketinggalan / Hubungi kami di nomor itu
Kain batik motifnya parang / Dijemur sebentar di bawah mentari / Promo hemat hanya sekarang / Besok harganya normal kembali
Burung nuri di atas jendela / Berkicau riang menyambut tamu / Barang bagus, harga istimewa / Cocok sekali untuk kamu
Masak gulai pakai ketumbar / Dimakan hangat bersama nasi / Kalau suka, beri kami kabar / Kalau kurang, beri kami solusi
Naik delman ke Malioboro / Kudanya putih, kusirnya ramah / Tinggal pesan, santai saja, Bro / Kami antar sampai ke rumah
Buah salak dari Sleman / Kulitnya keras, isinya manis / Terima kasih, para pelanggan / Berkat Anda dagangan laris`],
  ['internet', 'Aman di internet', `Memancing ikan di Sungai Barito / Umpannya cacing dari selokan / Data pribadi jangan difoto / Lalu disebar di sembarang laman
Beli cermin di toko kaca / Kacanya bening tanpa goresan / Kabar heboh periksa dan baca / Sebelum buru-buru dibagikan
Naik angkot ke terminal / Duduk di pinggir dekat jendela / Tautan dari orang tak dikenal / Jangan diklik, abaikan saja
Layang-layang bentuk ikan / Terbang tinggi di atas rawa / Kata sandi jangan disamakan / Satu bocor, bocor semua
Makan soto di Banjarmasin / Kuahnya gurih, perkedelnya dua / Kode OTP jangan diberi, yakin / Petugas asli tak pernah meminta
Kucing hitam mengejar kupu / Kupunya terbang ke atas atap / Komentar pedas pikirkan dulu / Jejak digital lama menetap
Pohon mangga berbuah lebat / Dipetik paman memakai galah / Undian palsu tampak hebat / Minta transfer, jelas masalah`],
].map(([id, j, t]) => [id, j, t.trim().split('\n').map((x) => x.split(' / ').map((y) => y.trim()))]);
const N = PANTUN.reduce((n, k) => n + k[2].length, 0);
export default [
  {
    id: 'kumpulan-pantun', cat: 'txt', ikon: 'feather', name: 'Kumpulan & Pembuat Pantun', short: 'Lucu, nasihat, gombal, pembuka acara, dan buatan sendiri.', kata: 'pantun lucu pantun cinta pantun nasehat pantun gombal pantun pendidikan pantun pembuka assalamualaikum pantun penutup presentasi pantun 4 baris pantun ulang tahun pantun lamaran pantun perpisahan pantun jenaka buat pantun otomatis pantun generator pantun ramadan pantun tahun baru',
    title: 'Pantun Lucu, Nasihat, Gombal, dan Pembuat Pantun', desc: `${N} pantun 4 baris: lucu, nasihat, gombal, pendidikan, pembuka assalamualaikum, dan penutup presentasi. Bisa juga membuat pantun sendiri, sampirannya dicarikan.`,
    js: ['t-pantun.js'],
    panel: `${fSeg('pt-tab', 'Mau apa?', [['cari', 'Cari pantun'], ['buat', 'Buat dari isi'], ['cek', 'Periksa pantun']], 'cari')}
<div class="in-tab" data-tab="cari"><div class="opts"><div class="field"><label class="label" for="pt-j">Tema</label><select id="pt-j" data-tema><option value="">Semua tema</option>${PANTUN.map(([id, j]) => `<option value="${id}">${e(j)}</option>`).join('')}</select></div><div class="field"><label class="label" for="pt-c">Cari kata</label><input type="search" id="pt-c" data-kata autocomplete="off" placeholder="guru, hujan, rindu"></div></div><p class="hint" data-jumlah aria-live="polite"></p><div class="pt-kisi" data-hasil></div><div class="actions tengah"><button type="button" class="btn btn-ghost" data-lagi>Tampilkan lebih banyak</button><button type="button" class="btn btn-primary" data-acak>${LU('shuffle')}Acak</button></div></div>
<div class="in-tab" data-tab="buat" hidden><div class="opts"><div class="field"><label class="label" for="pt-3">Isi, baris ketiga</label><input type="text" id="pt-3" data-isi1 maxlength="70" autocomplete="off" placeholder="Selamat datang di sekolah kami"></div><div class="field"><label class="label" for="pt-4">Isi, baris keempat</label><input type="text" id="pt-4" data-isi2 maxlength="70" autocomplete="off" placeholder="Mari belajar dengan gembira"></div></div><p class="hint">Tulis pesanmu dalam dua baris. Dua baris sampirannya dicarikan supaya berima a-b-a-b.</p><div class="pt-kisi" data-hasil-buat></div><div class="actions tengah"><button type="button" class="btn btn-primary" data-buat-lagi>${LU('shuffle')}Sampiran lain</button></div></div>
<div class="in-tab" data-tab="cek" hidden><div class="field"><label class="label" for="pt-p">Tulis pantunmu, satu baris per larik</label><textarea id="pt-p" data-periksa rows="4" placeholder="Pergi ke pasar membeli ikan&#10;Ikan dibakar di tepi rawa&#10;Assalamualaikum saya ucapkan&#10;Semoga kita sehat semua"></textarea></div><div data-hasil-cek aria-live="polite"></div></div>${P}`,
    isi: `${PANTUN.map(([id, j, l]) => `<section data-pt="${id}" data-judul="${e(j)}"><h2>Pantun ${e(j.toLowerCase().replace('ramadan', 'Ramadan'))}</h2><div class="pt-kisi">${l.map((p) => `<p>${p.map(e).join('<br>')}</p>`).join('')}</div></section>`).join('')}<h2>Ciri-ciri pantun</h2>${tbl(['Ciri', 'Penjelasan'], [['Empat baris', 'Satu bait berisi empat larik'], ['8 sampai 12 suku kata', 'Dihitung per baris'], ['Rima a-b-a-b', 'Akhir baris 1 sama dengan baris 3, baris 2 sama dengan baris 4'], ['Sampiran dan isi', 'Baris 1 dan 2 pengantar, baris 3 dan 4 pesannya']])}<h2>Membuat pantun sendiri</h2><ol><li>Mulai dari isinya. Tulis pesanmu dalam dua kalimat pendek.</li><li>Lihat bunyi akhir kedua baris itu, misalnya <em>-an</em> dan <em>-ti</em>.</li><li>Cari dua kalimat sehari-hari yang berakhir dengan bunyi yang sama, lalu taruh di atasnya.</li><li>Baca keras-keras. Kalau tersendat, kurangi suku katanya.</li></ol>`,
    how: ['Pilih temanya, lalu ketuk <strong>Salin</strong> atau kirim lewat WhatsApp.', 'Untuk pesan sendiri, buka <strong>Buat dari isi</strong> dan tulis dua baris isinya.', 'Buka <strong>Periksa pantun</strong> untuk mengecek rima dan jumlah suku katanya.'],
    faq: [['Boleh dipakai untuk acara atau tugas?', 'Boleh dan tidak perlu izin. Semua pantun di halaman ini dibuat sendiri untuk Alatku.'], ['Apa bedanya sampiran dan isi?', 'Sampiran adalah dua baris pertama. Tugasnya menyiapkan bunyi, jadi maknanya tidak harus berhubungan dengan isi. Isi adalah dua baris terakhir yang memuat pesannya.'], ['Apa jawaban orang setelah pantun dibacakan?', 'Di banyak daerah penonton menyahut "cakep" setelah setiap baris sampiran. Beri jeda sebentar supaya mereka sempat menyahut.'], ['Apa bedanya pantun dan syair?', 'Syair berima a-a-a-a dan keempat barisnya adalah isi. Pantun berima a-b-a-b dan punya sampiran.']],
    terkait: ['kumpulan-ucapan', 'susunan-acara', 'buat-quotes', 'buat-caption', 'ucapan-ulang-tahun', 'resolusi-tahun-baru'],
  },
];
