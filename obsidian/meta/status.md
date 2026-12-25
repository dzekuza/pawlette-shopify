---
tags: [meta, status]
updated: 2026-12-26
---

# Current status — dog-shopify

> [!info] How to use this note
> The **live snapshot** of the project. Read it first when a session starts; rewrite
> it (don't append) whenever the state changes. History belongs in [[session-log]]
> and [[changelog]], not here.

**Last updated:** 2026-12-26

## Current focus

Calmer product cards on the landing page, `/products` and `/pavadeliai` (2026-12-26, branch `feat/sharper-sequence-product-cards`, not live). Not checked in Safari. Before that:

Sharper charm scroll section on the collar page (2026-12-26, branch `feat/sharper-sequence-product-cards`, not live): the 72 pictures are now larger AVIF files. Not checked in Safari or on a real phone. Before that:

Phone layout of the product pages and new colour cards (2026-12-26, branch `feat/product-page-mobile`, not live): on phones the title and price come first, then a swipe gallery, pickers, facts, delivery and returns, and a fixed buy bar. Every colour picker, desktop and landing page included, shows named photo cards. The desktop gallery is a staggered mosaic of wide and narrow tiles (`MosaicGallery`). Not checked in Safari or on a real phone. Before that:

New dog photos on the landing page (2026-12-26, branch `feat/exact-collar-dog-photos`, pull request open, not live): six in the gallery and four dogs with owners in "Kas nutiks, kai įsigysi PawsCharm antkaklį?". The people, dogs and places are AI-made; the collar in every photo is the exact Blender model. Not checked in Safari. Before that:

New 3D collar (2026-12-26, branch `feat/new-3d-collar`, pull request open, not live): the 3D viewer, colour buttons, AR and landing collar use the real buckle model, and the "Kiekviena detalė" section shows an open collar that gets its letters and buckles up on scroll. Not checked in Safari, on a real phone or in AR on an iPhone. Known mismatch: the small letter and shape tiles in the picker are still old greyish pictures. Before that:

3D collar and charm models with product-page pictures (2026-12-25, no app code changed). Before that:

Product pages (PR 18 to PR 21, merged 2026-12-25): landing polish, charm page fixes, redesigned sections below the builder. The M collar charm change is on `fix/m-collar-charm-size` and must not merge before the Shopify large-charm discount is corrected. See [[changelog]].

## Done recently

- 2026-12-25: charm, collar and leash heroes render on the server; live mobile LCP about 2 s (PR 4 and PR 5, both live)
- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table (live)

## In progress

- `feat/charm-scroll-sequence`: scroll section on the collar page where the charms slide onto the strap. Pull request open, waiting for Rysard to review it (not checked in Safari or on a real phone)
- How to make new product pictures: [[product-images]]
- Collar page pictures: 11 WebP files ready in `collar-customiser/blender/reference-model/renders/website/` (gitignored), made in Growly from the 3D drafts. Rysard chooses which go to Shopify; recoloured 2026-12-25 to the supplier strap photos (navy `#1A3A55`, blue `#8DDBE3`, lilac `#B6A7D7`, pink `#EFCDC6`, yellow `#F4C93D`). Charm colours are assumed to match the straps. Two AI lifestyle tests added (`test-on-dog`, `test-in-hands`), waiting for Rysard's opinion. Charm mounting loop video ready (`charm-mounting.mp4` square, `charm-mounting-wide.mp4` 2:1, with posters), redone with a straight, shorter strap after feedback, not on the site yet
- `fix/m-collar-charm-size`: waits for the Shopify discount fix

## Next up

- `scripts/restructure-store.mjs`, `scripts/seed-pawlette.mjs` and `products_export_lt.csv` still say "magnetic"; correct them before running or importing any of them again
- After publishing pages, submit them to IndexNow (OpenSEO `submit_indexnow_urls`)
- `/guide/silicone-vs-nylon-dog-collars`: Rysard requested indexing in Search Console on 2026-12-25; Google knows the page but had not crawled it yet. Check again in one to two weeks
- The charm page HTML is about 590 KB because it carries every charm variant's full data; sending only the fields the picker uses would shrink it
- Product pages are 62px too wide at exactly 768px (two-column grid with a fixed 440px panel)
- Shopify: all five leash colours use the same blue photo (the "PawCharms" title is corrected, seen in the cart 2026-12-25)
- **Charm size for M collars:** `charmSizeGroupForCollarSize` in `src/lib/shopify.ts` gives M collars small (S) charms, but Rysard confirmed M takes the large (M/L) ones and the site text says so too. Tested 2026-12-25: M collar with 5 large charms still gets all 5 free. Waiting for Rysard's go-ahead
- Shopify: the collar and both charm products are still titled "PawCharms ..."; the site corrects it on screen, checkout shows the raw title
- English charm page: the shape buttons' labels are still Lithuanian ("Letena – Mėlyna")
- Whole-storefront polish pass (PDP, cart, checkout) not started

## Blockers & open questions

- Are the pink and yellow leashes really sold out? Shopify says so (2026-12-25)
- Does the Shopify "5 free charms" discount apply only with a collar? Rysard confirmed collars only (2026-12-25); the Shopify rule is not checked
- `LANDING_REVIEWS` (used on noindex `/landing-v4`) have no known source; that page also still has the old "5 seconds" and no-smell claims

## Environment

- **Run:** _dev command_
- **Deploy:** _where it deploys, production URL_
- **Known issues:** _link to [[known-issues]] if one exists_
