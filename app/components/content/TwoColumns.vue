<script setup lang="ts">
/**
 * Two columns for a content page: a wide main column and a narrow side column. Put exactly two `::column` blocks inside, in
 * reading order: the first is the main column, the second the side one (`side="left"` swaps their widths, not their order).
 * Below `lg` the columns stack in source order. `site-width` and the gutter line the frame up with the site header.
 * Classes come from `TWO_COLUMNS_UI` (`app/utils/contentUi.ts`); override a slot with `ui`.
 *
 *   ::two-columns
 *   :::column   <- main
 *   :::column   <- side
 */
const { side = 'right', ui } = defineProps<{
  /** Which end holds the narrow column. */
  side?: TwoColumnsSide
  ui?: ContentUi<TwoColumnsSlot>
}>()

const classes = computed(() => mergeContentUi(TWO_COLUMNS_UI[side], ui))
</script>

<template>
  <div :class="classes.root">
    <slot />
  </div>
</template>
