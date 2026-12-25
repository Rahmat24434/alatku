#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'f2d4b7ff39eb2dedea30d8a515ca9b2d50fc9576fe0856fd449a0415df4f1311  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Desainku: desain otomatis, bagan dari tulisan, alat cepat, kalender, barcode, periksa desain, word cloud'
git push
