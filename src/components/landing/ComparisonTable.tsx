'use client'

import Image from 'next/image'
import { Check, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { BodyCopy, DisplayHeading } from '@/components/storefront/Typography'
import { useScrollReveal } from '@/hooks/useScrollReveal'

interface ComparisonRow {
  pawcharms: string
  competitor: string
}

export function ComparisonTable () {
  const t = useTranslations('products.pdp.comparison')
  const rows = t.raw('rows') as ComparisonRow[]
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div data-reveal className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
          <DisplayHeading as="h2" size="section" className="max-w-[12ch] text-bark">
            {t('title')}
          </DisplayHeading>
          <BodyCopy className="max-w-[40ch]">{t('description')}</BodyCopy>
        </div>

        <table className="w-full table-fixed border-separate border-spacing-0 text-left font-sans">
          <thead>
            <tr>
              <th scope="col" className="rounded-t-[24px] bg-sage/20 px-4 py-5 md:px-7">
                <Image src="/pawcharms.svg" alt={t('brandLabel')} width={84} height={42} className="block h-9 w-auto" />
              </th>
              <th scope="col" className="px-4 py-5 font-display text-xl font-normal text-bark-muted md:px-7">
                {t('competitorLabel')}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.pawcharms} data-reveal className="group">
                <td className="border-t border-bark/10 bg-sage/20 px-3 py-5 align-top text-sm font-semibold text-bark group-last:rounded-b-[24px] md:px-7 md:text-base">
                  <span className="flex items-start gap-2 break-words hyphens-auto md:gap-3">
                    <Check aria-hidden="true" strokeWidth={3} className="mt-1 size-4 shrink-0 text-interactive-text" />
                    {row.pawcharms}
                  </span>
                </td>
                <td className="border-t border-bark/10 px-3 py-5 align-top text-sm text-bark-muted md:px-7 md:text-base">
                  <span className="flex items-start gap-2 break-words hyphens-auto md:gap-3">
                    <X aria-hidden="true" className="mt-1 size-4 shrink-0" />
                    {row.competitor}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
