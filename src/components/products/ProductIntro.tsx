'use client'

import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/badge'
import { ProductPrice, SavingsBadge } from '@/components/storefront/ProductPrice'
import { ReviewStars } from '@/components/storefront/TestimonialCard'
import { BodyCopy, DisplayHeading } from '@/components/storefront/Typography'
import { getReviewSummary } from '@/lib/reviews'
import type { ProductDetail } from '@/lib/catalog'

interface ProductIntroProps {
  productType: ProductDetail['productType']
  name: string
  price: string
  originalPrice?: string
  /** Small line under the price, desktop only. */
  note?: string
}

/**
 * Name and price of the product page. On phones it is a centred block above the gallery (`order-1` in the
 * hero column) with a one-line summary; from md up it is the compact, left-aligned top of the buy panel.
 */
export function ProductIntro({ productType, name, price, originalPrice, note }: ProductIntroProps) {
  const t = useTranslations('products.pdp')
  const reviewSummary = getReviewSummary()
  return (
    <div className="order-1 flex flex-col items-center gap-3 px-5 pt-6 text-center md:order-none md:items-start md:p-0 md:text-left">
      {reviewSummary ? (
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-bark/5 py-1.5 pl-2.5 pr-3 text-bark">
          <ReviewStars rating={reviewSummary.rating} className="gap-[2px]" />
          <span className="text-[13px] font-semibold leading-none">{t('reviewCountLabel', { rating: reviewSummary.rating.toFixed(1), count: reviewSummary.count })}</span>
        </div>
      ) : (
        <span className="rounded-full bg-bark/5 px-3 py-2 text-[13px] font-semibold leading-none text-bark md:hidden">{t('madeInLithuania')}</span>
      )}
      <DisplayHeading as="h1" size="compact" className="m-0 text-balance text-[38px] leading-[1.1] text-bark md:text-[26px] md:leading-[1.2]">{name}</DisplayHeading>
      <BodyCopy className="m-0 max-w-[34ch] text-balance leading-normal md:hidden">{t(`lead.${productType}`)}</BodyCopy>
      <ProductPrice
        currentPrice={price}
        originalPrice={originalPrice}
        note={note}
        size="detail"
        className="items-center justify-center gap-x-3 md:items-baseline md:justify-start md:gap-x-2"
        currentPriceClassName="text-[28px]"
        noteClassName="hidden md:block"
      >
        <span className="flex gap-2 md:hidden">
          <SavingsBadge currentPrice={price} originalPrice={originalPrice} />
          {productType === 'collar' && <Badge variant="sage" className="py-1.5 text-xs normal-case tracking-normal">{t('charmsIncluded')}</Badge>}
        </span>
      </ProductPrice>
    </div>
  )
}
