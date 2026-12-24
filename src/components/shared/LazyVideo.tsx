'use client'

import { useEffect, useRef } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { getVideoSource } from '@/lib/optimized-videos'

interface LazyVideoProps {
  /** Original video URL; a compressed copy is used when one exists. */
  src: string
  className?: string
}

/** Muted looping background video. Shows its poster, downloads and plays near the viewport, and pauses off screen. */
export function LazyVideo ({ src, className }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const inViewport = useInViewport(videoRef)
  const reducedMotion = useReducedMotion()
  const source = getVideoSource(src)
  const shouldPlay = inViewport && !reducedMotion

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!shouldPlay) {
      video.pause()
      return
    }
    video.muted = true
    // Autoplay can be refused (e.g. low-power mode); the poster then stays visible.
    video.play().catch(() => {})
  }, [shouldPlay])

  return <video ref={videoRef} src={source.src} poster={source.poster} muted loop playsInline preload='none' className={className} />
}
