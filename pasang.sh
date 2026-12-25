#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'd9cf65bc84aa88de24b928838b72feee9b4f1c5c02a30a7ae27a819ef4e130a1  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah 35 alat: turunan, integral, limit, grafik, matriks, kimia, statistik skripsi, gizi anak, selamatan, HPP, bangunan, jaringan'
git push
