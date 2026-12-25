'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Charm3DGalleryTile } from '@/components/products/Charm3DGalleryTile'
import { useCharmProduct } from '@/components/products/CharmProductContext'
import { MosaicGallery } from '@/components/products/MosaicGallery'
import { PeekGallery } from '@/components/products/PeekGallery'
import { useProductPage } from '@/components/products/ProductPageContext'
import { CHARM_GALLERY_SURFACE, HERO_IMAGE_SIZES, NAV_H, SPLIT_PANEL_HEIGHT } from '@/components/products/productPageLayout'

/** Phone charm gallery, hidden from md up (the first slide turns into the 3D preview when charms are picked). */
export function CharmMobileGallery() {
  const t = useTranslations('products.pdp')
  const {
    state: { displayName, gallery: { images, index: activeIndex, charms3D, showHero3D } },
    actions: { setGalleryIndex },
  } = useCharmProduct()

  return (
    <PeekGallery
      slides={images.map((src, index) => ({
        // By position: picking a charm swaps the first photo, which must not remount the 3D slide.
        key: `slide-${index}`,
        // Sideways drags turn the 3D charms; up and down still scrolls the page.
        className: index === 0 && showHero3D ? '[&_*]:touch-pan-y!' : undefined,
        content: index === 0 && showHero3D ? (
          <Charm3DGalleryTile items={charms3D} />
        ) : (
          <Image
            src={src}
            alt={index === activeIndex ? displayName : ''}
            fill
            sizes={HERO_IMAGE_SIZES}
            preload={index === 0}
            draggable={false}
            className="select-none object-cover"
          />
        ),
      }))}
      index={activeIndex}
      onIndexChange={setGalleryIndex}
      label={displayName}
      getDotLabel={(n) => t('gallery.showPhoto', { n })}
    />
  )
}

/** Standard desktop charm gallery, shown from md up: the first tile turns into the 3D preview when charms are picked. */
export function CharmPhotoGrid() {
  const t = useTranslations('products.pdp')
  const { actions: { openLightbox } } = useProductPage()
  const { state: { displayName, gallery: { mosaicImages, charms3D } } } = useCharmProduct()

  return (
    <MosaicGallery
      tiles={mosaicImages.map((src, index) => index === 0 && charms3D.length > 0
        ? { key: '3d', content: <Charm3DGalleryTile items={charms3D} /> }
        : {
          key: `photo-${index}`,
          onOpen: () => openLightbox(index),
          content: <Image src={src} alt={index === 0 ? displayName : ''} fill sizes={HERO_IMAGE_SIZES} preload={index === 0} className="object-cover" />,
        })}
      openLabel={t('gallery.zoomPhoto')}
    />
  )
}

/** Split desktop charm stage, shown from md up: one viewport-height sticky 3D (or hero photo) panel. */
export function CharmStage() {
  const {
    state: { displayName, gallery: { heroImage: charmHeroImage, charms3D: previewCharms3D, showHero3D: showCharmHero3D } },
  } = useCharmProduct()
  const splitPanelHeight = SPLIT_PANEL_HEIGHT
  return (
            <div className="hidden md:block" style={{ position: 'sticky', top: NAV_H, alignSelf: 'start', height: splitPanelHeight, borderRadius: 24, overflow: 'hidden', background: CHARM_GALLERY_SURFACE }}>
              {showCharmHero3D ? (
                <Charm3DGalleryTile items={previewCharms3D} />
              ) : charmHeroImage ? (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  <Image src={charmHeroImage} alt={displayName} fill sizes={HERO_IMAGE_SIZES} preload className='object-cover' />
                </div>
              ) : null}
            </div>
  )
}
