# Investigation Log

How nuxt-content/nuxt-studio#630 was chased, and how it was resolved. The cause was in the original site's own app, not in
nuxt-studio.

## Symptom

Opening a page in Studio's editor and making any edit, even in a plain paragraph, froze the tab ("Page Unresponsive", Chrome and
Firefox). It first appeared on a deployed site (production build, GitHub provider) on a page with a Markdown list inside a
component. Dev mode on that site never froze.

Stack in the paused debugger (Chrome): a Vue reactive effect, TipTap `dispatchTransaction`, `updateState`, node view `update`,
`VueRenderer.updateProps`, `renderComponent`, and back into a Vue effect. It looked like an editor and node view feedback loop.

## What The Page Shape Showed

On the original site, pages with several `u-button` props in one container plus a component in a sibling container froze, and
close variants did not. Lists, the avatar, a `gap` prop, indentation, `ui:` front matter, the number of components and the site's
wrapper components were not the trigger on their own. A page without any list froze as well, so the first "list in a component"
reading was wrong.

## What Did Not Reproduce Here

This repo has the same page shape (`/test`) and never froze, in `nuxt dev` or in a production preview, with any of:

- upstream `nuxt-studio` 1.8.2
- custom wrapper components and Markdown lists in components (`/test-with-components`, `/test-with-skills`)
- `@nuxtjs/i18n` with one content collection per locale
- front matter and a page schema (`layout` enum, `nav.primary`)
- the page content being swapped for an empty element while its data refetches, which is what Studio triggers after each edit
  through `app:data:refresh`

So the trigger was not in the content, in Studio or in Nuxt Content. It was in the original site's app.

## How It Was Found

On the original site, with a page that froze reliably, a temporary build-time hook dropped client plugins by name, driven by an
environment variable. One rebuild per question:

```ts
export default defineNuxtConfig({
  hooks: {
    'app:resolve'(app) {
      const names = process.env.FREEZE_DROP // e.g. 'plugin-a|plugin-b'
      const drop = names ? new RegExp(`/app/plugins/(${names})`) : null
      if (drop)
        app.plugins = app.plugins.filter(p => !drop.test(p.src))
    }
  }
})
```

```text
removed                                          freezes?
nothing                                          yes
every plugin that touches Studio (9)             no
the header and footer editor plugins (4)         yes
the other 5                                      no
the auto-open plugin alone                       no
```

That plugin called its "open the editor" function from `onNuxtReady` and again from every `page:finish`. The function checks
whether a `<nuxt-studio>` element exists, then awaits `import('nuxt-studio/app')`, then appends a new element without checking
again. nuxt-studio's own activation appends one too. Two editors on one host feeding each other updates would explain the loop,
and the code allows it. It was not confirmed: the `<nuxt-studio>` count on the unfixed build was never read, and the freeze was
not reproduced outside the site. What is confirmed is that removing that one plugin stops the freeze and that nothing else did.

## Takeaways

- If Studio freezes, count `document.querySelectorAll('nuxt-studio').length` before editing. More than one is wrong.
- Do not mount Studio from app code unless nothing else will. nuxt-studio already mounts itself on activation.
- Bisecting a site's own plugins and layers with a switchable build hook found in a day what reconstructing the site in a bare
  repo could not.

## Caveats

- A local production preview can freeze pages that pass on the deployed site, so run the unmodified build first to confirm a
  baseline freeze before trusting a green result.
- After a freeze quit the browser and clear its cache and IndexedDB for the origin. A crashed tab makes later results unreliable.
- Production Studio needs a signed-in session (`studio-session-check` cookie plus `/__nuxt_studio/auth/session`) and reads content
  from the GitHub repository set in `studio.repository`. Dev mode does neither.
