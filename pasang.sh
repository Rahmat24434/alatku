#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '2d68ea66e5be8cf1b75fe7aae29452ed651cf107897617e442357f2307632589  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Enam belas alat baru: sekolah, akuntansi, bahasa Jawa, denah rumah, dan game'
git push
