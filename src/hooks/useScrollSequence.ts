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
const PARALLEL_DECODES = 3
/** Decoded frames kept on each side of the playhead. A 2880px frame takes 19 MB, so all 72 would need over 1 GB. */
const DECODED_RADIUS = 5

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
    const files: (Blob | undefined)[] = Array.from({ length: count })
    const bitmaps = new Map<number, ImageBitmap>()
    const decoding = new Set<number>()

    const distance = (i: number) => Math.abs(i - Math.round(playhead.frame))

    const draw = () => {
      const [nearest] = [...bitmaps.keys()].sort((a, b) => distance(a) - distance(b))
      const bitmap = bitmaps.get(nearest)
      if (!bitmap || (drawn >= 0 && distance(drawn) <= distance(nearest))) return
      if (canvas.width !== bitmap.width) {
        canvas.width = bitmap.width
        canvas.height = bitmap.height
      }
      context.drawImage(bitmap, 0, 0)
      drawn = nearest
    }

    /** Frees the frames far from the playhead and decodes the missing ones around it, nearest first. */
    const decodeNearby = () => {
      for (const [i, bitmap] of bitmaps) {
        if (distance(i) <= DECODED_RADIUS) continue
        bitmap.close()
        bitmaps.delete(i)
      }
      const missing = files
        .flatMap((file, i) => (file && distance(i) <= DECODED_RADIUS && !bitmaps.has(i) && !decoding.has(i) ? [{ file, i }] : []))
        .sort((a, b) => distance(a.i) - distance(b.i))
        .slice(0, PARALLEL_DECODES - decoding.size)
      for (const { file, i } of missing) {
        decoding.add(i)
        void createImageBitmap(file).then(
          (bitmap) => {
            decoding.delete(i)
            if (cancelled) return bitmap.close()
            bitmaps.set(i, bitmap)
            update()
          },
          () => {
            // A frame that cannot be decoded is skipped; its neighbour is drawn instead.
            decoding.delete(i)
            files[i] = undefined
            decodeNearby()
          },
        )
      }
    }

    const update = () => {
      draw()
      decodeNearby()
    }

    const load = async () => {
      const folder = window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop'
      const queue = loadOrder(count)
      const next = async (): Promise<void> => {
        const i = queue.shift()
        if (i === undefined || cancelled) return
        const file = await fetch(`${path}/${folder}/${String(i).padStart(2, '0')}.avif`)
          .then((response) => (response.ok ? response.blob() : undefined))
          .catch(() => undefined)
        if (cancelled) return
        files[i] = file
        decodeNearby()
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
        onUpdate: update,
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
      bitmaps.forEach((bitmap) => bitmap.close())
      clearTimeout(refreshTimer)
      observer.disconnect()
      revert?.()
    }
  }, [reducedMotion, pageIdle, sectionRef, canvasRef, path, count])
}
