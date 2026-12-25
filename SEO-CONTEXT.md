# SEO context: PawsCharm
Last verified: 2026-10-30, drafted by Claude from SEO-PLAN.md, CLAUDE.md and the test-1 audit. Unknowns are marked `TODO(Rysard)`; never guess.

## Business
- Domain: pawscharm.com. Next.js App Router on Vercel (project `dogsplash`), Shopify Storefront API, checkout on `checkout.pawscharm.com`.
- Repo: `/Users/rysardgvozdovic/Desktop/projects/dog-shopify`, origin `github.com/dzekuza/pawlette-shopify`. Ignore `pawlette-shopify` (stale clone) and `pawscharm-horizon*` (theme fragments).
- Languages and markets: Lithuanian at `/` (primary), English at `/en`. Lithuanian demand is small (a few hundred visits/month even with full ownership of head terms), so EN and conversion work matter.
- Sells: handmade BioThane dog collars with swappable silicone charms, leashes and charms, made in Vilnius. Differentiator: BioThane plus swappable charms plus handmade in Vilnius.
- Prices: TODO(Rysard) confirm collar price (live site 33 €, brand bible 28 €) and charm material (silicone or resin).
- Audience and buyer questions: TODO(Rysard). Known guide topics: choosing a collar with a name, sizes by breed, what to check when ordering, BioThane vs nylon, measuring a dog's neck.
- Seasonality and launches: TODO(Rysard).
- Organic revenue: GA4 shows 0 transactions in 28 days (2026-10-02 to 2026-10-29, OpenSEO). Treat revenue as unmeasured until SEO-01 is fixed.

## Money pages
| URL | Type | Primary keyword | Notes |
|---|---|---|---|
| `/` | Home | antkakliai šunims su vardu, šuns antkaklis su vardu | Owns head terms, keep |
| `/products` | Category | rankų darbo antkakliai šunims, šunų antkakliai | Main gap, SEO-02 |
| `/products/pawcharms-antkaklis` | PDP | biothane antkaklis | PDP owns product detail, not head terms |
| `/products/pawcharms-pakabuciai` | PDP | keičiami pakabukai antkakliui | Tracked #4 |
| `/pavadeliai` | Category | pavadėlis šuniui, biothane pavadėlis | |
| `/guide/*` | Guides | see sitemap | Server-rendered, no `'use client'` |
| `/en` | Home EN | personalized dog collar | Very low impressions |

## Competitors
| Domain | Why they win | Overlap |
|---|---|---|
| distinguishme.eu | Guide page ranks #4 for `martingale antkaklis`; 275 referring domains | Name collars, biotano leashes |
| bakli.lt | `pakabukai šunims` pos 4 to 6; cited in AI answers | Pendants, collars (pos 39) |
| pupas.lt, squffy.com, waggingtail.eu, laumeshandmade.lt, tavoteka.lt | Cited in AI answers, not profiled | TODO(Rysard) which matter |
| Springland Pets, Wear Felicity | Non-Lithuanian | EN market |
Source: `SEO-PLAN.md` and `docs/competitors.md`, OpenSEO paid reads 2026-10-22.

## Brand voice
- Brand name is PawsCharm; "Pawlette" is the old working name and appears in stale docs and the cart key `pawlette_cart`.
- Voice, palette and tone: `docs/brand.md`. Best existing posts to imitate: `/guide/kaip-isrinkti-antkakli-su-vardu`, `/guide/ka-patikrinti-uzsakant-antkakli-su-vardu`.
- Lithuanian copy is written natively with correct inflections and diacritics; no calques from English.

## Approved claims and sources
- Materials and COGS: `docs/suppliers.md`. Custom charm printing: `docs/3d-printing.md`.
- Facts that may be stated about materials, sizes, shipping and returns: TODO(Rysard) list them here once confirmed.
- Never claim: health or safety certifications, awards, reviews or ratings (there are none on site, keep AggregateRating off).

## Access map
- GSC: `sc-domain:pawscharm.com` (via OpenSEO). The `gsc-mcp` sitemap "indexed" counter is unreliable; use URL Inspection.
- GA4: via OpenSEO. Measurement health of the purchase path is unresolved (SEO-01).
- OpenSEO: connected (1,848 credits on 2026-10-30). Rank tracker is mobile LT top 40, AI visibility on ChatGPT, Gemini and Google AI Overview.
- seo-audits: MCP registered at user scope (confirmed 2026-10-30); client slug `pawscharm`, 52 tasks on the kanban.
- Merchant Center, Bing Webmaster, server logs: not set up. DataForSEO: TODO(Rysard) yes or no.

## Rules and decisions
- Page-ownership rule: home owns head terms, `/products` owns collar category terms, PDP owns product detail and `biothane antkaklis`.
- Checkout host must stay `noindex, follow` (SEO-06 done). It still serves `sitemap.xml` and `robots.txt` with `Allow: /`, which is a low-priority cleanup.
- New pages: add to `src/app/sitemap.ts`. JSON-LD only in server components. Blog posts live at `src/app/guide/<slug>/page.tsx`; commit locally, never push.
- Open decisions: 404 template robots metadata (SEO-13), request indexing for `/guide/antkakliu-dydziai-pagal-veisle`.
- Already tried: `/products` rework (title, H1, intro, CollectionPage schema, links) deployed 2026-10-25; position still ~59 on 2026-09-30 to 2026-10-27, re-measure after 6 weeks.
