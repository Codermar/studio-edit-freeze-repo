import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// One collection per locale, as on a multilingual site: content/en is served from `/`, content/es from `/es`.
const page = (locale: string, prefix: string) => defineCollection({
  type: 'page',
  source: { include: `${locale}/**/*.md`, prefix },
  schema: z.object({})
})

export default defineContentConfig({
  collections: {
    content_en: page('en', '/'),
    content_es: page('es', '/es')
  }
})
