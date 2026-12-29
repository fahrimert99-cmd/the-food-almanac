#!/bin/bash
# render.sh [cikti] : arka plan + sablon + ses -> bitmis Shorts
set -e; B="$(cd "$(dirname "$0")" && pwd)"; cd "${CALISMA:?calisma klasoru}"; O=${1:-gercekci_kisa.mp4}   # CALISMA/repo: deponun kopyasi (npm ci yapilmis), CALISMA/tarayici: Chrome yolu
python3 "$B/arka.py"; python3 "$B/props.py"; python3 "$B/miks.py" ${2:--11}
cd repo/uzun_en/remotion; ./node_modules/.bin/remotion render src/indexKisa.tsx Kisa out/kisa_sessiz.mp4 --props=../../../props.json --concurrency=4 --crf=17 --log=error --browser-executable=$(cat ../../../tarayici) 2>&1 | tail -3
ffmpeg -v error -y -i out/kisa_sessiz.mp4 -i ../../../son.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ../../../$O
cd ../../..; ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,avg_frame_rate -of csv=p=0 $O; ffmpeg -hide_banner -nostats -i $O -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
