'use client';

import type { ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Accordion } from '@/components/shared/Accordion';
import type { AccordionItem } from '@/components/shared/Accordion';
import { DisplayHeading } from '@/components/storefront/Typography';
import { PrimaryButton } from '@/components/shared/PrimaryButton';
import { localizeHref } from '@/lib/locale-path';
import { PRODUCT_FAQ, type FaqProductType } from '@/lib/product-faq';

/** The "shop" call-to-action shown under the landing-page FAQ. Pass it to `<FAQ cta={…} />`. */
export function FAQShopCta() {
  const t = useTranslations('landing.faq');
  const locale = useLocale();

  return (
    <PrimaryButton href={localizeHref('/products', locale as 'lt' | 'en')} variant="sage" size="md">
      {t('shopCta')}
    </PrimaryButton>
  );
}

interface FAQProps {
  /** Optional slot rendered below the accordion (e.g. `<FAQShopCta />`). */
  cta?: ReactNode;
  /** Optional slot rendered after the last question. */
  footer?: ReactNode;
  /** Whose questions to show; the landing page uses the collar's. */
  productType?: FaqProductType;
}

export function FAQ({ cta, footer, productType = 'collar' }: FAQProps = {}) {
  const t = useTranslations();
  const { heading, items } = PRODUCT_FAQ[productType];

  const faqs: AccordionItem[] = items.map((key) => ({
    id: key,
    title: t(`${key}.question`),
    content: t(`${key}.answer`),
  }));

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        {/* Heading + CTA stay in view while the answers scroll */}
        <div className="flex flex-col items-center gap-6 text-center lg:sticky lg:items-start lg:text-left lg:top-28 lg:self-start">
          <DisplayHeading as="h2" size="section" className="max-w-[14ch] text-bark">
            {t(heading)}
          </DisplayHeading>
          {cta}
        </div>

        <div className="flex flex-col gap-8">
          <Accordion items={faqs} />
          {footer && <div className="flex justify-center">{footer}</div>}
        </div>
      </div>
    </section>
  );
}
