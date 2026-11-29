# Investigation Log

Findings from chasing nuxt-content/nuxt-studio#630 on a real site before this repro existed. Written 2026-11-29. Nothing here has
been re-checked in this repo yet.

## Symptom

Opening a page in Studio's editor and making any edit, even in a plain paragraph, freezes the tab ("Page Unresponsive", Chrome and
Firefox). It first appeared on a deployed site (production build, GitHub provider) on a page with a Markdown list inside a
component. Dev mode on that site never froze, but its dev setup used a wrapper that activated Studio with a fake user, so it is
a weak signal for plain `nuxt dev`.

Stack in the paused debugger (Chrome): a Vue reactive effect, TipTap `dispatchTransaction`, `updateState`, node view `update`,
`VueRenderer.updateProps`, `renderComponent`, and back into a Vue effect. It looks like an editor and node view feedback loop.

## Test Matrix (local production preview of the original site)

Each page was opened in Studio and its first paragraph edited. "Freeze" is the editor loop; "works" edits normally.

| Shape | Result |
| --- | --- |
| two plain columns, text only | works |
| column 1: `div` with 2 `u-button`s (YAML props) plus headings and 4 long paragraphs; column 2: plain text | works |
| a `u-avatar` at the top level, no columns | works |
| one `div` in column 1 only, or in column 2 only | works |
| one plain `div` in each column, tiny text | works |
| 4 plain `div`s (3 in one column, 1 in the other) | works |
| one `u-button` in a `div`, a `div` in a sibling `div` (`/works-minimal` here) | works |
| column 1 as in the second row, column 2 holding a `u-avatar` | freeze |
| same, column 2 holding a skills block with a Markdown list | freeze |
| same, column 2 holding a plain `div` with text | freeze |
| the same with the two custom column components replaced by plain `div`s (`/freeze` here) | freeze |
| the production page layout (buttons in column 1; avatar and a paragraphs-only block in column 2) | freeze locally, edits fine on the deployed site |

## Ruled Out On Their Own

Markdown lists, the avatar, a `gap` prop on the column, indentation depth, column `ui:` front matter, the number of components,
and the site's custom wrapper components. The failing pages share a `u-button` with several props in one container plus a
component in a sibling container, but the smallest passing pages are close to that, so the exact trigger is not pinned down.

## Caveats

- The local production preview froze shapes that pass on the deployed site, so a freeze here is not proof of the original bug.
- After a freeze quit the browser and clear its cache and IndexedDB for the origin. A crashed tab makes later results unreliable.
- A stale IndexedDB (`NotFoundError: Failed to execute 'transaction' on 'IDBDatabase' ... object stores was not found`) stops
  the editor UI from drawing even though `window.useStudioHost` is a function.
- Production Studio needs a signed-in session (`studio-session-check` cookie plus `/__nuxt_studio/auth/session`) and reads content
  from the GitHub repository set in `studio.repository`. Dev mode does neither.
- Never put a real token in this repo or a screenshot. The session endpoint returns the user's `accessToken`.

## Open Questions

1. Does `/freeze` freeze in plain `nuxt dev`? If yes, no auth is needed and the repro is complete.
2. If not, does it freeze in a production build with a signed-in session? That needs a Studio auth provider and a public GitHub
   repo, or a throwaway server route that seals a session with `studio.auth.sessionSecret`.
3. Which part of `/freeze` is the trigger: the `u-button` props, the long text, or the sibling container? Change one thing at a
   time and open the page in Studio between changes.
4. Which editor update re-enters Vue reactivity: a node view whose props change on every render, a markdown round trip that
   rewrites the document, or a watcher that sets the document again? Logging transactions per second by node type would show it.
