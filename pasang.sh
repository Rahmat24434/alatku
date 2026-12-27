#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'b6f1174f110f125679ab4924b4e082976f1bc284b4bf2c16050760ed95ac8137  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah 37 alat: olah data skripsi, pembuat grafik, teks upacara, laba rugi, jarak antar kota, Braille, dan lainnya'
git push
