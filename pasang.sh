#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '52f16e57c581f94cb6905c38c497f96fc76f166a8b41f89b38adc0318438ed6a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Empat alat baru: Darurat Digital, Pertolongan Pertama, Contekan SPT Coretax, dan Rute Kuliah 2027'
git push
