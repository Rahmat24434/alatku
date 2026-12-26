#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '83b433f226668b74770a556683e8b1ed4c2a7ede4eda4182488c697cfb70fce7  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah cek ejaan, kalkulator SNBP, jadwal imunisasi, huruf hijaiyah, asmaul husna, dan tes mata'
git push
