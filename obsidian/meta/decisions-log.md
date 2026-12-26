---
tags: [meta, decision]
updated: 2026-12-26
---

# Decisions Log (ADRs)

Architecture Decision Records. Each entry captures a choice, its context, and its
consequences. Use [[templates/adr-note]] for new entries. Newest first.

---

## ADR-0011 — Scroll sequence pictures are AVIF made with avifenc

- **Status:** Accepted
- **Date:** 2026-12-26

**Context.** The charm scroll section looked blocky and soft: WebP at quality 80, 1920 px wide, stretched on Retina screens. WebP kept blocks in the soft shadows even at quality 92.

**Decision.** 2880 px (phone 1280 px) AVIF, 4:4:4, quality 80, made with `avifenc`, which keeps the page's cream exactly. The stills skip the Next.js image optimizer.

**Consequences.** Larger download than before, still loaded only near the section. Browsers without AVIF (Safari before 16.4) do not show the pictures. `avifenc` must be installed to export again.

---

## ADR-0010 — The collar in photos comes from Blender, not from the image generator

- **Status:** Accepted
- **Date:** 2026-12-26

**Context.** Rysard rejected generated dog photos because the charm size and mounting did not match the Blender model. No prompt or reference made them exact.

**Decision.** The image generator makes only the dog, the people and the place. The collar is rendered in Blender at the dog's angle and placed on top.

**Consequences.** Each photo needs a copy without a collar and an entry in `worn_setup.json`. Steps in [[product-images]].

---

## ADR-0009 — Colour pickers use named photo cards

- **Status:** Accepted, replaces ADR-0006
- **Date:** 2026-12-26

**Context.** Shopify now has one photo per collar and leash colour, which was missing when ADR-0006 chose live 3D swatches. Rysard asked for cards with the name above a photo.

**Decision.** `ColorOptionCard` draws every colour option; collars and leashes use the variant photo, charms a shape tile.

**Consequences.** No WebGL canvas in the pickers. A new colour needs its own variant photo, otherwise a plain dot shows. `CollarSwatchPreviews` is unused.

---

## ADR-0008 — The opening collar is bent in the browser from curves made in Blender

- **Status:** Accepted
- **Date:** 2026-12-26

**Context.** The scroll section shows a collar that opens, takes letters and buckles up. It has to follow the scroll both ways and sit on a transparent background.

**Decision.** Blender exports one flat strap and 26 centre-line curves (`src/lib/collar-opening.json`). `src/lib/collarOpening.ts` bends the strap along them and places the letters by their distance along it.

**Consequences.** About 60 KB instead of another picture sequence (1.5 MB), and name or colours can change in code. The curves, the flat strap and the constants in `collar3d.ts` come from the same script (`web_collar.py`), so rebuild them together.

---

## ADR-0007 — Landing page: flat surfaces, no ambient motion

- **Decision:** landing surfaces are flat tints or white with a hairline ring; richness lives in photography, the hero video and the 3D collar. No glass/blur, colored shadows, gradients, floating loops or hover-lift on cards. Eyebrows are sentence case.
- **Why:** the decoration competed with the product photos and was identical to every template. Brand palette, fonts and section order are unchanged.
- **Open:** the 4.9 rating pills and `LANDING_REVIEWS` need a verifiable source; `PhotoSlider`, `StickyVideoWidget`, `LandingNav` still contain inline styles.

---

## ADR-0006 — Colour swatch previews share one WebGL canvas

- **Status:** Superseded by ADR-0009
- **Date:** 2026-11-01

**Context.** The PDP colour swatches showed the Shopify variant image, which is the same stacked-collars photo for every colour. The user wanted live 3D collars in the swatches, not pre-rendered images.

**Decision.** Draw all swatches in ONE orthographic r3f canvas (`CollarSwatchPreviews`) laid over the button row, with `frameloop="demand"` and pointer events off, instead of one canvas per swatch.

**Consequences.** One WebGL context and one model load instead of five (browsers cap contexts, mobile pays per context). Cost: the canvas layout must mirror the DOM row (`SWATCH_GAP_PX` = the row's `gap-2.5`, equal-width square cells), and the buttons sit under the canvas, so the overlay needs `pointer-events-none!` on all descendants because r3f sets pointer events inline.

---

## ADR-0005 — Purchases reach Meta through a consent-gated order webhook

- **Status:** Accepted
- **Date:** 2026-10-19

**Context.** Checkout is on Shopify's domain, so the pixel can't fire `Purchase`, and an order webhook
has no cookie-consent signal of its own. Sending every order would bypass the consent banner.

**Decision.** Carry consent and Meta browser ids on the Shopify cart (set only after cookie consent),
and have the `orders/paid` webhook send a Conversions API `Purchase` only when those attributes are
present. Customer fields are SHA-256 hashed server-side. Event ids derive from the order id.

**Consequences.** Orders from visitors who declined or never saw the banner aren't reported to Meta, so
Meta undercounts purchases by design. Shopify's own Facebook & Instagram channel remains the alternative,
but it must not run in parallel with this or purchases double-count. The privacy policy should mention it.

---

## ADR-0004 — Catalog reads use Next's tagged data cache, invalidated by Shopify webhooks

- **Status:** Accepted
- **Date:** 2026-10-19

**Context.** Catalog data lived in per-instance in-memory maps (5 min TTL) plus page-level
`revalidate = 300`, so edits took minutes to appear and each serverless instance refetched.
Vercel's Hydrogen guidance for Next.js is tagged caching with on-demand revalidation.

**Decision.** Server-side catalog queries go through `shopifyCatalogClient`
(`fetch` with `cache: 'force-cache'`, tag `shopify`); the webhook route calls
`revalidateTag('shopify', 'max')`. We did not enable `cacheComponents` / `"use cache"`: the app
mixes `[locale]` routes with non-localized pages, so that migration is larger than needed.
Mutations, carts and customer data must never use the catalog client.

**Consequences.** Needs `SHOPIFY_WEBHOOK_SECRET` and webhooks registered in Shopify Admin;
without them the 5 min backstop still applies. A future move to `"use cache"` can reuse the same tag.

---

## ADR-0004 — `/` is always the Lithuanian site; no automatic locale redirect

- **Status:** Accepted
- **Date:** 2026-10-20

**Context.** `proxy.ts` used to resolve a locale from the `NEXT_LOCALE` cookie, Vercel's IP country header and
`Accept-Language`, so English-browser or non-LT visitors were redirected from `/` to `/en`. That made the
homepage URL unstable (and a language-switcher click pinned the cookie).

**Decision.** `routing.localeDetection` is `false` and `proxy.ts` only runs the legacy slug redirects plus
next-intl routing. `/` always renders `lt`; `/en` renders English only when requested explicitly (link or
language switcher). The `NEXT_LOCALE` cookie written by `LanguageSwitcher` no longer influences routing.

**Consequences.** One canonical URL per language and no geo/cookie redirects for crawlers or users. English
visitors must find `/en` themselves (hreflang and the switcher cover this); a dismissible language suggestion
banner would be the next step if needed.

---

## ADR-0003 — Additional Meta pixels are added inside `MetaPixel`, never as raw snippets

- **Status:** Accepted
- **Date:** 2026-10-19

**Context.** A second pixel ID was requested. Meta's stock snippet loads immediately, which
bypasses the EEA cookie-consent gate that `MetaPixel` enforces.

**Decision.** Extra pixel IDs are added to `META_PIXEL_IDS` in `src/components/shared/MetaPixel.tsx`
(env-overridable). They initialise only after consent, and no `<noscript>` pixel image is used.

**Consequences.** `fbq('track')` reaches all pixels. Conversions API mirroring stays on the primary
pixel; sending server events to the second pixel needs a separate change in `meta-capi.ts`.

---

## ADR-0002 — Landing page has exactly one H1; embedded product titles are H2

- **Status:** Accepted
- **Date:** 2026-10-19

**Context.** The homepage embeds the collar configurator, whose header rendered the
product name as an H1, giving two H1s (hero + product title).

**Decision.** `CollarConfigurator.Header` accepts `as` (`h1` default, `h2` when embedded).
Pages that embed the configurator below another H1 must pass `as="h2"`. Noindex on
letter-charm variants and the `pawcharms-pakabuciai` canonical stay as deliberate SEO choices.

**Consequences.** One H1 per page on the landing; PDPs keep their product-name H1.

---

## ADR-0001 — Documentation lives in an in-repo Obsidian vault

- **Status:** Accepted
- **Date:** 2026-09-20

**Context.** Project knowledge (why a pattern exists, what not to touch, how to add
a feature) was scattered across chat history, READMEs, and people's heads. AI agents
re-derived it every session and got it wrong.

**Decision.** All project documentation lives in `obsidian/`, a linked Obsidian vault
committed to the repo. Root `AGENTS.md` / `CLAUDE.md` / `.cursorrules` are thin shims
pointing into it. Claude Code hooks inject the pointer at session start, remind on
every prompt, and block once at Stop when code changed without a doc update.

**Consequences.** Documentation is versioned with the code and reviewed in the same
PR. Every code change carries a doc obligation. Agents get consistent context without
re-reading the whole codebase.

---

---

## 2026-10-20 — GA4 purchases are sent server-side from the order webhook

**Context.** Checkout is on Shopify's domain, so gtag cannot fire `purchase`; GA4 showed 0 purchases against real orders.

**Decision.** Reuse the existing `orders/paid` webhook and cart-attribute pattern (already used for Meta CAPI) to send a GA4 Measurement Protocol `purchase`, instead of a Shopify Customer Events pixel. Same consent gate, one code path, no extra script on checkout.

**Consequences.** Needs `GA_API_SECRET`. Attribution depends on the cart carrying `ga_client_id` / `ga_session_id`, so only visitors who accepted cookies and added to cart after this change are attributed.

---

## 2026-10-21 — Button/link tracking is one delegated listener, not per-component handlers

**Context.** "Track all button clicks" across ~40 components, several of them legacy and still changing.

**Decision.** A single capture-phase `document` click listener (`GaClickTracker`) classifies clicks by element (button / link / mailto / tel / social) and derives the section from the nearest landmark. Ecommerce events that need product or cart data stay explicit (`lib/ga-ecommerce.ts`), and a component that reports its own event opts out of the generic one with `data-ga-ignore` (product cards do).

**Consequences.** New buttons are tracked with no code. Labels come from `aria-label` / visible text, so unlabeled icon buttons show up empty and should get an `aria-label` (which they need for accessibility anyway). Anything sensitive inside a button's text must be wrapped in `data-ga-ignore`.
