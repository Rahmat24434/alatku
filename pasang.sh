#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '0f41d3a1fed8c5cb741b1f4515a9bb8d9455fe039aa9db61967aee9f3a0dcf14  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Panitia kurban, tidur cepat, dan 31 kata gaul baru'
git push
