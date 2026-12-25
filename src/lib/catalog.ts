import { fixBrandName, getCollars, getCharms, getLeashes, type ShopifyCharm, type ShopifyCollar, type ShopifyCollarVariant } from '@/lib/shopify'
import { PRODUCT_TRANSLATIONS_EN } from '@/lib/productTranslations'
import { CHARM_HUB_SLUG } from '@/lib/site-config'

export interface ProductDetail {
  slug: string
  id: string
  variantId: string
  productType: 'collar' | 'charm' | 'leash'
  /** Only set for individual charm PDPs — distinguishes named icon/shape charms (unique content)
   * from the ~260 letter×color permutations, which share near-identical boilerplate copy and are
   * noindexed in generateMetadata to avoid a thin/doorway-page pattern. */
  charmCategory?: 'icon' | 'letter'
  name: string
  /** Real Shopify product title, before per-color synthesis (e.g. "Blue Leash"). */
  parentTitle?: string
  parentHandle?: string
  colorLabel?: string
  price: string
  originalPrice?: string
  availableForSale: boolean
  shortDescription: string
  longDescription: string
  image: string
  images: string[]
  badge?: string
  accentColor: string
  tintColor: string
  ctaHref: string
  ctaLabel: string
  compatibilityNote: string
  tags: string[]
  features?: string
  set_includes?: string
  care?: string
  shipping?: string
  charmVariants?: ShopifyCharm[]
  leashVariants?: ShopifyCollarVariant[]
  leashColors?: string[]
  /** Video URLs from the "pawlette.social_video" metafield, managed per-product in Shopify Admin. */
  videos?: string[]
}

function slugifyText (value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[–—]/g, '-')
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function slugFromProductName (name: string) {
  return `collar-${slugifyText(name.replace(/\b(set|Set|rinkinys)\b/g, '').trim())}`
}

export function slugFromCharmId (id: string) {
  // Must stay ASCII — Next's x-next-cache-tags header throws on non-ASCII route
  // segments, crashing the request outright. src/proxy.ts redirects any old
  // diacritics-containing URL to this same normalized form.
  return `charm-${slugifyText(id)}`
}

const CHARM_LETTER_COLOR_LT: Record<string, string> = {
  blue: 'Mėlyna', 'sky blue': 'Šviesiai mėlyna', 'sky-blue': 'Šviesiai mėlyna',
  'dark blue': 'Tamsiai mėlyna', 'dark-blue': 'Tamsiai mėlyna',
  green: 'Žalia', red: 'Rausva', pink: 'Rožinė', yellow: 'Geltona', purple: 'Violetinė',
  mėlyna: 'Mėlyna', melyna: 'Mėlyna', žalia: 'Žalia', zalia: 'Žalia',
  rausva: 'Rausva', rožinė: 'Rožinė', rozine: 'Rožinė', geltona: 'Geltona',
  violetinė: 'Violetinė', violetine: 'Violetinė',
}

// Shopify variant titles for leashes pair a feminine color adjective with an English
// noun (e.g. "Geltona Leash") — translate the noun and re-agree the adjective's gender
// with the masculine "pavadėlis" (leash) so the storefront never shows raw English.
const LEASH_COLOR_FEM_TO_MASC_LT: Record<string, string> = {
  Geltona: 'Geltonas',
  Žalia: 'Žalias',
  Rausva: 'Rausvas',
  Rožinė: 'Rožinis',
  Violetinė: 'Violetinis',
  Mėlyna: 'Mėlynas',
  'Tamsiai mėlyna': 'Tamsiai mėlynas',
}

// Localizes charm/leash display names sourced verbatim from Shopify variant titles
// (e.g. "Letter Z - Blue", "Geltona Leash") so the H1/meta title never leaks English.
function localizeCharmName (title: string): string {
  const letterMatch = title.match(/^(?:Letter|Raid[eė])\s+([A-ZĄČĘĖĮŠŲŪŽ])\s*[–-]\s*([\p{L}\s]+)$/iu)
  if (letterMatch) {
    const letter = letterMatch[1].toUpperCase()
    const colorLt = CHARM_LETTER_COLOR_LT[letterMatch[2].trim().toLowerCase()]
    return colorLt ? `${colorLt} raidė ${letter}` : `Raidė ${letter}`
  }
  return title.replace(/\s+Charm$/i, ' pakabukas')
}

function localizeLeashName (title: string): string {
  const leashMatch = title.match(/^([\p{L}\s]+?)\s+Leash$/iu)
  if (!leashMatch) return title
  const colorWord = leashMatch[1].trim()
  const masculineColor = LEASH_COLOR_FEM_TO_MASC_LT[colorWord] ?? colorWord
  return `${masculineColor} pavadėlis`
}

/**
 * Overlays English copy from PRODUCT_TRANSLATIONS_EN onto a Shopify-sourced
 * ProductDetail when locale === 'en'. Any field missing from the override map
 * (or the whole entry missing) falls back to the Lithuanian Shopify value —
 * never renders undefined. No-op for any other locale.
 */
export function applyLocaleOverlay (rawDetail: ProductDetail, locale: string): ProductDetail {
  const detail: ProductDetail = {
    ...rawDetail,
    name: fixBrandName(rawDetail.name),
    parentTitle: rawDetail.parentTitle ? fixBrandName(rawDetail.parentTitle) : rawDetail.parentTitle,
  }
  if (locale !== 'en') return detail

  const override = PRODUCT_TRANSLATIONS_EN[detail.slug]
  // parentTitle (e.g. "PawsCharm antkaklis" shown as a PDP breadcrumb/subtitle above a
  // specific color variant's name) is looked up separately by parentHandle, since it's
  // keyed in PRODUCT_TRANSLATIONS_EN under the parent/collection slug, not the variant's.
  const parentOverride = detail.parentHandle ? PRODUCT_TRANSLATIONS_EN[detail.parentHandle] : undefined

  if (!override && !parentOverride) return detail

  return {
    ...detail,
    name: override?.name ?? detail.name,
    shortDescription: override?.shortDescription ?? detail.shortDescription,
    longDescription: override?.longDescription ?? detail.longDescription,
    parentTitle: parentOverride?.name ?? detail.parentTitle,
  }
}

function hexToRgba (hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

const CHARM_PRODUCT_GALLERY_FALLBACK = [
  '/A_golden_retriever_sits_contentedly_on_a_grassy_QlXAm7ix.webp',
  '/A_yellow_star-shaped_charm_is_attached_to_a_pink_jWdEg3nN.webp',
  '/In_a_cute_and_playful_style_pastel-colored_dog_plHj2W1q.webp',
  '/A_woman_and_her_golden_retriever_sit_together_on_jKVk75j-.webp',
  '/In_a_gentle_golden-hour_light_a_woman_with_FmObGqWG.webp',
]
const MAX_CHARM_GALLERY_IMAGES = 7

function uniqueStrings (values: string[]) {
  return [...new Set(values.filter(Boolean))]
}

function isNonEmptyString (value: string | undefined): value is string {
  return typeof value === 'string' && value.length > 0
}

function extractPlainText (value?: string) {
  if (!value) return ''

  const walk = (node: unknown): string => {
    if (!node || typeof node !== 'object') return ''
    const candidate = node as { value?: unknown; children?: unknown[] }
    const ownValue = typeof candidate.value === 'string' ? candidate.value : ''
    const childValue = Array.isArray(candidate.children) ? candidate.children.map(walk).join(' ') : ''
    return [ownValue, childValue].filter(Boolean).join(' ').trim()
  }

  try {
    const parsed = JSON.parse(value) as unknown
    const text = walk(parsed).replace(/\s+/g, ' ').trim()
    if (text) return text
  } catch {
    // fall through to raw string cleanup
  }

  return value.replace(/\s+/g, ' ').trim()
}

function normalizeMarketingCopy (value?: string) {
  if (!value) return ''

  return value
    .replace(/\bPawlette\b/gi, 'PawsCharm')
    .replace(/\bantkakli\b/gi, 'antkaklį')
    .replace(/\s+/g, ' ')
    .trim()
}

function getCharmGallery (charm: ShopifyCharm) {
  const productGallery = uniqueStrings([
    charm.productFeaturedImage,
    ...charm.productImages,
  ])

  const filledGallery = uniqueStrings([
    ...productGallery,
    ...CHARM_PRODUCT_GALLERY_FALLBACK,
  ]).slice(0, MAX_CHARM_GALLERY_IMAGES)

  if (filledGallery.length > 0) return filledGallery

  return uniqueStrings([
    charm.image,
    ...CHARM_PRODUCT_GALLERY_FALLBACK,
  ]).slice(0, MAX_CHARM_GALLERY_IMAGES)
}

function buildCharmCollectionProduct (charms: ShopifyCharm[], locale: string = 'lt'): ProductDetail | undefined {
  const first = charms[0]
  const images = first ? getCharmGallery(first) : []

  if (!first) return undefined

  // The collection card should always lead with the main product shot so homepage/shop cards
  // feel like a product, not an individual variant swatch.
  const cardImage = first.productFeaturedImage || images[0] || first.image || ''

  return applyLocaleOverlay({
    slug: CHARM_HUB_SLUG,
    // Analytics item id, kept from the old slug so product history stays in one row.
    id: 'charm-charms',
    variantId: first.variantId,
    productType: 'charm',
    name: first.productTitle,
    price: first.price,
    originalPrice: first.originalPrice,
    availableForSale: charms.some((c) => c.availableForSale),
    shortDescription: normalizeMarketingCopy(first.productDescription),
    longDescription: normalizeMarketingCopy(first.description ?? first.productDescription) || 'Kiekvienas pakabukas užmaunamas ir numaunamas per kelias sekundes.',
    image: cardImage,
    images,
    accentColor: first.bg,
    tintColor: `${first.bg}33`,
    ctaHref: '/products',
    ctaLabel: 'Pridėti konfigūratoriuje',
    compatibilityNote: 'Maži (S) tinka S antkakliui, dideli (M/L) – M ir L antkakliams.',
    tags: ['Pakabukas'],
    charmVariants: charms,
    care: first.care,
    shipping: first.shipping,
    videos: first.socialVideos,
  }, locale)
}

function buildCharmProduct (charm: ShopifyCharm, locale: string = 'lt'): ProductDetail {
  const images = getCharmGallery(charm)
  const shortDescription = normalizeMarketingCopy(extractPlainText(charm.productDescription)) || 'Užmaunamas silikoninis pakabukas PawsCharm antkakliui.'

  return applyLocaleOverlay({
    slug: slugFromCharmId(charm.id),
    id: `charm-${charm.id}`,
    variantId: charm.variantId,
    productType: 'charm',
    charmCategory: charm.category === 'icon' ? 'icon' : 'letter',
    name: localizeCharmName(charm.title),
    price: charm.price,
    originalPrice: charm.originalPrice,
    availableForSale: charm.availableForSale,
    shortDescription,
    longDescription: normalizeMarketingCopy(charm.description) || `${charm.title} užmaunamas ir numaunamas per kelias sekundes. Rinkite mėgstamiausius ir keiskite stilių kasdien be jokių įrankių.`,
    image: images[0] ?? '',
    images,
    accentColor: charm.bg,
    tintColor: `${charm.bg}33`,
    ctaHref: '/products',
    ctaLabel: 'Pridėti konfigūratoriuje',
    compatibilityNote: 'Maži (S) tinka S antkakliui, dideli (M/L) – M ir L antkakliams.',
    tags: ['Pakabukas'],
    features: charm.features,
    care: charm.care,
    shipping: charm.shipping,
    videos: charm.socialVideos,
  }, locale)
}

export function buildCollarProduct (collar: ShopifyCollar, opts?: { useParentMedia?: boolean, slugOverride?: string }, locale: string = 'lt'): ProductDetail {
  const shortDescription = opts?.useParentMedia
    ? (normalizeMarketingCopy(collar.parentDescription) || normalizeMarketingCopy(extractPlainText(collar.description)) || `${collar.parentTitle} — vandeniui atsparus BioThane antkaklis su užmaunamais pakabukais.`)
    : (normalizeMarketingCopy(extractPlainText(collar.description)) || `${collar.title} — vandeniui atsparus BioThane antkaklis su užmaunamais pakabukais.`)
  const image = opts?.useParentMedia ? (collar.parentImage || collar.image) : collar.image
  const name = opts?.useParentMedia ? (collar.parentTitle || collar.title) : collar.title

  return applyLocaleOverlay({
    slug: opts?.slugOverride || collar.handle || slugFromProductName(collar.title),
    id: `collar-${collar.id}`,
    variantId: collar.variantId,
    productType: 'collar',
    name,
    parentTitle: collar.parentTitle,
    parentHandle: collar.nodeHandle,
    colorLabel: collar.colors[0],
    price: collar.price,
    originalPrice: collar.originalPrice,
    availableForSale: collar.availableForSale,
    shortDescription,
    longDescription: normalizeMarketingCopy(opts?.useParentMedia ? collar.parentDescription : collar.description) || `${collar.title} yra vandeniui atsparus BioThane antkaklio rinkinys su penkiais užmaunamais pakabukais. Sukurtas kasdieniam nešiojimui ir lengvam valymui po lietaus, dienų paplūdimyje ar purvinų pasivaikščiojimų.`,
    image,
    images: uniqueStrings([image, ...collar.images]),
    accentColor: collar.color,
    tintColor: hexToRgba(collar.color, 0.15),
    ctaHref: '/products',
    ctaLabel: 'Kurti savo rinkinį',
    compatibilityNote: 'Įeina 5 pakabukai. Bet kada galite juos keisti arba papildyti naujais.',
    tags: collar.tags,
    features: collar.features,
    set_includes: collar.set_includes,
    care: collar.care,
    shipping: collar.shipping,
    videos: collar.socialVideos,
  }, locale)
}

export function buildLeashProduct (leash: ShopifyCollar, opts?: { useParentMedia?: boolean, slugOverride?: string }, locale: string = 'lt'): ProductDetail {
  const shortDescription = opts?.useParentMedia
    ? (normalizeMarketingCopy(leash.parentDescription) || normalizeMarketingCopy(extractPlainText(leash.description)) || `${leash.parentTitle} — vandeniui atsparus BioThane pavadėlis su patogiu rankenos dizainu.`)
    : (normalizeMarketingCopy(extractPlainText(leash.description)) || `${localizeLeashName(leash.title)} — vandeniui atsparus BioThane pavadėlis su patogiu rankenos dizainu.`)
  const image = opts?.useParentMedia ? (leash.parentImage || leash.image) : leash.image
  const name = localizeLeashName(opts?.useParentMedia ? (leash.parentTitle || leash.title) : leash.title)

  return applyLocaleOverlay({
    slug: opts?.slugOverride || leash.handle,
    id: `leash-${leash.id}`,
    variantId: leash.variantId,
    productType: 'leash',
    name,
    parentTitle: leash.parentTitle,
    parentHandle: leash.nodeHandle,
    colorLabel: leash.colors[0],
    price: leash.price,
    originalPrice: leash.originalPrice,
    availableForSale: leash.availableForSale,
    shortDescription,
    longDescription: normalizeMarketingCopy(opts?.useParentMedia ? leash.parentDescription : leash.description) || `${name} yra vandeniui atsparus BioThane pavadėlis, sukurtas kasdieniam naudojimui. Lengvai valomas, patvarus ir stilingas.`,
    image,
    images: uniqueStrings([image, ...leash.images]),
    accentColor: leash.color,
    tintColor: hexToRgba(leash.color, 0.15),
    ctaHref: '/pavadeliai',
    ctaLabel: 'Žiūrėti pavadėlius',
    compatibilityNote: 'Maži (S) tinka S antkakliui, dideli (M/L) – M ir L antkakliams.',
    tags: leash.tags,
    features: leash.features,
    care: leash.care,
    shipping: leash.shipping,
    leashVariants: leash.variants,
    leashColors: leash.colors.length > 0 ? leash.colors : undefined,
    videos: leash.socialVideos,
  }, locale)
}

/** The variant that stands for a whole product: the first one in stock, so one sold-out colour never marks the product sold out. */
function pickRepresentative (variants: ShopifyCollar[]): ShopifyCollar | undefined {
  return variants.find((variant) => variant.availableForSale) ?? variants[0]
}

export function buildGroupedLeashProduct (leashes: ShopifyCollar[], locale: string = 'lt'): ProductDetail {
  const base = pickRepresentative(leashes) ?? leashes[0]
  const allColors = [...new Set(leashes.flatMap(l => l.colors))]
  const allVariants = leashes.flatMap(l => l.variants)
  return {
    ...buildLeashProduct(base, undefined, locale),
    availableForSale: leashes.some((l) => l.availableForSale),
    leashColors: allColors.length > 0 ? allColors : undefined,
    leashVariants: allVariants,
  }
}

// Static fallback catalog for generateStaticParams — populated at runtime via Shopify
export const PRODUCT_CATALOG: ProductDetail[] = []

export function getProductBySlug (slug: string): ProductDetail | undefined {
  return PRODUCT_CATALOG.find((product) => product.slug === slug)
}

export interface ProductSlugEntry {
  slug: string
  updatedAt: string
  /** Set for individual charm PDPs — 'letter' entries are thin, noindexed pages (see
   * ProductDetail.charmCategory) and are excluded from the sitemap. */
  charmCategory?: 'icon' | 'letter'
  /** Set for collar and leash color variants — the parent product page they canonicalize to. */
  parentSlug?: string
}

export async function getAllProductSlugs (): Promise<ProductSlugEntry[]> {
  const [collars, charms, leashes] = await Promise.all([getCollars(), getCharms(), getLeashes()])

  // Preserves the original insertion order (Map.set on an existing key doesn't move it)
  // while keeping each slug's most recently updated timestamp when multiple sources map to it.
  const entries = new Map<string, { updatedAt: string, charmCategory?: 'icon' | 'letter', parentSlug?: string }>()
  const add = (slug: string | undefined, updatedAt: string | undefined, charmCategory?: 'icon' | 'letter', parentSlug?: string) => {
    if (!isNonEmptyString(slug)) return
    const existing = entries.get(slug)
    if (!existing || (updatedAt && new Date(updatedAt) > new Date(existing.updatedAt))) {
      entries.set(slug, { updatedAt: updatedAt || existing?.updatedAt || '', charmCategory: charmCategory ?? existing?.charmCategory, parentSlug: parentSlug ?? existing?.parentSlug })
    }
  }

  collars.forEach((collar) => {
    add(collar.nodeHandle, collar.updatedAt)
    add(collar.handle || slugFromProductName(collar.title), collar.updatedAt, undefined, collar.nodeHandle)
  })

  // The charm hub is a collection-style page spanning every charm product, so its freshness is the most recently updated charm among them.
  const latestCharmUpdate = charms.reduce<string>((latest, charm) => (
    !latest || new Date(charm.updatedAt) > new Date(latest) ? charm.updatedAt : latest
  ), '')
  add(CHARM_HUB_SLUG, latestCharmUpdate)
  charms.forEach((charm) => add(slugFromCharmId(charm.id), charm.updatedAt, charm.category === 'icon' ? 'icon' : 'letter'))

  leashes.forEach((leash) => {
    add(leash.nodeHandle, leash.updatedAt)
    add(leash.handle, leash.updatedAt, undefined, leash.nodeHandle)
  })

  return Array.from(entries.entries()).map(([slug, { updatedAt, charmCategory, parentSlug }]) => ({ slug, updatedAt, charmCategory, parentSlug }))
}

export async function getProductBySlugAsync (slug: string, locale: string = 'lt'): Promise<ProductDetail | undefined> {
  if (slug === CHARM_HUB_SLUG) {
    const charms = await getCharms()
    return buildCharmCollectionProduct(charms, locale)
  }

  if (slug.startsWith('charm-')) {
    const charmHandle = slug.replace(/^charm-/, '')
    const charms = await getCharms()
    const charm = charms.find((c) =>
      c.id === charmHandle || c.handle === charmHandle || slugifyText(c.id) === charmHandle
    )
    if (!charm) return undefined
    return buildCharmProduct(charm, locale)
  }

  const collarHandle = slug.replace(/^collar-/, '')
  const normalize = (s: string) => s.replace(/-collar$/, '')
  const titleToSlug = (t: string) => slugifyText(t.replace(/\b(set|rinkinys)\b/gi, '').trim())
  const collars = await getCollars()
  const collar = collars.find((c) =>
    c.id === collarHandle ||
    c.handle === collarHandle ||
    normalize(c.handle) === normalize(collarHandle) ||
    titleToSlug(c.title) === collarHandle
  )
  if (collar) return buildCollarProduct(collar, undefined, locale)

  // Raw Shopify product handle (e.g. "pawcharms-antkaklis") — use the main product's own image/description, not a color variant's
  const parentCollar = pickRepresentative(collars.filter((c) => c.nodeHandle === collarHandle || c.nodeHandle === slug))
  if (parentCollar) return buildCollarProduct(parentCollar, { useParentMedia: true, slugOverride: parentCollar.nodeHandle || slug }, locale)

  const leashes = await getLeashes()
  const directLeash = leashes.find((l) => l.handle === slug || l.id === slug)
  if (directLeash) return buildLeashProduct(directLeash, undefined, locale)

  const parentLeash = pickRepresentative(leashes.filter((l) => l.nodeHandle === slug))  // parent handle fallback (e.g. "pawlette-leash")
  if (parentLeash) return buildLeashProduct(parentLeash, { useParentMedia: true, slugOverride: parentLeash.nodeHandle || slug }, locale)

  return undefined
}

/** Every collar (or leash) the product page's configurator needs, loaded on the server. Undefined for charm pages. */
export async function getConfiguratorItems (product: ProductDetail): Promise<ShopifyCollar[] | undefined> {
  if (product.productType === 'collar') return getCollars()
  if (product.productType === 'leash') return getLeashes()
  return undefined
}

export async function getRecommendedProductsForProductAsync (product: ProductDetail, limit = 6, locale: string = 'lt'): Promise<ProductDetail[]> {
  const [collars, charms, leashes] = await Promise.all([getCollars(), getCharms(), getLeashes()])
  const recommendations: ProductDetail[] = []
  const seen = new Set<string>([product.slug])

  const addProduct = (nextProduct?: ProductDetail) => {
    if (!nextProduct || seen.has(nextProduct.slug) || recommendations.length >= limit) return
    seen.add(nextProduct.slug)
    recommendations.push(nextProduct)
  }

  if (product.productType === 'collar') {
    addProduct(buildCharmCollectionProduct(charms, locale))

    // Include leash as upsell — grouped so all colors are available in the upsell picker
    if (leashes.length > 0) addProduct(buildGroupedLeashProduct(leashes, locale))

    for (const collar of collars) {
      addProduct(buildCollarProduct(collar, undefined, locale))
    }

    return recommendations
  }

  for (const collar of collars) {
    addProduct(buildCollarProduct(collar, undefined, locale))
  }

  if (product.slug !== CHARM_HUB_SLUG) {
    addProduct(buildCharmCollectionProduct(charms, locale))
  }

  return recommendations
}
