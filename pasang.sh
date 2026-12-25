#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'ecb91f9b67902bb6c7ae278f91289a67e8ea841299f6735e6603dde0c8232e45  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Desainku: PDF vektor dan SVG, cari dan ganti nama desain, ukuran A6'
git push
