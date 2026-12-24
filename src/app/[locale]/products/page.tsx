import { serializeJsonLd } from '@/lib/json-ld'
import { getLocale, getTranslations } from 'next-intl/server'
import { ProductsPageContent } from '@/components/products/ProductsPageContent'
import { getLandingProducts } from '@/lib/db'
import { buildOfferPolicies, buildProductSeoDescription, canonicalProductSlug, schemaPrice, SITE_URL } from '@/lib/seo'

export default async function ProductsPage () {
  const locale = await getLocale()
  const products = await getLandingProducts(locale)

  const t = await getTranslations('seo.productListSchema')
  const productsUrl = locale === 'en' ? 'https://pawscharm.com/en/products' : 'https://pawscharm.com/products'

  const tContent = await getTranslations('products.pageContent')
  const faqItems = tContent.raw('faq.items') as Array<{ question: string, answer: string }>
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: tContent('title'),
    description: tContent('description'),
    url: productsUrl,
    inLanguage: locale === 'en' ? 'en' : 'lt',
    isPartOf: { '@type': 'WebSite', name: 'PawsCharm', url: 'https://pawscharm.com' },
  }

  const homeUrl = locale === 'en' ? 'https://pawscharm.com/en' : 'https://pawscharm.com'
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'en' ? 'Home' : 'Pradžia', item: homeUrl },
      { '@type': 'ListItem', position: 2, name: tContent('title'), item: productsUrl },
    ],
  }

  const productListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t('itemListName'),
    url: productsUrl,
    numberOfItems: products.length,
    itemListElement: products.map((product, i) => {
      const url = `${SITE_URL}${locale === 'en' ? '/en' : ''}/products/${canonicalProductSlug(product)}`
      const price = schemaPrice(product)
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: product.name,
          description: buildProductSeoDescription(product, locale === 'en' ? 'en' : 'lt'),
          image: product.image || 'https://pawscharm.com/og-image.jpg',
          brand: { '@type': 'Brand', name: 'PawsCharm' },
          url,
          offers: {
            '@type': 'Offer',
            url,
            price,
            priceCurrency: 'EUR',
            availability: product.availableForSale ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            seller: { '@type': 'Organization', name: 'PawsCharm' },
            ...buildOfferPolicies(price),
          },
        },
      }
    }),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <ProductsPageContent products={products} />
    </>
  )
}
