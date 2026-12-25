'use client'

import type { RefObject } from 'react'
import { MobileBuyBar } from '@/components/products/MobileBuyBar'
import { useCollarConfiguratorContext } from '@/components/products/configurator/CollarConfiguratorContext'
import { useBlockedLabel } from '@/components/products/configurator/ConfiguratorSections'

/** The phone buy bar wired to the collar/leash configurator. */
export function StickyAddToCart({ ctaRef }: { ctaRef: RefObject<HTMLElement | null> }) {
  const { state: { configurator: { collar, canAddToCart }, added }, actions: { addToCart }, meta: { price } } = useCollarConfiguratorContext()
  const blockedLabel = useBlockedLabel()
  return (
    <MobileBuyBar
      ctaRef={ctaRef}
      price={price}
      originalPrice={collar?.originalPrice}
      canBuy={canAddToCart}
      added={added}
      blockedLabel={blockedLabel}
      onBuy={addToCart}
    />
  )
}
