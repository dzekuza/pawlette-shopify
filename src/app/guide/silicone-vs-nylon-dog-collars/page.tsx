import { serializeJsonLd } from '@/lib/json-ld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { LandingNav } from '@/components/landing/LandingNav';
import { PrimaryButton } from '@/components/shared/PrimaryButton';
import { DisplayHeading } from '@/components/storefront/Typography';

export const metadata: Metadata = {
  title: 'BioThane ar nailonas: koks antkaklis geriau?',
  description: 'BioThane ir nailoninių šunų antkaklių palyginimas pagal atsparumą vandeniui, patvarumą, patogumą, priežiūrą ir personalizavimą. Kuris tinka jūsų šuniui?',
  alternates: { canonical: 'https://pawscharm.com/guide/silicone-vs-nylon-dog-collars' },
  openGraph: {
    title: 'BioThane ar nailoniniai šunų antkakliai: kas geriau? | PawsCharm',
    description: 'Išsamus BioThane ir nailoninių šunų antkaklių palyginimas.',
    type: 'article',
    url: 'https://pawscharm.com/guide/silicone-vs-nylon-dog-collars',
    siteName: 'PawsCharm',
    images: [{ url: '/og-image.jpg', width: 1920, height: 1080 }],
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'BioThane ar nailoniniai šunų antkakliai: kas geriau?',
  description: 'BioThane ir nailoninių šunų antkaklių palyginimas pagal atsparumą vandeniui, patvarumą, patogumą, priežiūrą ir personalizavimą.',
  author: { '@type': 'Organization', name: 'PawsCharm' },
  publisher: {
    '@type': 'Organization',
    name: 'PawsCharm',
    url: 'https://pawscharm.com',
  },
  datePublished: '2026-04-26',
  dateModified: '2026-12-25',
  url: 'https://pawscharm.com/guide/silicone-vs-nylon-dog-collars',
};

const comparisonSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'BioThane ir nailoninių šunų antkaklių palyginimas',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'BioThane šuns antkaklis',
      description: 'Vandeniui atsparus, lengvai valomas antkaklis iš TPU arba PVC dengtos poliesterio juostos',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Nailoninis šuns antkaklis',
      description: 'Lengvas austas nailoninis antkaklis, siūlomas įvairiais raštais',
    },
  ],
};

/** Manufacturer FAQ: source for the coating, care and DEET statements on this page. */
const BIOTHANE_FAQ_URL = 'https://www.biothaneusa.com/about-us/faqs/';

const COMPARISON = [
  {
    criterion: 'Atsparumas vandeniui',
    biothane: '✓ Danga nepraleidžia vandens, todėl juosta nepermirksta.',
    nylon: '✗ Sugeria vandenį. Po maudynių ilgiau lieka drėgnas ir gali imti skleisti kvapą.',
    winner: 'biothane',
  },
  {
    criterion: 'Atsparumas kvapams',
    biothane: '✓ Lygi danga nesugeria vandens, todėl kvapai kaupiasi lėčiau.',
    nylon: '✗ Tarp pluoštų ilgainiui kaupiasi purvas ir kvapai, ypač jei šuo dažnai šlampa.',
    winner: 'biothane',
  },
  {
    criterion: 'Priežiūra',
    biothane: '✓ Pakanka nuvalyti drėgna šluoste arba nuplauti šiltu vandeniu su muilu.',
    nylon: '△ Reikia plauti ir visiškai išdžiovinti, kad neatsirastų nemalonus kvapas.',
    winner: 'biothane',
  },
  {
    criterion: 'Patvarumas',
    biothane: '✓ Tvirtumą suteikia poliesterio pagrindas, danga saugo jį nuo vandens ir purvo. Repelentai su DEET gali palikti dėmių.',
    nylon: '✓ Kokybiškas nailonas taip pat tvirtas, tačiau kraštai ilgainiui gali apšiurti.',
    winner: 'tie',
  },
  {
    criterion: 'Patogumas',
    biothane: '✓ Minkštas ir lankstus. Lygus paviršius mažiau velia kailį aplink kaklą.',
    nylon: '✓ Lengvas ir lankstus. Kai kuriems šunims patinka mažesnis svoris.',
    winner: 'tie',
  },
  {
    criterion: 'Personalizavimas',
    biothane: '✓ Prisegami pakabukai, spalvų pasirinkimas, vardas iš raidžių.',
    nylon: '△ Dažniausiai tik raštai. Personalizavimas ribotas.',
    winner: 'biothane',
  },
  {
    criterion: 'Kaina',
    biothane: '△ Dažniausiai brangesnis: maždaug nuo 16 € iki 45 €.',
    nylon: '✓ Platus pasirinkimas — nuo 5 € iki 30 € ir daugiau.',
    winner: 'nylon',
  },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Pradžia', item: 'https://pawscharm.com' },
    { '@type': 'ListItem', position: 2, name: 'BioThane ar nailoniniai šunų antkakliai', item: 'https://pawscharm.com/guide/silicone-vs-nylon-dog-collars' },
  ],
};

export default function ComparisonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(comparisonSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <div className="bg-cream min-h-dvh">
        <LandingNav topOffset={0} />

        <main className="max-w-[1200px] mx-auto px-6 pb-24">
          <div className="mb-6">
            <Link href="/guide/how-to-measure-dog-collar" className="text-[13px] text-bark-muted no-underline font-semibold tracking-[0.01em]">
              Skaityti dydžių gidą →
            </Link>
          </div>

          <p className="text-[13px] font-medium text-sage tracking-[0.08em] uppercase mb-4 mt-0">Antkaklių gidas</p>

          <DisplayHeading as="h1" size="page" className="mb-5">
            BioThane ar nailoniniai šunų antkakliai: kas geriau?
          </DisplayHeading>

          <p className="text-[17px] text-bark-light leading-[1.7] mb-4">
            Šuniui, kuris dažnai maudosi ar bėgioja per purvą, praktiškesnis biotano antkaklis: jis nesugeria vandens ir nuvalomas drėgna šluoste. Nailonas tinka, jei svarbiau mažesnė kaina, svoris ar raštai. Biotanu lietuviškai vadinama BioThane juosta.
          </p>

          <p className="text-sm text-bark-muted mb-12">
            Atnaujinta: 2026 m. gruodį
          </p>

          {/* Comparison table */}
          <DisplayHeading as="h2" size="compact" className="mb-6">Palyginimas greta</DisplayHeading>

          <div className="rounded-2xl overflow-x-auto border border-bark/10 mb-14">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-bark">
                  <th className="px-2.5 md:px-5 py-[14px] text-left text-xs font-medium text-cream tracking-[0.06em] uppercase w-[22%]">Kriterijus</th>
                  <th className="px-2.5 md:px-5 py-[14px] text-left text-xs font-medium text-sage tracking-[0.06em] uppercase w-[39%]">BioThane</th>
                  <th className="px-2.5 md:px-5 py-[14px] text-left text-xs font-medium text-cream/50 tracking-[0.06em] uppercase w-[39%]">Nailonas</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.criterion} className={i % 2 === 0 ? "bg-white border-t border-bark/[0.06]" : "bg-cream border-t border-bark/[0.06]"}>
                    <td className="px-2.5 md:px-5 py-4 text-[13px] md:text-sm font-semibold text-bark align-top">{row.criterion}</td>
                    <td className={`px-2.5 md:px-5 py-4 text-[13px] md:text-sm text-interactive-text leading-[1.5] align-top ${row.winner === 'biothane' ? 'bg-sage/10' : ''}`}>{row.biothane}</td>
                    <td className={`px-2.5 md:px-5 py-4 text-[13px] md:text-sm text-bark-light leading-[1.5] align-top ${row.winner === 'nylon' ? 'bg-sage/10' : ''}`}>{row.nylon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* BioThane pros/cons */}
          <DisplayHeading as="h2" size="compact" className="mb-5">BioThane antkakliai</DisplayHeading>

          <p className="text-base text-bark-light leading-[1.7] mb-4">
            BioThane antkakliai gaminami iš poliesterio juostos, padengtos TPU arba PVC danga. Poliesteris suteikia tvirtumo, o danga nepraleidžia vandens ir lengvai nusivalo. Gamintojas nurodo, kad medžiagoje nėra latekso, o valyti ją pakanka šiltu vandeniu su muilu (
            <a href={BIOTHANE_FAQ_URL} target="_blank" rel="noopener" className="text-bark underline underline-offset-4">BioThane gamintojo DUK</a>
            ).
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-sage/15 rounded-[14px] py-5 px-[22px]">
              <p className="text-sm font-semibold text-interactive-text mb-3 mt-0">Privalumai</p>
              {['Nesugeria vandens', 'Nuvalomas drėgna šluoste', 'Nereikia ilgai džiovinti po maudynių', 'Be latekso', 'Tinka prisegamiems pakabukams'].map(p => (
                <p key={p} className="text-sm text-interactive-text mb-1.5 leading-[1.5]">✓ {p}</p>
              ))}
            </div>
            <div className="bg-blossom/15 rounded-[14px] py-5 px-[22px]">
              <p className="text-sm font-semibold text-bark mb-3 mt-0">Ribojimai</p>
              {['Didesnė pradinė kaina nei bazinio nailono', 'Mažiau raštų pasirinkimo', 'Rečiau sutinkamas pigesnėse gyvūnų prekių parduotuvėse', 'Repelentai su DEET gali palikti dėmių', 'Kai kurios spalvos gali dažyti kitus paviršius'].map(p => (
                <p key={p} className="text-sm text-bark-light mb-1.5 leading-[1.5]">△ {p}</p>
              ))}
            </div>
          </div>

          {/* Nylon pros/cons */}
          <DisplayHeading as="h2" size="compact" className="mb-5">Nailoniniai antkakliai</DisplayHeading>

          <p className="text-base text-bark-light leading-[1.7] mb-4">
            Nailoniniai antkakliai audžiami iš poliamido pluošto ir yra vieni plačiausiai prieinamų. Kokybė stipriai skiriasi: pigesni gali greitai irti, o sustiprintas nailonas būna labai tvirtas.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-14">
            <div className="bg-sage/15 rounded-[14px] py-5 px-[22px]">
              <p className="text-sm font-semibold text-interactive-text mb-3 mt-0">Privalumai</p>
              {['Platus kainų pasirinkimas, lengva rasti', 'Labai lengvas', 'Didelė raštų ir spaudinių įvairovė', 'Yra itin tvirtų variantų aktyviems šunims'].map(p => (
                <p key={p} className="text-sm text-interactive-text mb-1.5 leading-[1.5]">✓ {p}</p>
              ))}
            </div>
            <div className="bg-blossom/15 rounded-[14px] py-5 px-[22px]">
              <p className="text-sm font-semibold text-bark mb-3 mt-0">Ribojimai</p>
              {['Sugeria vandenį ir lėčiau džiūsta', 'Tarp pluoštų ilgainiui kaupiasi purvas ir kvapai', 'Kraštai gali apšiurti intensyviai naudojant', 'Gali velti ilgesnį kailį'].map(p => (
                <p key={p} className="text-sm text-bark-light mb-1.5 leading-[1.5]">△ {p}</p>
              ))}
            </div>
          </div>

          {/* Verdict */}
          <DisplayHeading as="h2" size="compact" className="mb-4">Ką rinktis?</DisplayHeading>

          <p className="text-base text-bark-light leading-[1.7] mb-4">
            <strong className="text-bark">Rinkitės BioThane, jei:</strong> jūsų šuo dažnai maudosi ar išsipurvina ir norite antkaklio, kurį užtenka nušluostyti.
          </p>

          <p className="text-base text-bark-light leading-[1.7] mb-4">
            <strong className="text-bark">Rinkitės nailoną, jei:</strong> jums svarbus konkretus raštas, turite labai ribotą biudžetą arba jūsų šuo retai sušlampa.
          </p>

          <p className="text-base text-bark-light leading-[1.7] mb-14">
            Jei šuo dažnai šlampa, BioThane paprastai praktiškesnis. Jei sušlampa retai, kokybiškas nailonas tarnaus taip pat gerai. Mūsų pačių gaminamą variantą rasite čia:{' '}
            <Link href="/products/pawcharms-antkaklis" className="text-bark underline underline-offset-4">PawsCharm BioThane antkaklis su vardu</Link>.
          </p>

          {/* Related guide */}
          <div className="border-t border-bark/10 pt-8 mb-14">
            <p className="text-[13px] font-medium text-bark-muted tracking-[0.06em] uppercase mb-3 mt-0">Susijęs gidas</p>
            <Link href="/guide/how-to-measure-dog-collar" className="text-base font-medium text-bark no-underline flex items-center gap-2">
              Kaip išmatuoti šunį antkakliui →
            </Link>
          </div>

          {/* CTA */}
          <div className="p-10 bg-bark rounded-[20px] text-center mb-6">
            <p className="text-[22px] font-medium text-cream mb-2 mt-0 tracking-[-0.01em]">
              Išbandykite BioThane antkaklį
            </p>
            <p className="text-[15px] text-cream/60 mb-7 mt-0">
              Atsparus vandeniui, lengvai valomas ir personalizuojamas pakabukais. Pagamintas rankomis Vilniuje.
            </p>
            <PrimaryButton href="/products/pawcharms-antkaklis" variant="sage" size="lg">
              Peržiūrėti BioThane antkaklį
            </PrimaryButton>
          </div>

        </main>

        <LandingFooter />
      </div>
    </>
  );
}
