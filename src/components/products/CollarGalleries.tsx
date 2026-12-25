'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Collar3DGalleryTile } from '@/components/products/Collar3DGalleryTile'
import { MosaicGallery } from '@/components/products/MosaicGallery'
import { PeekGallery } from '@/components/products/PeekGallery'
import { useProductPage } from '@/components/products/ProductPageContext'
import { HERO_IMAGE_SIZES, NAV_H, SPLIT_PANEL_HEIGHT } from '@/components/products/productPageLayout'

/** The collar is much wider than tall, so in the 3:2 tile it can come closer than the default for square frames. */
const WIDE_TILE_FIT_MARGIN = 0.75

/** Phone collar/leash gallery, hidden from md up (the 3D preview is slide 0 for collars). */
export function CollarMobileGallery() {
  const t = useTranslations('products.pdp')
  const { state: { configurator: { collar, selectedCollarCharms }, gallery }, meta: { product, showCollar3DViewer } } = useProductPage()
  const [activeSlide, setActiveSlide] = useState(0)
  const title = collar?.title ?? ''

  const photos = gallery.map((src, i) => ({
    key: `${src}-${i}`,
    content: (
      <Image
        src={src}
        alt={i > 0 ? t('gallery.collarAltWithPhoto', { title, n: i + 1 }) : t('gallery.collarAlt', { title })}
        fill
        sizes={HERO_IMAGE_SIZES}
        preload={i === 0 && !showCollar3DViewer}
        draggable={false}
        className="select-none object-cover"
      />
    ),
  }))
  const preview3D = {
    key: '3d',
    // The 3D collar does not turn on phones, so swipes that start on it must still move the gallery and the page.
    className: '[&_*]:touch-auto!',
    content: (
      <Collar3DGalleryTile
        collar={collar}
        selectedCharms={selectedCollarCharms}
        poster={gallery[0] ? { src: gallery[0], alt: t('gallery.collarAlt', { title }) } : undefined}
      />
    ),
  }

  return (
    <PeekGallery
      slides={showCollar3DViewer ? [preview3D, ...photos] : photos}
      index={activeSlide}
      onIndexChange={setActiveSlide}
      label={product.name}
      getDotLabel={(n) => t('gallery.showPhoto', { n })}
    />
  )
}

/** Standard desktop collar/leash gallery, shown from md up: the 3D collar first, then photos that open the lightbox. */
export function CollarPhotoGrid() {
  const t = useTranslations('products.pdp')
  const { state: { configurator: { collar, selectedCollarCharms }, gallery }, actions: { openLightbox }, meta: { showCollar3DViewer } } = useProductPage()
  const alt = t('gallery.collarAltPlain', { title: collar?.title ?? '' })

  const photos = gallery.map((src, i) => ({
    key: `${src}-${i}`,
    onOpen: () => openLightbox(i),
    content: <Image src={src} alt={i === 0 ? alt : ''} fill sizes={HERO_IMAGE_SIZES} preload={i === 0} className="object-cover" />,
  }))
  const preview3D = {
    key: '3d',
    content: (
      <Collar3DGalleryTile
        collar={collar}
        selectedCharms={selectedCollarCharms}
        fitMargin={WIDE_TILE_FIT_MARGIN}
        poster={gallery[0] ? { src: gallery[0], alt } : undefined}
      />
    ),
  }

  return <MosaicGallery tiles={showCollar3DViewer ? [preview3D, ...photos] : photos} openLabel={t('gallery.zoomPhoto')} />
}

/** Split desktop collar stage, shown from md up: one viewport-height sticky 3D (or hero photo) panel. */
export function CollarStage() {
  const t = useTranslations('products.pdp')
  const { state: { configurator: { collar, selectedCollarCharms }, gallery }, meta: { showCollar3DViewer } } = useProductPage()
  const splitPanelHeight = SPLIT_PANEL_HEIGHT
  return (
            <div className="hidden md:block" style={{ position: 'sticky', top: NAV_H, alignSelf: 'start', height: splitPanelHeight, borderRadius: 24, overflow: 'hidden', background: 'var(--color-surface-2)' }}>
              {showCollar3DViewer ? (
                <Collar3DGalleryTile
                  collar={collar}
                  selectedCharms={selectedCollarCharms}
                  poster={gallery[0] ? { src: gallery[0], alt: t('gallery.collarAltPlain', { title: collar?.title ?? '' }) } : undefined}
                />
              ) : gallery[0] ? (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  <Image
                    src={gallery[0]}
                    alt={t('gallery.collarAltPlain', { title: collar?.title ?? '' })}
                    fill
                    sizes={HERO_IMAGE_SIZES}
                    preload
                    className='object-cover'
                  />
                </div>
              ) : null}
            </div>
  )
}
