#!/usr/bin/env sh
# Clears Nuxt and Nuxt Content build output and caches so the next build starts clean.
# Keeps .env and everything tracked. Stop `pnpm dev` and `pnpm preview` first.
# Browser state (cache, IndexedDB, cookies for the origin) cannot be cleared from here, see the reminder at the end.
set -eu

cd "$(dirname "$0")/.."

for dir in .nuxt .output .data node_modules/.cache node_modules/.vite; do
  if [ -e "$dir" ]; then
    rm -rf "$dir"
    echo "removed $dir"
  fi
done

pnpm exec nuxt prepare

cat <<'EOF'

Now clear the browser state for localhost:7577 and localhost:7579:
  DevTools > Application > Storage > "Clear site data" (tick IndexedDB, Cookies, Cache storage),
  or quit the browser and clear its cache and IndexedDB for the origin.
Then: set -a; source .env; set +a; pnpm build && pnpm preview, and open /login.
EOF
