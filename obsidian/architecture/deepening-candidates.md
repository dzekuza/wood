---
tags: [architecture, deepening-candidates]
updated: 2026-12-10
---

# Deepening candidates

Friction found at `0ecfd74`, using the improve-codebase-architecture method (hot spots from `git log --since=90.days`: 143 commits). Friction only; no redesign proposed. Terms: **module**, **interface**, **depth**, **seam**, **adapter**, **leverage**, **locality**. No `GLOSSARY.md` exists; see "Glossary proposals" below. Module names: [[codebase-map]].

## 1. product-page logic is spread across one route and seven helpers

- **Files:** `app/routes/products.$handle.tsx` (1116 lines at `618f491`), `components/ProductForm.tsx`, `lib/{variantSelection,variants,upsells,productOptionDisplay,swatches,units,inventory}.ts`
- **Problem:** The route is the interface for every PDP rule: option resolution, cheapest-variant default, add-on pricing, stock caps, unit system, JSON-LD. Each helper is small and the real behaviour depends on how the route calls them, so locality is poor: one change (e.g. a swatch) touches data, helper and component.
- **Deletion test:** Deleting `variantSelection.ts` or `units.ts` would just move their logic into the route (pass-through-like); deleting the route's inline logic would concentrate nothing. Unclear which helpers earn their keep.
- **Evidence:** 25 commits to `products.$handle.tsx` and 19 to `ProductForm.tsx` in 90 days; `swatches.ts` swap fix `0ecfd74`; ADRs 0018, 0019, 0021 in [[decisions-log]].
- **Strength:** Strong

## 2. Page-content editing: every route repeats the loader and admin gate

- **Files:** `lib/pageContent.server.ts`, `lib/adminCheck.server.ts`, `routes/api.page-content.tsx`, 8 routes calling `loadPageContentState`, 13 components using `EditableText`
- **Problem:** The seam is the `page_content` metaobject, but the interface a route must know is wide: slug constant, `loadPageContentState`, `isAdminCustomer`, and wiring `EditToolbar`. The api route's own comment says any new route reading it "has to repeat the check", so a safety invariant is enforced by convention.
- **Deletion test:** Deleting `adminCheck.server.ts` would spread the allowlist check into every caller (concentrates, earns its keep). Deleting `shopifyAdmin.server.ts` (one call site chain) would only move a fetch into `pageContent.server.ts` (shallow).
- **Evidence:** 8 route files import `pageContent.server`; `routes/api.page-content.tsx` header comment; [[../frontend/edit-toolbar]].
- **Strength:** Worth exploring

## 3. Collection filtering is two implementations with copied fixes

- **Files:** `lib/collectionFilters.ts`, `routes/collections.$handle.tsx` (Shopify-native filters), `routes/collections.all.tsx` (local `buildLocalFilters`/`applyLocalFilters`), `CollectionFilters.tsx`
- **Problem:** One filter interface, two adapters with different semantics because the Storefront API's top-level `products` has no `filters` argument. A rule (hide the Availability facet) was applied twice, to `/collections/all` first and then to `$handle` via `getListAndBooleanFilters`.
- **Deletion test:** Deleting `collectionFilters.ts` would scatter URL parsing across two routes (concentrates).
- **Evidence:** commit `f3e13e1` "remove Availability filter from collection pages"; CRM task 617639c8 (blocked, client decision on availability filter, mirror `TASKS.md` 2026-11-16); CLAUDE.md known issues; `ecd2ce1` added the same `priority={index === 0}` line to both collection routes.
- **Strength:** Worth exploring

## 4. `site.ts` mixes unrelated concerns and is a high-churn file

- **Files:** `lib/site.ts` (176 lines)
- **Problem:** Company legal facts, social links, announcement copy, category ordering, flagship page route map, host detection (`isPublicHost`) and `shouldHideCollection` share one module. Interface is large and unrelated callers (SEO, header, collections, entry.server) all import it. Hand-written copy also lives in `collectionContent.ts` and `homeContent.ts` defaults.
- **Deletion test:** Deleting it would redistribute constants to callers (moves complexity); splitting is not proposed here.
- **Evidence:** 12 commits in 90 days; imported by `entry.server.tsx` and others.
- **Strength:** Worth exploring

## 5. Newsletter module has no caller and its own Admin client

- **Files:** `lib/newsletter.server.ts` (229 lines), `lib/shopifyAdmin.server.ts`
- **Problem:** `subscribeEmailToNewsletter` has no importer under `app/`. It takes `adminToken`/`storeDomain` arguments and pins Admin API `2025-01`, while the shared client uses `2026-04`. Two seams to the same service, one dead.
- **Deletion test:** Deleting it removes code with no callers (earns nothing today); if a signup route is planned it would reuse the shared client.
- **Evidence:** `rg subscribeEmailToNewsletter app` finds only the definition.
- **Strength:** Worth exploring

## 6. Runtime config duplicated across `.env.example`, `wrangler.toml`, `env.d.ts`, and two Workers

- **Files:** `.env.example`, `wrangler.toml`, `workers/wrangler.toml`, `workers/price-sync.ts` (hardcodes shop domain and Admin version)
- **Problem:** Shop domain and Admin API version are repeated per file with different values; `SITE_PASSWORD` and `SCOPES` are declared with no reader found.
- **Deletion test:** n/a (configuration, not a module).
- **Evidence:** see [[integrations]] flags.
- **Strength:** Speculative

## 7. Review data is static TS files with several readers

- **Files:** `app/data/etsy-*.ts`, `lib/reviews.ts`, `lib/reviewStats.ts`, `ReviewsSection.tsx`, `site.ts` (`STORE_REVIEW_COUNT`)
- **Problem:** No seam to a live source; counts in `site.ts` derive from a data file, so a data refresh changes site constants.
- **Deletion test:** `lib/reviews.ts` (one re-export) is a pass-through.
- **Evidence:** `lib/reviews.ts:5`; scripts `etsy-reviews-*.mjs`.
- **Strength:** Speculative

## 8. "Hidden product" rule has four mechanisms and every listing must opt in

- **Files:** `app/lib/upsells.ts` (`EXCLUDE_HIDDEN_PRODUCTS_QUERY`, `filterHiddenProducts`, `INTERNAL_HELPER_HANDLES`, `filterInternalHelpers`), `routes/sitemap.$type.$page[.xml].tsx` (own `ADDON_HANDLES_QUERY`), plus callers `products.$handle`, `collections.$handle`, `collections.all`, `_index`, `landing-oak`, `search`, `[llms-full.txt]`, `lib/searchSuggestions.ts`
- **Problem:** Which products customers never see is decided in two ways (an `addon` tag and a hard-coded handle list mirroring merchant state in Shopify Admin), and each listing route has to remember the right filter. Locality is poor: `b18f355` touched 5 files to hide two products, and a new listing that forgets the call leaks them. The handle list is also a hidden coupling to Shopify Admin data (rename a helper handle and it reappears).
- **Deletion test:** `filterInternalHelpers` is nearly a pass-through over `isInternalHelperHandle` (deleting it moves one line into four callers); `filterHiddenProducts` earns its keep because it carries the sortKey workaround knowledge.
- **Evidence:** commit `b18f355` (2026-11-26); comment at `lib/upsells.ts:100-107`; sitemap keeps a copy of `ADDON_TAG` because codegen cannot interpolate constants (`sitemap.$type.$page[.xml].tsx:5`).
- **Strength:** Worth exploring

## 9. Guide links depend on Shopify article handles and a path string used as a key

- **Files:** `app/lib/internalLinks.ts`, `app/lib/collectionContent.ts`, `routes/products.$handle.tsx`, `routes/blogs.$blogHandle.$articleHandle.tsx`, `routes/articles.$handle.tsx`
- **Problem:** The interface a caller must know includes unchecked invariants: article handles typed by hand must match what is published in Shopify Admin, and the product page finds a category's guides by stripping `/collections/` from a link path to index `COLLECTION_CONTENT`. A miss returns an empty list without an error. The blog handle `news` is also written into link paths and the legacy redirect. Publishing one guide means editing several lists, so locality is poor.
- **Deletion test:** Deleting `internalLinks.ts` would scatter paths across its callers (concentrates, earns its keep); the friction is in what its interface leaves unchecked.
- **Evidence:** commit `eaaca16` (4 new guide links wired into several lists in both files); `products.$handle.tsx:809`; `7e8089d`.
- **Strength:** Worth exploring

## 10. One global stylesheet carries all brand styling

- **Files:** `app/styles/app.css` (8967 lines at `fd042e7`, 8931 at `c546436`, 5055 at `b6a190f`)
- **Problem:** Every UI module depends on class names in one file, and the interface (which classes exist, cascade order) is nearly the whole implementation: shallow, with poor locality. A feature of about 25 lines (`.site-top-bar`) arrived in a commit that also reformatted much of the file, so the real change is hard to review.
- **Deletion test:** Not a pass-through: deleting it removes the styling itself. The friction is locality, not whether it earns its keep.
- **Evidence:** 37 commits in 90 days, the most of any source file; commit `c546436` (quote, wrapping and number-format changes next to the new rules); commit `a4e394d` (footer button styling and homepage category links restyle both land in this file).
- **Strength:** Worth exploring

## 11. Each analytics destination repeats the consent and event wiring

- **Files:** `app/components/GoogleAnalytics.tsx`, `app/components/MetaPixel.tsx`, `app/entry.server.tsx`, `app/root.tsx`, `env.d.ts`, `.env.example`
- **Problem:** Both modules carry their own subscribe-once guard, consent listener, page-view de-duplication and event mapping, each with a different consent predicate and product id format (GA4 sends the full product id, Meta the numeric one; GA4 `view_item` hardcodes `GBP`, Meta reads the shop currency). A new destination or a consent fix has poor locality: it also needs CSP hosts, a root loader field and an env declaration in separate files.
- **Deletion test:** Not pass-throughs: deleting either removes real event behaviour. `whenIdleAfterLoad` also earns its keep, since deleting it would copy the deferral into both.
- **Evidence:** commit `0b03c91` (6 code and config files plus `.env.example` for one destination); follow-up `0e86d7b` (CSP `frame-src` was missing for the same destination).
- **Strength:** Speculative

## 12. Failed-query protection is something each loader has to remember

- **Files:** `app/lib/retry.ts`, `routes/products.$handle.tsx`, `routes/collections.$handle.tsx`, other loaders that call `context.storefront.query`
- **Problem:** The rule "one failed Storefront read must not turn the page into the error screen" is applied query by query. A caller must know to wrap with `retryOnce`, that it is for reads only, and nothing checks either, so locality is poor: `collections.all`, `_index` and the other loaders run unwrapped.
- **Deletion test:** `retryOnce` is a few lines; deleting it would copy a try/retry into four call sites, so it earns a little, but its depth is low. The friction is in who has to call it.
- **Evidence:** commit `423d979` (2026-12-10, a Google result showing "499 Client Closed Request", see [[changelog]]); `rg retryOnce app` finds only the two routes.
- **Strength:** Speculative

## Glossary proposals (no `GLOSSARY.md` exists; not created)

add-on, internal helper product (option-source product, not sold), slider option, swatch, flagship page, category (collection), guide (collection copy), page slug, draft / published content, headless channel ("Wood Headless").
