<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n()
const { data: page } = await useAsyncData(`page-${locale.value}-${route.path}`, () =>
  (locale.value === 'es' ? queryCollection('content_es') : queryCollection('content_en')).path(route.path).first()
)

const links = [
  // { label: 'Home', icon: 'i-lucide-house', to: '/' },
  { label: 'Test', icon: 'i-lucide-flask-conical', to: '/test' }
]
</script>

<template>
  <UApp>
    <UHeader title="Studio Edit Freeze">
      <template #right>
        <UNavigationMenu :items="links" />
        <!-- Server route, so use a plain link instead of the client router. -->
        <UButton href="/login" label="Studio Login" icon="i-lucide-log-in" color="neutral" variant="outline" />
      </template>
    </UHeader>

    <UMain>
      <UContainer class="py-8">
        <ContentRenderer v-if="page" :value="page" />
        <p v-else>
          Not found: {{ route.path }}
        </p>
      </UContainer>
    </UMain>
  </UApp>
</template>
