'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { PawPrint, Lock, Check } from 'lucide-react';
import { useCartCount } from '@/hooks/useCartCount';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { PrimaryButton } from '@/components/shared/PrimaryButton';
import { fetchCart, removeCartLine, trackCheckoutStart, type ShopifyCart } from '@/lib/cart';
import { trackViewCart, trackRemoveFromCart } from '@/lib/ga-ecommerce';
import { EmptyState } from '@/components/storefront/EmptyState';
import { SurfaceCard } from '@/components/storefront/SurfaceCard';
import { DisplayHeading, Eyebrow } from '@/components/storefront/Typography';
import { PaymentBadges } from '@/components/storefront/PaymentBadges';
import { cartLineOptions, cartLineTitle } from '@/lib/cart-line-text';
import { localizeHref } from '@/lib/locale-path';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '@/lib/site-config';

/** The leash landing page and the size guide exist only in Lithuanian, so English shoppers get the leash product page and no guide link. */
const EMPTY_CART_LINKS = {
  lt: [
    { key: 'charms', href: '/products/pawcharms-pakabuciai' },
    { key: 'leashes', href: '/pavadeliai' },
    { key: 'sizing', href: '/guide/how-to-measure-dog-collar' },
  ],
  en: [
    { key: 'charms', href: '/en/products/pawcharms-pakabuciai' },
    { key: 'leashes', href: '/en/products/pawcharms-pavadelis' },
  ],
} as const;

export default function CartPage() {
  const locale = useLocale() === 'en' ? 'en' : 'lt';
  const t = useTranslations('shared.cartPage');
  const tDrawer = useTranslations('shared.cartDrawer');
  const cartCount = useCartCount();

  const [shopifyCart, setShopifyCart] = useState<ShopifyCart | null>(null);

  useEffect(() => {
    fetchCart().then(cart => {
      if (!cart) return;
      setShopifyCart(cart);
      trackViewCart(cart);
    });
  }, []);

  async function removeItem(lineId: string) {
    if (!shopifyCart) return;
    const removed = shopifyCart.lines.find((line) => line.id === lineId);
    const updated = await removeCartLine(shopifyCart.id, lineId);
    if (removed) trackRemoveFromCart(removed, shopifyCart.cost.totalAmount.currencyCode);
    setShopifyCart(updated);
  }

  const lines = shopifyCart?.lines ?? [];
  const subtotal = lines.reduce(
    (sum, line) => sum + parseFloat(line.cost.totalAmount.amount),
    0
  );
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="min-h-screen font-sans bg-cream">
      <LandingNav topOffset={0} cartCount={cartCount} />

      <main className="pb-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-12">

          {/* Page heading */}
          {lines.length > 0 && (
            <DisplayHeading as='h1' size='section' className='mb-2'>{tDrawer('title')}</DisplayHeading>
          )}

          {lines.length > 0 && (
            <p className="text-[15px] mb-5 text-bark opacity-60">
              {t('itemCount', { count: lines.length })}
            </p>
          )}

          {lines.length === 0 ? (
            /* Empty state */
            <div className="mx-auto max-w-[640px] pt-6 md:pt-8 pb-20">
              <EmptyState
                eyebrow={tDrawer('emptyEyebrow')}
                icon={PawPrint}
                title={tDrawer('emptyTitle')}
                description={tDrawer('emptyDescription')}
                actionHref={localizeHref('/products', locale)}
                actionLabel={tDrawer('emptyActionLabel')}
              />
              <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
                {EMPTY_CART_LINKS[locale].map(({ key, href }) => (
                  <Link key={key} href={href} className='rounded-full bg-bark/5 px-4 py-2 text-sm font-medium text-bark-light no-underline transition-colors hover:bg-bark/10 hover:text-bark'>
                    {t(`links.${key}`)}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            /* Two-column layout */
            <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">

              {/* Left: Items list */}
              <div className="w-full md:flex-[2]">

                {/* Free shipping progress bar */}
                {amountToFreeShipping > 0 && (
                  <SurfaceCard variant='white' padding='compact' className="mb-4 border-bark/10">
                    <p className="text-[14px] font-medium mb-[10px] text-bark">
                      {t.rich('freeShippingRemaining', { amount: amountToFreeShipping.toFixed(2), strong: (chunks) => <strong>{chunks}</strong> })} 🚚
                    </p>
                    <div className="h-2 rounded-full overflow-hidden bg-bark/10">
                      <div
                        className="h-full rounded-full transition-[width] duration-[280ms] ease-out bg-sage"
                        style={{
                          width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                        }}
                      />
                    </div>
                  </SurfaceCard>
                )}

                {amountToFreeShipping === 0 && (
                  <div
                    className="rounded-2xl px-4 py-3 mb-4 flex items-center gap-3 bg-sage/15 border border-sage/50"
                  >
                    <div className="w-8 h-8 rounded-full bg-sage flex items-center justify-center shrink-0 text-[15px]">
                      🎉
                    </div>
                    <div>
                      <p className="m-0 text-[13px] font-bold text-bark">
                        {t('freeShippingTitle')}
                      </p>
                      <p className="text-bark-muted m-0 text-[12px]">
                        {t('freeShippingBody')}
                      </p>
                    </div>
                  </div>
                )}

                {/* Cart lines */}
                <div className="flex flex-col gap-2.5">
                  {lines.map(line => {
                    const lineTotal = parseFloat(line.cost.totalAmount.amount);
                    const options = cartLineOptions(line, locale);
                    const thumb = line.merchandise.image?.url ?? line.merchandise.product.featuredImage?.url;
                    return (
                      <SurfaceCard
                        key={line.id}
                        variant='white'
                        padding='compact'
                        className="relative flex items-center gap-3 border-bark/8 px-3 py-3 md:px-4 md:py-4"
                      >
                        {/* Thumbnail */}
                        <div className="shrink-0 w-[68px] h-[68px] rounded-[12px] overflow-hidden bg-surface-2 flex items-center justify-center">
                          {thumb
                            ? <Image src={thumb} alt="" width={68} height={68} className="w-full h-full object-contain" />
                            : <span className="text-[24px]">🐾</span>
                          }
                        </div>
                        {/* Item details */}
                        <div className="flex-1 min-w-0">
                          <p className="text-base font-semibold mb-1 truncate text-bark">
                            {cartLineTitle(line, locale)}
                          </p>
                          <div className="flex flex-wrap gap-1.5 items-center">
                            <Eyebrow className="text-[11px]">{tDrawer('quantity', { count: line.quantity })}</Eyebrow>
                            {options && (
                              <span className="text-[12px] opacity-50 text-bark">{options}</span>
                            )}
                          </div>
                        </div>

                        {/* Price + remove */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span
                            className="text-base font-medium text-bark"
                          >
                            €{lineTotal.toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeItem(line.id)}
                            aria-label={tDrawer('removeItemAriaLabel')}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[14px] font-bold shrink-0 cursor-pointer border-none bg-bark/8 text-bark transition-[background] duration-150 hover:bg-bark/12"
                          >
                            ×
                          </button>
                        </div>
                      </SurfaceCard>
                    );
                  })}
                </div>

                {/* Continue shopping */}
                <div className="mt-6">
                  <Link
                    href={localizeHref('/products', locale)}
                    className="text-[14px] font-semibold no-underline text-bark opacity-75 inline-flex items-center gap-1.5"
                  >
                    ← {t('continueShopping')}
                  </Link>
                </div>
              </div>

              {/* Right: Order summary */}
              <div className="w-full md:flex-1 md:sticky md:top-[120px]">
                <SurfaceCard variant='white' className="border-bark/10 px-4 pt-4 pb-4">
                  <p className="text-[11px] font-medium mb-4 uppercase tracking-[0.08em] opacity-50 text-bark">
                    {t('summary')}
                  </p>

                  {/* Line items */}
                  <div className="flex flex-col gap-[10px]">
                    <div className="flex justify-between items-center">
                      <span className="text-[15px] text-bark opacity-70">
                        {tDrawer('subtotal')} ({t('itemCount', { count: lines.length })})
                      </span>
                      <span className="text-[15px] font-semibold text-bark">
                        €{subtotal.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[15px] text-bark opacity-70">
                        {tDrawer('shipping')}
                      </span>
                      {shipping === 0 ? (
                        <span className="text-[15px] font-semibold text-interactive-text">
                          {tDrawer('shippingFree')}
                        </span>
                      ) : (
                        <span className="text-[15px] font-semibold text-bark">
                          €{shipping.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Divider */}
                    <div className="h-px my-1 bg-bark/10" />

                    <div className="flex justify-between items-center">
                      <span className="text-[15px] font-bold text-bark">
                        {t('total')}
                      </span>
                      <span
                        className="text-xl font-semibold text-bark"
                      >
                        €{total.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-[12px] text-bark opacity-55 -mt-1">
                      {t('totalNote')}
                    </p>
                  </div>

                  {/* Free shipping progress inside summary on mobile */}
                  {amountToFreeShipping > 0 && (
                    <div className="mt-5 md:hidden">
                      <p className="text-[13px] text-bark opacity-65 mb-2">
                        {t('freeShippingRemainingShort', { amount: amountToFreeShipping.toFixed(2) })}
                      </p>
                      <div className="h-1.5 rounded-full overflow-hidden bg-bark/10">
                        <div
                          className="h-full rounded-full bg-sage"
                          style={{
                            width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="mt-5">
                    <PrimaryButton
                      href={shopifyCart?.checkoutUrl ?? '#'}
                      onClick={() => { if (shopifyCart) trackCheckoutStart(shopifyCart); }}
                      variant="sage"
                      size="lg"
                      fullWidth
                    >
                      {t('checkout')}
                    </PrimaryButton>
                  </div>

                  {/* Trust note */}
                  <p className="text-[13px] text-bark opacity-65 text-center mt-3.5 leading-relaxed inline-flex items-start justify-center gap-1.5 w-full">
                    <Lock size={13} strokeWidth={2} className="shrink-0 mt-[3px]" />
                    <span>{t('trustNote')} 🇱🇹</span>
                  </p>
                  <p className="text-[13px] text-bark opacity-65 text-center mt-1 leading-relaxed inline-flex items-start justify-center gap-1.5 w-full">
                    <Check size={13} strokeWidth={2.5} className="shrink-0 mt-[3px]" />
                    <span>{t('returnsNote')}</span>
                  </p>

                  {/* Payment method badges */}
                  <PaymentBadges className="mt-2.5" />
                </SurfaceCard>
              </div>
            </div>
          )}
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
