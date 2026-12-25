'use client'

import { useTranslations } from 'next-intl'
import { PackageCheck, RotateCcw, Truck } from 'lucide-react'
import { PaymentBadges } from '@/components/storefront/PaymentBadges'
import { getPdpTrustPoints } from '@/components/products/pdpConstants'
import { FREE_SHIPPING_THRESHOLD_EURO } from '@/lib/site-config'

/** Phone-only block under the add-to-cart button: payment methods, delivery facts and the returns banner. */
export function PurchaseAssurance() {
  const t = useTranslations('products.pdp')
  const tCommon = useTranslations('common')
  const [delivery] = getPdpTrustPoints(t)
  return (
    <div className="flex flex-col gap-5 md:hidden">
      <PaymentBadges />
      <ul className="m-0 flex list-none flex-col items-center gap-2 p-0 text-[15px] text-bark-light">
        <li className="flex items-center gap-2">
          <Truck className="size-5 text-interactive-text" strokeWidth={1.8} aria-hidden="true" />
          {delivery}
        </li>
        <li className="flex items-center gap-2">
          <PackageCheck className="size-5 text-interactive-text" strokeWidth={1.8} aria-hidden="true" />
          {tCommon('freeShipping', { threshold: FREE_SHIPPING_THRESHOLD_EURO })}
        </li>
      </ul>
      <div className="flex items-center gap-4 rounded-2xl bg-sage px-5 py-4 text-interactive-text">
        <RotateCcw className="size-6 shrink-0" strokeWidth={2} aria-hidden="true" />
        <div>
          <p className="m-0 text-[15px] font-semibold">{t('returns.title')}</p>
          <p className="m-0 text-sm">{t('returns.body')}</p>
        </div>
      </div>
    </div>
  )
}
