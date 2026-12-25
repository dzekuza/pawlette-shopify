import { serializeJsonLd } from '@/lib/json-ld';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DUK — šunų antkakliai ir pakabukai',
  description: 'Aiškūs atsakymai apie PawsCharm antkaklių dydžius, personalizavimą, pakabukus, pristatymą, apmokėjimą ir grąžinimą. Raskite atsakymą per kelias sekundes.',
  alternates: { canonical: 'https://pawscharm.com/faq' },
  openGraph: {
    title: 'Dažniausiai užduodami klausimai | PawsCharm',
    description: 'Dažniausiai užduodami klausimai apie PawsCharm antkaklius, pakabukus, pristatymą ir grąžinimą.',
    type: 'website',
    url: 'https://pawscharm.com/faq',
    siteName: 'PawsCharm',
    images: [{ url: '/og-image.jpg', width: 1920, height: 1080 }],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Ar PawsCharm antkakliai yra atsparūs vandeniui?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Taip. Visi PawsCharm antkakliai pagaminti iš BioThane juostos, todėl puikiai tinka maudynėms, lietui ir purviniems pasivaikščiojimams. Medžiaga nesugeria vandens, o nuvalyti pakanka drėgnos šluostės.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kaip veikia keičiami pakabukai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Atsekate sagtį ir užmaunate pakabukus ant juostos nuo laisvojo galo. Įrankių nereikia. Galite derinti raides ir keturias figūrėles: letenėlę, širdelę, gėlytę ir žvaigždutę.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kaip pasirinkti tinkamą antkaklio dydį?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Išmatuokite plačiausią šuns kaklo vietą ir patogumui pridėkite 2–3 cm. Antkaklio ilgis: S — 36 cm, M — 44 cm, L — 52 cm. Visų dydžių juosta yra 20 mm pločio, sagtis – nerūdijančio plieno. Jei šuo tarp dydžių, rinkitės didesnį.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kaip ant antkaklio atsiranda šuns vardas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Vardą sudėliojate iš užmaunamų raidžių pakabukų: telpa iki 6. Pirmi 5 pakabukai įskaičiuoti į antkaklio kainą, šeštas kainuoja 3,99 €. Raidės yra nuo A iki Z, be lietuviškų ženklų: įrašius „Žara“, ant antkaklio bus ZARA. Graviravimo nesiūlome.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kur gaminami PawsCharm antkakliai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kiekvienas antkaklis kuriamas ir gaminamas rankomis Vilniuje, Lietuvoje. Esame maža komanda, todėl kiekvienas užsakymas ruošiamas kruopščiai.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kiek patvari BioThane medžiaga?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PawsCharm antkakliai sukurti kasdieniam nešiojimui. Tvirtumą BioThane juostai suteikia poliesterio pagrindas, o danga saugo jį nuo vandens ir purvo. Po pasivaikščiojimo pakanka nuvalyti drėgna šluoste.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ar pakabukai tinka visiems antkaklių dydžiams?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pakabukai yra dviejų dydžių. Maži (S) tinka S antkakliui, o dideli (M/L) – M ir L antkakliams.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kiek laiko trunka pristatymas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standartinis pristatymas Lietuvoje trunka 1–3 darbo dienas. Į ES šalis siuntos paprastai keliauja 3–7 darbo dienas. Užsakymai išsiunčiami per 1–2 darbo dienas.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kokia jūsų grąžinimo politika?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Grąžinimus priimame per 30 dienų nuo pristatymo, jei prekė nenaudota ir originalioje pakuotėje. Tai galioja ir antkakliams su vardu. Grąžinimas nemokamas.',
      },
    },
  ],
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      {children}
    </>
  );
}
