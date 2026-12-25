import { ChevronRight, Check } from 'lucide-react'
import { usePathname } from 'next/navigation'
import type { ProductDetail } from '@/lib/catalog'
import type { LandingCollar } from '@/lib/db'
import { trackSelectItem } from '@/lib/ga-ecommerce'
import { ProductPrice } from '@/components/storefront/ProductPrice'
import {
  CatalogCard,
  CatalogCardBody,
  CatalogCardFooter,
  CatalogCardLink,
  CatalogCardMedia,
  CatalogCardTitle,
} from '@/components/storefront/CatalogCard'
import ltMessages from '@/messages/lt.json'
import enMessages from '@/messages/en.json'
import { localizeHref } from '@/lib/locale-path'
import { stripCharmSize } from '@/lib/shopify'
import { FREE_CHARMS } from '@/components/products/pdpConstants'

type ProductCardProduct = LandingCollar | ProductDetail

// ProductCard is rendered both under the migrated `[locale]` routes (with a
// NextIntlClientProvider ancestor) and from PavadeliaiPageContent on the
// non-migrated `/pavadeliai` route (no provider). Calling next-intl's
// useTranslations() here would throw on `/pavadeliai`, so resolve copy from
// the raw message JSON keyed off the URL's locale prefix instead — same
// pattern as CartDrawer.
const PRODUCT_CARD_STRINGS = { lt: ltMessages.products.card, en: enMessages.products.card }

function isProductDetail (product: ProductCardProduct): product is ProductDetail {
  return 'slug' in product
}

interface ProductCardProps {
  product: ProductCardProduct
  href?: string
  /** GA4 list this card is rendered in — enables `select_item` on click. */
  listName?: string
  /** Position of the card within that list. */
  index?: number
  /** Rendered width of the picture, for lists narrower than the default one-to-three-column grid. */
  imageSizes?: string
}

export function ProductCard ({ product, href: hrefProp, listName, index = 0, imageSizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px' }: ProductCardProps) {
  const pathname = usePathname()
  const locale = pathname?.split('/').filter(Boolean)[0] === 'en' ? 'en' : 'lt'
  const t = PRODUCT_CARD_STRINGS[locale]
  const isDetail = isProductDetail(product)
  // ProductCard can't use next-intl's <Link> (no NextIntlClientProvider on
  // /pavadeliai — see note above), so prefix the href with the locale we
  // already resolved from the path, mirroring what next-intl's Link would do
  // automatically. Without this, every product card on /en linked back to
  // the bare (Lithuanian) product path.
  const href = localizeHref(hrefProp ?? `/products/${product.slug}`, locale)
  const background = isDetail ? product.tintColor : product.bg
  const price = product.price
  const originalPrice = product.originalPrice
  const productType = isDetail ? product.productType : 'collar'
  // The charm card stands for both sizes, so its name leaves the size out.
  const title = productType === 'charm' ? stripCharmSize(product.name) : product.name
  const soldOut = isDetail && !product.availableForSale
  // Free charms come with collars only, never with a leash or a charm.
  const charmsIncluded = productType === 'collar' ? t.charmsIncluded.replace('{count}', String(FREE_CHARMS)) : null

  return (
    <CatalogCardLink
      href={href}
      className='h-full rounded-[24px] bg-white p-3'
      onClick={listName ? () => trackSelectItem(listName, product, index) : undefined}
    >
      <CatalogCard className='gap-4'>
        <CatalogCardMedia
          alt={title}
          background={background}
          image={product.image}
          images={isDetail ? product.images : undefined}
          sizes={imageSizes}
          className='rounded-[12px]'
        >
          {soldOut && (
            <span className='absolute left-3 top-3 rounded-full bg-bark px-3 py-1.5 font-sans text-xs font-medium leading-none text-cream'>
              {t.soldOut}
            </span>
          )}
        </CatalogCardMedia>
        {/* Name and price come first so they line up across cards, whatever the number of facts below. */}
        <CatalogCardBody className='gap-3 px-1 pb-1 pt-0'>
          <div className='flex flex-col gap-1'>
            <CatalogCardTitle className='mb-0 line-clamp-2 text-base font-semibold leading-snug tracking-tight md:text-lg'>
              {title}
            </CatalogCardTitle>
            <CatalogCardFooter>
              <ProductPrice currentPrice={price} originalPrice={originalPrice} currentPriceClassName='text-lg' originalPriceClassName='text-sm' />
              <span className='btn-press flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-bark transition-colors duration-150 ease-out group-hover:bg-bark group-hover:text-cream'>
                <ChevronRight className='size-4' aria-hidden='true' />
              </span>
            </CatalogCardFooter>
          </div>
          <ul className='m-0 flex list-none flex-col gap-1.5 border-t border-border p-0 pt-3'>
            {charmsIncluded && (
              <li className='flex items-start gap-2 font-sans text-sm font-medium leading-snug text-interactive-text'>
                <Check className='mt-0.5 size-3.5 shrink-0' strokeWidth={2.5} aria-hidden='true' />
                {charmsIncluded}
              </li>
            )}
            {t.features[productType].map((feature) => (
              <li key={feature} className='flex items-start gap-2 font-sans text-sm leading-snug text-bark-light'>
                <Check className='mt-0.5 size-3.5 shrink-0 text-interactive-text' strokeWidth={2.5} aria-hidden='true' />
                {feature}
              </li>
            ))}
          </ul>
        </CatalogCardBody>
      </CatalogCard>
    </CatalogCardLink>
  )
}
