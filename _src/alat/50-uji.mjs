// Halaman tes perangkat.
import { area, seg, e } from './20-teks.mjs';
import { tbl } from './10-uang.mjs';
const KB = [
  [['Escape', 'Esc'], ['', '', 1], ['F1'], ['F2'], ['F3'], ['F4'], ['', '', 0.5], ['F5'], ['F6'], ['F7'], ['F8'], ['', '', 0.5], ['F9'], ['F10'], ['F11'], ['F12'], ['', '', 0.25], ['PrintScreen', 'PrtSc'], ['ScrollLock', 'ScrLk'], ['Pause']],
  [['Backquote', '`'], ...'1234567890'.split('').map((x) => ['Digit' + x, x]), ['Minus', '-'], ['Equal', '='], ['Backspace', 'Backspace', 2], ['', '', 0.25], ['Insert', 'Ins'], ['Home'], ['PageUp', 'PgUp'], ['', '', 0.25], ['NumLock', 'Num'], ['NumpadDivide', '/'], ['NumpadMultiply', '*'], ['NumpadSubtract', '-']],
  [['Tab', 'Tab', 1.5], ...'QWERTYUIOP'.split('').map((x) => ['Key' + x, x]), ['BracketLeft', '['], ['BracketRight', ']'], ['Backslash', '\\', 1.5], ['', '', 0.25], ['Delete', 'Del'], ['End'], ['PageDown', 'PgDn'], ['', '', 0.25], ['Numpad7', '7'], ['Numpad8', '8'], ['Numpad9', '9'], ['NumpadAdd', '+']],
  [['CapsLock', 'Caps', 1.75], ...'ASDFGHJKL'.split('').map((x) => ['Key' + x, x]), ['Semicolon', ';'], ['Quote', "'"], ['Enter', 'Enter', 2.25], ['', '', 3.5], ['Numpad4', '4'], ['Numpad5', '5'], ['Numpad6', '6'], ['', '', 1]],
  [['ShiftLeft', 'Shift', 2.25], ...'ZXCVBNM'.split('').map((x) => ['Key' + x, x]), ['Comma', ','], ['Period', '.'], ['Slash', '/'], ['ShiftRight', 'Shift', 2.75], ['', '', 1.25], ['ArrowUp', '↑'], ['', '', 1.25], ['Numpad1', '1'], ['Numpad2', '2'], ['Numpad3', '3'], ['NumpadEnter', 'Ent']],
  [['ControlLeft', 'Ctrl', 1.25], ['MetaLeft', 'Win', 1.25], ['AltLeft', 'Alt', 1.25], ['Space', 'Spasi', 6.25], ['AltRight', 'Alt', 1.25], ['MetaRight', 'Win', 1.25], ['ContextMenu', 'Menu', 1.25], ['ControlRight', 'Ctrl', 1.25], ['', '', 0.25], ['ArrowLeft', '←'], ['ArrowDown', '↓'], ['ArrowRight', '→'], ['', '', 0.25], ['Numpad0', '0', 2], ['NumpadDecimal', '.'], ['', '', 1]],
];
const papan = `<div class="gulung"><div class="kb" data-papan>${KB.map((b) => `<div>${b.map(([k, n, w]) => (k ? `<span data-kode="${k}"${w ? ` style="--w:${w}"` : ''}>${e(n || k)}</span>` : `<i style="--w:${w}"></i>`)).join('')}</div>`).join('')}</div></div>`;
const LEVEL = '<div class="level" data-level><i></i></div>';
export default [
  {
    id: 'tes-kecepatan-internet', cat: 'uji', ikon: 'gauge', name: 'Tes Kecepatan Internet', short: 'Ukur unduhan, unggahan, dan ping WiFi atau kuota.', kata: 'speedtest speed test wifi internet mbps ping download upload cek jaringan indihome',
    title: 'Speedtest: Tes Kecepatan Internet dan WiFi', desc: 'Ukur kecepatan unduhan, unggahan, ping, dan jitter internetmu langsung di browser tanpa aplikasi. Memakai jaringan server Cloudflare.',
    js: ['t-uji.js'],
    panel: `<div class="speed"><p class="speed-fase" data-fase aria-live="polite">Siap diukur</p><p class="speed-angka"><b data-besar>0</b> <span>Mbps</span></p>${LEVEL}<button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai tes</button></div>
<div class="tiles"><div class="tile"><span class="k">Unduhan</span><span class="v" data-o="unduh">-</span></div><div class="tile"><span class="k">Unggahan</span><span class="v" data-o="unggah">-</span></div><div class="tile"><span class="k">Ping</span><span class="v" data-o="ping">-</span></div><div class="tile"><span class="k">Jitter</span><span class="v" data-o="jitter">-</span></div></div>
<p class="msg" data-msg hidden></p><p class="hint">Satu kali tes memakai kuota. Di jaringan cepat bisa 100 MB lebih, jadi hati-hati kalau memakai paket data.</p>`,
    isi: `<h2>Berapa Mbps yang dibutuhkan?</h2>${tbl(['Kegiatan', 'Unduhan minimal per perangkat'], [['Chat dan media sosial', '1-3 Mbps'], ['Video HD 720p', '3-5 Mbps'], ['Video Full HD 1080p', '5-8 Mbps'], ['Video 4K', '20-25 Mbps'], ['Rapat video', '3-4 Mbps, unggah 3 Mbps'], ['Game online', '3-6 Mbps, ping di bawah 60 ms']], [1])}`,
    faq: [['Kenapa hasilnya di bawah paket yang kubayar?', 'Biasanya karena WiFi jauh dari router, banyak perangkat aktif, atau paketnya bertuliskan "hingga". Coba ukur lewat kabel LAN atau di dekat router, tanpa perangkat lain yang memakai internet.'], ['Apa bedanya Mbps dan MB/s?', 'Satu byte berisi 8 bit, jadi 40 Mbps setara 5 MB per detik saat mengunduh file.'], ['Ping bagus itu berapa?', 'Di bawah 30 ms sangat baik, 30 sampai 60 ms cukup untuk game, dan di atas 100 ms mulai terasa tertunda.'], ['Data apa yang dikirim?', 'Browser mengunduh dan mengirim data acak ke server Cloudflare. Kami tidak menerima atau menyimpan hasil tesmu.']],
    how: ['Hentikan unduhan dan streaming di perangkat lain.', 'Klik <strong>Mulai tes</strong> dan tunggu sekitar 20 detik.', 'Ulangi dua atau tiga kali di jam berbeda untuk gambaran yang adil.'],
    terkait: ['cek-ip', 'konversi-data', 'info-perangkat'],
  },
  {
    id: 'cek-ip', cat: 'uji', ikon: 'network', name: 'Cek Alamat IP Saya', short: 'IP publik, penyedia internet, dan perkiraan lokasi.', kata: 'what is my ip address ip publik provider isp lokasi alamat ip saya',
    title: 'Cek IP Saya: Alamat IP Publik, ISP, dan Lokasi', desc: 'Lihat alamat IP publik perangkatmu, IPv4 atau IPv6, nama penyedia internet, dan perkiraan lokasinya. Tanpa disimpan.',
    js: ['t-uji.js'],
    panel: `<div class="k-utama"><span class="k-label">Alamat IP publikmu</span><strong class="mono" data-ip>Memeriksa</strong></div>
<dl class="k-rinci" data-hasil></dl><p class="msg" data-msg hidden></p>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin IP</button><button type="button" class="btn btn-ghost" data-ulang>Periksa lagi</button></div>`,
    faq: [['Kenapa lokasinya tidak tepat?', 'Lokasi IP menunjukkan pusat jaringan penyedia internet, bukan rumahmu. Pengguna seluler di Kalimantan sering terbaca di Jakarta.'], ['Apakah orang bisa tahu alamat rumahku dari IP?', 'Tidak. Yang terlihat umum hanya penyedia internet dan perkiraan kota. Data pelanggan hanya bisa dibuka penyedia internet atas permintaan penegak hukum.'], ['Apa beda IP publik dan IP lokal?', 'IP publik dipakai di internet dan sama untuk semua perangkat di satu WiFi. IP lokal seperti 192.168.1.5 hanya berlaku di dalam rumah atau kantor.']],
    how: ['Buka halaman ini, alamat IP langsung muncul.', 'Untuk mengecek VPN, buka halaman ini sebelum dan sesudah VPN dinyalakan. IP-nya harus berbeda.'],
    terkait: ['tes-kecepatan-internet', 'info-perangkat', 'cek-operator'],
  },
  {
    id: 'tes-keyboard', cat: 'uji', ikon: 'keyboard', name: 'Tes Keyboard', short: 'Cek tombol laptop yang rusak atau macet.', kata: 'keyboard test cek tombol laptop rusak pc mati ghosting mechanical',
    title: 'Tes Keyboard Online: Cek Tombol Laptop yang Rusak', desc: 'Tekan setiap tombol dan lihat apakah terbaca. Cek tombol rusak, macet, atau ganda di laptop dan keyboard PC, lengkap dengan numpad.',
    js: ['t-uji.js'],
    panel: `<p class="ket-undi" data-akhir aria-live="polite">Tekan tombol apa saja</p>${papan}
<p class="hint" data-ket></p><div class="actions"><button type="button" class="btn btn-ghost" data-ulang>Ulangi dari awal</button></div>`,
    how: ['Tekan tombol satu per satu. Tombol yang terbaca berubah warna.', 'Tombol yang tetap berwarna padahal sudah dilepas berarti macet.', 'Tekan beberapa tombol bersamaan untuk melihat berapa yang bisa dibaca sekaligus.'],
    faq: [['Tombol Fn tidak terbaca, rusakkah?', 'Tidak. Fn diolah langsung oleh keyboard, jadi browser tidak bisa melihatnya. Tes saja fungsinya, misalnya mengatur volume.'], ['Ada tombol yang tidak merespons, bagaimana?', 'Bersihkan dulu dengan kuas atau udara tiup, lalu coba keyboard USB lain. Kalau keyboard lain normal, berarti keyboard laptopnya yang bermasalah.'], ['Bisa untuk HP?', 'Tidak, karena keyboard layar HP bekerja dengan cara berbeda. Pakai keyboard Bluetooth kalau ingin mencobanya.']],
    terkait: ['tes-mouse', 'tes-mengetik', 'tes-layar'],
  },
  {
    id: 'tes-mouse', cat: 'uji', ikon: 'mouse', name: 'Tes Mouse', short: 'Cek klik kiri, kanan, scroll, dan klik ganda.', kata: 'mouse test klik kiri kanan scroll double click rusak polling rate',
    title: 'Tes Mouse Online: Klik, Scroll, dan Double Click', desc: 'Cek semua tombol mouse, roda scroll, tombol samping, dan masalah klik ganda sendiri. Langsung di browser tanpa aplikasi.',
    js: ['t-uji.js'],
    panel: `<div class="uji-mouse" data-area><p>Klik kiri, kanan, tengah, dan gulir di kotak ini</p></div>
<div class="tiles">${[['kiri', 'Klik kiri'], ['tengah', 'Klik roda'], ['kanan', 'Klik kanan'], ['naik', 'Gulir naik'], ['turun', 'Gulir turun'], ['mundur', 'Tombol samping 1'], ['maju', 'Tombol samping 2']].map(([k, n]) => `<div class="tile" data-tb="${k}"><span class="k">${n}</span><b class="v">0</b></div>`).join('')}</div>
<p class="hint" data-ganda></p><p class="hint" data-hz>Gerakkan mouse di dalam kotak untuk melihat laju pembacaannya.</p>
<div class="actions"><button type="button" class="btn btn-ghost" data-ulang>Mulai dari nol</button></div>`,
    how: ['Klik setiap tombol di dalam kotak dan lihat angkanya bertambah satu.', 'Klik pelan satu kali. Kalau angkanya bertambah dua, tombolnya mulai rusak.', 'Putar roda ke atas dan ke bawah.'],
    faq: [['Kenapa mouse mengklik dua kali sendiri?', 'Sakelar kecil di bawah tombol sudah aus. Solusinya mengganti sakelar atau mouse. Sementara itu, tukar tombol kiri dan kanan di pengaturan Windows.']],
    terkait: ['tes-cps', 'tes-keyboard', 'tes-layar'],
  },
  {
    id: 'tes-cps', cat: 'uji', ikon: 'mouse-pointer-click', name: 'Tes CPS', short: 'Berapa klik per detik kecepatan jarimu.', kata: 'cps test klik per detik click speed minecraft jitter 5 detik 10 detik',
    title: 'CPS Test: Tes Kecepatan Klik per Detik', desc: 'Tes berapa klik per detik (CPS) dalam 1, 5, 10, 30, atau 60 detik. Rekormu tersimpan. Bisa di mouse, touchpad, dan layar sentuh.',
    js: ['t-uji.js'],
    panel: `${seg('lama', 'Lama tes', [['1', '1 detik'], ['5', '5 detik'], ['10', '10 detik'], ['30', '30 detik'], ['60', '60 detik']], '5')}
<div class="k-hasil polos" data-hasil></div><button type="button" class="uji-klik" data-area>Klik di sini untuk mulai</button><p class="hint" data-rekor></p>`,
    how: ['Pilih lama tesnya.', 'Klik area biru secepat mungkin. Waktu berjalan sejak klik pertama.'],
    faq: [['CPS rata-rata berapa?', 'Kebanyakan orang 5 sampai 7 klik per detik. Pemain game yang terlatih bisa 10 lebih.'], ['Kenapa jari terasa sakit?', 'Berhenti dulu. Klik cepat terlalu lama bisa membuat otot dan sendi jari meradang.']],
    terkait: ['tes-mouse', 'tes-mengetik', 'tes-keyboard'],
  },
  {
    id: 'tes-layar', cat: 'uji', ikon: 'monitor-smartphone', name: 'Tes Layar', short: 'Cek dead pixel dan bagian layar sentuh yang mati.', kata: 'dead pixel test layar sentuh touchscreen hp bekas lcd monitor cek shadow',
    title: 'Tes Layar HP dan Laptop: Dead Pixel dan Layar Sentuh', desc: 'Cek dead pixel, bayangan, dan bagian layar sentuh yang tidak merespons. Penting sebelum membeli HP atau laptop bekas.',
    js: ['t-uji.js'],
    panel: `<div class="actions"><button type="button" class="btn btn-primary btn-besar" data-mulai>Tes warna dan dead pixel</button><button type="button" class="btn btn-ghost btn-besar" data-sentuh>Tes layar sentuh</button></div><div data-layar hidden></div>`,
    how: ['<strong>Dead pixel</strong>: layar akan penuh satu warna. Ketuk untuk ganti warna, dan cari titik yang warnanya berbeda.', '<strong>Layar sentuh</strong>: usap seluruh layar sampai semua kotak hijau. Kotak yang tidak mau hijau berarti bagian itu mati.', 'Tekan Esc atau selesaikan semua warna untuk keluar.'],
    isi: `<h2>Membaca hasilnya</h2>${tbl(['Yang terlihat', 'Artinya'], [['Titik selalu hitam', 'Dead pixel, tidak bisa diperbaiki'], ['Titik selalu merah, hijau, atau biru', 'Stuck pixel, kadang hilang sendiri'], ['Bayangan ikon di layar putih atau abu-abu', 'Burn-in, sering di layar OLED'], ['Noda kuning atau gelap di tepi', 'Tekanan pada panel atau panel tiruan'], ['Baris kotak yang tidak bisa disentuh', 'Digitizer rusak']])}`,
    faq: [['Apakah dead pixel bisa diklaim garansi?', 'Tergantung merek. Banyak pabrik baru mengganti setelah jumlah titiknya melewati batas tertentu. Baca syarat garansimu dan laporkan secepatnya setelah membeli.']],
    terkait: ['tes-refresh-rate', 'tes-kamera', 'tes-speaker', 'info-perangkat'],
  },
  {
    id: 'tes-refresh-rate', cat: 'uji', ikon: 'monitor-up', name: 'Tes Refresh Rate (Hz)', short: 'Cek layar 60, 90, 120, atau 144 Hz.', kata: 'cek hz monitor hp fps test 60hz 120hz 144hz refresh rate',
    title: 'Tes Hz Layar: Cek Refresh Rate Monitor dan HP', desc: 'Cek refresh rate layar yang sedang aktif: 60, 90, 120, 144, atau 240 Hz, dengan pembanding gerakan 30, 60, dan maksimal.',
    js: ['t-uji.js'],
    panel: `<div class="k-utama tengah"><span class="k-label">Refresh rate layarmu sekarang</span><strong data-hz>Mengukur</strong><span class="k-ket" data-ket></span></div>
<div class="lintasan"><div><span>30 fps</span><i data-fps="30"></i></div><div><span>60 fps</span><i data-fps="60"></i></div><div><span>Maksimal</span><i data-fps="0"></i></div></div>`,
    how: ['Tunggu beberapa detik sampai angkanya stabil.', 'Pindahkan jendela ke monitor lain untuk mengukur monitor itu.', 'Perhatikan titik di bawah: makin tinggi fps, makin halus geraknya.'],
    faq: [['Monitorku 144 Hz tetapi terbaca 60 Hz?', 'Atur dulu di Windows: Settings, System, Display, Advanced display, lalu pilih 144 Hz. Pastikan juga memakai kabel DisplayPort atau HDMI yang mendukung.'], ['HP 120 Hz terbaca 60 Hz?', 'Banyak HP menurunkan Hz saat mode hemat baterai atau di browser tertentu. Matikan hemat baterai lalu coba lagi.']],
    terkait: ['tes-layar', 'info-perangkat', 'tes-mouse'],
  },
  {
    id: 'tes-mikrofon', cat: 'uji', ikon: 'mic', name: 'Tes Mikrofon', short: 'Cek mic laptop atau headset sebelum rapat.', kata: 'mic test cek mikrofon headset laptop zoom meet suara tidak masuk',
    title: 'Tes Mikrofon Online: Cek Mic Laptop dan Headset', desc: 'Cek apakah mikrofon laptop, headset, atau HP berfungsi. Lihat gelombang suara dan rekam 5 detik untuk mendengar hasilnya.',
    js: ['t-uji.js'],
    panel: `<div class="actions"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai tes</button><button type="button" class="btn btn-ghost" data-rekam disabled>Rekam 5 detik</button></div>
<div class="field" style="max-width:420px"><label class="label" for="mk-p">Mikrofon yang dipakai</label><select id="mk-p" data-pilih><option value="">Bawaan perangkat</option></select></div>
<p class="msg" data-msg hidden></p>${LEVEL}<canvas class="gelombang" width="900" height="140" aria-hidden="true"></canvas><audio controls data-putar hidden></audio>`,
    how: ['Klik <strong>Mulai tes</strong> dan izinkan mikrofon.', 'Bicara biasa. Garis dan bilah harus bergerak.', 'Rekam 5 detik untuk mendengar apakah suaranya jernih.'],
    faq: [['Apakah suaraku direkam situs ini?', 'Tidak. Rekaman 5 detik hanya ada di browsermu dan hilang saat halaman ditutup.'], ['Garisnya tidak bergerak?', 'Pilih mikrofon lain di daftar, cek tombol mute di headset, lalu buka pengaturan suara Windows dan pastikan volume input tidak nol.']],
    terkait: ['tes-speaker', 'tes-kamera', 'rekam-suara', 'pengukur-suara'],
  },
  {
    id: 'tes-kamera', cat: 'uji', ikon: 'webcam', name: 'Tes Kamera', short: 'Cek webcam laptop atau kamera HP.', kata: 'webcam test cek kamera laptop hp resolusi fps zoom cermin online',
    title: 'Tes Kamera Online: Cek Webcam Laptop dan Kamera HP', desc: 'Cek webcam laptop atau kamera HP: gambar, resolusi, dan jumlah gambar per detik. Bisa juga dipakai sebagai cermin dan mengambil foto.',
    js: ['t-uji.js'],
    panel: `<div class="actions"><button type="button" class="btn btn-primary btn-besar" data-mulai>Nyalakan kamera</button><button type="button" class="btn btn-ghost" data-foto disabled>Ambil foto</button><label class="check"><input type="checkbox" data-cermin> Tampilan cermin</label></div>
<div class="field" style="max-width:420px"><label class="label" for="cm-p">Kamera yang dipakai</label><select id="cm-p" data-pilih><option value="">Bawaan perangkat</option></select></div>
<p class="msg" data-msg hidden></p><video class="kotak-video" playsinline muted></video><p class="hint" data-info></p>`,
    how: ['Klik <strong>Nyalakan kamera</strong> dan izinkan.', 'Kalau ada beberapa kamera, pilih di daftar.', 'Lihat resolusi dan fps di bawah gambar.'],
    faq: [['Apakah gambarku dikirim ke server?', 'Tidak. Gambar hanya tampil di layarmu, dan foto hanya tersimpan kalau kamu mengunduhnya.'], ['Kamera hitam atau tidak terdeteksi?', 'Cek penutup kamera dan tombol privasi di keyboard. Tutup Zoom, Teams, atau aplikasi lain yang memakai kamera, lalu muat ulang halaman ini.']],
    terkait: ['tes-mikrofon', 'tes-layar', 'info-perangkat'],
  },
  {
    id: 'tes-speaker', cat: 'uji', ikon: 'speaker', name: 'Tes Speaker Kiri Kanan', short: 'Cek speaker, headset, dan nada 20-20.000 Hz.', kata: 'speaker test kiri kanan stereo headset earphone frekuensi hz bass suara',
    title: 'Tes Speaker dan Headset: Kiri, Kanan, dan Frekuensi', desc: 'Cek speaker kiri dan kanan, headset, dan earphone. Ada pembuat nada 20 sampai 20.000 Hz dan sapuan frekuensi untuk mencari suara pecah.',
    js: ['t-uji.js'],
    panel: `<div class="actions"><button type="button" class="btn btn-primary btn-besar" data-sisi="kiri">Kiri</button><button type="button" class="btn btn-primary btn-besar" data-sisi="kanan">Kanan</button><button type="button" class="btn btn-ghost btn-besar" data-sisi="dua">Bergantian</button></div><p class="hint" data-ket aria-live="polite">Kecilkan volume dulu, lalu naikkan pelan-pelan.</p>
<div class="field"><label class="label" for="sp-f">Pembuat nada</label><div class="slider"><input type="range" id="sp-f" data-f min="0" max="1000" value="448"><output style="min-width:84px"></output></div></div>
<div class="actions"><button type="button" class="btn btn-ghost" data-terus>Putar nada ini</button><button type="button" class="btn btn-ghost" data-sapu>Sapuan 40-16.000 Hz</button></div>`,
    how: ['Klik <strong>Kiri</strong>, lalu <strong>Kanan</strong>. Suaranya harus keluar dari sisi yang benar.', 'Kalau terbalik, posisi headset atau kabel speakernya tertukar.', 'Putar sapuan frekuensi. Suara yang bergetar atau pecah menandakan speaker rusak.'],
    faq: [['Hanya satu sisi yang bunyi?', 'Cek pengaturan keseimbangan suara (balance) di perangkat, lalu coba headset lain. Kalau headset lain normal, kabel atau speakernya yang rusak.'], ['Kenapa nada sangat rendah tidak terdengar di HP?', 'Speaker HP terlalu kecil untuk nada di bawah sekitar 200 Hz. Itu normal.']],
    terkait: ['tes-pendengaran', 'tes-mikrofon', 'keluarkan-air-speaker'],
  },
  {
    id: 'keluarkan-air-speaker', cat: 'uji', ikon: 'droplets', name: 'Suara Pengeluar Air Speaker', short: 'Getaran untuk mendorong air dari speaker HP.', kata: 'suara mengeluarkan air dari speaker hp kemasukan air fix my speaker',
    title: 'Suara Pengeluar Air dari Speaker HP', desc: 'Mainkan nada rendah untuk mendorong air keluar dari lubang speaker HP yang kena hujan atau jatuh ke air. Lengkap dengan langkah aman.',
    js: ['t-uji.js'],
    panel: `<div class="actions"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai</button></div><p class="hint" data-ket aria-live="polite">Setel volume media sampai penuh. Bunyinya 40 detik.</p>${LEVEL}`,
    how: ['Lap HP sampai kering dan lepaskan casing-nya.', 'Setel volume penuh dan arahkan speaker ke bawah.', 'Klik <strong>Mulai</strong>, lalu lap air yang keluar. Ulangi dua atau tiga kali.'],
    faq: [['Apa yang harus dilakukan kalau HP masuk air?', 'Matikan HP, jangan dicas, keluarkan kartu SIM, lap, lalu angin-anginkan minimal beberapa jam. Baru pakai nada ini untuk sisa air di speaker.'], ['Perlu direndam beras?', 'Tidak perlu. Beras lambat menyerap air dan debunya bisa masuk ke lubang HP. Udara mengalir atau silica gel lebih baik.'], ['Suaranya masih pelan setelah kering?', 'Kemungkinan ada kotoran atau speakernya rusak. Bawa ke tempat servis, jangan menusuk lubangnya dengan jarum.']],
    terkait: ['tes-speaker', 'tes-mikrofon', 'tes-layar'],
  },
  {
    id: 'tes-pendengaran', cat: 'uji', ikon: 'ear', name: 'Tes Pendengaran', short: 'Nada tertinggi yang masih kamu dengar.', kata: 'tes telinga frekuensi umur telinga hz hearing test nyamuk',
    title: 'Tes Pendengaran Online: Berapa Hz yang Kamu Dengar', desc: 'Nada naik perlahan dari 8.000 ke 20.000 Hz. Tekan saat tidak terdengar lagi untuk melihat batas pendengaran dan perkiraan umurnya.',
    js: ['t-uji.js'],
    panel: `<div class="k-utama tengah"><span class="k-label">Frekuensi sekarang</span><strong data-hz>8.000 Hz</strong></div><div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai</button></div><div class="k-hasil polos" data-hasil aria-live="polite"></div>`,
    how: ['Pakai headset di ruangan tenang. Setel volume sedang, jangan penuh.', 'Klik <strong>Mulai</strong> dan dengarkan nada yang makin tinggi.', 'Tekan tombol tepat saat nadanya tidak terdengar lagi.'],
    faq: [['Apakah ini pengganti pemeriksaan dokter?', 'Bukan. Hasilnya bergantung pada headset dan volume. Kalau sering meminta orang mengulang bicara, telinga berdenging, atau pendengaran turun mendadak, periksa ke dokter THT.'], ['Kenapa makin tua makin sulit mendengar nada tinggi?', 'Sel rambut halus di telinga dalam berkurang seiring umur dan paparan suara keras, dan tidak tumbuh lagi. Kecilkan volume earphone untuk menjaganya.']],
    terkait: ['tes-speaker', 'pengukur-suara', 'tes-mikrofon'],
  },
  {
    id: 'pengukur-suara', cat: 'uji', ikon: 'audio-lines', name: 'Pengukur Suara (dB)', short: 'Perkiraan kebisingan ruangan dalam desibel.', kata: 'sound level meter desibel db kebisingan pengukur suara online',
    title: 'Pengukur Desibel Online: Ukur Kebisingan Suara', desc: 'Ukur perkiraan kebisingan dalam desibel (dB) lewat mikrofon HP atau laptop, dengan nilai tertinggi, rata-rata, dan pembandingnya.',
    js: ['t-uji.js'],
    panel: `<div class="k-utama tengah"><span class="k-label">Tingkat suara</span><strong data-db>- dB</strong><span class="k-ket" data-ket></span></div>${LEVEL}<p class="msg" data-msg hidden></p>
<div class="actions tengah"><button type="button" class="btn btn-primary btn-besar" data-mulai>Mulai mengukur</button></div>
<div class="field" style="max-width:420px"><label class="label" for="ps-k">Penyesuaian</label><div class="slider"><input type="range" id="ps-k" data-kal min="-30" max="30" value="0"><output></output></div><p class="hint">Setiap mikrofon berbeda. Cocokkan dengan alat ukur asli kalau ada.</p></div>`,
    isi: `<h2>Pembanding tingkat suara</h2>${tbl(['Suara', 'Desibel'], [['Bisikan', '30 dB'], ['Percakapan', '60 dB'], ['Jalan ramai', '80-85 dB'], ['Mesin bor, klakson dekat', '95-100 dB'], ['Konser, sound horeg', '110 dB ke atas']], [1])}<p>Mendengar suara 85 dB lebih dari 8 jam sehari bisa merusak telinga. Setiap naik 3 dB, batas waktu amannya berkurang setengah.</p>`,
    faq: [['Bisa dipakai untuk bukti pengaduan?', 'Tidak. Untuk itu perlu sound level meter yang dikalibrasi, biasanya dari dinas lingkungan hidup. Alat ini hanya untuk perkiraan.']],
    how: ['Klik <strong>Mulai mengukur</strong> dan izinkan mikrofon.', 'Letakkan HP di tempat yang ingin diukur, jangan menutup lubang mikrofonnya.'],
    terkait: ['tes-mikrofon', 'tes-pendengaran', 'tes-speaker'],
  },
  {
    id: 'tes-mengetik', cat: 'uji', ikon: 'type', name: 'Tes Kecepatan Mengetik', short: 'Kata per menit dengan teks bahasa Indonesia.', kata: 'typing test wpm 10 jari kecepatan ketik bahasa indonesia latihan mengetik kpm',
    title: 'Tes Kecepatan Mengetik 10 Jari Bahasa Indonesia', desc: 'Tes kecepatan mengetik dalam kata per menit (WPM) dengan teks bahasa Indonesia, 30 detik sampai 5 menit. Lihat ketepatan dan kesalahanmu.',
    js: ['t-uji.js'],
    panel: `${seg('lama', 'Lama tes', [['30', '30 detik'], ['60', '1 menit'], ['120', '2 menit'], ['300', '5 menit']], '60')}
<div class="k-hasil polos" data-hasil></div><p class="teks-ketik" data-teks></p>
<textarea data-isi rows="3" placeholder="Ketik teks di atas di sini" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Tempat mengetik"></textarea>
<div class="actions"><button type="button" class="btn btn-ghost" data-ulang>Ulangi dengan teks lain</button></div>`,
    isi: `<h2>Patokan kecepatan</h2>${tbl(['Kata per menit', 'Setara'], [['di bawah 25', 'pemula, masih melihat keyboard'], ['25-40', 'rata-rata'], ['40-60', 'lancar, cukup untuk staf administrasi'], ['60-80', 'cepat'], ['di atas 80', 'sangat cepat']])}
<h2>Posisi sepuluh jari</h2><p>Jari kiri di A S D F dan jari kanan di J K L ; dengan ibu jari di spasi. Tonjolan kecil di huruf F dan J membantu menemukan posisi tanpa melihat. Utamakan ketepatan dulu, kecepatan akan ikut naik.</p>`,
    faq: [['Bagaimana kecepatannya dihitung?', 'Jumlah huruf yang benar dibagi 5, lalu dibagi lama waktunya dalam menit. Cara ini dipakai di hampir semua tes mengetik.']],
    how: ['Pilih lama tesnya.', 'Mulai mengetik. Waktu berjalan sejak huruf pertama.', 'Huruf yang salah berwarna merah. Boleh dihapus dan diperbaiki.'],
    terkait: ['tes-keyboard', 'tes-cps', 'pomodoro'],
  },
  {
    id: 'info-perangkat', cat: 'uji', ikon: 'smartphone', name: 'Cek Spesifikasi Perangkat', short: 'Sistem, browser, layar, RAM, dan kartu grafis.', kata: 'cek spek hp laptop resolusi layar user agent browser ram gpu android versi',
    title: 'Cek Spesifikasi HP dan Laptop Langsung di Browser', desc: 'Lihat sistem operasi, versi browser, resolusi layar, RAM, inti prosesor, kartu grafis, baterai, dan user agent perangkatmu tanpa aplikasi.',
    js: ['t-uji.js'],
    panel: '<dl class="k-rinci" data-hasil></dl><div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin semua</button></div>',
    how: ['Buka halaman ini di perangkat yang ingin dicek.', 'Klik <strong>Salin semua</strong> untuk dikirim ke teknisi atau penjual.'],
    faq: [['Kenapa RAM tertulis 8 GB atau lebih?', 'Browser hanya boleh menyebut angka sampai 8 GB demi privasi. Untuk angka tepat, buka pengaturan perangkat.'], ['Apakah data ini dikirim ke situs?', 'Tidak. Semua dibaca di perangkatmu dan hanya ditampilkan untukmu.']],
    terkait: ['cek-ip', 'tes-layar', 'tes-refresh-rate'],
  },
  {
    id: 'tes-gamepad', cat: 'uji', ikon: 'gamepad-2', name: 'Tes Stik Game', short: 'Cek tombol, analog, dan drift stik PS atau Xbox.', kata: 'gamepad tester stik ps4 ps5 xbox drift analog joystick usb',
    title: 'Tes Stik PS dan Xbox Online: Cek Tombol dan Drift', desc: 'Cek tombol, analog, dan drift stik PS4, PS5, Xbox, atau USB langsung di browser. Colokkan lalu tekan tombol apa saja.',
    js: ['t-uji.js'],
    panel: '<p class="msg" data-msg>Sambungkan stik lewat USB atau Bluetooth, lalu tekan salah satu tombolnya.</p><div data-hasil></div><div class="actions"><button type="button" class="btn btn-ghost" data-getar>Tes getar</button></div>',
    how: ['Sambungkan stik ke komputer.', 'Tekan semua tombol dan putar kedua analog.', 'Lepaskan analog. Kalau angkanya tidak kembali mendekati 0, stiknya mengalami drift.'],
    faq: [['Berapa drift yang masih wajar?', 'Sampai sekitar 0,08 biasanya tidak terasa di game. Di atas 0,15 karakter bisa bergerak sendiri.']],
    terkait: ['tes-mouse', 'tes-keyboard', 'tes-cps'],
  },
  {
    id: 'waterpass', cat: 'uji', ikon: 'ruler-dimension-line', name: 'Waterpass Online', short: 'Cek kemiringan meja atau pigura dengan HP.', kata: 'waterpass digital kemiringan level hp tukang datar rata bubble',
    title: 'Waterpass Online: Ukur Kemiringan dengan HP', desc: 'Pakai HP sebagai waterpass untuk mengecek kerataan meja, rak, mesin cuci, dan pigura. Ada titik nol yang bisa disesuaikan.',
    js: ['t-uji.js'],
    panel: `<div class="wp"><div class="wp-bidang"><i data-gelembung></i></div></div><div class="tiles"><div class="tile"><span class="k">Kiri-kanan</span><span class="v" data-x>0°</span></div><div class="tile"><span class="k">Depan-belakang</span><span class="v" data-y>0°</span></div></div>
<p class="msg" data-msg hidden></p><div class="actions"><button type="button" class="btn btn-primary" data-izin hidden>Izinkan sensor</button><button type="button" class="btn btn-ghost" data-nol>Jadikan titik nol</button><button type="button" class="btn btn-ghost" data-asal>Kembalikan</button></div>`,
    how: ['Buka di HP dan letakkan di permukaan yang ingin diperiksa.', 'Gelembung hijau di tengah berarti rata.', 'Kamera HP yang menonjol membuat HP miring. Letakkan di tempat yang pasti rata dulu, lalu tekan <strong>Jadikan titik nol</strong>.'],
    faq: [['Seberapa teliti?', 'Sekitar setengah sampai satu derajat, cukup untuk pigura dan rak. Untuk pasang keramik dan pondasi, tetap pakai waterpass tukang.']],
    terkait: ['penggaris-online', 'kebutuhan-keramik', 'info-perangkat'],
  },
  {
    id: 'penggaris-online', cat: 'uji', ikon: 'ruler', name: 'Penggaris Online', short: 'Penggaris cm dan inci ukuran asli di layar.', kata: 'penggaris online cm mm inci ukuran asli ruler layar hp',
    title: 'Penggaris Online Ukuran Asli: cm, mm, dan Inci', desc: 'Penggaris di layar dengan ukuran sebenarnya setelah dicocokkan dengan kartu ATM atau KTP. Ukur benda kecil dalam cm, mm, dan inci.',
    js: ['t-uji.js'],
    panel: `${seg('arah', 'Arah', [['datar', 'Mendatar'], ['tegak', 'Menurun']], 'datar')}<div class="penggaris" data-wadah><canvas role="img" aria-label="Penggaris"></canvas></div>
<div class="field"><label class="label" for="pg-a">Cocokkan dulu: tempelkan KTP atau kartu ATM ke layar, lalu geser sampai ukurannya sama</label><div class="slider"><button type="button" class="icon-btn" data-geser="-1" aria-label="Kecilkan sedikit">-</button><input type="range" id="pg-a" data-atur min="200" max="1000" value="378"><button type="button" class="icon-btn" data-geser="1" aria-label="Besarkan sedikit">+</button></div></div>
<div class="kartu-ukur" data-kartu>KTP atau kartu ATM<br>8,56 × 5,4 cm</div>`,
    how: ['Tempelkan KTP, SIM, atau kartu ATM ke gambar kartu di layar. Di HP, pegang kartunya tegak.', 'Geser sampai lebarnya persis sama. Cukup sekali, pengaturannya tersimpan.', 'Letakkan benda di atas layar dan baca angkanya.'],
    faq: [['Kenapa harus dicocokkan?', 'Browser tidak tahu ukuran fisik layarmu. Semua KTP, SIM, dan kartu ATM ukurannya sama, 85,6 mm, jadi pas untuk patokan.'], ['Ukurannya berubah setelah diperbesar?', 'Ya. Kembalikan zoom browser ke 100% atau cocokkan lagi.']],
    terkait: ['konversi-panjang', 'ukuran-cincin', 'waterpass'],
  },
];
