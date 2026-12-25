import { stripCharmSize } from '@/lib/shopify'
import { serializeJsonLd } from '@/lib/json-ld'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLocale, getTranslations } from 'next-intl/server'
import { SingleProductPageStandard } from '@/components/products/SingleProductPageStandard'
import { getAllProductSlugs, getConfiguratorItems, getProductBySlugAsync } from '@/lib/catalog'
import {
  buildProductBreadcrumbJsonLd,
  buildProductFaqSchema,
  buildProductJsonLd,
  buildProductSeoDescription,
  buildProductSeoTitle,
  canonicalProductSlug,
} from '@/lib/seo'

export const revalidate = 300

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams () {
  const slugs = await getAllProductSlugs()
  return slugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata ({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const locale = await getLocale()
  const product = await getProductBySlugAsync(slug, locale)

  if (!product) {
    const t = await getTranslations({ locale, namespace: 'products.pdp' })
    return {
      title: t('notFoundTitle')
    }
  }

  const localeCode = locale === 'en' ? 'en' : 'lt'
  const baseTitle = buildProductSeoTitle(product, localeCode)
  // Short titles (parent collar and leash pages, charm hub, letter charms) carry the brand;
  // longer color-variant titles are left alone so they stay within about 60 characters.
  const title = baseTitle.length <= 48 ? `${baseTitle} | PawsCharm` : baseTitle
  const description = buildProductSeoDescription(product, localeCode)
  // "-mazi" (small size) charm pages repeat their base charm's name and copy word for word,
  // so they canonicalize to the base page when it exists instead of competing with it.
  const baseSlug = product.slug.replace(/-mazi$/, '')
  const isSizeTwin = product.productType === 'charm' && baseSlug !== product.slug
  const hubSlug = canonicalProductSlug(product)
  const canonicalSlug = hubSlug !== product.slug
    ? hubSlug
    : isSizeTwin && await getProductBySlugAsync(baseSlug, locale) ? baseSlug : product.slug
  const ltProductUrl = `https://pawscharm.com/products/${canonicalSlug}`
  const enProductUrl = `https://pawscharm.com/en/products/${canonicalSlug}`
  const productUrl = localeCode === 'en' ? enProductUrl : ltProductUrl

  return {
    title,
    description,
    alternates: {
      canonical: productUrl,
      languages: {
        lt: ltProductUrl,
        en: enProductUrl,
        'x-default': ltProductUrl,
      },
    },
    keywords: localeCode === 'en'
      ? [
          product.name,
          product.productType === 'collar' ? 'personalized dog collar' : product.productType === 'leash' ? 'waterproof dog leash' : 'interchangeable dog collar charms',
          product.productType === 'collar' ? 'BioThane dog collar' : product.productType === 'leash' ? 'BioThane dog leash' : 'charms for dog collars',
          product.productType === 'collar' ? 'dog collar with name' : product.productType === 'leash' ? 'dog leash' : 'letter charms for dogs',
          'PawsCharm',
          'Vilnius',
        ]
      : [
          product.name,
          product.productType === 'collar' ? 'personalizuotas šuns antkaklis' : product.productType === 'leash' ? 'vandeniui atsparus pavadėlis šuniui' : 'keičiami pakabukai šunims',
          product.productType === 'collar' ? 'BioThane antkaklis šuniui' : product.productType === 'leash' ? 'BioThane pavadėlis šuniui' : 'pakabukai šunų antkakliams',
          product.productType === 'collar' ? 'biotano antkaklis šuniui' : product.productType === 'leash' ? 'pavadėlis šuniui' : 'raidiniai pakabukai šunims',
          'PawsCharm',
          'Vilnius',
        ],
    openGraph: {
      title: `${baseTitle} | PawsCharm`,
      description,
      type: 'website',
      url: productUrl,
      siteName: 'PawsCharm',
      images: product.image ? [{ url: product.image, alt: product.name }] : undefined
    },
    twitter: {
      card: 'summary_large_image',
      title: `${baseTitle} | PawsCharm`,
      description,
      images: product.image ? [product.image] : undefined,
    }
  }
}

export default async function ProductPage ({ params }: ProductPageProps) {
  const { slug } = await params
  const locale = await getLocale()
  const fetched = await getProductBySlugAsync(slug, locale)

  if (!fetched) notFound()

  const sellsBothSizes = new Set(fetched.charmVariants?.map((c) => c.sizeGroup)).size > 1
  const product = fetched.productType === 'charm' && sellsBothSizes
    ? { ...fetched, name: stripCharmSize(fetched.name) }
    : fetched

  const localeCode = locale === 'en' ? 'en' : 'lt'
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
      <SingleProductPageStandard product={product} initialCollars={initialCollars} />
    </>
  )
}
