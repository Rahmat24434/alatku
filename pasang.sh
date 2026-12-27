#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '4adb8d16ddcb39b1b4901b9a975b5034b4b466e0458c2215d0b740b0a496b9f7  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah 28 alat: PPh final UMKM 2026, tulisan Arab, kaomoji, negara di dunia, tata surya, angklung, gamelan, kalimba, cek BPM'
git push
