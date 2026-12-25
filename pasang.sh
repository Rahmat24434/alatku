#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'c122d0b0686c93a98a3e8630a412ff8ce6760a96152457be23c20dc2f72e2c4e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Desainku: studio desain lengkap, 51 template baru, presentasi, papan tulis, mockup'
git push
