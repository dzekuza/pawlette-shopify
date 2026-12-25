'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ColorOptionCardProps {
  /** Colour name shown above the picture. */
  name: string
  image?: string
  /** CSS colour shown as a dot when there is no picture. */
  fallbackColour: string
  selected: boolean
  onSelect: () => void
  /** Full accessible name when it says more than `name`, e.g. "Yellow (sold out)". */
  label?: string
  imageClassName?: string
  /** Drawn over the picture, e.g. a sold-out strike. */
  children?: ReactNode
}

/** One colour of a picker: its name above a square product picture. Lay the cards out in a `flex gap-1.5` row. */
export function ColorOptionCard({ name, image, fallbackColour, selected, onSelect, label, imageClassName, children }: ColorOptionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={label}
      aria-pressed={selected}
      className={cn(
        'flex min-w-0 flex-1 basis-0 flex-col gap-1 rounded-2xl border-2 bg-surface-2 p-1 transition-[border-color,scale] duration-200 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage',
        selected ? 'border-bark' : 'border-transparent hover:border-bark/25',
      )}
    >
      {/* Room for two lines, so a long name ("Tamsiai mėlyna") keeps every picture on the same level. */}
      <span className="flex min-h-8 w-full items-center justify-center text-center text-xs font-semibold leading-tight text-bark">{name}</span>
      <span className="relative block aspect-square w-full overflow-hidden rounded-xl bg-cream">
        {image
          ? <Image src={image} alt="" fill sizes="96px" className={cn('object-cover', imageClassName)} />
          : <span aria-hidden="true" className="absolute inset-1/4 rounded-full" style={{ background: fallbackColour }} />}
        {children}
      </span>
    </button>
  )
}
