#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '210f6b43a6c155c9021c705a316d9e90c223fe79b341a46f5a6fef6a4a959b08  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Editor Video: titik gerak, kurva kecepatan, potong, masker, warna lanjutan, sensor dan pelacak, sensor wajah, hapus latar video, stabilkan, gerak lambat halus, buang hening, layar terbagi, rekam, cadangan proyek, ekspor GIF dan suara; 10 halaman baru'
git push
