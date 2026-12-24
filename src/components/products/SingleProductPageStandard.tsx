'use client'

import type { ProductDetail } from '@/lib/catalog'
import type { ShopifyCollar } from '@/lib/shopify'
import { CharmPhotoGrid } from '@/components/products/CharmGalleries'
import { CharmBuilderPanel } from '@/components/products/CharmBuilderPanel'
import { CollarPhotoGrid } from '@/components/products/CollarGalleries'
import { ProductPageBody } from '@/components/products/ProductPageBody'
import { ProductPageProvider } from '@/components/products/ProductPageContext'
import { NAV_H } from '@/components/products/productPageLayout'

/** Standard product page: photo grid on the left, a sticky detail column on the right. */
export function SingleProductPageStandard({ product, initialCollars }: { product: ProductDetail; initialCollars?: ShopifyCollar[] }) {
  return (
    <ProductPageProvider product={product} initialCollars={initialCollars}>
      <ProductPageBody
        desktopCollarGallery={<CollarPhotoGrid />}
        collarPanelClassName="md:sticky md:top-[88px] md:pb-0"
        desktopCharm={
          <>
            <CharmPhotoGrid />
            <div style={{ position: 'sticky', top: NAV_H + 16, alignSelf: 'start', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <CharmBuilderPanel />
            </div>
          </>
        }
      />
    </ProductPageProvider>
  )
}
