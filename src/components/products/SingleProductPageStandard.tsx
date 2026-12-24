'use client'

import type { ProductDetail } from '@/lib/catalog'
import type { ShopifyCollar } from '@/lib/shopify'
import { CharmPhotoGrid } from '@/components/products/CharmGalleries'
import { CollarPhotoGrid } from '@/components/products/CollarGalleries'
import { ProductPageBody } from '@/components/products/ProductPageBody'
import { ProductPageProvider } from '@/components/products/ProductPageContext'

/** Standard product page: photo grid on the left, a sticky detail column on the right. */
export function SingleProductPageStandard({ product, initialCollars }: { product: ProductDetail; initialCollars?: ShopifyCollar[] }) {
  return (
    <ProductPageProvider product={product} initialCollars={initialCollars}>
      <ProductPageBody
        desktopCollarGallery={<CollarPhotoGrid />}
        desktopCharmGallery={<CharmPhotoGrid />}
        panelClassName="md:sticky md:top-[88px] md:pb-0"
      />
    </ProductPageProvider>
  )
}
