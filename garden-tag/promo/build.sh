#!/bin/sh
# Encode out/frames + out/soundtrack.wav → out/garden-tag-promo-1080p60.mp4
set -e; cd "$(dirname "$0")"
ffmpeg -y -hide_banner -loglevel error -framerate 60 -i out/frames/%04d.png -i out/soundtrack.wav \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -af "loudnorm=I=-14:TP=-1.0:LRA=9" -c:a aac -b:a 320k -ar 48000 -shortest out/garden-tag-promo-1080p60.mp4
ls -lh out/garden-tag-promo-1080p60.mp4
