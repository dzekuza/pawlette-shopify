'use client'

import { useLocale } from 'next-intl'
import { CollarConfigurator } from '@/components/products/CollarConfigurator'
import { useProductPage } from '@/components/products/ProductPageContext'

/** The collar/leash buy card for the product page: charms only for collars, trust + reviews below the CTA. */
export function CollarBuyPanel() {
  const { state: { configurator }, meta: { product, showCollarCharmPicker } } = useProductPage()
  const { collar } = configurator
  const locale = useLocale()
  // The Shopify title is just "PawsCharm antkaklis"; the main collar page's H1 should carry the
  // keyword searchers use. English already has its own H1 via the locale overlay.
  const isMainCollarPage = product.slug === 'pawcharms-antkaklis'
  // Otherwise the H1 is the page's own (localized) name, so it never changes after hydration. Only a colour
  // page whose shopper picks another colour falls back to the colour-neutral product title.
  const isColourPage = product.slug !== product.parentHandle
  const pickedOtherColour = isColourPage && !!collar && collar.colors[0] !== product.colorLabel
  const pageName = pickedOtherColour ? (collar.parentTitle ?? product.name) : product.name
  const displayName = locale === 'lt' && isMainCollarPage ? 'Šuns antkaklis su vardu' : pageName
  return (
    <CollarConfigurator.Root
      configurator={configurator}
      name={displayName}
      price={collar?.price ?? product.price}
    >
      <CollarConfigurator.Header />
      <CollarConfigurator.Colors />
      <CollarConfigurator.Sizes />
      {showCollarCharmPicker && <CollarConfigurator.Charms />}
      <CollarConfigurator.AddToCart />
      <CollarConfigurator.Videos videos={product.videos ?? []} />
      <CollarConfigurator.Trust />
    </CollarConfigurator.Root>
  )
}
