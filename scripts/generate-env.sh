#!/usr/bin/env sh
# Writes a .env for running Studio in a production build (`pnpm build && pnpm preview`) without an OAuth app.
# Pair it with server/routes/dev-login.get.ts: open /dev-login to get a Studio session.
# Never overwrites an existing .env. Set GIT_TOKEN to use a real token instead of the dummy value.
set -eu

cd "$(dirname "$0")/.."

if [ -e .env ]; then
  echo ".env exists, not overwriting" >&2
  exit 1
fi

umask 077
printf '%s\n' \
  "NUXT_STUDIO_AUTH_SESSION_SECRET=$(openssl rand -hex 32)" \
  "NUXT_STUDIO_GIT_GITHUB_TOKEN=${GIT_TOKEN:-dummy-token-for-first-test}" \
  "NUXT_DEV_LOGIN=true" > .env

echo "Wrote .env (secret not shown). Next: pnpm build && pnpm preview, then open /dev-login"
