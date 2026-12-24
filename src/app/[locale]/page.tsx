import { serializeJsonLd } from '@/lib/json-ld';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { LandingPage } from '@/components/LandingPage';
import { routing } from '@/i18n/routing';
import { getLandingProducts } from '@/lib/db';
import { FREE_SHIPPING_THRESHOLD_TEXT } from '@/lib/site-config';

// Backstop only: the Shopify webhook (/api/shopify/revalidate) refreshes the catalog on demand.
export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const canonical = locale === 'en' ? 'https://pawscharm.com/en' : 'https://pawscharm.com';

  const title = locale === 'en'
    ? 'Personalized Dog Collars with Name & Charms'
    : 'Antkakliai šunims su vardu ir pakabukais';
  const description = locale === 'en'
    ? `Personalized dog collars with your dog's name in letter charms you can swap in 5 seconds. Waterproof, handmade in Vilnius. Free shipping over ${FREE_SHIPPING_THRESHOLD_TEXT}.`
    : `Antkaklis su vardu šuniui — vandeniui atsparus BioThane, vardas iš raidžių pakabukų, keičiamų per 5 s. Rankų darbas Vilniuje. Pristatymas nemokamas nuo ${FREE_SHIPPING_THRESHOLD_TEXT}.`;
  const ogDescription = locale === 'en'
    ? 'Personalized, waterproof dog collars with your dog\'s name in charms you can swap in 5 seconds. Mix colors, letters and shapes.'
    : 'Personalizuoti, vandeniui atsparūs šunų antkakliai su vardu ir per 5 sekundes keičiamais pakabukais. Derinkite spalvas ir sudėliokite vardą iš raidžių.';
  const twitterDescription = locale === 'en'
    ? 'Personalized, waterproof dog collars with your dog\'s name in charms, swappable in 5 seconds. Handmade in Vilnius, Lithuania.'
    : 'Personalizuoti, vandeniui atsparūs šunų antkakliai su vardu, keičiami per 5 sekundes. Pagaminta Vilniuje, Lietuvoje.';

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        lt: 'https://pawscharm.com',
        en: 'https://pawscharm.com/en',
        'x-default': 'https://pawscharm.com',
      },
    },
    keywords: locale === 'en'
      ? ['dog collar with name', 'personalized dog collar', 'custom dog collar with name tag', 'dog collars', 'dog collar with charms', 'BioThane dog collar', 'PawsCharm']
      : ['šuns antkaklis', 'šunų antkakliai su vardu', 'personalizuotas šuns antkaklis su vardu', 'šunų antkakliai', 'šuns antkaklis su pakabukais', 'BioThane antkaklis šuniui', 'PawsCharm'],
    openGraph: {
      title: `${title} | PawsCharm`,
      description: ogDescription,
      type: 'website',
      url: canonical,
      siteName: 'PawsCharm',
      images: [{ url: '/og-image.jpg', width: 1920, height: 1080 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | PawsCharm`,
      description: twitterDescription,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) notFound();
  const t = await getTranslations('seo.faqSchema');
  const initialProducts = await getLandingProducts(locale).catch(() => []);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: t('waterproof.question'),
        acceptedAnswer: { '@type': 'Answer', text: t('waterproof.answer') },
      },
      {
        '@type': 'Question',
        name: t('charms.question'),
        acceptedAnswer: { '@type': 'Answer', text: t('charms.answer') },
      },
      {
        '@type': 'Question',
        name: t('sizing.question'),
        acceptedAnswer: { '@type': 'Answer', text: t('sizing.answer') },
      },
      {
        '@type': 'Question',
        name: t('nameOnCollar.question'),
        acceptedAnswer: { '@type': 'Answer', text: t('nameOnCollar.answer') },
      },
      {
        '@type': 'Question',
        name: t('manufacturing.question'),
        acceptedAnswer: { '@type': 'Answer', text: t('manufacturing.answer') },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <LandingPage initialProducts={initialProducts} />
    </>
  );
}
