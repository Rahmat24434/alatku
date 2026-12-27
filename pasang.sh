#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'b4b2642e26f535c01a773cd18c25129c2af7f12468881edcd631a5690e8d7532  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kalkulator bangunan dan rumah, pola potong, kuis dan soal cerdas cermat, sembilan permainan papan dan asah otak'
git push
