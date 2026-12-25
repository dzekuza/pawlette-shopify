---
tags: [frontend, catalog, wip]
updated: 2026-11-02
---

# Common Components Catalog

Shared composed components in `components/common/` — built from [[components/ui]]
primitives, reused across features.

| Component | File | Purpose | Status |
|-----------|------|---------|--------|
| `PhotoHero` | `components/landing/PhotoHero.tsx` | Homepage card hero: inset rounded 16:9 background video (`public/hero/hero-loop.mp4`, muted/looping/inline, poster `hero-loop-poster.jpg`; replaced the old `park-moment-cover.jpg` photo), headline, chips and two CTAs over the photo from lg, stacked below it on phones/tablets. Card keeps the photo's 2200:1228 ratio and fits the viewport height; text scales with `cqw`. Negative top margin must equal the nav height (92px phones, 94px md+). Replaced `ui/hero-floating.tsx` (kept for rollback) | #stable |
| `AnimatedLogo` | `components/shared/AnimatedLogo.tsx` | Header logo as inline SVG (outlines in `logo-paths.ts`, from `public/pawcharms.svg`): letters jump in on every page change (`key={pathname}` in `LandingNav`), hop in a wave on hover. CSS only (`animate-logo-*` and `logo-*` colours in `globals.css`), still with reduced motion. Hidden from screen readers, so the link around it needs a name | #stable |
| `CharmMountingSequence` | `components/products/CharmMountingSequence.tsx` | Collar page scroll section below the builder: charms slide onto the strap as you scroll (72 AVIF pictures in `public/sequences/charm-mounting/`, 16:9). The pictures are rendered on cream, so it must stay `bg-cream`. Reduced motion shows the finished still. Texts: `products.pdp.charmMounting`. How to make new pictures: [[product-images]] | #wip |
| `ScrollCollar` | `components/products/ScrollCollar.tsx` | 3D collar in `ProductValueShowcase` ("Kiekviena detalė…"): starts open, the letters slide on from the tip, then it closes and buckles up, all driven by scroll. Loads `ScrollCollarScene` (scroll and camera) with `OpeningCollarModel` (the pose for a progress of 0 to 1) only near the section. Reduced motion, and the time before loading, show `public/models/collar-closed-still.webp`: save it again if the last pose changes. The section needs `overflow-x-clip` because the scene is larger than its box | #wip |
| `ProductCard` | `components/products/ProductCard.tsx` | Product card for the landing page, `/products` and `/pavadeliai`: picture, name, price with arrow, then a plain check list of facts per product type (`products.card` texts). Collars list the included charms first, in green. Sold out shows on the picture | #stable |
| `HoverImageCarousel` | `components/storefront/HoverImageCarousel.tsx` | Client crossfade carousel used by `CatalogCardMedia` when a card has 2+ images: cycles on mouse hover only (max 4 images, dots), lazy-mounts extras, respects reduced motion | #stable |
| `HowItWorks` | `components/landing/HowItWorks.tsx` | Landing "Kas nutiks, kai įsigysi PawsCharm antkaklį?": week-by-week timeline beside a fan of 4 owner photos (`public/gallery/`); photos and positions in the `PHOTO_CARDS` constant, alts in `landing.howItWorks.dog1–4Alt` | #stable |
| `GalleryMosaic` | `components/landing/GalleryMosaic.tsx` | Landing photo bento: heading + 6 dog photos (`public/gallery/`) in a 2→4 column span grid, sits right before the buy section; images/spans in the `TILES` constant | #stable |
| `ColorOptionCard` | `components/products/ColorOptionCard.tsx` | One colour of a picker: name above a square picture on a `bg-surface-2` card (same as the size row), dot when there is no picture, `children` for a sold-out strike. Lay out in `flex gap-1.5` | #stable |
| `PeekGallery` | `components/products/PeekGallery.tsx` | Phone gallery with native scroll snap; the next slide peeks in, dots below | #stable |
| `MosaicGallery` | `components/products/MosaicGallery.tsx` | Desktop product gallery: 5/3 and 3/5 tile rows, an odd last tile fills its row, one column between md and lg. Tiles with `onOpen` are buttons for the lightbox | #stable |
| `ProductIntro` | `components/products/ProductIntro.tsx` | Product title block (chip, h1, lead, price, badge); centred on phones, plain title and price on desktop | #stable |
| `ProductHighlights` | `components/products/ProductHighlights.tsx` | Phones only: three checked product facts | #stable |
| `PurchaseAssurance` | `components/products/PurchaseAssurance.tsx` | Phones only: payment badges, delivery lines, returns banner | #stable |
| `MobileBuyBar` | `components/products/MobileBuyBar.tsx` | Phones only: fixed price and buy button; scrolls to `#product-options` while a choice is missing. Leaves room for the chat bubble | #stable |
| `StickyAddToCart` | `components/products/configurator/StickyAddToCart.tsx` | `MobileBuyBar` wired to the collar and leash configurator | #stable |
| `CollarSwatchPreviews` | `components/products/CollarSwatchPreviews.tsx` | **Unused since 2026-12-26** (replaced by `ColorOptionCard`). Live 3D collars for the PDP colour swatches: ONE r3f orthographic canvas (one WebGL context) draws a collar per swatch from `collar-buckle.glb` (lights: `Collar3DLights`, tone mapping: `lib/collar3dLighting.ts`), laid out along the camera's screen-right axis to match the flex row (`gap` prop must equal the row's gap, 10px). Loaded with `next/dynamic` (ssr false) in `ConfiguratorSections.ColorSwatches`, overlaid on the buttons with pointer events forced off (`[&_*]:pointer-events-none!`, since r3f sets them inline). Strap colour = `ColorOption.strapColour` (collar hex). Default export, `onReady` must be a stable callback | #stable |
| `Collar3DGalleryTile` | `components/products/Collar3DGalleryTile.tsx` | 3D collar tile for the PDP galleries and the landing buy block. Pass `poster` (`{ src, alt }`) on product pages: the photo is in the server HTML and preloaded, the 3D scene starts after `useIdleAfterLoad` and only when the tile is on screen, then the photo fades out. Without `poster` the scene loads at once (landing) | #stable |
| `CharmSizePicker` | `components/products/CharmSizePicker.tsx` | Segmented Small (S) / Large (M/L) picker for the charm product page (`products.pdp.charmSize.*`). Props `value`, `options`, `onChange`; renders nothing unless both sizes exist. State lives in `CharmProductContext` (`sizeGroup`, `sizeGroups`, `setSizeGroup`) | #stable |
| `ReviewsSection` | `components/landing/ReviewsSection.tsx` | Landing social proof: rating chip, featured quote + two supporting quotes, closing `SectionCta`; copy from `products.pdp.reviews` | #stable |
| `SectionCta` | `components/landing/SectionCta.tsx` | Dark "Build your collar" `PrimaryButton` linking to `#customize` with a GA `cta_click` (pass `location`) | #stable |
| `PrimaryButton` | `components/shared/PrimaryButton.tsx` | The one animated CTA button (label slides out, label + arrow slides in). Variants `dark` / `sage` / `ghost` (outline; white-on-glass over the hero photo from lg), sizes `sm/md/lg`, `href` / `onClick` / `type` / `disabled` / `fullWidth`. Strips a trailing "→" from string labels because the hover reveal draws its own arrow. Hover motion is limited to `transition-[transform,opacity]` (no `transition-all`). Use it for every action button; icon buttons, selectors, accordions and text links stay custom | #stable |
| `LandingBuySection` | `components/landing/LandingBuySection.tsx` | Homepage buy block: 3D preview + flat `CollarConfigurator` sections (Colors, Sizes, Charms, AddToCart, TrustStrip, ReviewCarousel) — same options as the PDP `CollarBuyPanel`, minus videos, divider and info accordion | #stable |
| `Eyebrow` | `components/storefront/Typography.tsx` | Kicker label above a heading. Sentence case, 13px, no tracking (was uppercase 11px; changed in the 2026-11-02 landing unslop pass, see ADR-0007) | #stable |
| `ExitModal` | `components/landing/ExitModal.tsx` | Exit-intent newsletter dialog with a top photo banner (no 3D) (token classes, `PrimaryButton`, validated form, Esc to close). Posts to `/api/newsletter` (consent checkbox required), shows the discount code, fires GA `generate_lead` | #stable |
| `GuideLayout` | `components/guide/GuideLayout.tsx` | Server shell for guide pages: nav, footer, width, JSON-LD scripts | #stable |
| `GuideHeader`, `GuideSection`, `GuideCallout`, `GuideBullets`, `GuideLink`, `GuideNumberedList`, `GuideTable`, `GuideFaq`, `GuideCta` | `components/guide/GuideBlocks.tsx` | Content blocks for `/guide/*` pages (all server components) | #stable |

## Related

[[component-conventions]] · [[components/ui]]
