#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '1ba24a03723a53260aa95f2470bc81978dfac5e7be326fae7aa5cf2ae14f9470  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alatku: Tes Otak, Olahraga di Rumah, Habiskan 1 Triliun, Laut Terdalam, Surat untuk Masa Depan'
git push
