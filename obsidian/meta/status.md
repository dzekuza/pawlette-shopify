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

SEO audit fixes on branch `fix/shop-facts-videos-biotanas` (pushed, not merged or deployed): shop facts, product-page video weight, "biotanas" wording. See [[changelog]].

## Done recently

- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table
- 2026-11-02: landing unslop pass

## In progress

- Review, merge and deploy the branch above

## Next up

- Mobile LCP on product pages is still 8–9 s in lab tests: the content paints only after JS runs (render delay), not because of video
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
