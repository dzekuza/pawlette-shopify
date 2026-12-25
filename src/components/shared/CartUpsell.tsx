'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { addLinesToCart, type ShopifyCartLine } from '@/lib/cart';
import { optionLabel } from '@/lib/cart-line-text';
import { localizeHref } from '@/lib/locale-path';
import ltMessages from '@/messages/lt.json';
import enMessages from '@/messages/en.json';

// CartUpsell is rendered inside CartDrawer, which is mounted globally in the
// root layout (src/app/layout.tsx), outside the `[locale]` route segment —
// it has no NextIntlClientProvider ancestor on migrated routes (/, /en,
// /products) OR on non-migrated ones (/faq, /checkout, /account).
// Calling next-intl's useTranslations() here would throw ("No intl context
// found") on every single page load. So instead of the hook, resolve copy
// from a plain object keyed by the URL's locale prefix, mirroring the same
// pattern already used in CartDrawer.tsx.
const CART_UPSELL_STRINGS = { lt: ltMessages.shared.cartUpsell, en: enMessages.shared.cartUpsell };

const LEASH_COLOR_HEX: Record<string, string> = {
  pink: '#F4B5C0',
  purple: '#C3A8D5',
  'dark blue': '#6B9FD4',
  blue: '#B8D8F4',
  yellow: '#F9E4A0',
  sage: '#A8D5A2',
  blossom: '#F4B5C0',
  sky: '#B8D8F4',
  honey: '#F9E4A0',
  melyna: '#B8D8F4',
  'tamsiai melyna': '#6B9FD4',
  rozine: '#F4B5C0',
  geltona: '#F9E4A0',
  violetine: '#C3A8D5',
  mėlyna: '#B8D8F4',
  'tamsiai mėlyna': '#6B9FD4',
  rožinė: '#F4B5C0',
  violetinė: '#C3A8D5',
};

interface UpsellLeashVariant {
  id: string;
  color: string;
  price: string;
  image?: string;
}

interface UpsellProduct {
  slug: string;
  name: string;
  price: string;
  image: string;
  variantId: string;
  productType: 'collar' | 'charm' | 'leash';
  leashColors?: string[];
  leashVariants?: UpsellLeashVariant[];
}

interface CartUpsellProps {
  lines: ShopifyCartLine[];
  /** Called when the shopper follows the offer to a product page, so the drawer can close. */
  onNavigate?: () => void;
}

export function CartUpsell({ lines, onNavigate }: CartUpsellProps) {
  const pathname = usePathname();
  const locale = pathname?.split('/').filter(Boolean)[0] === 'en' ? 'en' : 'lt';
  const t = CART_UPSELL_STRINGS[locale];

  const cartTitles = lines.map((line) => line.merchandise.product.title).join(',');

  const [product, setProduct] = useState<UpsellProduct | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/cart-upsell?titles=${encodeURIComponent(cartTitles)}&locale=${locale}`)
      .then((res) => res.json())
      .then((data: { product: UpsellProduct | null }) => {
        if (cancelled) return;
        setProduct(data.product);
        setSelectedColor(data.product?.leashColors?.[0] ?? '');
      })
      .catch(() => { if (!cancelled) setProduct(null); });
    return () => { cancelled = true; };
  }, [cartTitles, locale]);

  if (!product) return null;

  const variant = product.leashVariants?.find((v) => v.color.toLowerCase() === selectedColor.toLowerCase());
  const variantId = variant?.id ?? product.variantId;
  const price = variant?.price ?? product.price;
  const image = variant?.image ?? product.image;

  async function handleAdd() {
    if (adding || added) return;
    setAdding(true);
    try {
      await addLinesToCart([{ merchandiseId: variantId, quantity: 1 }]);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="mb-4 rounded-2xl border border-bark/8 bg-white p-3">
      <span className="mb-2.5 block text-[12px] font-semibold text-bark">{t.addToOrderLabel}</span>
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-surface-2">
          <Image src={image} alt={product.name} fill className="object-cover" sizes="56px" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-medium text-bark">{product.name}</p>
          <span className="text-[13px] font-bold text-interactive-text">{price}</span>
        </div>
        {product.productType === 'collar' ? (
          // A collar needs a size, so send the shopper to its page instead of adding a size they never picked.
          <Link
            href={localizeHref(`/products/${product.slug}`, locale)}
            onClick={onNavigate}
            aria-label={t.viewAriaLabel.replace('{name}', product.name)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-bark text-cream"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <button
            onClick={handleAdd}
            disabled={adding || added}
            aria-label={t.addAriaLabel.replace('{name}', product.name)}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border-none text-[20px] leading-none text-cream transition-opacity ${
              added ? 'bg-interactive-text' : 'bg-bark'
            } ${adding || added ? 'cursor-default' : 'cursor-pointer'} ${adding ? 'opacity-60' : 'opacity-100'}`}
          >
            {added ? '✓' : '+'}
          </button>
        )}
      </div>

      {product.leashColors && product.leashColors.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {product.leashColors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              title={optionLabel(color, locale)}
              aria-label={optionLabel(color, locale)}
              className={cn(
                'h-4 w-4 cursor-pointer rounded-full border-none p-0 outline-offset-2 transition-transform',
                color === selectedColor ? 'scale-110 outline outline-2 outline-bark' : 'outline outline-1 outline-bark/20',
              )}
              style={{ background: LEASH_COLOR_HEX[color.toLowerCase()] ?? '#ccc' }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
