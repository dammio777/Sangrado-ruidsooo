#!/usr/bin/env bash
# Renders every deliverable into ../entregables.
# 1) Remotion → near-lossless intermediate (silent), in 300-frame chunks with
#    retries: long single renders occasionally hung a headless Chrome tab.
# 2) ffmpeg → delivery spec: H.264 High, 1080×1920, 30 fps, 12 Mbps CBR (keeps 60 s under GitHub's 100 MB),
#    AAC 320 kbps 48 kHz, with the synthesized SFX stem.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../entregables
CHUNK=300
mkdir -p out/raw out/chunks "$OUT"
python3 -I scripts/make_sfx.py public/audio

render_cut() {
  local cut=$1 total=$2
  rm -f out/chunks/r$cut-*.mp4 out/chunks/list$cut.txt
  for ((s = 0; s < total; s += CHUNK)); do
    local e=$((s + CHUNK - 1)); ((e >= total)) && e=$((total - 1))
    local f=out/chunks/r$cut-$(printf %05d $s).mp4
    for try in 1 2 3; do
      if npx remotion render "Reel$cut" "$f" --codec=h264 --crf=10 --muted --frames=$s-$e >/dev/null 2>out/chunks/err.log; then break; fi
      echo "chunk $s-$e failed (try $try)"; tail -3 out/chunks/err.log
      [[ $try == 3 ]] && exit 1
    done
    echo "file '$(basename "$f")'" >> out/chunks/list$cut.txt
    echo "Reel$cut frames $s-$e ok"
  done
  ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i out/chunks/list$cut.txt -c copy "out/raw/r$cut.mp4"
}

for cut in 60 15; do
  total=$((cut * 30))
  render_cut $cut $total
  ffmpeg -hide_banner -loglevel error -y -i "out/raw/r$cut.mp4" -i "public/audio/sfx-${cut}s.wav" \
    -map 0:v -map 1:a -c:v libx264 -profile:v high -preset slow -pix_fmt yuv420p -r 30 \
    -b:v 12M -minrate 12M -maxrate 12M -bufsize 12M -x264-params nal-hrd=cbr -c:a aac -b:a 320k -ar 48000 -shortest -movflags +faststart \
    "$OUT/cc-presentacion-hifi-${cut}s-v2.mp4"
done

npx remotion still Portada out/raw/portada.png
ffmpeg -hide_banner -loglevel error -y -i out/raw/portada.png -q:v 2 "$OUT/cc-presentacion-hifi-portada-v2.jpg"
