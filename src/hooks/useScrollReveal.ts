'use client'

import { useEffect, useRef } from 'react'

/**
 * Scroll motion for one section, skipped when the visitor prefers reduced motion.
 * Inside the section: `data-reveal` fades up, `data-parallax` drifts, `data-turn` rotates
 * and `data-light` brightens as it reaches the middle of the screen.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    let cancelled = false
    let revert: (() => void) | undefined

    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      const root = ref.current
      if (cancelled || !root) return
      gsap.registerPlugin(ScrollTrigger)

      const media = gsap.matchMedia(root)
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const all = (name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-${name}]`))

        all('reveal').forEach((el) => {
          gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
        })
        all('parallax').forEach((el) => {
          gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } })
        })
        all('turn').forEach((el) => {
          gsap.fromTo(el, { rotate: -10 }, { rotate: 10, ease: 'none', scrollTrigger: { trigger: root, scrub: true } })
        })
        all('light').forEach((el) => {
          gsap.fromTo(el, { opacity: 0.3 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 55%', scrub: true } })
        })
      })
      revert = () => media.revert()
    }

    start()
    return () => {
      cancelled = true
      revert?.()
    }
  }, [])

  return ref
}
