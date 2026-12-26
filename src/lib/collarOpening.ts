/**
 * The curves the strap follows while the collar opens and closes. The data comes from
 * collar-customiser/blender/reference-model/web_collar.py: shape 0 is the buckled collar, the
 * first `threadKeys` shapes slide the tip out of the buckle, the rest swing the strap open.
 * The buckle end ("head") never moves. Points are (x, z) pairs of the strap's centre line.
 */
import type { BufferGeometry } from 'three'
import data from '@/lib/collar-opening.json'
import { BACK_RADIUS, TEXT_RADIUS } from '@/lib/collar3d'

const { arc: ARC, head: HEAD, tails: TAILS } = data
const HEAD_POINTS = HEAD.length / 2
const LAST_SHAPE = TAILS.length - 1

export const STRAP_LENGTH = ARC[ARC.length - 1]
/** Where on the strap the middle of the name sits. */
export const NAME_ARC = data.charmArc
/** Shape at which the tip is just clear of the buckle. */
export const UNTHREADED = data.threadKeys - 1

/** Radius of the buckled strap's centre line: the outer surface less half the strap's thickness. */
export const STRAP_RADIUS = 1.4095
/** A charm's back face lies this far inside the centre line, so the strap runs through its slot. */
const CHARM_INSET = BACK_RADIUS - STRAP_RADIUS
/** Half the length of strap over which a charm feels the bend. */
const CHARM_REACH = 0.25
/** Keeps the bend radius finite where the strap is straight. */
const MIN_CURVATURE = 0.02

export interface StrapShape {
  x: Float32Array
  z: Float32Array
  /** Direction of the strap at each point, as an angle that never jumps. */
  angle: Float32Array
}

export function createStrapShape(): StrapShape {
  const make = () => new Float32Array(ARC.length)
  return { x: make(), z: make(), angle: make() }
}

function between(values: number[], shape: number): number {
  const i = Math.min(Math.floor(shape), LAST_SHAPE - 1)
  return values[i] + (values[i + 1] - values[i]) * (shape - i)
}

/** Writes the strap's centre line for a shape between 0 (buckled) and the last one (wide open). */
export function shapeStrap(out: StrapShape, shape: number): void {
  const key = Math.min(Math.floor(shape), LAST_SHAPE - 1)
  const mix = shape - key
  const from = TAILS[key]
  const to = TAILS[key + 1]
  const last = ARC.length - 1

  for (let i = 0; i <= last; i++) {
    const j = (i - HEAD_POINTS) * 2
    out.x[i] = j < 0 ? HEAD[i * 2] : from[j] + (to[j] - from[j]) * mix
    out.z[i] = j < 0 ? HEAD[i * 2 + 1] : from[j + 1] + (to[j + 1] - from[j + 1]) * mix
  }
  let previous = 0
  for (let i = 0; i <= last; i++) {
    const a = Math.max(0, i - 1)
    const b = Math.min(last, i + 1)
    const angle = Math.atan2(out.z[b] - out.z[a], out.x[b] - out.x[a])
    previous = i === 0 ? angle : angle + Math.round((previous - angle) / (2 * Math.PI)) * 2 * Math.PI
    out.angle[i] = previous
  }
}

/** How the whole collar is turned and centred so that the name faces the camera. */
export function framing(shape: number): { turn: number; x: number; z: number; radius: number } {
  const i = Math.min(Math.floor(shape), LAST_SHAPE - 1)
  const mix = shape - i
  const centre = (axis: 0 | 1) => data.centre[i][axis] + (data.centre[i + 1][axis] - data.centre[i][axis]) * mix
  return { turn: between(data.turn, shape), x: centre(0), z: centre(1), radius: between(data.radius, shape) }
}

/** Point index and remainder for a distance along the strap. */
function locate(s: number): [number, number] {
  let low = 0
  let high = ARC.length - 1
  while (high - low > 1) {
    const mid = (low + high) >> 1
    if (ARC[mid] <= s) low = mid
    else high = mid
  }
  return [low, Math.min(1, Math.max(0, (s - ARC[low]) / (ARC[high] - ARC[low])))]
}

function angleAt(shape: StrapShape, s: number): number {
  const [i, mix] = locate(s)
  return shape.angle[i] + (shape.angle[i + 1] - shape.angle[i]) * mix
}

export interface CharmPlace {
  x: number
  z: number
  rotationY: number
  bendRadius: number
}

/** Where a charm sits `s` along the strap. Past the tip it carries straight on, as if about to be threaded. */
export function placeCharm(shape: StrapShape, s: number): CharmPlace {
  const [i, mix] = locate(s)
  const angle = angleAt(shape, s)
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const beyond = Math.max(0, s - STRAP_LENGTH)
  const x = shape.x[i] + (shape.x[i + 1] - shape.x[i]) * mix + cos * beyond
  const z = shape.z[i] + (shape.z[i + 1] - shape.z[i]) * mix + sin * beyond
  const turned = angleAt(shape, s - CHARM_REACH) - angleAt(shape, s + CHARM_REACH)
  const curvature = Math.max(MIN_CURVATURE, turned / (2 * CHARM_REACH))
  return {
    x: x - sin * CHARM_INSET,
    z: z + cos * CHARM_INSET,
    rotationY: -angle,
    bendRadius: 1 / curvature + TEXT_RADIUS - STRAP_RADIUS,
  }
}

/** Returns a function that bends the flat strap model (x along it, y across, z outwards) into a shape, in place. */
export function createStrapBender(flat: BufferGeometry, target: BufferGeometry): (shape: StrapShape) => void {
  const from = flat.getAttribute('position')
  const fromNormal = flat.getAttribute('normal')
  const position = target.getAttribute('position')
  const normal = target.getAttribute('normal')
  const cells = Array.from({ length: from.count }, (_, v) => locate(from.getX(v)))

  return (shape) => {
    for (let v = 0; v < from.count; v++) {
      const [i, mix] = cells[v]
      const angle = shape.angle[i] + (shape.angle[i + 1] - shape.angle[i]) * mix
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const out = from.getZ(v)
      position.setXYZ(
        v,
        shape.x[i] + (shape.x[i + 1] - shape.x[i]) * mix - sin * out,
        from.getY(v),
        shape.z[i] + (shape.z[i + 1] - shape.z[i]) * mix + cos * out,
      )
      const along = fromNormal.getX(v)
      const outward = fromNormal.getZ(v)
      normal.setXYZ(v, cos * along - sin * outward, fromNormal.getY(v), sin * along + cos * outward)
    }
    position.needsUpdate = true
    normal.needsUpdate = true
  }
}
