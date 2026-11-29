# Studio Edit Freeze (Minimal Repro)

Editing a page with nested MDC components in Nuxt Studio's editor freezes the tab ("Page Unresponsive").
Upstream: https://github.com/nuxt-content/nuxt-studio/issues/630

Plain Nuxt, `@nuxt/content`, `@nuxt/ui` and upstream `nuxt-studio` (1.8.2). No `@altafusion/*` packages, no custom components,
no auth code. Pages use only `div` and `u-button`.

| Package | Version |
| --- | --- |
| nuxt | 4.7.0 |
| @nuxt/content | 3.17.0 |
| @nuxt/ui | 4.13.1 |
| nuxt-studio | 1.8.2 |

## Pages

- `/test`: two sibling `div`s, a row of two `u-button`s and long text in the first, a nested `div` in the second. Froze on the original site, but does **not** freeze here yet (dev and production preview) in
  Studio's editor.
- `/works-plain-column`: the same page with plain text in the second `div`. Edits normally.
- `/works-minimal`: one `u-button` in a `div`, a `div` in its sibling. Edits normally.

## Reproduce

```sh
pnpm install
pnpm dev                 # http://localhost:3000
```

In `nuxt dev` Studio activates on its own with a fake "Dev" user (see `runtime/utils/activation.js` in `nuxt-studio`): no login and
no `/_studio` visit. Open `http://localhost:3000/test`, open Studio's editor on that page, and edit the first paragraph.
Compare with `/works-plain-column`.

Pages with the original site's custom wrapper components (`app/components/content/`), in case `/test` does not freeze:
`/test-with-components` (a plain `div` in the second column) and `/test-with-skills` (an avatar and a skills block with
Markdown lists in the second column).

### Production build

```sh
pnpm preview:run         # nuxt build && nuxt preview
```

`/_studio` only works in a production build, and it answers **404 "No authentication provider found"** until a provider is
configured (for example `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID` and `NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET`, a
`studio.auth.sessionSecret`, a git token, and a real `studio.repository` in `nuxt.config.ts`; currently placeholders). So in
`pnpm preview` Studio does not appear without auth. Use `pnpm dev` unless dev mode does not freeze.

## Notes

- After a freeze quit the browser, clear its cache and IndexedDB for the origin, then retest: a crashed tab makes later results
  unreliable and hides Studio's editor button.
- A stale IndexedDB (`NotFoundError ... object stores was not found` in the console) stops the editor UI from drawing.
- Stack seen in the paused debugger: Vue effect, TipTap `dispatchTransaction`, `updateState`, node view `update`,
  `VueRenderer.updateProps`, `renderComponent`, and back into a Vue effect.
- Findings so far: lists inside components, the avatar, `gap`, indentation and the number of components are not the trigger on
  their own. The local production preview freezes more page shapes than the deployed site did.
