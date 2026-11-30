#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="${ROOT_DIR}/_site"

echo "Building production GitHub Pages bundle into ${OUT_DIR}..."
rm -rf "${OUT_DIR}"
mkdir -p "${OUT_DIR}"

# Copy static site entry and assets without altering source files
cp "${ROOT_DIR}/portfolio.html" "${OUT_DIR}/index.html"
cp "${ROOT_DIR}/portfolio.html" "${OUT_DIR}/portfolio.html"
cp -R "${ROOT_DIR}/css" "${OUT_DIR}/css"
cp -R "${ROOT_DIR}/js" "${OUT_DIR}/js"
cp -R "${ROOT_DIR}/assets" "${OUT_DIR}/assets"
touch "${OUT_DIR}/.nojekyll"

# Remove OS metadata files if present
find "${OUT_DIR}" -name ".DS_Store" -delete

# Verify no CNAME file is included
if [[ -e "${OUT_DIR}/CNAME" || -e "${ROOT_DIR}/CNAME" ]]; then
  echo "ERROR: CNAME file found, but custom domain must not be configured." >&2
  exit 1
fi

# Verify no localhost / 127.0.0.1 / file:// references exist in production assets
if grep -rnE "localhost|127\.0\.0\.1|file://" "${OUT_DIR}/index.html" "${OUT_DIR}/css" "${OUT_DIR}/js"; then
  echo "ERROR: Localhost or file:// reference detected in production build." >&2
  exit 1
fi

# Verify JavaScript syntax if node is available
if command -v node >/dev/null 2>&1; then
  for js_file in "${OUT_DIR}"/js/*.js; do
    node --check "${js_file}"
  done
fi

# Verify all relative ./ asset references in HTML and projects.js exist in _site
python3 - "${OUT_DIR}" <<'PY'
import pathlib, re, sys

out_dir = pathlib.Path(sys.argv[1])
targets = [out_dir / "index.html", out_dir / "js" / "projects.js"]
missing = []

for target in targets:
    text = target.read_text(encoding="utf-8")
    for match in re.findall(r"""['"](\./[^'"]+)['"]""", text):
        rel = match[2:]
        if not (out_dir / rel).exists():
            missing.append(f"{target.name} -> {match}")

if missing:
    print("ERROR: Missing referenced production assets:", file=sys.stderr)
    for item in missing:
        print(f"  - {item}", file=sys.stderr)
    sys.exit(1)

print("Verified all asset paths, zero localhost references, and valid build output.")
PY
