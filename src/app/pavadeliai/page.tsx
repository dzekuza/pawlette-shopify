import { serializeJsonLd } from '@/lib/json-ld'
import type { Metadata } from 'next'
import { getLeashes } from '@/lib/shopify'
import { buildLeashProduct } from '@/lib/catalog'
import { PavadeliaiPageContent } from '@/components/products/PavadeliaiPageContent'
import { buildBreadcrumbSchema } from '@/lib/guide-schema'
import { LEASH_FAQ_LT } from '@/lib/leash-faq'
import { SITE_URL } from '@/lib/seo'
import type { ProductDetail } from '@/lib/catalog'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'BioThane pavadėlis šuniui – vandeniui atsparus',
  description: 'BioThane pavadėlis šuniui, vandeniui atsparus ir derantis su PawsCharm antkakliais. Lengvai valomas, patvarus, kasdieniams pasivaikščiojimams. Rankų darbas.',
  alternates: { canonical: 'https://pawscharm.com/pavadeliai' },
  keywords: ['pavadėlis šuniui', 'šuns pavadėlis', 'BioThane pavadėlis', 'vandeniui atsparus pavadėlis', 'PawsCharm'],
  openGraph: {
    title: 'BioThane pavadėlis šuniui – vandeniui atsparus | PawsCharm',
    description: 'Vandeniui atsparus BioThane pavadėlis šuniui, suderintas su PawsCharm antkaklių kolekcija.',
    type: 'website',
    url: 'https://pawscharm.com/pavadeliai',
    siteName: 'PawsCharm',
    images: [{ url: '/og-image.jpg', width: 1920, height: 1080 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BioThane pavadėlis šuniui – vandeniui atsparus | PawsCharm',
    description: 'Lengvai valomas BioThane pavadėlis šuniui kasdieniams pasivaikščiojimams.',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: LEASH_FAQ_LT.map(({ title, content }) => ({
    '@type': 'Question',
    name: title,
    acceptedAnswer: { '@type': 'Answer', text: content },
  })),
}

function buildCollectionSchema (products: ProductDetail[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'BioThane pavadėlis šuniui – vandeniui atsparus',
    url: `${SITE_URL}/pavadeliai`,
    inLanguage: 'lt',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/products/${product.slug}`,
        name: product.name,
      })),
    },
  }
}

export default async function PavadeliaiPage () {
  const leashes = await getLeashes()
  const products = leashes.map((leash) => buildLeashProduct(leash))
  const breadcrumbSchema = buildBreadcrumbSchema('Pavadėliai', '/pavadeliai')
  const collectionSchema = buildCollectionSchema(products)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionSchema) }}
      />
      <PavadeliaiPageContent leashes={products} />
    </>
  )
}
