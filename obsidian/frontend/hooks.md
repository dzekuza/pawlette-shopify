---
tags: [frontend, catalog, wip]
updated: 2026-12-26
---

# Hooks Catalog

Every custom hook in `src/hooks/`. Add a row **and** a note (from
[[templates/hook-note]]) when you add a hook.

| Hook | File | Purpose | Client only? |
|------|------|---------|--------------|
| `useIdleAfterLoad()` | `src/hooks/useIdleAfterLoad.ts` | `false` on the server and until the page has loaded and the browser is idle, then `true`. Gates the 3D scenes on product pages so they never compete with the first paint | Yes |
| `useScrollReveal()` | `src/hooks/useScrollReveal.ts` | Returns a section ref; inside it `data-reveal` fades up, `data-parallax` drifts, `data-light` brightens on scroll (GSAP, off for reduced motion) | Yes |
| `useScrollSequence({ sectionRef, canvasRef, path, count })` | `src/hooks/useScrollSequence.ts` | Plays a numbered AVIF sequence on a canvas as the visitor scrolls through a tall section (GSAP ScrollTrigger). Uses the `mobile` or `desktop` folder under `path`, loads after `useIdleAfterLoad` and only near the section, keeps only the frames around the scroll position decoded, off for reduced motion | Yes |
| `useScrolledPast()` | `src/hooks/useScrolledPast.ts` | `true` once the watched element has scrolled off the top, `false` again while the footer shows. Used by the phone buy bar | Yes |
| `useViewItemList(listName, products)` | `src/hooks/useViewItemList.ts` | Fires GA4 `view_item_list` once per distinct visible product set | Yes |

## Related

[[component-conventions]] · [[data-flow]]
