#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '9f3a686d47659338fdcad0edae0ec63e99a840591f2b2ffbb22e2f48ad30af8b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Desainku: impor PowerPoint, Edit PPT Online, tautan, PDF bisa disalin, penghapus objek, grafik PowerPoint asli'
git push
