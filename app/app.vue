<script setup lang="ts">
const route = useRoute()
const { data: page } = await useAsyncData(`page-${route.path}`, () =>
  queryCollection('content').path(route.path).first()
)
</script>

<template>
  <UApp>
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
