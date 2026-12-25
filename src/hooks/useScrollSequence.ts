'use client'

import { useEffect, type RefObject } from 'react'
import { useIdleAfterLoad } from '@/hooks/useIdleAfterLoad'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface ScrollSequenceOptions {
  /** Tall section whose scroll distance plays the sequence; its content should be sticky. */
  sectionRef: RefObject<HTMLElement | null>
  canvasRef: RefObject<HTMLCanvasElement | null>
  /** Folder in `public/` with `desktop/00.avif…` and `mobile/00.avif…`. */
  path: string
  count: number
}

const PARALLEL_LOADS = 6

/** Every 8th frame first, then the gaps, so a fast scroll has something to show early on. */
function loadOrder(count: number): number[] {
  const order = new Set<number>([0, count - 1])
  for (const step of [8, 4, 2, 1]) for (let i = 0; i < count; i += step) order.add(i)
  return [...order]
}

/**
 * Draws a picture sequence on a canvas, driven by scroll. Pictures load after the page itself has
 * loaded, once the section is within one screen of view. Does nothing when the visitor prefers reduced motion: show a still instead.
 */
export function useScrollSequence({ sectionRef, canvasRef, path, count }: ScrollSequenceOptions) {
  const reducedMotion = useReducedMotion()
  const pageIdle = useIdleAfterLoad()

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (reducedMotion || !pageIdle || !section || !canvas || !context) return

    let cancelled = false
    let revert: (() => void) | undefined
    let refreshTimer: ReturnType<typeof setTimeout> | undefined
    let drawn = -1
    const playhead = { frame: 0 }
    const frames: (HTMLImageElement | undefined)[] = Array.from({ length: count })

    const draw = () => {
      const target = Math.round(playhead.frame)
      let nearest = -1
      frames.forEach((image, i) => {
        if (image && (nearest < 0 || Math.abs(i - target) < Math.abs(nearest - target))) nearest = i
      })
      const image = frames[nearest]
      if (!image || nearest === drawn) return
      if (canvas.width !== image.naturalWidth) {
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
      }
      context.drawImage(image, 0, 0)
      drawn = nearest
    }

    const load = async () => {
      const folder = window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop'
      const queue = loadOrder(count)
      const next = async (): Promise<void> => {
        const i = queue.shift()
        if (i === undefined || cancelled) return
        const image = new Image()
        image.src = `${path}/${folder}/${String(i).padStart(2, '0')}.avif`
        // A frame that fails to load is skipped; its neighbour is drawn instead.
        const ready = await image.decode().then(() => true, () => false)
        if (cancelled) return
        if (ready) {
          frames[i] = image
          draw()
        }
        return next()
      }
      await Promise.all(Array.from({ length: PARALLEL_LOADS }, next))
    }

    const start = async () => {
      void load()
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
        onUpdate: draw,
      })
      // The last tenth of the scroll holds the finished picture.
      timeline.to(playhead, { frame: count - 1, ease: 'none', duration: 0.9 }).to({}, { duration: 0.1 })

      // Content above can change height (the collar builder does), which moves the section.
      const resize = new ResizeObserver(() => {
        clearTimeout(refreshTimer)
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200)
      })
      resize.observe(document.body)
      revert = () => {
        resize.disconnect()
        timeline.scrollTrigger?.kill()
        timeline.kill()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void start()
    }, { rootMargin: '100% 0px' })
    observer.observe(section)

    return () => {
      cancelled = true
      clearTimeout(refreshTimer)
      observer.disconnect()
      revert?.()
    }
  }, [reducedMotion, pageIdle, sectionRef, canvasRef, path, count])
}
