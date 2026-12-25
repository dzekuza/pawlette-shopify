'use client'

import { useTranslations } from 'next-intl'
import type { ShopifyCharm } from '@/lib/shopify'
import { ColorOptionCard } from '@/components/products/ColorOptionCard'

interface CharmColorPickerProps {
  color: string
  onColorChange: (c: string) => void
  options: { value: string; label: string; dot: string }[]
  /** Charms of the chosen size; each swatch shows one of them in its colour. */
  charms: ShopifyCharm[]
}

export function CharmColorPicker ({ color, onColorChange, options, charms }: CharmColorPickerProps) {
  const t = useTranslations('products.pdp')
  return (
    <div>
      <p id="charm-colour-label" className="m-0 mb-3 text-sm font-semibold text-bark">{t('colorLabel')}</p>
      <div role="group" aria-labelledby="charm-colour-label" className="flex gap-1.5">
        {options.map(({ value, label, dot }, index) => {
          // A different shape for each colour; the same on server and client, so nothing flickers.
          const shapes = charms.filter((c) => c.category === 'icon' && c.bg === value && c.image)
          return (
            <ColorOptionCard
              key={value}
              name={label}
              image={shapes[index % shapes.length]?.image}
              fallbackColour={dot}
              selected={color === value}
              onSelect={() => onColorChange(value)}
              imageClassName="object-contain p-1"
            />
          )
        })}
      </div>
    </div>
  )
}
