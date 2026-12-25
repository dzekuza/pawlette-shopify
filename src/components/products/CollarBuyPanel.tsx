'use client'

import { useRef } from 'react'
import { useLocale } from 'next-intl'
import { CollarConfigurator } from '@/components/products/CollarConfigurator'
import { ProductHighlights } from '@/components/products/ProductHighlights'
import { ProductIntro } from '@/components/products/ProductIntro'
import { useProductPage } from '@/components/products/ProductPageContext'
import { PurchaseAssurance } from '@/components/products/PurchaseAssurance'
import { StickyAddToCart } from '@/components/products/configurator/StickyAddToCart'
import { PANEL_REST_CLASS, PRODUCT_OPTIONS_ID } from '@/components/products/productPageLayout'

/** The collar/leash buy card for the product page: charms only for collars, trust + reviews below the CTA. */
export function CollarBuyPanel() {
  const { state: { configurator }, meta: { product, showCollarCharmPicker } } = useProductPage()
  const { collar } = configurator
  const locale = useLocale()
  const ctaRef = useRef<HTMLDivElement>(null)
  // The Shopify title is just "PawsCharm antkaklis"; the main collar page's H1 should carry the
  // keyword searchers use. English already has its own H1 via the locale overlay.
  const isMainCollarPage = product.slug === 'pawcharms-antkaklis'
  // Otherwise the H1 is the page's own (localized) name, so it never changes after hydration. Only a colour
  // page whose shopper picks another colour falls back to the colour-neutral product title.
  const isColourPage = product.slug !== product.parentHandle
  const pickedOtherColour = isColourPage && !!collar && collar.colors[0] !== product.colorLabel
  const pageName = pickedOtherColour ? (collar.parentTitle ?? product.name) : product.name
  const displayName = locale === 'lt' && isMainCollarPage ? 'Šuns antkaklis su vardu' : pageName
  const price = collar?.price ?? product.price
  return (
    <CollarConfigurator.Root
      configurator={configurator}
      name={displayName}
      price={price}
      className="contents md:flex"
    >
      <ProductIntro productType={product.productType} name={displayName} price={price} originalPrice={collar?.originalPrice} />
      <div id={PRODUCT_OPTIONS_ID} className={PANEL_REST_CLASS}>
        <CollarConfigurator.Colors />
        <CollarConfigurator.Sizes />
        {showCollarCharmPicker && <CollarConfigurator.Charms />}
        <ProductHighlights productType={product.productType} />
        <div ref={ctaRef}>
          <CollarConfigurator.AddToCart />
        </div>
        <PurchaseAssurance />
        <CollarConfigurator.Videos videos={product.videos ?? []} />
        <CollarConfigurator.Trust />
      </div>
      <StickyAddToCart ctaRef={ctaRef} />
    </CollarConfigurator.Root>
  )
}
