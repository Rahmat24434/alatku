#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '3ea7c4e6614ff43b90b33e149687df4115902cd594c569ae1f559a8eedde0216  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm '35 alat baru: balap bebek undian, spin angka huruf makanan kelompok, doorprize, bingo, ukuran PDF dan foto, tes vokal, hitung mundur Ramadhan'
git push
