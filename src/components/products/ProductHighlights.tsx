'use client'

import { useTranslations } from 'next-intl'
import { Check } from 'lucide-react'
import type { ProductDetail } from '@/lib/catalog'

const HIGHLIGHT_COUNT = 3

/** Phone-only: the product's first reasons to buy as checked rows, right before the add-to-cart button. */
export function ProductHighlights({ productType }: { productType: ProductDetail['productType'] }) {
  const t = useTranslations('products.pdp')
  const values = t.raw(`sections.${productType}.valueShowcase.values`) as string[]
  return (
    <div className="md:hidden">
      <p id="product-highlights" className="m-0 mb-3 text-sm font-semibold text-bark">{t('highlightsTitle')}</p>
      <ul aria-labelledby="product-highlights" className="m-0 flex list-none flex-col gap-2 p-0">
        {values.slice(0, HIGHLIGHT_COUNT).map((value) => (
          <li key={value} className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2.5 text-[15px] text-bark-light">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-sage text-interactive-text">
              <Check className="size-3" strokeWidth={3} aria-hidden="true" />
            </span>
            {value}
          </li>
        ))}
      </ul>
    </div>
  )
}
