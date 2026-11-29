export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/content', '@nuxt/ui', 'nuxt-studio'],
  css: ['~/assets/css/main.css'],
  // Studio needs a repository to read content from in a production build; dev mode does not use it.
  studio: {
    repository: {
      provider: 'github',
      owner: 'your-github-user',
      repo: 'studio-edit-freeze-repo',
      branch: 'main'
    }
  }
})
