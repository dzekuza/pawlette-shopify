---
tags: [meta, status]
updated: 2026-12-25
---

# Current status — dog-shopify

> [!info] How to use this note
> The **live snapshot** of the project. Read it first when a session starts; rewrite
> it (don't append) whenever the state changes. History belongs in [[session-log]]
> and [[changelog]], not here.

**Last updated:** 2026-12-25

## Current focus

Branch `fix/landing-ui-polish` (PR 18, merged 2026-12-25): header button backgrounds, gallery with the Edis and Meta studio photos, hover and press animations fixed, four-column white-surround footer. English cart is live (PR 16). The M collar charm change is on `fix/m-collar-charm-size` and must not merge before the Shopify large-charm discount is corrected. See [[changelog]].

## Done recently

- 2026-12-25: charm, collar and leash heroes render on the server; live mobile LCP about 2 s (PR 4 and PR 5, both live)
- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table (live)

## In progress

- `feat/product-page-story`: redesigned product page sections, uncommitted, waits for Rysard to look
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
