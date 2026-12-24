'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { Box } from 'lucide-react'
import { useInViewport } from '@/hooks/useInViewport'
import type { CharmSpec } from '@/lib/collar3d'

const Charm3DScene = dynamic(() => import('@/components/products/Charm3DScene'), {
  ssr: false,
  loading: () => (
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ fontSize: 13, color: 'var(--color-bark-muted)' }}>Kraunama 3D peržiūra…</span>
    </div>
  ),
})

type Charm3DGalleryTileProps = {
  /** Every currently selected renderable charm, in pick order — all shown together, side by side. */
  items: CharmSpec[]
  /** Fills the desktop hero tile by default; 'slide' fills a mobile gallery slide instead. */
  variant?: 'grid' | 'slide'
}

/** Inline, always-live 3D preview of the selection — no click/modal step, unlike Collar3DGalleryTile. */
export function Charm3DGalleryTile({ items, variant = 'grid' }: Charm3DGalleryTileProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  // The phone and desktop galleries are both in the page. A tile inside the hidden one never intersects,
  // so only one WebGL scene starts; the huge margin starts it even while the shopper is down at the picker.
  const isDisplayed = useInViewport(rootRef, '9999px')
  return (
    <div
      ref={rootRef}
      style={variant === 'grid'
        ? {
          gridColumn: 'span 2',
          borderRadius: '20px 20px 8px 8px',
          overflow: 'hidden',
          position: 'relative',
          aspectRatio: '1 / 1',
          background: 'var(--color-surface-2)',
        }
        : {
          flexShrink: 0,
          width: '100%',
          height: '100%',
          borderRadius: 20,
          overflow: 'hidden',
          position: 'relative',
          background: 'var(--color-surface-2)',
        }}
    >
      {isDisplayed && <Charm3DScene items={items} autoRotate={false} />}

      <div
        style={{
          position: 'absolute', top: 14, left: 14, display: 'flex', alignItems: 'center', gap: 6,
          padding: '5px 10px 5px 8px', borderRadius: 999, background: 'var(--color-bark)', color: 'var(--color-cream)',
          fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', pointerEvents: 'none',
        }}
      >
        <Box size={13} strokeWidth={2.2} />
        3D
      </div>

      <p
        style={{
          position: 'absolute', bottom: 14, left: 14, margin: 0, fontSize: 11,
          color: 'var(--color-bark-muted)', pointerEvents: 'none',
        }}
      >
        Vilkite, kad pasuktumėte
      </p>
    </div>
  )
}
