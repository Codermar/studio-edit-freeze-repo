<script setup lang="ts">
const route = useRoute()
const { data: page } = await useAsyncData(`page-${route.path}`, () =>
  queryCollection('content').path(route.path).first()
)

const links = [
  // { label: 'Home', icon: 'i-lucide-house', to: '/' },
  { label: 'Freeze', icon: 'i-lucide-snowflake', to: '/freeze' }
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
