'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Suspense, useEffect, useRef, type RefObject } from 'react'
import { MathUtils } from 'three'
import { Collar3DLights } from '@/components/products/Collar3DLights'
import { OpeningCollarModel, type OpeningCollarHandle } from '@/components/products/OpeningCollarModel'
import { COLLAR_ENV_INTENSITY, COLLAR_GL } from '@/lib/collar3dLighting'

/** Per-second rate at which the collar catches up with the scroll position. */
const FOLLOW_RATE = 7
const STILL = 0.0005

/** Tilts the picture, so the name climbs to the right. */
const CAMERA_ROLL = -0.2

type OpeningCollarProps = {
  sectionRef: RefObject<HTMLElement | null>
  onReady: () => void
}

function OpeningCollar({ sectionRef, onReady }: OpeningCollarProps) {
  const model = useRef<OpeningCollarHandle>(null)
  const target = useRef(0)
  const current = useRef<number | null>(null)
  const canvas = useThree((state) => state.gl.domElement)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    let cancelled = false
    let revert: (() => void) | undefined

    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      const section = sectionRef.current
      if (cancelled || !section) return
      gsap.registerPlugin(ScrollTrigger)

      const follow = (vars: ScrollTrigger.Vars) => {
        const update = (self: ScrollTrigger) => {
          target.current = self.progress
          invalidate()
        }
        ScrollTrigger.create({ ...vars, onUpdate: update, onRefresh: update })
      }
      const media = gsap.matchMedia()
      // Wide screens: the collar is sticky, so it follows the whole list beside it.
      media.add('(min-width: 768px)', () => follow({ trigger: section, start: 'top 60%', end: 'bottom 112%' }))
      // Phones: it scrolls past with the page, so it has to finish while still on screen.
      media.add('(max-width: 767px)', () => follow({ trigger: canvas, start: 'top 80%', end: 'top 12%' }))
      revert = () => media.revert()
    }

    start()
    return () => {
      cancelled = true
      revert?.()
    }
  }, [sectionRef, canvas, invalidate])

  // Runs once the suspending model has loaded, as this component sits next to it.
  useEffect(() => {
    onReady()
  }, [onReady])

  useFrame((_, raw) => {
    if (!model.current) return
    const from = current.current ?? target.current
    const next = MathUtils.damp(from, target.current, FOLLOW_RATE, Math.min(raw, 1 / 30))
    const moving = Math.abs(target.current - next) > STILL
    current.current = moving ? next : target.current
    model.current.show(current.current)
    if (moving) invalidate()
  })

  return <OpeningCollarModel ref={model} />
}

export type ScrollCollarSceneProps = OpeningCollarProps & {
  /** Stops drawing while the collar is off screen. */
  active: boolean
}

/** The open collar gets its letters one by one, then closes and buckles up, driven by the scroll position. */
export default function ScrollCollarScene({ active, sectionRef, onReady }: ScrollCollarSceneProps) {
  return (
    <Canvas
      frameloop={active ? 'demand' : 'never'}
      dpr={[1, 2]}
      shadows="percentage"
      camera={{ position: [-4.75, 2.6, -3.99], fov: 36.7 }}
      gl={COLLAR_GL}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0)
        camera.rotateZ(CAMERA_ROLL)
      }}
      aria-hidden="true"
    >
      <Collar3DLights castShadow />
      <Suspense fallback={null}>
        <OpeningCollar sectionRef={sectionRef} onReady={onReady} />
        <Environment preset="studio" environmentIntensity={COLLAR_ENV_INTENSITY} />
      </Suspense>
    </Canvas>
  )
}
