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

- `/freeze`: two sibling `div`s, a row of two `u-button`s and long text in the first, a nested `div` in the second. **Freezes** in
  the editor where it was first seen.
- `/works-plain-column`: the same page with plain text in the second `div`. Edits normally.
- `/works-minimal`: one `u-button` in a `div`, a `div` in its sibling. Edits normally.

## Reproduce

```sh
pnpm install
pnpm dev                 # http://localhost:3000
```

1. Open `http://localhost:3000/_studio?redirect=/freeze` (or the Studio entry the module shows in dev).
2. Edit the first paragraph of `/freeze`. Compare with `/works-plain-column`.

Production build (where it was first seen; dev mode may use another Studio host and might not freeze):

```sh
pnpm preview:run         # nuxt build && nuxt preview
```

`preview:build` only builds, `preview` only serves. Production Studio needs a signed-in session, so a deployed test also needs
`studio.repository` (see `nuxt.config.ts`, currently placeholders) and a Studio auth provider; that part is not set up here.

## Notes

- After a freeze quit the browser, clear its cache and IndexedDB for the origin, then retest: a crashed tab makes later results
  unreliable and hides Studio's editor button.
- A stale IndexedDB (`NotFoundError ... object stores was not found` in the console) stops the editor UI from drawing.
- Stack seen in the paused debugger: Vue effect, TipTap `dispatchTransaction`, `updateState`, node view `update`,
  `VueRenderer.updateProps`, `renderComponent`, and back into a Vue effect.
- Findings so far: lists inside components, the avatar, `gap`, indentation and the number of components are not the trigger on
  their own. The local production preview freezes more page shapes than the deployed site did.
