'use client'

import { useEffect, useState, type RefObject } from 'react'

/** True while the element is on screen or within `rootMargin` of it. Hidden (`display: none`) elements never match. */
export function useInViewport (ref: RefObject<Element | null>, rootMargin = '200px'): boolean {
  const [inViewport, setInViewport] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInViewport(entry.isIntersecting), { rootMargin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return inViewport
}
