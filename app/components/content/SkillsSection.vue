<script setup lang="ts">
/** A titled group of `::skill-item` blocks (Software, Languages, ...). `horizontal` puts the items side by side. */
const {
  title,
  orientation = 'vertical',
  ui
} = defineProps<{
  title?: string
  orientation?: SkillsSectionOrientation
  ui?: ContentUi<SkillsSectionSlot>
}>()

const classes = computed(() => mergeContentUi(SKILLS_SECTION_UI[orientation], ui))
</script>

<template>
  <section :class="classes.root">
    <h2
      v-if="title"
      :class="classes.title"
    >
      {{ title }}
    </h2>
    <div :class="classes.items">
      <slot />
    </div>
  </section>
</template>
