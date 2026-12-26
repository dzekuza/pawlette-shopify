'use client'

import { useTranslations } from 'next-intl'
import { ScrollCollar } from '@/components/products/ScrollCollar'
import { DisplayHeading } from '@/components/storefront/Typography'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import type { ProductDetail } from '@/lib/catalog'

/** The open 3D collar stays in view, gets its letters and buckles up while the reasons to choose it light up one by one. */
export function ProductValueShowcase({ name, productType }: { name: string; productType: ProductDetail['productType'] }) {
  const t = useTranslations(`products.pdp.sections.${productType}.valueShowcase`)
  const values = t.raw('values') as string[]
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="overflow-x-clip bg-surface-2">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-4 py-20 md:grid-cols-2 md:gap-16 md:px-6 md:py-28">
        <div className="flex flex-col gap-8 md:sticky md:top-28 md:self-start">
          <DisplayHeading as="h2" size="section" className="max-w-[14ch] leading-[1.2] text-bark md:text-[56px]">
            {t('title')}
          </DisplayHeading>
          <div className="relative mx-auto aspect-square w-full max-w-[340px] md:max-w-[440px]">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-cream" />
            <ScrollCollar alt={name} sectionRef={ref} />
          </div>
        </div>

        <ul className="m-0 list-none p-0 md:pb-[20vh] md:pt-24">
          {values.map((value) => (
            <li key={value} data-light className="border-t border-bark/15 py-8 font-display text-[28px] leading-[1.2] text-bark md:py-16 md:text-[44px]">
              {value}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
