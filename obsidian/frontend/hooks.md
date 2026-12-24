---
tags: [frontend, catalog, wip]
updated: 2026-12-25
---

# Hooks Catalog

Every custom hook in `src/hooks/`. Add a row **and** a note (from
[[templates/hook-note]]) when you add a hook.

| Hook | File | Purpose | Client only? |
|------|------|---------|--------------|
| `useIdleAfterLoad()` | `src/hooks/useIdleAfterLoad.ts` | `false` on the server and until the page has loaded and the browser is idle, then `true`. Gates the 3D scenes on product pages so they never compete with the first paint | Yes |
| `useViewItemList(listName, products)` | `src/hooks/useViewItemList.ts` | Fires GA4 `view_item_list` once per distinct visible product set | Yes |

## Related

[[component-conventions]] · [[data-flow]]
