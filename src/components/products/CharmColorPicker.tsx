'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import type { ShopifyCharm } from '@/lib/shopify'
import { cn } from '@/lib/utils'

interface CharmColorPickerProps {
  color: string
  onColorChange: (c: string) => void
  options: { value: string; label: string; dot: string }[]
  /** Charms of the chosen size; each swatch shows one of them in its colour. */
  charms: ShopifyCharm[]
}

export function CharmColorPicker ({ color, onColorChange, options, charms }: CharmColorPickerProps) {
  const t = useTranslations('products.pdp')
  const selectedLabel = options.find((option) => option.value === color)?.label
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">{t('colorLabel')}</span>
        {selectedLabel && <span className="text-[13px] text-bark-light">{selectedLabel}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map(({ value, label, dot }, index) => {
          // A different shape for each colour; the same on server and client, so nothing flickers.
          const shapes = charms.filter((c) => c.category === 'icon' && c.bg === value && c.image)
          const image = shapes[index % shapes.length]?.image
          return (
            <button
              key={value}
              type="button"
              onClick={() => onColorChange(value)}
              title={label}
              aria-label={label}
              aria-pressed={color === value}
              className={cn(
                'relative size-14 cursor-pointer overflow-hidden rounded-2xl border-2 bg-surface-2 p-0 transition-[border-color]',
                color === value ? 'border-bark' : 'border-transparent'
              )}
            >
              {image
                ? <Image src={image} alt="" fill sizes="56px" className="scale-150 object-contain" />
                : <span className="absolute inset-2 rounded-full" style={{ background: dot }} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
