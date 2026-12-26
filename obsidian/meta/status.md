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

The bottom bar button "Kurk savo antkaklį" opens the collar page (2026-12-26, branch `fix/sticky-bar-collar-link`, not live). The leash has no padded handle any more: new pictures, a dog photo and corrected texts are live (PR 28). Before that:

New charm product pictures (2026-12-26): four Blender pictures with the exact shapes and stock colours plus a styled flat lay (`charms-flatlay`) are live on both Shopify charm products, flat lay first. The product page gallery crops its wide tiles, so `charms-colours` loses part of its navy and yellow rows there. Before that:

Calmer product cards on the landing page, `/products` and `/pavadeliai` (2026-12-26, live, PR 27). Not checked in Safari. Before that:

Sharper charm scroll section on the collar page (2026-12-26, live, PR 27): the 72 pictures are now larger AVIF files. Not checked in Safari or on a real phone. Before that:

New dog photos on the landing page (2026-12-26, live, PR 25): six in the gallery and four dogs with owners in "Kas nutiks, kai įsigysi PawsCharm antkaklį?". The people, dogs and places are AI-made; the collar in every photo is the exact Blender model. Not checked in Safari. Known mismatch: the letters in the 3D viewer, AR and picker tiles are slimmer than the real charms. Before that:

Phone layout of the product pages and new colour cards (2026-12-26, branch `feat/product-page-mobile`, not live): on phones the title and price come first, then a swipe gallery, pickers, facts, delivery and returns, and a fixed buy bar. Every colour picker, desktop and landing page included, shows named photo cards. The desktop gallery is a staggered mosaic of wide and narrow tiles (`MosaicGallery`). Not checked in Safari or on a real phone. Before that:

New 3D collar (2026-12-26, live, PR 24): the 3D viewer, colour buttons, AR and landing collar use the real buckle model, and the "Kiekviena detalė" section shows an open collar that gets its letters and buckles up on scroll. Not checked in Safari, on a real phone or in AR on an iPhone. New charm tiles in the real colours are in PR 26, open, not live. Known mismatch: the cart shows the old Shopify charm photos. Before that:

Leash pictures and leash facts (2026-12-25): each leash colour has its own picture in Shopify and on the live site. Leash facts: BioThane, 1.5 m, 20 mm, no padded handle (dropped 2026-12-26). Leash and collar pictures are live since 2026-12-26; the charm card keeps its old photo by his choice. The charm scroll section is live (PR 22). Before that:

Product pages (PR 18 to PR 21, merged 2026-12-25): landing polish, charm page fixes, redesigned sections below the builder. The M collar charm change is on `fix/m-collar-charm-size` and must not merge before the Shopify large-charm discount is corrected. See [[changelog]].

## Done recently

- 2026-12-26: animated header logo live (PR 23), not checked in Safari or on a real phone
- 2026-12-25: charm scroll section live on the collar page (PR 22), not checked in Safari or on a real phone
- 2026-12-25: charm, collar and leash heroes render on the server; live mobile LCP about 2 s (PR 4 and PR 5, both live)
- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table (live)

## In progress

- Leash pictures are live (2026-12-25): five colour pictures and a hook close-up added to the Shopify leash product, one per colour variant. The two old dog photos were removed on 2026-12-26. The old blue studio photo (`pawscharmleash.jpg`) was taken off the product at his request; the file is still in Shopify Files. The main photo is now `pawscharmleashanddog.jpg`
- Product introduction film, 20 s, LT and EN, wide and vertical (Instagram): `collar-customiser/film/intro/out/` (gitignored). Headings are now animated letters in Luckiest Guy; the earlier calm titles are in `out/calm-titles/`. Headings approved 2026-12-25; the ending now shows one collar growing S, M, L in place of "Rankų darbas Vilniuje" (earlier version in `out/vilnius-ending/`) and waits for his opinion. Not published.
- Leash facts settled 2026-12-25: the website is right. Padded-handle leash pictures, five collar colour pictures and the all-colours main photo are in Shopify (2026-12-26). Later that day he asked to remove the padded handle: done in the model and all Shopify pictures and in the site texts (live, PR 28)
- **Open: product facts differ.** A supplier sheet Rysard shared 2026-12-25 says PVC, zinc alloy buckle, M 452×19 mm, L 539×25 mm. The site says BioThane, stainless steel, M 44 cm, L 52 cm, 20 mm wide in every size. Rysard has to confirm which is right; nothing on the site was changed
- How to make new product pictures: [[product-images]]
- Collar page pictures: 11 WebP files ready in `collar-customiser/blender/reference-model/renders/website/` (gitignored), made in Growly from the 3D drafts. The five colour pictures and `all-colours` are in Shopify since 2026-12-26; recoloured 2026-12-25 to the supplier strap photos (navy `#1A3A55`, blue `#8DDBE3`, lilac `#B6A7D7`, pink `#EFCDC6`, yellow `#F4C93D`). Charm colours are assumed to match the straps. Two AI lifestyle tests added (`test-on-dog`, `test-in-hands`), waiting for Rysard's opinion. Charm mounting loop video ready (`charm-mounting.mp4` square, `charm-mounting-wide.mp4` 2:1, with posters), redone with a straight, shorter strap after feedback, not on the site yet
- `fix/m-collar-charm-size`: waits for the Shopify discount fix

## Next up

- `scripts/restructure-store.mjs`, `scripts/seed-pawlette.mjs` and `products_export_lt.csv` still say "magnetic"; correct them before running or importing any of them again
- After publishing pages, submit them to IndexNow (OpenSEO `submit_indexnow_urls`)
- `/guide/silicone-vs-nylon-dog-collars`: Rysard requested indexing in Search Console on 2026-12-25; Google knows the page but had not crawled it yet. Check again in one to two weeks
- The charm page HTML is about 590 KB because it carries every charm variant's full data; sending only the fields the picker uses would shrink it
- Product pages are 62px too wide at exactly 768px (two-column grid with a fixed 440px panel)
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
