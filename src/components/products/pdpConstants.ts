// Shared, presentation-agnostic constants used by the product pages (SingleProductPageStandard / SingleProductPageSplit),
// the collar configurator (useCollarConfigurator.ts / CollarConfigurator.tsx) and the charm panels. Kept in their own
// module so none of those has to import from another page-level component.

import type { useTranslations } from 'next-intl'

// Scoped to the `products.pdp` message namespace — pass `useTranslations('products.pdp')` from the caller.
type PdpTranslator = ReturnType<typeof useTranslations>

// Total charm slots shown in the personalise UI. The "5 nemokami pakabukai su antkakliu"
// Shopify discount only zeroes out up to FREE_CHARMS charms per collar at checkout — the
// 6th slot (index FREE_CHARMS) is priced at full charm price, shown with a €3.99 badge
// wherever slots are rendered.
export const MAX_CHARMS = 6
export const FREE_CHARMS = 5

export const BORDER_COLOR = 'var(--color-border)'
export const TEXT_PRIMARY = 'var(--color-bark)'
export const TEXT_MUTED = 'var(--color-muted-foreground)'
export const TEXT_SECONDARY = 'var(--color-bark-light)'

export function getPdpTrustPoints (t: PdpTranslator): string[] {
  return t.raw('trustPoints')
}

export const COLOR_LABEL_KEYS: Record<string, string> = {
  blue: 'blue',
  'sky blue': 'skyBlue',
  'sky-blue': 'skyBlue',
  'dark blue': 'darkBlue',
  'dark-blue': 'darkBlue',
  green: 'green',
  red: 'red',
  pink: 'pink',
  yellow: 'yellow',
  purple: 'purple',
  'ligh blue': 'lightBlue',
  'light blue': 'lightBlue',
  // Shopify stores collar and leash colours in Lithuanian; without these the English pages show them untranslated.
  'mėlyna': 'blue',
  'tamsiai mėlyna': 'darkBlue',
  'rožinė': 'pink',
  'geltona': 'yellow',
  'violetinė': 'purple',
}

export function translateColorLabel (t: PdpTranslator, value: string) {
  const key = COLOR_LABEL_KEYS[value.toLowerCase()]
  return key ? t(`colorNames.${key}`) : value
}
