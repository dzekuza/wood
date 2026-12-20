---
tags: [architecture]
updated: 2026-12-15
---

# Data Flow

How state and data move through the app.

## Server data

Route loaders fetch from the Storefront API with `context.storefront.query`, with queries co-located in the route (shared fragments in `app/lib/fragments.ts`). Hydrogen cache strategies (`CacheShort` etc.) are used in `root.tsx`, `collections.all`, `collections.$handle`, `products.$handle`, `localization` and `lib/pageContent.server.ts`. Buyer country (session) is passed as `@inContext` so prices show the right currency. Admin-only data (page content draft/published) goes through the Admin API server-side only; see [[edit-toolbar]]. Generated types: `storefrontapi.generated.d.ts` (`npm run codegen`).

## Client data

No client data library (no TanStack Query in `package.json`). Mutations post to route actions (`/cart`, `/localization`, `/api/page-content`) and React Router revalidates loaders.

## Analytics events

`GoogleAnalytics` and `MetaPixel` subscribe to Hydrogen analytics events (`useAnalytics`) and re-send the current page view on `visitorConsentCollected`. GA4 is gated by `canTrack()`, the Meta pixel by `marketingAllowed` and `saleOfDataAllowed`. Both fetch their third-party script only after window `load` and idle (`lib/when-idle.ts`). Neither sends the purchase: checkout is on Shopify's domain.

Consent comes from Shopify's privacy banner (`withPrivacyBanner: true` in `root.tsx`). The footer's `CookiePreferencesButton` reopens the preferences (`window.privacyBanner.showPreferences()`). Which visitors see the banner is a Shopify Admin setting, not code.

## Client state

- Session cookie (`AppSession`): country, cart id, customer session.
- Browser-local hooks: `useFavourites` (favourites list), `useUnitSystem` (metric/imperial); unit also travels in the URL (`unitFromSearchParams`).
- Variant and filter state live in URL search params (`variants.ts`, `collectionFilters.ts`). A `?variant=<id>` link is resolved on the server: the product loader matches it against the first 250 variants and, when it is not among them, fetches that variant by id (`LINKED_VARIANT_QUERY` in `routes/products.$handle.tsx`).
- Edit mode state in `EditToolbarProvider`.

## Forms

React Hook Form and Zod are not used. Forms use React Router `<Form>`/fetchers with action-side validation (`routes/cart.tsx`, `account.*`, `localization.tsx`, `api.page-content.tsx`).

## Loading / error / empty

Errors: the critical queries of `products.$handle` and `collections.$handle` are tried twice (`retryOnce` in `lib/retry.ts`); other loaders do not use it. `app/root.tsx` exports the `ErrorBoundary`. `entry.server.tsx` sends a 500 render as 503 with `Retry-After: 120`, so crawlers come back later.

Loading: TODO: unknown. No shared skeleton was catalogued; routes handle their own empty states (e.g. `getEmptyPredictiveSearchResult` in `lib/search.ts`).

## Related

[[system-overview]] · [[api-architecture]] · [[codebase-map]]
