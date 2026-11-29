# Studio Edit Freeze (Resolved)

This repo was a minimal repro for [nuxt-content/nuxt-studio#630](https://github.com/nuxt-content/nuxt-studio/issues/630): editing a
page with nested MDC components in Nuxt Studio's editor froze the tab ("Page Unresponsive").

**Outcome:** it was not a nuxt-studio bug. A client plugin in the original site's own app mounted the Studio editor on every page
load and every navigation, in addition to the mount nuxt-studio does itself. With only that plugin removed the same pages edit
normally. This repo never reproduced the freeze, and the issue is closed. See [INVESTIGATION.md](INVESTIGATION.md) for what was
tested and how the plugin was found.

It stays as a small working Nuxt Content and Studio setup that can run Studio in a production build without an OAuth app.

| Package | Version |
| --- | --- |
| nuxt | 4.7.0 |
| @nuxt/content | 3.17.0 |
| @nuxt/ui | 4.13.1 |
| @nuxtjs/i18n | 10.x |
| nuxt-studio | 1.8.2 |

## Pages

The three `test` pages edit normally in Studio, in `pnpm dev` and in the production preview (Firefox, upstream `nuxt-studio` 1.8.2):

- `/test`: two sibling `div`s, a row of two `u-button`s and long text in the first, a nested `div` in the second. It has the same
  shape as the page that froze on the original site.
- `/test-with-components`, `/test-with-skills`: the same shape with custom wrapper components, one with Markdown lists.

`/works-plain-column` and `/works-minimal` are smaller controls from the original bisect and were not retested after the fix.

The content lives in `content/en` and `content/es` (one collection per locale, `@nuxtjs/i18n`), with a page schema for `layout` and
`nav.primary`.

## Run

```sh
pnpm install
pnpm dev                 # http://localhost:7577
```

In `nuxt dev` Studio activates on its own with a fake "Dev" user (see `runtime/utils/activation.js` in `nuxt-studio`): no login
and no `/_studio` visit.

### Production Build Without An OAuth App

Production Studio only runs for a signed-in session, and `/_studio` answers 404 "No authentication provider found" until a provider
is configured. To test a production build locally without one, this repo has a throwaway login route:

```sh
./scripts/generate-env.sh        # writes .env: a random session secret, a dummy git token, NUXT_DEV_LOGIN=true
set -a; source .env; set +a
pnpm build && pnpm preview       # http://localhost:7579
```

Open `/login` (also the **Studio Login** button in the header). `server/routes/login.get.ts` seals a Studio session and redirects
to `/test`. It answers 404 unless `NUXT_DEV_LOGIN=true`, so it cannot be used on a real deployment by accident. Pass a real token
with `GIT_TOKEN=... ./scripts/generate-env.sh` if you need the editor to read files from the repository; with the dummy token
GitHub answers 401 and Studio logs a fetch error, but the editor still opens.

Production Studio reads files from the GitHub repository set in `studio.repository`, so the repository layout must match the
content collections, or the editor fails with "Collection not found for fsPath".

`./scripts/reset.sh` deletes `.nuxt`, `.output`, `.data` and the Vite caches (never `.env`) and runs `nuxt prepare`.

## Notes

- After a freeze or a layout change, clear the browser's cache, IndexedDB, cookies and service worker for the origin. Chrome kept
  stale Studio state here; a stale IndexedDB (`NotFoundError ... object stores was not found`) stops the editor UI from drawing.
- Never put a real token in this repo or in a screenshot. `/__nuxt_studio/auth/session` returns the user's access token.
