#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'de1fae56282079935960677f316d33ab6b43114ba4722491b3ea5b8b644106a5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah 12 alat: kalori makanan, jangka sorong, mikrometer, susun balok, siklus haid, pelunasan utang, inflasi, ROAS, cc motor, molaritas, numerologi, right issue'
git push
