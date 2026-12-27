#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '78b9ee3ac128e1741ab5675ef24760c2eaf1663cf01e2fe21a4ad753e44aabbc  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tiga belas alat baru: program semester, jurnal mengajar, latihan TOEFL dan tenses, kosakata, hitung bersusun, membaca jam, Hangul, kamus Sunda dan Banjar, bahasa gaul, kata-kata'
git push
