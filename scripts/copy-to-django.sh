#!/usr/bin/env bash
# Собирает React и кладёт результат в репозиторий бэкенда (kpppk-server).
# Использование: bash scripts/copy-to-django.sh ПУТЬ_К_БЭКЕНДУ
set -euo pipefail

FRONTEND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SERVER_DIR="${1:?Укажите путь к репозиторию бэкенда: bash scripts/copy-to-django.sh ПУТЬ}"

if [ ! -f "$SERVER_DIR/manage.py" ] || [ ! -d "$SERVER_DIR/mysite" ]; then
  echo "В папке $SERVER_DIR не найдены manage.py и mysite/ - это не бэкенд" >&2
  exit 1
fi

npm ci --prefix "$FRONTEND_DIR"
npm run build --prefix "$FRONTEND_DIR"

DIST="$FRONTEND_DIR/dist"
TEMPLATE="$SERVER_DIR/mysite/templates/index.html"
ASSETS="$SERVER_DIR/mysite/static/assets"

# Старую сборку удаляем только после того, как новая собралась
rm -rf "$ASSETS"
mkdir -p "$ASSETS"
cp -r "$DIST/assets/." "$ASSETS/"
cp -r "$DIST/fonts" "$ASSETS/fonts"
if [ -f "$DIST/favicon.svg" ]; then cp "$DIST/favicon.svg" "$ASSETS/"; fi

sed 's#="/assets/#="/static/assets/#g' "$DIST/index.html" > "$TEMPLATE"

echo "Готово. Проверьте git status в $SERVER_DIR, затем commit и push."
