import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// Same page schema as the site where the freeze was first seen: a `layout` enum and an optional `nav.primary`.
const pageSchema = z.object({
  layout: z.enum(['landing', 'article', 'article-aside']).default('landing'),
  nav: z.object({
    primary: z.string().optional()
  }).optional()
})

// One collection per locale, as on a multilingual site: content/en is served from `/`, content/es from `/es`.
const page = (locale: string, prefix: string) => defineCollection({
  type: 'page',
  source: { include: `${locale}/**/*.md`, prefix },
  schema: pageSchema
})

export default defineContentConfig({
  collections: {
    content_en: page('en', '/'),
    content_es: page('es', '/es')
  }
})
