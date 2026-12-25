#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'c9434e3dbb273c1c2e8bb509daf85230b5dabac956da71246386d40f17c004b2  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sembilan alat harian: transkrip audio, metadata foto, kontak, gabung Excel, kompres MP3, patungan, diskon, selisih tanggal'
git push
