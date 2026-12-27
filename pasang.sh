#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '83887d9d8861b7fd6cd4c2c1374de19212892396d9e32e17c2f5d3508b8a4dd1  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Aplikasi pencatatan: kos, stok barang, laundry, tabungan siswa, agenda surat, perpustakaan, denah duduk, inventaris, pengingat dokumen, meteran'
git push
