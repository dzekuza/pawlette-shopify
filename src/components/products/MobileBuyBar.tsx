'use client'

import type { RefObject } from 'react'
import { useTranslations } from 'next-intl'
import { PrimaryButton } from '@/components/shared/PrimaryButton'
import { ProductPrice } from '@/components/storefront/ProductPrice'
import { PRODUCT_OPTIONS_ID } from '@/components/products/productPageLayout'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { cn } from '@/lib/utils'

interface MobileBuyBarProps {
  /** The page's own add-to-cart button; the bar appears once it has scrolled off the top. */
  ctaRef: RefObject<HTMLElement | null>
  price: string
  originalPrice?: string
  canBuy: boolean
  added: boolean
  /** Button text while something still has to be picked, or the product is sold out. */
  blockedLabel: string
  onBuy: () => void
}

function scrollToOptions() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(PRODUCT_OPTIONS_ID)?.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'smooth' })
}

/** Phone-only floating price + buy card. With options missing, its button leads back to the pickers instead. */
export function MobileBuyBar({ ctaRef, price, originalPrice, canBuy, added, blockedLabel, onBuy }: MobileBuyBarProps) {
  const t = useTranslations('products.pdp')
  const visible = useScrolledPast(ctaRef)
  const buyLabel = added ? t('addedToCart') : t('addToCart')
  return (
    <div
      inert={!visible}
      className={cn(
        // The right side stays free for the chat bubble (56px + 20px inset).
        'fixed bottom-[calc(12px+var(--cookie-banner-height,0px))] left-3 right-[88px] z-[150] flex flex-col gap-2 rounded-3xl border border-border bg-cream p-2.5 shadow-lg transition-[translate,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-[calc(100%+24px)] opacity-0',
      )}
    >
      <ProductPrice currentPrice={price} originalPrice={originalPrice} className="justify-center" currentPriceClassName="text-base" />
      <PrimaryButton variant="sage" size="lg" fullWidth className="px-3 text-sm font-semibold" onClick={canBuy ? onBuy : scrollToOptions}>
        {canBuy ? buyLabel : blockedLabel}
      </PrimaryButton>
    </div>
  )
}
