<script setup lang="ts">
/**
 * One group of skills: a title and its items (a Markdown list in the slot), shown as a shaded bullet list or as chips.
 * The slot is rendered as is, inside a plain `div`: wrapping it in our own `ul` and unwrapping the Markdown list
 * (`mdc-unwrap="ul"`) made Studio's editor loop forever when a page with skills was edited. The list classes reach the
 * Markdown `ul` through `[&>ul]` variants instead (`SKILL_ITEM_UI`).
 */
const {
  display = 'list',
  ui
} = defineProps<{
  title?: string
  display?: SkillItemDisplay
  ui?: ContentUi<SkillItemSlot>
}>()

const classes = computed(() => mergeContentUi(SKILL_ITEM_UI[display], ui))
</script>

<template>
  <div :class="classes.root">
    <h3
      v-if="title"
      :class="classes.title"
    >
      {{ title }}
    </h3>
    <div :class="classes.list">
      <slot />
    </div>
  </div>
</template>
