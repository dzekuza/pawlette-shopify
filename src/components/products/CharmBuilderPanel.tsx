'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { FREE_SHIPPING_COPY } from '@/lib/site-config'
import { REVIEWS } from '@/lib/reviews'
import { TestimonialQuoteCard } from '@/components/storefront/TestimonialCard'
import { CharmDecoratorPanel } from '@/components/products/CharmDecoratorPanel'
import {
  BORDER_COLOR,
  MAX_CHARMS,
  TEXT_PRIMARY,
  TEXT_SECONDARY,
  getPdpTrustPoints,
} from '@/components/products/pdpConstants'
import { CharmColorPicker } from '@/components/products/CharmColorPicker'
import { CharmSizePicker } from '@/components/products/CharmSizePicker'
import { CharmCTA } from '@/components/products/CharmCTA'
import { CharmAccordion } from '@/components/products/CharmAccordion'
import { CharmDecoratorProvider } from '@/components/products/CharmDecoratorContext'
import { useCharmProduct } from '@/components/products/CharmProductContext'
import { MobileBuyBar } from '@/components/products/MobileBuyBar'
import { ProductHighlights } from '@/components/products/ProductHighlights'
import { ProductIntro } from '@/components/products/ProductIntro'
import { useProductPage } from '@/components/products/ProductPageContext'
import { PurchaseAssurance } from '@/components/products/PurchaseAssurance'
import { PANEL_REST_CLASS, PRODUCT_OPTIONS_ID } from '@/components/products/productPageLayout'

/** Shared charm-selection builder used on both the mobile and desktop charm PDP layouts. */
export function CharmBuilderPanel() {
  const { meta: { product, hasCharmVariants } } = useProductPage()
  const {
    state: { selectedCharms, selectedCharmCount, charmName, charmColor, sizeGroup, sizeGroups, colorOptions, added, activeReview, displayName, displayPrice, originalPrice },
    actions: { toggleCharm, reorder, setCharmName, recolourAt, setCharmColor, setSizeGroup, setActiveReview, addToCart },
    meta: { charms, mounted, dndSensors, requestMoreCharms },
  } = useCharmProduct()
  const onActiveReviewChange = setActiveReview
  const t = useTranslations('products.pdp')
  const pdpTrustPoints = getPdpTrustPoints(t)
  const pdpReviews = REVIEWS
  const ctaRef = useRef<HTMLDivElement>(null)
  return (
    <>
      <ProductIntro productType={product.productType} name={displayName} price={displayPrice} originalPrice={originalPrice} note={FREE_SHIPPING_COPY} />
      <div id={PRODUCT_OPTIONS_ID} className={PANEL_REST_CLASS}>
      {hasCharmVariants && (
        <>
          <CharmSizePicker value={sizeGroup} options={sizeGroups} onChange={setSizeGroup} />
          <CharmColorPicker color={charmColor} onColorChange={setCharmColor} options={colorOptions} charms={charms} />
          <CharmDecoratorProvider
            value={{
              state: { selectedCharms, selectedCharmCount, charmName, allCharms: charms, mounted, freeCharmsIncluded: false },
              actions: { setCharmName, recolourAt, toggleCharm, reorder, requestMoreCharms },
              meta: { dndSensors },
            }}
          >
            <CharmDecoratorPanel title={t('decorateCharmTitle')} />
          </CharmDecoratorProvider>
        </>
      )}
      {pdpReviews.length > 0 && (<>
      <div style={{ height: 1, background: 'var(--color-surface-2)' }} />
      {/* Review carousel */}
      <div id="reviews" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', transform: `translateX(-${activeReview * 100}%)`, transition: 'transform 280ms ease' }}>
            {pdpReviews.map((review) => (
              <div key={`${review.author}-${review.quote}`} style={{ minWidth: '100%' }}>
                <TestimonialQuoteCard author={review.author} quote={review.quote} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {pdpReviews.map((review, index) => (
              <button key={review.author} type="button" onClick={() => onActiveReviewChange(() => index)} aria-label={t('reviewNav.showReview', { n: index + 1 })} aria-pressed={activeReview === index} style={{ width: activeReview === index ? 20 : 7, height: 7, borderRadius: 999, border: 'none', padding: 0, cursor: 'pointer', background: activeReview === index ? TEXT_PRIMARY : 'rgba(61,53,48,0.18)', transition: 'width 180ms ease, background 180ms ease' }} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" onClick={() => onActiveReviewChange((c) => (c === 0 ? pdpReviews.length - 1 : c - 1))} aria-label={t('reviewNav.prevReview')} style={{ width: 34, height: 34, borderRadius: '50%', border: `1px solid ${BORDER_COLOR}`, background: 'transparent', color: TEXT_PRIMARY, cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>‹</button>
            <button type="button" onClick={() => onActiveReviewChange((c) => (c + 1) % pdpReviews.length)} aria-label={t('reviewNav.nextReview')} style={{ width: 34, height: 34, borderRadius: '50%', border: `1px solid ${BORDER_COLOR}`, background: 'transparent', color: TEXT_PRIMARY, cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>›</button>
          </div>
        </div>
      </div>
      </>)}
      <ProductHighlights productType={product.productType} />
      <div ref={ctaRef}>
        <CharmCTA added={added} count={selectedCharmCount} onClick={addToCart} />
      </div>
      <PurchaseAssurance />
      {/* Trust strip */}
      <div className="hidden flex-wrap justify-center gap-2 md:flex">
        {pdpTrustPoints.map((point) => (
          <div key={point} className="bg-cream" style={{ padding: '7px 12px', borderRadius: 999, border: `1px solid ${BORDER_COLOR}`, fontSize: 12, fontWeight: 500, color: TEXT_SECONDARY }}>{point}</div>
        ))}
      </div>
      {product.charmVariants && <CharmAccordion product={product} />}
      </div>
      <MobileBuyBar
        ctaRef={ctaRef}
        price={displayPrice}
        originalPrice={originalPrice}
        canBuy={selectedCharmCount > 0}
        added={added}
        blockedLabel={t('chooseUpToCharms', { max: MAX_CHARMS })}
        onBuy={addToCart}
      />
    </>
  )
}
