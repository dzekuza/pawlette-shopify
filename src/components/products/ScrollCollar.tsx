'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useCallback, useRef, useState, type RefObject } from 'react'
import { useIdleAfterLoad } from '@/hooks/useIdleAfterLoad'
import { useInViewport } from '@/hooks/useInViewport'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

const ScrollCollarScene = dynamic(() => import('@/components/products/ScrollCollarScene'), { ssr: false })

/** The last moment of the animation as a still, saved from the scene itself (transparent background). */
const STILL_IMAGE = '/models/collar-closed-still.webp'
/** Start loading well before the collar scrolls in, so the still is never seen changing into the scene. */
const LOAD_MARGIN = '1000px'

interface ScrollCollarProps {
  alt: string
  /** The section whose scroll position drives the animation. */
  sectionRef: RefObject<HTMLElement | null>
}

/** The open 3D collar that gets its letters and buckles up on scroll. A still picture until it has loaded, and for reduced motion. */
export function ScrollCollar({ alt, sectionRef }: ScrollCollarProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const near = useInViewport(stageRef, LOAD_MARGIN)
  const onScreen = useInViewport(stageRef)
  const pageIdle = useIdleAfterLoad()
  const reducedMotion = useReducedMotion()
  const [started, setStarted] = useState(false)
  // Latched, so scrolling away never unmounts a scene that has already loaded.
  if (!started && near && pageIdle && !reducedMotion) setStarted(true)
  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])
  const showScene = started && !reducedMotion

  // Larger than its box: the open strap reaches past the circle behind it.
  return (
    <div ref={stageRef} className="absolute inset-[-12%]">
      {showScene && (
        <div className="pointer-events-none absolute inset-0 [&_*]:pointer-events-none!">
          <ScrollCollarScene active={onScreen || !ready} sectionRef={sectionRef} onReady={handleReady} />
        </div>
      )}
      <Image
        src={STILL_IMAGE}
        alt={alt}
        fill
        sizes="(min-width: 768px) 546px, 422px"
        className={cn('object-contain transition-opacity duration-300', showScene && ready && 'opacity-0')}
      />
    </div>
  )
}
