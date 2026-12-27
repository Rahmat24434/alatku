#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '007c9b1cf0e75da577759f853694f4afba9a6a3a618dd944f25cd39d0e68c050  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kosakata Arab, Jepang, Korea, Mandarin, kata baku, kartu hafalan, kisi-kisi soal, dan niat Ramadan'
git push
