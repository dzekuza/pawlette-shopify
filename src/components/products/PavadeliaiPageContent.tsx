'use client'

import { LandingNav } from '@/components/landing/LandingNav'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { useCartCount } from '@/hooks/useCartCount'
import type { ProductDetail } from '@/lib/catalog'
import { ProductCard } from './ProductCard'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PageHero } from '@/components/storefront/PageHero'
import { useWindowWidth } from '@/hooks/useWindowWidth'
import { useViewItemList } from '@/hooks/useViewItemList'
import { Accordion } from '@/components/shared/Accordion'
import { PrimaryButton } from '@/components/shared/PrimaryButton'
import { BodyCopy, DisplayHeading, Eyebrow } from '@/components/storefront/Typography'
import { LEASH_FAQ_LT } from '@/lib/leash-faq'
import { FREE_SHIPPING_THRESHOLD_TEXT, SHIPPING_COST } from '@/lib/site-config'

interface Props {
  leashes: ProductDetail[]
}

const GRID_ID = 'pavadeliu-rinkinys'

const LEASH_FACTS = [
  { label: 'Ilgis', value: '1,5 m' },
  { label: 'Plotis', value: '20 mm' },
  { label: 'Tvirtinimas', value: 'Du karabinai' },
  { label: 'Rankena', value: 'Paminkštinta' },
  { label: 'Medžiaga', value: 'Biotanas (BioThane)' },
  { label: 'Pagaminta', value: 'Rankomis Vilniuje' },
] as const

/** Parent product page, used when Shopify returns no leashes. */
const LEASH_PRODUCT_SLUG = 'pawcharms-pavadelis'

const formatEuro = (value: number) => `${value.toFixed(2).replace('.', ',')} €`

/** Price, colours and delivery come from Shopify and site-config, so they never drift from the shop. */
function buildShopFacts (leashes: ProductDetail[]) {
  const colours = leashes
    .filter((leash) => leash.colorLabel)
    .map((leash) => leash.availableForSale ? leash.colorLabel : `${leash.colorLabel} (išparduota)`)
    .join(', ')
  return [
    ...(leashes[0] ? [{ label: 'Kaina', value: leashes[0].price }] : []),
    ...(colours ? [{ label: 'Spalvos', value: colours }] : []),
    { label: 'Pristatymas Lietuvoje', value: `1–3 darbo dienos, ${formatEuro(SHIPPING_COST)}, nuo ${FREE_SHIPPING_THRESHOLD_TEXT} nemokamai` },
    { label: 'Pristatymas ES', value: '3–7 darbo dienos' },
    { label: 'Grąžinimas', value: 'Nemokamas per 30 dienų, jei nenaudotas' },
  ]
}

export function PavadeliaiPageContent ({ leashes }: Props) {
  const router = useRouter()
  const cartCount = useCartCount()
  const width = useWindowWidth() ?? 1200
  const isMobile = width < 768
  useViewItemList('products_leashes', leashes)
  const price = leashes[0]?.price
  const productHref = `/products/${leashes[0]?.parentHandle ?? LEASH_PRODUCT_SLUG}`
  const facts = [...LEASH_FACTS, ...buildShopFacts(leashes)]

  return (
    <>
      <LandingNav topOffset={0} cartCount={cartCount} onCart={() => router.push('/cart')} />

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: isMobile ? '32px 16px' : '64px 48px' }}>
        <PageHero
          tone='hero'
          stacked
          eyebrow='Pavadėlis šuniui'
          title='BioThane pavadėlis šuniui — rankų darbo Vilniuje'
          description={`Biotano (BioThane) pavadėlis šuniui ${price ? `kainuoja ${price}, ` : ''}yra 1,5 m ilgio ir 20 mm pločio, su dviem karabinais ir paminkštinta rankena. Jis nesugeria vandens ir nuvalomas drėgna šluoste. Pavadėlį siuvame rankomis Vilniuje ir Lietuvoje pristatome per 1–3 darbo dienas.`}
        />

        <div id={GRID_ID} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leashes.map((leash, index) => (
            <ProductCard key={leash.id} product={leash} listName='products_leashes' index={index} />
          ))}
        </div>

        <section className="mt-16 max-w-[720px] md:mt-24">
          <DisplayHeading size="compact" className="mb-6">Pavadėlio matmenys ir detalės</DisplayHeading>
          <dl className="m-0 divide-y divide-bark/10 border-y border-bark/10">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-6 py-3 font-sans text-[15px]">
                <dt className="text-bark-light">{label}</dt>
                <dd className="m-0 text-right font-medium text-bark">{value}</dd>
              </div>
            ))}
          </dl>
          <PrimaryButton href={productHref} size="lg" className="mt-8">
            Peržiūrėti pavadėlio spalvas
          </PrimaryButton>
        </section>

        {/* Material + pairing — real supporting copy for the leash landing page, not just the product grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-2 md:gap-14">
          <div>
            <Eyebrow className="mb-3">Medžiaga</Eyebrow>
            <DisplayHeading size="compact" className="mb-4">Biotano pavadėlis: patvarus kasdieniams pasivaikščiojimams</DisplayHeading>
            <BodyCopy>
              Pavadėlis siuvamas iš biotano (BioThane) juostos: poliesterio audinio, padengto TPU arba PVC. Tvirtumą suteikia poliesteris, o danga nepraleidžia vandens ir purvo, todėl po lietaus ar purvino pasivaikščiojimo pakanka drėgnos šluostės. Paminkštintą rankeną patogu laikyti ir ilgesniuose pasivaikščiojimuose. Kuo ši medžiaga skiriasi nuo nailono, skaitykite{' '}
              <Link href="/guide/silicone-vs-nylon-dog-collars" className="text-bark underline underline-offset-4">BioThane ir nailono palyginime</Link>.
            </BodyCopy>
          </div>
          <div>
            <Eyebrow className="mb-3">Derinys</Eyebrow>
            <DisplayHeading size="compact" className="mb-4">Suderink pavadėlį su antkakliu pagal spalvą</DisplayHeading>
            <BodyCopy>
              PawsCharm pavadėliai gaminami tomis pačiomis spalvomis kaip ir antkakliai, todėl visą rinkinį — antkaklį, pavadėlį ir pakabukus — galite lengvai suderinti pagal savo šuns stilių. Pavadėlį rinkitės atskirai arba kaip dalį pilno rinkinio su antkakliu, kad jūsų šuo turėtų vientisą, tvarkingą išvaizdą kiekvienam pasivaikščiojimui ar nuotykiui.
            </BodyCopy>
          </div>
        </div>

        {/* FAQ — also lets the target keyword phrase appear naturally a second time */}
        <div className="mt-16 max-w-[720px] md:mt-24">
          <DisplayHeading size="compact" className="mb-6">Dažnai užduodami klausimai</DisplayHeading>
          <Accordion items={LEASH_FAQ_LT} />
        </div>
      </main>

      <section className="px-5 py-[60px] text-center bg-bark md:px-10 md:py-[80px]">
        <p className="font-handwriting text-[22px] mb-2 text-sage tracking-[0.01em] md:text-[28px]">
          Sukurta jūsų šuniui
        </p>
        <DisplayHeading as="h2" size="section" className="mb-6 text-cream">
          Pavadėlis šuniui, suderintas su jo antkakliu.
        </DisplayHeading>
        <PrimaryButton href={`#${GRID_ID}`} variant="sage" size="lg">
          Rinktis pavadėlį
        </PrimaryButton>
      </section>

      <LandingFooter />
    </>
  )
}
