import type { ProductDetail } from '@/lib/catalog'

export type FaqProductType = ProductDetail['productType']

interface FaqSource {
  /** Message key of the section heading. */
  heading: string
  /** Message keys that each hold a `question` and an `answer`. */
  items: readonly string[]
}

const LANDING = 'landing.faq'
const LEASH = 'products.pdp.sections.leash.faq'
const CHARM = 'products.pdp.sections.charm.faq'

/** FAQ per product type: one source for the visible accordion and the FAQPage schema, so the two always match. */
export const PRODUCT_FAQ: Record<FaqProductType, FaqSource> = {
  collar: {
    heading: `${LANDING}.heading`,
    items: ['delivery', 'returns', 'personalize', 'letterCount', 'color', 'size', 'care', 'editLetter'].map((id) => `${LANDING}.${id}`),
  },
  leash: {
    heading: `${LEASH}.heading`,
    items: [...['included', 'measurements', 'carabiners', 'colors', 'cleaning'].map((id) => `${LEASH}.${id}`), `${LANDING}.delivery`, `${LEASH}.returns`],
  },
  charm: {
    heading: `${CHARM}.heading`,
    items: [...['size', 'count', 'designs', 'letters', 'attach', 'separately'].map((id) => `${CHARM}.${id}`), `${LANDING}.delivery`, `${CHARM}.returns`],
  },
}
