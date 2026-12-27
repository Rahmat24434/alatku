#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'b62623782ebd134e57fca998f85a4f8776121a30387f0c412c12004c887b64af  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Persiapan Ramadan: buku kegiatan, jadwal imam, takjil, ronda, menu, panitia zakat'
git push
