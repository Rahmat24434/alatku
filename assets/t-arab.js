/* Alatku: tulisan Arab untuk ucapan sehari-hari. Mencari, menyalin, membuat gambar PNG, dan mendengarkan. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, R = A.ARAB = {};
  R.K = { salam: 'Salam dan sapaan', harian: 'Sehari-hari', terima: 'Terima kasih', selamat: 'Ulang tahun dan nikah', sakit: 'Sakit dan duka', raya: 'Ramadan dan Lebaran', surat: 'Surat dan pidato' };
  // [id, kelompok, latin, arab, arti, kapan dipakai]
  R.D = [
    ['salam', 'salam', 'Assalamualaikum', 'السَّلَامُ عَلَيْكُمْ', 'Semoga keselamatan tercurah kepadamu.', 'Menyapa atau membuka pembicaraan.'],
    ['salam-lengkap', 'salam', 'Assalamualaikum warahmatullahi wabarakatuh', 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ', 'Semoga keselamatan, rahmat Allah, dan berkah-Nya tercurah kepadamu.', 'Salam yang lengkap, untuk surat, pidato, dan pesan resmi.'],
    ['jawab-salam', 'salam', 'Waalaikumussalam warahmatullahi wabarakatuh', 'وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ', 'Semoga keselamatan, rahmat Allah, dan berkah-Nya juga tercurah kepadamu.', 'Menjawab salam.'],
    ['ahlan', 'salam', 'Ahlan wa sahlan', 'أَهْلًا وَسَهْلًا', 'Selamat datang.', 'Menyambut tamu.'],
    ['marhaban', 'salam', 'Marhaban', 'مَرْحَبًا', 'Halo, selamat datang.', 'Menyapa atau menyambut.'],
    ['fii-amanillah', 'salam', 'Fii amanillah', 'فِيْ أَمَانِ اللهِ', 'Semoga dalam lindungan Allah.', 'Melepas orang yang bepergian.'],
    ['maassalamah', 'salam', 'Maassalamah', 'مَعَ السَّلَامَةِ', 'Selamat jalan.', 'Berpisah.'],
    ['ilal-liqa', 'salam', 'Ilal liqa', 'إِلَى اللِّقَاءِ', 'Sampai jumpa.', 'Berpisah dan berharap bertemu lagi.'],
    ['bismillah', 'harian', 'Bismillah', 'بِسْمِ اللهِ', 'Dengan nama Allah.', 'Sebelum memulai pekerjaan, makan, atau bepergian.'],
    ['basmalah', 'harian', 'Bismillahirrahmanirrahim', 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ', 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.', 'Pembuka surat, undangan, dan pekerjaan penting.'],
    ['alhamdulillah', 'harian', 'Alhamdulillah', 'اَلْحَمْدُ لِلّٰهِ', 'Segala puji bagi Allah.', 'Bersyukur, atau setelah bersin.'],
    ['alhamdulillah-alam', 'harian', 'Alhamdulillahi rabbil alamin', 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ', 'Segala puji bagi Allah, Tuhan seluruh alam.', 'Bersyukur, membuka atau menutup doa.'],
    ['alhamdulillah-hal', 'harian', 'Alhamdulillah ala kulli hal', 'اَلْحَمْدُ لِلّٰهِ عَلَى كُلِّ حَالٍ', 'Segala puji bagi Allah dalam segala keadaan.', 'Saat mengalami hal yang tidak menyenangkan.'],
    ['subhanallah', 'harian', 'Subhanallah', 'سُبْحَانَ اللهِ', 'Mahasuci Allah.', 'Berzikir, atau heran melihat sesuatu yang tidak pantas.'],
    ['masyaallah', 'harian', 'Masyaallah', 'مَا شَاءَ اللهُ', 'Itulah yang dikehendaki Allah.', 'Kagum melihat sesuatu yang baik atau indah.'],
    ['masyaallah-tabarakallah', 'harian', 'Masyaallah tabarakallah', 'مَا شَاءَ اللهُ تَبَارَكَ اللهُ', 'Itulah yang dikehendaki Allah, Mahaberkah Allah.', 'Memuji orang atau foto sambil mendoakan.'],
    ['insyaallah', 'harian', 'Insyaallah', 'إِنْ شَاءَ اللهُ', 'Jika Allah menghendaki.', 'Menyatakan rencana atau janji.'],
    ['allahuakbar', 'harian', 'Allahu akbar', 'اَللهُ أَكْبَرُ', 'Allah Mahabesar.', 'Takbir.'],
    ['tahlil', 'harian', 'La ilaha illallah', 'لَا إِلٰهَ إِلَّا اللهُ', 'Tiada tuhan selain Allah.', 'Berzikir.'],
    ['astagfirullah', 'harian', 'Astagfirullah', 'أَسْتَغْفِرُ اللهَ', 'Aku memohon ampun kepada Allah.', 'Menyesali kesalahan atau terkejut.'],
    ['astagfirullahalazim', 'harian', 'Astagfirullahal azim', 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ', 'Aku memohon ampun kepada Allah Yang Mahaagung.', 'Berzikir, atau menyesali kesalahan.'],
    ['hauqalah', 'harian', 'La haula wa la quwwata illa billah', 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ', 'Tiada daya dan kekuatan kecuali dengan pertolongan Allah.', 'Saat menghadapi hal yang berat.'],
    ['hasbunallah', 'harian', 'Hasbunallah wa nimal wakil', 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ', 'Cukuplah Allah bagi kami, dan Dia sebaik-baik pelindung.', 'Saat khawatir atau dizalimi.'],
    ['naudzubillah', 'harian', 'Naudzubillahi min dzalik', 'نَعُوْذُ بِاللهِ مِنْ ذٰلِكَ', 'Kami berlindung kepada Allah dari hal itu.', 'Mendengar kabar buruk yang tidak ingin dialami.'],
    ['amin', 'harian', 'Amin', 'آمِيْنَ', 'Kabulkanlah.', 'Menutup atau mengaminkan doa.'],
    ['amin-alam', 'harian', 'Amin ya rabbal alamin', 'آمِيْنَ يَا رَبَّ الْعَالَمِيْنَ', 'Kabulkanlah, wahai Tuhan seluruh alam.', 'Mengaminkan doa orang lain.'],
    ['saw', 'harian', 'Shallallahu alaihi wa sallam', 'صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ', 'Semoga Allah melimpahkan selawat dan salam kepadanya.', 'Setelah menyebut nama Nabi Muhammad.'],
    ['selawat', 'harian', 'Allahumma shalli ala sayyidina Muhammad', 'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ', 'Ya Allah, limpahkanlah selawat kepada junjungan kami, Nabi Muhammad.', 'Berselawat.'],
    ['yarhamukallah', 'harian', 'Yarhamukallah', 'يَرْحَمُكَ اللهُ', 'Semoga Allah merahmatimu.', 'Kepada orang yang bersin dan mengucap alhamdulillah.'],
    ['yahdikumullah', 'harian', 'Yahdikumullah wa yushlihu balakum', 'يَهْدِيْكُمُ اللهُ وَيُصْلِحُ بَالَكُمْ', 'Semoga Allah memberimu petunjuk dan memperbaiki keadaanmu.', 'Jawaban untuk yarhamukallah.'],
    ['man-jadda', 'harian', 'Man jadda wajada', 'مَنْ جَدَّ وَجَدَ', 'Siapa bersungguh-sungguh, dia berhasil.', 'Memberi semangat.'],
    ['syukran', 'terima', 'Syukran', 'شُكْرًا', 'Terima kasih.', 'Berterima kasih.'],
    ['syukran-katsiran', 'terima', 'Syukran katsiran', 'شُكْرًا كَثِيْرًا', 'Terima kasih banyak.', 'Berterima kasih.'],
    ['afwan', 'terima', 'Afwan', 'عَفْوًا', 'Sama-sama, atau maaf.', 'Menjawab syukran, atau meminta maaf.'],
    ['jazakallah', 'terima', 'Jazakallahu khairan', 'جَزَاكَ اللهُ خَيْرًا', 'Semoga Allah membalasmu dengan kebaikan.', 'Kepada satu laki-laki.'],
    ['jazakillah', 'terima', 'Jazakillahu khairan', 'جَزَاكِ اللهُ خَيْرًا', 'Semoga Allah membalasmu dengan kebaikan.', 'Kepada satu perempuan.'],
    ['jazakumullah', 'terima', 'Jazakumullahu khairan', 'جَزَاكُمُ اللهُ خَيْرًا', 'Semoga Allah membalas kalian dengan kebaikan.', 'Kepada banyak orang.'],
    ['jazakallah-katsiran', 'terima', 'Jazakallahu khairan katsiran', 'جَزَاكَ اللهُ خَيْرًا كَثِيْرًا', 'Semoga Allah membalasmu dengan kebaikan yang banyak.', 'Kepada satu laki-laki.'],
    ['wa-iyyaka', 'terima', 'Wa iyyaka', 'وَإِيَّاكَ', 'Dan semoga kamu juga.', 'Menjawab jazakallah dari satu laki-laki.'],
    ['wa-iyyaki', 'terima', 'Wa iyyaki', 'وَإِيَّاكِ', 'Dan semoga kamu juga.', 'Menjawab jazakallah dari satu perempuan.'],
    ['wa-iyyakum', 'terima', 'Wa iyyakum', 'وَإِيَّاكُمْ', 'Dan semoga kalian juga.', 'Menjawab jazakallah dari banyak orang.'],
    ['barakallah-fiik', 'terima', 'Barakallahu fiik', 'بَارَكَ اللهُ فِيْكَ', 'Semoga Allah memberkahimu.', 'Kepada satu laki-laki.'],
    ['barakallah-fiiki', 'terima', 'Barakallahu fiiki', 'بَارَكَ اللهُ فِيْكِ', 'Semoga Allah memberkahimu.', 'Kepada satu perempuan.'],
    ['barakallah-fiikum', 'terima', 'Barakallahu fiikum', 'بَارَكَ اللهُ فِيْكُمْ', 'Semoga Allah memberkahi kalian.', 'Kepada banyak orang.'],
    ['wa-fiika', 'terima', 'Wa fiika barakallah', 'وَفِيْكَ بَارَكَ اللهُ', 'Semoga Allah juga memberkahimu.', 'Menjawab barakallahu fiik.'],
    ['umrik', 'selamat', 'Barakallahu fii umrik', 'بَارَكَ اللهُ فِيْ عُمْرِكَ', 'Semoga Allah memberkahi umurmu.', 'Ulang tahun, kepada laki-laki.'],
    ['umriki', 'selamat', 'Barakallahu fii umriki', 'بَارَكَ اللهُ فِيْ عُمْرِكِ', 'Semoga Allah memberkahi umurmu.', 'Ulang tahun, kepada perempuan.'],
    ['mabruk', 'selamat', 'Mabruk', 'مَبْرُوْكٌ', 'Selamat!', 'Kelulusan, pekerjaan baru, dan kabar gembira lain.'],
    ['nikah', 'selamat', 'Barakallahu laka wa baraka alaika wa jamaa bainakuma fii khair', 'بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِيْ خَيْرٍ', 'Semoga Allah memberkahimu, melimpahkan berkah atasmu, dan mengumpulkan kalian berdua dalam kebaikan.', 'Doa untuk pengantin.'],
    ['samawa', 'selamat', 'Sakinah mawaddah warahmah', 'سَكِيْنَةٌ وَمَوَدَّةٌ وَرَحْمَةٌ', 'Ketenangan, cinta, dan kasih sayang.', 'Harapan untuk rumah tangga baru.'],
    ['kelahiran', 'selamat', 'Barakallahu laka fil mauhubi laka', 'بَارَكَ اللهُ لَكَ فِي الْمَوْهُوْبِ لَكَ', 'Semoga Allah memberkahi anak yang dianugerahkan kepadamu.', 'Kepada orang tua yang baru punya bayi.'],
    ['syafakallah', 'sakit', 'Syafakallah', 'شَفَاكَ اللهُ', 'Semoga Allah menyembuhkanmu.', 'Kepada laki-laki yang sakit.'],
    ['syafakillah', 'sakit', 'Syafakillah', 'شَفَاكِ اللهُ', 'Semoga Allah menyembuhkanmu.', 'Kepada perempuan yang sakit.'],
    ['syafahullah', 'sakit', 'Syafahullah', 'شَفَاهُ اللهُ', 'Semoga Allah menyembuhkannya.', 'Mendoakan laki-laki yang tidak diajak bicara.'],
    ['syafahallah', 'sakit', 'Syafahallah', 'شَفَاهَا اللهُ', 'Semoga Allah menyembuhkannya.', 'Mendoakan perempuan yang tidak diajak bicara.'],
    ['la-basa', 'sakit', 'La basa thahurun insyaallah', 'لَا بَأْسَ طَهُوْرٌ إِنْ شَاءَ اللهُ', 'Tidak apa-apa, semoga menjadi pembersih dosa, insyaallah.', 'Menjenguk orang sakit.'],
    ['innalillahi', 'sakit', 'Innalillahi wa inna ilaihi rajiun', 'إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُوْنَ', 'Sesungguhnya kami milik Allah, dan kepada-Nya kami kembali.', 'Mendengar kabar duka atau tertimpa musibah.'],
    ['doa-jenazah-lk', 'sakit', 'Allahummaghfir lahu warhamhu wa afihi wafu anhu', 'اَللّٰهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ', 'Ya Allah, ampunilah dia, rahmatilah dia, selamatkanlah dia, dan maafkanlah dia.', 'Untuk laki-laki yang meninggal.'],
    ['doa-jenazah-pr', 'sakit', 'Allahummaghfir laha warhamha wa afiha wafu anha', 'اَللّٰهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا وَعَافِهَا وَاعْفُ عَنْهَا', 'Ya Allah, ampunilah dia, rahmatilah dia, selamatkanlah dia, dan maafkanlah dia.', 'Untuk perempuan yang meninggal.'],
    ['husnul', 'sakit', 'Husnul khatimah', 'حُسْنُ الْخَاتِمَةِ', 'Akhir hidup yang baik.', 'Mendoakan orang yang meninggal.'],
    ['marhaban-ramadan', 'raya', 'Marhaban ya Ramadan', 'مَرْحَبًا يَا رَمَضَانُ', 'Selamat datang, wahai Ramadan.', 'Menyambut Ramadan.'],
    ['ramadan-kareem', 'raya', 'Ramadan Kareem', 'رَمَضَانُ كَرِيْمٌ', 'Ramadan yang mulia.', 'Ucapan selama Ramadan.'],
    ['ramadan-mubarak', 'raya', 'Ramadan Mubarak', 'رَمَضَانُ مُبَارَكٌ', 'Ramadan yang diberkahi.', 'Ucapan selama Ramadan.'],
    ['eid-mubarak', 'raya', 'Eid Mubarak', 'عِيْدٌ مُبَارَكٌ', 'Hari raya yang diberkahi.', 'Idulfitri dan Iduladha.'],
    ['taqabbal', 'raya', 'Taqabbalallahu minna wa minkum', 'تَقَبَّلَ اللهُ مِنَّا وَمِنْكُمْ', 'Semoga Allah menerima amal kami dan amal kalian.', 'Ucapan hari raya.'],
    ['taqabbal-siyam', 'raya', 'Taqabbalallahu minna wa minkum, shiyamana wa shiyamakum', 'تَقَبَّلَ اللهُ مِنَّا وَمِنْكُمْ صِيَامَنَا وَصِيَامَكُمْ', 'Semoga Allah menerima amal kami dan kalian, puasa kami dan puasa kalian.', 'Ucapan Idulfitri.'],
    ['minal-aidin', 'raya', 'Minal aidin wal faizin', 'مِنَ الْعَائِدِيْنَ وَالْفَائِزِيْنَ', 'Semoga termasuk orang yang kembali dan orang yang menang.', 'Ucapan Idulfitri. Artinya bukan mohon maaf lahir batin.'],
    ['kullu-am', 'raya', 'Kullu amin wa antum bi khair', 'كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ', 'Semoga sepanjang tahun kalian dalam kebaikan.', 'Hari raya atau tahun baru Hijriah.'],
    ['ammabadu', 'surat', 'Amma badu', 'أَمَّا بَعْدُ', 'Adapun setelah itu.', 'Penghubung dari pembukaan ke isi pidato.'],
    ['wallahualam', 'surat', 'Wallahu alam bish-shawab', 'وَاللهُ أَعْلَمُ بِالصَّوَابِ', 'Allah lebih mengetahui yang benar.', 'Menutup penjelasan atau tulisan.'],
    ['muwaffiq', 'surat', 'Wallahul muwaffiq ila aqwamit thariq', 'وَاللهُ الْمُوَفِّقُ إِلَى أَقْوَمِ الطَّرِيْقِ', 'Allah yang memberi petunjuk ke jalan yang paling lurus.', 'Penutup pidato atau surat, sebelum salam.'],
    ['taufik', 'surat', 'Billahit taufiq wal hidayah', 'بِاللهِ التَّوْفِيْقُ وَالْهِدَايَةُ', 'Hanya dari Allah pertolongan dan petunjuk.', 'Penutup pidato atau surat, sebelum salam.']
  ];
  R.satu = [['﷽', 'Bismillahirrahmanirrahim'], ['ﷺ', 'Shallallahu alaihi wa sallam'], ['ﷻ', 'Jalla jalaluhu'], ['ﷲ', 'Allah'], ['۞', 'Hiasan']];
  R.cari = function (id) { return R.D.filter(function (d) { return d[0] === id; })[0]; };
  R.gundul = function (s) { return s.replace(/[\u064b-\u065f\u0670\u06d6-\u06dc]/g, ''); };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  R.kartu = function (d) { return '<article class="ar-k" data-id="' + d[0] + '"><p class="ar-t" lang="ar" dir="rtl">' + d[3] + '</p><h3>' + esc(d[2]) + '</h3><p class="ar-a">' + esc(d[4]) + '</p><p class="ar-w">' + esc(d[5]) + '</p><div class="actions"><button type="button" class="btn btn-primary btn-sm" data-salin="arab">Salin Arab</button><button type="button" class="btn btn-ghost btn-sm" data-salin="semua">Salin dengan arti</button><button type="button" class="btn btn-ghost btn-sm" data-gambar>Jadikan gambar</button><button type="button" class="btn btn-ghost btn-sm" data-dengar hidden>Dengarkan</button></div></article>'; };
  if (!A.register) return;
  var MUKA = [['Amiri', 'huruf-amiri.woff2', 'Amiri, klasik'], ['Sch Alatku', 'arab-scheherazade.woff2', 'Naskah tebal'], ['Kufi Alatku', 'arab-kufi.woff2', 'Kufi modern'], ['Ruqaa Alatku', 'arab-ruqaa.woff2', 'Ruqaa'], ['Messiri Alatku', 'arab-messiri.woff2', 'Bulat tebal']], SIAP = {};
  function muat(i) { var m = MUKA[i]; return SIAP[i] || (SIAP[i] = new FontFace(m[0], 'url(assets/' + m[1] + ')').load().then(function (f) { document.fonts.add(f); return m[0]; })); }
  function pasang(root) {
    var q = function (s) { return root.querySelector(s); }, qa = function (s) { return [].slice.call(root.querySelectorAll(s)); }, daftar = q('[data-daftar]'), cr = q('[data-cari]'), kel = '', kanvas = q('canvas'), suara = null, tm;
    muat(0).then(function () { root.classList.add('ar-siap'); }, function () {});
    function gundul() { return q('[data-gundul]').checked; }
    function lihat() { var g = gundul(); qa('.ar-k').forEach(function (k) { var d = R.cari(k.dataset.id); k.querySelector('.ar-t').textContent = g ? R.gundul(d[3]) : d[3]; }); }
    function saring() {
      if (!cr) return; var t = cr.value.toLowerCase().replace(/[^a-z\u0600-\u06ff ]/g, '').trim(), v = function (s) { return s.toLowerCase().replace(/[^a-z\u0600-\u06ff]/g, '').replace(/sy|sh/g, 's').replace(/dz|z/g, 'z').replace(/q|k/g, 'k').replace(/aa/g, 'a').replace(/ii/g, 'i').replace(/uu/g, 'u').replace(/gh/g, 'g').replace(/th/g, 't'); }, n = 0;
      qa('[data-daftar] .ar-k').forEach(function (k) { var d = R.cari(k.dataset.id), ok = (!kel || d[1] === kel) && (!t || v(d[2]).indexOf(v(t)) >= 0 || d[4].toLowerCase().indexOf(t) >= 0 || d[5].toLowerCase().indexOf(t) >= 0 || R.K[d[1]].toLowerCase().indexOf(t) >= 0 || R.gundul(d[3]).indexOf(R.gundul(t)) >= 0); k.hidden = !ok; if (ok) n++; }); q('[data-nihil]').hidden = n > 0;
    }
    if (cr) { cr.addEventListener('input', saring); qa('[data-kel]').forEach(function (b) { b.addEventListener('click', function () { kel = b.dataset.kel; qa('[data-kel]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); saring(); }); }); }
    q('[data-gundul]').addEventListener('change', function () { lihat(); gbr(); });
    // ---------- gambar ----------
    var ta = q('[data-tulis]'), lt = q('[data-latin]'), at = q('[data-arti]');
    function pecah(g, t, lb) { var K = t.split(/\s+/), L = [''], i; for (i = 0; i < K.length; i++) { var c = L[L.length - 1], n = c ? c + ' ' + K[i] : K[i]; if (g.measureText(n).width > lb && c) L.push(K[i]); else L[L.length - 1] = n; } return L; }
    async function gbr() {
      clearTimeout(tm); var ix = +q('[data-huruf]').value, nama; try { nama = await muat(ix); } catch (e) { nama = 'serif'; } var W = 1600, T = q('[data-uk]').value === 'kotak' ? 1600 : q('[data-uk]').value === 'lebar' ? 900 : 0, g = kanvas.getContext('2d'), w1 = q('[data-warna]').value, lr = q('[data-latar]').value, m = 110, ar = (gundul() ? R.gundul(ta.value) : ta.value).trim() || ' ', l = q('[data-pakai=latin]').checked ? lt.value.trim() : '', a = q('[data-pakai=arti]').checked ? at.value.trim() : '', z = 230, L, tg;
      g.font = '700 58px "Schibsted Grotesk", "Hanken Grotesk", Arial, sans-serif'; var LL = l ? pecah(g, l, W - 2 * m) : []; g.font = '400 48px "Hanken Grotesk", Arial, sans-serif'; var LA = a ? pecah(g, a, W - 2 * m) : [], bw = (LL.length ? 40 + LL.length * 72 : 0) + (LA.length ? 24 + LA.length * 62 : 0);
      function hit() { g.font = '700 ' + z + 'px "' + nama + '", "Noto Naskh Arabic", serif'; L = pecah(g, ar, W - 2 * m); tg = L.length * z * 1.75; } for (hit(); z > 60 && (L.length > 3 || (T && tg + bw > T - 130) || L.some(function (x) { return g.measureText(x).width > W - 2 * m; })); z -= 6) hit(); hit();
      var tot = tg + bw, H = T || Math.round(tot + 2 * 90); kanvas.width = W; kanvas.height = H;
      if (lr) { g.fillStyle = lr; g.fillRect(0, 0, W, H); } g.fillStyle = w1; g.textAlign = 'center'; g.textBaseline = 'middle'; var y = (H - tot) / 2; g.direction = 'rtl'; g.font = '700 ' + z + 'px "' + nama + '", "Noto Naskh Arabic", serif'; L.forEach(function (x) { g.fillText(x, W / 2, y + z * 0.88); y += z * 1.75; }); g.direction = 'ltr';
      if (LL.length) { y += 40; g.font = '700 58px "Schibsted Grotesk", "Hanken Grotesk", Arial, sans-serif'; LL.forEach(function (x) { g.fillText(x, W / 2, y + 36); y += 72; }); } if (LA.length) { y += 24; g.globalAlpha = 0.86; g.font = '400 48px "Hanken Grotesk", Arial, sans-serif'; LA.forEach(function (x) { g.fillText(x, W / 2, y + 31); y += 62; }); g.globalAlpha = 1; } kanvas.dataset.siap = String(Date.now());
    }
    function nanti() { clearTimeout(tm); tm = setTimeout(gbr, 160); }
    ['[data-tulis]', '[data-latin]', '[data-arti]', '[data-warna]', '[data-latar]', '[data-huruf]', '[data-uk]'].forEach(function (s) { q(s).addEventListener('input', nanti); }); qa('[data-pakai]').forEach(function (c) { c.addEventListener('change', gbr); });
    q('[data-latar]').addEventListener('change', function () { var o = this.selectedOptions[0]; if (o.dataset.tulis) q('[data-warna]').value = o.dataset.tulis; gbr(); });
    root.addEventListener('click', async function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var k = b.closest('.ar-k'), d = k && R.cari(k.dataset.id);
      if (b.dataset.salin === 'arab') A.copy(k.querySelector('.ar-t').textContent); else if (b.dataset.salin === 'semua') A.copy(k.querySelector('.ar-t').textContent + '\n' + d[2] + '\n"' + d[4] + '"'); else if (b.dataset.satu) A.copy(b.dataset.satu);
      else if ('gambar' in b.dataset) { ta.value = d[3]; lt.value = d[2]; at.value = d[4]; gbr(); q('[data-bengkel]').scrollIntoView({ block: 'start', behavior: 'smooth' }); } else if ('dengar' in b.dataset) { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(d[3]); u.lang = 'ar'; if (suara) u.voice = suara; u.rate = 0.8; speechSynthesis.speak(u); }
      else if ('png' in b.dataset) { await gbr(); kanvas.toBlob(function (x) { A.save(x, (lt.value.trim() || 'Tulisan Arab').replace(/[^\w ]/g, '').slice(0, 60) + '.png'); }, 'image/png'); } else if ('salingbr' in b.dataset) { await gbr(); try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': new Promise(function (s) { kanvas.toBlob(s, 'image/png'); }) })]); A.toast('Gambar disalin'); } catch (e) { A.toast('Browser ini belum bisa menyalin gambar. Unduh saja PNG-nya.'); } }
    });
    if (w.speechSynthesis) { var cekS = function () { suara = speechSynthesis.getVoices().filter(function (v) { return /^ar\b|^ar[-_]/i.test(v.lang); })[0] || null; if (suara) qa('[data-dengar]').forEach(function (b) { b.hidden = false; }); }; cekS(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', cekS); }
    var h = location.hash.slice(1); if (cr && h && R.cari(h)) { var el = q('.ar-k[data-id="' + h + '"]'); if (el) el.scrollIntoView({ block: 'center' }); } gbr();
  }
  ['tulisan-arab', 'tulisan-arab-bismillah', 'tulisan-arab-assalamualaikum', 'tulisan-arab-insyaallah', 'tulisan-arab-masyaallah', 'tulisan-arab-alhamdulillah', 'tulisan-arab-innalillahi', 'tulisan-arab-barakallah-fii-umrik', 'tulisan-arab-jazakallah', 'tulisan-arab-syafakallah'].forEach(function (k) { A.register(k, pasang); });
})(typeof window !== 'undefined' ? window : globalThis);
