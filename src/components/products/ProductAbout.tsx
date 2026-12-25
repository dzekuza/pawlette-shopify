'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { BodyCopy, DisplayHeading, Eyebrow } from '@/components/storefront/Typography'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { localizeHref } from '@/lib/locale-path'
import type { ProductDetail } from '@/lib/catalog'

const FACTS = ['craftsmanship', 'personalization', 'pairing'] as const

function StoryPhoto({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className: string }) {
  return (
    <div data-reveal className={className}>
      <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-surface-2">
        {/* Taller than its frame so the drift never shows an edge */}
        <div data-parallax className="absolute inset-x-0 -inset-y-[7%]">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-[50%_20%]" />
        </div>
      </div>
    </div>
  )
}

/** "About us": headline and story, two photos, then what makes the product, as a ruled list. */
export function ProductAbout({ productType }: { productType: ProductDetail['productType'] }) {
  const t = useTranslations(`products.pdp.sections.${productType}`)
  const tStory = useTranslations('products.pdp.about')
  const locale = useLocale() as 'lt' | 'en'
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section id="about" ref={ref} className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-6 md:py-28">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <div data-reveal className="flex flex-col gap-4 md:col-span-7">
            <Eyebrow>{t('aboutHeading.eyebrow')}</Eyebrow>
            <DisplayHeading as="h2" size="section" className="leading-[1.2] text-bark md:text-[56px]">
              {t.rich('aboutHeading.title', { br: () => <br /> })}
            </DisplayHeading>
          </div>
          <div data-reveal className="flex flex-col gap-3 md:col-span-5 md:self-end">
            <h3 className="m-0 font-sans text-lg font-semibold leading-snug text-bark">{t('story.title')}</h3>
            <BodyCopy className="max-w-[52ch]">{t('story.body')}</BodyCopy>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-12 items-start gap-3 md:mt-16 md:gap-6">
          <StoryPhoto src="/hero-figma/hero-dsc01798.jpg" alt={tStory('photoAlt')} sizes="(min-width: 768px) 690px, 58vw" className="col-span-7 aspect-[4/5] md:aspect-[9/10]" />
          <StoryPhoto src="/hero-figma/hero-dsc02225.jpg" alt={tStory('secondPhotoAlt')} sizes="(min-width: 768px) 480px, 40vw" className="col-span-5 mt-16 aspect-[3/4] md:mt-24 md:aspect-[4/5]" />
        </div>

        <dl className="m-0 mt-16 md:mt-24">
          {FACTS.map((fact) => (
            <div key={fact} data-reveal className="grid gap-2 border-t border-bark/10 py-7 md:grid-cols-12 md:gap-6 md:py-9">
              <dt className="font-display text-[26px] leading-[1.2] text-bark md:col-span-7 md:text-[32px]">{t(`aboutCards.${fact}.heading`)}</dt>
              <dd className="m-0 flex flex-col items-start gap-3 md:col-span-5">
                <span className="max-w-[46ch] font-sans text-base leading-relaxed text-bark-light">{t(`aboutCards.${fact}.description`)}</span>
                {fact === 'pairing' && productType === 'collar' && (
                  <Link href={localizeHref('/products/pawcharms-pavadelis', locale)} className="group inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-interactive-text no-underline">
                    {tStory('leashLink')}
                    <ArrowRight aria-hidden="true" className="size-4 transition-[translate] group-hover:translate-x-1" />
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
