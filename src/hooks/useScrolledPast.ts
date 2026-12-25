'use client'

import { useEffect, useState, type RefObject } from 'react'

/** True once the element has left the screen over the top edge, and false again while the page footer is on screen. */
export function useScrolledPast (ref: RefObject<HTMLElement | null>): boolean {
  const [past, setPast] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const elementObserver = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    elementObserver.observe(element)

    const footer = document.querySelector('footer')
    const footerObserver = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting))
    if (footer) footerObserver.observe(footer)

    return () => {
      elementObserver.disconnect()
      footerObserver.disconnect()
    }
  }, [ref])

  return past && !footerVisible
}
