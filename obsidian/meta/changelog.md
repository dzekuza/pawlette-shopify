---
tags: [meta, changelog]
updated: 2026-12-26
---

# Changelog

Chronological log of notable changes to the project. Newest first.
This is a human-curated log — not a mirror of `git log`. Record *why*, not just
*what*; the diff already covers *what*.

## 2026-12-26 — M collars get large charms, charm discount corrected

- Shopify discount "5 nemokami pakabukai su antkakliu" covers the whole large charm product. It listed 50 of its 150 variants, so the fifth charm cost €3.99 for shapes and for coloured F–Z letters. Live, changed in Shopify; the 50 small charm variants it lists were left in.
- `charmSizeGroupForCollarSize`: S collars take small (S) charms, M and L take large (M/L). M got small ones since July, against the site's own text.
- With no size chosen yet, the picker starts with large charms. Changing the size swaps the picked charms to the other size (`charmInSize`) instead of clearing them.

## 2026-12-26 — Bottom bar button opens the collar page

- "Kurk savo antkaklį" in `StickyCTA` opens the collar page instead of the all-products page, like the hero button. Live (PR 29).

## 2026-12-26 — Calmer product cards

- `ProductCard` (landing, `/products`, `/pavadeliai`): name and price sit right under the picture, facts are a plain check list instead of stacked green pills, "Išparduota" is on the picture, cards in a row share one height. On phones the landing row runs to the screen edge and loads sharper pictures (`CatalogCardMedia` takes `sizes`). The charm card's name no longer ends in "— Dideli (M/L)". Live (PR 27).

## 2026-12-26 — New charm product pictures (live)

- Four pictures made from the exact Blender shapes in the stock colours, to replace the old AI pile with wrong letters and colours. The last ten shapes (C, D, F, G, J, P, Q, V, Y, star) are modelled. Made by `charm_scenes.py`, see [[product-images]].
- A fifth, styled picture, `charms-flatlay`: the exact charms on pink card and grid paper with small dog props (Blender layout, Growly set).
- All five are on both Shopify charm products (large and small) as `pawscharm-charms-*.webp` with Lithuanian alt texts, `flatlay` first. The old pile and stacked collars photos were taken off these two products; their files stay in Shopify Files.
- The two old dog photos on both charm products (BAZUU and BELLA, with wrong letters and colours) are replaced by Rex and Hana from the landing gallery (`pawscharm-dog-rex.webp`, `pawscharm-dog-hana.webp`). The same two old photos are off the leash product too, which starts with the navy leash.
- The leash product has a dog photo with the exact leash (`pawscharm-dog-leash-blue.webp`, a golden retriever lying behind the blue leash). The handle close-up is off the product.
- Rysard asked to remove the padded handle: it is gone from the Blender leash (`HANDLE = False` in `leash.py`) the dog photo, the five colour pictures, the hook close-up and their alt texts (live). The site texts (LT, EN, `llms.txt`, `pricing.md`, AI chat prompt) name the two carabiners, 1.5 m and 20 mm instead. Live (PR 28).

## 2026-12-26 — Sharper charm scroll section

- The 72 pictures in `CharmMountingSequence` were blocky and soft (WebP quality 80, 1920 px). They are rendered again at 2880 px (phone 1280 px) as AVIF: 2.5 MB desktop, 1.0 MB phone, still loaded only near the section. Only the 11 frames around the scroll position stay decoded, because all 72 would need over 1 GB of memory. Phones get the phone still. Live (PR 27).

## 2026-12-26 — Hero buttons lead to the product pages

- "Pirkti dabar" in the landing hero opens the collar page instead of scrolling to the builder, and "Žiūrėti pakabukus" is replaced by "Rinktis pavadėlį", which opens the leash page. On branch `feat/product-page-mobile`, not live.

## 2026-12-26 — Working mute button on the floating video

- The speaker icon in `StickyVideoWidget` was only a picture. It is now a button that turns the sound off and on. On branch `feat/product-page-mobile`, not live.

## 2026-12-26 — Exact collar in all landing dog photos, owner photos

- `HowItWorks` ("Kas nutiks, kai įsigysi PawsCharm antkaklį?") shows four new photos of dogs with their owners outdoors (lake, beach, forest, meadow), with new LT and EN descriptions.
- In these four and the six `GalleryMosaic` photos the collar drawn by the generator was replaced by the real Blender collar: 20 mm strap, 29.6 mm charms, strap through the slot. Files are now `public/gallery/<name>.jpg`. Live (PR 25).

## 2026-12-26 — New dog photos in the landing gallery

- `GalleryMosaic` shows six new AI-made dog photos (`public/gallery/`) with the real chunky letter shapes, a true-size collar and the five stock colours, with new LT and EN descriptions. The old photos stay in `public/hero-figma/`, because other sections use them. Local only, not committed.

## 2026-12-26 — Phone layout for product pages, colour cards

- Product pages on phones follow the Caseon reference: centred title and price first, a gallery where the next picture peeks in, then pickers, short facts, payment and delivery, a returns banner and a fixed buy bar. The desktop buy panel is unchanged.
- Desktop gallery: rows of one wide and one narrow tile that swap sides, as in the same reference, in place of a large first picture with a square grid. Charm photos open full size on click, like collar photos.
- All colour pickers (collar, leash, charms, landing buy card) show the colour name above a product photo, in place of the 3D swatches, so buyers can read the colour and see the real product. The cards share the beige background of the size row. The landing buy box is cream instead of white, like the product pages. On branch `feat/product-page-mobile`, not live.

## 2026-12-26 — Charm tiles in the real colours

- The letter and shape pictures in every charm picker are drawn from the 3D models in the five stock colours (`public/charms/tiles/`, `src/lib/charmTiles.ts`), in place of the greyish Shopify variant photos. Those stay as a fallback and still show in the cart and checkout. On branch `feat/product-page-mobile`, not live.

## 2026-12-26 — New collar in the 3D viewer and on scroll

- The 3D viewer, the five colour buttons, AR and the landing collar show the real collar (metal pin buckle, snaps, coated ring) in the five stock colours. The old model had a different buckle, and the default tone mapping bleached the pastels. `public/models/collar.glb` is removed. Charms are now their real 29.6 mm next to the 20 mm strap.
- "Kiekviena detalė sukurta jūsų šuniui": the old collar picture is now a 3D collar that starts open, gets its letters from the tip and buckles up as you scroll (`ScrollCollar`). Live since 2026-12-26 (PR 24).

## 2026-12-25 — Animated logo in the header

- New `AnimatedLogo` replaces the still picture in `LandingNav`: letters jump in on every page change and hop on hover, like the introduction film. CSS only, no new packages. The footer keeps the still logo. Not live.

## 2026-12-25 — 3D leash and five leash pictures

- Real-size Blender leash from the supplier sheet, with one picture per colour and a hook close-up (the hook has a separate press-in gate, modelled from the photo `refs/leash-hook.png`), in the gitignored `collar-customiser/blender/reference-model/`. Made because all five leash colours in the shop used the same blue photo. Uploaded to the Shopify leash product the same day, one per colour variant. The two dog photos were kept; the old blue studio photo was taken off the product (file still in Shopify). Then modelled again at 1.5 m x 20 mm with a padded handle, as on the website; that version is live since 2026-12-26, together with one picture per collar colour and a new all-colours main photo on the collar (landing card).
- `CharmMountingSequence` is live: PR 22 merged 2026-12-25.

## 2026-12-25 — Product introduction film

- 20 s film (Lithuanian and English, wide and vertical for Instagram) from the real 3D models, the shop's own dog clips and original music. Headings are animated letters: they jump, fill the screen and carry one scene into the next. It ends with one collar growing through sizes S, M and L. Source and rebuild steps in the gitignored `collar-customiser/film/intro/`. Not published.

## 2026-12-25 — Scroll section and product image guide

- Collar page: new `CharmMountingSequence` below the builder. The charms slide onto the strap as you scroll (new `useScrollSequence` hook, 72 WebP pictures: 1.5 MB desktop, 0.7 MB phone, loaded only near the section). On branch `feat/charm-scroll-sequence`, not live.
- New [[product-images]] guide so any session can make matching pictures: exact product, real colours, Blender files, tested prompts. `docs/photography.md` now says its first prompt is outdated.

## 2026-12-25 — 3D collar and charms modelled from photos

- Real-size Blender models of the collar and nine charms (A, H, K, M, N, W, paw, flower, heart), plus 11 product-page pictures in the five collar colours, most of them AI-finished in Growly from the 3D drafts, and recoloured to match the supplier strap photos. Also a 7 s charm mounting loop video (square and 2:1). They live in the gitignored `collar-customiser/blender/reference-model/`.
- The site's own `public/models/*.glb` and Shopify photos are unchanged.

## 2026-12-25 — Product page sections redesigned

- Below the builder: "About us" and the story are one section; the six reasons light up beside a turning product; the comparison is one table; the FAQ ends with a button back to the builder.
- New `useScrollReveal` hook (GSAP, off for reduced motion). `ProductAbout` replaces `ProductStorySection`; the product pages no longer use the landing `About` bento.

## 2026-12-25 — Charm page title without a size

- The page sells both sizes, so its heading, breadcrumb and product schema no longer say "Dideli (M/L)". Shopify is unchanged.

## 2026-12-25 — Charm colours are picked by charm

- The charm page shows a charm in each colour (a different shape per colour) instead of round swatches; photos follow the chosen size.

## 2026-12-25 — Product titles get more line height

- Collar, charm and leash titles that wrap were touching; all use a 1.2 line height now.

## 2026-12-25 — Skill telemetry off in both copies

- The Shopify skills exist in `.agents/skills` and `.claude/skills`; reporting is now off in both.

## 2026-12-25 — Agent hooks and skills hardened

- Security review: the vault hooks ran a temp file value as Python, and the Shopify skills sent usage data. Both fixed; reinstalling the skills brings the reporting back.

## 2026-12-25 — Header buttons get a background

- Language, gift and cart buttons in `LandingNav` sit on a light `bg-bark/[0.05]` circle or pill, so they read as buttons.
- `LandingFooter`: from 1024px the logo block and three link columns sit in one row of four. Link spacing is tighter and the logo is bigger (60px high).
- `LandingFooter`: white instead of cream around the dark card, on every page that uses it.
- `PrimaryButton` hover text slides again: it animated `transform`, but Tailwind v4 `translate-x-*` sets `translate`.
- Same fix for press and hover effects, the sticky bar and the mobile menu: `transition-[...]` lists now name `translate`, `scale` and `rotate`.
- Home gallery: the three leash photos (beach, snow, cafe) are replaced by two studio photos (Edis, Meta); six tiles, alt texts updated in LT and EN.
- `HowItWorks`: the sticky photos slid over the button below; the two columns now have their own grid.
- `GalleryMosaic` has the same space below as above; its button touched the next section.

## 2026-12-25 — English cart

- The cart page moved to `src/app/[locale]/cart`, so `/en/cart` exists; texts are in `shared.cartPage`. `/cart` keeps its address and stays noindex.
- `src/lib/cart-line-text.ts` turns Shopify's Lithuanian cart titles and options into English and corrects the "PawCharms" spelling in both languages. A new product needs an entry there, or English shoppers see its Lithuanian title.
- Analytics and the upsell still use the raw Shopify titles.

## 2026-12-25 — English colour names and leash button text

- `translateColorLabel` now knows the Lithuanian colour names Shopify stores, so `/en` product pages show "Dark blue" instead of "Tamsiai mėlyna".
- Before a colour is picked, the buy button on products without sizes says "Pasirinkite spalvą" / "Choose a color" instead of asking for a size too.

## 2026-12-25 — Leash colour buttons show colours, not collars

- The colour buttons drew the 3D collar preview on every product. `useCollarConfigurator` now returns `isLeash`, and `ColorSwatches` skips the 3D preview for leashes.
- Leash dots use `toMaterialColour`, the same strap colours as the 3D collars (dark blue is navy). Collar buttons are unchanged.

## 2026-12-25 — Fonts stored in the project

- DM Sans and Caveat load through `next/font/local` from `src/app/fonts/`, not `next/font/google`. Vercel builds failed when Google Fonts sent a bad response.
- Same files Google serves, latin and latin-ext (Lithuanian letters); Caveat's Cyrillic parts are left out. Both fonts are under the Open Font License, texts included.
- Each font is declared under its real name ('DM Sans', 'Caveat') because `globals.css` uses those names.

## 2026-12-25 — Ten product facts confirmed by Rysard

- Charm sizes: Small (S) fits S collars, Large (M/L) fits M and L. "Fits every collar" is gone.
- Charms slide on from the free end of the strap with the buckle open; "5 seconds" is now "in seconds, no tools".
- Four shapes only (paw, heart, flower, star). "12 designs" removed.
- Letters are A–Z without accents. The name fields dropped Ž, Š and similar ("Žara" became "ARA"); `lib/charm-letters.ts` now keeps the base letter ("ZARA").
- Collar strap is 20 mm wide in every size, stainless steel buckle. Leash has one carabiner at each end: one for the collar, one to make a loop.
- No gift wrapping: the question is removed from `/faq`.
- BioThane: no promises about smell, stains or fading; the text says it does not absorb water and wipes clean. Customer reviews are not edited.

## 2026-12-25 — Charms are slip-on, linen pouch removed

- Rysard: charms are "užmaunami" (slip-on), not "prisegami" (snap-on). Changed across LT and EN copy, search descriptions, `llms.txt`, `pricing.md` and the chat prompt.
- Removed the linen storage pouch from the collar's included items, LT and EN.
- Charms are not magnetic (confirmed by Rysard): the word is removed from the site, `llms.txt`, `pricing.md` and the chat prompt.

## 2026-12-25 — Home page FAQ data matches the page

- The home page FAQPage schema now uses `PRODUCT_FAQ.collar`, the same 8 questions the page shows. The 5 old questions were not on the page; `seo.faqSchema` messages are removed.
- `buildProductFaqSchema` takes a product type instead of a product.
- The Lithuanian leash cleaning answer now has the DEET warning the English one had.

## 2026-12-25 — Leash and charm pages have their own text

- Both pages repeated the collar's sections and FAQ (84% and 82% of the text in LT). Copy now lives per product type in `products.pdp.sections.{collar,leash,charm}`; overlap is 25% and 19%. The collar page text is unchanged.
- `lib/product-faq.ts` is the one source for the visible FAQ and the FAQPage schema. The old schema had three generic questions that were not on the page.
- The collar comparison is no longer shown on leash pages.
- `About`: on phones the decorative "S" sits next to the paw instead of on top of the text.

## 2026-12-25 — One address for the charms page

- The charm collection was built with the slug `charm-charms`, so home and product list cards and the breadcrumb schema pointed at a duplicate of `/products/pawcharms-pakabuciai`. The slug is now `CHARM_HUB_SLUG` everywhere and the old address redirects (308), LT and EN. The analytics item id stays `charm-charms`.
- Legacy product redirects in `proxy.ts` now also work under `/en`.
- The five leash colour pages keep their canonical to `/products/pawcharms-pavadelis`: same product, one search result. An audit notice about them needs no action.

## 2026-12-25 — IndexNow key file

- `public/efcb85d02a4d45f78ac2df66910e48d4.txt` proves site ownership to IndexNow, so changed pages can be sent to Bing instead of waiting for a crawl. The key is public by design; do not delete or rename the file. Google does not use IndexNow.

## 2026-12-25 — No UV, salt or chlorine claims, cart upsell knows misspelled products

- The FAQ (and its schema) and the shared material paragraph on home and product pages claimed UV, salt water and chlorine resistance. No manufacturer source was found, so they now say what the manufacturer does: the strength comes from the polyester core.
- The cart upsell compared raw Shopify titles ("PawCharms pavadėlis") with corrected ones ("PawsCharm pavadėlis"), so a leash in the cart got another leash as the offer. The route now runs `fixBrandName` on the cart titles.
- The collar offer in the cart opens the collar page. It used to add size S without asking, which gave a "quantity 0, €0.00" line when that size was sold out (dark blue S).

## 2026-12-25 — Correct leash stock, sold-out colours, safer JSON-LD, sourced BioThane claims

- The main leash page told search engines OutOfStock because it copied the first colour (pink), which is sold out. Parent pages now stand on the first colour in stock (`pickRepresentative` in `catalog.ts`), so they are OutOfStock only when every colour is.
- Sold-out colours are struck through in the picker, "Išparduota" shows on cards and on the disabled buy button. Before, nothing in the shop showed it and pink could be added. The cart upsell offers only colours in stock; it used to preselect pink.
- All JSON-LD goes through `serializeJsonLd` (`lib/json-ld.ts`), which escapes `<`, so a `</script>` in a Shopify product name cannot break out of the tag.
- Nylon guide: fixed "Sugerio", removed claims without a source (never frays, most chemicals, dries in seconds, sensitive skin), added the manufacturer FAQ as source and the DEET and colour transfer limits, linked the collar page. The table scrolls on phones; it used to be cut off.
- `/pavadeliai`: price, colours with stock, delivery and returns in the facts table, from Shopify and `site-config.ts`; link to the leash product page. The FAQ and its schema share `lib/leash-faq.ts`.

## 2026-12-25 — Charm page paints before JavaScript

- Phones got the desktop layout from the server and redrew it after hydration, and loaded the first photo twice in two sizes. The charm page now uses the same CSS-switched hero as collars and leashes (`ProductHero` in `ProductPageBody`), so no product page picks its layout in JS any more.
- The size picker is in the first HTML. It used to appear after a browser request and push the page down.
- Both galleries are in the page, so `Charm3DGalleryTile` starts its 3D scene only in the one that is shown.

## 2026-12-25 — Collar and leash pages paint before JavaScript

- Cause of the 6–9 s mobile LCP: the server always sent the desktop layout, and the photos, colours and sizes came from a Shopify request made in the browser. Phones redrew the whole hero after hydration, which also caused layout shifts up to 0.154.
- The page now loads the collars or leashes on the server (cached, cleared by the Shopify webhook) and passes them to `useCollarConfigurator` as `initialItems`. Charms still load in the browser.
- `ProductPageBody` renders one collar/leash hero that switches layout with `md:` classes, with a single buy panel and H1. Both galleries use `HERO_IMAGE_SIZES`, so phones download the first photo once.
- The collar's first slide shows a photo until the 3D collar is ready. The 3D files, including the 1.6 MB light map, load only after the page is idle and the tile is on screen.
- The H1 no longer changes after hydration. English pages used to switch to the Lithuanian Shopify title, and colour pages to the generic product title. Server H1s and titles are unchanged.
- Colour swatches show the real strap colour, not grey, until their 3D previews are ready.

## 2026-12-25 — One version of shop facts, lighter product videos, "biotanas"

- Facts confirmed by Rysard: free shipping from €40, otherwise €4.90 in LT; delivery LT 1–3 and EU 3–7 business days; all unused items returnable free within 30 days, names included; 5 charms come with collars only; names are letter charms, **no engraving**; leash is 1.5 m × 20 mm with two carabiners; contact is hello@pawscharm.com.
- Removed the placeholder 4.9 star badge (`PRODUCT_REVIEW_RATING`); there are no real reviews in `lib/reviews.ts`.
- Prices keep their cents (€32.99, not €33). `formatEuroPrice` rounded them, also in the structured data. The `/products` schema listed four invented sets at €28; it now lists the real products.
- Offer schema: shipping is €4.90 below €40 (was €0). Shared `buildOfferPolicies` in `lib/seo.ts`; `SHIPPING_COST` lives in `site-config.ts`.
- Leash and collar fallback copy said "silicone"; now BioThane.
- Videos: compressed copies and posters in `public/videos`, mapped from the Shopify URLs by `lib/optimized-videos.ts`. They load near the viewport, or on tap for the PDP circles. New Shopify videos without a copy still work, but at full size.
- "Biotanas" added to `/pavadeliai`, the collar PDP story and the nylon guide. Titles and H1s unchanged.

## 2026-11-02 — Landing page unslop pass (polish)

- Removed decoration, kept brand: `PhotoHero` loses the duplicate chips (already in `TopBar`) and the pastel wash; `FeaturesStrip` is a flat `bg-sky/30` with plain white hairline cards (no glass, blur, shadows, floating stickers or float loops; the 3D collar stays, static); `LandingBuySection` drops the drifting blobs; `NewsletterSignup` drops its 3-hue gradient; `HowItWorks` drops `animate-ping`, the rail gradient, hover rotates and uppercase week labels; `GalleryMosaic` drops hover zoom; `ReviewsSection` drops the decorative quote icon.
- Shared: `Eyebrow` is now sentence case (13px, no tracking); `PrimaryButton` uses `transition-[transform,opacity]` instead of `transition-all`.
- Inline styles replaced by Tailwind in `ProductGrid`, `StickyCTA`, `LandingLayout` (StickyCTA also loses its blur and shadow).
- `FeaturesStrip` cards use `gap-6` on phones (`md:gap-10` from md up).
- Deleted dead `SocialTicker` and `TICKER_ITEMS` (invented customer lines, never rendered).

## 2026-11-02 — Charm-only page prices every charm individually

- Rule: the first 5 charms are free only when bought with a collar or leash; charms bought on their own each cost their own price. The charm page (`CharmProductProvider`) now shows the SUM of the picked charms' prices as the page price (4 x EUR 4.00 = EUR 16.00; original price summed only if every picked charm has one), instead of just the first charm's price. `CharmDecoratorContext` gained `freeCharmsIncluded?` (default true, so the collar flow is unchanged); the charm page passes false, which hides the "N charms included" badge (replaced by a plain "N charms" count, new `products.charmDecorator.charmsCountBadge`) and the EUR 3.99 pill on the sixth slot.
- Not verified/changed: the actual discount lives in Shopify ("5 free charms with a collar" in `pdpConstants.ts` comments). The Shopify connector in this session is the unrelated Ohubo store, so I could not check that the discount only triggers when a collar/leash is in the cart. If it also zeroes charms in a charms-only cart, fix it in the Shopify discount's conditions. The charm page FAQ still says "5 charms are included in the collar price" (accurate, collar context).

## 2026-11-01 — Charm page: size picker (Small S / Large M/L)

- Charms are two Shopify products split by size (`sizeGroup` 'S' = Maži, 'L' = Dideli M/L), but the standalone charm page offered no choice and silently built with whichever size matched first (Large). `CharmProductContext` now has `sizeGroup` (default 'L'), `sizeGroups` and `setSizeGroup`; typing letters, recolouring and the charm picker use only the chosen size's charms. Switching size swaps each picked charm for the same letter/shape + colour in the other size (dropped if none exists) and clears the hero-photo preview. New `CharmSizePicker` sits above the colour dots in `CharmBuilderPanel`; messages `products.pdp.charmSize.{label,S,L}` in en/lt.
- Known gap: the product name is "PawsCharm Charms - Large (M/L)" (EN overlay / Shopify title) and the H1 does not follow the picker, so it still says Large while Small is selected. Price still follows the first picked charm.

## 2026-11-01 — Charm page heading no longer changes while typing letters

- `CharmProductContext`: `displayName` was the first selected charm's title when exactly one charm was picked, so typing a single letter retitled the H1 to e.g. "Letter W - Blue". It is now always `product.name`. The price still follows the first selected charm (`displayPrice`), unchanged.

## 2026-11-01 — Orby chat widget endpoints moved to checkout.pawscharm.com

- The widget never loaded: every `settings` call was blocked by CORS. Two causes. (1) This site's origins were not allowlisted in Orby (Settings > Headless storefront); `https://pawscharm.com`, `https://checkout.pawscharm.com`, `https://pawcharms-2.myshopify.com` and `http://localhost:3000` are now added. (2) Even allowlisted, `pawcharms-2.myshopify.com/apps/chat-widget/*` answers with a 301 to `checkout.pawscharm.com` (the store's primary domain), and that redirect hop has no CORS header, which browsers reject. The five `data-*-endpoint` attributes in `app/layout.tsx` now point straight at `https://checkout.pawscharm.com/apps/chat-widget/…`, which returns `access-control-allow-origin` for allowlisted origins.
- Verified on localhost: bubble mounts, settings/welcome message load, 0 console errors. **Not tested:** sending an actual chat message (the widget asks for name + email first; not filled with fake data) and `https://pawscharm.com` in production.

## 2026-11-01 — Removed the calls.fly.dev voice-agent widget

- Deleted the `<Script src="https://calls.fly.dev/embed.js" data-slug="pawcharms">` tag from `app/layout.tsx` and its `z-index: 160` launcher rule from `globals.css`. The Orby chat widget (Vercel-hosted, Shopify app-proxy endpoints) is untouched. `StickyCTA` still reserves ~88-100px of right padding with a comment naming the voice-agent launcher; it was left alone because the Orby launcher also sits bottom-right, so check it and trim the padding if the corner is now empty. The 2026-10-25 entry about the launcher's z-index is historical.

## 2026-11-01 — PDP dog videos moved below Add to cart

- `CollarBuyPanel`: `CollarConfigurator.Videos` (the circular dog clips) now renders right after `AddToCart` instead of between the header and the colour swatches, so the colours/size/charms start higher up the panel. Order is now Header, Colors, Sizes, Charms, AddToCart, Videos, Trust.

## 2026-11-01 — Comparison section: no collar image, real logo

- `ComparisonTable` (PDP "Ne visi antkakliai vienodi"): removed the floating `bento-collar-charm.png` and its spacer, and replaced the "Pawcharms" text + paw icon in the left pill with `/pawcharms.svg`. The pill is now white (like the competitor pill) because the logo's green lettering is low-contrast on sage. `products.pdp.comparison.brandLabel` is now only the logo's alt text.

## 2026-11-01 — PDP gallery no longer repeats photos

- `ProductPageContext` padded the gallery to 8 tiles by cycling through the real images (`i % length`), so a product with 4 photos showed each twice (the stacked-collars shot appeared at tile 1 and 5). The padding is removed: `gallery` is now the unique list (selected variant image first, then the Shopify images, or the static `COLLAR_GALLERY` fallback). `CollarPhotoGrid` makes the last photo span both columns when the count is odd, so the 2-column grid has no hole. Leash/charm pages and the lightbox read the same `gallery`, so they now also show only unique photos.

## 2026-11-01 — PDP colour swatches are live 3D collars

- The five colour swatches used to show the Shopify variant image, which fell back to the stacked-collars photo for every colour (the variants have no image of their own). `ColorSwatches` now draws the real `collar.glb` model in each colour through the new `CollarSwatchPreviews`: one shared orthographic canvas over the whole swatch row, not five WebGL contexts. `frameloop="demand"` (static, renders on change only). `ColorOption` gained `strapColour` (the collar's hex, same source as the main 3D tile). A colour dot shows until the model loads, then fades out.
- Collars are positioned along the camera's screen-right axis, not world X (world X is tilted in the angled view and put them at different heights). The swatch gap constant (`SWATCH_GAP_PX = 10`) must match the row's `gap-2.5`. `ColorOption.image` is no longer used by the swatches. Verified in desktop Chrome (swatches render, click selects, main 3D preview recolours). **Not tested on a real phone** (WebGL cost on low-end devices).

## 2026-11-01 — Gallery mosaic: Luna / Meta / Bazu tiles swapped for new Bazu lifestyle shots

- `GalleryMosaic` tiles 3, 4 and 7 now use `public/hero-figma/gallery-bazu-beach.png`, `gallery-bazu-winter.png`, `gallery-golden-leash.png` (AI-generated, 1024x1024). Old files (`timeline-dog-3.jpg`, `hero-dsc02865.jpg`, `hero-dsc01798.jpg`) were left in place because `HowItWorks` and `ProductStorySection` still use them. Matching `landing.gallery.alts` entries (indices 2, 3, 6) updated in `messages/{en,lt}.json`.

## 2026-10-31 — Collar product main image changed in Shopify

- Uploaded `stackv2-3.png` (four stacked collars: EDIS / HARY / META / BAZU) to Shopify Files as `pawcharms-collar-stack.png` and made it the first media item of `pawcharms-antkaklis` (no code change; the storefront reads `featuredImage` from Shopify). Previous main image `waebrb_6.jpg` and the other media are still on the product. Variants with their own image keep showing it.
- A standalone landing-page redesign mockup (React artifact, not in the repo) was also produced; nothing from it is wired into `src/` yet.

## 2026-10-31 — Hero background is now a looping video

- Removed the `HeroHotspot` crosshair + "Swap letters in 5 seconds" callout (component deleted, `landing.hero.hotspot` removed from `messages/{en,lt}.json`): it was positioned for the old still photo and does not track the collar in the moving video.
- `PhotoHero` swaps the park-moment photo for a muted, looping, `playsInline` `<video>` (`public/hero/hero-loop.mp4`, 10s, 1280x720, audio stripped, re-encoded from the supplied clip to ~1.2MB; `hero-loop-poster.jpg` is its first frame and shows until playback starts). Same card; the dark gradient scrim over the video was removed (white lg+ text now sits directly on the footage, so check legibility if the clip changes); `object-cover` keeps the framing. `park-moment-cover.jpg` is still in `public/hero/` but unused.

## 2026-10-25 — Dark blue collar 3D colour

- `toMaterialColour` now maps the "dark blue" UI swatch (`#6B9FD4`, a mid-blue) to the navy strap colour (`DEFAULT_STRAP_COLOUR`) for 3D only, so the dark collar no longer renders light. Swatch dots/badges unchanged.
- Same for the yellow swatch (`#F9E4A0`) -> mustard `#D9A94A` (sampled from the yellow product photo), since the pale token rendered washed-out in 3D.

## 2026-10-25 — AR model scale corrected (checked against the Blender source)

- Measured `collar-customiser` Blender scene (scene unit scale 0.04, so **1 model unit = 4 cm**): strap width 0.5 units = **2.0 cm (20 mm)**, straight strap 35.2 cm long, ring inner circumference ~34 cm, charm height 2.96 cm (so letters stand ~0.5 cm proud of the strap top and bottom). Width matches `docs/brand-bible.md` (~20 mm).
- `Collar3DArExporter` used 0.11 m / 1.6 units (~6.9 cm per unit), which rendered the AR collar ~1.7x too big. It now uses 0.04 m per unit. The 3D model is a single size, so AR always shows the S-sized (~36 cm) collar, whichever size the shopper picked.

## 2026-10-25 — Collar sizes are now stated as collar length (36 / 44 / 52 cm)

- Replaced the "neck circumference" ranges (28–36 / 36–44 / 44–52 cm) with collar length — S 36 cm, M 44 cm, L 52 cm — in `public/llms.txt`, FAQ (`messages/{en,lt}.json`, `faq/page.tsx`, `faq/layout.tsx` JSON-LD), the three size guides, `lib/data.ts` `SIZES`, `docs/brand-bible.md` and `docs/ai-chat-prompt.md`. The "measure the neck, add 2–3 cm, choose larger if between sizes" advice is unchanged.
- `COLLAR_SIZE_RANGES` keeps its `min`/`max` numbers because the breed guide still maps neck ranges onto S/M/L by overlap; only `max` (the length) is shown to shoppers.
- **Not changed (needs a decision / Shopify):** the live Shopify collar variant titles ("S — 28–36 cm" …) drive the PDP size buttons and the cart, so edit them in Shopify Admin (matching in code is by first letter, so renaming is safe). `scripts/seed-pawlette.mjs`, `scripts/restructure-store.mjs`, `products_export_lt.csv` and old plan docs still carry the old strings. Leash sizes (`LeashContext.tsx` `neck` labels) were left alone.

## 2026-10-25 — AR via QR code for desktop shoppers

- Non-iOS browsers now get a "Peržiūrėti AR" button on the collar tile that opens a popover with a QR code (`ArQrPopover`, dependency `qrcode` + `@types/qrcode`). The QR encodes `<origin>/ar?c=<strap hex>&i=<mesh>-<hex>,…` (`lib/ar-share.ts`, validated on read; max 6 charms, bad params -> 404). iOS keeps the direct Quick Look button.
- New route `[locale]/ar` (`ArViewer`): renders the shared build and, on iOS, exports the USDZ and shows the Quick Look button; elsewhere it says AR needs an iPhone. noindex. `/ar` and `/en/ar` were added to the `proxy.ts` matcher and `PHASE_1_LOCALIZED_PREFIXES` — without that the route 404s because locale rewriting only covers listed paths.
- No file hosting needed: the phone builds the USDZ itself from the URL params. QR links use `window.location.origin`, so on `localhost` a phone can't open them — test on a deployed/preview URL or via the Mac's LAN IP.
- Verified in desktop Chrome: popover QR renders, `/ar` renders the build, invalid params 404. **Not tested on a real iPhone.** Charms other than letters/shapes with a mesh are ignored as in the 3D preview.

## 2026-10-25 — Rewritten AI chat widget prompt

- New `docs/ai-chat-prompt.md`: PawsCharm-specific system prompt for the Orby widget (Lithuanian-first, mirrors the shopper's language; bakes in sizing, charm, shipping and returns facts; tool data wins over the baked-in figures; only the 10% newsletter offer may be mentioned). Paste it into the Orby admin — it is not read by the app.
- Open questions flagged in the doc: free-shipping threshold (site config €40 vs `llms.txt`/`pricing.md` €50), the "5 free charms, 6th €3.99" rule, and the personalised-order returns wording.

## 2026-10-25 — Landing buy card: 3D canvas fills the card height

- `LandingBuySection`: the left 3D column was an `aspect-square` block centred (`lg:items-center`) next to the taller options column, so the canvas was shorter than the card. On `lg+` the grid now uses `items-stretch`, the 3D wrapper is `lg:aspect-auto lg:flex-1 lg:min-h-[480px]`, and the options column is `lg:self-center`. Below `lg` it is still a square. Measured at 1309px wide: card 783px, canvas 703px (= card minus 40px padding top/bottom).
- The PDP split layout (`/products/[slug]/v2`) already filled its sticky panel; the standard PDP keeps the square 2x2-grid tile.

## 2026-10-25 — Voice-agent launcher no longer hidden behind the sticky CTA

- `globals.css` forced the calls.fly.dev launcher iframe to `z-index: 1 !important` (to stay under modals), which put it *under* `StickyCTA` (z 150) so the bar clipped it. Now `160`: above the sticky bar, below nav (200), cookie banner (240+), cart drawer and modals (500+). `StickyCTA` desktop right padding is 100px so its button never sits under the launcher.
- The dark pill beside it in dev is the Next.js dev-tools indicator and does not ship to production.

## 2026-10-25 — iOS AR Quick Look preview for the collar

- `Collar3DGalleryTile` shows a "View in AR / Peržiūrėti AR" pill on iOS only (`relList.supports('ar')`). `Collar3DScene` takes an `onArModelReady` prop; `Collar3DArExporter` (inside the Canvas) waits 1.5 s after any change to items/colours, clones the model group, scales it to ~0.11 m radius, sits it on y=0 and exports a USDZ blob with three's `USDZExporter` (imported lazily). `ArPreviewButton` renders `<a rel="ar" href="blob:…#allowsContentScaling=0">` with the required blank `<img>` child.
- No static USDZ/GLB asset: the file always matches the live letters and colours. Export is ~6.9 MB (geometry-heavy) — decimate or pre-bake if AR load time matters. Environment lighting isn't exported, so metal hardware may look flatter in Quick Look than in the page. Android Scene Viewer (needs GLB) is not covered.
- Verified in desktop Chrome by faking `supports('ar')`: export produced a valid `model/vnd.usdz+zip` blob and the button rendered. **Not tested on a real iPhone.**

## 2026-10-25 — Letter slots: no gaps, remove button

- Charm/letter slot rows can no longer end up with empty slots between characters: new `compactSlots` (`lib/collar3dSelection.ts`) packs filled slots to the front after every drag-reorder and removal (`useCollarConfigurator`, `CharmProductContext`, `Collar3DModal`). Empty slots are not draggable in `CharmDecoratorPanel`.
- Each filled slot in `CharmDecoratorPanel` now has an X button (lucide `X`) that removes that character via `toggleCharm`.
- Type-checked only; not exercised in the browser.

## 2026-10-25 — FeaturesStrip decorations moved onto the bento grid

- Removed the separate 21:9 showcase block above the bento grid in `FeaturesStrip`. The live 3D collar (`Collar3DScene`) and the three floating stickers (collar, "S", paw) are now `absolute` children of the (now `relative`) bento grid wrapper: collar overhangs top-right, collar sticker top-left, "S" bottom-left, paw bottom-right. Stickers are `pointer-events-none`; same float keyframes as before. Grid has no top margin (heading gap comes from the parent `gap-16`), so the collar overhang may overlap the heading area on wide screens. Checked in the dev preview at desktop width only, not mobile.

## 2026-10-21 — Full GA4 event coverage (clicks + ecommerce funnel)

- **Why:** only `page_view`, `view_item`, `add_to_cart`, `begin_checkout`, two hero `cta_click`s and the server-side `purchase` existed — no list impressions, no `view_cart`/`remove_from_cart`, and no general button/link/contact tracking.
- `GaClickTracker` (in `GoogleAnalytics.tsx`, mounted in the root layout) is one delegated capture-phase listener: every button -> `button_click`, every link -> `link_click`, `mailto:`/`tel:` -> `contact_click`, Instagram/Facebook/TikTok/WhatsApp -> `social_click`. Params: `link_text`, `link_url`, `click_section`, and `expanded_after` for accordions/menu toggles (FAQ opens). Opt out with `data-ga-ignore`; override with `data-ga-label` / `data-ga-section`. Consent-gated like all other events.
- New `lib/ga-ecommerce.ts`: `view_item_list` (via `hooks/useViewItemList`), `select_item` (`ProductCard` takes `listName` + `index`), `view_cart` (cart drawer once per open, and `/cart`), `remove_from_cart` (drawer and `/cart`). Lists: `landing_featured`, `products_collars`, `products_leashes`, `products_<category>`.
- **Bug fixed:** `view_item` (GA4) and `ViewContent` (Meta) used `parseFloat(product.price)` on strings like `"€33.00"`, so every product view sent `value: null` / `price: null`. They now use `parsePrice` from `lib/ga-ecommerce.ts`.
- Privacy: `link_url` is the path (+hash) for internal links and the **origin only** for external ones, because checkout URLs carry the cart token in the path/query. `social_click` sends no URL.
- Scroll depth (90%) already comes from the GTM container; GA4 Enhanced Measurement covers outbound clicks / site search / file downloads if enabled on the stream, so none of those are duplicated in code.
- **Needs GA4 admin:** register `link_text`, `link_url`, `click_section`, `contact_method`, `social_network`, `cta_id` as event-scoped custom dimensions, or they won't appear in reports. Mark `contact_click`, `social_click` and `generate_lead` as key events if wanted.
- **GTM/GA4 config (not in code):** GTM container GTM-T6B2FJ5F version 6 ("Remove duplicate GA4 tags (now handled in code)") published 2026-10-21 with **0 tags** — the Google tag and the "View page" GA4 event for `G-CD28613MD9` were deleted because GA4 is configured in `layout.tsx`. GA4 stream 15243683703 (PawCharms): Enhanced Measurement "Page changes based on browser history events" turned **off** so `GaPageViewTracker` is the only SPA `page_view` source. Roll back GTM via Versions -> restore v5. GTM stays installed for future non-GA4 tags.
- **GA4 admin (2026-10-21):** key events cleaned up — `page_view`, `first_visit`, `view_item` and `form_start` unmarked (they were inflating every conversion count); remaining key events: `add_to_cart`, `begin_checkout`, `purchase`, `add_payment_info`, `ads_conversion_Checkout_1`, `close_convert_lead`, `qualify_lead`. Event-scoped custom dimensions registered: `link_text`, `link_url`, `click_section`, `contact_method`, `social_network`, `cta_id`. **Still to do:** once `generate_lead` and `contact_click` appear under Events -> Recent events (24-48 h), mark them as key events.
- Not live-tested: `add_to_cart` -> `view_cart` -> `remove_from_cart` (needs a real Shopify cart); type-checked only.

## 2026-10-20 — Server-side GA4 purchase tracking

- **Why:** Shopify showed a real €65.98 order (12 Oct) while GA4 recorded 0 purchases. Checkout runs on `checkout.pawscharm.com`, where the site's gtag never loads, and the `orders/paid` webhook only mirrored purchases to Meta.
- `storefront` now also writes the GA4 `client_id` / `session_id` to the cart attributes (`ga_client_id`, `ga_session_id`, consent-gated like the Meta ids) via `syncCartAttributes` in `lib/cart.ts`; `getGaBrowserIds` lives in `GoogleAnalytics.tsx`.
- `/api/shopify/orders-paid` sends a GA4 `purchase` through the Measurement Protocol (`lib/ga-purchase.ts`) before the Meta event; `transaction_id` is the order id so webhook retries dedupe. Skips test orders, orders without consent, and orders without a client id.
- **Needs env:** `GA_API_SECRET` (GA4 Admin > Data streams > Measurement Protocol API secrets). Without it the webhook logs a warning and skips GA. Orders placed before this ships stay missing from GA4.
- `/api/newsletter` now returns `existing: true` when the address was already a customer; both email forms skip `generate_lead` in that case.
- **Open:** the newsletter discount code is one shared public code (`NEWSLETTER_DISCOUNT_CODE`), unchanged. Single-use codes need Shopify Admin discount access.

## 2026-10-20 — Dismiss button on the floating video widget

- `StickyVideoWidget` shows a small X on the collapsed bubble that hides it for the rest of the session (`sessionStorage` key `pawlette_video_widget_dismissed`, guarded for blocked storage). The X on the expanded player still just collapses it. New message `landing.stickyVideo.dismissAriaLabel` (EN + LT).

## 2026-10-20 — Performance-report follow-ups: SEO titles, exit modal lead capture, lead events

- **SEO (LT):** `/products` title is now "Antkakliai šunims: BioThane antkakliai, pakabukai, pavadėliai" with a price-led description (from €33); the parent collar page title is "Antkaklis šunims su vardu ir pakabukais" (matches the "antkaklis šunims" queries that sat at position 70-90) with "5 pakabukai įskaičiuoti" in the description (`lib/seo.ts`, `app/[locale]/products/layout.tsx`).
- **Exit modal** now posts to `/api/newsletter` (explicit consent checkbox, required by the route), shows the returned discount code, and surfaces errors inline. Previously it only flipped to a thank-you state.
- **GA:** `generate_lead` events (`lead_source: exit_modal | newsletter_footer`) on both email capture forms; `view_item`, `add_to_cart`, `begin_checkout` and hero/section `cta_click` already existed.
- **Not done (outside the repo):** `checkout.pawscharm.com` pages appear in Google's index; that host is Shopify's checkout domain, so it needs a Shopify-side fix (robots/noindex setting), and Google Analytics + the Pawlette Shopify connector need re-authorising to get funnel data.

## 2026-10-20 — Smaller cart-upsell swatches

- `CartUpsell` leash colour swatches shrink from 24px to 16px (selected one scales 1.1 with a 2px bark ring), with wider spacing; ring styling moved from inline styles to Tailwind classes, only the data-driven fill colour stays inline.

## 2026-10-20 — Wider hero text column

- `PhotoHero` text column max width at `xl` goes from 41% to 56% of the card so the H1 wraps in fewer lines. The hotspot frame only overlaps the H1's second line, which stays short; re-check the hotspot if the heading copy gets longer.

## 2026-10-20 — Colour filter in the inline charm picker

- `CharmDecoratorPanel` ("Kiti charmsai" tab, used on the landing buy block and the product pages) gets a row of colour chips above the grid: "All" plus one chip per distinct charm colour found in `allCharms`, filtering the grid client-side. Previously only the Personalise / Extra-charms modals had a colour filter.

## 2026-10-20 — Landing buy block in a white card

- `LandingBuySection` wraps the 3D preview and options in one white `rounded-[32px]` card with `p-6 md:p-10` padding (soft tinted shadow) over the drifting gradient backdrop.

## 2026-10-20 — Leash card drops the bag-holder feature

- Removed "Built-in bag holder" / "Integruotas maišelių laikiklis" from the leash feature list (`landing.products.features.leash`, EN + LT).

## 2026-10-20 — Product grid heading width

- `ProductGrid` H2 gets `max-w-[32ch] text-balance`, so the long keyword heading breaks into two balanced centered lines on wide screens instead of one 1100px line.

## 2026-10-20 — Centered section headings on mobile

- `HowItWorks` and `FAQ` headings (and the FAQ CTA) are centered below `lg` and left-aligned from `lg` up, matching the other landing sections (product grid, features, gallery, reviews, slider, newsletter) that were already centered.

## 2026-10-20 — How-it-works photo collage is fluid on mobile

- `HowItWorks` collage uses `w-full max-w-[460px] aspect-[460/540]` instead of fixed 320×400 / 460×540 sizes, so it fills the column on phones; image `sizes` is `50vw` below md.

## 2026-10-20 — ExitModal photo instead of 3D charms

- `ExitModal` shows a full-bleed dog photo (`/hero-figma/bento-dog-leash-meadow.jpg`) at the top instead of the `Charm3DScene` canvas, so the modal no longer loads three.js on exit intent.

## 2026-10-20 — ExitModal rebuilt on design tokens

- `ExitModal` drops all inline styles and the `useWindowWidth` padding switch: Tailwind token classes, responsive padding, `PrimaryButton` for submit and the success CTA, lucide `X` close button (new `landing.exitModal.close` string, EN + LT).
- Now a real `<form>` with email validation (invalid input keeps focus state, no submit), `role="dialog"` / `aria-modal`, and Escape to close. Submit still only flips to the success state — no backend call was ever wired.

## 2026-10-20 — Duplicate button arrows; landing buy panel trimmed

- `PrimaryButton` strips a trailing "→" from its label (new `stripTrailingArrow`), because the hover reveal already draws an arrow icon; labels such as "Prenumeruoti →" no longer show two arrows. Message strings keep their arrows for text links.
- `LandingBuySection` renders `TrustStrip` + `ReviewCarousel` instead of `Trust`, dropping the divider and the info accordion (the product page keeps them).

## 2026-10-20 — One animated CTA button

- `PrimaryButton` gains a `ghost` (outline, white-on-glass over the hero photo from `lg`) variant plus `type` and `disabled` props.
- Replaced hand-rolled CTA buttons with it: hero secondary link (`HeroGhostLink` removed), configurator `AddToCart`, Personalise and Extra-charms modal CTAs, newsletter submit, `PhotoSlider` "shop charms", `ProductGrid` placeholder CTA, `AboutCta`. Icon buttons, option selectors, accordions and text links stay as they are.

## 2026-10-20 — Landing buy panel matches the PDP

- `LandingBuySection` drops the white rounded card and the guided step accordion; it now renders the same flat `Colors` / `Sizes` / `Charms` / `AddToCart` / `Trust` sections as `CollarBuyPanel` on the product page.

## 2026-10-20 — PrimaryButton hover text

- **Fix:** the hover-reveal label used the opposite variant's text colour on an unchanged background (`text-bark` on `bg-bark`), so the text vanished on hover. Reveal text now matches the base text colour per variant.

## 2026-10-20 — Reviews from one real source; mobile widget clutter

- **Reviews:** all review UI (PDP rating chip, PDP review carousel, charm builder panel, landing `ReviewsSection`) now reads `REVIEWS` in `src/lib/reviews.ts`; rating and count are computed from it and every piece renders only when it has entries. The invented quotes and the `PDP_REVIEW_RATING` / `PDP_REVIEW_COUNT` constants (and `products.pdp.reviews` messages) were removed. The Shopify store has no review data, so the list ships empty — add genuine reviews there (author, verbatim quote, rating, date) and everything appears.
- **Mobile widgets:** `StickyVideoWidget` is hidden below `md`; the phone sticky CTA now stops short of the right-hand chat bubble instead of sitting under it.
- **Brand typo:** `fixBrandName` moved to `lib/shopify.ts` and applied to collar/leash/charm titles at the source, so the client-side configurator H1 also reads "PawsCharm".

## 2026-10-20 — Default locale routing, SEO headings and copy fixes

- **Routing:** `/` no longer redirects to `/en` for English browsers, non-LT IPs or a `NEXT_LOCALE` cookie (`localeDetection: false`, locale logic removed from `proxy.ts`); see ADR-0004.
- **Headings:** EN H1 is now "Personalized dog collars with a name" (tagline moved to the subheading); keyword-bearing H2s for the product grid, how-it-works, "real dogs" slider and FAQ (EN + LT); new H2 above the features bento; LT "charmsus" and a missing comma fixed.
- **Copy:** collars/leashes are BioThane, not silicone, in the messages, root layout description and leash page (silicone stays for charms). Shopify's "PawCharms" typo is normalised to "PawsCharm" in `applyLocaleOverlay`.
- **FAQ:** landing FAQ gains delivery, returns and care questions (EN + LT).
- **Images/SEO:** per-photo alt text for the gallery mosaic; OG image added to `/pavadeliai`, `/faq` and the guides; sitemap `lastModified` bumped and `/guide` added.
- **New:** `/guide` hub page (CollectionPage + ItemList + breadcrumb schema), linked from the footer; empty cart shows quick links to charms, leashes and the size guide.

## 2026-10-20 — Conversion batch (landing)

- **Hero price anchor:** `PhotoHero` takes `startingPrice` (lowest collar price from the landing products, via `lowestCollarPrice` in `LandingPage`) and shows "From €33.00 · 5 charms included" above the CTAs (`landing.hero.priceFrom`). The sticky bar's hardcoded "from €32.99" copy was corrected to €33.00 to match.
- **Mid-page CTAs:** new `SectionCta` ("Build your collar" → `#customize`, GA `cta_click` tagged per location) after the how-it-works timeline, the features bento, the gallery mosaic and the reviews section.
- **Reviews section:** new `ReviewsSection` before the buy card — rating chip, one featured quote and two supporting quotes (asymmetric, no equal 3-up), from the existing `products.pdp.reviews` + `PDP_REVIEW_*` constants. Those are still hard-coded; replace with real, verified reviews before using them in schema.
- **Newsletter consent:** `NewsletterSignup` and `ScratchGiftWidget` now require an explicit consent checkbox; `/api/newsletter` rejects requests without `consent: true` (400) and sets `acceptsMarketing` from it instead of always `true`.

## 2026-10-19 — "Browse every charm" grid removed from charm pages

- Removed the all-charms grid (`CharmCard` list) from `ProductPageShell`. It was the only internal-link path to the individual charm PDPs (`/products/charm-<letter>-<colour>`) for search crawlers; those URLs are still in the sitemap if listed there. `CharmCard.tsx` and the `products.pdp.allCharms` strings are now unused and left in place.

## 2026-10-19 — LandingFooter redesigned

- Footer is now a dark `bark` rounded card (`max-w-[1152px]`, 32px radius) inset on a cream strip: logo, tagline, handwriting "swap" note in sage and translucent pills on the left; three link columns on the right with cream-toned links and an underline on hover; thin divider and muted copyright/contact row. Inline styles and JS hover handlers replaced with classes. Copy and links unchanged. Used on every page that renders `LandingFooter` (landing, PDP, FAQ, cart, checkout).

## 2026-10-19 — ComparisonTable layout fixed

- Cards now span the full 1152px content width (the 920px cap is gone) in two equal columns. The collar image floats at the top-right of the PawsCharm card instead of taking a tall block, so the competitor card no longer has a large empty gap (image sized 330×250 on md+); both lists are bottom-aligned with matching rows, and the VS badge sits on the seam, vertically centred.

## 2026-10-19 — Section content width unified at 1152px

- `FeaturesStrip`, `GalleryMosaic`, `NewsletterSignup` (card) and `LandingBuySection` had inner boxes of 1200px / 1112px sitting inside the section's own `px-6`, so their content was wider/narrower than the nav pill, hero and the other sections (1200px container minus `px-6` = 1152px). All four now use `max-w-[1152px]`.

## 2026-10-19 — Hero card width matches the page container

- `PhotoHero` card max width is now 1152px (the content width of the 1200px / `px-6` container every other section and the nav pill use), down from 1400px; it still shrinks to fit the viewport height. Docs that mention the card limit: see the `PhotoHero` row in `components/common.md`.

## 2026-10-19 — Rest of the product page sections restyled

- `ProductStorySection`: photo pair (large frame + tilted overlapping second photo `hero-dsc02225.jpg`), pill eyebrow, roomier spacing.
- `ProductValueShowcase`: value badges are now pills with a sage check, bowed around the product (md+) instead of boxed columns; the product sits on soft drifting colour blobs (`animate-drift-*`); the `useWindowWidth` mobile/desktop branch was replaced by a CSS grid.
- `ComparisonTable`: two flat rounded cards (PawsCharm side tinted sage and wider, competitor side `surface-2`), row dividers, VS badge between them; shadow and inline styles removed.
- `FAQ` (also on the landing page): two columns on lg — heading (+ CTA) pinned on the left, accordion on the right; inline styles replaced with classes.
- All section eyebrows use the same soft pill. `About` and `PhotoSlider` had already been restyled.

## 2026-10-19 — About bento restyled

- `About` cards (used on the PDP and `LandingPageV2`): flat (no drop shadow), 28px radius, roomier padding and min-height, eyebrow as a soft pill, 26px heading and lighter 15px description in `bark-light`, sage tint via `color-mix` instead of raw rgba, inline `style` objects replaced with classes (`cn`, `object-contain object-right`). Header heading now uses the standard `section` size (the `md:text-[48px]` override was dropped).

## 2026-10-19 — Collar configurator: no preselected variant

- `useCollarConfigurator` no longer defaults `selectedColor` / `selectedSize` (colour tiles and sizes start unselected on the PDP and the landing buy card). New `canAddToCart` flag (colour chosen and, if the collar has sizes, size chosen) disables the add-to-cart button — which shows "Select color and size to buy" (`products.configurator.selectOptionsToBuy`) — and guards `buildCollarBundleLines` / `addCollarCharmToCart` so no arbitrary variant can be added. Changing colour keeps the size only if the new collar offers it, otherwise clears it.
- Not changed: the separate leash PDP (`LeashContext`) still defaults its colour/size; the 3D preview still shows the matched collar.

## 2026-10-19 — Collar configurator panel restyled

- Shared `CollarConfigurator` parts (used on the PDP and the landing buy card) moved from inline styles to Tailwind classes and refreshed: review chip + name/price stack, field labels with a value pill, rounded colour tiles with a selected border + check badge, sizes as a segmented control on a `surface-2` track (bark-filled selection), taller `h-14` add-to-cart using `hover:bg-sage-dark` instead of JS hover handlers/hex, and softer trust pills. Behaviour and props unchanged; the charm decorator panel, stepper, reviews and accordion were not touched.

## 2026-10-19 — Animated gradient behind the buy section

- `LandingBuySection` now has four blurred brand-colour blobs (sky, blossom, sage, honey) drifting slowly behind the 3D collar and configurator, faded out top and bottom with a CSS mask. New `drift-a/b/c` keyframes + `.animate-drift-*` classes in `globals.css` (transform-only, 18–28s loops); disabled under `prefers-reduced-motion` via `motion-reduce:animate-none`.

## 2026-10-19 — GalleryMosaic section added

- New `GalleryMosaic` (`components/landing/`) between `FeaturesStrip` and `LandingBuySection`: centred heading + a 7-photo bento mosaic (2 cols on phones, 4 on md+, spans tile with no gaps) built from existing studio photos plus `timeline-dog-3.jpg`. Tiles use `data-animate="card"` and a slow hover zoom. Copy under `landing.gallery` in `lt.json` / `en.json`.

## 2026-10-19 — HowItWorks photo stack grown to four cards

- Two new Gemini-generated portraits (`timeline-dog-3.jpg`, `timeline-dog-4.jpg`) join the existing two in a fanned four-card stack, driven by a `PHOTO_CARDS` array in `HowItWorks.tsx`; new `dog3Alt` / `dog4Alt` strings in `lt.json` / `en.json`. Prompts and lessons are in `docs/photography.md`.

## 2026-10-19 — PhotoSlider ("Your colorful moments") restyled

- Video cards are larger (280×440 desktop, 240×380 phones) with the product info moved into a frosted-glass chip overlaid at the bottom of the video (thumb, name, price, add-to-cart) instead of a strip underneath.
- The faded cream overlay on inactive cards is gone (inactive cards sit at 97% scale instead); the playing card shows a story-style progress bar driven by `timeupdate` (ref-based, no re-renders). Add-to-cart button uses lucide `Plus`/`Check` and classes instead of inline styles. The PDP video-only usage is unchanged. No drop shadows or bottom gradient on the cards or the chip. Heading and description are centred and stacked.

## 2026-10-19 — FeaturesStrip redesigned as a bento grid

- The six feature items are now frosted-glass bento tiles (4+2 / 2+4 / 3+3 on lg, 2 cols on md, 1 col on phones) with icon tile top-left and title + description bottom-aligned; hover lifts the tile. Tiles use `data-animate="card"` for the GSAP stagger.
- Section background moved off inline hex to `from-sky/35 to-sky`. 3D collar showcase and floating stickers unchanged. Titles stay `<p>` because the global unlayered `h1–h6` rule overrides Tailwind font utilities.

## 2026-10-19 — Card features as badges

- `ProductCard` features are now wrapping sage-tinted pill badges (check icon + text) instead of a stacked list.

## 2026-10-19 — HowItWorks section redesigned

- Two-column grid: heading + photo pair pinned (`lg:sticky`) on the left, a vertical timeline on the right (one gradient rail, a node per step, last node pulses; uppercase week label in `interactive-text`, display-font step titles, no pill chips). Steps use `data-animate="card"` for the existing GSAP stagger. Heading uses the standard `section` size.
- LT week labels were still English ("Week 1"); now "1 savaitė" / "4 savaitė" / "8 savaitė".

## 2026-10-19 — Product card features replace charm swatches

- `ProductCard` no longer shows the row of charm colour swatches; it lists three check-marked features per product type (collar / leash / charm), from `products.card.features` in `lt.json` / `en.json`. The Shopify `features` metafield is empty on all products, so copy is per type, not per product.
- Removed the `charmColorTitle` message key. `useAvailableCharmSwatches` is now unused by `ProductCard` (hook left in place).

## 2026-10-19 — Rating star contrast

- New token `--color-honey-dark` (`#E5AE1C`, `fill-honey-dark`/`text-honey-dark`) for stars on light chips; `ProductCard`'s rating star uses it because pale `honey` was nearly invisible on the grey chip. `ReviewStars` (PDP header chip, testimonial cards) now uses it too.

## 2026-10-19 — Product card hover image carousel

- New `HoverImageCarousel` (`components/storefront/`, client): when a mouse hovers a catalog card's media it crossfades through the product's gallery (first 4 images, 1.1s each) with a dot indicator, and resets on leave. Extra images mount only after first hover; touch and `prefers-reduced-motion` keep the static first image.
- `CatalogCardMedia` takes an optional `images` prop (uses the carousel when 2+ images); `ProductCard` passes `product.images` for `ProductDetail` items.

## 2026-10-19 — ProductGrid heading size

- Dropped the `text-[32px] md:text-[48px]` override on the ProductGrid H2 so it uses the standard `DisplayHeading` `section` size (30px / 40px md+).

## 2026-10-19 — Hero text tweak

- `PhotoHero` overlay: default left padding cut to 48px (grows to clear the video widget only when the card margin is small, 84px reference) and the lg+ H1 enlarged to `clamp(2.25rem,4.6cqw,4.75rem)`.

## 2026-10-19 — Header (`LandingNav`) redesigned

- Frosted-glass floating pill (`bg-cream/80` + blur, inner highlight, tinted shadow that strengthens after 8px scroll). Height is unchanged (92px phones, 94px md+) because `PhotoHero`'s negative top margin depends on it.
- Desktop: 3-column grid centres the links; active page gets a soft pill + sage dot (`aria-current`); CTA is now the dark `PrimaryButton`. Icons are lucide (`Gift`, `ShoppingBag`) in a shared `NavIconButton`.
- Phones: logo + gift + cart + dark hamburger; language switcher moves into the menu below `sm`. Menu overlay rebuilt with class-based transitions (no inline styles), numbered display links, a full-width sage CTA and footer row.
- `LanguageSwitcher` restyled as a hover chip. No new deps, fonts or i18n keys.

## 2026-10-19 — Hero restyled as an inset card (reference: Aurelia hero)

- `PhotoHero` is now a rounded inset photo card on a honey→cream→sage gradient: white headline over a bark gradient at the
  bottom-left, two chips (handmade in Vilnius, free shipping over the threshold), subheading, a filled sage CTA plus an outlined
  "browse charms" CTA, and a thin crosshair frame (`HeroHotspot`) calling out the EDIS collar ("Swap letters in 5 seconds").
  Phones and tablets stack the text under the photo; the overlay layout starts at 1024px and the hotspot at 1280px.
- Phones use the same 16:9 photo as desktop (the 4:5 crop was removed); headline line-height raised to 1.18 so descenders and the "ų" hook no longer touch the next line.
- LT H1 shortened to "Antkaklis šuniui su vardu" (still the head keyword phrase); "per 5 sekundes" moved into the subheading.
- Text is sized in container-query units and the left padding adapts so it never collides with the fixed bottom-left video widget.
- New `landing.hero` keys in lt/en: subheading, secondaryCta, chipHandmade, chipShipping, hotspot.

## 2026-10-19 — Photo hero replaces the 3D scroll hero

- Homepage hero is now `components/landing/PhotoHero.tsx`: the Gemini park-moment photo full-bleed on desktop (headline left over a
  cream scrim) and a 4:5 crop on phones with the headline below; one H1, same CTA and `hero_buy_now` GA event, new
  `landing.hero.imageAlt` translations (lt/en). It loads one priority image instead of three.js, which should also cut main-thread time.
- `ui/hero-floating.tsx` (pinned GSAP + 3D collar) is no longer rendered but was left in place for an easy rollback.
- Fixed a visible cream seam under the top bar: the sticky nav is 92px (phones) / 94px (md+) tall, so the hero's negative top margin
  must match exactly; verified 0px gap at 390, 768, 1024 and 1440 wide.

## 2026-10-19 — Hero cover images and Shopify catalog cleanup

- Added three hero cover images in `public/hero/` (desktop, alternate, 4:5 mobile crop) generated with Gemini from real product
  references; prompt and settings in `docs/photography.md`. Not yet wired into the hero component.
- Shopify store data (not code), done via the Admin API: rewrote collar, leash and both charm descriptions (removed the old
  "Pawlette" brand name and the unsupported "magnetic" claim, fixed a typo, added engraving/size/handmade facts the site already
  states), filled SEO title and description on all four products, added Lithuanian alt text to the 15 collar and leash images,
  and set SKUs on all 320 variants (`PAWS-COL-<colour>-<size>`, `PAWS-LSH-<colour>`, `PAWS-CHS-…` small and `PAWS-CHL-…` large charms).
- Product titles were deliberately not changed: the storefront derives slugs and lookups from them. Inventory tracking is still off
  for collars and leashes (zero-stock variants remain purchasable); that is a business decision left open.

## 2026-10-19 — Meta domain verification tag

- Added `facebook-domain-verification` to the root layout metadata (`verification.other`), so it renders in the
  static `<head>` of every page, including the home page. Needed to verify pawscharm.com in Meta Business
  Settings (Brand safety → Domains) before configuring events for ad optimisation. The value is a public tag.

## 2026-10-19 — two Lithuanian buyer guides for AI and search visibility

- OpenSEO's AI visibility check (ChatGPT, Gemini, Google AI Overviews; 14 answers) named PawsCharm in 4:
  on shopping questions ("where to find / compare / best for everyday use"), never on the informational
  ones ("how to choose", "what to check when ordering"). Added two server-rendered guides for those gaps:
  `/guide/kaip-isrinkti-antkakli-su-vardu` and `/guide/ka-patikrinti-uzsakant-antkakli-su-vardu`
  (answer-first intro, FAQ, Article + FAQPage + BreadcrumbList JSON-LD, comparison table).
- Claims only repeat what the site already states (S/M/L sizes, engraving at checkout, charms in ~5 s,
  handmade in Vilnius, free shipping threshold); material comparisons are labelled as general guidance.
- New shared building blocks in `src/components/guide/` (`GuideLayout`, `GuideBlocks`) and
  `src/lib/guide-schema.ts`. Added sitemap entries, two footer links (`chooseCollar`, `orderChecklist`)
  and `llms.txt` lines. Existing guides were not refactored onto the new components.
- Re-run the AI visibility check in a few weeks to see whether mentions on the informational prompts change.

## 2026-10-19 — orders-paid webhook logging

- `/api/shopify/orders-paid` now logs one line per delivery (rejected signature, skipped with reason,
  or processed with the per-pixel Conversions API result). Only the order number and event id are logged,
  never customer data, so webhook deliveries can be checked in Vercel runtime logs (a successful run
  previously left no trace there).

## 2026-10-19 — second Meta pixel moved into the business portfolio

- The personal pixel `1738084163919588` could not get a Conversions API token (Meta requires a business
  portfolio admin). Replaced the default second pixel with `3252638168278408`, owned by "Prosto Rička's
  Business" and connected to ad account `1429766462703402` ("PawsCharm account", EUR). Both defaults live in
  `MetaPixel.tsx` and `meta-capi.ts` and can be overridden with `NEXT_PUBLIC_META_PIXEL_ID_SECONDARY`.
  The old personal pixel and ad account `2759794937618469` are no longer used.

## 2026-10-19 — Purchase events to Meta via Shopify webhook

- Checkout runs on Shopify's domain, so the browser pixel never saw purchases (Shopify had 8 orders,
  Meta 0 `Purchase`). New `POST /api/shopify/orders-paid` verifies Shopify's HMAC and sends a
  `Purchase` to the Conversions API (`src/lib/meta-purchase.ts` maps the order; hashed email, phone,
  name, city, zip, country; order-derived `event_id` so Shopify retries dedupe).
- Consent gate: on add-to-cart the storefront writes `meta_consent`, `meta_fbp`, `meta_fbc` and
  `meta_event_source_url` to the Shopify cart (`syncMetaCartAttributes` in `src/lib/cart.ts`) only when the
  visitor accepted cookies. The webhook sends only orders carrying `meta_consent=granted`; others return
  `{ sent: false, reason: 'no-consent' }`. Shopify test orders are skipped.
- `sendMetaCapiEvent` now returns per-pixel results and posts to both pixels when each has a token
  (`META_CAPI_ACCESS_TOKEN`, `META_CAPI_ACCESS_TOKEN_SECONDARY`); `META_CAPI_TEST_EVENT_CODE` routes
  events to Events Manager's Test events tab. Signature check moved to `src/lib/shopify-webhook.ts`.
- Hardening: purchase event ids are now an HMAC of the order id (unguessable, still stable across
  Shopify retries), and `/api/meta-events` accepts only `ViewContent`, `AddToCart` and `InitiateCheckout`,
  rejecting `Purchase` and ids starting with `purchase-`, so a visitor can't forge or pre-empt a purchase.
- Verified: 12 unit tests (mapping, hashing, consent, signatures), route behaviour on a production
  build (401/400/405, skipped, rejected-by-Meta 502 with a fake token), and in the browser against the
  real Shopify cart (attributes present after accepting cookies, absent after declining).

## 2026-10-19 — Shopify catalog: webhook revalidation + server-rendered landing products

- New `shopifyCatalogClient` (`src/lib/shopify.ts`): read-only Storefront client whose
  server requests go through Next's data cache, tagged `shopify` (5 min `revalidate` as a
  backstop). Only `getCollars`, `getCharms`, `getLeashes` and `getCollectionProductHandles`
  use it. `shopifyClient` stays uncached for mutations, carts and account calls.
- New `POST /api/shopify/revalidate`: verifies Shopify's HMAC (`SHOPIFY_WEBHOOK_SECRET`) and
  calls `revalidateTag('shopify', 'max')`, so price and stock edits appear on the next visit.
  Register it in Shopify Admin > Settings > Notifications > Webhooks for products/create,
  products/update, products/delete, collections/update, inventory_levels/update.
- Server renders no longer use the per-instance in-memory memos (`CACHE_TTL_MS` is 0 on the
  server; `getLandingProducts` skips its Map on the server); browsers keep them.
- Homepage fetches `getLandingProducts(locale)` on the server and passes `initialProducts`
  to `LandingPage`, so the product grid is in the first HTML (0 -> 6 product mentions;
  previously loaded only after hydration).
- Hardening: the homepage now `notFound()`s any `[locale]` other than `lt`/`en` before fetching,
  and `getLandingProducts` no longer writes its per-locale memo on the server, so arbitrary URL
  segments can't grow server memory.

## 2026-10-19 — Lithuanian SEO copy for the "antkaklis su vardu" cluster

- Search Console (28 days) showed "antkakliai šunims su vardu" at position ~4 and
  "šuns antkaklis su vardu" at ~10, while `/products` and the collar PDP sat at
  positions ~60 for generic terms. Tuned copy around the name-collar phrasing:
  LT homepage H1 (`landing.hero.heading` in `lt.json`) and meta description,
  `/products` title and description, and the collar parent PDP title and description
  (`buildProductSeoTitle` / `buildProductSeoDescription` in `src/lib/seo.ts`).
- Titles and descriptions were checked to stay under Google's display limits; the PDP
  description is kept short because `clampDescription` truncates mid-sentence.

## 2026-10-19 — fix Vercel build: stale `Accordion` prop

- The composition-patterns refactor removed `isMobile` from `Accordion`, but
  `PavadeliaiPageContent` and `ProductsPageContent` still passed it, failing
  `next build` type-check on Vercel. Removed the prop at both call sites.
  Run `npx tsc --noEmit` before pushing.

## 2026-10-19 — second Meta Pixel

- `MetaPixel` now initialises two pixel IDs (`NEXT_PUBLIC_META_PIXEL_ID` and
  `NEXT_PUBLIC_META_PIXEL_ID_SECONDARY`, defaulting to `1738084163919588`). Client-side
  events (`PageView` and `trackMetaEvent`) reach both. The Conversions API mirror
  (`src/lib/meta-capi.ts`) still posts to the primary pixel only.
- The pasted raw snippet and its `<noscript>` image were deliberately not used: they fire
  before cookie consent. The second pixel loads behind the same consent gate.

## 2026-10-19 — single H1 on the homepage

- OpenSEO audit flagged two H1s on `/en`: the hero headline plus the product title in
  the `#customize` buy section (`CollarConfigurator.Header`, which always rendered an H1).
  `Header` now takes `as?: 'h1' | 'h2'` (default `h1`, so product pages are unchanged) and
  `LandingBuySection` passes `as="h2"`.
- Audit's noindex (9 single-letter charm variant pages) and canonical
  (`pawcharms-pakabuciai` -> `charm-charms`) notes are intentional; left as is.

## 2026-09-20 — vault initialised

- Project brain scaffolded from the shared `.project-brain` template: vault,
  root shims (`AGENTS.md` / `CLAUDE.md` / `.cursorrules`), and the three Claude
  Code hooks that keep this vault in sync.
