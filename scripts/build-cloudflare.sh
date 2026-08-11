#!/usr/bin/env sh
set -eu

npm run build

# Original pesado no utilizado por la web; Cloudflare Static Assets limita
# el tamaño individual de los archivos que pueden subirse.
rm -f ".cloudflare-dist/assets/videos/mapa_aplicaciones.mp4"
