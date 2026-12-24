'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Play } from 'lucide-react'
import { getVideoSource } from '@/lib/optimized-videos'

// Small circular video previews shown above the color swatches — tapping one
// opens it larger in a player, mirroring the Personalise dialog. The circles are
// still images, so no video downloads until someone taps.
export function VideoCircles ({ videos }: { videos: string[] }) {
  const t = useTranslations('products.configurator')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const sources = videos.map(getVideoSource)
  const active = activeIndex === null ? null : sources[activeIndex]

  return (
    <div>
      <div className='hide-scrollbar flex gap-3 overflow-x-auto'>
        {sources.map((source, i) => (
          <button
            key={source.src + i}
            type='button'
            onClick={() => setActiveIndex(i)}
            aria-label={t('watchVideo', { n: i + 1 })}
            className='relative size-[82px] shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-border bg-surface-2 p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage'
          >
            {source.poster ? (
              <Image src={source.poster} alt='' fill sizes='82px' className='object-cover' />
            ) : (
              <video src={`${source.src}#t=0.1`} muted playsInline preload='metadata' className='h-full w-full object-cover' />
            )}
            <span aria-hidden='true' className='absolute inset-0 m-auto flex size-7 items-center justify-center rounded-full bg-bark/55 text-cream'>
              <Play className='size-3.5 fill-current' strokeWidth={0} />
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          onClick={() => setActiveIndex(null)}
          className='fixed inset-0 z-[500] flex items-center justify-center bg-[var(--color-bark-overlay)] p-5'
        >
          <div onClick={(e) => e.stopPropagation()} className='flex w-full max-w-[420px] flex-col gap-3.5 rounded-3xl bg-cream px-5 pb-6 pt-5'>
            <div className='flex justify-end'>
              <button type='button' onClick={() => setActiveIndex(null)} className='cursor-pointer border-0 bg-transparent text-[22px] leading-none text-muted-foreground'>×</button>
            </div>
            <video key={active.src} src={active.src} poster={active.poster} autoPlay loop controls playsInline className='max-h-[70vh] w-full rounded-2xl' />
          </div>
        </div>
      )}
    </div>
  )
}
