#!/usr/bin/env python3
"""Membuat semua template Excel Alatku ke assets/excel/. Jalankan: python3 _src/excel.py [nama ...]
Rumus dihitung LibreOffice lalu nilainya ditanam ke berkas, supaya pratinjau di HP dan Google Drive tidak kosong."""
import os, sys, re, zipfile, shutil, subprocess, tempfile, datetime as dt, json
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as K
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule, CellIsRule, DataBarRule
from openpyxl.chart import BarChart, PieChart, LineChart, Reference
from openpyxl.chart.label import DataLabelList

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KE = os.path.join(AKAR, 'assets', 'excel')
RP = '"Rp"#,##0;[Red]-"Rp"#,##0;"-"'
AG = '#,##0;[Red]-#,##0;"-"'
TG = 'dd/mm/yyyy'
PS = '0.0%'
BIRU, HIJAU, UNGU, JINGGA, MERAH, TOSKA, ABU = '1F4E8C', '1B7A4B', '5B3AA8', 'C4571A', 'A3283A', '0F6E74', '3B4557'
MUDA = {BIRU: 'E6EEF9', HIJAU: 'E4F3EA', UNGU: 'EEE9F9', JINGGA: 'FCEBDF', MERAH: 'F9E5E8', TOSKA: 'E0F1F2', ABU: 'ECEFF4'}
ISI = 'FFFBE6'   # sel yang diisi pengguna
BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
TIPIS = Side(style='thin', color='C9D1DE')
KOTAK = Border(left=TIPIS, right=TIPIS, top=TIPIS, bottom=TIPIS)
LIBUR27 = json.load(open(os.path.join(AKAR, '_src', 'libur2027.json'), encoding='utf-8'))

def isi(c): return PatternFill('solid', fgColor=c)
def tulis(ws, r, c, v=None, tebal=False, warna=None, latar=None, f=None, rata=None, tegak='center', bungkus=False, garis=False, uk=None, miring=False):
    x = ws.cell(r, c)
    if v is not None: x.value = v
    x.font = Font(name='Calibri', size=uk or 11, bold=tebal, italic=miring, color=warna or '1E2636')
    if latar: x.fill = isi(latar)
    if f: x.number_format = f
    x.alignment = Alignment(horizontal=rata, vertical=tegak, wrap_text=bungkus)
    if garis: x.border = KOTAK
    return x
def lebar(ws, l):
    for i, w in enumerate(l): ws.column_dimensions[K(i + 1)].width = w
def judul(ws, t, ket, kolom, warna):
    ws.sheet_view.showGridLines = False
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=kolom); tulis(ws, 1, 1, t, tebal=True, warna='FFFFFF', uk=17)
    for c in range(1, kolom + 1): ws.cell(1, c).fill = isi(warna)
    ws.row_dimensions[1].height = 32; ws.cell(1, 1).alignment = Alignment(horizontal='left', vertical='center', indent=1)
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=kolom); tulis(ws, 2, 1, ket, warna='5A6478', uk=10, bungkus=True); ws.cell(2, 1).alignment = Alignment(horizontal='left', vertical='center', indent=1, wrap_text=True)
    ws.row_dimensions[2].height = 20 if len(ket) < kolom * 11 else 32
    ws.sheet_properties.tabColor = warna
def kepala(ws, r, l, warna, c0=1, tinggi=22):
    for i, t in enumerate(l): tulis(ws, r, c0 + i, t, tebal=True, warna='FFFFFF', latar=warna, rata='center', bungkus=True, garis=True)
    ws.row_dimensions[r].height = tinggi
def baris(ws, r, l, fmt=None, latar=None, c0=1, tebal=False, rata=None):
    for i, v in enumerate(l):
        f = (fmt or {}).get(i); a = (rata or {}).get(i) or ('center' if f and 'yyyy' in f else None); x = tulis(ws, r, c0 + i, v, f=f, latar=latar.get(i) if isinstance(latar, dict) else latar, garis=True, tebal=tebal, rata=a)
        if not a and not f: x.alignment = Alignment(horizontal='left', vertical='center', indent=1)
def pilihan(ws, daerah, sumber, pesan=None):
    d = DataValidation(type='list', formula1=sumber[1:] if sumber.startswith('=') else '"' + sumber + '"', allow_blank=True)
    if pesan: d.promptTitle = 'Pilih'; d.prompt = pesan; d.showInputMessage = True
    ws.add_data_validation(d); d.add(daerah)
def cetak(ws, tegak=False, ulang=None, tinggi=0, area=None):
    ws.page_setup.paperSize = 9; ws.page_setup.orientation = 'portrait' if tegak else 'landscape'; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = tinggi; ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_margins.left = ws.page_margins.right = 0.45; ws.page_margins.top = ws.page_margins.bottom = 0.5; ws.print_options.horizontalCentered = True
    if ulang: ws.print_title_rows = ulang
    if area: ws.print_area = area
def syarat(ws, daerah, rumus, latar=None, warna=None, tebal=False): ws.conditional_formatting.add(daerah, FormulaRule(formula=[rumus], fill=isi(latar) if latar else None, font=Font(color=warna, bold=tebal) if warna or tebal else None))
def grafik(ws, jenis, judul_, data, label, posisi, w=16, t=8, warna=None, legenda=True, tumpuk=False):
    g = {'batang': BarChart, 'garis': LineChart, 'kue': PieChart}[jenis](); g.title = judul_; g.width, g.height = w, t
    for d in data: g.add_data(d, titles_from_data=True)
    g.set_categories(label)
    if jenis == 'batang': g.gapWidth = 60
    if jenis != 'kue':
        g.y_axis.numFmt = '#,##0'; g.y_axis.delete = False; g.x_axis.delete = False; g.y_axis.majorGridlines.spPr = None
        for s, w_ in zip(g.series, warna or []):
            s.graphicalProperties.solidFill = w_; s.graphicalProperties.line.solidFill = w_
            if jenis == 'garis': s.smooth = False
    else: g.dataLabels = DataLabelList(); g.dataLabels.showPercent = True; g.dataLabels.showVal = False; g.dataLabels.showCatName = False; g.dataLabels.showSerName = False; g.dataLabels.showLeaderLines = False
    if not legenda: g.legend = None
    else: g.legend.position = 'b'
    ws.add_chart(g, posisi); return g
def ttd(ws, r, kiri, kanan, tempat=True):
    for (c, t) in (kiri, kanan):
        tulis(ws, r, c, t[0], rata='center'); tulis(ws, r + 4, c, t[1], rata='center', tebal=True)
D = dt.date

# ------------------------------------------------------------------ keuangan
def keuangan_pribadi():
    w = Workbook(); R = w.active; R.title = 'Ringkasan'; C = w.create_sheet('Catatan'); G = w.create_sheet('Kategori'); W = BIRU
    judul(G, 'Kategori dan anggaran', 'Ubah nama kategori dan anggaran per bulan di sini. Pilihan di lembar Catatan ikut berubah.', 4, W); lebar(G, [26, 20, 4, 26])
    kepala(G, 4, ['Kategori pengeluaran', 'Anggaran per bulan'], W); kepala(G, 4, ['Kategori pemasukan'], W, 4)
    kel = [('Makan dan belanja', 1800000), ('Transportasi', 600000), ('Listrik, air, internet', 650000), ('Sewa atau cicilan rumah', 1500000), ('Pulsa dan kuota', 150000), ('Kesehatan', 200000), ('Pendidikan', 300000), ('Hiburan', 250000), ('Pakaian', 200000), ('Sosial dan sedekah', 250000), ('Cicilan dan utang', 0), ('Lainnya', 200000), ('', None), ('', None), ('', None)]
    for i, (n, a) in enumerate(kel): baris(G, 5 + i, [n or None, a], {1: RP}, ISI)
    for i, n in enumerate(['Gaji', 'Usaha sampingan', 'Bonus dan THR', 'Hadiah', 'Lainnya', None, None, None]): baris(G, 5 + i, [n], latar=ISI, c0=4)
    baris(G, 20, ['Total anggaran', '=SUM(B5:B19)'], {1: RP}, MUDA[W], tebal=True)
    judul(C, 'Catatan transaksi', 'Satu baris untuk satu transaksi. Hapus contoh di kolom kuning, lalu isi datamu. Sampai 1.000 baris.', 6, W); lebar(C, [13, 14, 25, 34, 17, 20]); kepala(C, 4, ['Tanggal', 'Jenis', 'Kategori', 'Keterangan', 'Jumlah', 'Cara bayar'], W)
    ct = [(1, 1, 'Pemasukan', 'Gaji', 'Gaji Januari', 6500000, 'Transfer'), (1, 2, 'Pengeluaran', 'Sewa atau cicilan rumah', 'Sewa Januari', 1500000, 'Transfer'), (1, 3, 'Pengeluaran', 'Makan dan belanja', 'Belanja mingguan', 420000, 'Tunai'), (1, 5, 'Pengeluaran', 'Listrik, air, internet', 'Token dan internet', 480000, 'Dompet digital'), (1, 8, 'Pengeluaran', 'Transportasi', 'Bensin', 150000, 'Tunai'), (1, 10, 'Pengeluaran', 'Makan dan belanja', 'Belanja mingguan', 465000, 'QRIS'), (1, 14, 'Pengeluaran', 'Hiburan', 'Nonton', 120000, 'QRIS'), (1, 17, 'Pengeluaran', 'Makan dan belanja', 'Belanja mingguan', 398000, 'Tunai'), (1, 20, 'Pemasukan', 'Usaha sampingan', 'Jasa desain', 850000, 'Transfer'), (1, 24, 'Pengeluaran', 'Kesehatan', 'Obat', 95000, 'Tunai'), (1, 25, 'Pengeluaran', 'Makan dan belanja', 'Belanja mingguan', 510000, 'QRIS'), (1, 28, 'Pengeluaran', 'Pakaian', 'Sepatu kerja', 285000, 'Transfer'), (2, 1, 'Pemasukan', 'Gaji', 'Gaji Februari', 6500000, 'Transfer'), (2, 2, 'Pengeluaran', 'Sewa atau cicilan rumah', 'Sewa Februari', 1500000, 'Transfer'), (2, 6, 'Pengeluaran', 'Makan dan belanja', 'Belanja bulanan', 1650000, 'QRIS'), (2, 9, 'Pengeluaran', 'Listrik, air, internet', 'Token dan internet', 505000, 'Dompet digital'), (3, 1, 'Pemasukan', 'Gaji', 'Gaji Maret', 6500000, 'Transfer'), (3, 3, 'Pemasukan', 'Bonus dan THR', 'THR', 6500000, 'Transfer'), (3, 5, 'Pengeluaran', 'Sosial dan sedekah', 'Zakat dan sedekah', 900000, 'Transfer'), (3, 8, 'Pengeluaran', 'Makan dan belanja', 'Belanja Lebaran', 2850000, 'Tunai')]
    for i in range(1000):
        if i < 220 or i < len(ct): baris(C, 5 + i, [D(2027, *ct[i][:2]), *ct[i][2:]] if i < len(ct) else [None] * 6, {0: TG, 4: RP}, ISI)
        else:
            C.cell(5 + i, 1).number_format = TG; C.cell(5 + i, 5).number_format = RP
    pilihan(C, 'B5:B1004', 'Pemasukan,Pengeluaran'); pilihan(C, 'C5:C1004', '=IF($B5="Pemasukan",Kategori!$D$5:$D$12,Kategori!$A$5:$A$19)'); pilihan(C, 'F5:F1004', 'Tunai,Transfer,QRIS,Dompet digital,Kartu'); syarat(C, 'A5:F1004', '$B5="Pemasukan"', 'E4F3EA'); C.freeze_panes = 'A5'; C.auto_filter.ref = 'A4:F1004'
    judul(R, 'Keuangan pribadi', 'Semua angka di lembar ini dihitung otomatis dari lembar Catatan. Yang boleh diubah hanya sel kuning.', 12, W); lebar(R, [14, 16, 16, 16, 12, 3, 27, 16, 16, 16, 12, 3])
    tulis(R, 4, 1, 'Tahun', tebal=True); tulis(R, 4, 2, 2027, tebal=True, latar=ISI, garis=True, rata='center'); tulis(R, 4, 7, 'Bulan yang dirinci', tebal=True); tulis(R, 4, 8, 'Januari', tebal=True, latar=ISI, garis=True, rata='center'); pilihan(R, 'H4', ','.join(BLN))
    tulis(R, 4, 9, '=MATCH(H4,A7:A18,0)', warna='FFFFFF')
    kepala(R, 6, ['Bulan', 'Pemasukan', 'Pengeluaran', 'Sisa', 'Ditabung'], W)
    def sm(j, m): return f'SUMIFS(Catatan!$E$5:$E$1004,Catatan!$B$5:$B$1004,"{j}",Catatan!$A$5:$A$1004,">="&DATE($B$4,{m},1),Catatan!$A$5:$A$1004,"<"&DATE($B$4,{m}+1,1))'
    for i, b in enumerate(BLN):
        r = 7 + i; baris(R, r, [b, '=' + sm('Pemasukan', i + 1), '=' + sm('Pengeluaran', i + 1), f'=B{r}-C{r}', f'=IF(B{r}=0,"",D{r}/B{r})'], {1: RP, 2: RP, 3: RP, 4: PS})
    baris(R, 19, ['Setahun', '=SUM(B7:B18)', '=SUM(C7:C18)', '=SUM(D7:D18)', '=IF(B19=0,"",D19/B19)'], {1: RP, 2: RP, 3: RP, 4: PS}, MUDA[W], tebal=True)
    kepala(R, 6, ['Kategori', 'Anggaran', 'Terpakai', 'Sisa', 'Terpakai %'], W, 7)
    for i in range(15):
        r = 7 + i; g = 5 + i; baris(R, r, [f'=IF(Kategori!A{g}="","",Kategori!A{g})', f'=IF(G{r}="","",Kategori!B{g})', f'=IF(G{r}="","",SUMIFS(Catatan!$E$5:$E$1004,Catatan!$C$5:$C$1004,G{r},Catatan!$B$5:$B$1004,"Pengeluaran",Catatan!$A$5:$A$1004,">="&DATE($B$4,$I$4,1),Catatan!$A$5:$A$1004,"<"&DATE($B$4,$I$4+1,1)))', f'=IF(G{r}="","",H{r}-I{r})', f'=IF(OR(G{r}="",H{r}=0),"",I{r}/H{r})'], {1: RP, 2: RP, 3: RP, 4: '0%'}, c0=7)
    baris(R, 22, ['Total', '=SUM(H7:H21)', '=SUM(I7:I21)', '=SUM(J7:J21)', '=IF(H22=0,"",I22/H22)'], {1: RP, 2: RP, 3: RP, 4: '0%'}, MUDA[W], 7, True)
    syarat(R, 'K7:K22', 'AND(ISNUMBER($K7),$K7>1)', 'F7C6CB', '9B1C2C', True); syarat(R, 'K7:K22', 'AND(ISNUMBER($K7),$K7>0.8)', 'FFE9B8', '7A4B00')
    grafik(R, 'batang', 'Pemasukan dan pengeluaran', [Reference(R, min_col=2, max_col=3, min_row=6, max_row=18)], Reference(R, min_col=1, min_row=7, max_row=18), 'A21', 14, 8.2, ['2F9E6B', 'E0714A'])
    cetak(R, area='A1:K38'); cetak(C, True, '4:4'); cetak(G, True); return w

def kas_bulanan():
    w = Workbook(); R = w.active; R.title = 'Rekap'; W = HIJAU
    judul(R, 'Pemasukan dan pengeluaran bulanan 2027', 'Isi lembar Jan sampai Des. Saldo akhir tiap bulan otomatis menjadi saldo awal bulan berikutnya.', 6, W); lebar(R, [16, 18, 18, 18, 18, 12]); tulis(R, 4, 1, 'Saldo awal tahun', tebal=True); tulis(R, 4, 2, 2500000, f=RP, latar=ISI, garis=True, tebal=True); kepala(R, 6, ['Bulan', 'Saldo awal', 'Pemasukan', 'Pengeluaran', 'Saldo akhir', 'Transaksi'], W)
    ct = {1: [(2, 'Penjualan minggu ke-1', 3250000, None), (4, 'Belanja bahan', None, 1400000), (9, 'Penjualan minggu ke-2', 2980000, None), (11, 'Listrik dan air', None, 425000), (16, 'Penjualan minggu ke-3', 3410000, None), (18, 'Belanja bahan', None, 1550000), (23, 'Penjualan minggu ke-4', 3120000, None), (28, 'Upah pegawai', None, 2400000)], 2: [(6, 'Penjualan minggu ke-1', 3300000, None), (8, 'Belanja bahan', None, 1480000)]}
    for m in range(12):
        n = BLN[m][:3] if BLN[m] != 'Agustus' else 'Agt'; s = w.create_sheet(n); judul(s, f'{BLN[m]} 2027', 'Isi tanggal, keterangan, lalu masuk atau keluar. Saldo dihitung sendiri.', 6, W); lebar(s, [6, 13, 40, 17, 17, 18]); tulis(s, 4, 3, 'Saldo awal bulan', tebal=True, rata='right'); tulis(s, 4, 6, '=Rekap!B7' if m == 0 else f"='{pn}'!F67", f=RP, tebal=True, latar=MUDA[W], garis=True); kepala(s, 6, ['No', 'Tanggal', 'Keterangan', 'Masuk', 'Keluar', 'Saldo'], W)
        for i in range(60):
            r = 7 + i; d = ct.get(m + 1, []); v = d[i] if i < len(d) else None; baris(s, r, [f'=IF(OR(D{r}<>"",E{r}<>""),COUNT(D$7:E{r}),"")', D(2027, m + 1, v[0]) if v else None, v[1] if v else None, v[2] if v else None, v[3] if v else None, f'=IF(AND(D{r}="",E{r}=""),"",$F$4+SUM(D$7:D{r})-SUM(E$7:E{r}))'], {1: TG, 3: RP, 4: RP, 5: RP}, {1: ISI, 2: ISI, 3: ISI, 4: ISI}, rata={0: 'center'})
        baris(s, 67, [None, None, 'Jumlah', '=SUM(D7:D66)', '=SUM(E7:E66)', '=F4+D67-E67'], {3: RP, 4: RP, 5: RP}, MUDA[W], tebal=True); s.freeze_panes = 'A7'; cetak(s, True, '6:6'); pn = n
        r = 7 + m; baris(R, r, [BLN[m], '=B4' if m == 0 else f'=E{r-1}', f"='{n}'!D67", f"='{n}'!E67", f'=B{r}+C{r}-D{r}', f"=COUNT('{n}'!D7:E66)"], {1: RP, 2: RP, 3: RP, 4: RP}, rata={5: 'center'})
    baris(R, 19, ['Setahun', '=B7', '=SUM(C7:C18)', '=SUM(D7:D18)', '=B19+C19-D19', '=SUM(F7:F18)'], {1: RP, 2: RP, 3: RP, 4: RP}, MUDA[W], tebal=True, rata={5: 'center'})
    grafik(R, 'batang', 'Pemasukan dan pengeluaran per bulan', [Reference(R, min_col=3, max_col=4, min_row=6, max_row=18)], Reference(R, min_col=1, min_row=7, max_row=18), 'A21', 19, 8, ['2F9E6B', 'E0714A']); cetak(R, area='A1:F37'); return w

def buku_kas():
    w = Workbook(); s = w.active; s.title = 'Buku Kas'; W = TOSKA; judul(s, 'Buku kas umum', 'Untuk RT, masjid, sekolah, koperasi, atau organisasi. Isi kolom kuning, saldo berjalan otomatis.', 7, W); lebar(s, [6, 13, 15, 44, 17, 17, 18])
    for r, (a, b) in enumerate([('Nama lembaga', 'RT 05 Kelurahan Melati'), ('Periode', 'Januari 2027')]): tulis(s, 4 + r, 1, a, tebal=True); s.merge_cells(start_row=4 + r, start_column=4, end_row=4 + r, end_column=4); tulis(s, 4 + r, 4, b, latar=ISI, garis=True)
    kepala(s, 7, ['No', 'Tanggal', 'Nomor bukti', 'Uraian', 'Penerimaan', 'Pengeluaran', 'Saldo'], W); ct = [(1, '', 'Saldo bulan lalu', 1850000, None), (3, 'KM-001', 'Iuran warga blok A', 1200000, None), (5, 'KK-001', 'Honor petugas kebersihan', None, 750000), (10, 'KM-002', 'Iuran warga blok B', 1050000, None), (14, 'KK-002', 'Lampu jalan dan kabel', None, 385000), (20, 'KK-003', 'Konsumsi rapat', None, 240000), (25, 'KM-003', 'Sumbangan donatur', 500000, None)]
    for i in range(60):
        r = 8 + i; v = ct[i] if i < len(ct) else None; baris(s, r, [f'=IF(D{r}="","",ROW()-7)', D(2027, 1, v[0]) if v else None, (v[1] or None) if v else None, v[2] if v else None, v[3] if v else None, v[4] if v else None, f'=IF(AND(E{r}="",F{r}=""),"",SUM(E$8:E{r})-SUM(F$8:F{r}))'], {1: TG, 4: RP, 5: RP, 6: RP}, {1: ISI, 2: ISI, 3: ISI, 4: ISI, 5: ISI}, rata={0: 'center', 2: 'center'})
    baris(s, 68, [None, None, None, 'Jumlah', '=SUM(E8:E67)', '=SUM(F8:F67)', '=E68-F68'], {4: RP, 5: RP, 6: RP}, MUDA[W], tebal=True); tulis(s, 70, 2, 'Mengetahui,', rata='center'); tulis(s, 71, 2, 'Ketua', rata='center'); tulis(s, 71, 6, 'Bendahara', rata='center'); tulis(s, 75, 2, '(........................)', rata='center'); tulis(s, 75, 6, '(........................)', rata='center'); s.freeze_panes = 'A8'; cetak(s, True, '7:7'); return w

def laporan_umkm():
    w = Workbook(); L = w.active; L.title = 'Laba Rugi'; N = w.create_sheet('Neraca'); J = w.create_sheet('Jurnal'); A = w.create_sheet('Akun'); W = UNGU
    akun = [('101', 'Kas', 'Aset'), ('102', 'Bank', 'Aset'), ('103', 'Piutang usaha', 'Aset'), ('104', 'Persediaan barang', 'Aset'), ('105', 'Peralatan', 'Aset'), ('201', 'Utang usaha', 'Kewajiban'), ('202', 'Utang bank', 'Kewajiban'), ('301', 'Modal pemilik', 'Modal'), ('302', 'Prive (diambil pemilik)', 'Modal'), ('401', 'Penjualan', 'Pendapatan'), ('402', 'Pendapatan lain', 'Pendapatan'), ('501', 'Harga pokok penjualan', 'HPP'), ('601', 'Gaji pegawai', 'Beban'), ('602', 'Sewa tempat', 'Beban'), ('603', 'Listrik, air, internet', 'Beban'), ('604', 'Iklan dan promosi', 'Beban'), ('605', 'Ongkos kirim', 'Beban'), ('606', 'Beban lain-lain', 'Beban')]
    judul(A, 'Daftar akun', 'Nama akun boleh diganti. Menambah akun baru: isi baris kosong di kelompok yang sesuai.', 5, W); lebar(A, [9, 32, 16, 20, 20]); kepala(A, 4, ['Kode', 'Nama akun', 'Kelompok', 'Total debit', 'Total kredit'], W)
    for i in range(24):
        r = 5 + i; v = akun[i] if i < len(akun) else (None, None, None); baris(A, r, [*v, f'=IF(B{r}="","",SUMIFS(Jurnal!$E$5:$E$504,Jurnal!$C$5:$C$504,B{r}))', f'=IF(B{r}="","",SUMIFS(Jurnal!$E$5:$E$504,Jurnal!$D$5:$D$504,B{r}))'], {3: RP, 4: RP}, {0: ISI, 1: ISI, 2: ISI}, rata={0: 'center'})
    pilihan(A, 'C5:C28', 'Aset,Kewajiban,Modal,Pendapatan,HPP,Beban'); baris(A, 29, [None, 'Jumlah', None, '=SUM(D5:D28)', '=SUM(E5:E28)'], {3: RP, 4: RP}, MUDA[W], tebal=True)
    judul(J, 'Jurnal transaksi', 'Setiap transaksi punya akun debit dan akun kredit. Contoh: penjualan tunai berarti debit Kas, kredit Penjualan.', 5, W); lebar(J, [13, 42, 27, 27, 18]); kepala(J, 4, ['Tanggal', 'Keterangan', 'Debit', 'Kredit', 'Jumlah'], W)
    ct = [(1, 2, 'Setoran modal awal', 'Bank', 'Modal pemilik', 25000000), (1, 3, 'Ambil tunai dari bank', 'Kas', 'Bank', 5000000), (1, 4, 'Beli etalase dan timbangan', 'Peralatan', 'Bank', 6500000), (1, 5, 'Beli barang dagangan', 'Persediaan barang', 'Bank', 9000000), (1, 5, 'Sewa tempat Januari', 'Sewa tempat', 'Bank', 1500000), (1, 12, 'Penjualan tunai', 'Kas', 'Penjualan', 5400000), (1, 12, 'Barang yang terjual', 'Harga pokok penjualan', 'Persediaan barang', 3350000), (1, 18, 'Penjualan lewat transfer', 'Bank', 'Penjualan', 4200000), (1, 18, 'Barang yang terjual', 'Harga pokok penjualan', 'Persediaan barang', 2600000), (1, 20, 'Beli barang, bayar bulan depan', 'Persediaan barang', 'Utang usaha', 3500000), (1, 24, 'Iklan media sosial', 'Iklan dan promosi', 'Bank', 350000), (1, 25, 'Penjualan, dibayar minggu depan', 'Piutang usaha', 'Penjualan', 1800000), (1, 25, 'Barang yang terjual', 'Harga pokok penjualan', 'Persediaan barang', 1100000), (1, 28, 'Listrik dan internet', 'Listrik, air, internet', 'Kas', 420000), (1, 30, 'Gaji pegawai', 'Gaji pegawai', 'Kas', 2000000), (1, 31, 'Diambil pemilik', 'Prive (diambil pemilik)', 'Kas', 1000000)]
    for i in range(500):
        r = 5 + i
        if i < 150: baris(J, r, [D(2027, *ct[i][:2]), *ct[i][2:]] if i < len(ct) else [None] * 5, {0: TG, 4: RP}, ISI)
        else: J.cell(r, 1).number_format = TG; J.cell(r, 5).number_format = RP
    pilihan(J, 'C5:D504', '=Akun!$B$5:$B$28'); J.freeze_panes = 'A5'; J.auto_filter.ref = 'A4:E504'; syarat(J, 'A5:E504', 'AND($E5<>"",OR($C5="",$D5="",$C5=$D5))', 'F7C6CB')
    def kel(ws, r, t, k, tanda):   # menulis satu kelompok akun, mengembalikan baris jumlahnya
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=3); tulis(ws, r, 1, t, tebal=True, warna=W); a = r + 1; ix = [i for i, x in enumerate(akun) if x[2] == k]
        for i in ix: g = 5 + i; tulis(ws, a, 1, f'=Akun!B{g}'); tulis(ws, a, 2, f'=Akun!D{g}-Akun!E{g}' if tanda > 0 else f'=Akun!E{g}-Akun!D{g}', f=RP); a += 1
        return r + 1, a - 1, a
    judul(L, 'Laporan laba rugi', 'Dihitung otomatis dari lembar Jurnal.', 3, W); lebar(L, [44, 22, 22]); tulis(L, 3, 1, 'Nama usaha', tebal=True); tulis(L, 3, 2, 'Toko Sumber Rezeki', latar=ISI, garis=True); tulis(L, 4, 1, 'Periode', tebal=True); tulis(L, 4, 2, 'Januari 2027', latar=ISI, garis=True)
    a, b, r = kel(L, 6, 'Pendapatan', 'Pendapatan', -1); baris(L, r, ['Jumlah pendapatan', None, f'=SUM(B{a}:B{b})'], {2: RP}, MUDA[W], tebal=True); p = r; a, b, r = kel(L, r + 2, 'Harga pokok', 'HPP', 1); baris(L, r, ['Laba kotor', None, f'=C{p}-SUM(B{a}:B{b})'], {2: RP}, MUDA[W], tebal=True); lk = r; a, b, r = kel(L, r + 2, 'Beban usaha', 'Beban', 1); baris(L, r, ['Jumlah beban', None, f'=SUM(B{a}:B{b})'], {2: RP}, MUDA[W], tebal=True); bb = r; baris(L, r + 2, ['LABA BERSIH', None, f'=C{lk}-C{bb}'], {2: RP}, W, tebal=True)
    for c in range(1, 4): L.cell(r + 2, c).font = Font(name='Calibri', size=13, bold=True, color='FFFFFF')
    lb = r + 2; baris(L, lb + 1, ['Margin laba bersih', None, f'=IF(C{p}=0,0,C{lb}/C{p})'], {2: PS}); cetak(L, True)
    judul(N, 'Neraca', 'Jumlah aset harus sama dengan kewajiban ditambah modal. Kalau tidak sama, ada baris jurnal yang belum lengkap.', 3, W); lebar(N, [44, 22, 22]); a, b, r = kel(N, 4, 'Aset', 'Aset', 1); baris(N, r, ['Jumlah aset', None, f'=SUM(B{a}:B{b})'], {2: RP}, MUDA[W], tebal=True); at = r; a, b, r = kel(N, r + 2, 'Kewajiban', 'Kewajiban', -1); baris(N, r, ['Jumlah kewajiban', None, f'=SUM(B{a}:B{b})'], {2: RP}, MUDA[W], tebal=True); kw = r; a, b, r = kel(N, r + 2, 'Modal', 'Modal', -1); tulis(N, r, 1, 'Laba berjalan'); tulis(N, r, 2, f"='Laba Rugi'!C{lb}", f=RP); baris(N, r + 1, ['Jumlah modal', None, f'=SUM(B{a}:B{r})'], {2: RP}, MUDA[W], tebal=True); baris(N, r + 3, ['Jumlah kewajiban dan modal', None, f'=C{kw}+C{r+1}'], {2: RP}, MUDA[W], tebal=True); tulis(N, r + 5, 1, 'Pemeriksaan', tebal=True); tulis(N, r + 5, 3, f'=IF(ROUND(C{at}-C{r+3},0)=0,"Seimbang","Selisih "&TEXT(C{at}-C{r+3},"#,##0"))', tebal=True, rata='right'); syarat(N, f'C{r+5}', f'C{r+5}="Seimbang"', 'CDEBD8', '14643B', True); syarat(N, f'C{r+5}', f'C{r+5}<>"Seimbang"', 'F7C6CB', '9B1C2C', True); cetak(N, True); cetak(J, True, '4:4'); cetak(A, True); return w

def stok_barang():
    w = Workbook(); B = w.active; B.title = 'Stok'; M = w.create_sheet('Mutasi'); W = JINGGA; pr = [('BRG-001', 'Beras 5 kg', 'karung', 20, 8, 68000, 75000), ('BRG-002', 'Gula pasir 1 kg', 'bungkus', 40, 15, 16500, 18000), ('BRG-003', 'Minyak goreng 1 L', 'botol', 36, 12, 17000, 19000), ('BRG-004', 'Telur', 'kg', 15, 10, 27000, 30000), ('BRG-005', 'Mi instan', 'dus', 12, 5, 108000, 118000), ('BRG-006', 'Kopi bubuk 165 g', 'bungkus', 30, 10, 13500, 15500), ('BRG-007', 'Sabun mandi', 'buah', 48, 20, 3800, 4500), ('BRG-008', 'Air mineral 600 ml', 'dus', 10, 6, 46000, 52000)]
    judul(B, 'Stok barang', 'Isi kolom kuning. Stok akhir dihitung dari lembar Mutasi. Baris merah berarti stok sudah di bawah batas minimum.', 12, W); lebar(B, [12, 30, 11, 10, 10, 10, 10, 11, 14, 14, 17, 14]); tulis(B, 3, 2, 'Nilai seluruh stok', tebal=True, rata='right'); B.merge_cells('C3:D3'); tulis(B, 3, 3, '=SUM(K6:K305)', tebal=True, f=RP, latar=MUDA[W], garis=True); tulis(B, 3, 8, 'Perlu dibeli', tebal=True, rata='right'); tulis(B, 3, 9, '=COUNTIF(L6:L305,"Segera beli")+COUNTIF(L6:L305,"Habis")', tebal=True, latar=MUDA[W], garis=True, rata='center')
    kepala(B, 5, ['Kode', 'Nama barang', 'Satuan', 'Stok awal', 'Masuk', 'Keluar', 'Stok akhir', 'Minimum', 'Harga beli', 'Harga jual', 'Nilai stok', 'Status'], W, tinggi=32)
    for i in range(300):
        r = 6 + i; v = pr[i] if i < len(pr) else [None] * 7; q = f'=IF(A{r}="","",'; baris(B, r, [v[0], v[1], v[2], v[3], q + f'SUMIFS(Mutasi!$E$5:$E$2004,Mutasi!$B$5:$B$2004,A{r},Mutasi!$D$5:$D$2004,"Masuk"))', q + f'SUMIFS(Mutasi!$E$5:$E$2004,Mutasi!$B$5:$B$2004,A{r},Mutasi!$D$5:$D$2004,"Keluar"))', q + f'D{r}+E{r}-F{r})', v[4], v[5], v[6], q + f'G{r}*I{r})', q + f'IF(G{r}<=0,"Habis",IF(G{r}<=H{r},"Segera beli","Aman")))'], {3: AG, 4: AG, 5: AG, 6: AG, 7: AG, 8: RP, 9: RP, 10: RP}, {0: ISI, 1: ISI, 2: ISI, 3: ISI, 7: ISI, 8: ISI, 9: ISI}, rata={11: 'center', 2: 'center'})
    syarat(B, 'A6:L305', '$L6="Habis"', 'F2B8BF', '8A1626', True); syarat(B, 'A6:L305', '$L6="Segera beli"', 'FBDDE0'); B.freeze_panes = 'C6'; B.auto_filter.ref = 'A5:L305'
    judul(M, 'Mutasi barang', 'Catat setiap barang masuk dan keluar di sini. Nama barang muncul sendiri setelah kode dipilih.', 6, W); lebar(M, [13, 13, 30, 12, 11, 36]); kepala(M, 4, ['Tanggal', 'Kode', 'Nama barang', 'Jenis', 'Jumlah', 'Keterangan'], W); ct = [(4, 'BRG-001', 'Keluar', 6, 'Penjualan'), (4, 'BRG-002', 'Keluar', 11, 'Penjualan'), (5, 'BRG-004', 'Keluar', 7, 'Penjualan'), (6, 'BRG-005', 'Keluar', 8, 'Penjualan grosir'), (7, 'BRG-001', 'Masuk', 25, 'Dari UD Tani Jaya'), (8, 'BRG-003', 'Keluar', 9, 'Penjualan'), (9, 'BRG-006', 'Keluar', 12, 'Penjualan'), (11, 'BRG-008', 'Keluar', 10, 'Pesanan kantor'), (12, 'BRG-004', 'Masuk', 10, 'Dari peternak'), (13, 'BRG-007', 'Keluar', 14, 'Penjualan')]
    for i in range(2000):
        r = 5 + i; v = ct[i] if i < len(ct) else [None] * 5
        if i < 400: baris(M, r, [D(2027, 1, v[0]) if v[0] else None, v[1], f'=IF(B{r}="","",IFERROR(INDEX(Stok!$B$6:$B$305,MATCH(B{r},Stok!$A$6:$A$305,0)),"kode tidak ada"))', v[2], v[3], v[4]], {0: TG, 4: AG}, {0: ISI, 1: ISI, 3: ISI, 4: ISI, 5: ISI}, rata={3: 'center'})
        else: M.cell(r, 1).number_format = TG
    pilihan(M, 'B5:B2004', '=Stok!$A$6:$A$305'); pilihan(M, 'D5:D2004', 'Masuk,Keluar'); syarat(M, 'D5:D2004', '$D5="Masuk"', 'CDEBD8', '14643B'); syarat(M, 'D5:D2004', '$D5="Keluar"', 'FCEBDF', '8A3A10'); M.freeze_panes = 'A5'; M.auto_filter.ref = 'A4:F2004'; cetak(B, ulang='5:5', area='A1:L40'); cetak(M, True, '4:4', area='A1:F60'); return w

def penjualan():
    w = Workbook(); R = w.active; R.title = 'Rekap'; J = w.create_sheet('Penjualan'); P = w.create_sheet('Produk'); W = MERAH; pr = [('P01', 'Ayam geprek', 15000, 8500), ('P02', 'Nasi goreng', 17000, 9000), ('P03', 'Mi goreng', 14000, 7000), ('P04', 'Es teh', 4000, 1200), ('P05', 'Es jeruk', 7000, 3000), ('P06', 'Kopi susu', 12000, 5500)]
    judul(P, 'Daftar produk', 'Isi kode, nama, harga jual, dan modal per produk.', 7, W); lebar(P, [10, 28, 15, 15, 12, 18, 18]); kepala(P, 4, ['Kode', 'Nama produk', 'Harga jual', 'Modal', 'Terjual', 'Omzet', 'Laba kotor'], W)
    for i in range(100):
        r = 5 + i; v = pr[i] if i < len(pr) else [None] * 4; baris(P, r, [*v, f'=IF(A{r}="","",SUMIFS(Penjualan!$E$5:$E$3004,Penjualan!$B$5:$B$3004,A{r},Penjualan!$A$5:$A$3004,">="&Rekap!$H$4,Penjualan!$A$5:$A$3004,"<="&Rekap!$I$4))', f'=IF(A{r}="","",SUMIFS(Penjualan!$G$5:$G$3004,Penjualan!$B$5:$B$3004,A{r},Penjualan!$A$5:$A$3004,">="&Rekap!$H$4,Penjualan!$A$5:$A$3004,"<="&Rekap!$I$4))', f'=IF(A{r}="","",F{r}-E{r}*D{r})'], {2: RP, 3: RP, 4: AG, 5: RP, 6: RP}, {0: ISI, 1: ISI, 2: ISI, 3: ISI})
    judul(J, 'Catatan penjualan', 'Pilih kode produk dan isi jumlahnya. Nama, harga, dan total terisi sendiri.', 8, W); lebar(J, [13, 10, 26, 14, 10, 14, 16, 16]); kepala(J, 4, ['Tanggal', 'Kode', 'Produk', 'Harga', 'Jumlah', 'Potongan', 'Total', 'Bayar'], W)
    import random; rn = random.Random(7); ct = []
    for d in range(1, 15):
        for k in rn.sample(range(6), rn.randint(3, 5)): ct.append((d, pr[k][0], rn.randint(4, 24) if k in (0, 1, 3) else rn.randint(2, 11), 5000 if rn.random() < 0.12 else None, rn.choice(['Tunai', 'Tunai', 'QRIS', 'Transfer'])))
    for i in range(3000):
        r = 5 + i; v = ct[i] if i < len(ct) else [None] * 5
        if i < 500: baris(J, r, [D(2027, 1, v[0]) if v[0] else None, v[1], f'=IF(B{r}="","",IFERROR(INDEX(Produk!$B$5:$B$104,MATCH(B{r},Produk!$A$5:$A$104,0)),"kode tidak ada"))', f'=IF(B{r}="","",IFERROR(INDEX(Produk!$C$5:$C$104,MATCH(B{r},Produk!$A$5:$A$104,0)),0))', v[2], v[3], f'=IF(OR(B{r}="",E{r}=""),"",D{r}*E{r}-F{r})', v[4]], {0: TG, 3: RP, 4: AG, 5: RP, 6: RP}, {0: ISI, 1: ISI, 4: ISI, 5: ISI, 7: ISI})
        else: J.cell(r, 1).number_format = TG
    pilihan(J, 'B5:B3004', '=Produk!$A$5:$A$104'); pilihan(J, 'H5:H3004', 'Tunai,QRIS,Transfer,Dompet digital'); J.freeze_panes = 'A5'; J.auto_filter.ref = 'A4:H504'
    judul(R, 'Rekap penjualan', 'Ganti bulan dan tahun di sel kuning untuk melihat bulan lain.', 9, W); lebar(R, [9, 17, 13, 3, 24, 13, 17, 13, 13]); tulis(R, 4, 1, 'Bulan', tebal=True); tulis(R, 4, 2, 'Januari', latar=ISI, garis=True, tebal=True, rata='center'); tulis(R, 4, 3, 2027, latar=ISI, garis=True, tebal=True, rata='center'); pilihan(R, 'B4', ','.join(BLN)); tulis(R, 4, 5, 'Rentang tanggal', rata='right', warna='5A6478'); tulis(R, 4, 8, '=DATE(C4,MATCH(B4,{"' + '","'.join(BLN) + '"},0),1)', f=TG); tulis(R, 4, 9, '=EOMONTH(H4,0)', f=TG)
    kepala(R, 6, ['Tanggal', 'Omzet', 'Transaksi'], W)
    for i in range(31): r = 7 + i; baris(R, r, [f'=IF({i}<DAY($I$4),$H$4+{i},"")', f'=IF(A{r}="","",SUMIFS(Penjualan!$G$5:$G$3004,Penjualan!$A$5:$A$3004,A{r}))', f'=IF(A{r}="","",COUNTIF(Penjualan!$A$5:$A$3004,A{r}))'], {0: 'd', 1: RP, 2: AG}, rata={0: 'center', 2: 'center'})
    baris(R, 38, ['Total', '=SUM(B7:B37)', '=SUM(C7:C37)'], {1: RP, 2: AG}, MUDA[W], tebal=True, rata={2: 'center'}); kepala(R, 6, ['Ringkasan', 'Nilai', None], W, 5); R.merge_cells('F6:G6')
    for i, (a, b, f) in enumerate([('Omzet bulan ini', '=B38', RP), ('Laba kotor', '=SUM(Produk!G5:G104)', RP), ('Rata-rata per hari jualan', '=IFERROR(B38/COUNTIF(B7:B37,">0"),0)', RP), ('Hari paling ramai', '=IFERROR(INDEX(A7:A37,MATCH(MAX(B7:B37),B7:B37,0)),"")', '[$-421]d mmmm'), ('Barang terjual', '=SUM(Produk!E5:E104)', AG)]): baris(R, 7 + i, [a, b], {1: f}, c0=5, tebal=i == 0); R.merge_cells(start_row=7 + i, start_column=6, end_row=7 + i, end_column=7)
    kepala(R, 13, ['Lima terlaris', 'Terjual', 'Omzet'], W, 5)
    for i in range(5): r = 14 + i; baris(R, r, [f'=IFERROR(INDEX(Produk!$B$5:$B$104,MATCH(G{r},Produk!$F$5:$F$104,0)),"")', f'=IFERROR(INDEX(Produk!$E$5:$E$104,MATCH(G{r},Produk!$F$5:$F$104,0)),"")', f'=IFERROR(LARGE(Produk!$F$5:$F$104,{i+1}),"")'], {1: AG, 2: RP}, c0=5)
    grafik(R, 'batang', 'Omzet per tanggal', [Reference(R, min_col=2, min_row=6, max_row=37)], Reference(R, min_col=1, min_row=7, max_row=37), 'E21', 17.5, 8.5, ['C4394F'], False); cetak(R, True); cetak(J, True, '4:4', area='A1:H70'); cetak(P, True, area='A1:G40'); return w

def hutang_piutang():
    w = Workbook(); H = w.active; H.title = 'Utang Piutang'; B = w.create_sheet('Pembayaran'); W = MERAH; judul(H, 'Catatan utang piutang', 'Utang: uang yang kamu pinjam. Piutang: uang yang dipinjam orang lain darimu. Cicilannya dicatat di lembar Pembayaran.', 10, W); lebar(H, [8, 13, 24, 12, 17, 14, 17, 17, 16, 28]); ct = [('H01', 5, 'Pak Hasan', 'Piutang', 1500000, (2, 5), 'Pinjam untuk servis motor'), ('H02', 8, 'Koperasi kantor', 'Utang', 6000000, (12, 8), 'Cicil 500 ribu per bulan'), ('H03', 12, 'Rina', 'Piutang', 350000, (1, 20), 'Talangan makan bersama'), ('H04', 15, 'Toko Maju', 'Utang', 1250000, (2, 15), 'Belanja bahan'), ('H05', 20, 'Dedi', 'Piutang', 800000, (1, 25), None)]
    kepala(H, 7, ['Kode', 'Tanggal', 'Nama', 'Jenis', 'Jumlah', 'Jatuh tempo', 'Sudah dibayar', 'Sisa', 'Status', 'Catatan'], W)
    for i, (t, j) in enumerate([('Sisa utangku', 'Utang'), ('Sisa piutangku', 'Piutang')]): tulis(H, 4, 2 + i * 4, t, tebal=True, rata='right'); tulis(H, 4, 3 + i * 4, f'=SUMIFS(H8:H207,D8:D207,"{j}")', f=RP, tebal=True, latar=MUDA[W], garis=True)
    tulis(H, 5, 2, 'Tanggal hari ini', rata='right', warna='5A6478'); tulis(H, 5, 3, '=TODAY()', f=TG, rata='left', warna='5A6478')
    for i in range(200): r = 8 + i; v = ct[i] if i < len(ct) else [None] * 7; baris(H, r, [v[0], D(2027, 1, v[1]) if v[1] else None, v[2], v[3], v[4], D(2027, *v[5]) if v[5] else None, f'=IF(A{r}="","",SUMIFS(Pembayaran!$C$5:$C$504,Pembayaran!$B$5:$B$504,A{r}))', f'=IF(A{r}="","",E{r}-G{r})', f'=IF(A{r}="","",IF(H{r}<=0,"Lunas",IF(F{r}="","Belum lunas",IF(F{r}<$C$5,"Lewat tempo",IF(F{r}-$C$5<=7,"Segera tempo","Belum lunas")))))', v[6]], {1: TG, 4: RP, 5: TG, 6: RP, 7: RP}, {0: ISI, 1: ISI, 2: ISI, 3: ISI, 4: ISI, 5: ISI, 9: ISI}, rata={0: 'center', 3: 'center', 8: 'center'})
    pilihan(H, 'D8:D207', 'Utang,Piutang'); syarat(H, 'I8:I207', '$I8="Lunas"', 'CDEBD8', '14643B', True); syarat(H, 'I8:I207', '$I8="Lewat tempo"', 'F2B8BF', '8A1626', True); syarat(H, 'I8:I207', '$I8="Segera tempo"', 'FFE9B8', '7A4B00', True); H.freeze_panes = 'A8'; H.auto_filter.ref = 'A7:J207'
    judul(B, 'Pembayaran', 'Satu baris untuk satu kali bayar. Kodenya sama dengan di lembar Utang Piutang.', 5, W); lebar(B, [13, 10, 18, 26, 32]); kepala(B, 4, ['Tanggal', 'Kode', 'Jumlah', 'Nama', 'Catatan'], W); bt = [(8, 'H02', 500000), (18, 'H03', 350000), (22, 'H01', 500000), (28, 'H04', 400000)]
    for i in range(500):
        r = 5 + i; v = bt[i] if i < len(bt) else [None] * 3
        if i < 200: baris(B, r, [D(2027, 1, v[0]) if v[0] else None, v[1], v[2], f"=IF(B{r}=\"\",\"\",IFERROR(INDEX('Utang Piutang'!$C$8:$C$207,MATCH(B{r},'Utang Piutang'!$A$8:$A$207,0)),\"kode tidak ada\"))", None], {0: TG, 2: RP}, {0: ISI, 1: ISI, 2: ISI, 4: ISI}, rata={1: 'center'})
    pilihan(B, 'B5:B504', "='Utang Piutang'!$A$8:$A$207"); B.freeze_panes = 'A5'; cetak(H, ulang='7:7', area='A1:J40'); cetak(B, True, area='A1:E45'); return w

def cicilan():
    w = Workbook(); s = w.active; s.title = 'Simulasi'; W = BIRU; judul(s, 'Tabel cicilan pinjaman', 'Isi sel kuning: pokok, bunga setahun, lama cicilan, dan jenis bunganya. Tabel di bawah menyesuaikan sendiri, sampai 360 bulan.', 7, W); lebar(s, [9, 14, 18, 18, 18, 18, 20])
    for i, (a, v, f) in enumerate([('Pokok pinjaman', 50000000, RP), ('Bunga per tahun', 0.12, '0.00%'), ('Lama cicilan (bulan)', 24, '0'), ('Mulai dicicil', D(2027, 2, 5), TG), ('Jenis bunga', 'Anuitas', None)]): r = 4 + i; s.merge_cells(start_row=r, start_column=1, end_row=r, end_column=2); tulis(s, r, 1, a, tebal=True); tulis(s, r, 3, v, f=f, latar=ISI, garis=True, tebal=True, rata='right')
    pilihan(s, 'C8', 'Anuitas,Flat,Efektif')
    for i, (a, v, f) in enumerate([('Cicilan bulan pertama', '=E11', RP), ('Cicilan bulan terakhir', '=INDEX(E11:E370,C6)', RP), ('Total bunga', '=SUM(D11:D370)', RP), ('Total yang dibayar', '=SUM(E11:E370)', RP)]): r = 4 + i; s.merge_cells(start_row=r, start_column=5, end_row=r, end_column=6); tulis(s, r, 5, a, tebal=True, rata='right'); tulis(s, r, 7, v, f=f, tebal=True, latar=MUDA[W], garis=True)
    s.merge_cells('A9:G9'); tulis(s, 9, 1, 'Anuitas: cicilan tetap, dipakai KPR dan KUR. Flat: bunga selalu dari pokok awal, umum di leasing. Efektif: pokok tetap, cicilan makin kecil.', uk=10, warna='5A6478', bungkus=True); s.row_dimensions[9].height = 30; kepala(s, 10, ['Ke', 'Tanggal', 'Pokok', 'Bunga', 'Cicilan', 'Sisa pinjaman', 'Terbayar'], W)
    for i in range(360):
        r = 11 + i; aw = '$C$4' if i == 0 else f'F{r-1}'; k = f'A{r}=""'; baris(s, r, [f'=IF({i+1}<=$C$6,{i+1},"")', f'=IF({k},"",EDATE($C$7,{i}))', f'=IF({k},"",IF($C$8="Anuitas",IF($C$5=0,$C$4/$C$6,-PMT($C$5/12,$C$6,$C$4)-D{r}),$C$4/$C$6))', f'=IF({k},"",IF($C$8="Flat",$C$4,{aw})*$C$5/12)', f'=IF({k},"",C{r}+D{r})', f'=IF({k},"",ROUND({aw}-C{r},2))', f'=IF({k},"",SUM(E$11:E{r}))'], {0: '0', 1: TG, 2: RP, 3: RP, 4: RP, 5: RP, 6: RP}, rata={0: 'center', 1: 'center'})
    syarat(s, 'A11:G370', 'AND($A11<>"",MOD($A11,12)=0)', MUDA[W], tebal=True); s.freeze_panes = 'A11'; cetak(s, True, '10:10', area='A1:G58'); return w

def tabungan():
    w = Workbook(); s = w.active; s.title = 'Target'; T = w.create_sheet('Setoran'); W = HIJAU; judul(s, 'Target tabungan', 'Isi tujuan dan jumlahnya, lalu catat setiap setoran di lembar Setoran. Setoran per bulan yang disarankan dihitung dari sisa waktu.', 9, W); lebar(s, [28, 17, 14, 17, 17, 18, 13, 18, 16]); kepala(s, 5, ['Tujuan', 'Target', 'Ingin tercapai', 'Terkumpul', 'Kurang', 'Kemajuan', 'Sisa bulan', 'Setoran per bulan', 'Status'], W, tinggi=32); tulis(s, 3, 1, 'Total terkumpul', tebal=True); tulis(s, 3, 2, '=SUM(D6:D25)', f=RP, tebal=True, latar=MUDA[W], garis=True); tulis(s, 3, 4, 'Hari ini', rata='right', warna='5A6478'); tulis(s, 3, 5, '=TODAY()', f=TG, rata='left', warna='5A6478'); ct = [('Dana darurat', 15000000, (12, 31)), ('Mudik Lebaran', 4000000, (3, 1)), ('Laptop baru', 9000000, (8, 1)), ('Kurban', 3000000, (5, 10)), ('DP motor', 5000000, (10, 1))]
    for i in range(20): r = 6 + i; v = ct[i] if i < len(ct) else [None] * 3; k = f'=IF(OR(A{r}="",B{r}=""),"",'; baris(s, r, [v[0], v[1], D(2027, *v[2]) if v[2] else None, k + f'SUMIFS(Setoran!$C$5:$C$1004,Setoran!$B$5:$B$1004,A{r}))', k + f'MAX(0,B{r}-D{r}))', k + f'MIN(1,D{r}/B{r}))', f'=IF(OR(A{r}="",C{r}=""),"",MAX(0,(YEAR(C{r})-YEAR($E$3))*12+MONTH(C{r})-MONTH($E$3)))', f'=IF(OR(G{r}="",E{r}=""),"",IF(G{r}=0,E{r},E{r}/G{r}))', k + f'IF(E{r}=0,"Tercapai",IF(AND(C{r}<>"",C{r}<$E$3),"Lewat waktu","Berjalan")))'], {1: RP, 2: TG, 3: RP, 4: RP, 5: '0%', 6: '0', 7: RP}, {0: ISI, 1: ISI, 2: ISI}, rata={6: 'center', 8: 'center', 5: 'center'})
    s.conditional_formatting.add('F6:F25', DataBarRule(start_type='num', start_value=0, end_type='num', end_value=1, color='63C08B')); syarat(s, 'I6:I25', '$I6="Tercapai"', 'CDEBD8', '14643B', True); syarat(s, 'I6:I25', '$I6="Lewat waktu"', 'F2B8BF', '8A1626', True)
    judul(T, 'Setoran', 'Penarikan ditulis dengan angka minus.', 4, W); lebar(T, [13, 28, 18, 34]); kepala(T, 4, ['Tanggal', 'Tujuan', 'Jumlah', 'Catatan'], W); st = [(2, 'Dana darurat', 1000000), (2, 'Mudik Lebaran', 1500000), (5, 'Laptop baru', 750000), (10, 'Kurban', 500000), (15, 'DP motor', 600000), (20, 'Mudik Lebaran', 1000000), (28, 'Dana darurat', 1250000)]
    for i in range(300): r = 5 + i; v = st[i] if i < len(st) else [None] * 3; baris(T, r, [D(2027, 1, v[0]) if v[0] else None, v[1], v[2], None], {0: TG, 2: RP}, ISI)
    pilihan(T, 'B5:B1004', '=Target!$A$6:$A$25'); T.freeze_panes = 'A5'; cetak(s); cetak(T, True, area='A1:D45'); return w

def rab():
    w = Workbook(); s = w.active; s.title = 'RAB'; W = JINGGA; judul(s, 'Rencana anggaran biaya (RAB)', 'Isi volume dan harga satuan. Jumlah, subtotal, dan total dihitung sendiri. Bisa untuk bangunan, acara, atau pengadaan.', 7, W); lebar(s, [6, 44, 11, 11, 17, 19, 24])
    for i, (a, b) in enumerate([('Pekerjaan', 'Renovasi dapur'), ('Lokasi', 'Jl. Melati No. 5'), ('Tahun', '2027')]): tulis(s, 4 + i, 1, a, tebal=True); s.merge_cells(start_row=4 + i, start_column=3, end_row=4 + i, end_column=6); tulis(s, 4 + i, 3, b, latar=ISI, garis=True)
    kepala(s, 8, ['No', 'Uraian', 'Volume', 'Satuan', 'Harga satuan', 'Jumlah', 'Keterangan'], W); gr = [('Pekerjaan persiapan', [('Pembersihan lokasi', 1, 'ls', 350000), ('Bongkar lantai lama', 12, 'm2', 25000), None, None]), ('Pekerjaan dinding', [('Pasang bata ringan', 14, 'm2', 135000), ('Plester dan aci', 28, 'm2', 65000), ('Cat dinding', 28, 'm2', 32000), None, None]), ('Pekerjaan lantai', [('Pasang keramik 60 x 60', 12, 'm2', 210000), ('Nat dan pembersihan', 12, 'm2', 15000), None, None]), ('Instalasi', [('Titik lampu', 4, 'titik', 175000), ('Titik stopkontak', 3, 'titik', 185000), ('Pipa air bersih', 9, 'm', 45000), None, None])]; r = 9; sb = []; rk = []
    for g, (n, it) in enumerate(gr):
        baris(s, r, ['ABCDEF'[g], n, None, None, None, None, None], latar=MUDA[W], tebal=True, rata={0: 'center'}); s.cell(r, 2).fill = isi(MUDA[W]); hd = r; a = r + 1
        for i, v in enumerate(it): r += 1; v = v or [None] * 4; baris(s, r, [i + 1 if v[0] else None, v[0], v[1], v[2], v[3], f'=IF(OR(C{r}="",E{r}=""),"",C{r}*E{r})', None], {2: '#,##0.##', 4: RP, 5: RP}, {1: ISI, 2: ISI, 3: ISI, 4: ISI, 6: ISI}, rata={0: 'center', 3: 'center'})
        r += 1; baris(s, r, [None, 'Subtotal ' + 'ABCDEF'[g], None, None, None, f'=SUM(F{a}:F{r-1})', None], {5: RP}, tebal=True); sb.append(f'F{r}'); rk.append(hd); r += 1
    r += 1; a = r
    for t, v, f in [('Jumlah', '=' + '+'.join(sb), RP), ('Jasa dan keuntungan', None, RP), ('Pajak (isi 0% kalau tidak ada)', None, RP), ('TOTAL', None, RP), ('Dibulatkan', None, RP)]:
        baris(s, r, [None, t, None, None, None, v, None], {5: f}, MUDA[W] if t in ('TOTAL', 'Dibulatkan') else None, tebal=True); r += 1
    tulis(s, a + 1, 5, 0.1, f='0%', latar=ISI, garis=True, rata='center'); s.cell(a + 1, 6).value = f'=F{a}*E{a+1}'; tulis(s, a + 2, 5, 0, f='0%', latar=ISI, garis=True, rata='center'); s.cell(a + 2, 6).value = f'=(F{a}+F{a+1})*E{a+2}'; s.cell(a + 3, 6).value = f'=SUM(F{a}:F{a+2})'; s.cell(a + 4, 6).value = f'=ROUND(F{a+3},-3)'; tulis(s, r + 1, 2, 'Disetujui,', rata='center'); tulis(s, r + 1, 6, 'Dibuat oleh,', rata='center'); tulis(s, r + 5, 2, '(........................)', rata='center'); tulis(s, r + 5, 6, '(........................)', rata='center'); s.freeze_panes = 'A9'; cetak(s, True, '8:8'); return w

def hpp():
    w = Workbook(); s = w.active; s.title = 'HPP'; W = JINGGA; judul(s, 'Hitung HPP dan harga jual', 'Tulis bahan sekali produksi. Biaya bahan dihitung dari harga beli dan isi kemasannya.', 7, W); lebar(s, [32, 15, 13, 10, 13, 10, 18]); tulis(s, 4, 1, 'Nama produk', tebal=True); s.merge_cells('B4:D4'); tulis(s, 4, 2, 'Risoles mayo', latar=ISI, garis=True, tebal=True); tulis(s, 5, 1, 'Hasil sekali produksi', tebal=True); tulis(s, 5, 2, 40, latar=ISI, garis=True, tebal=True, rata='center'); tulis(s, 5, 3, 'buah', latar=ISI, garis=True); kepala(s, 7, ['Bahan', 'Harga beli', 'Isi kemasan', 'Satuan', 'Dipakai', 'Satuan', 'Biaya'], W); bh = [('Tepung terigu', 12500, 1000, 'g', 500, 'g'), ('Telur', 28000, 16, 'butir', 4, 'butir'), ('Susu cair', 19000, 1000, 'ml', 400, 'ml'), ('Mayones', 32000, 1000, 'g', 450, 'g'), ('Smoked beef', 38000, 20, 'lembar', 20, 'lembar'), ('Tepung panir', 17000, 500, 'g', 350, 'g'), ('Minyak goreng', 18000, 1000, 'ml', 500, 'ml')]
    for i in range(18): r = 8 + i; v = bh[i] if i < len(bh) else [None] * 6; baris(s, r, [*v, f'=IF(OR(B{r}="",C{r}="",E{r}=""),"",B{r}/C{r}*E{r})'], {1: RP, 2: AG, 4: AG, 6: RP}, {0: ISI, 1: ISI, 2: ISI, 3: ISI, 4: ISI, 5: ISI}, rata={3: 'center', 5: 'center'})
    baris(s, 26, ['Jumlah biaya bahan', None, None, None, None, None, '=SUM(G8:G25)'], {6: RP}, MUDA[W], tebal=True); kepala(s, 28, ['Biaya lain sekali produksi', 'Biaya'], W)
    for i, (a, b) in enumerate([('Gas dan listrik', 8000), ('Kemasan', 20000), ('Upah', 40000), ('Lainnya', 0)]): baris(s, 29 + i, [a, b], {1: RP}, ISI)
    baris(s, 33, ['Jumlah biaya lain', '=SUM(B29:B32)'], {1: RP}, MUDA[W], tebal=True); kepala(s, 28, ['Harga jual', None, None, 'Nilai'], W, 4); s.merge_cells('D28:F28')
    for i, (a, b, f, l) in enumerate([('HPP per buah', '=IF(B5>0,(G26+B33)/B5,0)', RP, None), ('Untung yang diinginkan', 0.4, '0%', ISI), ('Potongan marketplace atau ojek online', 0, '0%', ISI), ('Harga jual minimal', '=G29*(1+G30)/(1-G31)', RP, None), ('Dibulatkan ke atas', '=CEILING(G32,500)', RP, MUDA[W]), ('Untung per buah', '=G33*(1-G31)-G29', RP, None), ('Untung sekali produksi', '=G34*B5', RP, MUDA[W])]): r = 29 + i; s.merge_cells(start_row=r, start_column=4, end_row=r, end_column=6); tulis(s, r, 4, a, garis=True, tebal=i in (4, 6)); [setattr(s.cell(r, c), 'border', KOTAK) for c in (5, 6)]; tulis(s, r, 7, b, f=f, latar=l, garis=True, tebal=True)
    cetak(s, True); return w

def anggaran_nikah():
    w = Workbook(); s = w.active; s.title = 'Anggaran'; T = w.create_sheet('Tamu'); W = 'B23A6B'; MUDA[W] = 'FBE7EF'; judul(s, 'Anggaran pernikahan', 'Isi anggaran, harga jadi, dan yang sudah dibayar. Sisa bayar dan peringatannya dihitung sendiri.', 8, W); lebar(s, [23, 32, 17, 17, 17, 17, 17, 26]); it = [('Tempat dan katering', 'Sewa gedung', 12000000, 11500000, 5000000, (2, 1)), ('Tempat dan katering', 'Katering 400 porsi', 20000000, 20800000, 8000000, (2, 10)), ('Tempat dan katering', 'Dekorasi dan pelaminan', 9000000, 8750000, 3000000, (2, 10)), ('Busana dan rias', 'Rias dan busana pengantin', 6500000, 6500000, 2000000, (2, 5)), ('Busana dan rias', 'Seragam keluarga', 3000000, 2850000, 2850000, None), ('Dokumentasi', 'Foto dan video', 5500000, 5000000, 1500000, (2, 12)), ('Undangan dan suvenir', 'Undangan cetak dan digital', 1500000, 1250000, 1250000, None), ('Undangan dan suvenir', 'Suvenir 400 buah', 2000000, 2200000, 0, (1, 25)), ('Administrasi', 'Biaya nikah di luar KUA', 600000, 600000, 0, (2, 1)), ('Mahar dan seserahan', 'Mahar', 5000000, 5000000, 5000000, None), ('Lainnya', 'Dana tak terduga', 3500000, None, None, None)]
    for i, (a, f) in enumerate([('Total anggaran', '=SUM(C8:C67)'), ('Total biaya jadi', '=SUM(D8:D67)'), ('Sudah dibayar', '=SUM(E8:E67)'), ('Sisa bayar', '=SUM(F8:F67)'), ('Sisa anggaran', '=C5-D5')]): tulis(s, 4, 3 + i, a, rata='center', uk=10, warna='5A6478'); tulis(s, 5, 3 + i, f, f=RP, tebal=True, latar=MUDA[W], garis=True, rata='center')
    tulis(s, 5, 2, 'Ringkasan', tebal=True, rata='right'); kepala(s, 7, ['Kelompok', 'Keperluan', 'Anggaran', 'Harga jadi', 'Sudah dibayar', 'Sisa bayar', 'Tenggat', 'Catatan'], W)
    for i in range(60): r = 8 + i; v = it[i] if i < len(it) else [None] * 6; baris(s, r, [v[0], v[1], v[2], v[3], v[4], f'=IF(D{r}="","",D{r}-E{r})', D(2027, *v[5]) if v[5] else None, None], {2: RP, 3: RP, 4: RP, 5: RP, 6: TG}, {0: ISI, 1: ISI, 2: ISI, 3: ISI, 4: ISI, 6: ISI, 7: ISI})
    pilihan(s, 'A8:A67', 'Tempat dan katering,Busana dan rias,Dokumentasi,Undangan dan suvenir,Administrasi,Mahar dan seserahan,Hiburan,Transportasi,Lainnya'); syarat(s, 'D8:D67', 'AND($D8<>"",$C8<>"",$D8>$C8)', 'F7C6CB', '9B1C2C', True); syarat(s, 'F8:F67', 'AND(ISNUMBER($F8),$F8=0)', 'CDEBD8', '14643B'); s.freeze_panes = 'A8'
    judul(T, 'Daftar tamu', 'Jumlah tamu yang hadir membantu menentukan porsi katering dan suvenir.', 7, W); lebar(T, [6, 30, 20, 14, 14, 14, 26]); tulis(T, 4, 2, 'Undangan', tebal=True, rata='right'); tulis(T, 4, 3, '=COUNTA(B7:B606)', tebal=True, latar=MUDA[W], garis=True, rata='center'); tulis(T, 4, 4, 'Orang', tebal=True, rata='right'); tulis(T, 4, 5, '=SUM(D7:D606)', tebal=True, latar=MUDA[W], garis=True, rata='center'); tulis(T, 4, 6, 'Pasti hadir', tebal=True, rata='right'); tulis(T, 4, 7, '=SUMIFS(D7:D606,E7:E606,"Hadir")', tebal=True, latar=MUDA[W], garis=True, rata='left'); kepala(T, 6, ['No', 'Nama', 'Pihak', 'Jumlah orang', 'Konfirmasi', 'Undangan', 'Alamat atau nomor WA'], W); tm = [('Keluarga Bapak Ahmad', 'Keluarga pria', 4, 'Hadir', 'Terkirim'), ('Ibu Siti Aminah', 'Keluarga wanita', 2, 'Hadir', 'Terkirim'), ('Teman kantor bagian umum', 'Teman pria', 10, 'Belum jawab', 'Terkirim'), ('Rina dan suami', 'Teman wanita', 2, 'Tidak hadir', 'Terkirim'), ('Pak RT 05', 'Tetangga', 2, None, 'Belum')]
    for i in range(300): r = 7 + i; v = tm[i] if i < len(tm) else [None] * 5; baris(T, r, [f'=IF(B{r}="","",ROW()-6)', *v, None], None, {1: ISI, 2: ISI, 3: ISI, 4: ISI, 5: ISI, 6: ISI}, rata={0: 'center', 3: 'center', 4: 'center', 5: 'center'})
    pilihan(T, 'C7:C606', 'Keluarga pria,Keluarga wanita,Teman pria,Teman wanita,Tetangga'); pilihan(T, 'E7:E606', 'Hadir,Tidak hadir,Belum jawab'); pilihan(T, 'F7:F606', 'Belum,Terkirim'); syarat(T, 'E7:E606', '$E7="Hadir"', 'CDEBD8', '14643B'); syarat(T, 'E7:E606', '$E7="Tidak hadir"', 'F7C6CB', '9B1C2C'); T.freeze_panes = 'A7'; cetak(s, ulang='7:7', area='A1:H40'); cetak(T, True, '6:6', area='A1:G50'); return w

def arisan():
    w = Workbook(); s = w.active; s.title = 'Arisan'; W = UNGU; judul(s, 'Catatan arisan', 'Isi nama anggota dan nominal. Ketik v di kolom putaran setelah anggota membayar, lalu isi nama pemenangnya di baris bawah.', 20, W); lebar(s, [5, 24, 15] + [6.2] * 15 + [9, 16]); tulis(s, 4, 1, 'Nominal per putaran', tebal=True); tulis(s, 4, 3, 100000, f=RP, latar=ISI, garis=True, tebal=True); tulis(s, 5, 1, 'Jumlah anggota', tebal=True); tulis(s, 5, 3, '=COUNTA(B9:B38)', latar=MUDA[W], garis=True, tebal=True, rata='right'); s.merge_cells('F4:J4'); tulis(s, 4, 6, 'Didapat pemenang', tebal=True); s.merge_cells('K4:M4'); tulis(s, 4, 11, '=C4*C5', f=RP, latar=MUDA[W], garis=True, tebal=True); s.merge_cells('F5:J5'); tulis(s, 5, 6, 'Tunggakan semua anggota', tebal=True); s.merge_cells('K5:M5'); tulis(s, 5, 11, '=SUM(T9:T38)', f=RP, latar=MUDA[W], garis=True, tebal=True); tulis(s, 5, 15, 'Putaran ke', rata='left'); tulis(s, 5, 18, 3, latar=ISI, garis=True, tebal=True, rata='center')
    kepala(s, 8, ['No', 'Nama', 'Nomor WA'] + [str(i + 1) for i in range(15)] + ['Bayar', 'Tunggakan'], W); nm = ['Bu Ani', 'Bu Tuti', 'Bu Rahma', 'Bu Dewi', 'Bu Lina', 'Bu Yanti', 'Bu Mega', 'Bu Sari', 'Bu Nur', 'Bu Ida']
    for i in range(30): r = 9 + i; baris(s, r, [f'=IF(B{r}="","",ROW()-8)', nm[i] if i < 10 else None, None] + ['v' if i < 10 and (j < 2 or j == 2 and i in (0, 1, 3, 4, 6, 8)) else None for j in range(15)] + [f'=IF(B{r}="","",COUNTIF(D{r}:R{r},"v"))', f'=IF(B{r}="","",MAX(0,$R$5-S{r})*$C$4)'], {19: RP}, {**{1: ISI, 2: ISI}, **{j: ISI for j in range(3, 18)}}, rata={**{0: 'center', 18: 'center'}, **{j: 'center' for j in range(3, 18)}})
    baris(s, 39, [None, 'Terkumpul', None] + [f'=COUNTIF({K(4+j)}9:{K(4+j)}38,"v")*$C$4/1000' for j in range(15)] + [None, None], {j: '#,##0"k";;"-"' for j in range(3, 18)}, MUDA[W], tebal=True, rata={j: 'center' for j in range(3, 18)}); baris(s, 40, [None, 'Pemenang', None, 'Rahma', 'Tuti'] + [None] * 15, latar=ISI); s.row_dimensions[40].height = 58
    for j in range(15): s.cell(40, 4 + j).alignment = Alignment(textRotation=90, horizontal='center', vertical='center'); s.cell(39, 4 + j).font = Font(name='Calibri', size=8, bold=True)
    pilihan(s, 'D9:R38', 'v'); syarat(s, 'D9:R38', 'D9="v"', 'CDEBD8', '14643B', True); syarat(s, 'D9:R38', 'AND($B9<>"",D9="",COLUMN()-3<=$R$5)', 'F7C6CB'); syarat(s, 'T9:T38', 'AND(ISNUMBER($T9),$T9>0)', None, '9B1C2C', True); s.freeze_panes = 'D9'; cetak(s, tinggi=1); return w

# ------------------------------------------------------------------ kantor dan sekolah
def _absen(s, W, th, bl, nama, kode, baris_, judul_, ket, kol2, libur, data):
    n = 31; akhir = 3 + n; judul(s, judul_, ket, akhir + len(kode) + 1, W); lebar(s, [5, 26, 15] + [3.7] * n + [6] * len(kode) + [9]); tulis(s, 4, 1, 'Bulan', tebal=True); s.merge_cells('A4:B4'); tulis(s, 4, 3, bl, latar=ISI, garis=True, tebal=True, rata='center'); pilihan(s, 'C4', ','.join(BLN)); s.merge_cells('A5:B5'); tulis(s, 5, 1, 'Tahun', tebal=True); tulis(s, 5, 3, th, latar=ISI, garis=True, tebal=True, rata='center'); s.merge_cells('E4:L4'); tulis(s, 4, 5, '=DATE(C5,MATCH(C4,{"' + '","'.join(BLN) + '"},0),1)', f='[$-421]mmmm yyyy', tebal=True, uk=13)
    s.merge_cells('E5:AH5'); tulis(s, 5, 5, 'Kode: ' + ', '.join(f'{a} = {b}' for a, b, _ in kode), warna='5A6478', uk=10); kepala(s, 7, ['No', 'Nama', kol2] + [None] * n + [k[0] for k in kode] + ['Hadir %'], W); kepala(s, 6, [None] * 3 + [None] * n + [None] * (len(kode) + 1), W)
    for d in range(n):
        c = 4 + d; L = K(c); x = s.cell(7, c); x.value = f'=IF({d}<DAY(EOMONTH($E$4,0)),$E$4+{d},"")'; x.number_format = 'd'; x.font = Font(name='Calibri', size=9, bold=True, color='FFFFFF'); y = s.cell(6, c); y.value = f'=IF({L}7="","",MID("MgSnSlRbKmJmSb",WEEKDAY({L}7)*2-1,2))'; y.font = Font(name='Calibri', size=8, color='FFFFFF')
    a, z = 8, 7 + baris_
    for i in range(baris_):
        r = 8 + i; v = nama[i] if i < len(nama) else (None, None); rg = f'$D{r}:${K(akhir)}{r}'; baris(s, r, [f'=IF(B{r}="","",ROW()-7)', v[0], v[1]] + [data(i, d) if i < len(nama) else None for d in range(n)] + [f'=IF($B{r}="","",COUNTIF({rg},"{k[0]}"))' for k in kode] + [f'=IF(OR($B{r}="",COUNTA({rg})=0),"",COUNTIF({rg},"{kode[0][0]}")/COUNTA({rg}))'], {**{3 + n + len(kode): '0%'}}, {1: ISI, 2: ISI}, rata={0: 'center', **{j: 'center' for j in range(3, 4 + n + len(kode))}})
        for d in range(n): s.cell(r, 4 + d).font = Font(name='Calibri', size=9)
    dr = f'D{a}:{K(akhir)}{z}'; pilihan(s, dr, ','.join(k[0] for k in kode))
    for k, b, w_ in kode: syarat(s, dr, f'D{a}="{k}"', w_[0], w_[1], True)
    syarat(s, f'D6:{K(akhir)}{z}', f'AND(D$7<>"",COUNTIF({libur},D$7)>0)', 'F9D3D7', '9B1C2C'); syarat(s, dr, 'AND(D$7<>"",WEEKDAY(D$7)=1)', 'F1F3F7'); syarat(s, dr, 'D$7=""', 'DDE2EA'); s.freeze_panes = 'D8'; cetak(s, ulang='6:7', tinggi=1 if baris_ < 45 else 0); s.page_margins.left = s.page_margins.right = 0.3
KODE_K = [('H', 'hadir', ('DDF1E4', '14643B')), ('S', 'sakit', ('FFE9B8', '7A4B00')), ('I', 'izin', ('D6E6FB', '1F4E8C')), ('C', 'cuti', ('E6DDF8', '4A2E93')), ('A', 'tanpa keterangan', ('F2B8BF', '8A1626'))]
def _libur(w, W):
    s = w.create_sheet('Libur'); judul(s, 'Hari libur 2027', 'Dipakai untuk menandai tanggal merah di lembar absensi. Boleh ditambah atau dihapus.', 2, W); lebar(s, [16, 56]); kepala(s, 4, ['Tanggal', 'Keterangan'], W)
    for i in range(60): v = LIBUR27[i] if i < len(LIBUR27) else None; baris(s, 5 + i, [dt.date.fromisoformat(v[0]) if v else None, v[1] if v else None], {0: '[$-421]dd mmmm yyyy'}, ISI)
    cetak(s, True, area='A1:B45')
def absensi_karyawan():
    import random; rn = random.Random(3); w = Workbook(); s = w.active; s.title = 'Absensi'; nm = [('Andi Saputra', 'Gudang'), ('Budi Santoso', 'Gudang'), ('Citra Lestari', 'Kasir'), ('Dewi Anggraini', 'Admin'), ('Eko Prasetyo', 'Sopir'), ('Fitri Handayani', 'Kasir'), ('Gilang Ramadhan', 'Teknisi'), ('Hendra Wijaya', 'Keamanan'), ('Indah Permata', 'Admin'), ('Joko Susilo', 'Sopir')]; lb = {v[0] for v in LIBUR27}
    def data(i, d):
        t = D(2027, 1, 1) + dt.timedelta(d)
        if t.weekday() == 6 or t.isoformat() in lb or d > 22: return None
        return rn.choices(['H', 'S', 'I', 'C', 'A'], [90, 3, 3, 3, 1])[0]
    _absen(s, TOSKA, 2027, 'Januari', nm, KODE_K, 40, 'Absensi karyawan bulanan', 'Ganti bulan dan tahun, tanggal dan harinya menyesuaikan sendiri. Hari Minggu dan tanggal merah berwarna. Salin lembar ini untuk bulan berikutnya.', 'Bagian', 'Libur!$A$5:$A$64', data); _libur(w, TOSKA); return w
def absensi_siswa():
    import random; rn = random.Random(5); w = Workbook(); W = BIRU; R = w.active; R.title = 'Rekap'; ns = ['Aisyah Putri', 'Bagas Pratama', 'Cahya Ningrum', 'Dimas Aditya', 'Elsa Maharani', 'Farhan Maulana', 'Gita Savitri', 'Hafiz Rahman', 'Intan Permatasari', 'Kevin Saputra', 'Lutfi Hakim', 'Maya Sari']; ks = [('H', 'hadir', KODE_K[0][2]), ('S', 'sakit', KODE_K[1][2]), ('I', 'izin', KODE_K[2][2]), ('A', 'alpa', KODE_K[4][2])]; lb = {v[0] for v in LIBUR27}; bl = BLN[:6]
    judul(R, 'Rekap absensi siswa semester genap', 'Tulis nama siswa di sini sekali saja. Lembar tiap bulan mengikuti, dan rekapnya terhitung sendiri.', 10, W); lebar(R, [6, 32, 14, 11, 11, 11, 11, 13, 3, 3]); tulis(R, 4, 1, 'Kelas', tebal=True); tulis(R, 4, 2, 'VII A', latar=ISI, garis=True, tebal=True); tulis(R, 5, 1, 'Wali', tebal=True); tulis(R, 5, 2, 'Nama wali kelas', latar=ISI, garis=True); kepala(R, 7, ['No', 'Nama siswa', 'NIS', 'Hadir', 'Sakit', 'Izin', 'Alpa', 'Kehadiran'], W)
    for i in range(40): r = 8 + i; baris(R, r, [f'=IF(B{r}="","",ROW()-7)', ns[i] if i < len(ns) else None, None] + [f'=IF($B{r}="","",' + '+'.join(f"N({b}!{K(35+k)}{r})" for b in bl) + ')' for k in range(4)] + [f'=IF(OR($B{r}="",SUM(D{r}:G{r})=0),"",D{r}/SUM(D{r}:G{r}))'], {7: '0%'}, {1: ISI, 2: ISI}, rata={j: 'center' for j in (0, 2, 3, 4, 5, 6, 7)})
    syarat(R, 'H8:H47', 'AND(ISNUMBER($H8),$H8<0.75)', 'F7C6CB', '9B1C2C', True); R.freeze_panes = 'C8'; cetak(R, True)
    for m, b in enumerate(bl):
        s = w.create_sheet(b)
        def data(i, d, m=m):
            if m: return None
            t = D(2027, 1, 1) + dt.timedelta(d); return None if t.weekday() == 6 or t.isoformat() in lb or d < 3 or d > 22 else rn.choices(['H', 'S', 'I', 'A'], [93, 3, 2, 2])[0]
        _absen(s, W, 2027, b, [(f'=IF(Rekap!B{8+i}="","",Rekap!B{8+i})', None) for i in range(40)], ks, 40, 'Absensi siswa ' + b, 'Nama diambil dari lembar Rekap. Isi H, S, I, atau A di setiap tanggal.', 'Catatan', 'Libur!$A$5:$A$64', (lambda i, d, f=data: f(i, d) if i < len(ns) else None))
        for i in range(40): s.cell(8 + i, 2).fill = PatternFill()
    _libur(w, W); return w

def jadwal_shift():
    w = Workbook(); s = w.active; s.title = 'Jadwal'; P = w.create_sheet('Pola'); W = UNGU; n = 31; judul(P, 'Pola dan kode shift', 'Tulis pola berulangnya tanpa spasi. Contoh PPSSMMLL: dua hari pagi, dua sore, dua malam, dua libur.', 5, W); lebar(P, [22, 34, 12, 16, 16]); tulis(P, 4, 1, 'Pola berulang', tebal=True); tulis(P, 4, 2, 'PPSSMMLL', latar=ISI, garis=True, tebal=True, uk=13); tulis(P, 5, 1, 'Tanggal patokan', tebal=True); tulis(P, 5, 2, D(2027, 1, 1), f='[$-421]dd mmmm yyyy', latar=ISI, garis=True, rata='left'); kepala(P, 7, ['Kode', 'Nama shift', 'Jam mulai', 'Jam selesai', 'Orang minimal'], W)
    for i, v in enumerate([('P', 'Pagi', '07.00', '15.00', 2), ('S', 'Sore', '15.00', '23.00', 2), ('M', 'Malam', '23.00', '07.00', 2), ('L', 'Libur', '', '', None)]): baris(P, 8 + i, v, None, ISI, rata={j: 'center' for j in (0, 2, 3, 4)})
    judul(s, 'Jadwal kerja shift', 'Jadwal terisi sendiri dari lembar Pola. Kolom Geser menentukan hari ke berapa tiap orang memulai pola. Untuk tukar shift, ketik kodenya langsung di tanggalnya.', 3 + n + 4, W); lebar(s, [5, 24, 8] + [3.9] * n + [5.5] * 4); s.merge_cells('A4:B4'); tulis(s, 4, 1, 'Bulan', tebal=True); s.merge_cells('A5:B5'); tulis(s, 5, 1, 'Tahun', tebal=True); s.merge_cells('C4:F4'); tulis(s, 4, 3, 'Januari', latar=ISI, garis=True, tebal=True, rata='center'); pilihan(s, 'C4', ','.join(BLN)); s.merge_cells('C5:F5'); tulis(s, 5, 3, 2027, latar=ISI, garis=True, tebal=True, rata='center'); s.merge_cells('I4:P4'); tulis(s, 4, 9, '=DATE(C5,MATCH(C4,{"' + '","'.join(BLN) + '"},0),1)', f='[$-421]mmmm yyyy', tebal=True, uk=13); kepala(s, 7, ['No', 'Nama', 'Geser'] + [None] * n + ['P', 'S', 'M', 'L'], W); kepala(s, 6, [None] * (3 + n + 4), W)
    for d in range(n): c = 4 + d; L = K(c); x = s.cell(7, c); x.value = f'=IF({d}<DAY(EOMONTH($I$4,0)),$I$4+{d},"")'; x.number_format = 'd'; x.font = Font(name='Calibri', size=9, bold=True, color='FFFFFF'); y = s.cell(6, c); y.value = f'=IF({L}7="","",MID("MgSnSlRbKmJmSb",WEEKDAY({L}7)*2-1,2))'; y.font = Font(name='Calibri', size=8, color='FFFFFF')
    nm = ['Andi', 'Budi', 'Citra', 'Dedi', 'Eka', 'Farid', 'Gina', 'Hadi']
    for i in range(24): r = 8 + i; baris(s, r, [f'=IF(B{r}="","",ROW()-7)', nm[i] if i < 8 else None, i if i < 8 else None] + [f'=IF(OR($B{r}="",{K(4+d)}$7=""),"",MID(Pola!$B$4,MOD({K(4+d)}$7-Pola!$B$5+$C{r},LEN(Pola!$B$4))+1,1))' for d in range(n)] + [f'=IF($B{r}="","",COUNTIF($D{r}:$AH{r},"{k}"))' for k in 'PSML'], None, {1: ISI, 2: ISI}, rata={j: 'center' for j in range(0, 3 + n + 4) if j != 1}); [setattr(s.cell(r, 4 + d), 'font', Font(name='Calibri', size=9, bold=True)) for d in range(n)]
    for j, k in enumerate('PSM'): r = 32 + j; baris(s, r, [None, f'Jumlah {["pagi", "sore", "malam"][j]}', None] + [f'=IF({K(4+d)}$7="","",COUNTIF({K(4+d)}$8:{K(4+d)}$31,"{k}"))' for d in range(n)] + [None] * 4, None, MUDA[W], tebal=True, rata={j_: 'center' for j_ in range(3, 3 + n)}); syarat(s, f'D{r}:AH{r}', f'AND(D$7<>"",D{r}<Pola!$E${8+j})', 'F2B8BF', '8A1626', True); [setattr(s.cell(r, 4 + d), 'font', Font(name='Calibri', size=9, bold=True)) for d in range(n)]
    for k, a, b in [('P', 'FFF0B8', '7A4B00'), ('S', 'FAD2B0', '8A3A10'), ('M', 'C9CDF2', '2D2F8A'), ('L', 'E3E7ED', '6A7385')]: syarat(s, 'D8:AH31', f'D8="{k}"', a, b, True)
    s.freeze_panes = 'D8'; cetak(s, tinggi=1); cetak(P, True); return w

def slip_gaji():
    w = Workbook(); S = w.active; S.title = 'Slip'; G = w.create_sheet('Daftar Gaji'); W = TOSKA; ky = [('K01', 'Andi Saputra', 'Kepala gudang', 4200000, 500000, 440000, 300000, 0, 0), ('K02', 'Budi Santoso', 'Sopir', 3600000, 300000, 440000, 450000, 0, 200000), ('K03', 'Citra Lestari', 'Kasir', 3500000, 250000, 440000, 0, 0, 0), ('K04', 'Dewi Anggraini', 'Admin', 3800000, 300000, 440000, 150000, 0, 0), ('K05', 'Eko Prasetyo', 'Teknisi', 3900000, 400000, 400000, 600000, 0, 300000)]
    judul(G, 'Daftar gaji', 'Isi kolom kuning. Potongan BPJS dihitung dari gaji pokok ditambah tunjangan tetap, dengan batas upah di baris atas. Batas JP Rp11.086.300 berlaku sejak Maret 2026 dan bisa naik setiap Maret.', 17, W); lebar(G, [8, 22, 17, 15, 14, 14, 14, 13, 15, 13, 12, 12, 13, 13, 15, 16, 3]); kepala(G, 7, ['Kode', 'Nama', 'Jabatan', 'Gaji pokok', 'Tunjangan tetap', 'Makan dan transpor', 'Lembur', 'Bonus', 'Pendapatan', 'BPJS Kes', 'JHT', 'JP', 'PPh 21', 'Kasbon', 'Total potongan', 'Gaji bersih'], W, tinggi=34); tulis(G, 4, 1, 'Bulan', tebal=True); G.merge_cells('B4:B4'); tulis(G, 4, 2, 'Januari 2027', latar=ISI, garis=True, tebal=True); tulis(G, 5, 1, 'Usaha', tebal=True); tulis(G, 5, 2, 'CV Sumber Rezeki', latar=ISI, garis=True, tebal=True)
    for i, (t, v, f) in enumerate([('BPJS Kes', 0.01, '0%'), ('JHT', 0.02, '0%'), ('JP', 0.01, '0%'), ('Batas BPJS Kes', 12000000, RP), ('Batas JP', 11086300, RP)]): tulis(G, 4, 5 + i, t, rata='center', uk=10, warna='5A6478'); tulis(G, 5, 5 + i, v, f=f, latar=ISI, garis=True, tebal=True, rata='center')
    for i in range(60): r = 8 + i; v = ky[i] if i < 5 else [None] * 9; q = f'=IF(A{r}="","",'; baris(G, r, [v[0], v[1], v[2], v[3], v[4], v[5], v[6], v[7], q + f'SUM(D{r}:H{r}))', q + f'ROUND(MIN(D{r}+E{r},$H$5)*$E$5,0))', q + f'ROUND((D{r}+E{r})*$F$5,0))', q + f'ROUND(MIN(D{r}+E{r},$I$5)*$G$5,0))', 0 if v[0] else None, v[8], q + f'SUM(J{r}:N{r}))', q + f'I{r}-O{r})'], {j: RP for j in range(3, 16)}, {0: ISI, 1: ISI, 2: ISI, 3: ISI, 4: ISI, 5: ISI, 6: ISI, 7: ISI, 12: ISI, 13: ISI})
    baris(G, 68, [None, 'Jumlah', None] + [f'=SUM({K(c)}8:{K(c)}67)' for c in range(4, 17)], {j: RP for j in range(3, 16)}, MUDA[W], tebal=True); G.freeze_panes = 'C8'; cetak(G, ulang='7:7', area='A1:P30')
    judul(S, 'Slip gaji', 'Pilih kode karyawan di sel kuning, isinya berganti sendiri. Cetak satu per satu atau simpan sebagai PDF.', 5, W); lebar(S, [26, 19, 3, 26, 19]); ix = 'MATCH($B$6,\'Daftar Gaji\'!$A$8:$A$67,0)'; am = lambda k: f"=IFERROR(INDEX('Daftar Gaji'!${k}$8:${k}$67,{ix}),\"\")"; S.merge_cells('A4:E4'); tulis(S, 4, 1, "='Daftar Gaji'!B5", tebal=True, uk=15, rata='center'); S.merge_cells('A5:E5'); tulis(S, 5, 1, "=\"Slip gaji \"&'Daftar Gaji'!B4", rata='center', warna='5A6478'); tulis(S, 6, 1, 'Kode karyawan', tebal=True); tulis(S, 6, 2, 'K01', latar=ISI, garis=True, tebal=True, rata='center'); pilihan(S, 'B6', "='Daftar Gaji'!$A$8:$A$67"); tulis(S, 7, 1, 'Nama', tebal=True); tulis(S, 7, 2, am('B')); tulis(S, 8, 1, 'Jabatan', tebal=True); tulis(S, 8, 2, am('C')); kepala(S, 10, ['Pendapatan', 'Jumlah'], W); kepala(S, 10, ['Potongan', 'Jumlah'], W, 4)
    for i, (a, k) in enumerate([('Gaji pokok', 'D'), ('Tunjangan tetap', 'E'), ('Makan dan transpor', 'F'), ('Lembur', 'G'), ('Bonus', 'H')]): baris(S, 11 + i, [a, am(k)], {1: RP})
    for i, (a, k) in enumerate([('BPJS Kesehatan', 'J'), ('Jaminan Hari Tua', 'K'), ('Jaminan Pensiun', 'L'), ('PPh 21', 'M'), ('Kasbon', 'N')]): baris(S, 11 + i, [a, am(k)], {1: RP}, c0=4)
    baris(S, 16, ['Jumlah pendapatan', '=SUM(B11:B15)'], {1: RP}, MUDA[W], tebal=True); baris(S, 16, ['Jumlah potongan', '=SUM(E11:E15)'], {1: RP}, MUDA[W], 4, True); S.merge_cells('A18:D18'); tulis(S, 18, 1, 'GAJI BERSIH YANG DITERIMA', tebal=True, uk=13, latar=W, warna='FFFFFF'); tulis(S, 18, 5, '=B16-E16', tebal=True, uk=13, f=RP, latar=W, warna='FFFFFF'); [setattr(S.cell(18, c), 'fill', isi(W)) for c in range(1, 6)]; S.row_dimensions[18].height = 26; tulis(S, 21, 1, 'Penerima,', rata='center'); tulis(S, 21, 5, 'Bagian keuangan,', rata='center'); tulis(S, 25, 1, '=B7', rata='center', tebal=True); tulis(S, 25, 5, '(........................)', rata='center'); cetak(S, True, area='A1:E26'); return w

def invoice():
    w = Workbook(); s = w.active; s.title = 'Invoice'; W = BIRU; s.sheet_view.showGridLines = False; lebar(s, [5, 40, 10, 11, 17, 19]); s.sheet_properties.tabColor = W
    s.merge_cells('A1:C1'); tulis(s, 1, 1, 'NAMA USAHAMU', tebal=True, uk=20, warna=W); s.merge_cells('D1:F1'); tulis(s, 1, 4, 'INVOICE', tebal=True, uk=24, rata='right', warna='1E2636'); s.row_dimensions[1].height = 34
    for i, t in enumerate(['Jl. Contoh No. 10, Kota', 'WA 0812-0000-0000, email@usahamu.id']): s.merge_cells(start_row=2 + i, start_column=1, end_row=2 + i, end_column=3); tulis(s, 2 + i, 1, t, warna='5A6478')
    for i, (a, v, f) in enumerate([('Nomor', 'INV/2027/001', None), ('Tanggal', D(2027, 1, 5), '[$-421]dd mmmm yyyy'), ('Jatuh tempo', '=F3+14', '[$-421]dd mmmm yyyy')]): tulis(s, 2 + i, 5, a, rata='right', warna='5A6478'); tulis(s, 2 + i, 6, v, f=f, rata='right', tebal=True, latar=ISI if i < 2 else None)
    for c in range(1, 7): s.cell(5, c).border = Border(bottom=Side(style='medium', color=W))
    tulis(s, 7, 1, 'Ditagihkan kepada', tebal=True, warna=W)
    for i, t in enumerate(['Nama pelanggan atau perusahaan', 'Alamat pelanggan', 'Nomor telepon']): s.merge_cells(start_row=8 + i, start_column=1, end_row=8 + i, end_column=3); tulis(s, 8 + i, 1, t, latar=ISI, tebal=i == 0); s.cell(8 + i, 2).fill = s.cell(8 + i, 3).fill = isi(ISI)
    kepala(s, 12, ['No', 'Barang atau jasa', 'Jumlah', 'Satuan', 'Harga', 'Total'], W, tinggi=26); ct = [('Jasa desain logo', 1, 'paket', 750000), ('Cetak kartu nama', 4, 'boks', 45000), ('Spanduk 3 x 1 m', 2, 'lembar', 90000)]
    for i in range(15): r = 13 + i; v = ct[i] if i < 3 else [None] * 4; baris(s, r, [f'=IF(B{r}="","",ROW()-12)', v[0], v[1], v[2], v[3], f'=IF(OR(C{r}="",E{r}=""),"",C{r}*E{r})'], {2: '#,##0.##', 4: RP, 5: RP}, {1: ISI, 2: ISI, 3: ISI, 4: ISI}, rata={0: 'center', 2: 'center', 3: 'center'}); s.row_dimensions[r].height = 19
    for i, (a, p, v) in enumerate([('Subtotal', None, '=SUM(F13:F27)'), ('Diskon', 0, '=-F28*D29'), ('PPN', 0, '=(F28+F29)*D30'), ('Ongkos kirim', None, 0), ('TOTAL', None, '=SUM(F28:F31)')]):
        r = 28 + i; tulis(s, r, 5, a, tebal=True, rata='right'); tulis(s, r, 6, v, f=RP, tebal=True, garis=True, latar=ISI if a == 'Ongkos kirim' else None)
        if p is not None: tulis(s, r, 4, p, f='0%', latar=ISI, garis=True, rata='center')
    for c in (5, 6): s.cell(32, c).fill = isi(W); s.cell(32, c).font = Font(name='Calibri', size=13, bold=True, color='FFFFFF')
    s.row_dimensions[32].height = 26; tulis(s, 29, 1, 'Pembayaran', tebal=True, warna=W)
    for i, t in enumerate(['Bank BRI 0000-00-000000-00-0', 'a.n. Nama pemilik rekening', 'Cantumkan nomor invoice saat transfer.']): s.merge_cells(start_row=30 + i, start_column=1, end_row=30 + i, end_column=3); tulis(s, 30 + i, 1, t, latar=ISI if i < 2 else None, warna=None if i < 2 else '5A6478')
    tulis(s, 35, 6, 'Hormat kami,', rata='center'); tulis(s, 39, 6, 'Nama kamu', rata='center', tebal=True, latar=ISI); s.merge_cells('A41:F41'); tulis(s, 41, 1, 'Terima kasih atas kepercayaannya.', rata='center', miring=True, warna='5A6478'); cetak(s, True, tinggi=1); return w

def daftar_nilai():
    import random; rn = random.Random(11); w = Workbook(); s = w.active; s.title = 'Nilai'; R = w.create_sheet('Ringkasan'); W = HIJAU; ns = ['Aisyah Putri', 'Bagas Pratama', 'Cahya Ningrum', 'Dimas Aditya', 'Elsa Maharani', 'Farhan Maulana', 'Gita Savitri', 'Hafiz Rahman', 'Intan Permatasari', 'Kevin Saputra', 'Lutfi Hakim', 'Maya Sari', 'Nabila Zahra', 'Oscar Wibowo', 'Putri Ayu']; judul(s, 'Daftar nilai siswa', 'Ubah bobot dan KKTP di sel kuning. Nilai akhir, predikat, peringkat, dan ketuntasan dihitung sendiri.', 13, W); lebar(s, [6, 28, 9, 9, 9, 9, 11, 9, 9, 11, 11, 11, 16])
    tulis(s, 4, 1, 'Kelas', tebal=True); tulis(s, 4, 2, 'VII A, Matematika', latar=ISI, garis=True, tebal=True); tulis(s, 5, 1, 'KKTP', tebal=True); tulis(s, 5, 2, 75, latar=ISI, garis=True, tebal=True, rata='left'); tulis(s, 5, 6, 'Bobot', tebal=True, rata='right'); [tulis(s, 5, c, v, f='0%', latar=ISI, garis=True, tebal=True, rata='center') for c, v in ((7, 0.4), (8, 0.3), (9, 0.3))]; tulis(s, 5, 10, '=IF(ROUND(SUM(G5:I5),4)=1,"Bobot 100%","Bobot belum 100%")', uk=10, warna='5A6478'); kepala(s, 7, ['No', 'Nama siswa', 'Tugas 1', 'Tugas 2', 'Tugas 3', 'Tugas 4', 'Rata tugas', 'UTS', 'UAS', 'Nilai akhir', 'Predikat', 'Peringkat', 'Keterangan'], W, tinggi=32)
    for i in range(45):
        r = 8 + i; ada = i < len(ns); v = [min(100, max(48, round(rn.gauss(80, 10)))) if ada else None for _ in range(6)]; baris(s, r, [f'=IF(B{r}="","",ROW()-7)', ns[i] if ada else None, *v[:4], f'=IF(COUNT(C{r}:F{r})=0,"",AVERAGE(C{r}:F{r}))', v[4], v[5], f'=IF(OR(B{r}="",G{r}=""),"",ROUND(G{r}*$G$5+N(H{r})*$H$5+N(I{r})*$I$5,1))', f'=IF(J{r}="","",IF(J{r}>=90,"A",IF(J{r}>=80,"B",IF(J{r}>=70,"C","D"))))', f'=IF(J{r}="","",RANK(J{r},$J$8:$J$52))', f'=IF(J{r}="","",IF(J{r}>=$B$5,"Tuntas","Remedial"))'], {6: '0.0', 9: '0.0'}, {j: ISI for j in (1, 2, 3, 4, 5, 7, 8)}, rata={j: 'center' for j in range(13) if j != 1})
    d = DataValidation(type='decimal', operator='between', formula1='0', formula2='100', allow_blank=True); d.errorTitle = 'Nilai'; d.error = 'Isi angka 0 sampai 100.'; s.add_data_validation(d); d.add('C8:F52'); d.add('H8:I52'); syarat(s, 'M8:M52', '$M8="Remedial"', 'F7C6CB', '9B1C2C', True); syarat(s, 'M8:M52', '$M8="Tuntas"', 'CDEBD8', '14643B'); syarat(s, 'L8:L52', 'AND(ISNUMBER($L8),$L8<=3)', 'FFE9B8', '7A4B00', True); s.freeze_panes = 'C8'
    judul(R, 'Ringkasan kelas', 'Diambil otomatis dari lembar Nilai.', 5, W); lebar(R, [28, 14, 4, 14, 14]); kepala(R, 4, ['Ukuran', 'Hasil'], W)
    for i, (a, b, f) in enumerate([('Jumlah siswa', '=COUNT(Nilai!J8:J52)', '0'), ('Rata-rata kelas', '=IFERROR(AVERAGE(Nilai!J8:J52),"")', '0.0'), ('Nilai tertinggi', '=MAX(Nilai!J8:J52)', '0.0'), ('Nilai terendah', '=MIN(Nilai!J8:J52)', '0.0'), ('Tuntas', '=COUNTIF(Nilai!M8:M52,"Tuntas")', '0'), ('Remedial', '=COUNTIF(Nilai!M8:M52,"Remedial")', '0'), ('Persentase tuntas', '=IFERROR(B9/B5,0)', '0%'), ('Peringkat 1', '=IFERROR(INDEX(Nilai!B8:B52,MATCH(1,Nilai!L8:L52,0)),"")', None)]): baris(R, 5 + i, [a, b], {1: f}, rata={1: 'center'})
    kepala(R, 4, ['Predikat', 'Siswa'], W, 4)
    for i, k in enumerate('ABCD'): baris(R, 5 + i, [k, f'=COUNTIF(Nilai!K8:K52,D{5+i})'], None, c0=4, rata={0: 'center', 1: 'center'})
    grafik(R, 'batang', 'Sebaran predikat', [Reference(R, min_col=5, min_row=4, max_row=8)], Reference(R, min_col=4, min_row=5, max_row=8), 'A15', 14, 7.5, ['2F9E6B'], False); cetak(s, ulang='7:7'); cetak(R, True); return w

def gantt():
    w = Workbook(); s = w.active; s.title = 'Timeline'; W = BIRU; n = 70; judul(s, 'Timeline proyek (Gantt chart)', 'Isi tugas, tanggal mulai, lama, dan kemajuan. Batang waktunya tergambar sendiri. Garis merah menunjukkan hari ini.', 8 + n, W); lebar(s, [5, 32, 15, 12, 7, 12, 10, 1.5] + [2.6] * n); s.merge_cells('A4:B4'); tulis(s, 4, 1, 'Proyek: Pembukaan toko baru', latar=ISI, tebal=True, garis=True); tulis(s, 5, 1, 'Mulai', tebal=True); tulis(s, 5, 2, D(2027, 1, 4), f='[$-421]dd mmmm yyyy', latar=ISI, garis=True, tebal=True, rata='left'); tulis(s, 4, 3, 'Kemajuan total', tebal=True, rata='right'); tulis(s, 4, 4, '=IFERROR(SUMPRODUCT(E8:E47,G8:G47)/SUM(E8:E47),0)', f='0%', tebal=True, latar=MUDA[W], garis=True, rata='center'); tulis(s, 5, 3, 'Selesai proyek', tebal=True, rata='right'); tulis(s, 5, 4, '=MAX(F8:F47)', f=TG, tebal=True, latar=MUDA[W], garis=True, rata='center'); kepala(s, 7, ['No', 'Tugas', 'Penanggung jawab', 'Mulai', 'Hari', 'Selesai', 'Kemajuan'], W, tinggi=26); tg = [('Sewa dan izin tempat', 'Rahma', 0, 10, 1), ('Renovasi ruangan', 'Dedi', 7, 21, 0.7), ('Beli rak dan peralatan', 'Dedi', 14, 14, 0.5), ('Pesan barang dagangan', 'Sinta', 21, 14, 0.2), ('Rekrut pegawai', 'Rahma', 18, 12, 0.4), ('Pasang papan nama', 'Dedi', 30, 5, 0), ('Pelatihan kasir', 'Sinta', 33, 5, 0), ('Promosi media sosial', 'Rahma', 28, 21, 0.1), ('Tata barang', 'Semua', 38, 6, 0), ('Pembukaan', 'Semua', 45, 2, 0)]
    for d in range(n):
        c = 9 + d; L = K(c); x = tulis(s, 7, c, f'=$B$5+{d}', f='d', uk=7, rata='center', warna='5A6478', latar='F1F4F9'); x.border = KOTAK
        if d % 7 == 0: s.merge_cells(start_row=6, start_column=c, end_row=6, end_column=c + 6); tulis(s, 6, c, f'={L}7', f='[$-421]d mmm yy', uk=9, tebal=True, rata='center', warna='FFFFFF', latar=W if d // 7 % 2 == 0 else '3D6CAF')
    for i in range(40):
        r = 8 + i; v = tg[i] if i < 10 else [None] * 5; baris(s, r, [f'=IF(B{r}="","",ROW()-7)', v[0], v[1], D(2027, 1, 4) + dt.timedelta(v[2]) if v[0] else None, v[3], f'=IF(OR(D{r}="",E{r}=""),"",D{r}+E{r}-1)', v[4]], {3: TG, 5: TG, 6: '0%'}, {1: ISI, 2: ISI, 3: ISI, 4: ISI, 6: ISI}, rata={0: 'center', 3: 'center', 4: 'center', 5: 'center', 6: 'center'}); s.row_dimensions[r].height = 18
        for d in range(n): s.cell(r, 9 + d).border = Border(bottom=Side(style='hair', color='DDE2EA'))
    dr = f'I8:{K(8+n)}47'; syarat(s, dr, 'AND($D8<>"",$E8<>"",I$7>=$D8,I$7<$D8+ROUND($E8*$G8,0))', '1F4E8C'); syarat(s, dr, 'AND($D8<>"",$E8<>"",I$7>=$D8,I$7<=$F8)', '9DBBE6'); syarat(s, f'I7:{K(8+n)}47', 'I$7=TODAY()', 'F2B8BF'); syarat(s, dr, 'WEEKDAY(I$7)=1', 'EEF1F6'); s.conditional_formatting.add('G8:G47', DataBarRule(start_type='num', start_value=0, end_type='num', end_value=1, color='63C08B')); s.freeze_panes = 'C8'; cetak(s, tinggi=1, area=f'A1:{K(8+n)}27'); return w

def todo():
    w = Workbook(); s = w.active; s.title = 'Tugas'; W = UNGU; judul(s, 'Daftar tugas', 'Pilih status dan prioritas dari daftar. Tugas yang lewat tenggat berwarna merah, yang selesai tercoret.', 8, W); lebar(s, [5, 42, 15, 13, 14, 15, 14, 30]); tulis(s, 4, 2, '=COUNTIF(F8:F207,"Selesai")&" dari "&COUNTA(B8:B207)&" tugas selesai"', tebal=True, uk=13); s.merge_cells('C4:D4'); tulis(s, 4, 3, '=IFERROR(COUNTIF(F8:F207,"Selesai")/COUNTA(B8:B207),0)', f='0%', tebal=True, rata='center', garis=True); s.conditional_formatting.add('C4', DataBarRule(start_type='num', start_value=0, end_type='num', end_value=1, color='8E6FE0')); tulis(s, 5, 2, 'Hari ini', rata='right', warna='5A6478'); tulis(s, 5, 3, '=TODAY()', f=TG, warna='5A6478', rata='center'); kepala(s, 7, ['No', 'Tugas', 'Kelompok', 'Prioritas', 'Tenggat', 'Status', 'Sisa hari', 'Catatan'], W); ct = [('Bayar listrik dan internet', 'Rumah', 'Tinggi', (1, 10), 'Selesai'), ('Kirim laporan bulanan', 'Kerja', 'Tinggi', (1, 31), 'Dikerjakan'), ('Perpanjang STNK', 'Pribadi', 'Sedang', (2, 14), 'Belum'), ('Pesan tiket mudik', 'Keluarga', 'Tinggi', (2, 1), 'Belum'), ('Servis motor', 'Pribadi', 'Rendah', (2, 20), 'Belum'), ('Belanja bahan rapat', 'Kerja', 'Sedang', (1, 18), 'Selesai')]
    for i in range(200): r = 8 + i; v = ct[i] if i < 6 else [None] * 5; baris(s, r, [f'=IF(B{r}="","",ROW()-7)', v[0], v[1], v[2], D(2027, *v[3]) if v[3] else None, v[4], f'=IF(OR(B{r}="",E{r}="",F{r}="Selesai"),"",E{r}-$C$5)', None], {4: TG, 6: '0" hari";[Red]"lewat "0" hari";"hari ini"'}, {1: ISI, 2: ISI, 3: ISI, 4: ISI, 5: ISI, 7: ISI}, rata={0: 'center', 3: 'center', 4: 'center', 5: 'center', 6: 'center'})
    pilihan(s, 'C8:C207', 'Kerja,Rumah,Pribadi,Keluarga,Sekolah,Belanja'); pilihan(s, 'D8:D207', 'Tinggi,Sedang,Rendah'); pilihan(s, 'F8:F207', 'Belum,Dikerjakan,Selesai'); s.conditional_formatting.add('B8:B207', FormulaRule(formula=['$F8="Selesai"'], font=Font(strike=True, color='8A93A5'))); syarat(s, 'F8:F207', '$F8="Selesai"', 'CDEBD8', '14643B'); syarat(s, 'F8:F207', '$F8="Dikerjakan"', 'FFE9B8', '7A4B00'); syarat(s, 'D8:D207', '$D8="Tinggi"', 'F7C6CB', '9B1C2C', True); syarat(s, 'E8:E207', 'AND($E8<>"",$E8<$C$5,$F8<>"Selesai")', 'F2B8BF', '8A1626', True); s.freeze_panes = 'A8'; s.auto_filter.ref = 'A7:H207'; cetak(s, ulang='7:7', area='A1:H40'); return w

def inventaris():
    w = Workbook(); s = w.active; s.title = 'Inventaris'; R = w.create_sheet('Rekap'); W = ABU; it = [('INV-001', 'Laptop kantor', 'Elektronik', 'Asus Vivobook', 'Ruang admin', D(2024, 3, 12), 8500000, 4, 'Baik'), ('INV-002', 'Printer', 'Elektronik', 'Epson L3210', 'Ruang admin', D(2023, 7, 4), 2400000, 4, 'Baik'), ('INV-003', 'Meja kerja', 'Mebel', 'Kayu jati', 'Ruang admin', D(2022, 1, 20), 1200000, 8, 'Baik'), ('INV-004', 'Kursi tamu', 'Mebel', None, 'Ruang tamu', D(2021, 5, 9), 2750000, 8, 'Rusak ringan'), ('INV-005', 'AC 1 PK', 'Elektronik', 'Daikin', 'Ruang rapat', D(2022, 11, 2), 4300000, 8, 'Baik'), ('INV-006', 'Proyektor', 'Elektronik', 'Epson EB-X06', 'Ruang rapat', D(2019, 8, 15), 6100000, 4, 'Rusak berat'), ('INV-007', 'Motor operasional', 'Kendaraan', 'Honda Revo', 'Garasi', D(2023, 2, 1), 16500000, 8, 'Baik')]; judul(s, 'Inventaris barang', 'Nilai buku dihitung dengan penyusutan garis lurus sampai hari ini. Umur ekonomis dalam tahun.', 13, W); lebar(s, [12, 26, 14, 20, 18, 13, 16, 9, 14, 16, 16, 12, 24]); tulis(s, 4, 2, 'Nilai perolehan', tebal=True, rata='right'); tulis(s, 4, 3, '=SUM(G7:G506)', f=RP, tebal=True, latar=MUDA[W], garis=True); tulis(s, 4, 5, 'Nilai buku sekarang', tebal=True, rata='right'); s.merge_cells('F4:G4'); tulis(s, 4, 6, '=SUM(K7:K506)', f=RP, tebal=True, latar=MUDA[W], garis=True); tulis(s, 4, 9, 'Per tanggal', rata='right'); tulis(s, 4, 10, '=TODAY()', f=TG, rata='left'); kepala(s, 6, ['Kode', 'Nama barang', 'Jenis', 'Merek atau tipe', 'Lokasi', 'Tanggal beli', 'Harga beli', 'Umur', 'Kondisi', 'Penyusutan', 'Nilai buku', 'Pemakaian', 'Catatan'], W, tinggi=30)
    for i in range(500):
        r = 7 + i; v = it[i] if i < len(it) else [None] * 9
        if i < 250: q = f'=IF(OR(F{r}="",G{r}="",H{r}=""),"",'; baris(s, r, [*v, q + f'MIN(G{r},G{r}/H{r}*MAX(0,$J$4-F{r})/365.25))', q + f'G{r}-J{r})', q + f'MIN(1,J{r}/G{r}))', None], {5: TG, 6: RP, 9: RP, 10: RP, 11: '0%'}, {j: ISI for j in (0, 1, 2, 3, 4, 5, 6, 7, 8, 12)}, rata={7: 'center', 8: 'center', 11: 'center'})
    pilihan(s, 'C7:C506', 'Elektronik,Mebel,Kendaraan,Alat kerja,Bangunan,Lainnya'); pilihan(s, 'I7:I506', 'Baik,Rusak ringan,Rusak berat,Hilang'); syarat(s, 'I7:I506', '$I7="Rusak berat"', 'F2B8BF', '8A1626', True); syarat(s, 'I7:I506', '$I7="Rusak ringan"', 'FFE9B8', '7A4B00'); s.freeze_panes = 'C7'; s.auto_filter.ref = 'A6:M506'; judul(R, 'Rekap inventaris', 'Ringkasan jumlah dan nilai per jenis serta kondisi.', 7, W); lebar(R, [20, 12, 12, 14, 14, 12, 19]); kepala(R, 4, ['Jenis', 'Jumlah', 'Baik', 'Rusak ringan', 'Rusak berat', 'Hilang', 'Nilai buku'], W)
    for i, j in enumerate(['Elektronik', 'Mebel', 'Kendaraan', 'Alat kerja', 'Bangunan', 'Lainnya']): r = 5 + i; baris(R, r, [j, f'=COUNTIF(Inventaris!$C$7:$C$506,A{r})'] + [f'=COUNTIFS(Inventaris!$C$7:$C$506,$A{r},Inventaris!$I$7:$I$506,{c}$4)' for c in 'CDEF'] + [f'=SUMIFS(Inventaris!$K$7:$K$506,Inventaris!$C$7:$C$506,A{r})'], {6: RP, **{j_: '0;-0;"-"' for j_ in range(1, 6)}}, rata={j_: 'center' for j_ in range(1, 6)})
    baris(R, 11, ['Jumlah'] + [f'=SUM({c}5:{c}10)' for c in 'BCDEFG'], {6: RP}, MUDA[W], tebal=True, rata={j_: 'center' for j_ in range(1, 6)}); cetak(s, ulang='6:6', area='A1:M35'); cetak(R, True); return w

def daftar_hadir():
    w = Workbook(); s = w.active; s.title = 'Daftar Hadir'; W = TOSKA; s.sheet_view.showGridLines = False; s.sheet_properties.tabColor = W; lebar(s, [6, 34, 26, 20, 15, 15]); s.merge_cells('A1:F1'); tulis(s, 1, 1, 'DAFTAR HADIR', tebal=True, uk=18, rata='center'); s.row_dimensions[1].height = 30
    for i, (a, b) in enumerate([('Kegiatan', 'Rapat koordinasi bulanan'), ('Hari, tanggal', 'Senin, 11 Januari 2027'), ('Waktu', '09.00 sampai selesai'), ('Tempat', 'Ruang rapat lantai 2')]): tulis(s, 3 + i, 1, a, tebal=True); s.merge_cells(start_row=3 + i, start_column=3, end_row=3 + i, end_column=6); tulis(s, 3 + i, 3, b, latar=ISI)
    kepala(s, 8, ['No', 'Nama', 'Jabatan atau instansi', 'Nomor HP', 'Tanda tangan', None], W, tinggi=24); s.merge_cells('E8:F8')
    for i in range(40): r = 9 + i; baris(s, r, [i + 1, None, None, None, f'{i+1}.' if i % 2 == 0 else None, f'{i+1}.' if i % 2 else None], None, {1: ISI, 2: ISI, 3: ISI}, rata={0: 'center'}); s.row_dimensions[r].height = 25; s.cell(r, 5).alignment = s.cell(r, 6).alignment = Alignment(vertical='top'); s.cell(r, 5).border = Border(left=TIPIS, top=TIPIS, bottom=TIPIS); s.cell(r, 6).border = Border(right=TIPIS, top=TIPIS, bottom=TIPIS)
    tulis(s, 50, 5, 'Ketua panitia,', rata='center'); s.merge_cells('E50:F50'); s.merge_cells('E54:F54'); tulis(s, 54, 5, '(..............................)', rata='center'); cetak(s, True, '8:8'); return w

def jadwal_pelajaran():
    w = Workbook(); s = w.active; s.title = 'Jadwal'; M = w.create_sheet('Mapel'); W = HIJAU; mp = [('Matematika', 'Bu Ratna', 'D6E6FB'), ('Bahasa Indonesia', 'Pak Yusuf', 'FFE9B8'), ('Bahasa Inggris', 'Bu Mira', 'E6DDF8'), ('IPA', 'Pak Dani', 'D3F0DE'), ('IPS', 'Bu Laila', 'FAD9C6'), ('PPKn', 'Pak Hadi', 'F9D3D7'), ('Agama', 'Pak Ustaz Amin', 'CDEFEF'), ('PJOK', 'Pak Roni', 'E9F2C4'), ('Seni Budaya', 'Bu Wulan', 'F8D5EA'), ('Informatika', 'Pak Rizal', 'D9DDE6'), ('Muatan Lokal', 'Bu Hesti', 'F1E3CB'), ('Upacara', None, 'ECEFF4')]; judul(M, 'Mata pelajaran', 'Ganti nama mapel dan gurunya di sini. Jumlah jam dihitung dari lembar Jadwal.', 4, W); lebar(M, [26, 26, 14, 4]); kepala(M, 4, ['Mata pelajaran', 'Guru', 'Jam per minggu'], W)
    for i in range(18): v = mp[i] if i < 12 else [None] * 3; baris(M, 5 + i, [v[0], v[1], f'=IF(A{5+i}="","",COUNTIF(Jadwal!$C$6:$H$17,A{5+i}))'], None, {0: ISI, 1: ISI}, rata={2: 'center'})
    judul(s, 'Jadwal pelajaran', 'Pilih mata pelajaran dari daftar. Warnanya mengikuti mapel.', 8, W); lebar(s, [5, 16, 19, 19, 19, 19, 19, 19]); tulis(s, 4, 2, 'Kelas', tebal=True, rata='right'); tulis(s, 4, 3, 'VII A', tebal=True, latar=ISI, garis=True); tulis(s, 4, 4, 'Semester', tebal=True, rata='right'); tulis(s, 4, 5, 'Genap 2026/2027', tebal=True, latar=ISI, garis=True); kepala(s, 5, ['Jam', 'Waktu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], W); wk = ['07.15-07.55', '07.55-08.35', '08.35-09.15', '09.15-09.30', '09.30-10.10', '10.10-10.50', '10.50-11.30', '11.30-12.10', '12.10-12.50', '12.50-13.30', None, None]; js = [['Upacara', 'IPA', 'Matematika', 'Bahasa Inggris', 'PJOK', 'IPS'], ['Matematika', 'IPA', 'Matematika', 'Bahasa Inggris', 'PJOK', 'IPS'], ['Matematika', 'Bahasa Indonesia', 'IPA', 'Matematika', 'Agama', 'Seni Budaya'], ['Istirahat'] * 6, ['Bahasa Indonesia', 'Bahasa Indonesia', 'IPA', 'Matematika', 'Agama', 'Seni Budaya'], ['Bahasa Indonesia', 'PPKn', 'Bahasa Inggris', 'IPS', 'Informatika', 'Muatan Lokal'], ['Agama', 'PPKn', 'Bahasa Inggris', 'IPS', 'Informatika', 'Muatan Lokal'], ['Istirahat', 'Istirahat', 'Istirahat', 'Istirahat', None, None], ['IPA', 'Bahasa Indonesia', 'Informatika', 'PPKn', None, None], ['IPA', 'Bahasa Indonesia', 'Informatika', 'Bahasa Indonesia', None, None], [None] * 6, [None] * 6]
    for i in range(12): r = 6 + i; baris(s, r, [i + 1, wk[i], *js[i]], None, {0: MUDA[W], 1: ISI}, rata={j: 'center' for j in range(8)}); s.row_dimensions[r].height = 27
    pilihan(s, 'C6:H17', '=Mapel!$A$5:$A$22'); [syarat(s, 'C6:H17', f'AND(C6<>"",C6=Mapel!$A${5+i})', c) for i, (_, _, c) in enumerate(mp)]; syarat(s, 'C6:H17', 'C6="Istirahat"', 'F1F3F7', '6A7385'); cetak(s, tinggi=1); cetak(M, True); return w

def kalender():
    w = Workbook(); s = w.active; s.title = 'Kalender'; W = MERAH; judul(s, 'Kalender', 'Ganti tahun di sel kuning. Tanggal merah diambil dari lembar Libur, jadi untuk tahun lain daftar liburnya perlu diganti.', 24, W); lebar(s, [1.5] + ([5.2] * 7 + [2]) * 3); s.merge_cells('B4:D4'); tulis(s, 4, 2, 2027, tebal=True, uk=16, latar=ISI, garis=True, rata='center')
    for m in range(12):
        r0 = 6 + (m // 3) * 9; c0 = 2 + (m % 3) * 8; s.merge_cells(start_row=r0, start_column=c0, end_row=r0, end_column=c0 + 6); tulis(s, r0, c0, BLN[m], tebal=True, uk=13, rata='center', warna=W)
        for d, h in enumerate(['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']): tulis(s, r0 + 1, c0 + d, h, tebal=True, uk=9, rata='center', latar=MUDA[W], warna=W if d == 6 else '5A6478')
        for b in range(6):
            for d in range(7): k = b * 7 + d; t = f'DATE($B$4,{m+1},1)-WEEKDAY(DATE($B$4,{m+1},1),2)+1+{k}'; x = tulis(s, r0 + 2 + b, c0 + d, f'=IF(MONTH({t})={m+1},{t},"")', f='d', rata='center', uk=11, warna='B3203A' if d == 6 else None)
    dr = 'B6:Y41'; syarat(s, dr, 'AND(ISNUMBER(B6),COUNTIF(Libur!$A$5:$A$64,B6)>0)', 'F7C6CB', '9B1C2C', True); syarat(s, dr, 'AND(ISNUMBER(B6),B6=TODAY())', 'FFE08A', '1E2636', True); cetak(s, True, tinggi=1); _libur(w, W); return w

DAFTAR = [
    ('keuangan-pribadi', keuangan_pribadi), ('pemasukan-pengeluaran-bulanan', kas_bulanan), ('buku-kas-umum', buku_kas), ('laporan-keuangan-umkm', laporan_umkm), ('stok-barang', stok_barang), ('rekap-penjualan', penjualan), ('utang-piutang', hutang_piutang), ('tabel-cicilan-pinjaman', cicilan), ('target-tabungan', tabungan), ('rab', rab), ('hpp-harga-jual', hpp), ('anggaran-pernikahan', anggaran_nikah), ('arisan', arisan),
    ('absensi-karyawan', absensi_karyawan), ('absensi-siswa', absensi_siswa), ('jadwal-kerja-shift', jadwal_shift), ('slip-gaji', slip_gaji), ('invoice', invoice), ('daftar-nilai-siswa', daftar_nilai), ('timeline-gantt-chart', gantt), ('daftar-tugas', todo), ('inventaris-barang', inventaris), ('daftar-hadir', daftar_hadir), ('jadwal-pelajaran', jadwal_pelajaran), ('kalender-2027', kalender),
]

def tanam(asal, hitung, tujuan):
    """Menulis hasil hitungan LibreOffice ke dalam berkas asli tanpa mengubah hal lain."""
    v = load_workbook(hitung, data_only=True); zi = zipfile.ZipFile(asal); zo = zipfile.ZipFile(tujuan, 'w', zipfile.ZIP_DEFLATED, compresslevel=9); nm = v.sheetnames; galat = []
    for n in zi.namelist():
        d = zi.read(n); m = re.match(r'xl/worksheets/sheet(\d+)\.xml$', n)
        if m:
            ws = v[nm[int(m.group(1)) - 1]]; t = d.decode('utf-8')
            def ganti(x):
                a, ref, sisa, f = x.group(1), x.group(2), x.group(3), x.group(4); z = ws[ref].value; sisa = re.sub(r' t="\w+"', '', sisa)
                if z is None: z = ''
                if isinstance(z, str) and z.startswith('#'): galat.append((ws.title, ref, z, f[:80]))
                if isinstance(z, bool): return f'<c r="{ref}"{sisa} t="b"><f>{f}</f><v>{int(z)}</v></c>'
                if isinstance(z, (dt.datetime, dt.date)): z = (dt.datetime.combine(z, dt.time()) if not isinstance(z, dt.datetime) else z); z = (z - dt.datetime(1899, 12, 30)).total_seconds() / 86400; z = int(z) if z == int(z) else z
                if isinstance(z, dt.time): z = 0
                if isinstance(z, (int, float)): return f'<c r="{ref}"{sisa}><f>{f}</f><v>{z}</v></c>'
                return f'<c r="{ref}"{sisa} t="str"><f>{f}</f><v>' + z.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') + '</v></c>'
            t = re.sub(r'<c()\s+r="([A-Z]+\d+)"([^>]*)><f>([^<]*)</f><v\s*/?>(?:</v>)?</c>', ganti, t); d = t.encode('utf-8')
        if n == 'xl/workbook.xml': d = re.sub(rb'<calcPr[^>]*/>', b'<calcPr calcId="191029" fullCalcOnLoad="1"/>', d)
        zo.writestr(n, d)
    zo.close(); return galat

def rapikan(w):
    # gabungan yang isinya cuma satu sel ditolak Excel
    for ws in w:
        for m in list(ws.merged_cells.ranges):
            if m.min_row == m.max_row and m.min_col == m.max_col: ws.merged_cells.remove(m)
        for dv in ws.data_validations.dataValidation:
            if dv.formula1 and dv.formula1.startswith('"') and len(dv.formula1) > 257: raise ValueError(ws.title + ': daftar pilihan terlalu panjang')

def main(pilih):
    os.makedirs(KE, exist_ok=True); tmp = tempfile.mkdtemp(); ada = []
    for n, f in DAFTAR:
        if pilih and n not in pilih: continue
        w = f(); rapikan(w); w.properties.creator = 'Alatku, urusanku.id'; w.properties.title = n; w.save(os.path.join(tmp, n + '.xlsx')); ada.append(n)
    os.makedirs(tmp + '/h'); subprocess.run(['soffice', '--headless', '--convert-to', 'xlsx:Calc MS Excel 2007 XML', '--outdir', tmp + '/h'] + [f'{tmp}/{n}.xlsx' for n in ada], check=True, capture_output=True, timeout=600)
    for n in ada:
        g = tanam(f'{tmp}/{n}.xlsx', f'{tmp}/h/{n}.xlsx', f'{KE}/{n}.xlsx'); print(n, os.path.getsize(f'{KE}/{n}.xlsx') // 1024, 'KB', 'GALAT ' + str(g[:4]) if g else '')
    shutil.rmtree(tmp)
if __name__ == '__main__': main(sys.argv[1:])
