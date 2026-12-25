import { LinearToneMapping } from 'three'

/**
 * Lighting shared by every 3D collar (main preview and colour swatches), kept out of
 * collar3d.ts so that file never pulls three.js into the page bundle.
 *
 * Linear tone mapping keeps product colours true: the default (ACES) bleached the pink
 * strap to white, and Neutral takes the red out of the navy. The exposure is set so a strap
 * facing the viewer shows the same hex as its material (STOCK_COLOURS in collar3d.ts).
 */
export const COLLAR_GL = { toneMapping: LinearToneMapping, toneMappingExposure: 0.46 }

/** Low, so the pastels are not washed out; the metal compensates with its own envMapIntensity (MATERIAL_DEFAULTS). */
export const COLLAR_ENV_INTENSITY = 0.5
