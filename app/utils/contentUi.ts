import type { HTMLAttributes } from 'vue'

/**
 * Class presets for the content components in `app/components/content/` (two-columns, column, skills-section, skill-item).
 * Copied from the original site for the repro; every component has named slots and a `ui` prop overrides single slots.
 */

export type ContentSlotClass = HTMLAttributes['class']
export type ContentUi<Slot extends string> = Partial<Record<Slot, ContentSlotClass>>

/** A slot's preset classes, then the caller's `ui` override for that slot (both kept, applied in order). */
export function mergeContentUi<Slot extends string>(
  preset: Record<Slot, ContentSlotClass>,
  ui?: ContentUi<Slot>
): Record<Slot, ContentSlotClass> {
  if (!ui)
    return preset
  const merged = { ...preset }
  for (const slot of Object.keys(ui) as Slot[])
    merged[slot] = [preset[slot], ui[slot]]
  return merged
}

// two-columns
export type TwoColumnsSide = 'left' | 'right'
export type TwoColumnsSlot = 'root'
export const TWO_COLUMNS_UI: Record<TwoColumnsSide, Record<TwoColumnsSlot, ContentSlotClass>> = {
  right: { root: 'site-width grid gap-12 px-[var(--site-gutter)] py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-20' },
  left: { root: 'site-width grid gap-12 px-[var(--site-gutter)] py-12 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16 lg:py-20' }
}

// column. Flex only when a gap is set: flex items do not collapse margins, which would double the space between paragraphs.
// The `[&_h1]` rules keep a title close to the line under it (a tagline) and clear of what comes before it (buttons).
export type ColumnGap = 'none' | 'sm' | 'md' | 'lg'
export type ColumnSlot = 'root'
const COLUMN_ROOT = 'min-w-0 text-default [&_p]:text-default [&_h1]:text-highlighted [&_h1]:mb-3 [&_h1]:mt-0 [&_h1:not(:first-child)]:mt-6'
export const COLUMN_UI: Record<ColumnGap, Record<ColumnSlot, ContentSlotClass>> = {
  none: { root: COLUMN_ROOT },
  sm: { root: `${COLUMN_ROOT} flex flex-col gap-4` },
  md: { root: `${COLUMN_ROOT} flex flex-col gap-6` },
  lg: { root: `${COLUMN_ROOT} flex flex-col gap-10` }
}

// spacer
export type SpacerSize = 'sm' | 'md' | 'lg'
export type SpacerSlot = 'root'
export const SPACER_UI: Record<SpacerSize, Record<SpacerSlot, ContentSlotClass>> = {
  sm: { root: 'h-4 shrink-0' },
  md: { root: 'h-8 shrink-0' },
  lg: { root: 'h-16 shrink-0' }
}

// skills-section
export type SkillsSectionOrientation = 'vertical' | 'horizontal'
export type SkillsSectionSlot = 'root' | 'title' | 'items'
export const SKILLS_SECTION_UI: Record<SkillsSectionOrientation, Record<SkillsSectionSlot, ContentSlotClass>> = {
  vertical: { root: 'flex flex-col gap-4', title: 'm-0 text-lg font-semibold text-highlighted', items: 'grid gap-6' },
  horizontal: { root: 'flex flex-col gap-4', title: 'm-0 text-lg font-semibold text-highlighted', items: 'grid gap-6 sm:grid-cols-2' }
}

// skill-item
export type SkillItemDisplay = 'list' | 'chips'
export type SkillItemSlot = 'root' | 'title' | 'list'
export const SKILL_ITEM_UI: Record<SkillItemDisplay, Record<SkillItemSlot, ContentSlotClass>> = {
  list: {
    root: '',
    title: 'm-0 mb-2 text-sm font-medium text-muted',
    list: 'text-sm [&>ul]:m-0 [&>ul]:list-disc [&>ul]:rounded-md [&>ul]:bg-transparent [&>ul]:py-3 [&>ul]:pr-4 [&>ul]:pl-8 [&_li]:py-0.5'
  },
  chips: {
    root: '',
    title: 'm-0 mb-2 text-sm font-medium text-muted',
    list: 'text-sm [&>ul]:m-0 [&>ul]:flex [&>ul]:list-none [&>ul]:flex-wrap [&>ul]:gap-2 [&>ul]:p-0 [&_li]:rounded-full [&_li]:bg-elevated [&_li]:px-3 [&_li]:py-1'
  }
}
