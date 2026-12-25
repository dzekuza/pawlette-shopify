'use client'

import type { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { CharmBuilderPanel } from '@/components/products/CharmBuilderPanel'
import { CharmMobileGallery } from '@/components/products/CharmGalleries'
import { CharmProductProvider, useCharmProduct } from '@/components/products/CharmProductContext'
import { CollarBuyPanel } from '@/components/products/CollarBuyPanel'
import { CollarMobileGallery } from '@/components/products/CollarGalleries'
import { ExtraCharmsModal } from '@/components/products/configurator/ExtraCharmsModal'
import { ProductPageShell } from '@/components/products/ProductPageShell'
import { useProductPage } from '@/components/products/ProductPageContext'
import { cn } from '@/lib/utils'

function ProductBreadcrumb({ className }: { className?: string }) {
  const t = useTranslations('products.pdp')
  const { meta: { product } } = useProductPage()
  return (
    <nav aria-label="breadcrumb" className={cn('flex items-center gap-1.5 py-3 font-sans text-[13px] text-bark-muted', className)}>
      <Link href="/products" className="text-bark-muted no-underline">{t('breadcrumbShop')}</Link>
      <span className="opacity-40">/</span>
      <span className="text-bark">{product.name}</span>
    </nav>
  )
}

interface ProductHeroProps {
  mobileGallery: ReactNode
  desktopGallery: ReactNode
  panel: ReactNode
  panelClassName: string
}

/**
 * Product hero. The phone and desktop layouts come from the same HTML and switch in CSS, so the
 * server already sends phones their own layout. The panel (and its h1) is rendered once: on phones its box
 * dissolves (`contents`), so the name (order-1) sits above the gallery (order-2) and the pickers (order-3) below it.
 */
function ProductHero({ mobileGallery, desktopGallery, panel, panelClassName }: ProductHeroProps) {
  return (
    <div className="mx-auto w-full max-w-[1200px] md:px-6 md:pb-12">
      <ProductBreadcrumb className="hidden md:flex" />
      <div className="flex flex-col pb-16 md:grid md:pb-0 md:min-h-[80vh] md:grid-cols-[1fr_440px] md:gap-8">
        {mobileGallery}
        {desktopGallery}
        <div className={cn('contents md:min-w-0 md:self-start', panelClassName)}>
          {panel}
        </div>
      </div>
    </div>
  )
}

/** Charm pages show the picked charm's name in the value showcase, so the shell reads it from the charm context. */
function CharmProductShell({ children }: { children: ReactNode }) {
  const { state: { configurator } } = useProductPage()
  const { state: { displayName, gallery } } = useCharmProduct()
  return (
    <ProductPageShell name={displayName} lightboxImages={gallery.mosaicImages}>
      {children}
      {/* CharmBuilderPanel → CharmDecoratorPanel exposes a "Reikia daugiau pakabukų?" button wired to
          the shared configurator — for the collar/leash flow this modal is mounted by <CollarConfigurator.Root />. */}
      <ExtraCharmsModal configurator={configurator} />
    </ProductPageShell>
  )
}

interface ProductPageBodyProps {
  /** Desktop gallery column for collar and leash products; must hide itself below md. */
  desktopCollarGallery: ReactNode
  /** Desktop gallery column for charm products; must hide itself below md. */
  desktopCharmGallery: ReactNode
  /** Desktop-only (`md:`) positioning of the buy panel column. */
  panelClassName: string
}

/**
 * Picks the collar/leash or charm flow. Layout variants
 * (SingleProductPageStandard / SingleProductPageSplit) differ only in the desktop parts they pass in.
 */
export function ProductPageBody({ desktopCollarGallery, desktopCharmGallery, panelClassName }: ProductPageBodyProps) {
  const { meta: { isCollarOrLeash } } = useProductPage()

  if (isCollarOrLeash) {
    return (
      <ProductPageShell>
        <ProductHero
          mobileGallery={<CollarMobileGallery />}
          desktopGallery={desktopCollarGallery}
          panel={<CollarBuyPanel />}
          panelClassName={cn('md:block md:px-2 md:pb-[104px]', panelClassName)}
        />
      </ProductPageShell>
    )
  }

  return (
    <CharmProductProvider>
      <CharmProductShell>
        <ProductHero
          mobileGallery={<CharmMobileGallery />}
          desktopGallery={desktopCharmGallery}
          panel={<CharmBuilderPanel />}
          panelClassName={cn('md:flex md:flex-col md:gap-6 md:px-0 md:pb-20', panelClassName)}
        />
      </CharmProductShell>
    </CharmProductProvider>
  )
}
