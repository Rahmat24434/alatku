// Kumpulan ucapan dan web ucapan beranimasi (t-ucapan.js, kejutan.js). Teksnya di _src/ucapan.mjs.
import { DROP, F, fIsi, CEK, CHIPS, LU, e } from '../bantu.mjs';
import { UCAPAN, teksPolos } from '../ucapan.mjs';
const P = '{{PESAN}}', kini = new Date(Date.now() + 8 * 3600e3), T = { t: kini.getMonth() > 5 ? kini.getFullYear() + 1 : kini.getFullYear(), h: '1448' };
const PRIV = ['Apakah ucapanku disimpan?', 'Tidak. Semuanya diolah di browsermu sendiri.'];
const daftar = (grup, tema) => `<div class="uc-daftar">${grup.map(([n, l, t], i) => `<section data-grup="${i}"><h2>${e(n)}</h2><ul>${l.map((u) => `<li data-u="${/[[{]/.test(u) ? e(u) : ''}"${t && t !== tema ? ` data-t="${t}"` : ''}><p>${e(teksPolos(u, T))}</p></li>`).join('')}</ul></section>`).join('')}</div>`;
const halaman = (o) => ({
  cat: 'txt', tool: 'ucapan', js: ['kejutan.js', 't-ucapan.js'], ...o,
  panel: `<div class="opts"><div class="field"><label class="label" for="${o.id}-nama">Nama penerima</label><input type="text" id="${o.id}-nama" data-nama maxlength="40" placeholder="Boleh dikosongkan" autocomplete="off"></div><div class="field"><label class="label" for="${o.id}-dari">Dari</label><input type="text" id="${o.id}-dari" data-dari maxlength="60" placeholder="Namamu, boleh dikosongkan" autocomplete="off"></div></div>
<div class="chips" data-pilih><button type="button" data-v="" aria-pressed="true">Semua</button>${o.grup.map(([n], i) => `<button type="button" data-v="${i}" aria-pressed="false">${e(n)}</button>`).join('')}</div>
<div class="uc-hasil" data-kartu hidden></div>
${daftar(o.grup, o.atur.tema)}`,
  how: ['Isi nama penerima kalau ingin disebut di dalam ucapannya.', 'Pilih kelompok yang cocok, lalu salin atau kirim lewat WhatsApp.', 'Klik <strong>Jadikan gambar</strong> untuk status, atau <strong>Jadikan web ucapan</strong> untuk tautan beranimasi.'],
});
const ACARA = [['tahunbaru', 'party-popper', 'Tahun baru'], ['ulangtahun', 'cake', 'Ulang tahun'], ['pacar', 'heart', 'Untuk pacar'], ['nikah', 'gem', 'Pernikahan'], ['wisuda', 'graduation-cap', 'Wisuda'], ['lebaran', 'moon-star', 'Idul Fitri'], ['maaf', 'cloud-rain', 'Minta maaf'], ['makasih', 'flower-2', 'Terima kasih'], ['bayi', 'baby', 'Kelahiran bayi'], ['semangat', 'sun', 'Penyemangat'], ['natal', 'tree-pine', 'Natal']];
const K = 'kartu-ucapan-online';

// contoh resolusi: dibuat bisa diukur supaya mudah diperiksa
const RESOLUSI = [
  ['Keuangan', ['Mencatat pengeluaran setiap malam', 'Menabung 10 persen gaji di hari gajian', 'Punya dana darurat tiga kali pengeluaran bulanan', 'Melunasi satu utang yang paling kecil dulu', 'Tidak menambah cicilan baru sampai Juni', 'Jajan di luar paling banyak dua kali seminggu']],
  ['Kesehatan', ['Tidur sebelum jam 23.00 di hari kerja', 'Jalan kaki 30 menit, empat kali seminggu', 'Minum air putih delapan gelas sehari', 'Mengurangi minuman manis jadi seminggu sekali', 'Periksa gigi dan cek kesehatan sekali setahun', 'Berhenti merokok, dimulai dari mengurangi separuhnya']],
  ['Karier dan sekolah', ['Menyelesaikan skripsi bab demi bab sampai Juni', 'Belajar satu keterampilan baru tiap tiga bulan', 'Memperbarui CV dan melamar lima lowongan sebulan', 'Membaca satu buku setiap bulan', 'Belajar bahasa Inggris 15 menit sehari', 'Ikut satu pelatihan bersertifikat']],
  ['Ibadah dan diri sendiri', ['Salat tepat waktu', 'Membaca Al-Qur\'an satu halaman sehari', 'Bersedekah setiap Jumat, berapa pun nilainya', 'Beribadah bersama keluarga setiap minggu', 'Menulis tiga hal yang disyukuri sebelum tidur', 'Libur dari media sosial setiap hari Minggu']],
  ['Keluarga dan teman', ['Menelepon orang tua dua kali seminggu', 'Makan malam bersama tanpa HP', 'Mengajak keluarga jalan-jalan sekali tiap tiga bulan', 'Bertemu teman lama sekali sebulan', 'Mengucapkan terima kasih lebih sering']],
];
const R = 'resolusi-tahun-baru';

export default [
  {
    id: R, cat: 'txt', ikon: 'list-checks', name: `Resolusi ${T.t}`, short: 'Contoh resolusi, lalu jadikan gambar atau lembar centang.', kata: 'resolusi 2027 artinya contoh resolusi tahun baru untuk diri sendiri keuangan perusahaan kata kata resolusi target tahun ini goals',
    title: `Resolusi ${T.t}: Contoh, Arti, dan Pembuat Gambarnya`, desc: `Contoh resolusi ${T.t} untuk keuangan, kesehatan, karier, ibadah, dan keluarga. Pilih yang cocok, lalu jadikan gambar untuk status atau lembar centang bulanan.`,
    js: ['kejutan.js', 't-resolusi.js'],
    panel: `<div class="rs-daftar">${RESOLUSI.map(([n, l]) => `<h2>${n}</h2><div class="chips">${l.map((t) => `<button type="button" data-r aria-pressed="false">${e(t)}</button>`).join('')}</div>`).join('')}</div>
<div class="opts">${F('Tulis sendiri', `<div class="rs-tulis"><input type="text" id="${R}--sendiri" maxlength="90" placeholder="Misalnya: lari 5 km tanpa berhenti" autocomplete="off"><button type="button" class="btn btn-ghost" data-tambah>Tambah</button></div>`, { untuk: `${R}--sendiri` })}${fIsi(R, 'nama', 'Namamu', '', { maks: 40, contoh: 'Boleh dikosongkan' })}</div>
<ol class="flist" data-pilihan hidden></ol>${P}
<div data-hasil hidden><div class="chips" data-gaya><button type="button" data-v="malam" aria-pressed="true">Malam kota</button><button type="button" data-v="buku" aria-pressed="false">Buku kotak</button><button type="button" data-v="blok" aria-pressed="false">Warna cerah</button></div><div class="chips" data-ukuran><button type="button" data-v="1080x1920" aria-pressed="true">Status dan story</button><button type="button" data-v="1080x1350" aria-pressed="false">Feed 4:5</button></div><div class="uc-hasil" data-gambar></div>
<div class="actions"><button type="button" class="btn btn-primary" data-unduh>Unduh gambar</button><button type="button" class="btn btn-ghost" data-lembar>Lembar centang bulanan (PDF)</button><button type="button" class="btn btn-ghost" data-teks>Salin teks</button><button type="button" class="btn btn-ghost" data-bagi>Bagikan</button></div></div>`,
    isi: `<h2>Apa arti resolusi ${T.t}?</h2><p>Resolusi tahun baru adalah janji kepada diri sendiri tentang kebiasaan atau target yang ingin dicapai selama ${T.t}. Bedanya dengan harapan: resolusi punya tindakan yang jelas. "Ingin sehat" masih harapan, sedangkan "jalan kaki 30 menit, empat kali seminggu" sudah resolusi.</p><h2>Supaya tidak berhenti di Februari</h2><ul><li>Pilih tiga sampai lima saja. Resolusi yang terlalu banyak biasanya ditinggalkan semuanya.</li><li>Tulis yang bisa diukur, jadi kamu tahu sudah berhasil atau belum.</li><li>Tentukan harinya, misalnya setiap Jumat atau setiap tanggal gajian.</li><li>Kalau terlewat, lanjutkan besok. Tidak perlu menunggu bulan depan.</li></ul>`,
    how: ['Ketuk contoh yang cocok, atau tulis resolusimu sendiri.', 'Atur urutannya, lalu pilih gaya gambarnya.', 'Unduh gambarnya, atau cetak lembar centang bulanan dan tempel di dinding.'],
    faq: [['Berapa resolusi yang sebaiknya dibuat?', 'Tiga sampai lima sudah cukup. Di sini paling banyak sepuluh.'], ['Pilihanku hilang kalau halaman ditutup?', 'Tidak. Pilihanmu disimpan di browser perangkat ini saja.']],
    terkait: ['ucapan-tahun-baru', 'buat-planner', 'target-menabung', 'hitung-mundur', K],
  },
  {
    id: K, cat: 'kon', ikon: 'gift', name: 'Web Ucapan', short: 'Kirim tautan ucapan beranimasi dan bermusik.', kata: 'website ucapan ulang tahun website untuk pacar web ucapan kartu ucapan online digital link ucapan tahun baru 2027 animasi kembang api html ucapan tembak gebetan kejutan online birthday greeting link',
    title: 'Buat Website Ucapan: Ulang Tahun, Tahun Baru, Pacar', desc: 'Buat web ucapan beranimasi dalam semenit: kembang api tahun baru, kue ulang tahun yang lilinnya bisa ditiup, atau surat untuk pacar. Tinggal kirim tautannya.',
    js: ['foto.js', 'ucapan-teks.js', 'kejutan.js', 't-ucapan.js'],
    panel: `<div class="uc-acara" data-acara role="group" aria-label="Untuk acara apa?">${ACARA.map(([v, i, n], k) => `<button type="button" data-v="${v}" aria-pressed="${k === 0}">${LU(i)}<span>${n}</span></button>`).join('')}</div>
<div class="uc-kerja"><div class="uc-isian"><div class="opts">${fIsi(K, 'untuk', 'Untuk', '', { maks: 60, contoh: 'Nama penerima' })}${fIsi(K, 'dari', 'Dari', '', { maks: 60, contoh: 'Namamu' })}${fIsi(K, 'umur', 'Umur yang ke', '', { tipe: 'number', min: 1, atas: 150, contoh: 'Boleh kosong' })}</div>
${F('Pesan', `<textarea id="${K}--pesan" rows="6" maxlength="1500" placeholder="Tulis pesanmu. Kosongkan satu baris untuk pindah halaman."></textarea><select id="${K}--contoh" aria-label="Contoh pesan"></select>`, { untuk: `${K}--pesan`, lebar: true })}
<div class="opts">${fIsi(K, 'judul', 'Judul', '', { maks: 80 })}${fIsi(K, 'tanya', 'Pertanyaan di akhir', '', { maks: 120, attr: 'data-tanya', ket: 'Tombol "Tidak" akan kabur saat ditekan' })}${fIsi(K, 'jawab', 'Tulisan setelah dijawab ya', '', { maks: 200, attr: 'data-tanya', contoh: 'Boleh kosong' })}</div>${CEK(K, 'musik', 'Putar musik kotak lagu', true)}</div>
<div class="uc-hp"><div class="uc-layar" data-layar></div><button type="button" class="btn btn-ghost btn-sm" data-lanjut>Ketuk untuk melanjutkan pratinjau</button></div></div>
<div class="actions"><button type="button" class="btn btn-primary" data-wa>Kirim lewat WhatsApp</button><button type="button" class="btn btn-ghost" data-salin>Salin tautan</button><button type="button" class="btn btn-ghost" data-buka>Buka seperti penerima</button></div>${P}
<details class="uc-lebih"><summary>Mau pakai foto? Unduh sebagai file HTML</summary><p class="hint">Fotonya ikut di dalam satu file. Kirim filenya sebagai dokumen, lalu penerima membukanya di browser.</p>${DROP(K, { judul: 'Pilih foto', ket: 'Paling banyak 8 foto', banyak: true })}<div class="uc-fotos" data-foto></div><div class="actions"><button type="button" class="btn btn-ghost" data-html>Unduh file HTML</button></div></details>`,
    how: ['Pilih acaranya, lalu isi nama dan pesan. Contoh pesannya bisa dipilih.', 'Lihat pratinjaunya di gambar HP, ketuk untuk melanjutkan.', 'Klik <strong>Kirim lewat WhatsApp</strong> atau salin tautannya.'],
    faq: [['Di mana ucapanku disimpan?', 'Di dalam tautannya sendiri, bukan di server. Siapa pun yang punya tautannya bisa membukanya, jadi jangan menulis hal rahasia.'], ['Sampai kapan tautannya bisa dibuka?', 'Selama situs ini ada. Tautannya tidak punya masa berlaku.'], ['Lilinnya bisa ditiup sungguhan?', 'Bisa. Di acara ulang tahun, penerima menekan ikon mikrofon lalu meniup HP-nya. Kalau tidak mau, lilinnya cukup diketuk.'], ['Kenapa foto tidak bisa ikut di tautan?', 'Tautan hanya muat untuk tulisan. Untuk ucapan berfoto, pakai pilihan unduh file HTML di atas, atau buat videonya di <a href="video-ucapan.html">Video Ucapan</a>.']],
    terkait: ['hitung-mundur-tahun-baru', 'ucapan-ulang-tahun', 'ucapan-tahun-baru', 'video-ucapan', 'kartu-ucapan', 'buat-undangan'],
  },
  halaman({
    id: 'ucapan-tahun-baru', ikon: 'party-popper', name: `Ucapan Tahun Baru ${T.t}`, short: 'Siap salin untuk keluarga, teman, pacar, dan pelanggan.', grup: UCAPAN.tahunbaru, atur: { tema: 'tahunbaru' }, kata: 'ucapan selamat tahun baru 2027 bahasa inggris singkat islami lucu untuk pacar keluarga atasan pelanggan toko kata kata tahun baru gambar kartu happy new year',
    title: `Ucapan Tahun Baru ${T.t}: Singkat, Islami, Lucu, Inggris`, desc: `Kumpulan ucapan selamat tahun baru ${T.t} yang siap disalin: singkat, untuk keluarga, pacar, atasan, pelanggan, islami, lucu, dan bahasa Inggris. Bisa jadi gambar.`,
    faq: [['Kapan waktu yang tepat mengirimnya?', 'Malam 31 Desember atau pagi 1 Januari. Untuk atasan dan pelanggan, pagi hari lebih sopan.'], ['Bisa dijadikan gambar untuk status?', 'Bisa. Klik <strong>Jadikan gambar</strong> di bawah ucapannya, lalu pilih ukuran status.'], PRIV],
    terkait: ['hitung-mundur-tahun-baru', K, 'video-tahun-baru', 'resolusi-tahun-baru', 'kartu-ucapan', 'hitung-mundur'],
  }),
  halaman({
    id: 'ucapan-ulang-tahun', ikon: 'cake', name: 'Ucapan Ulang Tahun', short: 'Untuk teman, pacar, orang tua, anak, dan atasan.', grup: UCAPAN.ulangtahun, atur: { tema: 'ulangtahun' }, kata: 'ucapan selamat ulang tahun untuk teman pacar islami barakallah fii umrik ibu ayah anak suami istri atasan bahasa inggris lucu singkat happy birthday',
    title: 'Ucapan Ulang Tahun: untuk Teman, Pacar, Islami, Ibu', desc: 'Kumpulan ucapan selamat ulang tahun yang siap disalin untuk teman, pacar, suami, istri, orang tua, anak, dan atasan. Ada yang islami, lucu, dan bahasa Inggris.',
    faq: [['Apa arti barakallahu fii umrik?', 'Semoga Allah memberkahi umurmu. Untuk laki-laki sering ditulis "fii umrik", dan untuk perempuan "fii umriki".'], ['Bisa dikirim sebagai kejutan?', 'Bisa. Klik <strong>Jadikan web ucapan</strong>, lalu kirim tautannya. Penerima akan melihat kue dengan lilin yang bisa ditiup.'], PRIV],
    terkait: [K, 'video-ulang-tahun', 'kartu-ucapan', 'hitung-umur', 'ucapan-pernikahan'],
  }),
  halaman({
    id: 'ucapan-pernikahan', ikon: 'gem', name: 'Ucapan Pernikahan', short: 'Selamat menikah untuk sahabat, rekan, dan atasan.', grup: UCAPAN.nikah, atur: { tema: 'nikah' }, kata: 'ucapan selamat menikah pernikahan islami untuk sahabat teman kerja atasan bahasa inggris selamat menempuh hidup baru wedding tidak bisa hadir',
    title: 'Ucapan Selamat Menikah: Islami, untuk Sahabat, Singkat', desc: 'Kumpulan ucapan selamat menikah yang siap disalin: singkat, islami dengan doa, untuk sahabat, rekan kerja, atasan, dan untuk yang tidak bisa hadir.',
    faq: [["Apa arti barakallahu laka wa baraka 'alaika?", 'Doa untuk pengantin: semoga Allah memberkahimu di waktu senang dan susah, dan mengumpulkan kalian berdua dalam kebaikan. Diriwayatkan oleh Abu Dawud dan Tirmidzi.'], ['Berapa panjang yang pas untuk kartu hadiah?', 'Satu atau dua kalimat, ditambah nama lengkap pengirim supaya pengantin tahu siapa yang memberi.'], PRIV],
    terkait: [K, 'kartu-ucapan', 'buat-undangan', 'undangan-video', 'ucapan-ulang-tahun'],
  }),
  halaman({
    id: 'ucapan-duka-cita', ikon: 'flower', name: 'Ucapan Duka Cita', short: 'Belasungkawa yang sopan untuk semua agama.', grup: UCAPAN.duka, atur: {}, kata: 'ucapan turut berduka cita belasungkawa untuk orang meninggal islam kristen hindu innalillahi allahummaghfirlahu karangan bunga rekan kerja kata kata duka',
    title: 'Ucapan Duka Cita: Turut Berduka, Islam, Kristen, Hindu', desc: 'Ucapan turut berduka cita yang sopan dan siap disalin: umum, Islam, Kristen, Katolik, Hindu, Buddha, untuk teman dekat, rekan kerja, dan karangan bunga.',
    how: ['Pilih kelompok yang sesuai dengan agama atau kedekatanmu.', 'Klik <strong>Salin</strong> atau <strong>WhatsApp</strong>.', 'Ganti kata almarhum dengan almarhumah kalau yang wafat perempuan.'],
    faq: [['Apa bedanya lahu dan laha?', '<em>Allahummaghfir lahu</em> untuk laki-laki, dan <em>Allahummaghfir laha</em> untuk perempuan. Artinya: ya Allah, ampunilah dia.'], ['Apa yang sebaiknya tidak ditulis?', 'Hindari bertanya sebab meninggal, memberi nasihat supaya cepat ikhlas, atau membandingkan dengan musibah orang lain.'], PRIV],
    terkait: ['template-dokumen', 'hitung-selamatan', 'link-wa', 'buat-quotes', 'ucapan-pernikahan'],
  }),
  halaman({
    id: 'ucapan-idul-fitri', ikon: 'moon-star', name: 'Ucapan Idul Fitri 1448 H', short: 'Selamat Lebaran 2027, resmi, akrab, dan lucu.', grup: UCAPAN.lebaran, atur: { tema: 'lebaran' }, kata: 'ucapan idul fitri lebaran 2027 1448 h minal aidin wal faizin mohon maaf lahir batin taqabbalallahu minna wa minkum untuk keluarga atasan pelanggan bahasa inggris eid mubarak',
    title: 'Ucapan Idul Fitri 1448 H (Lebaran 2027) Siap Salin', desc: 'Kumpulan ucapan selamat Idul Fitri 1448 H atau Lebaran 2027 yang siap disalin: resmi, untuk keluarga, teman, pelanggan, lucu, dan bahasa Inggris.',
    faq: [['Apa arti taqabbalallahu minna wa minkum?', 'Semoga Allah menerima amal ibadah kami dan kalian. Para sahabat Nabi saling mengucapkannya saat hari raya.'], ['Kapan Idul Fitri 1448 H?', 'Menurut kalender libur nasional, 10 dan 11 Maret 2027. Pemerintah menetapkannya lewat sidang isbat.'], PRIV],
    terkait: [K, 'kartu-ucapan', 'template-story', 'buat-caption', 'ucapan-tahun-baru'],
  }),
  halaman({
    id: 'kumpulan-ucapan', ikon: 'message-square-heart', name: 'Kumpulan Ucapan', short: 'Wisuda, kelahiran, terima kasih, maaf, dan semangat.', atur: { tema: 'makasih' }, kata: 'ucapan selamat wisuda kelahiran bayi terima kasih permintaan maaf semangat cepat sembuh natal kata kata untuk pacar selamat hari jadi anniversary',
    grup: [[...UCAPAN.wisuda[0], 'wisuda'], [...UCAPAN.bayi[0], 'bayi'], [...UCAPAN.makasih[0], 'makasih'], [...UCAPAN.maaf[0], 'maaf'], [...UCAPAN.semangat[0], 'semangat'], [...UCAPAN.pacar[0], 'pacar'], [...UCAPAN.natal[0], 'natal']],
    title: 'Kumpulan Ucapan: Wisuda, Kelahiran, Terima Kasih, Maaf', desc: 'Ucapan siap salin untuk wisuda, kelahiran bayi, terima kasih, minta maaf, penyemangat, cepat sembuh, hari jadi, dan Natal. Bisa jadi gambar atau web ucapan.',
    faq: [['Boleh diubah?', 'Boleh. Salin, lalu tambahkan cerita kalian sendiri supaya terasa lebih tulus.'], PRIV],
    terkait: [K, 'ucapan-ulang-tahun', 'buat-caption', 'kartu-ucapan', 'buat-quotes'],
  }),
];
