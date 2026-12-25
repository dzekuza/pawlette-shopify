'use client'

import { useGLTF } from '@react-three/drei'
import { useEffect, useImperativeHandle, useMemo, useRef, type Ref } from 'react'
import { MathUtils, type BufferGeometry, type Group, type Mesh, type MeshStandardMaterial } from 'three'
import { applyCharmBend, type CharmBend } from '@/lib/charmBend'
import {
  CENTRE_DEG,
  CHARM_Y_OFFSET,
  CHARMS_URL,
  COLLAR_URL,
  DEFAULT_STRAP_COLOUR,
  DRACO_PATH,
  FLAT_STRAP_URL,
  HARDWARE_COLOUR,
  layoutCharms,
  MATERIAL_DEFAULTS,
  PRONG_HINGE,
  PRONG_OPEN,
  toMaterialColour,
} from '@/lib/collar3d'
import {
  createStrapBender,
  createStrapShape,
  framing,
  NAME_ARC,
  placeCharm,
  shapeStrap,
  STRAP_LENGTH,
  STRAP_RADIUS,
} from '@/lib/collarOpening'

const CHARM_COLOUR = '#F4B5C0'
const LETTERS = layoutCharms([...'ROCKY'].map((letter) => ({ meshKey: letter, colour: CHARM_COLOUR, kind: 'letter' })))
/** Each letter's final place, as a distance along the strap from the buckle. */
const LETTER_ARCS = LETTERS.map(({ angle }) => NAME_ARC + (angle - MathUtils.degToRad(CENTRE_DEG)) * STRAP_RADIUS)

/** How far the collar is opened (a shape number in collarOpening.ts). */
const OPEN_SHAPE = 19
/** The part of the scroll in which the letters slide on from the strap's tip. */
const LETTERS_FROM = 0.04
const LETTERS_TO = 0.6
/** Share of that part each letter takes; the rest is the gap between their starts. */
const LETTER_SHARE = 0.42
/** How far past the tip a letter appears. */
const LETTER_START = 0.9
/** Then the strap closes, threads through the buckle, and the prong drops. */
const CLOSE_TO = 0.92
const PRONG_TO = 0.98
/** Largest radius that fits the canvas at full size; a wider pose is scaled down. */
const VIEW_RADIUS = 1.85
/** Turns the name a little to the left, or its last letter is seen edge-on. */
const NAME_TURN = -0.07

export interface OpeningCollarHandle {
  /** Poses the collar for a scroll progress of 0 to 1. */
  show: (progress: number) => void
}

const { smoothstep, clamp } = MathUtils

function letterArc(index: number, progress: number): number {
  const share = clamp((progress - LETTERS_FROM) / (LETTERS_TO - LETTERS_FROM), 0, 1)
  const start = (index / (LETTERS.length - 1)) * (1 - LETTER_SHARE)
  const travelled = 1 - (1 - clamp((share - start) / LETTER_SHARE, 0, 1)) ** 2
  return MathUtils.lerp(STRAP_LENGTH + LETTER_START, LETTER_ARCS[index], travelled)
}

/** The demo collar that starts open, takes its letters from the tip and buckles up. Posed only through its handle. */
export function OpeningCollarModel({ ref }: { ref: Ref<OpeningCollarHandle> }) {
  const collar = useGLTF(COLLAR_URL, DRACO_PATH)
  const flatStrap = useGLTF(FLAT_STRAP_URL, DRACO_PATH)
  const charms = useGLTF(CHARMS_URL, DRACO_PATH)
  const frame = useRef<Group>(null)
  const turn = useRef<Group>(null)
  const prong = useRef<Group>(null)
  const letters = useRef<(Group | null)[]>([])
  const bends = useRef<CharmBend[]>([])
  const materials = useRef<(MeshStandardMaterial | null)[]>([])

  const strap = useMemo(() => {
    const flat = (flatStrap.nodes.Strap_Flat as Mesh).geometry
    const geometry = flat.clone()
    return { geometry, bend: createStrapBender(flat, geometry), shape: createStrapShape() }
  }, [flatStrap])
  useEffect(() => () => strap.geometry.dispose(), [strap])

  const part = (name: string): BufferGeometry => (collar.nodes[name] as Mesh).geometry
  const letterGeometry = (char: string): BufferGeometry => (charms.nodes[`Charm_${char}`] as Mesh).geometry

  useEffect(() => {
    bends.current = LETTERS.map(({ char }, i) => {
      const geometry = (charms.nodes[`Charm_${char}`] as Mesh).geometry
      geometry.computeBoundingBox()
      const box = geometry.boundingBox
      const bend = { radius: { value: 1 }, centreX: { value: box ? (box.min.x + box.max.x) / 2 : 0 } }
      const material = materials.current[i]
      if (material) applyCharmBend(material, bend)
      return bend
    })
  }, [charms])

  useImperativeHandle(ref, () => ({
    show(progress) {
      if (!frame.current || !turn.current || !prong.current) return
      const shape = OPEN_SHAPE * (1 - smoothstep(progress, LETTERS_TO, CLOSE_TO))
      shapeStrap(strap.shape, shape)
      strap.bend(strap.shape)

      const view = framing(shape)
      const scale = Math.min(1, VIEW_RADIUS / view.radius)
      frame.current.scale.setScalar(scale)
      frame.current.position.set(-view.x * scale, 0, -view.z * scale)
      turn.current.rotation.y = view.turn
      // Lifted while the strap is still moving through the buckle.
      prong.current.rotation.y = PRONG_OPEN * (1 - smoothstep(progress, CLOSE_TO, PRONG_TO))

      letters.current.forEach((letter, i) => {
        if (!letter) return
        const arc = letterArc(i, progress)
        const place = placeCharm(strap.shape, arc)
        const appeared = 1 - smoothstep(arc, STRAP_LENGTH + LETTER_START * 0.5, STRAP_LENGTH + LETTER_START)
        letter.visible = appeared > 0
        letter.scale.setScalar(Math.max(appeared, 0.001))
        letter.position.set(place.x, CHARM_Y_OFFSET, place.z)
        letter.rotation.y = place.rotationY
        if (bends.current[i]) bends.current[i].radius.value = place.bendRadius
      })
    },
  }), [strap])

  const strapMaterial = <meshStandardMaterial color={toMaterialColour(DEFAULT_STRAP_COLOUR)} {...MATERIAL_DEFAULTS.strap} />
  const hardwareMaterial = <meshStandardMaterial color={HARDWARE_COLOUR} {...MATERIAL_DEFAULTS.hardware} />

  return (
    <group rotation-y={NAME_TURN}>
      <group ref={frame}>
        <group ref={turn}>
          {/* The strap changes shape, so its stored bounds are never right. */}
          <mesh geometry={strap.geometry} frustumCulled={false} castShadow receiveShadow>
            {strapMaterial}
          </mesh>
          {['D_Ring', 'Snaps'].map((name) => (
            <mesh key={name} geometry={part(name)} castShadow receiveShadow>
              {strapMaterial}
            </mesh>
          ))}
          <mesh geometry={part('Buckle_Frame')} castShadow receiveShadow>
            {hardwareMaterial}
          </mesh>
          <group ref={prong} position={PRONG_HINGE}>
            <mesh geometry={part('Buckle_Prong')} position={[-PRONG_HINGE[0], -PRONG_HINGE[1], -PRONG_HINGE[2]]} castShadow receiveShadow>
              {hardwareMaterial}
            </mesh>
          </group>
          {LETTERS.map(({ char }, i) => (
            <group key={char} ref={(node) => { letters.current[i] = node }}>
              <mesh geometry={letterGeometry(char)} castShadow>
                <meshStandardMaterial ref={(node) => { materials.current[i] = node }} color={toMaterialColour(CHARM_COLOUR)} {...MATERIAL_DEFAULTS.charm} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  )
}

useGLTF.preload(FLAT_STRAP_URL, DRACO_PATH)
