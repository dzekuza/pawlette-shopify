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

Branch `fix/slip-on-charm-wording`, waiting for review as a pull request (Rysard decides on the merge): charms are slip-on ("užmaunami"), not snap-on, and the linen pouch is gone from the included items. The home page FAQ data matches the page and the Lithuanian leash answer has the DEET note (PR 11, merged and live 2026-12-25). Leash and charm pages have their own text and FAQ (PR 10, merged and live 2026-12-25). See [[changelog]].

## Done recently

- 2026-12-25: charm, collar and leash heroes render on the server; live mobile LCP about 2 s (PR 4 and PR 5, both live)
- 2026-12-25: shop facts aligned everywhere, 4.9 badge removed, videos compressed and lazy, leash facts table (live)

## In progress

- The pull request above: not merged, not live

## Next up

- Self-host DM Sans and Caveat (`next/font/local`): a production build failed on 2026-12-25 because of a bad Google Fonts response
- After publishing pages, submit them to IndexNow (OpenSEO `submit_indexnow_urls`)
- Request indexing of `/guide/silicone-vs-nylon-dog-collars` in Search Console (Google has not crawled it yet)
- `/faq`, home and product copy still say BioThane does not absorb odours or stains and keeps its colour for years; the manufacturer says DEET can stain it
- The charm page HTML is about 590 KB because it carries every charm variant's full data; sending only the fields the picker uses would shrink it
- Product pages are 62px too wide at exactly 768px (two-column grid with a fixed 440px panel)
- Paste the updated facts from `docs/ai-chat-prompt.md` into the live chat widget
- Shopify: all five leash colours use the same blue photo, and the leash title is spelled "PawCharms", which shows in the cart
- Whole-storefront polish pass (PDP, cart, checkout) not started

## Blockers & open questions

- Are the charms magnetic? Rysard says they slip on (2026-12-25), the brand notes describe a clip-on base without a magnet, but collar page copy, `llms.txt`, `pricing.md` and the chat prompt still say "magnetic"
- `/faq` says every charm fits collars S to L, while the shop sells Small (S) and Large (M/L) charms
- Are the pink and yellow leashes really sold out? Shopify says so (2026-12-25)
- Does the Shopify "5 free charms" discount apply only with a collar? Rysard confirmed collars only (2026-12-25); the Shopify rule is not checked
- `LANDING_REVIEWS` (used on noindex `/landing-v4`) have no known source

## Environment

- **Run:** _dev command_
- **Deploy:** _where it deploys, production URL_
- **Known issues:** _link to [[known-issues]] if one exists_
