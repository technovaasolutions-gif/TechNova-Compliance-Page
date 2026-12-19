#!/usr/bin/env bash
# Genera technova-site.zip listo para subir al Administrador de archivos de Hostinger (public_html).
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
rm -f technova-site.zip
(cd dist && zip -qr ../technova-site.zip . -x '*.DS_Store')
echo "Listo: technova-site.zip ($(du -h technova-site.zip | cut -f1))"
