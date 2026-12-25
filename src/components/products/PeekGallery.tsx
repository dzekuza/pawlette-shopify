'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Wait this long after the last scroll event before a swipe counts as finished (Safari has no reliable `scrollend`). */
const SCROLL_SETTLE_MS = 80

interface PeekGallerySlide {
  key: string
  content: ReactNode
  /** Extra classes for the slide, e.g. touch handling for a 3D scene. */
  className?: string
}

interface PeekGalleryProps {
  slides: PeekGallerySlide[]
  index: number
  onIndexChange: (index: number) => void
  /** Accessible name of the whole gallery. */
  label: string
  /** Accessible name of the dot that opens slide `n` (1-based). */
  getDotLabel: (n: number) => string
}

/** Scroll position that brings each slide to the start edge; the last one stops where the track ends. */
function slidePositions(track: HTMLElement): number[] {
  const slides = Array.from(track.children) as HTMLElement[]
  const maxScroll = track.scrollWidth - track.clientWidth
  return slides.map((slide) => Math.min(slide.offsetLeft - slides[0].offsetLeft, maxScroll))
}

function nearestSlide(track: HTMLElement): number {
  const distances = slidePositions(track).map((left) => Math.abs(left - track.scrollLeft))
  return distances.indexOf(Math.min(...distances))
}

/**
 * Phone product gallery, hidden from md up: large rounded slides that swipe natively, with the edge of
 * the next slide showing. Tapping that edge or a dot moves there too.
 */
export function PeekGallery({ slides, index, onIndexChange, label, getDotLabel }: PeekGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(settleTimer.current), [])

  // Follows index changes made elsewhere (a dot, or picking a charm). After a swipe the track is already there.
  useEffect(() => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0 || nearestSlide(track) === index) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: slidePositions(track)[index], behavior: reduceMotion ? 'instant' : 'smooth' })
  }, [index])

  const handleScroll = () => {
    clearTimeout(settleTimer.current)
    settleTimer.current = setTimeout(() => {
      const track = trackRef.current
      if (track && track.clientWidth > 0) onIndexChange(nearestSlide(track))
    }, SCROLL_SETTLE_MS)
  }

  return (
    <section aria-label={label} className="order-2 min-w-0 pt-6 md:hidden">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="hide-scrollbar relative flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.key}
            onClick={i === index ? undefined : () => onIndexChange(i)}
            className={cn('relative aspect-[12/13] w-[92%] shrink-0 snap-start overflow-hidden rounded-3xl bg-surface-2', slide.className)}
          >
            {slide.content}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="mt-2 flex justify-center">
          {slides.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              onClick={() => onIndexChange(i)}
              aria-label={getDotLabel(i + 1)}
              aria-current={i === index}
              className="group border-0 bg-transparent px-[3px] py-2.5"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-[width,background-color] duration-200 group-focus-visible:ring-2 group-focus-visible:ring-sage',
                  i === index ? 'w-5 bg-bark' : 'w-1.5 bg-bark/20',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
