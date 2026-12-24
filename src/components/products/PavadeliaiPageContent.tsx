'use client'

import { LandingNav } from '@/components/landing/LandingNav'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { useCartCount } from '@/hooks/useCartCount'
import type { ProductDetail } from '@/lib/catalog'
import { ProductCard } from './ProductCard'
import { useRouter } from 'next/navigation'
import { PageHero } from '@/components/storefront/PageHero'
import { useWindowWidth } from '@/hooks/useWindowWidth'
import { useViewItemList } from '@/hooks/useViewItemList'
import { Accordion } from '@/components/shared/Accordion'
import type { AccordionItem } from '@/components/shared/Accordion'
import { PrimaryButton } from '@/components/shared/PrimaryButton'
import { BodyCopy, DisplayHeading, Eyebrow } from '@/components/storefront/Typography'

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

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'length',
    title: 'Koks pavadėlio ilgis tinka mano šuniui?',
    content:
      'PawsCharm pavadėlis yra vieno ilgio – 1,5 m. Toks ilgis patogus kasdieniams pasivaikščiojimams mieste ir parke. Juostos plotis – 20 mm.',
  },
  {
    id: 'waterproof',
    title: 'Ar pavadėlis atsparus vandeniui?',
    content:
      'Taip. Pavadėlis pagamintas iš BioThane juostos, todėl atlaiko lietų, balas ir purviną žolę — pakanka nuvalyti drėgna šluoste, ir jis vėl atrodo kaip naujas.',
  },
  {
    id: 'color-match',
    title: 'Ar galima derinti pavadėlį su antkakliu pagal spalvą?',
    content:
      'Taip. Pavadėliai gaminami tomis pačiomis spalvomis kaip PawsCharm antkakliai, todėl galite lengvai suderinti visą rinkinį — antkaklį, pavadėlį ir pakabukus.',
  },
  {
    id: 'care',
    title: 'Kaip prižiūrėti BioThane pavadėlį?',
    content:
      'Priežiūra minimali — nuvalykite drėgna šluoste arba nuskalaukite po čiaupu ir leiskite išdžiūti. BioThane nereikia jokios specialios priežiūros ar impregnavimo, priešingai nei odiniams ar nailoniniams pavadėliams.',
  },
]

export function PavadeliaiPageContent ({ leashes }: Props) {
  const router = useRouter()
  const cartCount = useCartCount()
  const width = useWindowWidth() ?? 1200
  const isMobile = width < 768
  useViewItemList('products_leashes', leashes)

  return (
    <>
      <LandingNav topOffset={0} cartCount={cartCount} onCart={() => router.push('/cart')} />

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: isMobile ? '32px 16px' : '64px 48px' }}>
        <PageHero
          tone='hero'
          stacked
          eyebrow='Pavadėlis šuniui'
          title='BioThane pavadėlis šuniui — rankų darbo Vilniuje'
          description='Biotano (BioThane) pavadėlis šuniui nesugeria vandens ir nuvalomas drėgna šluoste. Jis 1,5 m ilgio ir 20 mm pločio, su dviem karabinais ir paminkštinta rankena. Pavadėlį siuvame rankomis Vilniuje iš tos pačios juostos kaip ir antkaklius, tomis pačiomis spalvomis. Nenaudotą galite nemokamai grąžinti per 30 dienų.'
        />

        <div id={GRID_ID} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leashes.map((leash, index) => (
            <ProductCard key={leash.id} product={leash} listName='products_leashes' index={index} />
          ))}
        </div>

        <section className="mt-16 max-w-[720px] md:mt-24">
          <DisplayHeading size="compact" className="mb-6">Pavadėlio matmenys ir detalės</DisplayHeading>
          <dl className="m-0 divide-y divide-bark/10 border-y border-bark/10">
            {LEASH_FACTS.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-6 py-3 font-sans text-[15px]">
                <dt className="text-bark-light">{label}</dt>
                <dd className="m-0 text-right font-medium text-bark">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Material + pairing — real supporting copy for the leash landing page, not just the product grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-2 md:gap-14">
          <div>
            <Eyebrow className="mb-3">Medžiaga</Eyebrow>
            <DisplayHeading size="compact" className="mb-4">Biotano pavadėlis: patvarus kasdieniams pasivaikščiojimams</DisplayHeading>
            <BodyCopy>
              Pavadėlis siuvamas iš biotano (BioThane) juostos — vandeniui atsparios, kvapų nesugeriančios ir lengvai nuvalomos drėgna šluoste po lietaus ar purvino pasivaikščiojimo. Rankena patogi laikyti tiek trumpuose, tiek ilguose pasivaikščiojimuose. Medžiaga atspari UV spinduliams ir sūriam vandeniui, todėl pavadėlis nepraranda formos ir spalvos metų metus. Kraštai nesišerpetoja ir neirsta net intensyviai naudojant kasdien.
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
          <Accordion items={FAQ_ITEMS} />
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
