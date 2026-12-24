'use client'

import { useEffect, useState } from 'react'

/**
 * False on the server and until the page has finished loading and the browser is idle, then true.
 * Gate heavy, decorative work (3D scenes) on it so it never competes with the first paint.
 */
export function useIdleAfterLoad (): boolean {
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    let cancelled = false
    const start = () => {
      const done = () => { if (!cancelled) setIdle(true) }
      // Safari has no requestIdleCallback.
      if ('requestIdleCallback' in window) window.requestIdleCallback(done, { timeout: 2000 })
      else setTimeout(done, 200)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', start)
    }
  }, [])

  return idle
}
