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
        text: 'Taip. Visi PawsCharm antkakliai pagaminti iš BioThane juostos, todėl puikiai tinka maudynėms, lietui ir purviniems pasivaikščiojimams. Medžiaga nesugeria kvapų ar dėmių.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kaip veikia keičiami pakabukai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kiekvienas pakabukas turi prisegamą jungtį, kuri užsisega ir nusiima maždaug per 5 sekundes. Jokų įrankių ir jokio vargo. Galite laisvai derinti visus 12 dizainų prie bet kurio PawsCharm antkaklio.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kaip pasirinkti tinkamą antkaklio dydį?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Išmatuokite plačiausią šuns kaklo vietą ir patogumui pridėkite 2–3 cm. Antkaklio ilgis: S — 36 cm, M — 44 cm, L — 52 cm. Jei šuo tarp dydžių, rinkitės didesnį.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kaip ant antkaklio atsiranda šuns vardas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Vardą sudėliojate iš prisegamų raidžių pakabukų: telpa iki 6. Pirmi 5 pakabukai įskaičiuoti į antkaklio kainą, šeštas kainuoja 3,99 €. Graviravimo nesiūlome.',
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
        text: 'Taip — visi PawsCharm pakabukai turi universalią prisegamą jungtį, todėl tinka visiems antkaklių dydžiams nuo S iki L.',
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
    {
      '@type': 'Question',
      name: 'Ar siūlote dovanų pakavimą?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Taip. Pasirinkite dovanų pakavimą atsiskaitymo metu, ir užsakymą supakuosime į mūsų firminę dėžutę su juostele bei ranka rašyta kortele.',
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
