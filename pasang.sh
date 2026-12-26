#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '456edebcf6350792c56e8b1aa46dbc9bd1564209e0b864b465db76698dc20a4b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah aplikasi kasir, catatan keuangan, dan catatan online'
git push
