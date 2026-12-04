---
tags: [frontend, shopify, content]
updated: 2026-12-04
---

# Site top bar (`SiteTopBar`)

A thin promo strip rendered above `<Header>` on every route. Controlled
entirely from **Shopify Admin → Content → Metaobjects** — on/off, message and
link, no deploy needed. Not to be confused with the pre-existing
[[homepage-content|home_page]]-adjacent `AnnouncementBar` (the rotating
free-delivery/socials/contact row inside `<Header>`, driven by the hardcoded
`ANNOUNCEMENT_MESSAGES` constant in `app/lib/site.ts`) — the two are
independent and can both be visible at once.

> [!success] Live
> `announcement_bar` metaobject definition created on `wood-123252`
> (2026-12-04), singleton entry seeded at handle `main`, switched **off**.
> Verified end-to-end with a direct Storefront API round trip (enable → read
> back → disable) — see [[decisions-log]] ADR-0028.

## The model

| Metaobject type    | Handle | Fields                                                                            |
| ------------------ | ------ | --------------------------------------------------------------------------------- |
| `announcement_bar` | `main` | `enabled` (boolean) · `message` (single_line_text_field) · `link` (url, optional) |

Unlike `page_content`, this type grants **Storefront read access**
(`access.storefront = PUBLIC_READ`) — there is no draft/publish workflow, so
`app/root.tsx`'s loader reads it straight off the Storefront API, same
mechanism as `home_page` ([[homepage-content]]). `admin` access was left at
its default (merchant-editable) rather than set explicitly: Shopify only
allows the `admin` access override on `$app:`-reserved types, and this is a
plain custom-app type like `home_page` and `page_content`.

## The code

- `app/lib/topBar.ts` — `TOP_BAR_QUERY`, `TopBarContent` type, `buildTopBarContent()`.
  Off (`enabled: false`) is the hard default: a store that never configures
  the bar, or whose switch is on with no message, renders nothing.
- `app/root.tsx`'s `loadCriticalData` fetches `TOP_BAR_QUERY` in parallel with
  `HEADER_QUERY` (it's above-the-fold content on every route) and `.catch()`s
  it — a missing/unreachable metaobject must not 500 the page, only render no
  bar.
- `app/components/SiteTopBar.tsx` — renders `null` when disabled; otherwise a
  single `<div class="site-top-bar">`, the message wrapped in an `<a>` only
  when `link` is set.
- `app/components/PageLayout.tsx` renders `<SiteTopBar>` first, before
  `<Header>` — literally above it in the DOM.
- `scripts/setup-announcement-bar-metaobject.mjs` — one-time Admin API setup
  (idempotent: detects an existing definition/entry and leaves it alone).

## Styling

`.site-top-bar` in `app/styles/app.css`, right before the existing
`.announcement-bar` block. Dark ink band (`--cwf-ink` / `--cwf-surface`),
13px Plus Jakarta Sans, matching the rest of the header chrome. Deliberately
**not** `position: sticky` — it sits in normal flow above the sticky
`.header` and scrolls away once the header pins to the viewport top, same as
any other content above the header. No CLS either way: it either doesn't
mount (disabled) or renders with its final content server-side on first
paint (no client fetch, no layout shift after hydration).

## Admin → Content → Metaobjects, for the client

1. Content → Metaobjects → **Announcement bar** → entry `main`.
2. **Enabled** — the on/off switch.
3. **Message** — the text shown in the bar.
4. **Link** — where it goes when clicked (leave blank for plain text, no link).

Changes are read with the Storefront API's normal cache (`CacheShort`, a few
seconds), so an edit reaches the live site almost immediately — no deploy, no
restart, same as `home_page`.

## Related

[[homepage-content]] · [[component-conventions]] · [[decisions-log]] ADR-0028
