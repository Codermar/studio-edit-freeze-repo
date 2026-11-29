<script setup lang="ts">
/**
 * One column of `::two-columns`. `gap` sets the vertical space between the blocks inside it (a portrait, a skills section,
 * a row of buttons), so the page never needs spacing classes. Leave it at `none` for running text, where each paragraph and
 * heading already carries its own margins; use `sm`, `md` or `lg` for a column made of separate component blocks.
 * Classes come from `COLUMN_UI` (`app/utils/contentUi.ts`); override a slot with `ui`.
 */
const { gap = 'none', ui } = defineProps<{
  gap?: ColumnGap
  ui?: ContentUi<ColumnSlot>
}>()

const classes = computed(() => mergeContentUi(COLUMN_UI[gap], ui))
</script>

<template>
  <div :class="classes.root">
    <slot />
  </div>
</template>
