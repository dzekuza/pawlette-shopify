'use client'

import type { ProductDetail } from '@/lib/catalog'
import type { ShopifyCollar } from '@/lib/shopify'
import { CharmStage } from '@/components/products/CharmGalleries'
import { CollarStage } from '@/components/products/CollarGalleries'
import { ProductPageBody } from '@/components/products/ProductPageBody'
import { ProductPageProvider } from '@/components/products/ProductPageContext'

/** Split product page: a viewport-height sticky 3D/media stage on the left and an independently scrollable detail panel on the right. */
export function SingleProductPageSplit({ product, initialCollars }: { product: ProductDetail; initialCollars?: ShopifyCollar[] }) {
  return (
    <ProductPageProvider product={product} initialCollars={initialCollars}>
      <ProductPageBody
        desktopCollarGallery={<CollarStage />}
        desktopCharmGallery={<CharmStage />}
        panelClassName="md:sticky md:top-[72px] md:h-[calc(100vh-72px)] md:overflow-y-auto md:pb-6"
      />
    </ProductPageProvider>
  )
}
