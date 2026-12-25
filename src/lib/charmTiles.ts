/**
 * Small charm pictures for the pickers, in the real stock colours. Rendered from the models the
 * 3D viewer uses by collar-customiser/blender/reference-model/charm_tiles.py.
 */
const TILE_FOLDERS: Record<string, string> = {
  '#B8D8F4': 'blue',
  '#6B9FD4': 'dark-blue',
  '#D4B8F4': 'purple',
  '#F4B5C0': 'pink',
  '#F9E4A0': 'yellow',
}
const TILE_SHAPES = new Set(['Paw', 'Heart', 'Flower', 'Star'])

/** Path of a charm's tile, or undefined when there is none (another colour, shape or a letter like Š). */
export function charmTile({ bg, baseTitle, shape }: { bg: string; baseTitle: string; shape?: string }): string | undefined {
  const folder = TILE_FOLDERS[bg.toUpperCase()]
  const name = shape ?? baseTitle.match(/^(?:Letter|Raidė)\s+([A-Z])$/iu)?.[1].toUpperCase()
  if (!folder || !name || (shape && !TILE_SHAPES.has(shape))) return undefined
  return `/charms/tiles/${folder}/${name}.webp`
}
