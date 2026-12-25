#!/usr/bin/env bash
# Genera los dos PDF del CV a partir de data.js (usa Google Chrome sin ventana).
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
for par in "es:cv/CV-Patrick-Melo-Ramos.pdf" "en:cv/CV-Patrick-Melo-Ramos-EN.pdf"; do
  idioma="${par%%:*}"; salida="${par#*:}"
  "$CHROME" --headless=new --disable-gpu --no-sandbox --allow-file-access-from-files \
    --no-pdf-header-footer --virtual-time-budget=5000 \
    --print-to-pdf="$PWD/$salida" "file://$PWD/cv.html?lang=$idioma"
  echo "Generado $salida"
done
