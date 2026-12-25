#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '8a9a8b8616553e7b6be15de0e0db396dead1a4a97c1450590c2fa824c58b9194  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Studio konten: editor video, desain gambar dengan 91 templat, efek suara, musik, dan alat video baru'
git push
