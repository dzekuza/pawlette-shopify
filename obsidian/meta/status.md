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

Branch `fix/m-collar-charm-size`, open as a pull request: M collars get large charms. **Do not merge before the Shopify discount below is corrected.** English cart page at `/en/cart` and English names in the cart drawer (PR 16, live 2026-12-25). English colour names on `/en` product pages, and the leash button asks only for a colour (PR 15, live 2026-12-25). Leash colour buttons show colour dots instead of 3D collars (PR 14, live 2026-12-25). DM Sans and Caveat are stored in the project, so builds no longer download them from Google (PR 13, live 2026-12-25). The product facts Rysard confirmed (slip-on charms, two charm sizes, 20 mm strap, stainless steel buckle, no gift wrapping, no smell or fading promises) and the name field fix for Lithuanian letters are live (PR 12, 2026-12-25). See [[changelog]].

## Done recently

- 2026-12-25: charm, collar and leash heroes render on the server; live mobile LCP about 2 s (PR 4 and PR 5, both live)
- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table (live)

## In progress

- The pull request above: waits for the Shopify discount fix, then Rysard decides on the merge

## Next up

- `scripts/restructure-store.mjs`, `scripts/seed-pawlette.mjs` and `products_export_lt.csv` still say "magnetic"; correct them before running or importing any of them again
- After publishing pages, submit them to IndexNow (OpenSEO `submit_indexnow_urls`)
- `/guide/silicone-vs-nylon-dog-collars`: Rysard requested indexing in Search Console on 2026-12-25; Google knows the page but had not crawled it yet. Check again in one to two weeks
- The charm page HTML is about 590 KB because it carries every charm variant's full data; sending only the fields the picker uses would shrink it
- Product pages are 62px too wide at exactly 768px (two-column grid with a fixed 440px panel)
- Shopify: all five leash colours use the same blue photo (the "PawCharms" title is corrected, seen in the cart 2026-12-25)
- **Shopify discount "5 nemokami pakabukai su antkakliu" (large charms) is incomplete:** tested 2026-12-25, it covers blue letters A–Z and A–E in the other colours, but not F–Z in the other colours or the shapes. Those carts fall to "4 nemokami pakabukai su antkakliu", so the fifth charm costs €3.99 although the button promises it free. L collars are affected on the live site now. The small charm discounts gave all five free in every mix tested. Rysard has to add the missing variants in Shopify; then test names like LUCKY in yellow again
- Shopify: the collar and both charm products are still titled "PawCharms ..."; the site corrects it on screen, checkout shows the raw title
- English charm page: the shape buttons' labels are still Lithuanian ("Letena – Mėlyna")
- Whole-storefront polish pass (PDP, cart, checkout) not started

## Blockers & open questions

- Are the pink and yellow leashes really sold out? Shopify says so (2026-12-25)
- `LANDING_REVIEWS` (used on noindex `/landing-v4`) have no known source; that page also still has the old "5 seconds" and no-smell claims

## Environment

- **Run:** _dev command_
- **Deploy:** _where it deploys, production URL_
- **Known issues:** _link to [[known-issues]] if one exists_
