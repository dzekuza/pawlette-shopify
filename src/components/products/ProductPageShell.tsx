'use client'

import type { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { LandingNav } from '@/components/landing/LandingNav'
import { TopBar } from '@/components/landing/TopBar'
import { PhotoSlider } from '@/components/landing/PhotoSlider'
import { FAQ } from '@/components/landing/FAQ'
import { ComparisonTable } from '@/components/landing/ComparisonTable'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { PrimaryButton } from '@/components/shared/PrimaryButton'
import { CharmMountingSequence } from '@/components/products/CharmMountingSequence'
import { GalleryLightbox } from '@/components/products/GalleryLightbox'
import { ProductAbout } from '@/components/products/ProductAbout'
import { ProductValueShowcase } from '@/components/products/ProductValueShowcase'
import { useProductPage } from '@/components/products/ProductPageContext'
import { useCartCount } from '@/hooks/useCartCount'

interface ProductPageShellProps {
  /** Name shown in the value showcase; defaults to the product name (charm pages pass the picked charm's name). */
  name?: string
  /** Photos the lightbox pages through; defaults to the collar/leash gallery. */
  lightboxImages?: string[]
  /** The hero: gallery + buy panel for the current layout. */
  children: ReactNode
}

/** Closing call to action: back up to the builder at the top of the page. */
function BackToBuilder({ label }: { label: string }) {
  return (
    <PrimaryButton variant="dark" size="lg" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
      {label}
    </PrimaryButton>
  )
}

/** Page chrome shared by every product layout: nav, the hero slot, then the sections below the fold and the lightbox. */
export function ProductPageShell({ name, lightboxImages, children }: ProductPageShellProps) {
  const router = useRouter()
  const cartCount = useCartCount()
  const {
    state: { gallery, lightboxIndex },
    actions: { closeLightbox, setLightboxIndex },
    meta: { product },
  } = useProductPage()
  const displayName = name ?? product.name
  const tPdp = useTranslations('products.pdp')

  return (
    <div className="bg-cream min-h-screen font-sans" style={{ background: 'var(--color-cream)' }}>
      <TopBar />
      <LandingNav topOffset={0} cartCount={cartCount} onCart={() => router.push('/cart')} />

      {children}

      {product.productType === 'collar' && <CharmMountingSequence />}

      <ProductAbout productType={product.productType} />

      <ProductValueShowcase name={displayName} productType={product.productType} />

      {/* The comparison is about collars with charms, so it has nothing to say on a leash page. */}
      {product.productType !== 'leash' && <ComparisonTable />}
      <PhotoSlider product={product} />
      <FAQ productType={product.productType} footer={<BackToBuilder label={tPdp(`about.backToTop.${product.productType}`)} />} />

      <LandingFooter />

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={lightboxImages ?? gallery}
          index={lightboxIndex}
          onClose={closeLightbox}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  )
}
