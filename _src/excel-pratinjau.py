#!/usr/bin/env python3
"""Gambar pratinjau template Excel: LibreOffice -> PDF -> WebP. Jalankan setelah excel.py."""
import os, sys, subprocess, tempfile, shutil, json, glob
from PIL import Image, ImageChops
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KE = AKAR + '/assets/excel'
# bagian yang diperlihatkan: lebar dari kiri, dan tinggi dibanding lebarnya
POTONG = {'invoice': (1, 1.3), 'kalender-2027-1': (1, 1.3), 'rab': (1, 1.1), 'hpp-harga-jual': (1, 1), 'absensi-karyawan-1': (0.62, 0.62), 'absensi-siswa-2': (0.62, 0.62), 'absensi-siswa-3': (0.62, 0.62), 'inventaris-barang-1': (0.72, 0.5), 'slip-gaji-2': (0.7, 0.5), 'timeline-gantt-chart-1': (0.86, 0.52), 'jadwal-kerja-shift-1': (0.8, 0.62), 'keuangan-pribadi-1': (1, 0.8), 'daftar-hadir': (1, 0.85), 'arisan': (0.75, 0.7)}
# nama lembar (urutan halaman pertama tiap lembar) yang ditampilkan
def main(pilih):
    from openpyxl import load_workbook
    os.makedirs(KE + '/pra', exist_ok=True); tmp = tempfile.mkdtemp(); prof = tmp + '/prof'; os.makedirs(prof + '/user'); open(prof + '/user/registrymodifications.xcu', 'w').write('<?xml version="1.0" encoding="UTF-8"?><oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><item oor:path="/org.openoffice.Setup/L10N"><prop oor:name="ooSetupSystemLocale" oor:op="fuse"><value>id-ID</value></prop></item></oor:items>'); n = [os.path.basename(f)[:-5] for f in sorted(glob.glob(KE + '/*.xlsx'))]; n = [x for x in n if not pilih or x in pilih]
    daftar = json.load(open(KE + '/pra/daftar.json')) if os.path.exists(KE + '/pra/daftar.json') else {}
    for x in n:
        wb = load_workbook(f'{KE}/{x}.xlsx'); nm = wb.sheetnames; hal = []
        for i, s in enumerate(nm[:3]):   # tiap lembar jadi berkas sendiri supaya halamannya pasti
            w2 = load_workbook(f'{KE}/{x}.xlsx')
            for t in nm:
                if t != s: w2[t].sheet_state = 'hidden'; w2[t].print_area = None
            w2.active = i; w2.save(f'{tmp}/{x}__{i}.xlsx'); hal.append(s)
        subprocess.run(['soffice', '-env:UserInstallation=file://' + prof, '--headless', '--convert-to', 'pdf', '--outdir', tmp] + [f'{tmp}/{x}__{i}.xlsx' for i in range(len(hal))], check=True, capture_output=True, timeout=300); daftar[x] = []
        for i, s in enumerate(hal):
            subprocess.run(['pdftoppm', '-r', '110', '-f', '1', '-l', '1', '-png', f'{tmp}/{x}__{i}.pdf', f'{tmp}/{x}__{i}'], check=True); g = sorted(glob.glob(f'{tmp}/{x}__{i}*.png'))[0]; im = Image.open(g).convert('RGB'); bb = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).getbbox(); im = im.crop((max(0, bb[0] - 10), max(0, bb[1] - 10), min(im.width, bb[2] + 10), min(im.height, bb[3] + 10)))
            lw, lt = POTONG.get(f'{x}-{i+1}', POTONG.get(x, (1, 0.8))); im = im.crop((0, 0, int(im.width * lw), im.height)); im = im.crop((0, 0, im.width, min(im.height, int(im.width * lt))))
            im = im.resize((920, round(im.height * 920 / im.width)), Image.LANCZOS); im.save(f'{KE}/pra/{x}-{i+1}.webp', quality=70, method=6); daftar[x].append([s, im.width, im.height])
        print(x, daftar[x])
    json.dump(daftar, open(KE + '/pra/daftar.json', 'w'), ensure_ascii=False, separators=(',', ':')); shutil.rmtree(tmp)
main(sys.argv[1:])
