import { serializeJsonLd } from '@/lib/json-ld'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLocale } from 'next-intl/server'
import { SingleProductPageSplit } from '@/components/products/SingleProductPageSplit'
import { getConfiguratorItems, getProductBySlugAsync } from '@/lib/catalog'
import {
  buildProductBreadcrumbJsonLd,
  buildProductFaqSchema,
  buildProductJsonLd,
  buildProductSeoDescription,
  buildProductSeoTitle,
} from '@/lib/seo'

export const revalidate = 300

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata ({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const locale = await getLocale()
  const localeCode = locale === 'en' ? 'en' : 'lt'
  const product = await getProductBySlugAsync(slug, locale)

  if (!product) {
    return {
      title: localeCode === 'en' ? 'Product not found' : 'Prekė nerasta'
    }
  }

  const title = buildProductSeoTitle(product, localeCode)
  const description = buildProductSeoDescription(product, localeCode)

  return {
    title,
    description,
    // Comparison variant of the PDP — kept out of the canonical/index graph until promoted.
    robots: { index: false, follow: true },
  }
}

export default async function ProductPageV2 ({ params }: ProductPageProps) {
  const { slug } = await params
  const locale = await getLocale()
  const localeCode = locale === 'en' ? 'en' : 'lt'
  const product = await getProductBySlugAsync(slug, locale)

  if (!product) notFound()

  const productSchema = buildProductJsonLd(product, localeCode)
  const breadcrumbSchema = await buildProductBreadcrumbJsonLd(product, localeCode)
  const faqSchema = await buildProductFaqSchema(product.productType, localeCode)
  const initialCollars = await getConfiguratorItems(product)

  const schemas = (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
    </>
  )

  return (
    <>
      {schemas}
      <SingleProductPageSplit product={product} initialCollars={initialCollars} />
    </>
  )
}
