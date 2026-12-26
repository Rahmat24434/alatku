#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '6b3350d67a9e1ce737cf09404d5b45d079aeb7a7276f590d6e846aa85da21039  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah foto jadi kartun, nama bayi, ide username, dan kalkulator cinta'
git push
