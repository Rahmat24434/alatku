#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '49e201bf4dcaaafbf5e1a5c2cb7a9cecc236fca677094227d96218dbe44cc98b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Gambar jadi vektor, SVG ke PDF/EPS/DXF, klip video di Desainku'
git push
