'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { DisplayHeading } from '@/components/storefront/Typography'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import type { ProductDetail } from '@/lib/catalog'

const SHOWCASE_IMAGE = '/hero-figma/bento-collar-charm.png'

/** The product stays in view and turns while the reasons to choose it light up one by one. */
export function ProductValueShowcase({ name, productType }: { name: string; productType: ProductDetail['productType'] }) {
  const t = useTranslations(`products.pdp.sections.${productType}.valueShowcase`)
  const values = t.raw('values') as string[]
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="bg-surface-2">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-4 py-20 md:grid-cols-2 md:gap-16 md:px-6 md:py-28">
        <div className="flex flex-col gap-8 md:sticky md:top-28 md:self-start">
          <DisplayHeading as="h2" size="section" className="max-w-[14ch] leading-[1.2] text-bark md:text-[56px]">
            {t('title')}
          </DisplayHeading>
          <div className="relative mx-auto aspect-square w-full max-w-[340px] md:max-w-[440px]">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-cream" />
            <div data-turn className="relative h-full w-full">
              <Image src={SHOWCASE_IMAGE} alt={name} fill sizes="(min-width: 768px) 440px, 340px" className="object-contain p-4" />
            </div>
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
