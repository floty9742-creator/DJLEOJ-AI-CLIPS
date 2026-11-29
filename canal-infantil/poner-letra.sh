#!/usr/bin/env bash
# Quema la letra (letra.srt) sobre el vídeo sin subtítulos.
# Uso: ./poner-letra.sh video-sin-letra.mp4 [letra.srt] [salida.mp4]
set -e
IN="$1"; SRT="${2:-letra.srt}"; OUT="${3:-los-pollitos-dicen-pio-video-largo.mp4}"
ffmpeg -y -i "$IN" -vf "subtitles=$SRT:fontsdir=./fuentes:force_style='FontName=Fredoka Light,Bold=1,FontSize=26,PrimaryColour=&HFFFFFF&,OutlineColour=&H1A74D9&,Outline=4,Shadow=2,Alignment=2,MarginV=45'" -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT"
