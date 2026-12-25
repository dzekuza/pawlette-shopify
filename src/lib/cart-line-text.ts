// Display text for cart lines. Shopify returns cart titles in Lithuanian and with the old brand
// spelling, so the raw title is used for matching and analytics, and these helpers for what shoppers read.

import { COLOR_LABEL_KEYS } from '@/components/products/pdpConstants'
import type { ShopifyCartLine } from '@/lib/cart'
import { fixBrandName } from '@/lib/shopify'
import enMessages from '@/messages/en.json'

type Locale = 'lt' | 'en'

const PRODUCT_NAMES_EN: Record<string, string> = {
  'PawsCharm antkaklis': 'PawsCharm Collar',
  'PawsCharm pavadėlis': 'PawsCharm Leash',
  'PawsCharm pakabučiai — Maži (S)': 'PawsCharm Charms — Small (S)',
  'PawsCharm pakabučiai — Dideli (M/L)': 'PawsCharm Charms — Large (M/L)',
}

const CHARM_SHAPES_EN: Record<string, string> = {
  letena: 'Paw',
  širdis: 'Heart',
  gėlė: 'Flower',
  žvaigždė: 'Star',
}

const COLOR_NAMES_EN: Record<string, string> = enMessages.products.pdp.colorNames

/** One option value, e.g. "Tamsiai mėlyna", "Letena" or "Raidė A". Unknown values (sizes) stay as they are. */
export function optionLabel (value: string, locale: Locale): string {
  if (locale !== 'en') return value
  const key = value.trim().toLowerCase()
  const letter = value.trim().match(/^raidė\s+(\S)$/i)
  if (letter) return `Letter ${letter[1]}`
  return COLOR_NAMES_EN[COLOR_LABEL_KEYS[key]] ?? CHARM_SHAPES_EN[key] ?? value
}

export function cartLineTitle (line: ShopifyCartLine, locale: Locale): string {
  const title = fixBrandName(line.merchandise.product.title)
  return locale === 'en' ? PRODUCT_NAMES_EN[title] ?? title : title
}

/** Chosen options, e.g. "Dark blue / M — 36–44 cm". Null for products without options. */
export function cartLineOptions (line: ShopifyCartLine, locale: Locale): string | null {
  const { title } = line.merchandise
  if (!title || title === 'Default Title') return null
  return title.split(' / ').map((value) => optionLabel(value, locale)).join(' / ')
}
