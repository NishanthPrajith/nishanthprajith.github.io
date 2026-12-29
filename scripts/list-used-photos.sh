#!/usr/bin/env bash
set -euo pipefail
# Every photo the site points to, relative to public/photos, sorted.
grep -rhoE "/photos/[^'\"\`)]+\.(jpe?g|JPE?G|png|PNG)" src public/index.html | sed 's#^/photos/##' | sort -u
