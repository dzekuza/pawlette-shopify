'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { BodyCopy, DisplayHeading } from '@/components/storefront/Typography'
import { useScrollSequence } from '@/hooks/useScrollSequence'

const SEQUENCE_PATH = '/sequences/charm-mounting'
const FRAME_COUNT = 72
const FIRST_FRAME = `${SEQUENCE_PATH}/desktop/00.avif`
const LAST_FRAME = `${SEQUENCE_PATH}/desktop/${FRAME_COUNT - 1}.avif`

/**
 * The charms slide onto the strap as the visitor scrolls. The pictures are rendered on the page's
 * cream, so the section must stay `bg-cream`. The stills are `unoptimized` because recompressing them
 * shifts that cream and puts blocks in the soft shadows. Reduced motion gets the finished collar as a still.
 */
export function CharmMountingSequence() {
  const t = useTranslations('products.pdp.charmMounting')
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useScrollSequence({ sectionRef, canvasRef, path: SEQUENCE_PATH, count: FRAME_COUNT })

  return (
    <section ref={sectionRef} className="bg-cream motion-safe:h-[280vh]">
      <div className="relative flex flex-col justify-center overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-reduce:py-20">
        <div className="z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-4 md:px-6 motion-safe:md:absolute motion-safe:md:inset-x-0 motion-safe:md:top-28">
          <DisplayHeading as="h2" size="section" className="text-bark md:text-[56px]">
            {t('title')}
          </DisplayHeading>
          <BodyCopy className="max-w-[70ch]">{t('body')}</BodyCopy>
        </div>
        {/* Shifted down on wide screens so the moving charms never touch the heading */}
        <div className="relative aspect-video w-full shrink-0 motion-safe:md:translate-y-[10%]">
          <Image src={FIRST_FRAME} alt={t('alt')} fill unoptimized className="object-cover motion-reduce:hidden" />
          <Image src={LAST_FRAME} alt={t('alt')} fill unoptimized className="object-cover motion-safe:hidden" />
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full motion-reduce:hidden" />
        </div>
      </div>
    </section>
  )
}
