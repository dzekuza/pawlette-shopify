import type { ReactNode } from 'react'
import { NAV_H } from '@/components/products/productPageLayout'
import { cn } from '@/lib/utils'

const TILE_CLASS = 'relative overflow-hidden rounded-3xl bg-surface-2'

export interface MosaicTile {
  key: string
  content: ReactNode
  /** Makes the tile a button that opens the photo. Leave out for tiles with their own controls (3D). */
  onOpen?: () => void
}

/**
 * Column span and shape of a tile. Rows hold a wide and a narrow tile and swap sides each row; the wide one sets
 * the row height and the narrow one stretches to it. An odd last tile fills its row, so there is no hole.
 */
function getTileLayout(index: number, count: number) {
  if (index === count - 1 && count % 2 === 1) return 'aspect-3/2 lg:col-span-8 lg:aspect-2/1'
  const isWide = index % 4 === 0 || index % 4 === 3
  return isWide ? 'aspect-3/2 lg:col-span-5' : 'aspect-3/2 lg:col-span-3 lg:aspect-auto'
}

/** Desktop product gallery, hidden below md: staggered wide and narrow tiles (one column until lg, where the column is slim). */
export function MosaicGallery({ tiles, openLabel }: { tiles: MosaicTile[]; openLabel: string }) {
  return (
    <div className="sticky hidden grid-cols-1 gap-3 self-start md:grid lg:grid-cols-8" style={{ top: NAV_H }}>
      {tiles.map(({ key, content, onOpen }, index) => {
        const layout = getTileLayout(index, tiles.length)
        return onOpen ? (
          <button
            key={key}
            type="button"
            onClick={onOpen}
            aria-label={`${openLabel} ${index + 1}`}
            className={cn(TILE_CLASS, layout, 'cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bark')}
          >
            {content}
          </button>
        ) : (
          <div key={key} className={cn(TILE_CLASS, layout)}>{content}</div>
        )
      })}
    </div>
  )
}
