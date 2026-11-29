export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/content', '@nuxt/ui', '@nuxtjs/i18n', 'nuxt-studio'],
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Español' }
    ]
  },
  css: ['~/assets/css/main.css'],
  // Set NUXT_DEV_LOGIN=true to enable server/routes/login.get.ts (see scripts/generate-env.sh).
  runtimeConfig: {
    devLogin: false
  },
  // Studio needs a repository to read content from in a production build; dev mode does not use it.
  studio: {
    repository: {
      provider: 'github',
      owner: 'Codermar',
      repo: 'studio-edit-freeze-repo',
      branch: 'main'
    }
  }
})
