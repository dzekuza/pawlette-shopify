'use client'

import type { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { CharmMobileHero } from '@/components/products/CharmGalleries'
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

/**
 * Collar/leash hero. The phone and desktop layouts come from the same HTML and switch in CSS, so the
 * server already sends phones their own layout. The buy panel (and its h1) is rendered once.
 */
function CollarHero({ desktopGallery, panelClassName }: { desktopGallery: ReactNode; panelClassName: string }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] md:px-6 md:pb-12">
      <ProductBreadcrumb className="hidden md:flex" />
      <div className="md:grid md:min-h-[80vh] md:grid-cols-[1fr_440px] md:gap-8">
        <CollarMobileGallery />
        {desktopGallery}
        <div className={cn('px-5 pb-[104px] pt-6 md:min-w-0 md:self-start md:px-2 md:pt-0', panelClassName)}>
          <CollarBuyPanel />
        </div>
      </div>
    </div>
  )
}

/** Desktop charm hero frame: breadcrumb above a two-column grid (gallery | detail panel) supplied by the layout variant. */
function DesktopHero({ children }: { children: ReactNode }) {
  return (
    <div
      className="w-full mx-auto px-6"
      style={{ maxWidth: 1200, paddingBottom: 48 }}
    >
      <ProductBreadcrumb />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 440px',
          gap: 32,
          minHeight: '80vh',
        }}
      >
        {children}
      </div>
    </div>
  )
}

/** Charm pages show the picked charm's name in the value showcase, so the shell reads it from the charm context. */
function CharmProductShell({ children }: { children: ReactNode }) {
  const { state: { configurator } } = useProductPage()
  const { state: { displayName } } = useCharmProduct()
  return (
    <ProductPageShell name={displayName}>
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
  /** Desktop-only (`md:`) positioning of the collar/leash buy panel column. */
  collarPanelClassName: string
  /** Desktop gallery + panel columns for charm products. */
  desktopCharm: ReactNode
}

/**
 * Picks the collar/leash or charm flow and the mobile or desktop hero. Layout variants
 * (SingleProductPageStandard / SingleProductPageSplit) differ only in the desktop parts they pass in.
 */
export function ProductPageBody({ desktopCollarGallery, collarPanelClassName, desktopCharm }: ProductPageBodyProps) {
  const { meta: { isMobile, isCollarOrLeash } } = useProductPage()

  if (isCollarOrLeash) {
    return (
      <ProductPageShell>
        <CollarHero desktopGallery={desktopCollarGallery} panelClassName={collarPanelClassName} />
      </ProductPageShell>
    )
  }

  return (
    <CharmProductProvider>
      <CharmProductShell>
        {isMobile ? <CharmMobileHero /> : <DesktopHero>{desktopCharm}</DesktopHero>}
      </CharmProductShell>
    </CharmProductProvider>
  )
}
