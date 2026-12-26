// Belajar bahasa: irregular verb, nama dalam aksara lain, hiragana dan katakana.
import fs from 'node:fs';
import { fSeg, LU, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}';
// contoh nama dihitung dengan mesin yang sama seperti di halaman
const NB = (() => { const w = { Alatku: { h() {}, register() {} } }; new Function('window', fs.readFileSync(new URL('../../assets/t-namabahasa.js', import.meta.url), 'utf8'))(w); return w.Alatku.NB; })();
const NAMA = 'Agus Ahmad Andi Anisa Ayu Bagus Budi Dewi Dian Dimas Eko Fajar Fitri Hendra Indah Joko Lestari Muhammad Nur Putri Rahmat Ratna Rini Rizky Sari Siti Sri Wahyu Yudi Yusuf'.split(' ');
const barisNama = NAMA.map((n) => { const c = NB.mandarin(n, /^(Anisa|Ayu|Dewi|Fitri|Indah|Lestari|Putri|Ratna|Rini|Sari|Siti|Sri)$/.test(n)); return `<tr><td><b>${n}</b></td><td lang="ja">${NB.jepang(n)}</td><td lang="ko">${NB.korea(n)}</td><td lang="ar" dir="rtl">${NB.arab(n)}</td><td lang="zh">${c}</td><td lang="ru">${NB.rusia(n)}</td></tr>`; }).join('');
const PADANAN = `Ibrahim|Abraham|Abraham|Abraham;Yusuf, Yosef|Joseph|Josef|Joseph;Yahya, Yohanes|John|Johannes|Jean;Yakub|Jacob, James|Jakob|Jacques;Musa|Moses|Moses|Moïse;Daud|David|David|David;Sulaiman|Solomon|Salomo|Salomon;Ishak|Isaac|Isaak|Isaac;Yunus|Jonah|Jona|Jonas;Ilyas|Elijah|Elias|Élie;Harun|Aaron|Aaron|Aaron;Mikail|Michael|Michael|Michel;Iskandar|Alexander|Alexander|Alexandre;Petrus|Peter|Peter|Pierre;Paulus|Paul|Paul|Paul;Andreas|Andrew|Andreas|André;Lukas|Luke|Lukas|Luc;Markus|Mark|Markus|Marc;Matius|Matthew|Matthäus|Matthieu;Stefanus|Stephen|Stefan|Étienne;Yohana|Joan, Jane|Johanna|Jeanne;Maryam, Maria|Mary|Maria|Marie;Hawa|Eve|Eva|Ève;Elisabet|Elizabeth|Elisabeth|Élisabeth;Katarina|Catherine|Katharina|Catherine;Hana|Hannah, Ann|Hanna, Anna|Anne;Rahel|Rachel|Rahel|Rachel;Ester|Esther|Esther|Esther`.split(';').map((x) => x.split('|'));
const KN = `あ=a=あめ (ame), hujan;い=i=いぬ (inu), anjing;う=u=うみ (umi), laut;え=e=えき (eki), stasiun;お=o=おちゃ (ocha), teh;か=ka=かさ (kasa), payung;き=ki=き (ki), pohon;く=ku=くつ (kutsu), sepatu;け=ke=けむり (kemuri), asap;こ=ko=こども (kodomo), anak;さ=sa=さかな (sakana), ikan;し=shi=しお (shio), garam;す=su=すし (sushi), sushi;せ=se=せんせい (sensei), guru;そ=so=そら (sora), langit;た=ta=たまご (tamago), telur;ち=chi=ちず (chizu), peta;つ=tsu=つき (tsuki), bulan;て=te=て (te), tangan;と=to=とり (tori), burung;な=na=なつ (natsu), musim panas;に=ni=にく (niku), daging;ぬ=nu=ぬの (nuno), kain;ね=ne=ねこ (neko), kucing;の=no=のり (nori), rumput laut kering;は=ha=はな (hana), bunga;ひ=hi=ひと (hito), orang;ふ=fu=ふゆ (fuyu), musim dingin;へ=he=へや (heya), kamar;ほ=ho=ほし (hoshi), bintang;ま=ma=まど (mado), jendela;み=mi=みず (mizu), air;む=mu=むし (mushi), serangga;め=me=め (me), mata;も=mo=もり (mori), hutan;や=ya=やま (yama), gunung;ゆ=yu=ゆき (yuki), salju;よ=yo=よる (yoru), malam;ら=ra=らくだ (rakuda), unta;り=ri=りんご (ringo), apel;る=ru=るす (rusu), sedang tidak di rumah;れ=re=れいぞうこ (reizouko), kulkas;ろ=ro=ろうそく (rousoku), lilin;わ=wa=わたし (watashi), saya;を=o=penanda objek, selalu menempel di belakang kata benda;ん=n=ほん (hon), buku;ア=a=アイス (aisu), es krim;イ=i=イギリス (igirisu), Inggris;ウ=u=ウイルス (uirusu), virus;エ=e=エアコン (eakon), AC;オ=o=オレンジ (orenji), jeruk;カ=ka=カメラ (kamera), kamera;キ=ki=キロ (kiro), kilo;ク=ku=クラス (kurasu), kelas;ケ=ke=ケーキ (keeki), kue;コ=ko=コーヒー (koohii), kopi;サ=sa=サッカー (sakkaa), sepak bola;シ=shi=シャツ (shatsu), kemeja;ス=su=スプーン (supuun), sendok;セ=se=セーター (seetaa), sweter;ソ=so=ソース (soosu), saus;タ=ta=タクシー (takushii), taksi;チ=chi=チーズ (chiizu), keju;ツ=tsu=ツアー (tsuaa), tur;テ=te=テレビ (terebi), televisi;ト=to=トイレ (toire), toilet;ナ=na=ナイフ (naifu), pisau;ニ=ni=ニュース (nyuusu), berita;ヌ=nu=ヌードル (nuudoru), mi;ネ=ne=ネクタイ (nekutai), dasi;ノ=no=ノート (nooto), buku catatan;ハ=ha=ハンバーガー (hanbaagaa), burger;ヒ=hi=ヒーター (hiitaa), pemanas;フ=fu=フルーツ (furuutsu), buah;ヘ=he=ヘリコプター (herikoputaa), helikopter;ホ=ho=ホテル (hoteru), hotel;マ=ma=マスク (masuku), masker;ミ=mi=ミルク (miruku), susu;ム=mu=ムード (muudo), suasana;メ=me=メニュー (menyuu), menu;モ=mo=モデル (moderu), model;ヤ=ya=ヤード (yaado), yard;ユ=yu=ユニーク (yuniiku), unik;ヨ=yo=ヨーグルト (yooguruto), yoghurt;ラ=ra=ラジオ (rajio), radio;リ=ri=リボン (ribon), pita;ル=ru=ルール (ruuru), aturan;レ=re=レモン (remon), lemon;ロ=ro=ロボット (robotto), robot;ワ=wa=ワイファイ (waifai), Wi-Fi;ヲ=o=jarang dipakai dalam bacaan biasa;ン=n=パン (pan), roti`.split(';').map((x) => x.split('='));
const daftarKana = (l) => `<ul class="nb-daftar" data-kn>${l.map(([k, r, c]) => `<li data-k="${k}" data-c="${e(c)}"><b lang="ja">${k}</b><span>${r}: ${e(c)}</span></li>`).join('')}</ul>`;
// kelompok: A sama semua, B V2 = V3, C V1 = V3, D berbeda semua
const VERBA = `be|was, were|been|menjadi, adalah
beat|beat|beaten|memukul, mengalahkan
become|became|become|menjadi
begin|began|begun|mulai
bend|bent|bent|membungkuk, membengkokkan
bet|bet|bet|bertaruh
bind|bound|bound|mengikat
bite|bit|bitten|menggigit
bleed|bled|bled|berdarah
blow|blew|blown|meniup
break|broke|broken|memecahkan, rusak
breed|bred|bred|berkembang biak
bring|brought|brought|membawa
broadcast|broadcast|broadcast|menyiarkan
build|built|built|membangun
burst|burst|burst|meletus
buy|bought|bought|membeli
cast|cast|cast|melempar, memilih pemain
catch|caught|caught|menangkap
choose|chose|chosen|memilih
cling|clung|clung|berpegang erat
come|came|come|datang
cost|cost|cost|berharga, memakan biaya
creep|crept|crept|merayap
cut|cut|cut|memotong
deal|dealt|dealt|berurusan, membagikan
dig|dug|dug|menggali
do|did|done|melakukan
draw|drew|drawn|menggambar, menarik
drink|drank|drunk|minum
drive|drove|driven|mengemudi
eat|ate|eaten|makan
fall|fell|fallen|jatuh
feed|fed|fed|memberi makan
feel|felt|felt|merasa
fight|fought|fought|berkelahi, berjuang
find|found|found|menemukan
fit|fit|fit|pas, cocok
flee|fled|fled|melarikan diri
fly|flew|flown|terbang
forbid|forbade|forbidden|melarang
forecast|forecast|forecast|meramalkan
forget|forgot|forgotten|lupa
forgive|forgave|forgiven|memaafkan
freeze|froze|frozen|membeku
get|got|got, gotten|mendapat
give|gave|given|memberi
go|went|gone|pergi
grind|ground|ground|menggiling
grow|grew|grown|tumbuh
hang|hung|hung|menggantung
have|had|had|mempunyai
hear|heard|heard|mendengar
hide|hid|hidden|bersembunyi
hit|hit|hit|memukul, menabrak
hold|held|held|memegang
hurt|hurt|hurt|menyakiti
keep|kept|kept|menyimpan, menjaga
kneel|knelt|knelt|berlutut
know|knew|known|tahu, mengenal
lay|laid|laid|meletakkan
lead|led|led|memimpin
leave|left|left|meninggalkan, berangkat
lend|lent|lent|meminjamkan
let|let|let|membiarkan
lie|lay|lain|berbaring
light|lit|lit|menyalakan
lose|lost|lost|kehilangan, kalah
make|made|made|membuat
mean|meant|meant|berarti, bermaksud
meet|met|met|bertemu
mislead|misled|misled|menyesatkan
mistake|mistook|mistaken|salah mengira
misunderstand|misunderstood|misunderstood|salah paham
mow|mowed|mown, mowed|memotong rumput
overcome|overcame|overcome|mengatasi
overtake|overtook|overtaken|menyalip
pay|paid|paid|membayar
prove|proved|proven, proved|membuktikan
put|put|put|meletakkan
quit|quit|quit|berhenti
read|read|read|membaca
rebuild|rebuilt|rebuilt|membangun kembali
ride|rode|ridden|menunggangi, naik
ring|rang|rung|berdering
rise|rose|risen|terbit, naik
run|ran|run|berlari
say|said|said|berkata
see|saw|seen|melihat
seek|sought|sought|mencari
sell|sold|sold|menjual
send|sent|sent|mengirim
set|set|set|mengatur, terbenam
sew|sewed|sewn, sewed|menjahit
shake|shook|shaken|mengguncang
shave|shaved|shaved, shaven|mencukur
shed|shed|shed|meneteskan, menggugurkan
shine|shone|shone|bersinar
shoot|shot|shot|menembak
show|showed|shown|menunjukkan
shrink|shrank|shrunk|menyusut
shut|shut|shut|menutup
sing|sang|sung|bernyanyi
sink|sank|sunk|tenggelam
sit|sat|sat|duduk
sleep|slept|slept|tidur
slide|slid|slid|meluncur, bergeser
sow|sowed|sown, sowed|menabur benih
speak|spoke|spoken|berbicara
speed|sped|sped|melaju kencang
spend|spent|spent|menghabiskan
spin|spun|spun|berputar
split|split|split|membelah
spread|spread|spread|menyebar
spring|sprang|sprung|melompat, muncul
stand|stood|stood|berdiri
steal|stole|stolen|mencuri
stick|stuck|stuck|menempel
sting|stung|stung|menyengat
stink|stank|stunk|berbau busuk
strike|struck|struck|menghantam, mogok
strive|strove|striven|berupaya keras
swear|swore|sworn|bersumpah
sweep|swept|swept|menyapu
swell|swelled|swollen, swelled|membengkak
swim|swam|swum|berenang
swing|swung|swung|berayun
take|took|taken|mengambil
teach|taught|taught|mengajar
tear|tore|torn|merobek
tell|told|told|memberi tahu, menceritakan
think|thought|thought|berpikir
throw|threw|thrown|melempar
thrust|thrust|thrust|menusukkan, mendorong
tread|trod|trodden|menginjak
undergo|underwent|undergone|mengalami, menjalani
understand|understood|understood|memahami
undertake|undertook|undertaken|melaksanakan
undo|undid|undone|membatalkan, membuka
upset|upset|upset|membuat kesal
wake|woke|woken|bangun, membangunkan
wear|wore|worn|memakai
weave|wove|woven|menenun
weep|wept|wept|menangis
win|won|won|menang
wind|wound|wound|menggulung, memutar
withdraw|withdrew|withdrawn|menarik kembali
write|wrote|written|menulis
arise|arose|arisen|muncul, timbul
awake|awoke|awoken|terbangun
bear|bore|borne, born|menanggung, melahirkan
bid|bid|bid|menawar
burn|burnt, burned|burnt, burned|membakar
dream|dreamt, dreamed|dreamt, dreamed|bermimpi
learn|learnt, learned|learnt, learned|belajar
lean|leant, leaned|leant, leaned|bersandar
leap|leapt, leaped|leapt, leaped|melompat
smell|smelt, smelled|smelt, smelled|mencium bau
spell|spelt, spelled|spelt, spelled|mengeja
spill|spilt, spilled|spilt, spilled|menumpahkan
spoil|spoilt, spoiled|spoilt, spoiled|merusak, memanjakan
foresee|foresaw|foreseen|meramalkan
overhear|overheard|overheard|tidak sengaja mendengar
oversleep|overslept|overslept|kesiangan
redo|redid|redone|mengulang
rewrite|rewrote|rewritten|menulis ulang
sling|slung|slung|menyandang
slit|slit|slit|menyayat
spit|spat|spat|meludah
string|strung|strung|merangkai
unwind|unwound|unwound|bersantai, mengurai
uphold|upheld|upheld|menjunjung
withstand|withstood|withstood|bertahan terhadap
wring|wrung|wrung|memeras
foretell|foretold|foretold|meramalkan
outgrow|outgrew|outgrown|tumbuh melebihi
partake|partook|partaken|ikut serta
retell|retold|retold|menceritakan ulang
sublet|sublet|sublet|menyewakan ulang
typeset|typeset|typeset|menata huruf
withhold|withheld|withheld|menahan`.split('\n').map((l) => l.split('|')).sort((a, b) => a[0].localeCompare(b[0]));
const REGULER = `accept=menerima;add=menambahkan;agree=setuju;allow=mengizinkan;answer=menjawab;arrange=mengatur;arrive=tiba;ask=bertanya;bake=memanggang;believe=percaya;borrow=meminjam;brush=menyikat;call=memanggil;carry=membawa;change=mengubah;chat=mengobrol;clean=membersihkan;climb=memanjat;close=menutup;collect=mengumpulkan;compare=membandingkan;complain=mengeluh;cook=memasak;copy=menyalin;count=menghitung;cover=menutupi;create=menciptakan;cry=menangis;dance=menari;decide=memutuskan;delay=menunda;deliver=mengantarkan;describe=menggambarkan;destroy=menghancurkan;develop=mengembangkan;discuss=membahas;drop=menjatuhkan;enjoy=menikmati;enter=masuk;explain=menjelaskan;fail=gagal;fill=mengisi;finish=menyelesaikan;fix=memperbaiki;follow=mengikuti;greet=menyapa;guess=menebak;happen=terjadi;help=membantu;hope=berharap;hug=memeluk;hurry=bergegas;improve=meningkatkan;invite=mengundang;join=bergabung;jump=melompat;kick=menendang;kiss=mencium;knock=mengetuk;laugh=tertawa;like=menyukai;listen=mendengarkan;live=tinggal;look=melihat;love=mencintai;marry=menikahi;miss=merindukan;move=pindah;need=membutuhkan;offer=menawarkan;open=membuka;order=memesan;paint=mengecat;pass=lulus, melewati;plan=merencanakan;plant=menanam;play=bermain;pray=berdoa;prefer=lebih menyukai;prepare=menyiapkan;protect=melindungi;pull=menarik;push=mendorong;rain=hujan;reach=mencapai;receive=menerima;remember=mengingat;repair=memperbaiki;repeat=mengulangi;reply=membalas;rest=beristirahat;return=kembali;save=menyimpan;search=mencari;share=membagikan;shop=berbelanja;smile=tersenyum;start=memulai;stay=tinggal;stop=berhenti;study=belajar;talk=berbicara;thank=berterima kasih;touch=menyentuh;translate=menerjemahkan;travel=bepergian;try=mencoba;turn=berbelok;use=menggunakan;visit=mengunjungi;wait=menunggu;walk=berjalan;want=ingin;wash=mencuci;watch=menonton;water=menyiram;work=bekerja;worry=khawatir`.split(';').map((x) => x.split('='));
const gandaAkhir = new Set('chat drop hug plan prefer shop stop'.split(' '));
export const ed = (v) => (v === 'travel' ? 'travelled' : gandaAkhir.has(v) ? v + v.slice(-1) + 'ed' : /e$/.test(v) ? v + 'd' : /[^aiueo]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed');
const pola = ([a, b, c]) => (a === b && b === c ? 'A' : b === c ? 'B' : a === c ? 'C' : 'D');
export { VERBA, REGULER };
export default [
  {
    id: 'irregular-verb', cat: 'txt', ikon: 'languages', name: 'Irregular Verb dan Artinya', short: 'V1, V2, V3 lengkap dengan arti, suara, dan latihan.', kata: 'irregular verb v1 v2 v3 dan artinya 50 kata 100 kata lengkap regular verb kata kerja beraturan tidak beraturan bahasa inggris past tense past participle hafalan pdf latihan soal irregular verbs list',
    title: `Irregular Verb V1 V2 V3 dan Artinya, ${VERBA.length} Kata Lengkap`, desc: `Tabel ${VERBA.length} irregular verb V1, V2, V3 dan artinya, ditambah ${REGULER.length} regular verb. Bisa dicari, didengar pengucapannya, dilatih dengan kuis, dan diunduh PDF.`,
    js: ['gambar-anak.js', 't-verba.js'], malas: ['xlsx-tulis.js'],
    panel: `${fSeg('iv-tab', 'Mau apa?', [['tabel', 'Lihat tabel'], ['kuis', 'Latihan']], 'tabel')}
<div class="in-tab" data-tab="tabel"><div class="opts">${fSeg('iv-j', 'Kata kerja', [['ir', 'Irregular'], ['re', 'Regular']], 'ir')}<div class="field" data-pola-wadah><label class="label" for="iv-p">Pola</label><select id="iv-p" data-pola><option value="">Semua pola</option><option value="A">V1, V2, V3 sama (cut)</option><option value="B">V2 dan V3 sama (buy)</option><option value="C">V1 dan V3 sama (come)</option><option value="D">Ketiganya berbeda (go)</option></select></div><div class="field"><label class="label" for="iv-c">Cari kata atau arti</label><input type="search" id="iv-c" data-kata autocomplete="off" placeholder="went, pergi"></div></div><p class="hint" data-jumlah aria-live="polite"></p><div class="gulung iv-tabel" data-tabel></div><div class="actions"><button type="button" class="btn btn-primary" data-pdf>${LU('file-down')}Unduh PDF</button><button type="button" class="btn btn-ghost" data-xlsx>${LU('file-spreadsheet')}Unduh Excel</button></div></div>
<div class="in-tab" data-tab="kuis" hidden><div class="opts">${fSeg('iv-m', 'Cara menjawab', [['pilih', 'Pilihan ganda'], ['ketik', 'Ketik sendiri']], 'pilih')}<div class="field"><label class="label" for="iv-n">Bahan</label><select id="iv-n" data-bahan><option value="50">50 kata paling dasar</option><option value="100">100 kata</option><option value="0" selected>Semua irregular verb</option></select></div></div><div class="iv-kuis" data-kuis></div></div>${P}`,
    isi: `<h2>Tabel irregular verb V1, V2, V3 dan artinya</h2><details class="iv-buka"><summary>Buka tabel lengkapnya</summary><div class="gulung"><table class="tabel iv-t"><thead><tr><th>V1</th><th>V2</th><th>V3</th><th>Arti</th></tr></thead><tbody data-ir>${VERBA.map((v) => `<tr data-p="${pola(v)}"><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td><td>${e(v[3])}</td></tr>`).join('')}</tbody></table></div></details>
<h2>${REGULER.length} regular verb</h2><details class="iv-buka"><summary>Buka tabel lengkapnya</summary><div class="gulung"><table class="tabel iv-t"><thead><tr><th>V1</th><th>V2 dan V3</th><th>Arti</th></tr></thead><tbody data-re>${REGULER.map(([v, a]) => `<tr><td><b>${v}</b></td><td>${ed(v)}</td><td>${e(a)}</td></tr>`).join('')}</tbody></table></div></details>
<h2>Kapan memakai V1, V2, dan V3</h2>${tbl(['Bentuk', 'Dipakai untuk', 'Contoh'], [['V1', 'Kebiasaan dan setelah will, can, must, to', 'I <strong>go</strong> to school every day.'], ['V2', 'Kejadian yang sudah selesai (simple past)', 'I <strong>went</strong> to Bandung last week.'], ['V3', 'Setelah have, has, had, dan kalimat pasif', 'I have <strong>gone</strong> there twice.']])}<p>Dalam kalimat tanya dan negatif simple past, kata kerjanya kembali ke V1 karena sudah ada did: <em>Did you go?</em>, <em>I didn't go.</em></p>
<h2>Aturan menambah -ed</h2>${tbl(['Akhir kata', 'Aturannya', 'Contoh'], [['Umum', 'Tambah -ed', 'work, worked'], ['Berakhir e', 'Tambah -d', 'like, liked'], ['Konsonan + y', 'y menjadi -ied', 'study, studied'], ['Vokal + y', 'Tambah -ed', 'play, played'], ['Satu suku kata, konsonan-vokal-konsonan', 'Huruf akhir digandakan', 'stop, stopped']])}
<h2>Menghafal lebih cepat</h2><ul><li>Hafalkan per pola, bukan per abjad. Mulai dari yang ketiganya sama: cut, put, hit, shut.</li><li>Kelompokkan yang bunyinya mirip: sing, sang, sung; ring, rang, rung; drink, drank, drunk.</li><li>Ambil sepuluh kata sehari dan buat satu kalimat untuk tiap kata.</li></ul>`,
    how: ['Cari kata kerjanya, atau pilih pola tertentu.', 'Tekan ikon suara untuk mendengar pengucapannya.', 'Buka <strong>Latihan</strong> dan jawab sampai lancar.'],
    faq: [['Apa bedanya irregular verb dan regular verb?', 'Regular verb berubah dengan aturan tetap, yaitu ditambah -ed. Irregular verb tidak mengikuti aturan itu, jadi bentuk V2 dan V3-nya perlu dihafal.'], ['Kenapa ada dua bentuk seperti learnt dan learned?', 'Keduanya benar. Learnt lebih sering dipakai di Inggris, learned di Amerika.'], ['Read dibaca sama untuk V1, V2, dan V3?', 'Tulisannya sama, bunyinya berbeda. V1 dibaca "rid", sedangkan V2 dan V3 dibaca "red".'], ['Suaranya tidak keluar, kenapa?', 'Suara dibuat oleh perangkatmu. Kalau tidak ada suara bahasa Inggris, pasang dulu di pengaturan teks ke ucapan HP atau laptop.']],
    terkait: ['teks-ke-suara', 'buat-kuis', 'belajar-hiragana', 'belajar-mengetik', 'lembar-kerja-anak', 'sambung-kata'],
  },
  {
    id: 'nama-dalam-bahasa', cat: 'txt', ikon: 'globe', name: 'Nama Kamu dalam Bahasa Lain', short: 'Jepang, Korea, Arab, Mandarin, dan Rusia.', kata: 'nama kamu dalam bahasa jepang korea arab mandarin cina rusia inggris jerman prancis tulisan nama jepang nama korea hangul katakana kanji hanzi nama arab ubah nama ke huruf jepang translate nama',
    title: 'Nama Kamu dalam Bahasa Jepang, Korea, Arab, Mandarin', desc: 'Ketik namamu dan lihat tulisannya dalam aksara Jepang (katakana), Korea (hangul), Arab, Mandarin, dan Rusia, lengkap dengan cara membacanya. Bisa disalin atau diunduh.',
    js: ['t-namabahasa.js'],
    panel: `<div class="opts"><div class="field"><label class="label" for="nd-n">Nama</label><input type="text" id="nd-n" data-nama maxlength="40" autocomplete="off" placeholder="Rani"></div>${fSeg('nd-j', 'Untuk nama', [['L', 'Laki-laki'], ['P', 'Perempuan']], 'L')}</div><div class="nd-kisi" data-hasil-nama aria-live="polite"></div>${P}`,
    isi: `<h2>Contoh nama Indonesia dalam lima aksara</h2><div class="gulung"><table class="tabel nd-t"><thead><tr><th>Nama</th><th>Jepang</th><th>Korea</th><th>Arab</th><th>Mandarin</th><th>Rusia</th></tr></thead><tbody>${barisNama}</tbody></table></div><h2>Yang ditulis bunyinya, bukan artinya</h2><p>Nama orang tidak diterjemahkan. Orang Jepang menulis nama asing dengan katakana sesuai bunyinya, jadi Sari menjadi サリ, bukan kata Jepang yang berarti "inti". Hal yang sama berlaku untuk hangul dan karakter Mandarin.</p><ul><li><strong>Jepang</strong> tidak punya bunyi l dan konsonan mati selain n, sehingga Rahmat dibaca ra-fu-mat-to.</li><li><strong>Korea</strong> punya aturan resmi untuk nama Indonesia. Huruf h di tengah kata tidak ditulis, jadi Rahmat menjadi 라맛.</li><li><strong>Mandarin</strong> memilih satu dari banyak karakter yang bunyinya sama. Untuk perempuan biasanya dipakai karakter yang bernuansa lembut, seperti 娜 dan 莉.</li></ul><h2>Nama yang punya padanan di Eropa</h2><p>Beberapa nama berasal dari akar yang sama, sehingga punya bentuk sendiri di setiap bahasa.</p>${tbl(['Indonesia', 'Inggris', 'Jerman', 'Prancis'], PADANAN)}`,
    how: ['Ketik namamu.', 'Pilih laki-laki atau perempuan. Pilihan ini hanya memengaruhi karakter Mandarin.', 'Salin tulisannya, dengarkan, atau unduh sebagai gambar.'],
    faq: [['Bisa dipakai untuk tato?', 'Minta diperiksa penutur aslinya lebih dulu. Alat ini mengikuti aturan bunyi yang umum, tetapi satu nama bisa ditulis dengan beberapa cara.'], ['Kenapa nama Arab saya berbeda dari akta?', 'Nama yang berasal dari bahasa Arab ditulis dengan ejaan aslinya, sedangkan nama lain ditulis menurut bunyinya. Kalau di dokumen resmi sudah ada tulisannya, pakai yang di dokumen.'], ['Kenapa hasilnya kotak-kotak?', 'Perangkatmu belum punya huruf untuk bahasa itu. Di Windows, tambahkan lewat pengaturan bahasa. HP keluaran baru biasanya sudah lengkap.'], ['Bagaimana dengan aksara Jawa, Sunda, atau Bali?', 'Ada alatnya sendiri di Alatku: <a href="aksara-jawa.html">aksara Jawa</a>, <a href="aksara-sunda.html">aksara Sunda</a>, dan <a href="aksara-bali.html">aksara Bali</a>.']],
    terkait: ['belajar-hiragana', 'aksara-jawa', 'arab-melayu', 'nama-bayi', 'huruf-aesthetic', 'tanda-tangan'],
  },
  {
    id: 'belajar-hiragana', cat: 'acak', ikon: 'languages', name: 'Belajar Hiragana dan Katakana', short: 'Tabel lengkap, urutan goresan, kuis, dan lembar tulis.', kata: 'huruf hiragana dan katakana lengkap dan cara penulisannya tabel hiragana jepang belajar huruf jepang urutan menulis stroke order latihan menulis hiragana pdf ada berapa a sampai n kuis bahasa jepang',
    title: 'Huruf Hiragana dan Katakana Lengkap, Cara Menulisnya', desc: 'Tabel huruf hiragana dan katakana lengkap dengan animasi urutan goresan, cara membaca, contoh kata, kuis, dan lembar latihan menulis PDF. Gratis, langsung di browser.',
    js: ['gambar-anak.js', 'kana-data.js', 't-kana.js'],
    panel: `<div class="opts">${fSeg('ka-j', 'Huruf', [['hira', 'Hiragana'], ['kata', 'Katakana']], 'hira')}${fSeg('ka-tab', 'Mau apa?', [['tabel', 'Tabel'], ['kuis', 'Kuis'], ['lembar', 'Lembar tulis']], 'tabel')}</div>
<div class="in-tab" data-tab="tabel">${fSeg('ka-l', 'Kelompok', [['dasar', 'Dasar'], ['daku', 'Bertanda'], ['yoon', 'Gabungan']], 'dasar')}<div class="ka-dua"><div data-tabel></div><div class="ka-huruf" data-huruf></div></div></div>
<div class="in-tab" data-tab="kuis" hidden><div class="opts">${fSeg('ka-m', 'Arah soal', [['baca', 'Lihat huruf, pilih bacaan'], ['pilih', 'Lihat bacaan, pilih huruf']], 'baca')}<div class="field"><label class="label" for="ka-b">Bahan</label><select id="ka-b" data-bahan><option value="b1">Baris a</option><option value="b2">Baris a sampai ka</option><option value="b4">Baris a sampai ta</option><option value="b6">Baris a sampai ha</option><option value="dasar" selected>Semua huruf dasar</option><option value="daku">Huruf bertanda</option><option value="yoon">Huruf gabungan</option><option value="semua">Semuanya</option></select></div></div><div class="iv-kuis" data-kuis></div></div>
<div class="in-tab" data-tab="lembar" hidden><div class="opts"><div class="field"><label class="label" for="ka-r">Baris</label><select id="ka-r" data-baris>${['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa dan n'].map((x, i) => `<option value="${i}">Baris ${x}</option>`).join('')}<option value="semua">Semua huruf dasar</option><option value="daku">Huruf bertanda</option></select></div><div class="field"><label class="label" for="ka-p">Contoh untuk dijiplak</label><select id="ka-p" data-jiplak><option value="1">1 kotak</option><option value="3" selected>3 kotak</option><option value="7">Semua kotak</option></select></div></div><p class="hint" data-lembar-n></p><div class="ka-lembar" data-lembar></div><div class="actions tengah"><button type="button" class="btn btn-primary" data-lembar-pdf>${LU('file-down')}Unduh PDF</button><button type="button" class="btn btn-ghost" data-lembar-cetak>${LU('printer')}Cetak</button></div></div>${P}`,
    isi: `<h2>Huruf hiragana dan contoh katanya</h2>${daftarKana(KN.slice(0, 46))}<h2>Huruf katakana dan contoh katanya</h2>${daftarKana(KN.slice(46))}<h2>Hiragana dan katakana ada berapa?</h2>${tbl(['Kelompok', 'Jumlah', 'Contoh'], [['Huruf dasar', '46', 'あ, か, さ'], ['Bertanda dua garis atau lingkaran', '25', 'が, ざ, ぱ'], ['Gabungan dengan ya, yu, yo kecil', '33', 'きゃ, しゅ, りょ']])}<p>Katakana memiliki jumlah yang sama. Keduanya melambangkan bunyi yang sama, hanya bentuk dan pemakaiannya yang berbeda.</p><h2>Kapan memakai yang mana</h2><ul><li><strong>Hiragana</strong> untuk kata asli Jepang, akhiran kata kerja, dan partikel.</li><li><strong>Katakana</strong> untuk kata serapan, nama orang asing, nama negara, dan bunyi tiruan.</li><li><strong>Kanji</strong> untuk kata benda dan akar kata kerja. Pelajari setelah kedua huruf di atas lancar.</li></ul><h2>Bentuk yang sering tertukar</h2>${tbl(['Pasangan', 'Bedanya'], [['シ (shi) dan ツ (tsu)', 'Dua goresan pendek shi berjajar di kiri dan garis panjangnya ditarik ke atas. Pada tsu, goresannya berjajar di atas dan garis panjangnya ditarik ke bawah.'], ['ソ (so) dan ン (n)', 'Garis panjang so ditarik dari atas ke bawah, n dari bawah ke atas.'], ['ぬ (nu) dan め (me)', 'Nu berakhir dengan putaran kecil, me tidak.'], ['る (ru) dan ろ (ro)', 'Ru berakhir dengan putaran kecil, ro terbuka.'], ['は (ha) dan ほ (ho)', 'Ho punya satu garis mendatar lebih banyak di bagian kanan.']])}<p class="hint">Data urutan goresan: <a href="https://kanjivg.tagaini.net/" rel="noopener">KanjiVG</a>, karya Ulrich Apel, lisensi CC BY-SA 3.0.</p>`,
    how: ['Ketuk satu huruf di tabel untuk melihat urutan goresannya.', 'Tekan <strong>Coba tulis</strong>, lalu tiru dengan jari atau tetikus.', 'Uji hafalan di <strong>Kuis</strong>, dan cetak <strong>Lembar tulis</strong> untuk latihan di kertas.'],
    faq: [['Lebih dulu belajar hiragana atau katakana?', 'Hiragana. Huruf ini muncul di hampir semua kalimat. Katakana menyusul setelahnya.'], ['Berapa lama untuk hafal?', 'Dengan lima sampai sepuluh huruf sehari, banyak orang hafal hiragana dalam satu sampai dua minggu, asalkan diulang setiap hari.'], ['Apakah urutan goresan harus diikuti?', 'Sebaiknya ya. Bentuk hurufnya jadi lebih rapi dan tulisan tangan cepat tetap terbaca orang Jepang.'], ['Kenapa を dibaca o, bukan wo?', 'Huruf ini hanya dipakai sebagai partikel objek, dan dalam percakapan sekarang bunyinya sama dengan o.']],
    terkait: ['nama-dalam-bahasa', 'menebalkan-huruf-hijaiyah', 'irregular-verb', 'belajar-membaca', 'lembar-kerja-anak', 'aksara-jawa'],
  },
];
