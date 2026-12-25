#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '0e13a7868841da77c2bcd0b20e639daa89932407977fd39193c168bfa93c5855  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Template video siap isi, 189 efek, judul bergerak, halaman efek video dan efek foto'
git push
