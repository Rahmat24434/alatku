// Kalkulator fisika (assets/t-fisika.js) dan shio 2027 (assets/k-budaya.js).
import fs from 'node:fs';
import vm from 'node:vm';
import { e, LU } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const c = vm.createContext({ console }); c.window = c; c.globalThis = c;
for (const f of ['kalk.js', 'k-budaya.js', 't-fisika.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), c);
const A = c.Alatku, F = A.FIS, P = '{{PESAN}}', SH = A.SHIO;
const D0 = F.D[0], kolom = (v) => `<div class="field"><span class="label">${e(v.l)} (${F.simbol(v.k)})</span><div class="unit"><input type="text" value="${v.d}" aria-label="${e(v.l)}"><span>${F.U[v.u][0][0]}</span></div></div>`;
const rumus = F.T.map(([t], i) => `<h3>${t}</h3>${tbl(['Rumus', 'Bentuk', 'Keterangan'], F.D.filter((r) => r.t === i).map((r) => [`<a href="#${r.id}">${e(r.n)}</a>`, `<span class="fis-bentuk">${e(F.bentuk(r))}</span>`, e(r.v.map((v) => `${F.simbol(v.k)} = ${v.l.toLowerCase()}`).join(', '))]))}`).join('');
// tahun lahir tiap shio
const LAHIR = SH.nama.map((n, i) => { const L = []; for (let y = 1948; y <= 2027; y++) if (((y - 4) % 12 + 12) % 12 === i) L.push(y); return [n, L.join(', ')]; });
const lahir = (n) => LAHIR.find((x) => x[0] === n)[1];
const HB = ['Januari', 'Februari'], tg = (y) => { const m = SH.imlek[y - 1930]; return `${m % 100} ${HB[Math.floor(m / 100) - 1]} ${y}`; };
export default [
  {
    id: 'kalkulator-fisika', cat: 'hit', ikon: 'atom', name: 'Kalkulator Fisika', short: `${F.D.length} rumus fisika SMP dan SMA, lengkap dengan langkahnya.`, kata: 'kalkulator fisika online rumus fisika smp sma kelas 7 8 9 10 11 12 lengkap kecepatan percepatan gaya newton usaha energi kinetik potensial tekanan massa jenis kalor hukum ohm hambatan gelombang frekuensi lensa diketahui ditanya jawab pr fisika ipa',
    title: `Kalkulator Fisika Online: ${F.D.length} Rumus SMP dan SMA`, desc: 'Pilih rumus fisika, isi yang diketahui, dan lihat jawabannya lengkap dengan diketahui, ditanya, jawab. Dari gerak, gaya, energi, listrik, sampai fisika modern.',
    js: ['t-fisika.js'], tool: 'kalkulator-fisika',
    panel: `<div class="field"><label class="label" for="fis-cari">Cari rumus</label><input type="search" id="fis-cari" data-fcari placeholder="Misalnya ohm, jatuh bebas, kalor, atau gaya" autocomplete="off"></div>
<div class="chips fis-topik" data-topik aria-label="Topik"></div><div class="fis-rumus" data-rumus>${F.D.filter((r) => r.t === 0).map((r) => `<button type="button"><b>${e(r.n)}</b><span>${e(F.bentuk(r))}</span></button>`).join('')}</div>
<div class="fis-kerja" data-kerja><h2 data-nama>${e(D0.n)}</h2><p class="fis-besar" data-bentuk>${e(F.bentuk(D0))}</p><p class="hint" data-catat hidden></p>
<div class="field"><span class="label">Yang dicari</span><div class="chips fis-dicari" data-dicari><button type="button" aria-pressed="true">Kecepatan</button><button type="button">Jarak</button><button type="button">Waktu</button></div></div>
<div class="opts" data-kolom>${D0.v.slice(1).map(kolom).join('')}</div></div>
<div class="k-hasil" data-hasil aria-live="polite"></div><div class="actions" data-aksi hidden><button type="button" class="btn btn-primary" data-salin>${LU('copy')}Salin jawaban</button><button type="button" class="btn btn-ghost" data-kosong>Kosongkan isian</button></div>${P}`,
    isi: `<h2>Cara mengerjakan soal fisika</h2><ol><li>Tulis semua yang <strong>diketahui</strong> beserta satuannya.</li><li>Tulis apa yang <strong>ditanya</strong>.</li><li>Ubah satuannya ke satuan SI, misalnya km/jam ke m/s dan cm ke m.</li><li>Pilih rumus yang memuat semua besaran itu, masukkan angkanya, lalu hitung.</li><li>Tulis satuan di jawabannya dan periksa apakah masuk akal.</li></ol>
<h2>Daftar rumus fisika lengkap</h2><p>Klik nama rumusnya untuk langsung menghitung.</p>${rumus}
<h2>Tujuh besaran pokok dan satuan SI</h2>${tbl(['Besaran pokok', 'Satuan', 'Lambang'], [['Panjang', 'meter', 'm'], ['Massa', 'kilogram', 'kg'], ['Waktu', 'sekon', 's'], ['Suhu', 'kelvin', 'K'], ['Kuat arus listrik', 'ampere', 'A'], ['Jumlah zat', 'mol', 'mol'], ['Intensitas cahaya', 'kandela', 'cd']])}
<h2>Tetapan yang sering dipakai</h2>${tbl(['Tetapan', 'Nilai'], [['Percepatan gravitasi (g)', '9,8 m/s², di soal sering dibulatkan 10 m/s²'], ['Kecepatan cahaya (c)', '3 × 10⁸ m/s'], ['Tetapan gravitasi (G)', '6,67 × 10⁻¹¹ N·m²/kg²'], ['Tetapan Coulomb (k)', '9 × 10⁹ N·m²/C²'], ['Tetapan Planck (h)', '6,63 × 10⁻³⁴ J·s'], ['Tetapan gas (R)', '8,314 J/mol·K'], ['Kalor jenis air', '4.200 J/kg°C atau 1 kal/g°C'], ['Massa jenis air', '1.000 kg/m³ atau 1 g/cm³']])}`,
    how: ['Cari atau pilih rumusnya.', 'Pilih besaran yang dicari, lalu isi yang lain beserta satuannya.', 'Salin jawaban lengkap dengan diketahui, ditanya, dan jawab.'],
    faq: [['Bagaimana menulis angka pangkat sepuluh?', 'Tulis <strong>3×10^8</strong>, <strong>3.10^8</strong>, atau <strong>3e8</strong>. Untuk pangkat negatif, tulis 6,63×10^-34.'], ['Kenapa jawabannya sedikit beda dari buku?', 'Biasanya karena nilai g. Buku ada yang memakai 9,8 dan ada yang 10 m/s². Pilih lewat tombol di bawah isian gravitasinya.'], ['Apakah satuannya diubah sendiri?', 'Ya. Isi dalam km/jam, cm, gram, atau menit, lalu nilainya diubah ke satuan SI dan perubahannya ditulis di bagian diketahui.'], ['Boleh dipakai untuk mengerjakan PR?', 'Pakai untuk memeriksa jawaban dan memahami langkahnya. Coba kerjakan sendiri dulu supaya terbiasa.']],
    terkait: ['kalkulator-ilmiah', 'konversi-panjang', 'tabel-periodik', 'jangka-sorong', 'mikrometer-sekrup', 'kalkulator-molaritas'],
  },
  {
    id: 'shio-2027', cat: 'hit', kalk: 'shio-2027', ikon: 'sparkles', name: 'Shio 2027 & Ciong', short: 'Cek shiomu cocok atau ciong di tahun Kambing Api.', kata: 'shio 2027 tahun 2027 shio apa ciong 2027 shio ciong shio yang beruntung shio kambing api elemen unsur imlek 2027 tanggal berapa tolak ciong shio cocok feng shui',
    title: 'Shio 2027 Kambing Api: Shio Ciong, Cocok, dan Tahun Lahir', desc: 'Tahun 2027 shio Kambing Api, mulai Imlek 6 Februari 2027. Cek shiomu dari tanggal lahir, shio yang ciong dan cocok di 2027, serta tabel tahun lahir semua shio.',
    isi: `<h2>Tahun 2027 shio apa?</h2><p>Tahun 2027 adalah tahun <strong>Kambing Api</strong>, tahun 2578 dalam penanggalan Kongzili. Tahunnya dimulai saat Imlek, <strong>Sabtu, 6 Februari 2027</strong>, dan berakhir 25 Januari 2028. Sebelum 6 Februari masih tahun Kuda Api. Cap Go Meh jatuh pada 20 Februari 2027.</p><p>Imlek 2027 adalah libur nasional, dan Jumat, 5 Februari 2027 ditetapkan sebagai cuti bersama.</p>
<h2>Shio yang ciong di 2027</h2>${tbl(['Shio', 'Jenis ciong', 'Tahun lahir'], [['Kerbau', 'Ciong besar, berseberangan dengan Kambing', lahir('Kerbau')], ['Kambing', 'Tahun shio sendiri', lahir('Kambing')], ['Tikus', 'Ciong kecil', lahir('Tikus')], ['Anjing', 'Ciong kecil', lahir('Anjing')]])}<p>Dalam tradisi Tionghoa, shio yang ciong biasanya mengikuti sembahyang tolak ciong (Ci Suak) di kelenteng pada awal tahun Imlek, lalu menjalani tahunnya dengan lebih hati-hati. Ciong bukan berarti pasti sial.</p>
<h2>Shio yang cocok di 2027</h2>${tbl(['Shio', 'Hubungan dengan Kambing', 'Tahun lahir'], [['Kuda', 'Pasangan serasi', lahir('Kuda')], ['Kelinci', 'Satu kelompok serasi', lahir('Kelinci')], ['Babi', 'Satu kelompok serasi', lahir('Babi')]])}<p>Macan, Naga, Ular, Monyet, dan Ayam tidak punya hubungan khusus dengan Kambing, jadi dianggap netral.</p>
<h2>Urutan shio dan tahun lahirnya</h2>${tbl(['Shio', 'Tahun lahir'], LAHIR)}<p>Kalau kamu lahir di bulan Januari atau Februari, periksa tanggal Imlek tahun itu. Kelahiran sebelum Imlek masih memakai shio tahun sebelumnya.</p>
<h2>Tanggal Imlek dan shionya</h2>${tbl(['Imlek', 'Shio'], [2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031].map((y) => [tg(y), SH.nama[((y - 4) % 12 + 12) % 12] + ' ' + ['Kayu', 'Kayu', 'Api', 'Api', 'Tanah', 'Tanah', 'Logam', 'Logam', 'Air', 'Air'][((y - 4) % 10 + 10) % 10]]))}`,
    how: ['Isi tanggal lahirmu.', 'Pilih tahun yang ingin dilihat.', 'Lihat shio, unsur, dan hubungannya dengan tahun itu.'],
    faq: [['Shio apa yang paling beruntung di 2027?', 'Menurut tradisi, Kuda, Kelinci, dan Babi dianggap paling sejalan dengan tahun Kambing. Itu kepercayaan turun-temurun, bukan hitungan yang bisa dibuktikan.'], ['Apa bedanya shio dan unsur?', 'Shio berganti setiap 12 tahun, sedangkan unsur (Kayu, Api, Tanah, Logam, Air) berganti setiap dua tahun. Gabungannya baru berulang setelah 60 tahun, jadi Kambing Api terakhir adalah tahun 1967.'], ['Imlek 2027 tanggal berapa?', 'Sabtu, 6 Februari 2027.'], ['Kenapa shioku berbeda dari situs lain?', 'Banyak situs hanya melihat tahunnya. Di sini tanggal Imlek ikut dihitung, jadi tepat untuk kelahiran Januari dan Februari.']],
    terkait: ['cek-zodiak-shio', 'numerologi', 'kalkulator-weton', 'kartu-ucapan-online', 'hitung-umur'],
  },
];
