---
tags: [meta, status]
updated: 2026-11-01
---

# Current status — dog-shopify

> [!info] How to use this note
> The **live snapshot** of the project. Read it first when a session starts; rewrite
> it (don't append) whenever the state changes. History belongs in [[session-log]]
> and [[changelog]], not here.

**Last updated:** 2026-12-25

## Current focus

Mobile LCP on the charm page, branch `perf/charm-page-lcp`, going into `main` by pull request on 2026-12-25: 6.1 s → 2.6 s (Lighthouse mobile, local build). The collar and leash fix is live since 2026-12-25 ([PR 4](https://github.com/dzekuza/pawlette-shopify/pull/4)): 2.1 s and 1.8 s on the live pages. See [[changelog]].

## Done recently

- 2026-12-25: collar and leash hero (photo, H1, colours, sizes) is in the server HTML for phones and desktop; 3D loads after the page is idle
- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table
- 2026-11-02: landing unslop pass

## In progress

- After the charm page merge deploys: measure it live and check the product pages on a real phone

## Next up

- The charm page HTML is about 590 KB because it carries every charm variant's full data; sending only the fields the picker uses would shrink it
- Product pages are 62px too wide at exactly 768px (two-column grid with a fixed 440px panel); this was there before the LCP work
- After deploy: request indexing of `/guide/silicone-vs-nylon-dog-collars` in Search Console
- Paste the updated facts from `docs/ai-chat-prompt.md` into the live chat widget
- Whole-storefront polish pass (PDP, cart, checkout) not started

## Blockers & open questions

- Does the Shopify "5 free charms" discount apply only with a collar? Rysard confirmed collars only (2026-12-25); the Shopify rule is not checked
- `LANDING_REVIEWS` (used on noindex `/landing-v4`) have no known source

## Environment

- **Run:** _dev command_
- **Deploy:** _where it deploys, production URL_
- **Known issues:** _link to [[known-issues]] if one exists_
