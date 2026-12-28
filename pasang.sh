#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '18456ffe08985534c37e1f5dc3248d19349076d60bc1b317f3df203a9d3ee8a5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sepuluh alat baru: kuis langsung, layar kelas, kartu jawaban, cek APK, cek link, cek domain, cek situs mati, kirim file, radio online'
git push
