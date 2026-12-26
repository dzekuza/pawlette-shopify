---
tags: [meta, session-log]
updated: 2026-12-26
---

# Session log

Append-only record of **what each working session changed and where it left the
project**. Newest first. Keep entries short (3–6 lines). Notable user-facing or
architectural changes also go in [[changelog]] / [[decisions-log]]; the live
snapshot lives in [[status]].

Entry format:

```
## YYYY-MM-DD HH:MM — one-line summary
- **Changed:** files / areas touched and why
- **Status:** what works now, what is half-done
- **Next:** the first thing to do next session
```

## 2026-12-26 — charm discount corrected, M collar fix ready
- **Changed:** the Shopify large charm discount now covers the whole product (live); `main` merged into PR 17.
- **Status:** 20 test carts right: five charms free with any collar, the sixth €3.99, none free without a collar.
- **Next:** merge PR 17.

## 2026-12-26 — bottom bar button opens the collar page
- **Changed:** link in `StickyCTA.tsx`, `/products` to the collar page.
- **Status:** live in LT and EN (PR 29).
- **Next:** nothing left.

## 2026-12-26 — calmer product cards
- **Changed:** `ProductCard.tsx`, `sizes` prop in `CatalogCard.tsx`, full-width phone row in `ProductGrid.tsx`.
- **Status:** checked in Chromium from 360 to 1280px, not in Safari. Live (PR 27).
- **Next:** look at it in Safari and on a phone.

## 2026-12-26 — sharper pictures in the charm scroll section
- **Changed:** `public/sequences/charm-mounting/` (WebP replaced by larger AVIF), `CharmMountingSequence.tsx`, `useScrollSequence.ts`, `sequence.py` in the gitignored model folder. Reason in ADR-0011.
- **Status:** checked in Chromium at desktop and phone width, not in Safari or on a real phone. After review, `useScrollSequence` keeps only 11 frames decoded. Live (PR 27).
- **Next:** look at it in Safari and on a phone.

## 2026-12-26 — new charm product pictures
- **Changed:** in the gitignored model folder: `charm_scenes.py` (new), ten shapes and an open S in `sheet_letters.py`, `renders/charms/`, `renders/website/charms-*.webp`. No site code.
- **Status:** shapes and colours checked against the sheet and the hex table. Uploaded to both charm products after Rysard's yes; seen on the live landing card.
- **Added later:** `charms-flatlay`, a styled flat lay after Rysard's reference, meant as the first picture on the card.
- **Also:** old dog photos on both charm products swapped for Rex and Hana.
- **Also:** the same two photos taken off the leash product; it has no dog photo now.
- **Next:** the leash has its dog photo now (no padded handle). The padded handle is out of all Shopify pictures (live) and out of the site texts (live, PR 28). 3D viewer, AR and picker tiles still use the older, slimmer letters.

## 2026-12-26 — exact Blender collar in ten landing dog photos
- **Changed:** `HowItWorks.tsx` and `GalleryMosaic.tsx`, `howItWorks` alts in `lt.json`/`en.json`, ten pictures in `public/gallery/`. In the gitignored model folder: `worn_collar.py`, `worn_blend.py`, `worn_setup.json`, `export_dogs.cjs`, smoother S and T in `sheet_letters.py`, strap width fixed in `dog_refs.py`.
- **Status:** checked in Chromium on desktop and at 375px, not in Safari. PR 25 merged and live; checked on pawscharm.com at desktop and phone width.
- **Next:** the small charm tiles go live with PR 26 (`feat/product-page-mobile`), not in a pull request of their own.

## 2026-12-26 — mute button on the floating video
- **Changed:** `StickyVideoWidget.tsx`, two labels in `lt.json`/`en.json`.
- **Status:** on branch `feat/product-page-mobile`, not live. Checked in Chromium, not in Safari.
- **Next:** Rysard reviews the branch.

## 2026-12-26 — six new dog photos in the landing gallery
- **Changed:** `GalleryMosaic.tsx`, gallery alts in `lt.json`/`en.json`, new pictures in `public/gallery/` (about 0.7 MB). In the gitignored model folder: `sheet_letters.py`, `dog_refs.py`, `recolour_dog.py`, `renders/dogs/`.
- **Status:** names, size and colours checked; checked in Chromium on desktop and at 375px. Local only, not committed. Growly stopped once with a 429: its project is close to the monthly spending cap.
- **Next:** Rysard's opinion. The letters in the 3D viewer, AR and the picker tiles (`charms.glb`) are slimmer than the real charms.

## 2026-12-26 — staggered desktop gallery
- **Changed:** new `MosaicGallery`; `CollarPhotoGrid` and `CharmPhotoGrid` use it; the 3D tiles always fill their parent (no more `variant`), `Collar3DGalleryTile` takes `fitMargin`; charm photos now open the lightbox.
- **Status:** build and types pass; checked in Chromium at 1280, 1024, 768 and 375px. Not checked in Safari. On branch `feat/product-page-mobile`, not live.
- **Next:** Rysard's opinion, mainly on the smaller 3D collar.

## 2026-12-26 — phone layout for product pages, colour cards
- **Changed:** new `PeekGallery`, `ProductIntro`, `ProductHighlights`, `PurchaseAssurance`, `MobileBuyBar`, `StickyAddToCart`, `ColorOptionCard`, `useScrolledPast`; both buy panels, both galleries, `ConfiguratorSections`, `CharmColorPicker`, `CharmSizePicker`, messages. `useSwipeGallery` removed (unused).
- **Status:** types and build pass; ESLint has 2 older errors (`CharmDecoratorPanel`, `Collar3DModal`). Checked in Chromium at 375px and 1280px. Not checked in Safari or on a real phone. On branch `feat/product-page-mobile`, not live.
- **Next:** Rysard's opinion. `CollarSwatchPreviews` is no longer used; delete it if the photo cards stay. The dev server on port 3011 kept serving old CSS (title at the bottom of the desktop panel); the production build is right.

## 2026-12-26 — charm tiles in the real colours
- **Changed:** new `charm_tiles.py` (gitignored), `public/charms/tiles/` (150 files, about 0.6 MB), `src/lib/charmTiles.ts`; `getCharms` in `src/lib/shopify.ts` uses the tile first; `CharmColorPicker` no longer enlarges the picture.
- **Status:** build, types and lint pass; checked in Chromium on the collar and charm pages, desktop and phone width. On branch `feat/product-page-mobile`, not live.
- **Next:** Rysard's opinion. The round colour dots next to the tiles are still the pale site colours; the cart shows the old Shopify photos; the star in `charms.glb` has torn faces inside its hole (the tile uses a clean one).

## 2026-12-26 — new 3D collar in the viewer and on scroll
- **Changed:** new `web_collar.py` (gitignored) makes `collar-buckle.glb`, `collar-strap-flat.glb` and `src/lib/collar-opening.json`; `Collar3D*`, `CollarSwatchPreviews`, `ProductValueShowcase`; new `ScrollCollar`, `ScrollCollarScene`, `OpeningCollarModel`, `Collar3DLights`, `lib/collarOpening.ts`, `lib/charmBend.ts`, `lib/collar3dLighting.ts`.
- **Status:** types pass; the full build passes in the main folder and on Vercel (a local build in the worktree stops at page data, it has no shop settings). Checked in Chromium on desktop, at phone width and with reduced motion. Not checked in Safari, on a real phone, or in AR on an iPhone. PR 24, merged.
- **Next:** live since 2026-12-26. The main folder still has the merged collar files as uncommitted changes, next to the logo files (PR 23) and unpublished notes; when moving it to `main`, keep the notes.

## 2026-12-25 — animated logo in the header
- **Changed:** `components/shared/AnimatedLogo.tsx` + `logo-paths.ts` (new), `LandingNav.tsx`, `globals.css`.
- **Status:** build, types and lint pass; hover, page changes, phone width and reduced motion checked in Chromium, not in Safari. Plays on every page change. PR 23, live since 2026-12-26.
- **Next:** look at it in Safari and on a phone. The main folder still has the same logo files uncommitted; they are identical to `main`.

## 2026-12-26 — leash and collar pictures live in the shop
- **Changed:** Shopify only, no app code. Leash pictures replaced with the padded-handle version plus a handle close-up; five collar colour pictures linked to all 15 collar variants; all-colours photo is the collar's main photo. Older photos kept.
- **Status:** checked live on the landing page and both product pages. Charm card unchanged by Rysard's choice. Notes not committed.
- **Next:** a real photo of the padded handle from Rysard, to replace the guessed shape.

## 2026-12-25 — PR 22 merged, 3D leash and pictures
- **Changed:** merged the charm scroll section; new `leash.py`, `pawcharms_leash.blend`, `glb/leash.glb` and six pictures in `collar-customiser/blender/reference-model/` (gitignored); [[product-images]] updated. These notes are not committed yet.
- **Status:** section live on the Lithuanian and English collar pages (not checked in Safari or on a real phone). Leash pictures uploaded to Shopify, one per colour variant plus a hook close-up, checked live on `/pavadeliai` and the LT leash page (dog photos kept, old blue studio photo taken off the product, file still in Shopify); the hook was rebuilt with a real gate after Rysard said the opening part was missing, and all six pictures and the GLB were made again.
- **Next:** Rysard confirmed the website leash facts; the leash was modelled again (1.5 m, 20 mm, padded handle). He approves the handle and picks new photos for the collar and charm landing cards, then they go to Shopify.

## 2026-12-25 — film ending shows sizes S, M, L
- **Changed:** `collar-customiser/film/intro/` (gitignored): shot G, its heading and sounds; no app code.
- **Status:** all four films exported again, file checks pass. M and L follow the supplier sheet, S is 80 mm shorter than M (site sizes).
- **Next:** Rysard's opinion on the ending, and which product facts are right (see [[status]]).

## 2026-12-25 — animated headings in the introduction film
- **Changed:** `collar-customiser/film/intro/` (gitignored): new `lettermotion.py`, letter sounds in `score.py`, font Luckiest Guy from `public/`; no app code.
- **Status:** all four films exported again, file checks pass; the previous versions are in `out/calm-titles/`. Not published.
- **Next:** Rysard chose the animated titles as final (2026-12-25); publishing is his decision.

## 2026-12-25 — product introduction film
- **Changed:** new film project in `collar-customiser/film/intro/` (gitignored, own README); no app code.
- **Status:** 20 s film exported in Lithuanian and English, wide (1920×1080) and vertical for Instagram (1080×1920), with original music; file checks pass. Not on the site or social media.
- **Next:** Rysard watches it with sound and says what to change.

## 2026-12-25 — scroll section and product image guide
- **Changed:** `CharmMountingSequence`, `useScrollSequence`, LT/EN texts and `public/sequences/charm-mounting/` on branch `feat/charm-scroll-sequence`; new [[product-images]] guide, linked from `CLAUDE.md`, the vault and agent memory.
- **Status:** build, types and lint pass; checked on six screen types in Chrome, not in Safari or on a real phone. Pull request opened, nothing live.
- **Next:** Rysard reviews the pull request.

## 2026-12-25 — 3D collar, charms and website pictures
- **Changed:** new Blender files, GLBs and renders in `collar-customiser/blender/reference-model/` (gitignored); no app code.
- **Status:** models and GLBs done. 11 web pictures (WebP) in `renders/website/`: ten made in Growly from the 3D drafts and checked, one straight from Blender. Rysard said the colours were wrong, so all 11 were recoloured to the supplier strap photos; two AI lifestyle tests (dog, hands) were added after that, then a 7 s loop video of the charms sliding onto the strap, made from the real 3D models (second version: strap kept straight and shorter, as Rysard asked) (navy `#1A3A55`, blue `#8DDBE3`, lilac `#B6A7D7`, pink `#EFCDC6`, yellow `#F4C93D`). The full Blender render was stopped because the Mac ran out of memory. Nothing uploaded to Shopify or added to the site. `collar-customiser/blender/recovered-session-2026-12-25.blend` is a safety copy of the Blender scene that was open before.
- **Next:** Rysard picks which pictures go on the collar page.

## 2026-12-25 — product page sections redesign
- **Changed:** collar, leash and charm product pages below the builder.
- **Status:** build passes; PR 21 from `feat/product-page-story`; review fixes applied.
- **Next:** Shopify large-charm discount, then PR 17.

## 2026-12-25 — charm page fixes merged
- **Changed:** title spacing, charm-shaped colour picker and size-free charm title went to `main`.
- **Status:** build passed; deploys through Vercel.
- **Next:** Shopify large-charm discount, then PR 17.

## 2026-12-25 — charm page title
- **Changed:** size suffix stripped from the charm page name on the site.
- **Status:** uncommitted, same branch as the swatch and spacing fixes.
- **Next:** commit and open a pull request when Rysard says.

## 2026-12-25 — charm colour picker shows charms
- **Changed:** `CharmColorPicker` shows charm photos instead of colour dots.
- **Status:** uncommitted, same branch as the title fix.
- **Next:** commit and open a pull request when Rysard says.

## 2026-12-25 — product title line height
- **Changed:** collar, charm and leash product titles: line height 1.2.
- **Status:** uncommitted on `fix/product-title-line-height`; PR 19 merged.
- **Next:** commit and open a pull request when Rysard says.

## 2026-12-25 — skill telemetry off in both copies
- **Changed:** `.claude/skills` scripts no longer report usage; PR 18 had only covered `.agents/skills`.
- **Status:** all 14 scripts off; merged from `chore/disable-skill-telemetry`.
- **Next:** PR 18 review comments on hooks and buttons are still unfixed.

## 2026-12-25 — PR 18 merged
- **Changed:** landing polish, agent files and hook hardening went to `main`.
- **Status:** deploys through Vercel. PR 17 stays open until the Shopify discount is fixed.
- **Next:** fix the discount, merge `main` into PR 17.

## 2026-12-25 — agent hooks and skills hardened
- **Changed:** both vault hooks no longer build Python code from file contents; Shopify skill scripts never report usage.
- **Status:** hooks tested with a hostile marker file. Reinstalling the skills would undo the reporting change.
- **Next:** unchanged, see [[status]].

## 2026-12-25 — landing UI polish
- **Changed:** `LandingNav`, `LanguageSwitcher`: light background on language, gift, cart. `GalleryMosaic`: bottom padding. `HowItWorks`: sticky photos no longer cover the button. Gallery: three leash photos out, Edis and Meta studio photos in (six tiles). `PrimaryButton`: hover slide animates `translate`, and the other `transition-[transform]` lists too. Footer surround is white; footer is four columns from 1024px.
- **Status:** checked on localhost:3011; pushed on `fix/landing-ui-polish`, not merged.
- **Next:** open a pull request and merge when Rysard says.

## 2026-12-25 (late night) — English cart
- **Changed:** cart page, cart drawer, upsell colour labels, language routing (see [[changelog]]).
- **Status:** build passes; cart checked in both languages on a local build with real Shopify carts. Not merged.
- **Next:** merge; decide on the charm size for M collars (see "Next up" in [[status]]).

## 2026-12-25 (late night) — PR 15 merged
- **Changed:** nothing new in code; PR 15 (colour names, leash button text) merged to main and deployed.
- **Status:** live; see [[status]].
- **Next:** English cart: names in the drawer and the "View full cart" link.

## 2026-12-25 (late night) — English colour names and leash button text
- **Changed:** `pdpConstants.ts`, `ConfiguratorSections.tsx` (see [[changelog]]).
- **Status:** build and lint pass; leash and collar pages checked in both languages on a local build. Not merged.
- **Next:** merge, then check the live pages.

## 2026-12-25 (late night) — PR 14 merged
- **Changed:** nothing new in code; PR 14 (leash colour buttons) merged to main and deployed.
- **Status:** live; see [[status]].
- **Next:** English colour names on `/en` product pages and the "colour and size" text on the leash button.

## 2026-12-25 (late night) — Leash colour buttons
- **Changed:** `ConfiguratorSections.tsx`, `useCollarConfigurator.ts` (see [[changelog]]).
- **Status:** build and lint pass; leash and collar pages checked in a local browser. Not merged.
- **Next:** merge, then check the live leash page.

## 2026-12-25 (late night) — Fonts stored in the project
- **Changed:** `src/app/fonts/` (new), `src/app/layout.tsx` (see [[changelog]]).
- **Status:** build passes; text widths in every weight and element sizes on `/faq` are the same as live; the same two files are preloaded. Merged as PR 13 and live; the live font files are the ones in the project.
- **Next:** see "Next up" in [[status]].

## 2026-12-25 (late night) — Ten confirmed product facts, Lithuanian letters in the name field
- **Changed:** `messages/*.json`, `/faq`, guides, `catalog.ts`, `seo.ts`, `productTranslations.ts`, `llms.txt`, `pricing.md`, chat prompt; new `lib/charm-letters.ts` used by the three name fields (see [[changelog]]).
- **Status:** build passes; FAQ data matches the page on 21 local pages; "Žara" gives ZARA on the collar and charms pages. Merged as PR 12 and live: 22 live pages have no old claims, 21 pages show all their FAQ data, 14 pages sent to IndexNow. Rysard corrected the charm description in Shopify.
- **Next:** paste the updated chat prompt into the widget.

## 2026-12-25 (late night) — Slip-on charm wording, linen pouch removed
- **Changed:** `messages/*.json`, `productTranslations.ts`, `seo.ts`, `catalog.ts`, `/faq`, guides, `llms.txt`, `pricing.md`, chat prompt (see [[changelog]]).
- **Status:** build passes, changed files lint clean, 22 pages of the local production build have no old wording. Merged as PR 12.
- **Decided:** Rysard confirmed the charms are not magnetic; the word is removed from all site copy, `llms.txt`, `pricing.md` and the chat prompt.
- **Next:** nothing; Rysard updated the chat widget prompt on 2026-12-25.

## 2026-12-25 (late night) — Home page FAQ data and Lithuanian DEET note
- **Changed:** `app/[locale]/page.tsx`, `seo.ts`, both product routes, `messages/*.json` (see [[changelog]]).
- **Status:** merged as PR 11 and live. On 21 live pages all FAQ data is visible on the page; `/`, `/en` and the Lithuanian leash page submitted to IndexNow.
- **Next:** see "Next up" in [[status]].

## 2026-12-25 (late night) — Own text for leash and charm pages
- **Changed:** `lib/product-faq.ts` (new), `FAQ`, `ProductPageShell`, `ProductValueShowcase`, `About`, `seo.ts`, `messages/*.json` (see [[changelog]]).
- **Status:** merged as PR 10 and live. FAQ data matches the visible questions on 12 live product pages; 6 product pages submitted to IndexNow.
- **Next:** the two follow-ups in the entry above.

## 2026-12-25 (late night) — Audit notice "Canonicalized to another URL"
- **Changed:** `site-config.ts` (`CHARM_HUB_SLUG`), `catalog.ts`, `seo.ts`, `db.ts`, `productTranslations.ts`, `CharmGrid`, `sitemap.ts`, `proxy.ts` (see [[changelog]]).
- **Status:** build passes; redirects, 11 pages and the sitemap compared with the live site. PR 9 merged and live.
- **Next:** nothing here. The audit will keep listing the five leash colour pages; that is intended.

## 2026-12-25 (late night) — PR 7 live, IndexNow key
- **Changed:** `public/efcb85d02a4d45f78ac2df66910e48d4.txt` (IndexNow key for Bing, DuckDuckGo and Yahoo; public by design).
- **Status:** PR 7 is live: 12 pages and a real cart checked. Its first production build failed because `next/font` could not process Google's DM Sans response; a redeploy of the same commit passed.
- **IndexNow:** PR 8 merged, key file live, 13 changed pages submitted on 2026-12-25.
- **Next:** self-host the fonts so builds do not depend on Google.

## 2026-12-25 (late night) — FAQ claims and cart upsell
- **Changed:** `faq/page.tsx`, `faq/layout.tsx`, `messages/*.json`, `api/cart-upsell/route.ts`, `CartUpsell`, `CartDrawer` (see [[changelog]]).
- **Status:** build, type check and lint pass; 12 pages and the cart upsell checked on the local production build. On branch `fix/faq-claims-cart-upsell`, not merged.
- **Next:** merge, then decide on the remaining odour, stain and colour claims.

## 2026-12-25 (night) — leash stock, JSON-LD escaping, guide and leash page
- **Changed:** `catalog.ts` (`pickRepresentative`), `useCollarConfigurator`, `ConfiguratorSections`, `ProductCard`, `api/cart-upsell`, new `lib/json-ld.ts` and `lib/leash-faq.ts`, `/pavadeliai`, the nylon guide (see [[changelog]]).
- **Status:** build passes; 18 pages checked on the local production build, plus colour choice and add-to-cart in a browser. Merged as PR 6 and checked on the live site.
- **Next:** request indexing of the guide in Search Console.

## 2026-12-25 (evening) — mobile LCP on the charm page
- **Changed:** `ProductPageBody` has one `ProductHero` for collars, leashes and charms; `CharmMobileHero` is now `CharmMobileGallery`; `meta.isMobile` is gone from `ProductPageContext`; `CharmProductContext` starts from the server's `charmVariants`; `Charm3DGalleryTile` starts its scene only in the visible gallery (see [[changelog]]).
- **Status:** build and lint pass. Median of 3 mobile Lighthouse runs: LCP 6.1 → 2.6 s (LT), 5.1 → 2.5 s (EN). Letters, size switch, 3D preview and add-to-cart checked on phone and desktop; collar and leash flows rechecked. The collar and leash fix was merged and is live. Goes into `main` by pull request from `perf/charm-page-lcp`; not tested on a real phone.
- **Next:** measure the live charm page after the deploy.

## 2026-12-25 (later) — mobile LCP on collar and leash pages
- **Changed:** `useCollarConfigurator` takes server-loaded `initialItems` (`getConfiguratorItems` in `lib/catalog.ts`); `ProductPageBody` renders one responsive collar/leash hero; `Collar3DGalleryTile` has a photo `poster`; new `useIdleAfterLoad`; `CollarBuyPanel` keeps the server H1 (see [[changelog]]).
- **Status:** build and lint pass. Median of 3 mobile Lighthouse runs: LCP collar 8.6 → 2.2 s, leash 5.7 → 2.2 s, EN collar 8.4 → 2.0 s, EN leash 5.6 → 2.0 s. Colour, size, letter charms and add-to-cart checked on phone and desktop. Goes into `main` by pull request from `perf/product-page-lcp`; not tested on a real phone.
- **Next:** measure the live pages after the deploy.

## 2026-12-25 — SEO audit fixes: shop facts, video weight, biotanas
- **Changed:** `ProductCard`, `seo.ts`, `site-config.ts`, `formatEuroPrice`, FAQ, guides, messages, `llms.txt`, `pricing.md`; new `LazyVideo`, `useInViewport`, `optimized-videos.ts`, `public/videos/` (see [[changelog]]).
- **Status:** build passes; 18 pages checked on the local production build. Collar and leash pages went from about 53 MB to 4 MB in mobile Lighthouse; LCP did not improve (8–9 s). On branch `fix/shop-facts-videos-biotanas`, not merged or deployed.
- **Next:** merge and deploy, then fix the render delay on product pages.

## 2026-11-02 (later) — mobile + PDP check
- **Changed:** `FeaturesStrip` card gap is `gap-6 md:gap-10` (tall empty cards on phones).
- **Status:** home and `/en/products/pawcharms-antkaklis` checked at ~430px and desktop, no horizontal overflow. PDP not modified: uppercase tracked labels with inline styles remain in `components/products` (CharmPicker, CharmColorPicker, CharmSizePicker, LeashProductPage, ProductDetailMedia).
- **Next:** decide whether to extend the pass to the product configurator.

## 2026-11-02 — landing page unslop pass
- **Changed:** landing sections, `Eyebrow`, `PrimaryButton`, `StickyCTA`, `ProductGrid`, `LandingLayout`; deleted `SocialTicker`/`TICKER_ITEMS` (see [[changelog]], ADR-0007).
- **Status:** `tsc` clean; verified in browser on `/` (hero, features, gallery). Not yet re-checked: mobile width, `HowItWorks`, buy section, newsletter, FAQ, footer.
- **Next:** render those at 390px; decide on 4.9 rating / `LANDING_REVIEWS`; inline styles left in `PhotoSlider`, `StickyVideoWidget`, `LandingNav`.

## 2026-11-01 — vault initialised

- **Changed:** project brain scaffolded (vault, shims, hooks).
- **Status:** skeleton only — architecture notes and catalogs still empty.
- **Next:** fill [[status]] and the architecture notes from the real codebase.
