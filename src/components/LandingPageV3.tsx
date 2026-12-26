'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Plus, Check, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartCount } from '@/hooks/useCartCount';
import { LandingNav } from '@/components/landing/LandingNav';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { TopBar } from '@/components/landing/TopBar';
import { PrimaryButton } from '@/components/shared/PrimaryButton';
import { DisplayHeading, Eyebrow, BodyCopy } from '@/components/storefront/Typography';
import { CART_DRAWER_OPEN_EVENT } from '@/components/shared/CartDrawer';

const HERO_SCENES = [
  {
    id: 'park',
    label: '01 Parko akimirka',
    badge: 'SCENA 01 // PARKO AKIMIRKA — EDIS & BAZ',
    src: '/hero/park-moment-cover.jpg',
    alt: 'Besijuokianti moteris su dviem šunimis, dėvinčiais PawsCharm antkaklius',
  },
  {
    id: 'beach',
    label: '02 Paplūdimio bangos',
    badge: 'SCENA 02 // PAPLŪDIMIO BANGOS — BAZU',
    src: '/hero-figma/gallery-bazu-beach.png',
    alt: 'Šokoladinis labradoras bėga per jūros bangas su PawsCharm antkakliu',
  },
  {
    id: 'winter',
    label: '03 Žiemos miškas',
    badge: 'SCENA 03 // ŽIEMOS MIŠKAS — SNIEGO TESTAS',
    src: '/hero-figma/gallery-bazu-winter.png',
    alt: 'Šuo sningančiame parke su PawsCharm antkakliu',
  },
  {
    id: 'meadow',
    label: '04 Vasaros pieva',
    badge: 'SCENA 04 // VASAROS PIEVA — BAZ',
    src: '/hero-figma/bento-dog-leash-meadow.jpg',
    alt: 'Juodas kokerspanielis pievoje su mėlynu PawsCharm antkakliu',
  },
] as const;

const HOTSPOTS = [
  {
    x: '34%',
    y: '54%',
    tag: '01 // MEDŽIAGA',
    step: '1 / 3',
    title: '100% Vandeniui atsparus BioThane®',
    desc: 'JAV sukurta medžiaga: nesugeria vandens, purvo ir kvapų. Po maudynių jūroje ar purvino parko — tiesiog nuplaukite vandeniu per 5 sekundes.',
  },
  {
    x: '52%',
    y: '44%',
    tag: '02 // PERSONALIZACIJA',
    step: '2 / 3',
    title: '5 Sekundžių Charm Lock™ Sistema',
    desc: '5 pasirinkti pakabukai (raidės arba simboliai) įskaičiuoti į antkaklio kainą. Norite pakeisti stilių? Užmaukite naują pakabuką be įrankių.',
  },
  {
    x: '66%',
    y: '62%',
    tag: '03 // TVIRTUMAS',
    step: '3 / 3',
    title: 'Matinė lieto metalo furnitūra',
    desc: 'Atlaiko net stipriai tempiančius didelius šunis, nerūdija nuo jūros vandens ir išlaiko minimalistinį dizainą metų metus.',
  },
] as const;

const STUDIO_COLORS = [
  {
    key: 'sky',
    label: 'Sky',
    fullName: 'Dangaus mėlyna (Sky)',
    cssVar: 'var(--color-sky)',
    badgeClass: 'bg-sky',
    dogCutout: '/hero-figma/card-dog-baz.png',
  },
  {
    key: 'sage',
    label: 'Sage',
    fullName: 'Šalavijų žalia (Sage)',
    cssVar: 'var(--color-sage)',
    badgeClass: 'bg-sage',
    dogCutout: '/hero-figma/card-dog-freddie.png',
  },
  {
    key: 'blossom',
    label: 'Pink',
    fullName: 'Žiedų rožinė (Blossom)',
    cssVar: 'var(--color-blossom)',
    badgeClass: 'bg-blossom',
    dogCutout: '/hero-figma/card-dog-baz.png',
  },
  {
    key: 'honey',
    label: 'Honey',
    fullName: 'Medaus geltona (Honey)',
    cssVar: 'var(--color-honey)',
    badgeClass: 'bg-honey',
    dogCutout: '/hero-figma/card-dog-freddie.png',
  },
  {
    key: 'lavender',
    label: 'Lilac',
    fullName: 'Levandų violetinė (Lilac)',
    cssVar: 'var(--color-lavender)',
    badgeClass: 'bg-lavender',
    dogCutout: '/hero-figma/card-dog-baz.png',
  },
] as const;

type StudioColorKey = (typeof STUDIO_COLORS)[number]['key'];

const CHARM_SYMBOLS = [
  { id: 'star', label: 'Žvaigždė', src: '/charm-star.png' },
  { id: 'heart', label: 'Širdelė', src: '/charm-heart.png' },
  { id: 'flower', label: 'Gėlytė', src: '/charm-flower.png' },
  { id: 'paw', label: 'Letenėlė', src: '/charm-paw.png' },
] as const;

type CharmSymbolId = (typeof CHARM_SYMBOLS)[number]['id'];

interface SlotItem {
  type: 'letter' | 'charm';
  value: string;
}

const MOOD_SHOWCASE = [
  {
    code: '01',
    name: 'SKY DEW · MĖLYNA',
    badge: 'POPULIARIAUSIA',
    tag: '01 // SKY DEW RINKINYS',
    desc: 'Švelni dangaus mėlyna spalva išraiškingai kontrastuoja tiek su tamsiu, tiek su šviesiu šuns kailiu. Ypač dera su geltonomis ir kreminėmis raidėmis.',
    photo: '/hero-figma/gallery-bazu-beach.png',
    cutout: '/hero-figma/bento-collar-charm.png',
    cutoutLabel: 'PawsCharm Sky antkaklis',
    kicker: 'MODELIS: BAZU · ŠOKOLADINIS LABRADORAS',
    title: 'Atlaiko bangas, smėlį ir sniegą.',
    presetName: 'BAZU',
    presetColor: 'sky' as StudioColorKey,
    swatchClass: 'bg-sky',
    activeRowClass: 'bg-sky/25',
  },
  {
    code: '02',
    name: 'SAGE MEADOW · ŽALIA',
    badge: 'KLASIKA',
    tag: '02 // SAGE MEADOW RINKINYS',
    desc: 'Firminė PawsCharm šalavijų žalia — natūrali, rami ir elegantiška. Puikiai atrodo miško ir miesto pasivaikščiojimuose.',
    photo: '/A_sage_green_pet_collar_displays_the_name_HARRY_2CvCRWm.webp',
    cutout: '/hero-figma/card-dog-freddie.png',
    cutoutLabel: 'PawsCharm Sage antkaklis',
    kicker: 'MODELIS: HARRY · ŠALAVIJŲ ŽALIA',
    title: 'Subtilus pastelinis stilius kiekvienai dienai.',
    presetName: 'HARRY',
    presetColor: 'sage' as StudioColorKey,
    swatchClass: 'bg-sage',
    activeRowClass: 'bg-sage/25',
  },
  {
    code: '03',
    name: 'BLOSSOM · ROŽINĖ',
    badge: 'NAUJIENA',
    tag: '03 // BLOSSOM PINK RINKINYS',
    desc: 'Švelni žiedų rožinė spalva su matiniu BioThane® paviršiumi. Lengvai nuvaloma ir neblunkanti saulėje.',
    photo: '/hero-figma/hero-dsc01458.jpg',
    cutout: '/collar-pink.png',
    cutoutLabel: 'PawsCharm Blossom antkaklis',
    kicker: 'MODELIS: LUNA · BLOSSOM KOLEKCIJA',
    title: 'Žaismingas charakteris ir 100% tvirtumas.',
    presetName: 'LUNA',
    presetColor: 'blossom' as StudioColorKey,
    swatchClass: 'bg-blossom',
    activeRowClass: 'bg-blossom/25',
  },
  {
    code: '04',
    name: 'HONEY DROP · GELTONA',
    badge: 'RYŠKU',
    tag: '04 // HONEY DROP RINKINYS',
    desc: 'Šilta sviesto geltona spalva — ryškiai matoma net prieblandoje, todėl pasivaikščiojimai tampa dar saugesni.',
    photo: '/hero-figma/bento-dog-leash-meadow.jpg',
    cutout: '/collar-yellow.png',
    cutoutLabel: 'PawsCharm Honey antkaklis',
    kicker: 'MODELIS: BAZ · VASAROS PIEVA',
    title: 'Ryškus akcentas kiekviename žingsnyje.',
    presetName: 'BAZ',
    presetColor: 'honey' as StudioColorKey,
    swatchClass: 'bg-honey',
    activeRowClass: 'bg-honey/35',
  },
] as const;

const LOOKBOOK_ITEMS = [
  {
    tag: '01 // PAPLŪDIMYS',
    title: 'BAZU · Jūros bangos',
    subtitle: 'Sky antkaklis + raidės B·A·Z·U',
    src: '/hero-figma/gallery-bazu-beach.png',
    presetName: 'BAZU',
    presetColor: 'sky' as StudioColorKey,
  },
  {
    tag: '02 // PIEVA',
    title: 'BAZ · Vasaros bėgimas',
    subtitle: 'Sky antkaklis + Honey pavadėlis',
    src: '/hero-figma/bento-dog-leash-meadow.jpg',
    presetName: 'BAZ',
    presetColor: 'honey' as StudioColorKey,
  },
  {
    tag: '03 // MIESTAS',
    title: 'BRUNO · Kavinės rytas',
    subtitle: 'Sage antkaklis + B·R·U·N·O',
    src: '/hero-figma/gallery-golden-leash.png',
    presetName: 'BRUNO',
    presetColor: 'sage' as StudioColorKey,
  },
  {
    tag: '04 // ŽIEMA',
    title: 'LUNA · Sniego parkas',
    subtitle: 'Blossom antkaklis + L·U·N·A',
    src: '/hero-figma/gallery-bazu-winter.png',
    presetName: 'LUNA',
    presetColor: 'blossom' as StudioColorKey,
  },
] as const;

export function LandingPageV3() {
  const cartCount = useCartCount();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const studioSectionRef = useRef<HTMLElement | null>(null);

  const [heroSceneIdx, setHeroSceneIdx] = useState(0);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);

  const [studioColor, setStudioColor] = useState<StudioColorKey>('sky');
  const [studioSize, setStudioSize] = useState('M · 36–44 cm');
  const [nameInput, setNameInput] = useState('BAZU');
  const [slots, setSlots] = useState<SlotItem[]>([
    { type: 'letter', value: 'B' },
    { type: 'letter', value: 'A' },
    { type: 'letter', value: 'Z' },
    { type: 'letter', value: 'U' },
    { type: 'charm', value: 'star' },
  ]);

  const [activeMoodIdx, setActiveMoodIdx] = useState(0);
  const [activeLookbookIdx, setActiveLookbookIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  // Interactive cursor-responsive lattice grid (Artefakt Light Mode)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = heroSectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    const cellSize = 64;
    const fills = [
      'rgba(168,213,162,',
      'rgba(184,216,244,',
      'rgba(244,181,192,',
      'rgba(249,228,160,',
    ];

    const resize = () => {
      const rect = section.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    section.addEventListener('mousemove', onMove);
    section.addEventListener('mouseleave', onLeave);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / cellSize);
      const rows = Math.ceil(canvas.height / cellSize);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellSize;
          const y = r * cellSize;
          const cx = x + cellSize / 2;
          const cy = y + cellSize / 2;
          const dist = Math.hypot(mouseX - cx, mouseY - cy);

          if (dist < 175) {
            const alpha = Math.pow(1 - dist / 175, 1.5) * 0.42;
            ctx.fillStyle = `${fills[(r + c) % fills.length]}${alpha.toFixed(2)})`;
            ctx.fillRect(x, y, cellSize, cellSize);
          }

          ctx.strokeStyle = 'rgba(61, 53, 48, 0.055)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, cellSize, cellSize);
        }
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const currentColorConfig = STUDIO_COLORS.find((c) => c.key === studioColor) ?? STUDIO_COLORS[0];
  const currentScene = HERO_SCENES[heroSceneIdx] ?? HERO_SCENES[0];
  const currentHotspot = HOTSPOTS[activeHotspotIdx] ?? HOTSPOTS[0];
  const currentMood = MOOD_SHOWCASE[activeMoodIdx] ?? MOOD_SHOWCASE[0];

  const extraCharmCount = Math.max(0, slots.length - 5);
  const totalPrice = (32.99 + extraCharmCount * 3.99).toFixed(2);

  function handleNameChange(raw: string) {
    const clean = raw.toUpperCase().replace(/[^A-ZĄČĘĖĮŠŲŪŽ]/g, '').slice(0, 6);
    setNameInput(clean);
    const existingCharms = slots.filter((s) => s.type === 'charm');
    const letterItems: SlotItem[] = clean.split('').map((ch) => ({ type: 'letter', value: ch }));
    setSlots([...letterItems, ...existingCharms].slice(0, 6));
  }

  function handleAddCharm(charmId: CharmSymbolId) {
    setSlots((prev) => {
      const next = prev.length >= 6 ? prev.slice(0, 5) : [...prev];
      return [...next, { type: 'charm', value: charmId }];
    });
  }

  function handleRemoveSlot(idx: number) {
    const next = slots.filter((_, i) => i !== idx);
    setSlots(next);
    setNameInput(next.filter((s) => s.type === 'letter').map((s) => s.value).join(''));
  }

  function applyPreset(name: string, color: StudioColorKey, scroll = false) {
    setStudioColor(color);
    setNameInput(name);
    const letterItems: SlotItem[] = name.split('').map((ch) => ({ type: 'letter', value: ch }));
    const nextSlots: SlotItem[] = [...letterItems, { type: 'charm', value: 'star' }];
    setSlots(nextSlots.slice(0, 6));
    if (scroll) {
      studioSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleAddToCart() {
    setJustAdded(true);
    window.dispatchEvent(new Event(CART_DRAWER_OPEN_EVENT));
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="min-h-screen bg-cream font-sans text-bark">
      <TopBar />
      <LandingNav cartCount={cartCount} />

      <main>
        {/* SECTION 01: ARTEFAKT × BASELINE LIGHT-MODE HERO */}
        <section ref={heroSectionRef} className="relative overflow-hidden border-b border-bark/12">
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

          <div className="relative z-10 mx-auto max-w-[1200px] px-4 pb-12 pt-6 md:px-6 md:pb-16 md:pt-10">
            {/* Architectural Metadata Strip */}
            <div className="mb-8 grid grid-cols-2 rounded-2xl border border-bark/12 bg-cream/85 backdrop-blur-md md:grid-cols-12">
              <div className="col-span-1 flex items-center gap-2 border-r border-bark/12 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-bark-muted md:col-span-4">
                <span className="size-2 rounded-full bg-sage" />
                <span>01 // ARTEFAKT × BASELINE LIGHT</span>
              </div>
              <div className="col-span-1 flex items-center justify-between px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-bark-muted md:col-span-5 md:border-r md:border-bark/12">
                <span>5 SEK. CHARM LOCK™ SISTEMA</span>
                <span className="hidden font-semibold text-interactive-text sm:inline">★ 4.9 / 5</span>
              </div>
              <div className="col-span-2 flex items-center justify-between border-t border-bark/12 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-bark md:col-span-3 md:border-t-0">
                <span>VILNIUS, LT 🇱🇹</span>
                <span>NUO €32.99</span>
              </div>
            </div>

            {/* Monumental Bold Display Headline */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage bg-sage/35 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-interactive-text">
                  <Sparkles className="size-3.5" />
                  Personalizuok per 5 sekundes
                </span>
                <span className="inline-flex items-center rounded-full border border-bark/12 bg-white/80 px-3.5 py-1 text-xs font-medium text-bark-light">
                  5 pakabukai įskaičiuoti į kainą
                </span>
              </div>

              <DisplayHeading
                as="h1"
                size="floatingHero"
                className="font-display text-[clamp(2.7rem,7.8vw,6.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-bark"
              >
                ANTKAKLIS, KURIS{' '}
                <button
                  type="button"
                  onClick={() => applyPreset(nameInput || 'BAZU', studioColor, true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky px-4 py-1 align-middle text-[clamp(1.7rem,4.8vw,4.2rem)] leading-none text-bark transition-transform hover:scale-105 md:px-6 md:py-2"
                >
                  <span>{nameInput || 'BAZU'}</span>
                </button>{' '}
                KALBA UŽ TAVO ŠUNĮ.
              </DisplayHeading>

              <div className="grid grid-cols-1 items-end gap-6 pt-2 lg:grid-cols-12">
                <BodyCopy className="m-0 max-w-[54ch] text-bark-light lg:col-span-6">
                  Vandeniui ir purvui atsparus <strong className="font-semibold text-bark">BioThane®</strong> antkaklis su keičiamomis 3D vardo raidėmis ir pakabukais. Jokių įrankių, jokio kvapo po maudynių, <strong className="font-semibold text-bark">rankų darbas Vilniuje</strong>.
                </BodyCopy>

                {/* Quick Live Name Tester in Hero */}
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:col-span-6 lg:justify-end">
                  <div className="flex flex-1 items-center rounded-full border border-bark/15 bg-white p-1.5 pl-4 shadow-xs sm:max-w-md">
                    <span className="mr-2 shrink-0 text-xs font-semibold uppercase tracking-wider text-bark-muted">
                      ŠUNS VARDAS:
                    </span>
                    <input
                      type="text"
                      maxLength={6}
                      value={nameInput}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="BAZU"
                      aria-label="Įrašykite šuns vardą"
                      className="w-full bg-transparent font-display text-lg font-bold uppercase tracking-wider text-bark outline-none"
                    />
                    <PrimaryButton
                      onClick={() => studioSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                      variant="sage"
                      size="sm"
                      className="shrink-0"
                    >
                      Kurti 3D →
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            </div>

            {/* Big Editorial Photo Stage with Interactive Hotspots */}
            <div className="mt-10 overflow-hidden rounded-[32px] border border-bark/12 bg-surface-2 shadow-lg">
              <div className="relative h-[440px] w-full sm:h-[540px] lg:h-[640px]">
                <Image
                  src={currentScene.src}
                  alt={currentScene.alt}
                  fill
                  priority
                  sizes="(min-width: 1200px) 1200px, 100vw"
                  className="object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bark/75 via-bark/10 to-transparent" />

                {/* Top Bar inside Stage */}
                <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 md:inset-x-6 md:top-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-bark/12 bg-cream/95 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-bark backdrop-blur-md">
                    <span className="size-2 rounded-full bg-interactive-text" />
                    <span>{currentScene.badge}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-bark/12 bg-cream/95 px-3.5 py-1.5 text-xs font-medium text-bark backdrop-blur-md">
                    <span>Spausk ant</span>
                    <span className="inline-flex size-5 items-center justify-center rounded-full bg-sage font-bold text-interactive-text">
                      +
                    </span>
                    <span>taškų ant nuotraukos</span>
                  </div>
                </div>

                {/* Hotspot Pins */}
                {HOTSPOTS.map((spot, idx) => (
                  <button
                    key={spot.tag}
                    type="button"
                    onClick={() => setActiveHotspotIdx(idx)}
                    style={{ left: spot.x, top: spot.y }}
                    aria-label={spot.title}
                    className={cn(
                      'absolute z-20 -ml-5 -mt-5 flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-bark font-bold shadow-lg transition-transform hover:scale-110',
                      activeHotspotIdx === idx ? 'bg-sage text-interactive-text scale-110' : 'bg-cream text-bark',
                    )}
                  >
                    <Plus className="size-5" />
                  </button>
                ))}

                {/* Interactive Hotspot Card */}
                <div className="absolute bottom-20 right-4 z-30 w-[calc(100%-2rem)] rounded-3xl border border-bark/12 bg-cream/95 p-5 shadow-xl backdrop-blur-xl sm:bottom-24 sm:right-6 sm:w-[350px]">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-sage/40 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-interactive-text">
                      {currentHotspot.tag}
                    </span>
                    <span className="text-xs font-medium text-bark-muted">TAŠKAS {currentHotspot.step}</span>
                  </div>
                  <h2 className="m-0 font-display text-xl font-bold text-bark">{currentHotspot.title}</h2>
                  <p className="mb-3 mt-1.5 text-sm leading-relaxed text-bark-light">{currentHotspot.desc}</p>
                  <div className="flex items-center justify-between border-t border-bark/10 pt-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveHotspotIdx((activeHotspotIdx + 1) % HOTSPOTS.length)}
                      className="cursor-pointer text-xs font-semibold text-interactive-text hover:underline"
                    >
                      Kitas privalumas →
                    </button>
                    <button
                      type="button"
                      onClick={() => studioSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                      className="cursor-pointer rounded-full bg-bark px-3 py-1.5 text-xs font-semibold text-cream"
                    >
                      Kurti savo
                    </button>
                  </div>
                </div>

                {/* Scene Switcher Pills at Bottom */}
                <div className="absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 md:inset-x-6 md:bottom-6">
                  <div className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-bark/12 bg-cream/95 p-1.5 backdrop-blur-md">
                    {HERO_SCENES.map((scene, idx) => (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setHeroSceneIdx(idx)}
                        className={cn(
                          'cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                          heroSceneIdx === idx ? 'bg-bark text-cream' : 'text-bark hover:bg-bark/10',
                        )}
                      >
                        {scene.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: BASELINE ARCHITECTURAL METRICS STRIP */}
        <section className="border-b border-bark/12 bg-white">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 lg:grid-cols-4">
            {[
              { code: '01 // GREITIS', stat: '5 SEK.', title: 'Pakabukų keitimas', desc: 'Užmaukite arba numaukite raidę be jokių įrankių.' },
              { code: '02 // ATSPARUMAS', stat: '100%', title: 'Vandeniui ir purvui', desc: 'BioThane® juosta neįgeria drėgmės ir nemalonių kvapų.' },
              { code: '03 // ĮVERTINIMAS', stat: '4.9 ★', title: 'Šeimininkų įvertinimas', desc: 'Patikrinta šimtų šunų Lietuvos parkuose ir pajūryje.' },
              { code: '04 // GARANTIJA', stat: '30 D.', title: 'Grąžinimo garantija', desc: 'Netiko dydis? Pakeisime arba grąžinsime pinigus.' },
            ].map((item, idx) => (
              <div
                key={item.code}
                className={cn(
                  'p-6 transition-colors hover:bg-surface-2/60 md:p-8',
                  idx < 3 && ' lg:border-r lg:border-bark/12',
                  idx % 2 === 0 && 'border-r border-bark/12',
                  idx < 2 && 'border-b border-bark/12 lg:border-b-0',
                )}
              >
                <Eyebrow className="mb-3 uppercase tracking-wider">{item.code}</Eyebrow>
                <div className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-none text-bark">
                  {item.stat}
                </div>
                <div className="mt-3 text-base font-semibold text-bark">{item.title}</div>
                <p className="mt-1 text-sm leading-relaxed text-bark-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: INTERACTIVE 5-SECOND COLLAR STUDIO */}
        <section ref={studioSectionRef} id="customize" className="border-b border-bark/12 bg-cream py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-4 md:px-6">
            <div className="flex flex-col justify-between gap-6 border-b border-bark/12 pb-8 md:flex-row md:items-end">
              <div>
                <Eyebrow className="mb-2 uppercase tracking-wider text-interactive-text">
                  02 // INTERAKTYVI 5 SEKUNDŽIŲ STUDIJA
                </Eyebrow>
                <DisplayHeading as="h2" size="page" className="uppercase text-bark">
                  SUKURK SAVO ŠUNS ANTKAKLĮ
                </DisplayHeading>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['BAZU', 'LUNA', 'ROKIS', 'MOCHI'] as const).map((preset, i) => {
                  const presetColors: StudioColorKey[] = ['sky', 'sage', 'honey', 'blossom'];
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => applyPreset(preset, presetColors[i])}
                      className="cursor-pointer rounded-full border border-bark/12 bg-white px-3.5 py-2 text-xs font-bold text-bark transition-colors hover:bg-surface-2"
                    >
                      ✦ {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left 7 Cols: Live Strap Preview */}
              <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[32px] border border-bark/12 bg-surface-2 p-6 md:p-10 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-bark/12 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-bark">
                    <span className={cn('size-3 rounded-full border border-bark/20', currentColorConfig.badgeClass)} />
                    <span>{currentColorConfig.fullName}</span>
                  </span>
                  <span className="rounded-full bg-sage/35 px-3.5 py-1.5 text-xs font-bold text-interactive-text">
                    {slots.length} / 6 langeliai užpildyti
                  </span>
                </div>

                {/* Interactive Collar Strap Visual */}
                <div className="my-auto py-8">
                  <div
                    className="mx-auto flex h-24 w-full max-w-[560px] items-center justify-between rounded-full border-2 border-bark/20 px-5 shadow-xl transition-colors duration-300 sm:h-28 sm:px-8"
                    style={{ backgroundColor: currentColorConfig.cssVar }}
                  >
                    <div className="h-16 w-5 shrink-0 rounded-xl bg-bark/85 sm:h-20 sm:w-6" />

                    <div className="mx-2 flex flex-1 items-center justify-center gap-2 sm:gap-3">
                      {Array.from({ length: 6 }).map((_, idx) => {
                        const slot = slots[idx];
                        if (!slot) {
                          return (
                            <div
                              key={idx}
                              className="flex h-14 w-10 items-center justify-center rounded-2xl border-2 border-dashed border-bark/25 bg-cream/40 text-xs font-semibold text-bark/50 sm:h-16 sm:w-13"
                            >
                              +{idx + 1}
                            </div>
                          );
                        }
                        const charmObj = CHARM_SYMBOLS.find((c) => c.id === slot.value);
                        return (
                          <button
                            key={`${slot.value}-${idx}`}
                            type="button"
                            onClick={() => handleRemoveSlot(idx)}
                            title="Spausk pašalinti"
                            className="flex h-14 w-10 cursor-pointer items-center justify-center rounded-2xl border border-bark/20 bg-cream shadow-md transition-transform hover:-translate-y-1 sm:h-16 sm:w-13"
                          >
                            {slot.type === 'letter' ? (
                              <span className="font-display text-xl font-bold text-bark sm:text-2xl">{slot.value}</span>
                            ) : charmObj ? (
                              <Image src={charmObj.src} alt={charmObj.label} width={34} height={34} className="object-contain" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    <div className="h-16 w-4 shrink-0 rounded-r-full border-4 border-bark/80 sm:h-20 sm:w-5" />
                  </div>
                  <p className="mt-4 text-center text-xs text-bark-muted">
                    Spausk ant bet kurio langelio ant dirželio, kad jį pašalintum
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bark/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="relative size-12 overflow-hidden rounded-2xl border border-bark/12 bg-white">
                      <Image src={currentColorConfig.dogCutout} alt="Šuo" fill sizes="48px" className="object-contain" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-bark-muted">REKOMENDUOJAMAS DERINYS</div>
                      <div className="text-sm font-semibold text-bark">5 pakabukai įskaičiuoti į kainą</div>
                    </div>
                  </div>
                  <PrimaryButton href="/products/pawcharms-antkaklis" variant="dark" size="sm">
                    Atidaryti 3D produkto puslapį →
                  </PrimaryButton>
                </div>
              </div>

              {/* Right 5 Cols: Controls */}
              <div className="flex flex-col justify-between gap-6 rounded-[32px] border border-bark/12 bg-white p-6 md:p-8 lg:col-span-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-bark-muted">
                    1. PASIRINK BIOTHANE® SPALVĄ
                  </span>
                  <div className="mt-3 grid grid-cols-5 gap-2">
                    {STUDIO_COLORS.map((c) => (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => setStudioColor(c.key)}
                        style={{ backgroundColor: c.cssVar }}
                        className={cn(
                          'flex h-11 cursor-pointer items-center justify-center rounded-2xl text-xs font-bold text-bark transition-transform hover:scale-105',
                          studioColor === c.key ? 'border-2 border-bark shadow-xs' : 'border border-bark/15 opacity-80',
                        )}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-bark/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-bark-muted">
                    2. ĮRAŠYK ŠUNS VARDĄ (IKI 6 RAIDŽIŲ)
                  </span>
                  <input
                    type="text"
                    maxLength={6}
                    value={nameInput}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Pvz. BAZU"
                    className="mt-2.5 h-12 w-full rounded-2xl border border-bark/15 bg-cream px-4 font-display text-lg font-bold uppercase tracking-wider text-bark outline-none focus:border-bark"
                  />
                </div>

                <div className="border-t border-bark/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-bark-muted">
                    3. PRIDĖK 3D SIMBOLIŲ PAKABUKĄ
                  </span>
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {CHARM_SYMBOLS.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleAddCharm(ch.id)}
                        className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border border-bark/12 bg-cream p-2.5 transition-colors hover:bg-surface-2"
                      >
                        <Image src={ch.src} alt={ch.label} width={36} height={36} className="object-contain" />
                        <span className="text-xs font-semibold text-bark">{ch.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-bark/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-bark-muted">
                    4. PASIRINK DYDĮ
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(['S · 28–36 cm', 'M · 36–44 cm', 'L · 44–52 cm'] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setStudioSize(sz)}
                        className={cn(
                          'cursor-pointer rounded-xl py-2.5 text-xs font-bold transition-colors',
                          studioSize === sz
                            ? 'bg-bark text-cream'
                            : 'border border-bark/12 bg-cream text-bark hover:bg-surface-2',
                        )}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-bark/10 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase text-bark-muted">KAINA SU 5 PAKABUKAIS:</span>
                    <span className="font-display text-3xl font-bold text-bark">€{totalPrice}</span>
                  </div>
                  <PrimaryButton onClick={handleAddToCart} variant="sage" size="lg" fullWidth>
                    {justAdded ? (
                      <span className="inline-flex items-center gap-2">
                        <Check className="size-4" /> Pridėta!
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        Pridėti į krepšelį <ArrowRight className="size-4" />
                      </span>
                    )}
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: BIG IMAGE COLOR-MOOD SHOWCASE (ARTEFAKT EDITORIAL SPLIT) */}
        <section className="border-b border-bark/12 bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-4 md:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <Eyebrow className="mb-2 uppercase tracking-wider">03 // SPALVŲ ARCHITEKTŪRA</Eyebrow>
                <DisplayHeading as="h2" size="page" className="uppercase text-bark">
                  IKONIŠKI ATSPALVIAI DIDELIEMS NUOTYKIAMS
                </DisplayHeading>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between border-t border-bark/12 lg:col-span-5">
                {MOOD_SHOWCASE.map((m, idx) => (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setActiveMoodIdx(idx)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between border-b border-bark/12 px-4 py-5 text-left transition-colors',
                      activeMoodIdx === idx ? m.activeRowClass : 'hover:bg-cream',
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-xs font-semibold text-bark-muted">{m.code}</span>
                      <span className={cn('size-5 rounded-full border border-bark/20', m.swatchClass)} />
                      <span className="font-display text-2xl font-bold uppercase text-bark">{m.name}</span>
                    </div>
                    <span className="rounded-full bg-bark/8 px-2.5 py-1 text-xs font-semibold text-bark">{m.badge}</span>
                  </button>
                ))}

                <div className="mt-6 flex flex-col gap-3 rounded-3xl border border-bark/12 bg-cream p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-interactive-text">
                    {currentMood.tag}
                  </span>
                  <p className="m-0 text-sm leading-relaxed text-bark-light">{currentMood.desc}</p>
                  <PrimaryButton
                    onClick={() => applyPreset(currentMood.presetName, currentMood.presetColor, true)}
                    variant="dark"
                    size="md"
                  >
                    Konfigūruoti šią spalvą ↑
                  </PrimaryButton>
                </div>
              </div>

              <div className="relative min-h-[440px] overflow-hidden rounded-[32px] border border-bark/12 bg-surface-2 md:min-h-[540px] lg:col-span-7">
                <Image
                  src={currentMood.photo}
                  alt={currentMood.title}
                  fill
                  sizes="(min-width: 1024px) 700px, 100vw"
                  className="object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bark/75 via-transparent to-transparent" />

                <div className="absolute right-5 top-5 flex w-44 flex-col items-center rounded-3xl border border-bark/12 bg-cream/95 p-4 text-center shadow-lg backdrop-blur-md">
                  <div className="relative size-24">
                    <Image src={currentMood.cutout} alt={currentMood.cutoutLabel} fill sizes="96px" className="object-contain" />
                  </div>
                  <span className="mt-2 text-xs font-bold text-bark">{currentMood.cutoutLabel}</span>
                  <span className="text-xs font-semibold text-interactive-text">€32.99 · 5 pakabukai</span>
                </div>

                <div className="absolute inset-x-6 bottom-6 text-cream">
                  <span className="rounded-full bg-cream/20 px-3 py-1 text-xs font-semibold uppercase backdrop-blur-md">
                    {currentMood.kicker}
                  </span>
                  <h3 className="m-0 mt-2 font-display text-3xl font-bold text-cream">{currentMood.title}</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: INTERACTIVE EXPANDING LOOKBOOK GALLERY (BASELINE STYLE) */}
        <section className="border-b border-bark/12 bg-cream py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-4 md:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <Eyebrow className="mb-2 uppercase tracking-wider text-interactive-text">
                  04 // INTERAKTYVI GALERIJA — LOOKBOOK
                </Eyebrow>
                <DisplayHeading as="h2" size="page" className="uppercase text-bark">
                  KIEKVIENAM ŠUNIUI — SAVAS CHARAKTERIS
                </DisplayHeading>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-bark-muted">
                Užvesk arba spausk ant nuotraukos
              </span>
            </div>

            <div className="flex flex-col gap-3.5 lg:h-[520px] lg:flex-row">
              {LOOKBOOK_ITEMS.map((item, idx) => {
                const isExpanded = activeLookbookIdx === idx;
                return (
                  <div
                    key={item.tag}
                    onMouseEnter={() => setActiveLookbookIdx(idx)}
                    onClick={() => setActiveLookbookIdx(idx)}
                    style={{ flex: isExpanded ? 3.2 : 1 }}
                    className="relative min-h-[260px] cursor-pointer overflow-hidden rounded-[28px] border border-bark/12 transition-all duration-500 lg:min-h-0"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bark/85 via-bark/15 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-cream/90 px-3 py-1 text-xs font-bold text-bark">
                        {item.tag}
                      </span>
                    </div>
                    <div className="absolute inset-x-5 bottom-5 flex flex-col gap-2 text-cream">
                      <h3 className="m-0 font-display text-2xl font-bold uppercase text-cream md:text-3xl">
                        {item.title}
                      </h3>
                      {isExpanded && (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-sm text-cream/85">{item.subtitle}</span>
                          <PrimaryButton
                            onClick={() => applyPreset(item.presetName, item.presetColor, true)}
                            variant="sage"
                            size="sm"
                          >
                            Kopijuoti stilių ↑
                          </PrimaryButton>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
