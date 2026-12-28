---
tags: [meta, changelog]
updated: 2026-12-28
---

## 2026-12-28 — Collection copy: mantel shelf and hallway table wording

`app/lib/collectionContent.ts`: one sentence on the mantel beams collection (oak mantel shelf wording) and hallway-table wording in the console tables guide and FAQ. Uses approved facts only.

## 2026-12-23 — Architecture docs incremental sync (`c9bce6b`)

`codebase-map.md` synced `52db497` → `c9bce6b`: IndexNow key route; new IndexNow row in `integrations.md`. No chat reading.

## 2026-12-23 — IndexNow key file

Added `/d71031b34fac4f1996bff84b43cde710.txt` (`app/routes/[d71031b34fac4f1996bff84b43cde710.txt].tsx`) so IndexNow can verify ownership of the site. Live in `c9bce6b`.

## 2026-12-21 — Architecture docs incremental sync (`52db497`)

`codebase-map.md` synced `b38e943` → `52db497`: only data values changed (`ETSY_SHOP_RATING` 1,493 / 4.912, regenerated featured review sets in `app/data/etsy-*.ts`); no new exports, modules or routes. No chat reading.

## 2026-12-21 — Etsy review figures 1,425 → 1,493

Merged the 68 reviews missing from the export (30 Oct to 20 Dec, supplied as CSV and JSON) into the generated review data. Shop-wide count and average now 1,493 / 4.912 (shown as 4.91 on the About page). The new 5-star reviews of 40 to 320 characters were added to each product's featured set (12 per product, photo reviews first, newest first) and the homepage mix, with 15 review photos resized into `public/review-images/etsy/`. Per-product ratings (`ETSY_RATINGS_BY_HANDLE`) were NOT changed: they are stored rounded, so they cannot be recomputed without the full export. Done with a one-off merge, not `scripts/build-etsy-reviews.py`; the next full export through that script replaces all of it.

## 2026-12-15 — Architecture docs incremental sync (`b38e943`)

`codebase-map.md` synced `423d979` → `b38e943`: linked-variant lookup (`LINKED_VARIANT_QUERY`) in `codebase-map` and `data-flow`; route line numbers refreshed. No chat reading.

## 2026-12-15 — Feed links open on the linked variant's price

Merchant Center items link to `/products/<handle>?variant=<id>`. The product
page only searched the first 250 variants for that id and otherwise showed the
cheapest one, so the page, order button and JSON-LD price differed from the feed
for 1,698 of 2,730 submitted variants. The loader now fetches the linked variant
by id (`LINKED_VARIANT_QUERY`) when it is not among the 250 and checks it
belongs to the product. Live in `843a50a`; checked on production.

## 2026-12-10 — Architecture docs incremental sync (`423d979`)

`codebase-map.md` synced `fd042e7` → `423d979`: `retryOnce` and the 503 response in `codebase-map` and `data-flow`; new deepening candidate 12. No chat reading.

## 2026-12-10 — Error page no longer served to crawlers as 500

Google listed the mantel-beams collection as "Oops — 499 Client Closed Request"
(one failed Storefront query). New `retryOnce` (`app/lib/retry.ts`) around the
collection and product queries; failed renders now return 503 with
`Retry-After`. Committed to `main` and pushed.

## 2026-12-05 — Architecture docs incremental sync (`fd042e7`)

`codebase-map.md` synced `0e86d7b` → `fd042e7`: `CookiePreferencesButton` in `codebase-map`, `data-flow` and `integrations`; `app.css` figures in deepening candidate 10. No chat reading.

## 2026-12-05 — Homepage category links restyled

`.demo-category-links` was a left-aligned block on the beige page surface with
no top space. Now white edge to edge, centred, links as pill chips (`app.css`).
Links unchanged. Previewed by injecting the CSS into the live page. Committed
to `main` and pushed.

## 2026-12-05 — "Cookie preferences" link in the footer

New `CookiePreferencesButton` reopens Shopify's consent preferences. Checked
live: the banner is enabled but shown to `GB` visitors only. Typecheck and build
pass. Committed to `main` and pushed.

## 2026-12-05 — Architecture docs incremental sync (`0e86d7b`)

`codebase-map.md` synced `0235b25` → `0e86d7b` (`main`): CSP `frame-src` noted in `codebase-map`, `integrations` and deepening candidate 11. No chat reading.

## 2026-12-05 — Architecture docs incremental sync (`0235b25`)

`codebase-map.md` synced `c546436` → `0235b25` (branch `feat/meta-pixel`): `MetaPixel` and `whenIdleAfterLoad` rows, line numbers; `data-flow` analytics section; new deepening candidate 11. No chat reading.

## 2026-12-05 — CSP `frame-src` for the Meta pixel

Live check after deploy: pixel loads and `PageView` is sent, but Meta's iframe
form fallback was blocked. Added `frameSrc` in `entry.server.tsx`. Typecheck
clean. Committed to `main` and pushed.

## 2026-12-05 — Meta (Facebook & Instagram) pixel on the Hydrogen storefront

Shopify's Facebook & Instagram app pixel only ran on checkout. New
`MetaPixel` component sends `PageView`, `ViewContent`, `Search` and `AddToCart`
after marketing consent; CSP allows the Meta hosts; shared `whenIdleAfterLoad`
moved to `lib/when-idle.ts`. New env var `PUBLIC_META_PIXEL_ID` (not yet set in
Oxygen). Typecheck, build and an isolated logic test pass; not verified in a
real browser (local dev/preview asked for a Shopify CLI login). Merged into
`main` on 2026-12-05.
See [[decisions-log]] ADR-0029.

## 2026-12-05 — Architecture docs incremental sync (`c546436`)

`codebase-map.md` synced `b6a190f` → `c546436`: site top bar rows, `root.tsx` line numbers, setup script; small updates to `integrations`, `system-overview`; new deepening candidate 10 (`app.css`). No chat reading.

## 2026-12-04 — Site top bar (admin on/off/text/link) above the header

Added `SiteTopBar`, rendered before `<Header>` on every route. Fully
controlled from Admin → Content → Metaobjects via a new `announcement_bar`
singleton metaobject (`enabled` boolean, `message` text, `link` url),
Storefront-public read access — same read mechanism as `home_page`, no draft
step. Default seeded **disabled**, so nothing changes on the live site until
the client flips the switch. `npm run typecheck` clean; GraphQL round-tripped
directly against `wood-123252`'s Storefront API (enable → verify → disable).
Docs: [[announcement-bar]], [[decisions-log]] ADR-0028. Not committed —
awaiting the client's OK.

## 2026-12-04 — Architecture docs incremental sync (`b6a190f`)

`codebase-map.md` synced `618f491` → `b6a190f`: `formatArticleDate`, `ArticleCard`, `ProductItem` `priority`, `/__manifest` robots rule, blog loader line numbers; `tech-stack.md` `allowScripts`. No chat reading on this run.

## 2026-12-04 — Architecture docs incremental sync

`codebase-map.md` synced `b18f355` → `618f491` (`main`): `/articles/:handle` redirect, product-page guide links, new guide links and category copy, CSP `google.co.uk`, `reset.css` import, line numbers. New deepening candidate 9 (guide links). Unmerged branch `seo/dec-2026-index-links` (`3a115e8`) not documented. No chat reading on this run.

## 2026-11-26 — Merchant Center "Inappropriate image" fix (3 products)

Removed 7 product-media images flagged by Google Merchant Center as "Inappropriate image in [] [GB]" on Solid Oak Mantel Beam, Flamed Solid Oak Mantel Beam and Solid Oak Fireplace Surround. Images were old Etsy-listing photos (`il_fullxfull.*`) with finish-type captions burned directly onto the photo ("Sanded", "Lightly Worked", "Heavily Worked") — a Google Shopping overlay-text policy violation — plus one eBay-review screenshot (`ebay5-review-18.jpg`) on Solid Oak Mantel Beam. Deleted via Admin GraphQL `fileDelete` (permanent); each product retains its clean professional/lifestyle photos. Sourced from the Craftwood ADS WhatsApp group.

## 2026-11-26 — Architecture docs incremental sync

`codebase-map.md` synced `e387cd5` → `b18f355`: added `INTERNAL_HELPER_HANDLES`/`isInternalHelperHandle`/`filterInternalHelpers` (`lib/upsells.ts`), updated PDP, collection, search and sitemap rows and line numbers. New deepening candidate 8 (hidden-product rule). No chat reading on this run.

## 2026-11-25 — Architecture docs incremental sync

`codebase-map.md` synced `8c8428d` → `e387cd5`: added `catalogCache`, `/llms-full.txt`, AI-crawler rules in robots, `contactPageJsonLd`/`extractFaqsFromArticleHtml`, `EBAY_STORE_URL`. No chat reading on this run.

## 2026-11-26 — SEO dashboard (seo.gvozdovic.com) synced

`craftedwood` client on the seo-audits dashboard updated: the 4 new guides added as published Posts (live URLs, SEO fields, linked to the Content sprint task; no cover images, each scores 86 on the post checklist), plan tasks updated (Content sprint, apex recheck), and new tasks added for the backlink pitches and the shipped work (SKUs, schema, www links, shelf keywords). Tracking checked: rank tracker domain, UK/English, desktop and mobile, monthly, 28 keywords; Search Console bound to `sc-domain:craftwoodfurniture.co.uk` (owner account); audit score 98 but capped at 50 pages. OpenSEO key pages cannot be switched to www (OpenSEO strips `www.` on save); a first attempt briefly emptied the list and it was restored with the same roles and topics. Rankings and Comparisons still need "Sync now" in the dashboard (no MCP sync tool).

## 2026-11-25 — 4 SEO guides published, www link fix, shelf keywords tracked

Published 4 guides in Shopify blog `news` (Admin API, `isPublished: true`, SEO title/description in `global.title_tag`/`description_tag`): `oak-mantel-beam-clearance-above-log-burner`, `solid-oak-vs-oak-veneer-mantel-beams`, `how-to-fit-floating-shelves-plasterboard-stud-dot-and-dab`, `alcove-floating-shelves-uk-measuring-spacing-guide`. No cover images (none in frontmatter). Also moved non-www internal links to www in 3 live guides and added 3 shelf keywords to the OpenSEO CraftedWood tracker (monthly check, max 366 credits). SKU backfill done and verified: 7,158 variants across the 9 main products got readable SKUs via `productVariantsBulkUpdate` (prefixes FS, FSB, FP, MB, MBF, MBC, CT, BT, DS + size and colour codes, e.g. `MB-10X6-6.5FT-CLR`). Coat racks, surcharge and helper products untouched.

## 2026-11-24 — Architecture docs incremental sync

`codebase-map.md` synced to `8c8428d`: only `structuredData.ts` (alternateName array) changed in code; hooks/TASKS.md are tooling, not architecture. No chat reading on this run.

## 2026-11-24 — Brand name variants in Organization schema

`organizationJsonLd()` (`app/lib/structuredData.ts`) now lists `alternateName` as `['CraftWood Furniture', 'CraftWoodFurniture', 'CraftWood']` to help the brand queries (position 5, low CTR) resolve to the homepage. Uncommitted at time of writing. Live Shopify article `oak-mantel-beam-sizes` (blog `news`) got an answer-first "sizes at a glance" section (length and profile tables) on 2026-11-24, edited via Admin API, not in git. Mantel sizes guide link wiring was already in place (`GUIDE_LINKS.mantelSizes`); the answer-first size table is CMS content in the Shopify article, not repo code.

## 2026-11-24 — Copy fixes + Merchant Center product-visibility cleanup

From Craftwood WhatsApp group requests: fixed "CraftWood Furniture" → "Craft Wood Furniture" in the announcement bar (`app/lib/site.ts`) and the homepage craftsmanship heading (CMS `page_content` metaobject, handle `index`); renamed footer link "Our makers" → "About Us" (`app/components/Footer.tsx`). Confirmed two helper products (coat-racks/Hooks Colours, aaa-types-of-corbels/Types of Corbels) are published everywhere and should be unpublished to satisfy the client's hide request — blocked by the Admin MCP connector's own safety policy on `publishableUnpublish`, so left for manual Admin action. See [[status]] for outstanding Merchant Center flags.

## 2026-11-23 — Architecture map incremental (synced b573b04)

Covered `2f800aa` (page-content published reads cached 60s via `CacheCustom`). Updated page-content-cms note and line refs. Docs only. Chats not read.

## 2026-11-23 — Architecture map incremental (synced 684220b)

Covered `684220b` (PDP breadcrumb + JSON-LD link to keyword-anchored collection; new `collectionLinkForHandles`). Updated product-page note and internalLinks row. Docs only. Chats not read.

## 2026-11-23 — Architecture map incremental (synced 324e699)

Covered `324e699` (`ETSY_SHOP_URL` in `site.ts`, Organization `sameAs`, `/llms.txt` section). Updated seo module row and Etsy integration row. Docs only. Chats not read.

## 2026-11-23 — Architecture map incremental (synced a290904)

Covered `a290904` (`CartSummary.tsx` gift-card `<details>` + free-delivery note; `app.css` container width/padding). UI/copy only; added note under cart section, bumped synced_commit. Docs only. Chats not read.

## 2026-11-22 — Architecture map incremental (synced 8349b01)

Covered `8349b01` (shelves copy in `collectionContent.ts`, content only). Updated `COLLECTION_CONTENT` row. Docs only. Chats not read.

## 2026-11-22 — Architecture map incremental (synced 06269d1)

Covered `06269d1` (bare-domain 301 to www: `app/lib/canonicalHost.ts`, called first in `server.ts`). Updated worker-entry rows. Docs only. Chats not read.

## 2026-11-20 — Architecture map incremental (synced de9658a)

Covered `6916ef8` (AboutPage/Blog/CollectionPage JSON-LD) and `de9658a` (internal links: `internalLinks.ts`, `RelatedLinks`, footer, home, blog routes). Updated `codebase-map` seo/collections rows. Docs only. Chats not read.

## 2026-11-20 — Architecture map incremental (synced 138c599)

Covered `138c599` (review-photo thumbnails, `reviewThumbnail()` in `TestimonialsMarquee.tsx`; recompressed texture swatches). Updated `codebase-map` row and synced_commit. Docs only. Chats not read.

## 2026-11-20 — Architecture map incremental (synced 10414fa)

Covered 5 perf commits (`9d12e7c`..`10414fa`): `lib/cache.ts` `editorialCache`, self-hosted fonts and Tabler subset, deferred GA4 load. Updated `codebase-map` and `integrations`. Docs only. Working tree differs from HEAD (uncommitted); flagged. Chats not read.

## 2026-11-20 — Architecture map incremental (synced eeb4446)

Updated `codebase-map` for `49db18c` (`aboutPageJsonLd`, `blogJsonLd`) and `eeb4446` (`internalLinks.ts`, `RelatedLinks`, `guides` in collection content). Docs only. Working tree on `seo/schema-internal-links` shows those files reverted/deleted (uncommitted); flagged in the map. Chats not read.

## 2026-11-18 — Architecture notes filled (first full run, synced 0ecfd74)

Added `codebase-map`, `integrations`, `deepening-candidates`, `decisions-from-chat`; filled `system-overview`, `folder-structure`, `tech-stack`, `data-flow`, `environment-variables`. Docs only, no code changed. Chats and CRM were not read on this run.

## 2026-11-16 — Mobile LCP: hero and category images (uncommitted, pending push)

OpenSEO Lighthouse (2026-11-16) showed mobile LCP of 6-12s on home, `/collections` and others, desktop 1-3s. Cause: the hero was a CSS `background-image` (found late, never prioritised) on the full-size Shopify PNG, and category cards loaded full-size PNGs. New `app/lib/shopifyImage.ts` (CDN `width` + `srcset` helpers). `HeroCarousel` now renders real `<img>` tags with `srcset`, `fetchPriority=high` on slide 1 (also removes the inline background style; `.demo-hero-img` in `demo.css`). `CategoryCard` images are resized with `srcset` and explicit dimensions. Blog CLS (0.34 mobile on `/blogs`, `/blogs/news`) not yet addressed.

## 2026-11-16 — Second Google Search Console verification file

Added `public/googlefac1a0cf53097d92.html`, alongside the earlier
`google40dbce897c805d36.html`. Google issues a fresh token per
verification attempt; keeping both is harmless and avoids re-doing this
if the first method/token doesn't take.

## 2026-11-16 — CSP allows Google remarketing hosts

`app/entry.server.tsx`: added `stats.g.doubleclick.net`, `*.doubleclick.net`, `www.google.com`, `www.google.lt` to `connectSrc` and `imgSrc`. The CSP was blocking the GA4/Ads audience pixel (2 console errors on every page), so remarketing audiences and some GA4 hits were lost. Review found that the guides are live (sitemap) and `llms.txt` already links them with the lead time aligned to site policy (5 days dispatch + 2-3 days delivery); no change needed there.

## 2026-11-16 — Google Search Console site-verification file

Added `public/google40dbce897c805d36.html` (Google's HTML-file verification
method) — a one-line static file served at the site root, required to
verify domain ownership in Google Search Console. No app code involved;
Vite's static `public/` passthrough serves it as-is.

## 2026-11-16 — Availability filter also removed from real collection pages

The 2026-11-01 fix only covered `/collections/all` (locally-built filters).
Native per-collection pages (`collections.$handle.tsx`) still showed
Shopify's built-in Availability facet in the sidebar, sourced straight from
`Collection.products(filters:)`. `getListAndBooleanFilters`
(`app/lib/collectionFilters.ts`) now also drops any filter with
`id === 'filter.v.availability'`, alongside the existing `PRICE_RANGE` drop —
same rationale as before: everything is made to order, so in
stock/out of stock is never a meaningful distinction here.

## 2026-11-01 — Two new how-to guides drafted; `content/blog/` added; llms.txt links them

- Drafted two buyer guides from Search Console and OpenSEO keyword data:
  `how-to-install-floating-shelves` (OpenSEO 2026-11-01, UK: "how to install floating shelves" 880 searches/month, "put up floating shelves" 390, "without brackets" 140) and
  `how-to-fit-an-oak-mantel-beam` (direct demand is small, 10 to 30 a month; written because the plan lists it as Guide 1 and it is the backlink and AI-citation hook, and it answers the wall-type and stove-clearance questions before an order).
- Sources are Markdown with front matter in `content/blog/<handle>.md`, with a rendered `.html` beside each for pasting into the Shopify article body. They are **not live**: articles live in Shopify Admin (Online Store, Blogs, News), so publishing is a manual step. Mirrored as drafts in seo-audits (client `craftedwood`).
- `app/routes/[llms.txt].tsx` links both guides. Do not deploy that change until both articles are published, or the links 404.
- No route or schema change: `blogs.$blogHandle.$articleHandle.tsx` already emits Article and BreadcrumbList JSON-LD, and `sitemap.articles` reads handles from Shopify, so publishing is enough.

## 2026-11-05 — Keyword-led category H1s and GSC-matched guide copy

From 3 months of Search Console data (OpenSEO, project "CraftedWood"):
category pages sit at positions 44–75, with zero non-brand clicks. Changes:

- `CollectionContent` (`app/lib/collectionContent.ts`) has a new `heading`
  field. `collections.$handle` renders it as the H1 and falls back to
  `collection.title`. H1s went from "Shelves" / "Mantel Beams" to
  "Solid Oak Floating Shelves" etc. Breadcrumbs still use the Shopify title.
- The second guide paragraph on each category used to repeat the first. It
  now carries the query wording people actually search: "oak mantel /
  mantelpiece / oak beam for the fireplace / rustic", "oak fire surround",
  "solid wood floating shelves", "wooden coat rack / coat hooks",
  "hallway table / solid wood console table".

Collection SEO titles updated in Shopify Admin (`collectionUpdate`, through
the project's `SHOPIFY_ADMIN_TOKEN`; descriptions sent back unchanged). The
code fallbacks (`seoTitle`) now match, so the title stays the same if the
Admin field is ever cleared:

| Collection                    | New title                                           |
| ----------------------------- | --------------------------------------------------- |
| solid-oak-mantel-beams        | Oak Mantel Beams & Mantelpieces \| Handmade UK      |
| solid-oak-fireplace-surrounds | Oak Fire Surrounds & Fireplace Surrounds \| UK Made |
| solid-oak-shelves             | Solid Oak Floating Shelves \| Solid Wood, UK Made   |
| solid-oak-coat-racks          | Oak Coat Racks \| Wall Mounted Wooden Coat Hooks    |
| console-tables                | Oak Console Tables \| Solid Wood Hallway Tables UK  |

Previous Admin titles were "Solid Oak … | Handmade UK" (coat racks: "Solid
Oak Coat Racks | Handmade, Wall Mounted"). Door stops and cube blocks still
have no guide entry (~340 words each).

The blog post `blogs/news/handcrafted-solid-oak-furniture-welcome-to-craft-wood-furniture`
had a 64-character `<title>`. Its SEO title (`global.title_tag` metafield,
set with `articleUpdate`) is now "Handcrafted Solid Oak Furniture | Craft Wood
Furniture" (54 characters). The visible title, H1 and URL are unchanged.

## 2026-11-05 — OpenSEO audit fixes: faceted-URL crawl waste, `/policies` description

Ran an OpenSEO site audit (79 pages, project "CraftedWood"): 0 critical,
0 warnings. Fixed the code-side info items:

- `[robots.txt].tsx` only had the locale-prefixed
  `Disallow: /*/collections/*filter*&*filter*` (from Shopify's template).
  This store has no locale prefix, so stacked `?filter=…&filter=…` URLs were
  crawlable. Added the unprefixed `/collections/*filter*&*filter*` rule.
- Facet links in `CollectionFilters` (`FilterValueRow`) now carry
  `rel="nofollow"`. Their URLs already canonicalise to the clean listing; this
  stops crawlers spending budget on every combination (28 crawled in the audit).
- `/policies` meta description lengthened (62 → 133 chars).

Left alone: PDP server response ~1.6–1.8 s, because `PRODUCT_QUERY` runs with
`CacheNone` on purpose so price edits show up straight away. One blog article
title is 64 chars; it needs a shorter SEO title in Shopify Admin.

## 2026-11-01 — Removed the "Availability" filter from `/collections/all`

Client asked for the sidebar's Availability block (In stock / Out of stock)
gone. Everything is made to order, so that distinction was never meaningful
for the shopper — `buildLocalFilters` (`app/lib/collectionFilters.ts`) now
only returns the Price facet; dropped the now-unused `available` branch from
`applyLocalFilters` and the `selectedOrFirstAvailableVariant` field from
`LocalFilterableProduct`. `collections.$handle.tsx` (real per-collection
pages) isn't affected — its filters come straight from Shopify's native
`Collection.products(filters:)`, untouched by this change. `ProductItem`'s
own sold-out badge still reads `availableForSale` from the GraphQL query, so
that field stays in `collections.all.tsx`'s `CollectionItem` fragment.

## 2026-10-31 — Investigated GSC "SEO decline"; fixed invalid `og:type`

Investigated a GSC average-position drop (-49 over 28 days). Root cause: the
homepage getting served for a much wider, largely irrelevant/junk query set
at deep positions, not an actual ranking loss on money pages — see
[[../frontend/seo-metadata#GSC decline investigation (2026-10-31)]]. Found
and fixed one real bug along the way: `seoMeta()` emitted `og:type` as the
literal string `og:product` for product pages instead of `product`
(`app/lib/seo.ts`).

## 2026-10-30 — Footer brand-column phone link removed

Client selected the `tel:` link under the tagline and asked for it gone — same de-emphasis intent as the contact page change above. Removed the `.footer-phone` link and its CSS from `app/components/Footer.tsx`/`app.css`; the phone number's only remaining footer appearance is the small, muted `.footer-legal` line at the very bottom. `CONTACT_PHONE_HREF` is now unused in `Footer.tsx` (dropped from the import); `CONTACT_PHONE_DISPLAY` stays, for the legal line.

## 2026-10-30 — Contact page: phone and address demoted back to quiet text

Client selected the 3-card `.contact-channels` grid and asked for phone and address to be less visible — the workshop wants email used, not calls or visits. Reverted to a single prominent `.contact-email-card` (capped at 880px, icon tile, bold value, CTA button — same markup as before the 3-up grid) and replaced the Phone/Visit-us cards with two small `.contact-secondary-line` paragraphs underneath: "Prefer to call? <tel: link>" and the company/address line, both at 13px and ~50%-opacity ink, no icon, no button, no card background. `contact.channels.1.*` `EditableText` fields are now unused (same pattern as the retired `contact.primary.*`/`contact.steps.*` fields noted in `edit-toolbar.md`) — not removed from the CMS schema, just no longer rendered.

## 2026-10-30 — Phone number also appended to the footer's legal line

Client selected `.footer-legal` directly and asked for the number there too. `app/components/Footer.tsx` now renders `{COMPANY_LEGAL_LINE} · {CONTACT_PHONE_DISPLAY}` rather than folding the phone number into the shared `COMPANY_LEGAL_LINE` constant — that constant is also used verbatim in `[llms.txt].tsx`, which doesn't need a phone number appended. The `.footer-phone` link added earlier (brand column, under the tagline) is unchanged; this is a second, plain-text appearance lower in the footer.

## 2026-10-30 — PDP: clean URL on arrival; size/length pre-selected, colour and add-ons not

Client report: a plain `/products/<handle>` link from a collection card showed nothing selected (as intended), but the address bar silently gained `?Beam+Size=...&Beam+Length=...&Oil+Colour=...` a moment later (Hydrogen's `useSelectedOptionInUrlParam`, see ADR-0026), and reloading that now-decorated URL flipped everything to "selected" — a bare page refresh changing what's displayed with no shopper action. Removed that hook call from `products.$handle.tsx`; the URL now only gains option params from `ProductForm`'s own picks.

Same conversation, the owner then narrowed the "nothing pre-selected" rule from ADR-0024/the earlier `isChosen` fix: a dimension option (Beam Size, Beam Length, Depth x Length, Leg Height) should show the page's real variant immediately; only Oil Colour and the add-on groups (Working Type, surcharges) should wait for an explicit pick. Added `isDefaultChosenOption` to `ProductForm.tsx` — see ADR-0024's second correction — so a non-colour `productOptions` entry defaults to shown-chosen while colour options and upsell groups still require a touch. The Order button correspondingly no longer blocks on size/length, only on colour and add-ons.

## 2026-10-30 — Contact page: Email/Phone cards redesigned as a 3-up grid with the address

The client selected the Email/Phone section and asked to fix its UI and layout (`/design-taste-frontend`). Problem: `.contact-email-card` capped at `max-width: 880px` inside the 1400px-wide `.archive-wrap`, so on desktop the two stacked cards left roughly a third of the page blank on the right — the house-rule failure "a section huddled on one side with the other half of the screen empty".

Replaced the stacked single-column cards (plus a separate plain-text `<address>` beneath them) with `.contact-channels`, a `repeat(auto-fit, minmax(260px, 1fr))` grid of three equal cards — Email, Phone, and a new "Visit us" card carrying the company name/address/numbers, all sharing one `.contact-channel-card` treatment (icon tile, uppercase label, bold value, copy line). The grid collapses to 2 then 1 column as the viewport narrows with no explicit breakpoint. `app/routes/contact.tsx` and the `.contact-email-card`/`.contact-company`/`.contact-channel-*`/`.contact-note*` rules in `app.css` (the `.contact-note*` ones were already dead — no JSX referenced them) were replaced accordingly; `EditableText` field keys (`contact.channels.0.*`, `contact.channels.1.*`) are unchanged, so no saved page-content override is orphaned.

## 2026-10-30 — Footer bottom bar flush to the edge

Dropped the `padding: 0 32px` on `.footer-bottom-inner` (the "© CRAFTWOOD FURNITURE LTD" / policy-links row) and `.footer-legal` (the company/VAT line) in `app.css` — the client selected the row directly and asked for the side padding gone. Both still center via `max-width: 1320px; margin: 0 auto`, so this only removes the inset from the row's own edges, not its horizontal position.

## 2026-10-30 — Phone number restored on the contact page and footer

The shop now has a real, answered number: `+44 7904 497890`. Restored `CONTACT_PHONE_DISPLAY` / `CONTACT_PHONE_HREF` in `app/lib/site.ts` (removed 2026-09-01 as an unverifiable claim — see the `0a7a708` commit — when there was genuinely no phone line). Added a second `.contact-email-card` to `app/routes/contact.tsx` ("Phone" / "Call +44 7904 497890", `tel:` link, new `contact.channels.1.*` `EditableText` fields) and a `tel:` link in the footer's brand column (`app/components/Footer.tsx`, new `.footer-phone` style in `app.css`). Scoped to just the contact page and footer, as asked — not added to the announcement bar, Organization JSON-LD, or anywhere else that names a contact channel.

## 2026-10-30 — Five PDP bugs from client review (Komentarai 2026-10-30.pdf)

- **Size reverting after a couple seconds, on most products**:
  `resolveSelectedOptions` (`app/lib/variantSelection.ts`) resolved the URL's
  option params by matching against this route's own 250-variant query
  (`variants(first: 250)` in `PRODUCT_VARIANTS_QUERY`). Any product with more
  combinations than that (size × length × colour × working type easily tops 1000) could have the just-picked combination fall outside the first 250, so
  the match failed and it silently fell back to the cheapest variant — which
  landed once the revalidated loader data overwrote the instant optimistic
  pick a moment later. Fix: when every option is already named in the URL
  (the normal case after any pick), skip the local 250-item cross-check
  entirely and hand the picked options straight to `PRODUCT_QUERY`'s
  `selectedOrFirstAvailableVariant`, which resolves against Shopify's full
  catalog server-side. The local-variant matching path is kept only for a
  partial/legacy link that names fewer options than the product has.
- **Oil Colour (and every other option) pre-selected on load**: `isChosen` in
  `ProductForm.tsx` had `productOptions.some((o) => o.name === name)`, which
  is true for every real variant option by construction — a leftover from
  before the "all required to add to cart" pass in `[[2026-10-29 — Options and
add-ons can be unselected; all required to add to cart]]` that never got
  removed. Dropped that branch; an option now only shows as chosen once the
  shopper touches it or the page was opened on a link that already names it.
- **Console "Depth x Length" dropdown sort order broken**: option values
  render in whatever order Shopify Admin has them in, not size order. Added
  `compareBySize()` to `app/lib/productOptionDisplay.ts` — sorts a size-like
  option's values by every number in the string, left to right — and applied
  it to both the dropdown and slider value lists in `ProductForm.tsx`.
- **"Leg Height" showing a price that doesn't apply to it**: the dropdown
  priced every value off `value.firstSelectableVariant.price`, which is that
  value's own cheapest combination of _other_ options, not the price with the
  current selection held fixed — so a leg-height value could show a different
  figure than its neighbours even though leg height itself never changes the
  price. Switched to `value.variant.price` (Hydrogen's selection-aware
  variant) and now only render the price suffix when it actually varies
  across the option's values.
- **Mobile beam-length slider: cm labels overlapping**: `.product-opt-progress-labels`
  had no mobile rule — a fixed 13px, no-wrap flex row fits short imperial
  labels ("3ft") but not longer metric ones ("91.4cm"...), which ran together
  with no visible gap. Added a `max-width: 767px` rule: `flex-wrap: wrap`,
  explicit gaps, smaller font.

## 2026-10-29 — Order blocked until every add-on group is picked

On the PDP, `ProductForm` now disables the add-to-cart button while any upsell
group (Working Type, Supercharge, ...) is still unpicked, and the button reads
"Select working type" (the group's label) instead of "Order now · price". It
follows the same `isChosen` rule that decides what is shown as selected, so a
link that already names the options still orders straight away.

## 2026-10-29 — Options and add-ons can be unselected; all required to order

On the PDP, clicking a chosen swatch, slider step or add-on button clears it, and
a dropdown has an enabled "Select …" entry that does the same. The Order button is
disabled and says "Select <option>" (variant options first, then add-on groups)
until everything is chosen again. Tested in a browser on the Mantel Beam (size,
length, colour, Working type) and the Floating Shelf (no add-ons): each clear
blocks, each re-pick unblocks, price stays £109 / £59. Cleared add-ons no longer
count toward the displayed surcharge. See ADR-0024.

## 2026-10-29 — Street address published

The company record (`COMPANY` in `site.ts`) now carries the street: "17 Sherwood
Street, Tonypandy CF40 2TB, United Kingdom" (`COMPANY_ADDRESS_LINE`). It appears
on the contact page, in the footer legal line, in `llms.txt` and as
`streetAddress` in the Organization JSON-LD. Previously only town and postcode
were published. The policy pages (e.g. contact information) live in Shopify and
need the same address there.

## 2026-10-29 — Live audit: stale dispatch time, stat label, menu link

Audited https://www.craftwoodfurniture.co.uk (12 product URLs: all 200, correct
canonical, page = button = JSON-LD price, no `aggregateRating`, `deliveryTime`
present; shipping policy already says 5 / 2–3 working days). Found: 11 product
pages still showed "5–10 working days" in the lead-time tile because the Shopify
`custom.lead_time` metafield overrode the coded default. The tile is now always
`LEAD_TIME` ("Dispatch up to 5 days") and the metafield is no longer queried.
Also: the landing-page stat reads "4.9★ Average rating on Etsy" (`CraftStats`),
and the header menu's `/pages/contact` (a 302) now links straight to `/contact`.

## 2026-10-29 — Reviews rebuilt from the Etsy export

From the owner's export (1,425 reviews): every displayed review is now
character-for-character the Etsy original with its real name (116 checked, 0
mismatches). Only 3 of the 17 old homepage reviews had matched. Product pages
show their own Etsy rating ("4.9 / 5 (677 on Etsy)"), cards and the PDP show no
stars for a product with no mapped listing, and the homepage/hero show 4.9 · 1.4k
(the real shop figure). New: `scripts/build-etsy-reviews.py`, `app/data/etsy-*.ts`,
63 photos in `public/review-images/etsy/`; removed: the old `r*.jpg` photos,
`aggregateRatings`/`getRatingSummary`, the home `STORE_REVIEWS_QUERY`. See ADR-0022.

## 2026-10-29 — Merchant Center brief: variants, ratings, urgency

Brief: "Merchant Center Fixes – Developer Brief" (28 Oct). See ADR-0021.

- **Scarcity removed:** the "N left in stock" note (`ProductForm`), the invented
  "N viewing now" counter, and the "slots left" pill (now just "Made to order").
- **Variants:** PDP opens on the cheapest available variant; `?variant=<id>` and
  option params in cm or inches select the named variant (`variantSelection.ts`);
  unknown/sold-out falls back to the cheapest. "From" price, Order button and
  JSON-LD price are the same figure.
- **Ratings:** `aggregateRating` removed from Product JSON-LD; PDP rating reads
  "(n on Etsy)"; the reviews headline reads "… reviews on Etsy".
- **Reviews:** each card says "Review from Etsy"; marquee repeats are
  aria-hidden filler (the PDP no longer pads short lists with visible
  duplicates). Review _text/names_ still need the Etsy export to verify.

## 2026-10-29 — About page story heading missing its bottom gap

`<h2 class="title">` inside `.story-copy` ("Furniture should feel honest…")
sat flush against its following paragraph. The global `h1, h2, h3` rule in
`app.css` sets no margin, which silently beats `reset.css`'s `h2 { margin-bottom:
1rem }` since app.css loads after it at equal specificity — the same
`.title` class gets its gap for free inside `.shead` only because `.shead`
itself carries `margin-bottom: 16px`; `.story-copy` had no equivalent. Added
`.story-copy .title { margin-bottom: 16px }` to match.

## 2026-10-29 — About page pillar-card body text sized down

`.story-card p` had no explicit `font-size`, so it inherited the global 17px
`<p>` default (`reset.css`) and read too large against the card's `h3`. Set
`font-size: 15px; line-height: 1.5`, at the user's request.

## 2026-10-29 — About page stat label line-height tightened

`.story-stat-label` had no explicit `line-height`, so its two-line labels
("DAYS TO DISPATCH" / "YOUR ORDER") inherited the body's loose default and
looked over-spaced at 11px. Set `line-height: 1.45`, at the user's request.

## 2026-10-29 — About page stat headings sized down

`.story-stat-value` (the "up to 5" / "2017" / "£0" tile headings) went from
`clamp(26px, 6vw, 42px)` to `clamp(20px, 4vw, 32px)` at the user's request —
smaller, quieter stat numbers that still fit one line at every width.

## 2026-10-29 — PDP upsell/add-on groups (Working Type etc.) also start unselected

The 2026-10-27 "no option preselected on load" change only covered real
Shopify variant options (`productOptions` in `ProductForm.tsx`) — add-on
groups built by `buildUpsellGroups` (e.g. "Working Type": Sanded / Lightly
Worked / Heavily Worked, or any other `custom.addon_products` surcharge
group) went through a separate `selectedUpsells` state that was initialised
straight to `group.defaultOptionKey` and rendered as selected immediately,
with no equivalent "touched" gate.

`ProductForm.tsx` now reuses the same `isChosen`/`markTouched` mechanism,
keyed by `group.id`, for upsell groups: `selectedUpsells[group.id]` still
defaults to `group.defaultOptionKey` under the hood (so price/cart-line
behaviour is unchanged), but no option pill is shown `data-selected` and no
value appears in the row's label until the shopper actually clicks one —
matching every other PDP option. Both the image-swatch and plain-button
upsell option branches were updated.

## 2026-10-29 — Header search bar collapsed to a sliver at laptop widths

At common laptop widths (~1000–1240px, below the inline search bar's old
960px hide-breakpoint) `.header-search` was being crushed to ~80px wide.
`.header-logo`, `.header-menu-desktop` and `.header-topbar-ctas` are all
`flex-shrink: 0`, so `.header-search` (`flex: 1 0 0; min-width: 0`) was the
only item absorbing the row's squeeze once the nav menu + logo + CTAs
already filled most of the available width. `.header-search-results`
(the dropdown) matches its parent's width, so it collapsed too — rendering
as a near-unusable sliver with clipped suggestion text and no backdrop,
floating over the page content.

Fixed in `app/styles/app.css`: `.header-search` now has `min-width: 180px`
as a floor, and the swap-to-icon breakpoint (both `.header-search`'s
`display: none` and `.header-icon-link`'s `display: inline-flex`) moved
from `960px` to `1240px` so the inline bar never renders without enough
room for it. Below 1240px the header now shows the compact search icon,
which opens the full-width `Aside` drawer instead.

## 2026-10-29 — About page stat/CTA layout bugs fixed

Three real layout bugs on `/about`, found by screenshotting the live page:

- `.story-panel` (the ≤5 / 2017 / £0 stat row) had no `align-items`, so a
  longer stat value ("up to 5") wrapped to 2-3 lines while its siblings
  stayed single-line, knocking the three `UPPERCASE` labels out of
  horizontal alignment. Fixed with `align-items: end` on `.story-panel` so
  labels always sit on the row's bottom edge regardless of value height.
- `.story-stat-value` was a fixed `42px` Mark Bold — too wide for a 3-column
  stat row on a 375px phone (~94px per column), so "up to 5" wrapped onto
  three lines. Changed to `clamp(26px, 6vw, 42px)`; `.story-panel` also gets
  tighter `padding`/`gap` at `≤480px`.
- `.btn-pill` (used for every pill CTA site-wide, e.g. "Browse the
  collection") had a fixed `height: 50px` and no `white-space: nowrap`, so
  wrapped two-line button text overflowed the pill and the rounded border
  visibly cut across the second line. Added `white-space: nowrap` to the
  base class. `.story-cta` (the "Questions about a size or finish?" CTA row)
  also had no mobile breakpoint and stayed a cramped flex row at phone
  width — added `flex-direction: column` at `≤767px`.

## 2026-10-29 — About page CTA relabelled

The About page's primary CTA button (`app/routes/about.tsx`) now reads "Get in
touch" instead of "Plan a visit" — still links to `/contact`, copy-only change.

## 2026-10-29 — Dev preview renders inside Ship Studio's iframe

Hydrogen's CSP sets `frame-ancestors 'none'`, so the dev server rendered blank in
the embedded preview. `entry.server.tsx` now swaps it for `frame-ancestors *`
on localhost only; deployed hosts keep `'none'`.

## 2026-10-29 — Dispatch and delivery timing corrected sitewide

Every page now says orders dispatch within up to 5 days and delivery takes 2 to 3
working days (was "5 to 10 working days" production plus 1 to 5 days transit).
Updated: PDP lead-time default, assurance tiles and delivery accordion, category
copy/FAQs/specs (`collectionContent.ts`), home, About, FAQ accordions,
`llms.txt`, and `policy-drafts.md`. Product JSON-LD `shippingDetails` now carries
`deliveryTime` (handling 0-5 days, transit 2-3 days). A product or shop
`custom.lead_time` metafield in Shopify still overrides the PDP tile, so it must
hold the new wording too.

The PDP urgency line "3 workshop slots left this month" (an unverifiable scarcity
claim) is now "Made to order · Dispatched within up to 5 days".

## 2026-10-27 — PDP: no option preselected on load

`ProductForm.tsx` no longer shows size/length/oil colour as selected until the
shopper picks it (or the URL names the options). Hydrogen still resolves the
first available variant underneath, so price/stock stay correct. Dropdowns show a
"Select …" placeholder; the Order button (all viewports) scrolls to the first
unpicked option instead of adding to cart.

The PDP price (main and sticky bar) reads "From <lowest variant price>" until
the shopper picks any option (then the selected variant's real price), matching the product card (`ProductPrice` `from` prop;
`ProductForm` reports `onNoneChosenChange`; `priceRange` added to `PRODUCT_FRAGMENT`).

PDP dropdown options (e.g. Beam Size) now list "· from £X" per value, taken from
`optionValue.firstSelectableVariant.price` (no new GraphQL), via
`formatOptionPrice` in `ProductForm.tsx`. "from" because that variant's price also
depends on the other options (length etc.).

PDP specs block ("The honest specifications.") outer padding 48px → 32px (mobile
28/20 → 20/16, head gap 32 → 24) so it sits closer to its 22px inner cards. The
sticky bar's "From" eyebrow was dark-on-dark; now a translucent surface colour.
Spec card headings (`.pdp-spec-val`, e.g. "Solid European Oak") 22px → 18px.

## 2026-10-26 — Merchant Center misrepresentation: remove contradicting claims

Google suspended all UK products for "Misrepresentation" (manual check). Audit
found site copy that contradicted the written policies. Code fixes:

- Home categories subheading "Delivery in days—not months…" → "Made to order in
  5 to 10 working days, with free UK delivery." (`app/lib/homeContent.ts`).
- PDP guarantee strip: "30-day returns" → "Made to order"
  (`ProductAssurances.tsx`), because the refund policy excludes custom orders and
  every product is made to order. Product JSON-LD still states the 30-day window
  to match the written policy.
- About page stats: removed unverifiable "4 makers", "25 years of repair cover",
  "120+ hours" for facts the shop can show (5–10 working days, 6 oil finishes,
  free UK delivery) (`app/routes/about.tsx`).
- Contact policy email/address updated in Shopify Admin (hello@…, "Tonypandy CF40 2TB").

**Still open (Shopify Admin / owner, connector lacks `write_legal_policies`):**
rewrite Refund and Shipping policies to match made-to-order reality, save the
Terms text, fix the Privacy policy address, check Merchant Center business info,
decide on publishing a street address, then request review.

## 2026-10-25 — SEO round: category facts, return-policy schema, lighter share image

- **Category pages** (mantel beams, fireplace surrounds, shelves, coat racks,
  console tables): each guide now opens with an answer-first paragraph, an "at a
  glance" spec list and an "Explore more" link row (`specs` / `links` in
  `app/lib/collectionContent.ts`, rendered by `CollectionGuide`). Every spec is
  copied from the live product option lists (sizes, lengths, oil colours, surface
  styles, hook colours, 4cm tops); re-check them when the Shopify options change.
  The mantel collection and the home page ("Fitting a fireplace?" note under the
  popular products) now link to `/products/solid-oak-mantel-beam`.
- **Product JSON-LD**: `Offer.hasMerchantReturnPolicy` (30-day window, GB, links
  `/policies/refund-policy`), `mpn` from the SKU, and `gtin` when the variant
  barcode is 8 or 12-14 digits (`barcode` added to the variant fragment, types
  regenerated). `priceValidUntil` is not emitted: the shop has no price end date.
- **Default share image** is now `public/images/share-default.jpg` (1200x630,
  ~135 KB) instead of the 2.8 MB `/demo/hero-1.png`.
- **AI visibility baseline** (OpenSEO, ChatGPT + Google AI Overviews, 8 prompts,
  96 credits): CraftWood was mentioned in 0 of 14 answered results. Cited
  instead: Off the Grain (6), Celtic Timber (4), Only Oak Furniture (2), House of
  Oak (1), Traditional Beams (1). For the brand-name prompt the engines cited
  `craftwood-uk.com` (a different company) and Etsy.
- **Open for the owner**: `/policies/refund-policy` lists custom products as
  non-returnable while product pages say "30-day returns" (the schema follows the
  30 days); it names `craftwoodfurnitureuk@gmail.com` while the site publishes
  `hello@craftwoodfurniture.co.uk`; the policy page shows the mantel beam at
  £99 while the PDP shows £109. Guides that need finish, repair-cover or
  workshop-location claims are not written until those facts are confirmed.

## 2026-10-25 — /policies index restyled

`/policies` rendered unstyled (oversized H1, stacked bare links). It now uses
the same shell as `/policies/:handle`: `Breadcrumbs`, `.archive-hero`, and a
`.policy-list` of bordered link rows with an arrow icon (new classes in
`app.css`).

## 2026-10-22 — GA4 added, consent-aware

The GA4 property existed but nothing on the site sent data to it. Added
`GoogleAnalytics` (`app/components/GoogleAnalytics.tsx`), mounted in `root.tsx`
when `PUBLIC_GA_MEASUREMENT_ID` is set. `gtag.js` only loads after the visitor
accepts analytics in Shopify's privacy banner. Sends `page_view`, `view_item`,
`add_to_cart`. `entry.server.tsx` CSP now allows Google Tag Manager and Google
Analytics hosts. New `PUBLIC_GA_MEASUREMENT_ID` in `env.d.ts`, plus a new
`.env.example` listing every variable (none existed). Tracking stays off until
the variable is added to `.env` and to the Oxygen environment. `purchase` is
not tracked (checkout is on Shopify's domain). Also shortened the 8 collection
SEO titles in Shopify: the site appends " | Craft Wood Furniture", so the
brand was showing twice.

## 2026-10-22 — SEO fields written in Shopify, rank tracker extended

No code change. In Shopify admin (via MCP) all 8 collections now have an SEO
title and description, and 7 have a short intro (Mantel Beams, Coat Racks,
Shelves, Door Stops, Fireplace Surrounds, Console Tables, Cube Blocks;
"Most popular" has SEO fields only). `solid-oak-fireplace-surround` and
`solid-oak-block-side-table` got SEO titles, and 8 images missing alt text
(mantel beam, `coat-racks`, `aaa-types-of-corbels`) got alt text.

OpenSEO rank tracker (CraftedWood project) gained 7 keywords: oak mantel shelf,
oak shelf with black brackets, oak coat rack with shelf, oak block side table,
solid oak door stop, craftwood furniture, craft wood furniture. It still checks
mobile only, depth 40, monthly; desktop and depth 100 need the OpenSEO app.

Open: `coat-racks` and `aaa-types-of-corbels` are still published to Wood
Headless (the Shopify MCP blocks unpublishing; do it in admin). The
`working-type-surcharge` and `height-allowance-surcharge` products must stay
published — they are the cart surcharge add-ons. 22 draft products (mostly
duplicates) are not yet cleaned up.

## 2026-10-19 — £0 surcharge options no longer become cart lines

Client request: add-on choices that come from surcharge variants priced £0
(e.g. "Types of Corbels: Type A", "Working type: Sanded") must not show as
separate cart/checkout lines, must not count toward the cart quantity, and must
not be left behind when the product is removed. `products.$handle.tsx` now only
adds a surcharge line when its variant price is above 0; the choice is still
stored as an attribute on the main product line. Paid surcharges are unchanged.

Also fixed in `ProductForm`'s mobile "choose an option first" check: clicking
the already-selected slider step, or focusing a dropdown, now counts as choosing
it (previously a shopper who accepted a default value stayed blocked).

## 2026-10-19 — PDP carousel slide made square

`.pdp-carousel-slide` (mobile/tablet gallery) had `aspect-ratio: 1/1.05` while
the product image renders as a 1:1 square (`ProductImage` sets
`aspect-ratio:1/1`, Shopify crops are square), leaving sand-coloured bands above
and below the photo. The slide is now `1/1`, so the image fills it.

## 2026-10-19 — Street address removed from company info

The owner asked for the street and house number to come off the site. `COMPANY.address`
in `app/lib/site.ts` now holds only `locality` (Tonypandy), `postcode` (CF40 2TB)
and `country`; `street` and `area` (Llwynpia) are gone. The footer legal line,
`/contact` company block, `/llms.txt` and the `Organization` JSON-LD (no
`streetAddress`) all follow from that one constant. Email, company no. and VAT
no. are unchanged. The site has no phone number anywhere, so none is shown.

## 2026-10-19 — Sticky mobile order bar

On mobile the PDP's quantity + Order now + heart row is fixed to the bottom of
the viewport (`ProductForm`, `.pdp-cta-row.is-docked`). If the shopper hasn't
picked an option yet, Order now scrolls to and highlights the first unpicked
option instead of adding to cart. The old scroll-triggered sticky bar is hidden
on mobile.

## 2026-10-19 — Cookie consent banner enabled

`withPrivacyBanner` set to `true` in the root loader (`app/root.tsx`), so
Hydrogen loads Shopify's customer-privacy banner and gates Shopify analytics
on the visitor's choice. Regional banner behaviour is configured in Shopify
admin (Settings → Customer privacy). No custom UI added.

## 2026-10-18 — Company identity published

The owner supplied the trading company's public details (as listed on the Etsy
shop): CRAFTWOOD FURNITURE LTD, company no. 11805480, VAT GB 367201410,
17 Sherwood Street, Llwynpia, Tonypandy, CF40 2TB. They are now one constant,
`COMPANY` in `app/lib/site.ts`, used by the footer legal line, a details block
on `/contact`, the `Organization` JSON-LD (`legalName`, `vatID`, `identifier`,
`address`) and `/llms.txt`. Prompted by an AI-answer audit: ChatGPT could not
tell who ran the site, matched a different "Craftwood UK Interiors" company in
Hampshire, and called the shop "higher-risk". The address is described as the
business address — it is **not** stated to be the workshop; confirm with the
owner before writing "made in …" copy.

## 2026-10-18 — SEO audit round: schema, social tags, canonicals

Fixes from a full audit: JSON-LD (Organization, WebSite, Product with offer and
rating, Article, BreadcrumbList), Open Graph and Twitter tags on every page,
canonical + title + description on the article, About, Contact, policies and
generic pages, `noindex` on `/pages/favourites` and `/landing-oak`,
`<html lang="en-GB">`, `/llms.txt`, and the sitemap now lists `/contact` and
`/about` instead of the redirecting `/pages/contact`. See [[seo-metadata]].
Still open: product SEO fields in Shopify are empty (drafts agreed, not yet
written), collection descriptions are templated, and the About page still has
unverified stats ("25 years of repair cover", "120+ hours in a dining table").

## 2026-10-18 — Removed the remaining "Cotswolds" claims

The owner confirmed the workshop is not in the Cotswolds. Removed from the
homepage and landing-oak meta descriptions (`HOME_CONTENT_DEFAULTS.seo`), the
`ValueMarquee` ("Made to Order"), the FAQ answer, the landing-oak image alt
text and the `/about` heading. Copy edited through the [[edit-toolbar]] is
stored in `page_content` and overrides these defaults — if "Cotswolds" still
shows live, clear that override. No location is stated anywhere now; do not
reintroduce one without the owner giving the real town.

## 2026-10-18 — Sitemap: missing pages added, article URL fixed

`sitemap.$type.$page[.xml].tsx` now appends `/`, `/collections`,
`/collections/all` and `/blogs` to the `pages` sitemap (Shopify's resource
sitemap never lists them; Google had `/collections/all` as "unknown"). The
`articles` sitemap listed `/articles/{handle}`, which 404s — links now use
`/blogs/news/{handle}`. The blog handle `news` is a constant in that file
(`ARTICLE_BLOG_HANDLE`) because the sitemap only supplies the article handle;
change it if a second blog is ever added.

## 2026-10-18 — Add-on products out of Google; sitemap cleanup

- Products tagged `addon` (surcharge, "Hooks Colours", "Types of Corbels") now
  emit `<meta name="robots" content="noindex, nofollow">` on their PDP and are
  removed from `/sitemap/products/*.xml`. They stay active and public — the
  upsell pricing still reads them. The sitemap route fetches the `addon`
  handles and trims their `<url>` blocks, because Hydrogen's `getSitemap` has no
  tag filter. The tag in the sitemap query is spelled out (`tag:addon`) since
  codegen cannot interpolate `ADDON_TAG`.
- Sitemap no longer lists hreflang alternates (`/EN-US/…`, `/EN-CA/…`,
  `/FR-CA/…`): the shop is one market and those URLs 404. `locales: []`.
- Four product handles shortened with redirects (done in Admin via MCP).

## 2026-10-18 — Canonical host is `www.craftwoodfurniture.co.uk`

Search Console showed ~97% of impressions on the `www` host while canonicals
pointed at the bare domain. Canonicals now use `CANONICAL_HOST`
(`www.${SITE_DOMAIN}`, `app/lib/site.ts`); both hosts still count as public for
the noindex rule. **Must be paired with the primary domain in Shopify/Oxygen
being set to `www` (bare domain 301s to it)** — deploy first, then switch the
domain, so canonicals and redirect never disagree. Sitemap and robots.txt build
URLs from the request origin, so they follow whichever host serves them.

## 2026-10-18 — Homepage SEO title and description editable in Admin

`home_page` metaobject gained two fields, **SEO title** (`seo_title`) and **SEO
description** (`seo_description`), added to the live definition on `wood-123252`
via the Admin API. Edit them in Admin → Content → Metaobjects → Home page. The
title is rendered as "Craft Wood Furniture | {SEO title}". Blank falls back to
`HOME_CONTENT_DEFAULTS.seo` (the previous hard-coded text, so nothing changed on
deploy). The homepage `meta` now goes through `seoMeta`, so it also emits a
canonical link (`https://craftwoodfurniture.co.uk/`), which it lacked. See
[[homepage-content]]. Any other storefront needs the two fields added to its own
definition.

## 2026-10-18 — Article header matches the content column

The article title and date on `blogs.$blogHandle.$articleHandle` sit in a new
`.article-head` wrapper capped at 800px, the same width as `.article-body` and
`.article-page-image`, so the header, image and text share one left edge.
Other archive heroes are unchanged. Breadcrumbs stay full width.

## 2026-10-18 — New favicon (oak mark)

The oak X mark replaces the old SVG favicon. `public/` now has `favicon.ico`
(16/32/48), `favicon-48.png`, `favicon-192.png` (transparent) and
`apple-touch-icon.png` (180px, white background); `root.tsx` `links()` wires
them. Google wants a favicon in a multiple of 48px, hence the 48 and 192.
`public/favicon.svg` was deleted.

## 2026-10-18 — Non-public hosts send `X-Robots-Tag: noindex`

Any host other than `craftwoodfurniture.co.uk` / `www.` (the `*.myshopify.dev`
Oxygen URL, previews, localhost) now gets `X-Robots-Tag: noindex, nofollow` from
`entry.server.tsx`, via `isPublicHost` in `app/lib/site.ts`. Deliberately not a
robots.txt `Disallow`, because Google has to crawl a page to see its noindex.

## 2026-10-18 — PDP buy box shows a description summary, not the full text

Client CRO feedback: the full description above the Order-now button pushed it
far down the page, and the same text is repeated in the "Product Details"
accordion. The buy box now shows only the first paragraph
(`getDescriptionSummary` in `app/lib/description.ts`); the "Show more" toggle
and its CSS were removed. Full text stays in Product Details.

## 2026-10-18 — Cart quantity capped to real inventory

PDP quantity `+`, the Order-now button and the cart-line `+` now respect the
variant's `quantityAvailable` (helper `getStockLimit` in `app/lib/inventory.ts`;
`null` = untracked/backorder = no cap). The PDP shows "N left in stock" at 5 or
fewer and re-clamps the quantity when a lower-stock variant is picked. **Needs
the `unauthenticated_read_product_inventory` Storefront scope** on the Headless
channel — without it the field is null, nothing is capped, and the dev log shows
"Access denied for quantityAvailable". See [[decisions-log#ADR-0019]].

## 2026-10-15 — SEO fixes from the first OpenSEO audit

The OpenSEO audit of the newly public store (85 pages, 284 issues) traced most
issues to a few code gaps. Fixed:

- **Canonicals** ([[decisions-log#ADR-0018]]): collection, category, all
  products and blog listings now emit an absolute, path-only canonical, so
  filter, sort and pagination variants stop counting as duplicates. The PDP
  already had one, but it rendered as `<meta rel="canonical">` and was
  ignored; it is now a real `<link>`.
- **Meta descriptions**: products and collections use the Shopify SEO field,
  then their own description, then a written default; `/collections`,
  `/collections/all`, `/blogs` and `/blogs/{handle}` got hard-coded ones. All
  of this goes through the new `app/lib/seo.ts` helpers (see [[../frontend/utils]]).
- **`/collections` title**: the route had no `meta` export; it is now "Shop by
  Category".
- **Broken previous-page links**: the filter, price, clear-filters and sort
  URL builders deleted `cursor` but kept `direction`, producing
  `?direction=previous` URLs that 404. They now drop both, and
  `collections.$handle` 301s any existing cursorless `direction` URL.
- **Heading order**: every page jumped levels before the `<h1>` (drawer titles
  were `h3`, search labels `h5`) and the shop sidebar used `h4` under the `h1`.
  `Aside` titles are now `h2`, search labels `h3`, and sidebar labels `h2`. The
  CSS selectors moved with them, with `line-height`/`margin` pinned so the
  rendered styles match the old tags exactly (checked against live).

- **Re-audit** (same day, 76 pages): warnings fell from 192 to 11 and every
  critical issue was gone. The one code-side leftover, `/blogs` and
  `/blogs/news` both titled "Advice & Inspiration", was fixed by titling
  `/blogs` after its h1, "Stories from the Bench".

Not code issues, left for Admin: three orphan products
(`working-type-surcharge`, `aaa-types-of-corbels`, `coat-racks`) and product
titles carrying numbering such as "4.1." or running past 60 characters.

## 2026-10-15 — Coming-soon password gate removed

- The storefront is public. The `SITE_PASSWORD` check in the `root.tsx`
  loader, the `/coming-soon` route, its `App` render branch, the
  `.coming-soon*` CSS and the `Env.SITE_PASSWORD` type are all gone.
  `/coming-soon` now falls through to the `$.tsx` 404.
- `SITE_PASSWORD` is still set in the Oxygen environment. The code no longer
  reads it, so it does nothing; the owner can delete it.

## 2026-10-13 — PDP assurance icons; category sort order seeded

- **PDP assurance grid** (`.pdp-assure`): "Crafted Solid Oak" now uses a hammer
  icon (was an award ribbon) and "Free UK delivery" a package icon (was a
  wrench). Both are Tabler outline paths inlined like the other three.
- **Shopify store change** (Admin API, 2026-10-13): set collection
  `custom.sort_order` on every category — Mantel Beams 10, Coat Racks 20,
  Door Stops 30, Fireplace Surrounds 40, Cube Blocks 50, Shelves 60, Console
  Tables 70 — so the merchant can reorder categories from Admin.
- **PDP trust copy is toolbar-editable** ([[decisions-log#ADR-0016]]): the
  assurance tiles and guarantee strip moved into
  `app/components/ProductAssurances.tsx` and use `EditableText`. All product
  pages share one `page_content` entry, slug `product`. The lead-time title
  still comes from `custom.lead_time`.
- **PDP reviews now match the homepage**: `ReviewsSection` renders
  `TestimonialsMarquee` (white cards with filled stars, centered heading, "Read
  all 1.4k reviews on Etsy" button). The old `.tcard`/`.rev-marquee-*`/
  `.tgrid-*`/`.section-linen-cont` CSS was removed from `app.css`.
- **Review marquees scroll slower, at a constant speed**: duration is now
  card count × 10s (11.5s for the reverse row) instead of a fixed 46s/52s. The
  homepage rows went from 46s to 90s, and long PDP rows no longer race.
- **PDP description text size fixed**: the global `p { font-size: 1rem }` made
  every description paragraph 17px, ignoring `.pdp-sub` (16px) and
  `.pdp-acc-body` (14px). Paragraphs there now inherit size and line-height,
  and the `<p>` Shopify wraps around each list item has no margin, so lists
  sit tight.
- **Length slider restored on 1.1, 1.2 and 1.3 mantel beams**: the option was
  renamed "Beam Lenght" → "Beam Length" but `custom.slider_options` still said
  "Beam Lenght", so the exact-name match failed and they fell back to a
  dropdown. Updated the three metafields to `["Beam Length"]` (Admin API), and
  `isSliderOption` now treats "lenght" and "length" as the same so a spelling
  fix can't break it again.
- **PDP section headings 56px → 36px**: "The honest specifications.",
  "Crafted with care and precision." and "Recommended for you." now match
  the reviews heading on the same page (homepage section scale), instead of the
  site-wide 56px. See [[../frontend/design-system]] for the exception.
- **Footer policy links**: the bottom bar now links all five published Shopify
  policies: Returns & refunds, Shipping, Privacy, Terms, Contact information.
  `policies.$handle.tsx` gained `contactInformation` (`/policies/contact-information`).
  Legal notice is skipped until one is set in Admin. The links wrap on mobile.
- **Checkout 404 fixed (production)**: checkout links on
  `craftwoodfurniture.co.uk/cart/c/…` hit Hydrogen, which has no checkout. A
  new `cart.c.$.tsx` route redirects them to the myshopify domain.
  [[decisions-log#ADR-0017]] covers the proper checkout-subdomain fix.
- **PDP hides the placeholder "Title" option**: products without variants
  (e.g. 5.2 Solid Oak Shelf with Brackets) showed "Title: Default" because the
  placeholder value was renamed from "Default Title". `ProductForm` now skips
  any single-value option named `Title`.

## 2026-10-12 — PDP rating row uses the real per-product rating

The PDP header showed a hardcoded "★★★★★ 4.9 / 5" on every product, including
ones with no reviews (and e.g. the Coat Rack Rail, whose real average is 4.0).
It now reads `getRatingSummary(product.metafield)` — "4.0 / 5 (4)" — and a
product with no reviews shows "New product · See shop reviews", matching the
listing card. The `ReviewsSection` fallback (shop-wide reviews shown on such a
product) now says "4.9 · 1.4k shop reviews on Etsy" (from `STORE_REVIEW_COUNT`)
and links to `ETSY_REVIEWS_URL`, replacing a stale hardcoded "1,310 reviews".

## 2026-10-12 — Description rich-text styles; store setup via Admin API

- **PDP description** (`.pdp-sub` and the "Product Details" accordion body):
  the global reset stripped list bullets and paragraph spacing from the
  merchant's Shopify rich text. Added scoped styles for `p`, `ul/ol/li`
  (oak-coloured markers), `strong`, headings and links in `app.css`.
- **Shopify store changes** (Admin API, 2026-10-12):
  - Metafield definitions created, all `access.storefront = PUBLIC_READ` and
    pinned where per-item: Product `custom.lead_time` ("Lead time", single
    line text), Shop `custom.lead_time` (set to "5–10 working days"),
    Collection `custom.sort_order` ("Sort order", integer).
  - Main menu item "News" and the `news` blog renamed to "Advice &
    Inspiration" (handle and `/blogs/news` URL unchanged). The header query is
    `CacheLong`, so the new label appears once that cache expires.
- **Add-on prices checked:** every "AAA Working Type Surcharge" variant
  (Sanded / Lightly / Heavily Worked) is priced £0.00 in Shopify, so a £0.00
  add-on row in the cart is correct data, not a bug.

## 2026-10-12 — Client feedback round, part 2: swatches, category order, reviews proof, contact, hero

- **Photo swatches** (oil colours, hook colours): the name now sits under the
  photo instead of on a dark gradient; desktop hover shows a 240px enlarged
  preview (`SwatchZoom` in `ProductForm`). Previously hover only scaled the
  tile 5%, which the client didn't notice on desktop.
- **Category order** is merchant-editable via collection `custom.sort_order`
  ([[decisions-log#ADR-0015]]); homepage, Categories page and sidebar share
  `compareCategories`. Sidebar logic deduplicated into
  `buildSidebarCategories`. Sidebar count reads "N products + size & finish
  variations".
- **Testimonials** end with a "Read all 1.4k reviews on Etsy" link
  (`ETSY_REVIEWS_URL`).
- **Contact page** reduced to the hero ("Get in touch.") plus one email card;
  the "No ticket desk" card and the three-step section were removed along with
  their CSS. **Homepage contact block** is heading + email + one `mailto:` CTA.
- **Hero overlay** is a centred radial vignette instead of a flat 35% black
  (22% behind the copy fading to 0% at the edges, lowered again on request),
  so the room around the copy is visibly brighter. A lighter hero photo from the
  client is still the real fix.

## 2026-10-12 — Client feedback round (Komentarai 2026-10-11): cart add-ons, currency, PDP copy

- **Cart add-on bug.** Removing a product left its add-on (surcharge) line in
  the cart, which then popped up as its own row. `CartLineItem` now removes
  and re-quantities the product line _and_ its paired add-on lines together.
  Add-ons also render as their own visible row ("+ Working type: Lightly
  Worked · £x") instead of tiny inline text the client couldn't see.
  `CartMain` pairing now prefers the parent whose `{group: option}` attribute
  matches, so the same product twice in the cart pairs correctly.
- **Currency.** A cart keeps the currency of the market it was created in, so
  carts made before the GB market switched to GBP kept showing EUR amounts
  in the header badge. `root.tsx` now re-points the cart's buyer identity at
  the shopper's current country whenever the two disagree.
- **PDP copy** replaced per the client: highlights, trust line, assurance
  cards, "Production & Delivery" accordion, spec cards (Guarantee →
  Craftsmanship with hammer icon, Sourcing → Options with ruler icon), and the
  maker strip ("Our workshop", Oxfordshire line dropped).
- **Lead time is merchant-editable**: `custom.lead_time` (single-line text) on
  the product overrides the shop-level `custom.lead_time`; falls back to
  "5–10 working days". Both metafield definitions need
  `access.storefront = PUBLIC_READ`.
- **Product cards** with no reviews show "New product" instead of
  "0.0 (0 reviews)".
- **Social links** set to the real Facebook and Pinterest profiles.
- **Blog label** "Journal" → "Advice & Inspiration" (`BLOG_LABEL` in
  `lib/site.ts`). The header link label comes from the Shopify main menu and
  must be renamed there.

## 2026-09-10 — Upsell (add-on) options render as photo swatch tiles when their variant has an image

The client added Coat Racks as an add-on to the Solid Oak Mantle Beam product
and asked how to give its colour options (Black/White/Light Grey) the same
photo-tile look as Oil Colour. Turned out the image data was already being
fetched — `PRODUCT_VARIANT_FRAGMENT` (reused inside `addonProducts`'s nested
`variants` selection) already selects `image`, it just wasn't rendered.
`ProductForm` now checks `variant?.image` per upsell option and renders the
existing `.product-swatch-has-image` tile markup instead of a plain text
button whenever it's set — zero GraphQL changes. A surcharge (if any) becomes
a small corner badge (`.product-opt-surcharge-badge`) since the tile has no
room for inline text. See [[../frontend/components/common|common
components]] for the full mechanism, and set it per-variant the same way as
any other variant image: Shopify Admin → the add-on product → the specific
colour variant → variant image.

## 2026-09-10 — About page: oversized `.story-card h3`, stacked stat panel

Two unrelated layout bugs on the About page (`.story-*` classes, shared by
any future page reusing that pattern):

- `.story-card h3` had no `font-size` override, so it inherited the base
  `h1,h2,h3 { font-size: 56px }` rule meant for real page headings — a
  small 3-up pillar card ("Timber first" / "Joinery that shows" / "Built to
  stay in use") was rendering its heading at full hero-title size. Added
  `font-size: clamp(20px, 2.2vw, 26px); line-height: 1.25;`, matching the
  scale `.contact-primary-card .title` already uses for a comparable
  card-heading context.
- `.story-panel` (the "4 / 25 / 120+" stat block) was `display: grid` with
  no `grid-template-columns`, so its three `.story-stat` children fell onto
  separate implicit rows and stacked vertically instead of sitting inline.
  Added `grid-template-columns: repeat(3, 1fr)`. No extra mobile breakpoint
  needed — `.story-grid` already collapses to one column at 980px, which
  gives the panel the full page width back at the point three columns would
  otherwise get tight.

Verified with an isolated preview against the real `app.css` (both together,
since they sit in the same section).

## 2026-09-10 — Header dropdown: fixed hover square-corner overflow

The `.header-dropdown-menu` padding-removal earlier today (below) exposed a
second bug: with padding gone, the first/last item's `:hover` background
rectangle reached the container's rounded corners and poked past them
(square corners visibly overflowing the 10px rounded panel). Added
`overflow: hidden` to `.header-dropdown-menu` — the panel's own `box-shadow`
is unaffected (an element's own shadow isn't clipped by its own `overflow`),
only descendant content is. Verified with an isolated hover screenshot
against the real `app.css` before/after.

## 2026-09-10 — Fixed corrupted `outfit-medium.ttf`: every heading was rendering the wrong font

`public/fonts/outfit-medium.ttf` — self-hosted, used by every `h1`/`h2`/`h3`
and section-heading class site-wide — had its `name` table correctly
labelled "Outfit Medium" but shipped completely different, much rounder/
bolder glyph outlines. Every heading on every page (not just the About page
where the user first spotted it) was rendering that wrong face; the CSS
`font-family` cascade was never at fault. See
[[../frontend/design-system#Typography]] for the full diagnosis (glyph-shape
comparison against the real Google-hosted Outfit, not just a CSS check) and
the fix (converted `@fontsource/outfit`'s WOFF to TTF with `fontTools`,
overwrote the file in place — no code change).

## 2026-09-10 — Header nav dropdown: removed extra top/bottom padding

`.header-dropdown-menu` had `padding: 8px 0` plus a `padding-top: 16px`
override (net 16px top / 8px bottom around the item list). Removed both in
favour of `padding: 0` — `.header-dropdown-item` already carries its own
`10px 20px`, so the list still has breathing room, just without the extra
band of empty space above/below it inside the panel.

## 2026-09-10 — Edit toolbar rolled out to every content page

See [[decisions-log#ADR-0014]] for the full writeup. Short version: the
inline copy-editing toolbar ([[../frontend/edit-toolbar]]) only ran on the
homepage until today. Wired the same (already page-agnostic) mechanism into
`about.tsx`, `contact.tsx`, `collections._index.tsx`, `collections.all.tsx`,
`pages.favourites.tsx`, and `landing-oak.tsx` — each gets its own slug and
independent `page_content` metaobject entry, auto-created on first edit, no
Admin setup needed. `landing-oak`'s six exclusive components
(`ProductCarousel`, `FeaturedPicks`, `OakBenefits`, `ValueMarquee`,
`CraftStats`, `FaqAccordion`) got their first `EditableText` calls in the
process. Product/collection/search pages and the policy pages were
deliberately left out (live Shopify data / legal text edited in Admin, not
marketing copy) — confirmed with the client before doing the rollout, not
assumed.

## 2026-09-10 — Photo swatch tiles: gradient label + hover/press scale

`ProductForm`'s photo-backed colour swatch tiles (`.product-optn:has(.product-swatch-has-image)`,
see [[../frontend/components/common|common components]]):

- The value name (e.g. "White Oil") was a translucent rounded pill inset 6px
  from the tile edge. It's now a full-width bottom gradient overlay
  (`linear-gradient(to top, color-mix(in srgb, var(--cwf-ink-strong) 88%,
transparent), transparent)`) with the text sitting directly on the fade —
  no pill shape, no `backdrop-filter`. The selected-state pill-solidify
  override is gone with it; the existing box-shadow ring still carries
  selection.
- Tiles now scale up on hover (`scale(1.05)`, guarded to
  `(hover: hover) and (pointer: fine)` so a touch tap doesn't leave a
  lingering hover-scale) and further on press (`scale(1.08)` on `:active`,
  covering mouse press and touch tap alike).

Verified visually against a standalone preview page loading the real
`app.css` (not the live storefront — this store's `SITE_PASSWORD` gate makes
quick iteration awkward, and the change is presentational only).

## 2026-09-10 — Slider vs. dropdown is merchant-editable per product (Shopify Admin)

Built on the same-day fix below: the slider/dropdown choice is now also
controllable per product from Shopify Admin, no dev involvement needed.

- Live on `wood-123252.myshopify.com`: new `custom.slider_options` product
  metafield definition ("PDP Slider Options"), created via
  `scripts/setup-slider-options-metafield.mjs`. Shows up as an editable
  field directly on every product's edit page.
- `products.$handle.tsx`'s `Product` fragment now fetches it (`sliderOptions`
  alias); `ProductForm` gets it as `sliderOptionOverrides` and
  `isSliderOption()` uses it in place of the coded `SLIDER_OPTION_NAMES`
  whenever it's set. See [[decisions-log#ADR-0013]] for the full mechanism
  and a plan-restriction gotcha in the setup script (this store's plan
  rejects `access` on `metafieldDefinitionCreate`; storefront read has to be
  granted in a follow-up `metafieldDefinitionUpdate` call).
- Verified live: set the metafield on the fireplace-surround product,
  confirmed the affected option switched to the slider on the running dev
  server, then removed the test value.

## 2026-09-10 — Slider vs. dropdown is now an explicit option allowlist

`ProductForm.tsx` used to pick the length-slider control for any non-swatch
option whose name **contained** "length" or "lenght" (substring match). That
mis-fired on compound dimension options — e.g. "Mantle Beam (Front Side x
Top Side x Lenght)" — whose values are strings like `12.7cm x 10.2cm x
121.9cm` with no single scrubbable axis, so they rendered a slider that made
no sense.

Replaced with `isSliderOption()` / `SLIDER_OPTION_NAMES` in new
`app/lib/productOptionDisplay.ts` ([[../frontend/utils|utils catalog]]):
exact, case-insensitive option-name match, default `['Length']`. Any
non-swatch option not in that list now falls through to the dropdown
branch. To make a genuinely single-axis option (e.g. a real standalone
"Beam Length") use the slider, add its exact name to the list.

## 2026-09-10 — PDP image click opens lightbox

Clicking the product page gallery image now opens the shared `Lightbox`
([[../frontend/components/common|common components]]) instead of doing
nothing. Wired into `products.$handle.tsx` on both gallery presentations:

- desktop `.pdp-main-img` (the large image next to the thumb rail),
- mobile `.pdp-carousel-slide` (the swipeable carousel).

Both are wrapped in a new `.pdp-zoom-btn` (`position: absolute; inset: 0;
cursor: zoom-in`) button rather than adding an `onClick` to the existing
`div`, so the click target stays keyboard/AT-reachable. 3D-model gallery
items are untouched — no zoom button, no lightbox entry — only `image`-type
`galleryItems` populate `lightboxImages`. The lightbox opens to the image
that was clicked (index resolved by matching `image.url` against
`lightboxImages`, not by carousel/thumb position, so desktop and mobile stay
in sync even though they render the gallery independently).

No new component: this reuses the existing `Lightbox` used by
`TestimonialsMarquee`/`ReviewsSection`, so all three surfaces already share
one set of `.lightbox*` CSS rules.

## 2026-09-07 — New homepage process image

The "Craft wood Furniture" process section now shows an oak mantel beam above a
modern log-store fireplace instead of the old stone-wall mantel shot. Changed in
**two places**, because the live page reads the metaobject, not the coded
default:

- `public/demo/workshop.jpg` replaced (the `HOME_CONTENT_DEFAULTS.process.image`
  fallback, used only when the metaobject has no image),
- the `home_page` metaobject's `process_image` field repointed to a newly
  uploaded file, `home-workshop-2026-09.jpg`
  (`gid://shopify/MediaImage/65051214479702`), alt "Oak mantel beam above a
  modern log-store fireplace".

Note the project's `SHOPIFY_ADMIN_TOKEN` lacks `write_files`, so
`stagedUploadsCreate`/`fileCreate` had to go through the Shopify MCP
connection; only the binary POST to the staged Google Storage URL used curl.

## 2026-09-07 — Coat racks: hook colour is a real variant option ("Rack Colour")

The coat racks carried a single fused option, `Oil Colour + Hooks Colour`, with
30 combined values (`Clear + Black`, `Old Oak + Chrome`, …) alongside `Size`.
Shoppers could not pick the two independently, and the old 100-variant cap had
silently truncated `76cm - 5 Hooks` to 10 of its 30 colour values.

Split on **TEST Coat Rack with Shelf** (`gid://shopify/Product/10815930401110`)
via one async `productSet` into three real options — Size (4), **Oil Colour**
(Clear, Old Oak, Dark, Grey, Light Grey, White) and **Rack Colour** (Black,
Gold, Old Copper, Chrome, Old Brass) — giving the full 120 variants at £20.00
/ `CONTINUE`. 100 kept their `CR1-*` SKU, mapped across from the old fused
value; the 20 new `76cm` combos have none. Title, status, handle, tags,
description and media survived the re-sync. Value typos were normalised on the
way through (`Ligth Grey`, `Light Grey+OldCopper`, `White  + Old Copper`,
and one product's `Old Bronze` → `Old Brass`).

The option is named **Rack Colour**, not Hook Colour, at the merchant's
request, so `rack` joined the `isHardwareColourOption` pattern — otherwise a
metal option would have gone down the timber-texture path. `Old Brass` also
now resolves to the antique-brass tone instead of colliding with `Gold`.

**Only the TEST product is split.** The other ~10 coat racks still carry the
fused option and need the same treatment.

## 2026-09-07 — "Our Textures" tiles are named after the oil finishes

`TEXTURE_NAMES` in `TexturesGrid` renamed from invented grain names (Rustic
Oak, Whitewashed Oak, Golden Oak, Ash Grey, Natural Oak, Smoked Oak) to the six
finishes shoppers actually pick on the PDP: **Dark Oil, White Oil, Old Oak Oil,
Light Grey Oil, Clear Oil, Grey Oil** (left to right on the homepage, i.e.
mantel-beams, coat-racks, door-stops, fireplace-surrounds, cube-blocks,
shelves). Photos are unchanged.

**Known mismatch:** the finish→photo pairing here now disagrees with
`lib/swatches.ts` on two of six — the landing tile labelled White Oil shows
`texture-coat-racks.jpg` while the PDP's White Oil swatch shows
`texture-surround-mantels.jpg`, and Light Grey Oil is the same pair reversed.
The other four agree. Left as-is on purpose: the new labels came from the
merchant judging the photos by eye, and re-pointing `swatches.ts` would change
PDP swatches nobody asked to change.

## 2026-09-07 — Hardware colour options, and no more "+£0.00" on addons

Two PDP option fixes:

- **Zero-price addons no longer show a surcharge.** Every "Working type"
  option is a £0 surcharge variant, so each button carried a literal
  `+£0.00`. `ProductForm` now renders the `+<Money>` only when
  `parseFloat(variant.price.amount) > 0`; options with no surcharge variant
  at all still show "Free".
- **Hardware colour options (Hook Colour, Bracket Colour, …) are supported.**
  They already matched `isColourOption` (`/colou?r/`), so they rendered as
  swatches — but through `getSwatchTexture`, which would have given a "White"
  hook the white-oil wood grain. New `isHardwareColourOption()` in
  `lib/swatches.ts` (`/hook|handle|hardware|bracket|fixing|knob|hinge/i`)
  suppresses the timber-texture fallback for those options, and
  `getSwatchTone` now matches metals **before** the timber words so "Black"
  and "White" read as painted metal: brass, antique/aged brass,
  copper/bronze, chrome/nickel/stainless/silver/polished, and
  pewter/graphite/gunmetal/anthracite, each with a new
  `.product-swatch-tone-*` two-stop sheen in `app.css`. The Shopify-side
  option itself still has to be created on the product in the admin — the
  storefront just renders whatever values it finds.

## 2026-09-07 — Colour swatches render as full-bleed texture tiles

The Oil Colour row showed a 28px circular grain chip with the value name
underneath, which is too small to judge a finish by — the grain read as a
smudge. Photo-backed swatches are now 104px square tiles (88px under 767px,
`border-radius:16px`) with the texture covering the whole button and the value
name as a translucent blurred pill over its bottom edge; selection is a 2px ink
ring plus a solid pill. The pill wraps rather than ellipsising, so "Light Grey
Oil" stays readable. Implemented as CSS only
(`.product-optn:has(.product-swatch-has-image)` in `app.css`) — the sole
markup change in `ProductForm.tsx` is wrapping the value name in
`.product-swatch-name` so it is stylable, plus dropping the hover tooltip for
photo swatches (a full-size tile has nothing to preview; flat tone chips keep
it, and `.product-swatch-tooltip-preview img` went with it as dead CSS).

## 2026-09-07 — PDP sticky bar CTA scrolls to the buy box instead of adding to cart

`.pdp-sticky-bar` mounted its own `AddToCartButton` with the same `cartLines` as
the real buy box, so "Order now" at the bottom of a PDP added the current
variant + upsell selection blind — the shopper could not see what they were
buying, and the bar's own copy of the form duplicated the page's cart state.
Now it is a plain `<button type="button">` that calls `scrollToTop()`
(`window.scrollTo`, `behavior: 'auto'` under `prefers-reduced-motion`), sending
the shopper back to `ProductForm` where the options, quantity, upsells and the
real Add to cart live. Markup/CSS are unchanged (`.pdp-atc-wrap` +
`.pdp-atc-btn`), and the label still flips to "Sold out"; the button is no
longer disabled in that state since scrolling always works. `AddToCartButton`
and `useAside` are no longer imported by `products.$handle.tsx`.

## 2026-09-07 — "Our Textures" cards are no longer links, and drop the count

Each texture card was a `<Link>` to the underlying collection with a
`{n} product(s)` line under the finish name. Both were removed at the
merchant's request: the card is now a plain `<div>` (grain photo + finish
name), so the section is decorative rather than a second category nav, and the
count — which was the collection's product count, never a count of that finish
— is gone. The hover arrow badge (`.demo-tex-arrow`) and the hover image zoom
went with it, since neither means anything on a non-clickable card; their CSS
plus `.demo-tex-count` were deleted from `demo.css`. Note this repeats a
change that was reverted on 2026-09-04 — that revert is superseded.

## 2026-09-07 — "Our Textures" no longer shows non-texture categories

`TexturesGrid` rendered the exact same `Category[]` array as `CategoriesGrid`
above it, with no filtering — any collection with no entry in
`TEXTURE_IMAGES`/`TEXTURE_NAMES` (e.g. "Console Tables") fell back to its own
product photo and title, breaking the section's all-texture-swatch look.
Fixed by filtering `categories` to only handles present in `TEXTURE_IMAGES`
before rendering ([[../frontend/components/common#TexturesGrid]]); the
dropped category still appears in `CategoriesGrid`, just not here.

## 2026-09-04 — Mobile header overflow (cart clipped off-screen) and drawer height gap

Two real-device mobile bugs, verified with Chrome DevTools MCP's device
emulation (`390x844`, `375x667`, `360x740`, `320x568` — `claude-in-chrome`'s
`resize_window` couldn't get the actual page below ~579px CSS width, so it
couldn't reproduce either):

- **Header overflow.** `.header-topbar`'s two children (`.header-logo` and
  `.header-topbar-ctas`, holding the menu/search/account/currency/cart
  buttons) are both `flex-shrink: 0`. Their combined width (measured ~522px
  including padding) exceeds any phone viewport under ~520px, so the row
  overflowed and the cart button — last in the row — got pushed off-screen.
  Fixed in `app/styles/app.css` under a single `@media (max-width: 480px)`
  pass: logo `44px → 32px`, the four circular buttons (menu/search/account/
  cart) `40px → 36px`, currency pill padding/font tightened, topbar padding
  `16px 20px → 12px 14px`. Verified overflow-free at 480/390/375/360px; ~31px
  of overflow remains at 320px (iPhone SE 1st-gen, discontinued 2018) — left
  as a known limit rather than sacrificing a header control for it.
- **Drawer height gap.** `.overlay aside` (the mobile menu/search/cart
  drawer, [[../frontend/components/common#Aside|Aside.tsx]]) used
  `height: 100vh` alone. Some mobile browsers compute `100vh` against a
  different viewport state than what's currently visible (toolbar shown vs.
  hidden), leaving the drawer shorter than the screen and exposing the dark
  backdrop underneath. Added `height: 100dvh` after the `100vh` line — `dvh`
  tracks the real visible viewport continuously, `vh` stays as the fallback
  for browsers without `dvh` support.

---

## 2026-09-04 — Quantity stepper didn't scale the Order now button price

`ProductForm`'s `totalPrice` (shown as "Order now · £X" on the PDP CTA) was
`(variant price + upsell surcharge)` with no `* quantity` — so bumping the
qty stepper from 1 to 3 left the button's price unchanged even though the
actual cart line (added via `AddToCartButton`'s `lines`) was correct.
One-line fix in `app/components/ProductForm.tsx`. Verified: Solid Oak Block
at qty 1 → £71.35, qty 3 → £214.05.

---

## 2026-09-04 — PDP colour swatches get a static texture-photo fallback; "Our Textures" landing section keeps its original shape

Two follow-ups landed and were reverted same-day before settling here — see
[[decisions-log#ADR-0012]] for the full story:

- **Rejected:** making "Our Textures" purely decorative (no title/count/link).
- **Rejected:** making "Our Textures" show real per-finish product counts
  (Clear/Old Oak/Dark/Grey/Light Grey/White) computed from a whole-catalog
  scan, with images/colours read live from Shopify's `shopify--color-pattern`
  metaobjects.
- **Rejected:** PDP colour swatches reading the _real_ photographed finish
  images live off the product's `custom.oil_colour`/`custom.colour`
  metafields (bypassing the broken `ProductOptionValue.swatch` field) — this
  technically worked (verified real photos rendering for Clear/Old
  Oak/Dark/Grey), but was reverted as "wrong images" per user feedback.

**What actually shipped:**

- `TexturesGrid` is back to its original shape exactly (category title,
  product count, per-tile link to the collection, `texture-*.jpg` close-up
  images) — see the "Colour swatches..." entry above this one, which is now
  superseded on the "Our Textures" side.
- Tile titles now come from a new `TEXTURE_NAMES` map (`Rustic Oak`,
  `Whitewashed Oak`, `Golden Oak`, `Ash Grey`, `Natural Oak`, `Smoked Oak`) —
  finish/texture names, not the category name — falling back to the category
  title for any collection with no entry (e.g. Console Tables). The product
  count is still the collection's count, not tied to the new title.
- PDP Colour/Oil Colour swatches use a new `getSwatchTexture()` in
  `~/lib/swatches.ts`: the same six `texture-*.jpg` crops, reassigned by
  visual tone to the six named finishes, used as `ProductOptionSwatch`'s
  `forceSwatch` fallback image ahead of the flat `getSwatchTone` chip. Static
  local assets, not live Shopify data — see ADR-0012 for why real Shopify
  swatch data was abandoned as the fallback source.

---

## 2026-09-04 — "Our Textures" homepage section is now purely decorative

> [!warning] Reverted same day
> See the entry above ("PDP colour swatches get a static texture-photo
> fallback...") — this decorative-tiles version was rejected in favour of
> reverting to the original category-grid shape with renamed titles.

The section rendered `CategoriesGrid`'s exact category data (title, product
count, link to the collection) with grain close-up crops swapped in for the
category photo — so it read as a confusing second category-navigation grid
under an "Our Textures" heading, rather than a materials/finishes showcase.

`TexturesGrid` (`app/components/TexturesGrid.tsx`) tiles now show only the
close-up image — no title, count, or per-tile link (the `<Link>` per card was
removed entirely). The section-level "All Products" link stays. Corresponding
CSS (`.demo-tex-arrow`, `.demo-tex-title`, `.demo-tex-count` in
`app/styles/demo.css`) removed as unused.

> [!note] Still reusing category data, just for the image only
> The images are still keyed off the product categories (`TEXTURE_IMAGES` by
> collection handle) — this only removes the text/link chrome that made it
> _look_ like a nav grid. A future ask for genuine finish/colour swatches
> (Clear Oil, Old Oak, etc.) here would be a different data source, not this
> change.

---

## 2026-09-04 — Colour options get name-based fallback swatches, no longer wait on Shopify

Follow-up to the entry below: since `ProductOptionValue.swatch` isn't
resolving via either the Admin or Storefront API (all documented
preconditions verified correct — see [[decisions-log#ADR-0012]]), waiting on
Shopify wasn't a reliable path to visible swatches.

`ProductForm` (`app/components/ProductForm.tsx`) now force-routes any option
named `Colour`/`Color` (`isColourOption`, `/colou?r/i` on the option name)
into the swatch-rendering branch regardless of whether Shopify returns real
`swatch.color`/`swatch.image` data. `ProductOptionSwatch` gained a
`forceSwatch` prop so it renders a `getSwatchTone`-based flat colour chip
(same name-keyword tone map already used for `product-swatch-tone-oak`,
`-walnut`, `-whitewash`, etc.) instead of falling back to plain text when
there's no real swatch. If Shopify's linked-option swatch data ever starts
resolving, it takes over automatically — the branch already prefers real
`swatch.image`/`swatch.color` first.

Verified on Solid Oak Block: Colour now renders as 6 tone chips (Clear, Old
Oak, Dark, Grey, Light Grey, White) instead of a dropdown. "Size (cm)"
(compound `WxWxH` values) intentionally stays a dropdown — user declined
extending the length-slider treatment to compound size options, to avoid
also changing `Beam Size (Front Side x Top Side)` and similar options
elsewhere.

---

## 2026-09-04 — Colour option linking attempted for Solid Oak Block; swatches still not resolving via Storefront API

Requested: make the "Colour" option (Clear, Old Oak, Dark, Grey, Light Grey,
White) on **Solid Oak Block** render as image swatches instead of a dropdown,
same as the 2026-09-02 Oil Colour fix.

Live Shopify Admin changes made via the Admin GraphQL API (`SHOPIFY_ADMIN_TOKEN`
in `.env`), all confirmed with no `userErrors`:

- Created `custom.colour` (`list.metaobject_reference`, validated to the shared
  `Color` metaobject definition `43664605526`, storefront `PUBLIC_READ`).
- Created 6 new `shopify--color-pattern` metaobjects with **plain labels**
  (`Clear`, `Old Oak`, `Dark`, `Grey`, `Light Grey`, `White`), reusing the same
  hex colours/images as the existing "...Oil" entries used by Oil Colour.
- Linked the Colour option (`gid://shopify/ProductOption/13865293381974` on
  product `10815940657494`) to `custom.colour`, mapping each value to its new
  metaobject.

> [!warning] Linking an option value renames it to the metaobject's label
> `productOptionUpdate` **overwrites the option value's name** with the linked
> metaobject's `label` field the moment `linkedMetafieldValue` is set — it
> cannot be set independently (a follow-up call passing both `name` and
> `linkedMetafieldValue` was rejected: `CANNOT_COMBINE_LINKED_AND_NONLINKED_OPTION_VALUES`).
> This is why the existing Oil Colour metaobjects are labelled "Clear Oil",
> "Old Oak Oil", etc. — and why this fix needed brand-new metaobjects with
> plain labels rather than reusing those, to avoid renaming this product's
> live variant titles to "... Oil".

**Result: swatches still don't render.** After linking, `ProductOptionValue.swatch`
still returns `null` via the Storefront API for **both** the new Colour option
_and_ the pre-existing Oil Colour option on the beam products — so the
2026-09-02 entry's claim that Oil Colour swatches would "just work" once linked
was never actually verified end-to-end and appears to be wrong, or something
changed since. No API-detectable cause was found (checked: `access.storefront`
is `PUBLIC_READ` on both the metafield definition and the metaobject
definition; tried API versions 2024-10 through unstable — all `null`).

Tried switching the link to Shopify's _standard_ `shopify.color-pattern`
metafield definition (id `492270616918`, same underlying metaobject
definition) instead of the custom `custom.colour` one, since that's what
Shopify's own "Add options like size or color" Admin picker uses — this was
**rejected** with `INVALID_METAFIELD_VALUE_FOR_LINKED_OPTION`, meaning the
standard field enforces some extra validation on which metaobjects are
acceptable that isn't visible via the Admin GraphQL API. The option stayed
linked to `custom.colour` (no partial/broken state left behind).

**Current live state:** Colour option values are `Clear / Old Oak / Dark /
Grey / Light Grey / White` (names preserved) and linked to `custom.colour` →
the 6 new metaobjects. Storefront still shows the dropdown (`ProductForm`'s
`hasSwatches` check correctly falls back when `swatch` is `null` — no code
regression), so behaviour is unchanged for shoppers.

**Next step:** this needs to be finished in the Shopify Admin UI directly —
open Solid Oak Block → Options and variants → link "Colour" through the
built-in "Add options like size or color" flow (pick the new plain-labelled
entries, or reuse the "...Oil" ones) — since the UI evidently does something
beyond what `productOptionUpdate`/`metafieldDefinitionCreate` expose over the
API. Worth checking the _existing_ Oil Colour option there too, since it has
the identical unresolved-swatch symptom.

---

## 2026-09-04 — "Beam Lenght" option now renders as the length slider

`ProductForm`'s length-slider special-case only matched an option named
exactly `length`, so beam products (whose Shopify option is spelled
`Beam Lenght`, matching a real store typo) fell through to the generic
size dropdown instead of the step slider used elsewhere.

Fixed by loosening the check in `app/components/ProductForm.tsx` to match
any non-swatch option name containing `length` or `lenght` (case-insensitive),
so `Beam Lenght` (and any future `X Length` option) gets the same
progress-bar/slider treatment as the plain `Length` option. Verified against
the "TEST FLAMED Solid Oak Mantle Beam" product in the dev server — steps
render and clicking a step updates the selected variant/URL correctly.

---

## 2026-09-02 — Oil Colour swatches surfaced in the variant option picker

The six oil swatches (Clear, Old Oak, Dark, Grey, Light Grey, White — hex plus
images) already existed as `shopify--color-pattern` metaobject entries, but
"Add options like size or color" never offered them. Only "Height x Depth"
appeared.

Cause: an option can only be linked when **a Product metafield definition of
type `list.metaobject_reference` points at the metaobject definition**
([docs](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/metafield-linked)).
`custom.height_depth` is exactly that, which is why it was the only suggestion;
nothing pointed at the colour metaobject.

Fixed by creating `custom.oil_colour` (Oil Colour, `list.metaobject_reference`,
validated to metaobject definition `43664605526`, storefront `PUBLIC_READ`).
No code change — `ProductForm` already renders `swatch.color` /
`swatch.image` via `ProductOptionSwatch`.

> [!note] Existing products combine oil and hooks
> Their current option is a single "Oil Colour + Hooks Colour" with ~30 text
> values ("Clear + Black"). A linked option maps one metaobject per value, so
> using swatches means splitting it into two options — a variant restructure,
> not a settings change.

---

## 2026-09-02 — Add-ons became merchant-managed Shopify data

`UPSELL_GROUPS` is gone. An add-on is now just a product tagged `addon` with
`custom.addon_label` + `custom.addon_free_option`, and products opt in through
`custom.addon_products` — a **product-reference picker**, replacing the
typo-prone `custom.addon_groups` text list. The client can now create, rename,
reprice, retire, and re-target add-ons entirely in Admin, with no deploy.

`app/lib/upsells.ts` rewritten around `buildUpsellGroups()`. Because the
references expand inside `PRODUCT_QUERY`, `UPSELL_SURCHARGES_QUERY` and its
second Storefront round trip were deleted outright.

Hiding switched from the hardcoded `HIDDEN_PRODUCT_HANDLES` array to the
`addon` tag, so a new add-on hides itself. **`tags` had to be added to six
listing queries** (`_index` ×2, `landing-oak`, `collections.$handle`,
`collections.all`, `searchSuggestions`) — `filterHiddenProducts()` reads it, and
the Storefront API drops `-tag:` negation whenever `sortKey` is passed.

Shopify side: three metafield definitions created, both surcharge products
tagged and labelled, and all 11 catalog products backfilled with both add-ons so
nothing changed visually at cutover. One trap worth remembering — definitions
created via the Admin API default to `access.storefront: NONE`, which returns
`null` on the storefront and makes every add-on vanish; all three needed
`PUBLIC_READ`.

Verified against the running dev server: both rows render with live prices on
the Coat Rack PDP, detaching Height allowance from the Oak Doorstop removed just
that row, and neither surcharge product appears on `/` or `/collections/all`.

See [[../frontend/product-addons]] and [[decisions-log]] ADR-0011.

---

## 2026-09-02 — Header logo asset refreshed

`public/darkwood.svg` replaced with the new export. Diffed before installing:
the geometry, viewBox (`679x192`) and the four `#c9a27a` oak-mark fills are
byte-identical — **only the 18 wordmark fills changed, `#4A2F1F` → `#352F2A`**.
The designer had already applied the same rebase this session's token change
made in CSS, so the mark and the UI now agree.

Overwrote the existing file rather than adding `craftedwoodlogo.svg` and
repointing: same asset, same dimensions, so no markup or CSS changed, and
`landing-oak.tsx` — the other consumer of `darkwood.svg` — picks up the new
mark instead of being left on the old walnut one.

Verified in the browser: header logo renders at 156x44 from `/darkwood.svg`.

`public/logo.svg` (footer, coming-soon) needed nothing — it is the light-on-dark
variant and carries no walnut. **`public/favicon.svg` and `app/assets/favicon.svg`
still hold `#4A2F1F`** and were left alone; changing a favicon is a visible
identity change, so it wants asking first.

---

## 2026-09-02 — PDP maker strip matched to Figma `65:5096`

Five values on `.maker` were off the comp:

|             | was                            | now                                |
| ----------- | ------------------------------ | ---------------------------------- |
| ground      | `--cwf-dark` (`#443c35`)       | `--cwf-ink` (`#1c1c1c`)            |
| columns     | `1fr 1.4fr`                    | `1fr 1fr`                          |
| `.ph` ratio | `5/6`                          | `1/1`                              |
| `.sig`      | Mark Bold 700 italic, `-.04em` | Outfit 500, no italic, no tracking |
| `.maker p`  | `max-width: 520px`             | none — fills the column            |

Everything else already agreed with the comp and was left alone: the global
`h1,h2,h3` rule is Outfit 500 / 56px / `-.03em` / 1.15, exactly the design's
heading; `.ey` at `.18em` is the comp's 1.98px on 11px; `.by` at `.1em` is its
1.2px on 12px; the paragraph's 1.7 is its 25.5px on 15px.

Verified in the browser at 1440px: the grid measures `588px 588px` and the
ground is `rgb(28, 28, 28)` — both the comp's own numbers.

**One deliberate deviation.** Figma tints the `<em>` pure `#ffffff` against the
heading's `#f3efea`. `.maker h2 em` keeps `color: inherit` per the single-colour
heading rule set earlier the same day — a 2% lightness step is not worth
reopening that, and the comp reads identically without it.

**Noticed, not touched:** `.pdp-maker` has 11 rules in `app.css` and no markup
anywhere renders it. Dead since some earlier refactor; left in place rather than
deleted inside an unrelated change.

---

## 2026-09-02 — `--cwf-primary` rebased to #352f2a, site-wide

After `.pdp-price-big` turned up still warm, the colour changed everywhere
rather than rule by rule: `--cwf-primary` is now `#352f2a`, not `#4a2f1f`. One
token edit carries all **125** of its usages — buttons, borders, dark section
fills, PDP price, prices, links.

**Its derived values moved with it**, or the site would have kept warm hairlines
under cool text: `--cwf-line` `rgba(74,47,31,.12)` → `rgba(53,47,42,.12)`,
`--cwf-primary-tint` likewise, and `--cwf-primary-dark` `#3a241a` → `#241f1a`
(the same darker step `--cwf-ink-strong-hover` already used). **79 hardcoded
`rgba(74,47,31,…)` tints** across `app.css` and `demo.css` — every muted caption,
placeholder, shadow and hairline in the site — were rebased to `rgba(53,47,42,…)`
at their existing alphas. Those predate the "tint via `color-mix`, never a fresh
`rgba()`" rule; they are now at least all one hue.

**Two literals deliberately survive.** `.product-swatch-tone-dark-walnut` and
`.finish-swatch-dark-walnut` keep `#4a2f1f`: they render an actual timber finish
a customer is choosing, so they have to match the wood, not the chrome.
`assets/favicon.svg` also still carries the walnut.

`--cwf-primary` and `--cwf-ink-strong` now hold the same value but stay separate
tokens — they name different roles (brand/action vs. text-and-chrome) and may
diverge again. `DESIGN.md` and the root `CLAUDE.md` token blocks were updated to
match; they are the documents most likely to be quoted back as the source of
truth.

---

## 2026-09-02 — Product-card titles move to `--cwf-ink-strong`

`.pcard-name` was `--cwf-primary` (`#4a2f1f` walnut); it is now
`--cwf-ink-strong` (`#352f2a`), matching `.pcard-price` right below it and the
page headings changed in the same session.

Scoped to that one rule on purpose. `--cwf-primary` has **125** other usages
across `app.css` — buttons, borders, dark section grounds, footer — so
redefining the token itself would have restyled the whole site rather than the
card title that was asked about.

---

## 2026-09-02 — Page headings render in one colour

Every `<em>` inside a page heading was `var(--cwf-accent)` — the pale gold —
against a walnut or charcoal heading, so `Browse <em>Categories</em>` read as
two colours and the emphasised word was the _faintest_ text in the line. All
eight rules (`.page-header h1 em`, `.pdp-info h1 em`, `.pdp-maker h2 em`,
`.hero h1 em`, `.archive-hero-title em`, `.news h2 em`, `.maker h2 em`,
`.coming-soon-title em`) now take `color: inherit`.

`inherit` rather than a literal `#352f2a` on each: four of those headings sit on
**dark** grounds (`.pdp-maker`, `.news`, `.maker` at `#f3efea`, and
`.coming-soon-title` on `--cwf-ink`), where `#352f2a` would have been almost
invisible. Inheriting makes "single colour" true on both grounds and survives a
heading being moved between them.

The four light-ground headings then moved to `--cwf-ink-strong` (`#352f2a`) as
asked — `.archive-hero-title` and `.pdp-info h1` were `--cwf-primary`,
`.page-header h1` and `.hero h1` were `--cwf-dark`. `<em>` stays
`font-style: normal`; it is still a semantic hook, just no longer a coloured
one. Rule recorded in [[../frontend/design-system|design-system]].

---

## 2026-09-02 — All-categories page uses the homepage category card, 4-up

`/collections` rendered its own card — `.collection-card-new`, a 3/4 portrait
photo with a dark gradient overlay, the title in Mark Bold and a "Browse →"
CTA — which looked nothing like the tiles on the homepage.

**`CategoryCard` extracted.** The `.demo-cat-card` markup moved out of
`CategoriesGrid` into `app/components/CategoryCard.tsx`; both the homepage
carousel and `collections._index` now render it, so the two cannot drift. The
`Category` type moved with it and `CategoriesGrid` re-exports it, so nothing
that imported it had to change.

**Grid, not carousel.** `.collections-grid-new` and the five
`.collection-card-*` rules were deleted (dead once the card changed) and
replaced by `.category-grid-4` — 4 columns, 3 under 1080px, 2 under 767px, at
the track's own 16px gap. The card needs no overrides to sit in a grid cell:
its `flex: 0 0 calc(…)` basis in `demo.css` is inert on a grid item.

**Two things the route had to pick up.** `demo.css` is route-scoped, not global,
so `collections._index` now exports `links()` for it or the tiles render
unstyled. And the card shows a product count, so `COLLECTIONS_QUERY`'s fragment
gained `products(first: 250) { nodes { id featuredImage {…} } }` — the same
shape `_index.tsx`'s `buildCategories()` reads, giving the count and the
first-product image fallback for a collection with no artwork in Admin.
`pageBy` went 4 → 12 so a page never ends on a ragged row.

Verified on the running site: seven cards, real counts (`2`, `3`, `1`…), no
`collection-card-new` left in the HTML.

---

## 2026-09-02 — Homepage accents drop the warm brown for `--cwf-ink-strong`

`demo.css` carried ten raw `#61482e` literals — a warmer brown than the rest of
the chrome — on `.demo-categories-all` / `.demo-textures-all`, both dark button
variants (`.demo-btn-solid` border, `.demo-btn-outline-dark`), `.demo-hero-arrow`,
the `.demo-hero-dot.is-active::after` progress fill, the `.demo-cat-arrow` and
`.demo-tex-arrow` hover badges, and `.demo-process-card p`. All now render
`#352f2a`, matching the headings they sit beside.

Written as `var(--cwf-ink-strong)`, not the new hex: that token is already
`#352f2a` and already named this exact role, and per [[../frontend/design-system|
design-system]] a colour with a token never gets re-literalled. `grep -i 61482e
app/` is now empty. Colour-only change; no markup or component touched.

**Follow-up: the carousel nav was a second, different brown.** The chevrons and
page dots shared by both homepage carousels (`.demo-popular-arrow` /
`.demo-cat-arrow-btn`, `button.demo-popular-dot` / `button.demo-cat-dot`) were
not `#61482e` at all — they took `var(--cwf-accent-deep)` (`#7a5a3a`, the oak
tone), so they stayed brown after the sweep above. Both rules now use
`--cwf-ink-strong` too, matching the "All Categories" link they sit under.

The other **17** `--cwf-accent-deep` usages in `demo.css` were left alone
deliberately — the popular-tab pills, `.demo-marquee` band, benefits, quotes,
stats and FAQ are sections where the oak tone is the intended brand accent
([[../frontend/design-system|design-system]]), not chrome that drifted. Only the
carousel nav was recoloured.

---

## 2026-09-02 — "Our Textures" restored, and the homepage review count reads 1.4k

**`TexturesGrid` is back on the homepage.** It was deleted on 2026-08-31 (see
that entry) for duplicating `CategoriesGrid`'s six categories; the client asked
for it back. Restored as it was — same `.demo-textures` / `.demo-tex-*` CSS,
same close-up swatch images from `public/demo/texture-*.jpg`, same slot between
`CraftmanshipProcess` and `ContactBanner` — with one change: the head now uses
`EditableText` (`textures.heading` / `textures.subheading` /
`textures.linkLabel`), which did not exist when it was removed, so the copy is
inline-editable like every other section. The three `textures_*` `home_page`
metaobject fields are read again; they were never deleted in Admin, so nothing
needs re-seeding.

**The headline review count is now a constant, not the metafield aggregate.**
`4.9 · 166 reviews` became `4.9 · 1.4k reviews` (and the hero badge
`4.9 (1.4k) reviews from Etsy customers`). 166 was only the reviews synced onto
products; the badge claims the shop's Etsy history, which is ~1.4k. The average
is still derived — `STORE_REVIEW_COUNT` in `lib/site.ts` supplies just the
count, applied once in `_index.tsx`'s loader so hero and testimonials cannot
drift, and `formatReviewCount()` in `reviewStats.ts` renders it compactly. See
[[decisions-log|ADR-0010]]. Per-product ratings, the PDP and the review cards
are unchanged.

---

## 2026-09-01 — Edit toolbar: dev bypass, and codegen stops choking on it

Two follow-ups after the toolbar shipped.

**Everyone is an admin in local dev.** `isAdminCustomer` short-circuits on
`import.meta.env.DEV`, so the toolbar works without a Customer Account login
(which needs an https tunnel on localhost). Vite replaces the flag with `false`
when building for Oxygen, so the branch does not exist in production and no env
var or header can bring it back.

**Codegen was failing with 5 errors.** Its `default` project globs all of
`app/**` and validates every `#graphql`-tagged document against the
_Storefront_ schema — so the Admin API operations ("Cannot query field
`metaobjectByHandle`") and the Customer Account query ("Cannot query field
`emailAddress` on type Customer") both blew up. The Admin documents are now
untagged, and the customer query moved to
`app/graphql/customer-account/CustomerEmailQuery.ts`, which the `customer`
project globs — so it keeps real validation, and that validation confirms the
query shape was right all along.

Verified against the running dev server: `GET /api/page-content?slug=index`
returns `isAdmin: true` and the stored draft, and `ensure-draft` succeeds.

## 2026-09-01 — Fix: landing page failed to hydrate, so no toolbar appeared

`LANDING_SLUG` was exported from `pageContent.server.ts` and read by the
component tree as well as the loader. React Router only strips server code from
`loader`/`action`/`middleware`/`headers`, so Vite rejected the route with
_"Server-only module referenced by client"_ — the homepage still server-rendered
but never hydrated, and the toolbar never mounted for an admin. The constant
moved to the client-safe `pageContent.ts`.

Worth remembering: `npm run typecheck` was clean throughout. This is a Vite /
React Router bundling rule, not a type error — only the dev server's output
showed it.

## 2026-09-01 — Inline copy editing on the landing page

An allowlisted admin browsing the live site can now flip **Edit on**, retype any
headline, blurb or button label on the homepage in place, and **Publish** it —
or **Reset** the draft. Adapted from the `edittoolbar` kit's Hydrogen adapter.

Copy lives in a `page_content` metaobject read through the **Admin** API
(Shopify's storefront visibility is whole-type, so a public `published_data`
would drag `draft_data` public with it). "Admin" is a logged-in Customer
Account whose email is in `ADMIN_ALLOWLIST_EMAILS` — no second login system.

It layers on top of the existing `home_page` metaobject rather than replacing
it: `EditableText` receives the value that metaobject (or the coded default)
resolved to, and shows an override only once one is published.

New: `lib/pageContent.ts`, `lib/pageContent.server.ts`, `lib/shopifyAdmin.server.ts`,
`lib/adminCheck.server.ts`, `routes/api.page-content.tsx`, `EditToolbarProvider`,
`EditToolbar`, `EditableText`, `ConfirmDialog`,
`scripts/setup-page-content-metaobject.mjs`. Two deviations from the kit are
recorded in [[decisions-log|ADR-0010]].

> [!success] Backend live on `wood-123252`
> Same day: the `page_content` definition was created (via the Shopify MCP),
> the "prices" custom app behind `SHOPIFY_ADMIN_TOKEN` was granted the four
> metaobject scopes, and `ADMIN_ALLOWLIST_EMAILS` was set locally. The full
> read → draft → publish → delete cycle was verified with the storefront's own
> token. Remaining: `ADMIN_ALLOWLIST_EMAILS` in the Oxygen environment before
> this works on a deployed build. Steps in
> [[../frontend/edit-toolbar|edit-toolbar]].

## 2026-09-01 — Header CTA row unified on the 40px hairline treatment

The row was three different button languages: menu/search as 40px hairline
circles, account as a 50px ink-bordered circle, cart as a 50px filled pill.
Now it is one family — **40px tall, 1px `--cwf-line` border, muted ink that
resolves to full ink with an oak border on hover** — the treatment the mobile
menu toggle and search icon already used. The cart keeps its filled
`--cwf-ink-strong` fill as the row's one primary action, but drops to 40px with
it, so every control shares a baseline and a height.

The desktop search bar joined the same family: 50px → 40px, `border-radius`
30px → 999px, padding 20px → 18px, its icon muted to the row's 60% ink, and a
hover border that resolves to oak like every button beside it. Its input text
went 16px → 15px to match the currency label — safe below the 16px iOS
zoom-on-focus threshold only because this bar is desktop-only, hidden under
960px where the search aside takes over.

Icons went 20px → 18px to match the smaller circles, and the per-breakpoint
480px size overrides for account and cart are gone — they only existed to shrink
50px controls to 40px, which is now the only size.

The hero-overlay rules in `demo.css` gained the currency control, since it has a
visible border now and would otherwise stay dark against the photo.

## 2026-09-01 — Currency switcher matches the account button

The header currency control was text-only, deliberately, so it would not read
as a third circular icon. Client preference went the other way: it now wears
the same outlined pill as `.header-account-btn` next to it — 50px tall, 1px
ink border, 999px radius, same hover wash — just wider, since its label is
text rather than an icon. Focus moved from a border-colour change (invisible
now the border is always there) to the standard oak focus ring.

The `.header-currency-value` variant — shown when the store has a single
presentment currency, which is the case today — stays borderless: an outlined
pill that does nothing reads as a broken button.

## 2026-09-01 — The "Categories" rename also had to happen in Admin

Renaming the strings in `HOME_CONTENT_DEFAULTS` changed nothing on the live
homepage: the `home_page` metaobject supplies those fields, and the metaobject
always wins ([[../frontend/homepage-content|homepage-content]]). Four values
still read "Collections" and were updated in Admin:

| Metaobject                    | Field                   | Now                |
| ----------------------------- | ----------------------- | ------------------ |
| `home_hero_slide/brand-slide` | `secondary_cta_label`   | Explore Categories |
| `home_page/main`              | `categories_link_label` | All Categories     |
| `home_page/main`              | `popular_cta_label`     | Explore Categories |
| `home_page/main`              | `process_cta_label`     | Explore Categories |

The lesson generalises: **any copy change to a metaobject-backed field is a
two-place change** — the coded fallback for an unseeded storefront, and the
metaobject for this one. A code-only change looks correct in the diff and does
nothing to the site.

## 2026-09-01 — Storefront copy says "Categories", not "Collections"

Every user-visible "Collections" label is now "Categories": the search
placeholder and predictive-search group heading, the homepage/landing
`Explore Categories` CTAs and `All Categories` link (`HOME_CONTENT_DEFAULTS`),
the `ProductCarousel` explore button, the collections-index breadcrumb and
`Browse Categories` hero, and the PDP/collection breadcrumb crumb. The
`/collections/*` URLs, GraphQL names, and component/type names are unchanged —
Shopify's resource is still a Collection; only the shopper-facing noun moved.

Two singular-catalog phrasings were deliberately left alone: "Search the
collection" on the search page and "Browse our collection" on favourites both
mean the whole catalogue, not the nav concept.

## 2026-09-01 — Process section down to two stacked steps

"Jointed by hand" (an operation the shop does not perform) and "Oiled &
finished" are gone, leaving Rough-cut and Drawn & marked.

The interesting part is _how_. Deleting them from `HOME_CONTENT_DEFAULTS` alone
would have changed nothing — the `home_process_step` metaobjects still supply
four entries, and defaults only apply when a reference is absent. Rather than
leave the site wrong until someone edits Admin, `ProcessIconKey` is now the
authoritative list of steps the shop performs, and `parseProcessSteps` **drops**
any entry whose `icon` names a key not in it. Retiring a step is a code change
that takes effect on the next load; deleting the Admin entry is cleanup.

A blank icon still means "merchant omission" and borrows the positional
default — only a _named but unknown_ key counts as retired, so a half-filled
entry is never silently eaten.

- `homeContent.ts` — `ProcessIconKey` narrowed to `'rough-cut' | 'drawn-marked'`;
  `parseProcessSteps` rewritten as a `flatMap` that can drop entries.
- `CraftmanshipProcess.tsx` — `PROCESS_ICONS` trimmed to the two survivors.
- `ProcessIcons.tsx` — `JointedByHandIcon` / `OiledFinishedIcon` deleted, now
  unreferenced.
- `demo.css` — `.demo-process-grid` goes `1fr 1fr` → `1fr`. Two cards in a 2x1
  row read short and wide beside the full-height workshop photo; stacked, the
  pair measures 569px against the photo's 569px.

Verified on the running site: two cards, single column (`grid-template-columns:
652px`), both at the same x, grid height matching the photo.

## 2026-09-01 — Homepage review numbers now cover the whole catalogue

The hero badge and the testimonials heading both advertised "17 reviews". That
number was computed, not typed — but from `HOMEPAGE_REVIEWS`, the 17 hand-copied
Etsy reviews in `lib/reviews.ts`. The store's real review data has been live all
along in each product's `reviews.product_reviews` metafield, driving the product
cards and the PDP: **166 reviews across 9 products, averaging 4.88.** The
homepage was under-reporting by roughly ten times.

- `lib/reviewStats.ts` (new) — `getRatingSummary` moved here from a private copy
  inside `ProductItem`, joined by `aggregateRatings` for the store-wide figure.
  One parser for the metafield now, so a card and the homepage headline cannot
  drift apart.
- `_index.tsx` — new `STORE_REVIEWS_QUERY` (ids + the metafield only, so it stays
  light while walking the catalogue), aggregated in the loader with hidden
  products filtered out via `filterHiddenProducts`, and passed to both the hero
  and the marquee. The module-scope `HERO_RATING` constant is gone.
- `TestimonialsMarquee` gained an optional `rating` prop; it falls back to
  summarising its own cards so the component still stands alone.

**The marquee still shows the same 17 curated cards** — they are the ones with
customer photos, which is the point of that section. Only the numbers changed.
Verified on the running site: hero `4.9 (166) reviews`, heading `4.9 · 166
reviews`, 17 cards (34 DOM nodes — the marquee clones each row for the loop),
product cards unchanged at their own per-product counts.

Because the figures come from metafields, importing more reviews updates the
homepage with no deploy.

## 2026-09-01 — Header currency switcher (and the real cause of the "$" bug)

Added a currency control between the account and cart buttons in the header.

- `lib/localization.ts` — session key, default country (`GB`), and helpers that
  collapse `availableCountries` down to one entry per **currency** (this shop's
  GB and LT markets both settle in EUR, so listing countries would show EUR
  twice).
- `routes/localization.tsx` — resource route action: validates the posted
  country against `availableCountries`, stores it in the session, mirrors it
  onto the cart's buyer identity, and redirects back. Rejects absolute and
  protocol-relative `redirectTo` values so the switcher can't be used as an
  open redirect.
- `lib/context.ts` — `i18n.country` now reads the session instead of being
  hardcoded to `GB`.
- `HEADER_QUERY` gained a `localization` block. It piggy-backs on a query that
  was already fetched and `CacheLong`-cached on every route, so this costs no
  extra request; `$country` is part of the cache key, so each market caches
  separately.
- `CurrencySwitcher.tsx` + `.header-currency*` rules in `app.css`.

See [[decisions-log|ADR-0009]] for why the country lives in the session rather
than a `($locale)` URL prefix.

> [!warning] The switcher has nothing to switch between yet
> `wood-123252` has exactly **one** enabled presentment currency: EUR.
> `paymentSettings.enabledPresentmentCurrencies` is `['EUR']`, and both markets
> (GB and LT) resolve to it. The component therefore renders as a static "EUR"
> label, not a dropdown — it becomes a real `<select>` the moment a second
> currency is enabled in **Admin → Settings → Markets**, with no code change.
> For a `.co.uk` shop advertising "Free UK delivery", GBP is presumably the one
> to add.

### Corrected from the 2026-08-31 audit

The `$0.00` in the header was reported there as a Shopify store-currency
setting. That was only half right: the store currency is EUR, but the header's
empty-cart fallback was the **hardcoded string `'$0.00'`** in `Header.tsx` —
a literal dollar amount on a store that has never traded in dollars. It now
renders `<Money>` with a zero in the active currency (`€0.00` today).

## 2026-08-31 — Client comment round (2026-08-31 PDF): unverifiable claims and dead links removed

Acting on the annotated homepage PDF (`2026 08 31 Komentarai.pdf`). This pass
covers only the items that needed no further decision from the client; the
rest are listed under "Still open" below.

- **Announcement bar copy** (`lib/site.ts`) — "made to order in the Cotswolds"
  → "made at CraftWood Furniture"; the £250 free-delivery threshold is gone
  (delivery is free on everything). The third line was approved as-is.
- **Socials unified.** The bar advertised Facebook+Instagram while the footer
  hardcoded Instagram+Pinterest+YouTube, none of which matched the two accounts
  the shop actually runs. Both now render the new `SocialLinks` component off a
  single `SOCIAL_LINKS` list (Facebook + Pinterest). **The two URLs are still
  placeholders** — `https://facebook.com` / `https://pinterest.com`.
- **Footer links pruned.** `FOOTER_COLS` linked to twelve routes that 404:
  `/pages/{materials,process,bespoke,showroom,guarantee,delivery,trial,care,repairs,trade}`,
  `/collections/{study,storage}` and `/products/gift-card`. Only routes that
  resolve remain. This was a live bug, not just a copy issue.
- **No physical location.** The shop has no UK workshop or showroom to visit, so
  the address/appointment block came out of `ContactBanner`, the "Visit us"
  footer link, the workshop hours + "Visit the workshop" notes on `/contact`,
  `WORKSHOP_LOCATION`/`WORKSHOP_VISIT_NOTE`/`WORKSHOP_HOURS` in `lib/site.ts`,
  and "est. 1998 · Aldsworth, Cotswolds" in the footer copyright. "Made in our
  own workshop" as a _claim_ stays — the client explicitly approved it.
- **25-year guarantee removed everywhere** ("labai cia slidi tema"): the
  homepage process step, the PDP highlight pill / assurance tile / Care
  accordion (now "Care & Finish"), the `/landing-oak` FAQ entry, and the
  `CraftStats` tile (→ "100% solid oak, no veneer").
- **"Our Textures" section deleted.** It re-rendered the same six categories as
  `CategoriesGrid` with wood-swatch photos. `TexturesGrid.tsx`, its ~145 lines
  of `.demo-textures`/`.demo-tex-*` CSS, and the three `textures_*` metaobject
  fields in `homeContent.ts` all went with it.
- **Categories are data-driven now.** `HERO_SHOWCASE_QUERY` aliased exactly six
  collection handles, so a seventh category needed a code change. It now reads
  `collections(first: 20)`, filters through `shouldHideCollection`, and orders
  by `HOMEPAGE_CATEGORY_ORDER` — a new collection appears with no deploy.
- **Footer tagline** no longer claims "a four-person workshop in the Cotswolds
  since 1998" (it contradicted the process section's "working since 2014").

### Second pass — client answers applied same day

- **Phone removed everywhere.** `CONTACT_PHONE_DISPLAY`/`_HREF` deleted; the
  `tel:` links are gone from the announcement bar, `ContactBanner`, the
  `/contact` channel list and its "Call …" button. Email is the only channel.
  Verified: no `tel:` anywhere in the rendered DOM.
- **Founding year is 2014.** `ValueMarquee`'s "Handcrafted Since 1998" → 2014
  (its "25-Year Repair Guarantee" item went too, with the rest of the guarantee
  copy).
- **"Jointed by hand" dropped** from `HOME_CONTENT_DEFAULTS.process.steps` —
  three steps now. ⚠️ **The live page still shows four.** Steps come from the
  `home_process_step` metaobjects, and defaults only apply when the metaobject
  is missing, so the entry must also be deleted in **Admin → Content →
  Metaobjects**. The same applies to the "backed by our 25-year repair
  guarantee" sentence in the "Oiled & finished" step — the code default is
  clean, the metaobject is not. See [[homepage-content]].
- **`most-popular` hidden from the category grid.** The new data-driven query
  surfaced it as an eighth "category" alongside the real ones — it is a curated
  merchandising list that drives the "Most popular" row, so it is now in
  `HIDDEN_COLLECTION_HANDLES`.
- **The 7th category already exists.** A `console-tables` collection is live in
  the store; the data-driven grid picked it up with no code change, which is the
  whole point of the change. Added to `HOMEPAGE_CATEGORY_ORDER` so it sits
  seventh deliberately rather than by fallback. Verified: 7 cards, ending
  "Console Tables | 1 product".
- **Footer social icons** were rendering at 35px inside their 36px chip — the
  old inline markup carried `width="16"`, which `SocialLinks` does not. Sized
  via `.footer-social-btn svg` in `app.css` instead of per-icon attributes.

### Still open

The two real social URLs (still `https://facebook.com` / `https://pinterest.com`);
the two metaobject edits above; and the remaining "Cotswolds" copy on `/about`,
`/landing-oak` and the FAQ.

### Not a code issue

`$`/`€` instead of `£` is the Shopify store currency — `lib/context.ts` already
requests `country: 'GB'`. The `hello@` mailbox is a DNS/hosting task. Hero and
workshop photography is metaobject-editable, no deploy needed.

## 2026-08-31 — Per-blog article listing (`/blogs/news`) was stacked instead of a grid

`blogs.$blogHandle._index.tsx` wrapped `<PaginatedResourceSection>` in
`<div className="blog-articles-grid">` instead of passing
`resourcesClassName="blog-articles-grid"` to the component itself.
`PaginatedResourceSection` renders its own outer `<div>` (Previous link +
items + Next link), so the grid class landed on the wrapper's only child —
a non-grid `<div>` — and the `ArticleCard`s inside it just stacked in
block flow instead of laying out 3-up. Fixed by passing
`resourcesClassName` directly, matching the pattern `collections.$handle.tsx`
already used correctly with `resourcesClassName="pgrid"`. Verified live:
`.blog-articles-grid` now computes `display: grid` with 3 equal columns.

## 2026-08-31 — Unified the review-photo lightbox, added thumbnail strip, lightened backdrop

The product page (`ReviewsSection`) had its own single-image `ImageLightbox`
with no next/prev navigation, while the homepage (`TestimonialsMarquee`)
used the shared `Lightbox` component with arrows/counter. Per user request,
unified both onto `Lightbox.tsx`: deleted `ImageLightbox` and the dead
`.rev-lightbox-backdrop`/`.rev-lightbox-img`/`.rev-lightbox-close` CSS.
Added a click-to-jump thumbnail strip (`.lightbox-thumbs`) between the
image and the `N / total` counter. Backdrop opacity dropped from `.92` to
`.5` (`rgba(28,28,28,.5)`) — supersedes the standalone `.rev-lightbox-*`
opacity tweak from earlier today, which is now moot since that class is
gone. Added a box-shadow to `.lightbox-img` for separation against the
now-lighter backdrop. Verified live on both the homepage testimonials and
a product page's review photos — same backdrop, same thumbnail strip.

## 2026-08-31 — Category pages default to Shopify's collection order (see [[../meta/decisions-log|ADR-0007]])

`collections.$handle.tsx` defaulted `sort` to `newest` (`CREATED`,
descending) instead of the collection's actual configured order. Added a
`featured` option to `SortDropdown.tsx`'s shared `SORT_OPTIONS`, made it the
new default on both `collections.$handle.tsx` (→ `sortKey:
COLLECTION_DEFAULT`, defers to the collection's manual/best-selling
`sortOrder` set in Shopify Admin) and `collections.all.tsx` (→ `sortKey:
BEST_SELLING`, since that route has no single collection to defer to).
Verified `/collections/solid-oak-coat-racks` now renders in the exact
manual order set in admin ("Coat Rack (Set of 2)", "Coat Rack", "Coat Rack
with Shelf") with no `?sort=` param.

## 2026-08-31 — Homepage "Most popular" now reads the real `most-popular` collection (see [[../meta/decisions-log|ADR-0006]])

`_index.tsx`'s `POPULAR_PRODUCTS_QUERY` was ranking the whole catalog by
`BEST_SELLING` instead of using the store's actual `most-popular` collection
(manual sort order, 11 curated products). Switched to
`collection(handle: "most-popular") { products(first: 16) {...} }` with no
`sortKey`, so it inherits the collection's `MANUAL` order set in Shopify
Admin — verified the first 8 rendered products match the admin order
exactly. Also fixed `ProductCarousel.tsx`/`FeaturedPicks.tsx` (unrelated,
`landing-oak.tsx`-only components) which had been typed against this
query's result shape by coincidence; retyped against the proper
`PopularProductItemLandingOakFragment`.

## 2026-08-31 — Header nav now reads from Shopify's `main-menu` (see [[../meta/decisions-log|ADR-0005]])

`Header.tsx`'s `HeaderMenu` rendered every nav link as hardcoded JSX even
though the loader already fetched `header.menu` from the Storefront API's
`main-menu` handle. Rewrote it to render `header.menu.items` generically —
a `resolveMenuItemUrl()` helper strips the item's absolute Shopify URL down
to a path, top-level items with nested `items` become a `.header-dropdown`
on desktop / indented list on mobile. Removed the now-dead `categories`
prop from `HeaderMenu` (it still feeds `HeaderSearch`'s tags, just not nav).
Also seeded the store's `main-menu` in Shopify Admin (via the
`claude.ai Shopify` connector, confirmed with the user first) to match the
old hardcoded structure: All products, a "By category" dropdown (7
collections), News, Contact — so nothing changed visually. Nav is now
editable from Settings → Navigation with no deploy.

## 2026-08-31 — Review lightbox backdrop lightened

`.rev-lightbox-backdrop` (`app/styles/app.css`) opacity dropped from `.88`
to `.7` per user request, so the review-photo lightbox background is more
transparent.

## 2026-08-31 — Product/collection pages loading slow: unsized `<img>` pulling full-res Shopify sources

Investigated via Chrome DevTools network + DOM inspection on the PDP and
`/collections/all`. Three components rendered product images as plain
`<img src={node.url}>` instead of Hydrogen's `<Image>` component, so the
browser downloaded Shopify's _full source resolution_ file (PNG sources up
to ~2.9MB, ~230–270KB even after Shopify's automatic webp re-encode) for
every thumbnail-sized slot, with no `srcset`/`sizes` to let the browser
pick something smaller:

- `ProductItem.tsx` (product cards — collection grids, "Recommended for
  you", search results) — up to 5 gallery frames per card, all unsized.
- `SearchSuggestions.tsx` (header search-dropdown "Featured Products") —
  rendered (though visually hidden) on every single page load site-wide,
  so this was firing on every route, not just search.
- `CollectionCategoryNav.tsx` (40px sidebar category thumbnails on
  `/collections/$handle` and `/collections/all`) — same full-res pull for
  a 40×40 icon.

All three already had `width`/`height` on their GraphQL image fields, so
the fix was swapping the raw `<img>` for `@shopify/hydrogen`'s `<Image>`
(`aspectRatio="1/1"` + a `sizes` matching the actual rendered slot —
`120px` for search suggestions, `40px` for the sidebar icons, viewport
fractions for the responsive card grid). Verified via
`evaluate_script` reading `img.srcset`/`img.src` post-fix: requests now
carry `?width=&height=&crop=center` and land in the 100–600px range
instead of full source size. See `ProductImage.tsx` for the pattern this
follows (PDP main gallery was already correct).

## 2026-08-31 — CSP `img-src` missing, blocking inline `data:` SVGs

`app/entry.server.tsx`'s `createContentSecurityPolicy()` call defined
`scriptSrc`, `workerSrc`, `styleSrc`, `fontSrc` but never `imgSrc` — so
`img-src` fell back to `default-src` (`'self' cdn.shopify.com shopify.com
http://localhost:*`), which has no `data:` scheme. Any inline
`data:image/svg+xml;...` background image (e.g. a select/chevron icon
authored as an inline SVG data URI) was silently blocked by the browser
with a CSP violation in the console — the icon rendered as nothing, no
thrown error. Added an explicit `imgSrc: ["'self'", 'data:',
'https://cdn.shopify.com', 'https://shopify.com', 'http://localhost:*']`.
Requires a dev-server restart to pick up.

## 2026-08-31 — `.art-card` was using undefined CSS variables, not tokens

The article card (`.art-card`/`.art-card-img`/`.art-card-title`) predates
the CWF token system and referenced bare `var(--line)`, `var(--sand)`, and
`var(--primary)` — none of which are defined anywhere in `app.css` (the
project's tokens are all `--cwf-*`-prefixed; `--primary`/`--accent` only
exist inside an unrelated shadcn/ui `oklch()` block much further down the
file, for a different component family entirely). An undefined custom
property makes the property it's used in invalid, so `border: 1px solid
var(--line)` computed to no border at all — combined with the card's `#fff`
background sitting on the page's near-white `--cwf-surface`, the card read
as bg-less, which is what the user saw. Fixed:

- `border: 1px solid var(--line)` → `.5px solid var(--cwf-line)` (matching
  the border weight/token every other card in the site uses)
- `.art-card-img`'s `background: var(--sand)` → `var(--cwf-sand)`
- `.art-card-title`'s `color: var(--primary)` → `var(--cwf-primary)`
- `.art-card-date`/`.art-card-cta` were also on `var(--cwf-accent-deep)`
  (this one _was_ a real token, just the wrong one per the dark-not-brown
  direction running through today's other entries) → `var(--cwf-ink-strong)`

Also `.blog-articles-grid`: `gap: 2rem` → `1rem`, and dropped
`margin-top: 3rem; margin-bottom: 4rem` — redundant with `.blog-index-section`
(the grid's actual container on both `blogs._index.tsx` and
`blogs.$blogHandle._index.tsx`) already providing `padding-top: 36px;
padding-bottom: 72px`, so the extra margins were compounding into oversized
gaps above/below and between cards.

## 2026-08-31 — "You may also like" on articles; `/blogs` shows articles directly

- **New `ArticleCard.tsx`** ([[components/common]]) extracted from the
  `ArticleItem` function that used to live only in
  `blogs.$blogHandle._index.tsx`, so it could be reused in two new places
  without duplicating the `.art-card` JSX.
- **`blogs.$blogHandle.$articleHandle.tsx`** (the article page) now has a
  "You may also like" section below the body: `ARTICLE_QUERY` additionally
  fetches `blog.articles(first: 5, sortKey: PUBLISHED_AT, reverse: true)`
  (new `RelatedArticle` fragment), the loader filters out the current
  article and caps at 3, rendered via `ArticleCard` in the same
  `.blog-articles-grid` used elsewhere.
- **`blogs._index.tsx`** ("Journal") rewritten: it used to list one card per
  _blog_ (a "News" card with an "Open journal" button hiding the actual
  articles behind a click) — the user wanted articles themselves visible
  here, since the store only really has one editorial blog. New loader
  fetches `blogs(first: 10) { articles(first: 50, sortKey: PUBLISHED_AT,
reverse: true) }`, flattens every blog's articles into one array, sorts
  newest-first client-side, and renders them directly via `ArticleCard` in
  `.blog-articles-grid` — same layout as `blogs.$blogHandle._index.tsx`'s
  per-blog listing. Holds up if a second blog is ever added (articles from
  both blogs interleave by date) without further code changes.
- Deleted now-dead `.blog-index-grid`/`.blog-index-card`/`.blog-index-cta`
  CSS (the blog-card grid `blogs._index.tsx` no longer renders) and their
  entry in the `@media (max-width: 980px)` block — confirmed no other route
  referenced these classes before removing.

## 2026-08-31 — Article page: image and body capped at 800px

`.article-page-image` (the hero image on a blog article) had no width cap —
it filled the full `.archive-wrap` (1320px+), while `.article-body`
underneath was already capped at 820px, so the image visibly overhung the
text column below it. Set `.article-page-image` to `max-width: 800px;
margin: 0 auto` (plus `display: block`, since a bare `<img>` is inline by
default and won't auto-center) and tightened `.article-body` from 820px to
800px to match exactly. Both now form one consistent 800px reading column.

## 2026-08-31 — CMS/article rich-text body: bullets, sizing, dark text

`.cms-page-body` (Shopify page/article `dangerouslySetInnerHTML` content —
`pages.$handle`, `policies.$handle`, and article pages via `.article-body`)
had three bugs surfaced by a merchant-added blog article and policy page:

- **Bullets were invisible.** `reset.css`'s global `ul { list-style: none;
padding: 0 }` (there for nav/UI lists site-wide) also flattened real
  `<ul>/<li>` prose lists from Shopify's rich-text editor. Restored
  `list-style`/`padding-left` scoped to `.cms-page-body ul`/`ol`.
- **`<p>`/`<li>` text rendered at 17px, not 16px** — same root cause as the
  contact-card entry above: `.cms-page-body` sets `font-size: 16px` on the
  container, but reset.css's bare `p { font-size: 1rem }` (1rem = the site's
  17px root) out-specifies the inherited value on `<p>` tags specifically.
  Added explicit `.cms-page-body p, .cms-page-body li { font-size: 16px }`.
- **Body text was brown** — `color: rgba(74,47,31,.78)` hardcoded, same
  pattern as the PDP audit two entries below; switched to `color-mix(in
srgb, var(--cwf-ink-strong) 78%, transparent)`.

Also added `.cms-page-body h1`/`h2`/`h3` scoped sizing (`clamp()`, same
approach as the contact-card entry) — merchant content occasionally opens
with its own `<h1>`, which would otherwise inherit the sitewide 56px h1/h2/h3
rule and blow out the column width. `strong` gets `var(--cwf-primary)` +
bold (was inheriting default browser bold with body's muted color, low
contrast) — an emphasis token, not touched per the "headings/emphasis stay
walnut" precedent.

## 2026-08-31 — Contact card heading was oversized

`.contact-primary-card`'s `<h2 className="title">No ticket desk, no
chatbot, no fake form.</h2>` had no scoped size, so it inherited the bare
`h2` rule's `56px` — fine for a full-width section head, but this h2 sits in
a ~540px boxed card (`.contact-primary-card`) and wrapped to 3 oversized
lines. Added `.contact-primary-card .title { font-size: clamp(24px, 3vw,
32px); line-height: 1.25; }` in `app.css`; now sits on one line at a size
proportionate to the card.

## 2026-08-31 — Breadcrumbs everywhere, `.btn-primary` dark, PDP/contact polish

- **`.btn-primary` (sitewide filled CTA) is now dark, not walnut.** The user
  pasted the exact rule after the PDP audit above and said it "still not
  updated" — this is a deliberate escalation past the two prior entries'
  "leave branded CTAs walnut" calls. `background`/`border-color` and the
  `:hover` state moved from `--cwf-primary`/`--cwf-primary-dark` to
  `--cwf-ink-strong`/`--cwf-ink-strong-hover` (the same pair already used by
  `.header-cart-btn:hover` and, from the entry above, the option-picker
  buttons). Affects every `.btn.btn-primary` site-wide — "Order now" on PDP,
  "Email the workshop" on Contact, etc. **Not** touched: `.demo-btn-solid`
  (homepage hero "Shop All Products" — a different, orange-accent button
  class, not `.btn-primary`) and `.pdp-sticky-bar .pdp-atc-btn`'s inverted
  cream-bg/walnut-text variant (not raised).
- **New `Breadcrumbs.tsx`** ([[components/common]]) extracted from the
  hand-written markup that only existed on `products.$handle.tsx`, and
  mounted on every other content route per "place crumbs on all pages except
  landing[s]": `collections.$handle`, `collections.all`, `collections._index`,
  `blogs._index`, `blogs.$blogHandle._index`, `blogs.$blogHandle.$articleHandle`,
  `contact`, `about`, `pages.$handle`, `policies.$handle`, `search`. Skipped
  `policies._index` (still an unstyled scaffold page, no `.archive-page` to
  anchor it in — needs its own redesign pass first) and, per "except
  landing[s]", `_index` (homepage), `landing-oak`, `coming-soon`, plus
  `account.*`/`cart.*` (transactional flows, not content pages).
- **`.crumb` text is default case, not caps**: removed
  `text-transform: uppercase` and its `.08em` letter-spacing (wide tracking
  reads wrong on mixed-case text) from `.crumb` in `app.css`; bumped
  `font-size` 12px → 13px since caps-tracking was partly compensating for
  legibility at the smaller size.
- **`.pdp-main-img` aspect-ratio**: `1/1.05` → `1/1` (was very slightly
  taller than square, visible as a small vertical crop on the main PDP
  image).
- **Contact page's "Get in touch" card**: `.contact-channel-label`/
  `.contact-note-label` ("EMAIL", "PHONE", "WORKSHOP HOURS", "VISIT THE
  WORKSHOP") went `--cwf-accent-deep` → `--cwf-ink-strong`; the description
  text under each channel and the note paragraphs
  (`.contact-channel span:last-child`, `.contact-note p`) went from
  hardcoded `rgba(74,47,31,.7)` to `color-mix(in srgb, var(--cwf-ink-strong)
70%, transparent)` (same audit pattern as the PDP entry below) **and**
  gained an explicit `font-size: 16px` — they had none before, so they
  inherited `html,body`'s `font-size: 17px` (`app.css` sets the site's rem
  base to 17px, not the browser default 16px) rather than the 16px other
  pages set explicitly. `.contact-channel strong` (email/phone values) and
  `.contact-channel-icon` (icon color) were left on `--cwf-primary`/
  `--cwf-accent-deep` — not raised, same emphasis/icon-accent reasoning as
  elsewhere.

## 2026-08-31 — PDP full color audit: every remaining brown text/hardcoded rgb

The user flagged `.pdp-sub` (description paragraph) and `.pdp-acc-body`
(accordion body) still reading brown, plus asked for a full re-audit of the
page (not just the classes already touched) and a check for hardcoded colors.
Root cause: `.pdp-sub`/`.pdp-acc-body` and most other PDP muted/secondary
text used `rgba(74, 47, 31, X)` — the raw decomposed RGB of `--cwf-primary`
(#4a2f1f) — hardcoded directly rather than referencing a token, so none of
this turn's earlier `var(--cwf-accent-deep) → var(--cwf-ink-strong)` sweeps
ever touched it (different property value entirely, same visual "brown").

Audited every `.pdp-*`/`.product-opt*`/`.crumb*`/`.rev-*`/`.tcard`/`.tgrid*`/
`.unit-toggle*` rule actually rendered on the product page (cross-checked
route + component `className`s against `app.css`, not just grepped by
prefix — this surfaced dead CSS like `.rcard`/`.rev-score`/`.rev-card` that
looked PDP-related but is never rendered, since `ReviewsSection.tsx` and the
related-products block actually use `.tcard`/`.tgrid-*` and `.pgrid`/
`ProductItem` respectively). For every rule that renders real body/label
text, replaced the hardcoded `rgba(74, 47, 31, X)` with
`color-mix(in srgb, var(--cwf-ink-strong) X%, transparent)` — same opacity,
now a token instead of a raw triplet:

- `.pdp-sub`, `.pdp-acc-body` (the two the user pointed at directly)
- `.pdp-price-from`, `.pdp-price-vat`, `.pdp-rating-row`, `.pdp-rating-sep`
- `.pdp-guarantee`, `.pdp-guarantee-sep`, `.pdp-assure-small`, `.pdp-spec-sub`
- `.crumb` (the HOME / COLLECTIONS / … breadcrumb text)
- `.tcard .rl` and `.tgrid-count` (→ flat `var(--cwf-ink-strong)`, no
  transparency needed there) — the actual review-marquee/rating-summary
  classes `ReviewsSection.tsx` renders on the PDP
- `.unit-toggle-opt` (the in/cm toggle) — text was `--cwf-accent-deep`; also
  changed `.unit-toggle-opt.is-active`'s background from `--cwf-primary`
  walnut to `--cwf-ink-strong`, matching the option-button precedent set two
  entries below

**Deliberately left alone** (confirmed each is either non-text or
intentionally not in scope):

- Border-colors and background tints at low opacity
  (`rgba(74,47,31,.2–.25)` borders, `.03` background tints on
  `.pdp-carousel-dot`, `.pdp-wish-btn`, `.pdp-qty`, `.product-opt-select`,
  `.product-optn`, `.product-opt-progress-step`, table zebra-striping) —
  these are structural/decorative, not readable text
- `.pdp-info h1`, `.pdp-price-big`, `.pdp-highlight-item`,
  `.pdp-assure-strong`, `.pdp-acc summary`, `.pdp-spec-val`,
  `.crumb-here`/`.rev-score .big`/`.rev-card .headline`/`.tcard q`/`.tcard
.nm` (dead code aside) — all `var(--cwf-primary)` walnut used for
  headings/emphasis/price, the brand's intended use of that token, not
  incidental brown body text
- `.pdp-viewing`/`.pdp-urgency` (hardcoded amber/orange, not
  `--cwf-accent-deep` or the primary-rgb pattern) — intentional
  urgency/social-proof accent colors, same reasoning as leaving the star
  icon gold
- `.pdp-maker`/`.maker` section and its `rgba(243,239,234,X)` — light text on
  a dark (`--cwf-dark`) background, not brown-on-white
- `.rcard`, `.rev-score`, `.rev-card`, `.pdp-reviews .rhead` — confirmed dead
  CSS (no component renders these classNames); left as-is rather than
  scope-creeping into a cleanup pass
- Non-PDP selectors that also use `--cwf-accent-deep`/raw primary-rgb
  (`.page-header`/`.page-breadcrumb` on collection pages, `.eyebrow` used
  homepage-wide, `.hero-showcase-*`, `.sale-carousel-*`, etc.) — out of
  scope, this audit was PDP-only per the request

No inline `style={{color: ...}}` or other hardcoded-color `style` props
found on any PDP-rendered component (`products.$handle.tsx`, `ProductForm`,
`ReviewsSection`, `ProductPrice`, `UnitToggle`, `ProductModel3D`,
`ProductImage`) — the two `style={{}}` usages that exist are dynamic
layout percentages (progress-bar fill/step position), not colors.

## 2026-08-31 — PDP option buttons: dark instead of walnut brown (user override)

The entry below deliberately left `.product-optn` (unselected option-button
text) and `.product-optn[data-selected="true"]` (selected button's
background/border) on `var(--cwf-primary)` walnut, reasoning it was a
branded button fill like the "Order now" CTA. The user explicitly asked for
these too, overriding that call — changed both to `var(--cwf-ink-strong)`:
unselected text, the hover border, and the selected state's
background+border (selected text stays `#f3efea` cream, unchanged, still
reads correctly on the now-charcoal fill instead of walnut).

`.pdp-atc-btn`/"Order now" CTA was **not** touched — the user's correction
was scoped to the option-picker buttons (`Sanded`/`Standard`/etc.), not
raised against the CTA.

## 2026-08-31 — PDP option values: dark instead of walnut brown

Follow-up to the entry below: after the eyebrow/label fixes, the _values_
next to those labels still read brown — `.product-opt-picked` (the "Sanded",
"Standard", "Clear + Black" text at the right of each option row) and
`.product-opt-select` (the Size dropdown's own text) were colored
`var(--cwf-primary)` (#4a2f1f, walnut), not `--cwf-accent-deep` — a
different, darker brown that the earlier pass didn't touch since it's the
same token used for h1s and primary CTAs, i.e. treated as "already dark".
Against the now-ink-strong labels beside them the walnut still reads warm,
so switched both to `var(--cwf-ink-strong)`. Also recolored the native
`<select>`'s inline SVG chevron from `#4A2F1F` to `#352f2a` (ink-strong's
hex — CSS custom properties don't work inside a `background-image` data URI)
to match.

Deliberately **left unchanged**: `.product-optn[data-selected="true"]`'s
walnut background and the "Order now" CTA — those are branded button fills
(same convention as the site's other primary buttons), not incidental body
text, so they stay walnut on purpose.

## 2026-08-31 — PDP labels/links: dark instead of brown

Same dark-not-brown direction as the two entries below, applied across the
product page (`products.$handle.tsx` + `ProductForm.tsx`). Changed
`color: var(--cwf-accent-deep)` → `var(--cwf-ink-strong)` in `app.css` for:

- `.pdp-info .eyebrow`, `.pdp-specs-head .eyebrow`, `.pdp-related-head .eyebrow`,
  `.pdp-reviews .rhead .ey`, `.pdp-related .related-head .ey` — the small
  uppercase eyebrow labels above PDP section headings
- `.pdp-rating-link` ("See reviews"), `.pdp-sub-toggle` ("Show more")
- `.product-opt-label` (UNITS / SIZE / OIL COLOUR + HOOKS COLOUR / WORKING
  TYPE / HEIGHT ALLOWANCE — the variant-option row labels)
- `.product-opt-progress-label`, `.product-opt-note` (length-slider step
  labels and the small helper note under an option row)
- `.pdp-spec-label` (spec-grid labels lower on the page)

Deliberately **left unchanged**: `.pdp-viewing` ("N viewing now", `#a05c2a`)
and `.pdp-urgency` (the "Made to order · N slots left" amber banner,
`#92400e`/`#fef3c7`) — these are intentional urgency/social-proof accent
colors, not generic label text, same reasoning as leaving the star icon gold
in the product-card-rating entry below. The sitewide `.eyebrow` class (used
on non-PDP pages — homepage section headers, etc.) was **not** touched; only
the PDP-scoped selectors that override it.

## 2026-08-31 — Product card rating text: dark instead of brown

`.pcard-rating` (the "4.0 ★ (4 reviews)" line under a product card's name)
was colored `var(--cwf-accent-deep)` (brown/oak) for both the number and
review count. Changed to `var(--cwf-ink-strong)` (dark charcoal), matching
the same dark-not-brown direction as the filter headings below. The star
icon itself is untouched — it keeps `var(--cwf-star)` (gold) via its own
`.pcard-rating svg` rule, since that's the intended accent, not incidental
brown text.

## 2026-08-31 — Filter headings: no divider, dark instead of brown

Follow-up to the Categories-heading tweak below: the same request now
applies to every sidebar filter heading, not just Categories. Changed the
shared `.filters-content h4` rule directly (`app.css`) instead of adding more
one-off overrides:

- Removed `border-bottom` and `margin-bottom` — `padding-bottom: 12px` alone
  now supplies the gap to the content below, so Price/Categories/Availability
  all look identical to what `.category-nav h4`'s override produced.
- Color changed `var(--cwf-accent-deep)` (brown/oak) → `var(--cwf-ink-strong)`
  (dark charcoal, `#352f2a` — same token the header nav text uses).

Since the base rule no longer has a border/margin to strip, the now-redundant
`.category-nav h4 { border-bottom: none; margin-bottom: 0; }` override (added
in the entry below) was deleted.

## 2026-08-31 — Collection sidebar filter order: Price, Categories, Availability

`CollectionFilters.tsx` used to render Availability/other list filters first,
then Price, with `CollectionCategoryNav` rendered as a separate sibling above
it (order: Categories, Availability, Price). Requested order is Price,
Categories, Availability instead.

Rather than reorder three independently-rendered pieces at each of the four
call sites (desktop sidebar + mobile drawer, on both `collections.$handle.tsx`
and `collections.all.tsx`), `CollectionFilters` now takes an optional
`categoriesSlot: ReactNode` prop and owns the fixed order internally: Price →
`categoriesSlot` → Availability/list filters → Clear all. `CollectionCategoryNav`
no longer renders its own `.filters-content` wrapper (it's always nested
inside `CollectionFilters`'s one now) — just the `.fblock`. See
[[components/common]].

Follow-up: the shared `.filters-content h4` rule (used by every filter block
heading — Price, Availability, etc.) gives each heading a bottom border and
14px margin as a divider from its own content below. `.category-nav` already
carries a border-bottom + margin below the whole block for separation from
what follows, so that same divider under just the "Categories" heading text
read as a duplicate line. Added `.category-nav h4 { border-bottom: none;
margin-bottom: 0; }` to `app.css` to strip it — scoped to `.category-nav`
only, so Price/Availability headings keep their divider.

## 2026-08-31 — Collection sidebar: categories moved from top row into filters

- `collections.$handle.tsx` and `collections.all.tsx`: the horizontal
  "Console Tables / Cube Blocks / …" category-card row that sat above the
  product grid (`.category-row`/`.category-card`, deleted as dead CSS once
  unused) is gone. Collections now render as a "Categories" block at the top
  of the sidebar (`.shop-sidebar` desktop, `.mob-filter-body` mobile),
  above Availability/Price — new shared `CollectionCategoryNav.tsx`
  ([[components/common]]).
- `collections.$handle.tsx`: loader var renamed `siblingCollections` →
  `sidebarCategories`; the current collection is now **included** in the
  list (was excluded) so it can render highlighted via `activeHandle`,
  matching how a sidebar category nav conventionally shows "you are here".
  Query renamed `SIBLING_COLLECTIONS_QUERY` → `SIDEBAR_CATEGORIES_QUERY` to
  match.
- Both routes cap the sidebar list at 8 collections (`.slice(0, 8)`,
  filtered through `shouldHideCollection` same as before) — the full
  catalog only has 7, so nothing is currently cut off, but a future
  9th+ collection would need a "show more" if this becomes a real limit.

## 2026-08-31 — Product card image gallery nav + header search suggestions

- `ProductItem.tsx`: the crossfade-on-hover two-image swap (`featuredImage` +
  one other) is now a full gallery scrubber. Hovering a `.pcard` reveals
  chevron arrows and progress dots overlaid on the image (styled after
  `HeroCarousel`'s `.demo-hero-nav`/`.demo-hero-dot`, but white-on-dark since
  the card has no strip below the image to host it in) — up to 5 images,
  clickable without triggering the card's outer `Link` navigation. New CSS:
  `.pcard-img-nav`, `.pcard-img-arrow`, `.pcard-img-dots`, `.pcard-img-dot` in
  `app.css`.
- Header/aside search no longer opens to an empty panel. New
  `app/components/SearchSuggestions.tsx` renders "Popular Search" tags (real
  collection titles from `header.collections`, already fetched by
  `HEADER_QUERY`) and a "Featured Products" row while the search field is
  focused but has no term yet, used by both `HeaderSearch.tsx` (inline
  desktop dropdown) and `PageLayout.tsx`'s `SearchAside` (mobile aside).
- Added `app/lib/searchSuggestions.ts` — `SEARCH_SUGGESTIONS_QUERY` (best
  sellers, `EXCLUDE_HIDDEN_PRODUCTS_QUERY`-filtered like the homepage) plus
  `buildFeaturedSearchProducts`. Fetched in `root.tsx`'s `loadDeferredData`
  (cached long, deferred so it never blocks TTFB) and threaded through
  `PageLayout` → `Header`/`SearchAside` as a promise, resolved with
  `<Await>`/`<Suspense>` inside `SearchSuggestions`.

## 2026-08-27 — catalog: Figma hero images + status cleanup (Shopify data only)

Store-side change (no repo code touched), done via the Shopify Admin API.

- Pulled the 11 product renders from Figma file `rofOs7HDouBaGx36STSZuP`,
  section `256:1992` ("Section 2", items 2–12), as 1254×1254 PNGs and added
  each as new product media, moved to position 0 so it is the featured image.
- Products updated (all now ACTIVE): Oak Mantle Beam with Corbels, Oak Mantle
  Beam Flamed, Oak Fireplace Surround, Coat Rack with Shelf, Coat Rack,
  Coat Rack (Set of 2), Solid Oak Shelf with Brackets, Solid Oak Floating
  Shelf, Oak Doorstop, Console Table with Hairpin Legs, Solid Oak Block.
- `Solid Oak Shelf with Brackets` and `Console Table with Hairpin Legs` were
  also published to the **Wood Headless** channel (publication `342742139222`)
  — they were ACTIVE but unpublished, so they would not have rendered.
- Every other product (23: the legacy `- Part 1` Etsy imports plus
  `Mantle Beam`, `Oak Mantle Beam`, `Solid Oak Fireplace Beam Mantel …`) set
  to DRAFT. `Oak Mantle Beam (Copy)` left ARCHIVED.
- `Height Allowance Surcharge` and `Working Type Surcharge` deliberately left
  ACTIVE — they are checkout add-on line items, not catalog products.

Chronological log of notable changes to the project. Newest first.
This is a human-curated log — not a mirror of `git log`. Record _why_, not just
_what_; the diff already covers _what_.

## 2026-08-27 — Product card titles clamp to one line

`.pcard-name` was `-webkit-line-clamp: 2`, so titles like "Oak Mantle Beam with
Corbels" took two lines while their neighbours took one, leaving the rating and
price rows on a grid row out of alignment. Now clamped to 1.

Added `overflow-wrap: anywhere` alongside it so a single unbroken long word
clips rather than pushing the card wide.

Verified every title renders at one line-height (23px) and every `.pcard-heading`
is a uniform 41px, on desktop and at 375px, with 2 titles ellipsised on desktop
and 5 on mobile. `pages.favourites.tsx` shares `.pcard-name` and picks up the
same clamp.

Note when checking this: `-webkit-box` line clamping wraps the text and then
clips it, so truncation shows up as `scrollHeight > clientHeight` — a
`scrollWidth > clientWidth` check (the usual `nowrap` test) reports zero and
looks like the clamp is not working.

## 2026-08-26 — PDP shows the side thumbnail gallery on desktop again

The product page rendered the swipeable carousel at every width. The desktop
layout — an 88px thumbnail rail beside a large main image — was already fully
built (`.pdp-gallery`, `.pdp-thumbs`, `.pdp-main-img`, with `activeItem` state
and 3D-model handling), but a blanket `.pdp-gallery { display: none !important }`
disabled it everywhere. It came in with unrelated header work in `eeefa52` and
sat above the real `display: grid` rule, which `!important` beat.

Removed that line and made the split explicit: `.pdp-gallery` on ≥981px,
`.pdp-carousel` on ≤980px, exactly one displayed at any width. No component
changes were needed — the markup was already there.

Fixed a real cost this exposed: the 6 thumbnails inherited `ProductImage`'s
default `sizes="(min-width: 45em) 50vw, 100vw"` and each downloaded a ~712px
file for an 88px slot. `ProductImage` now takes an optional `sizes` prop and the
rail passes `88px` — verified the thumbs load at 88px natural width while the
main image still resolves to 600px for a 569px render.

Two follow-ups once it was visible:

**Sticky offset.** `.pdp-gallery` stuck at `top: 88px` under a header that is
actually 133px, so it sat behind the header. Added a `--cwf-header-h` token and
offset from it. The 88px looks like a measurement taken before webfonts loaded —
the header reads 117px pre-Outfit, 133px after — so the token's comment says to
measure with fonts settled. `.filter-bar` (68px) and `.shop-sidebar` (160px) are
on the same kind of hardcoded guess and were left alone for now.

**The rail was setting the gallery's height.** With 10+ images the thumb column
ran ~900px past the photo, which also meant the gallery consumed its entire
sticky range within one screen — the two reports had one cause. `.pdp-thumbs` is
now absolutely positioned with `overflow-y: auto`, so the main image sets the
height and the rail scrolls inside it. That required pinning `.pdp-main-img` to
`grid-column: 2`: as the only in-flow item it had been auto-placing into the 88px
rail column and collapsing to 92px tall.

Verified 6 thumbs stacked left of the main image, clicking one swaps the main
image and moves `.active`, carousel hidden on desktop and shown at 375px with 6
slides and 6 dots, no horizontal overflow at either. Rail height tracks the main
image exactly (574px) and still does with 14 thumbs (1362px of content, scrolls
internally). Sticky holds at 149px with 17px clearance from scroll 400 to 1200,
releasing only when the grid ends.

## 2026-08-26 — Collection grid goes 3-up on tablets

`.pgrid` jumped straight from 4 columns to 2 at 980px. On collection pages that
left a landscape tablet showing four ~150px cards, because the grid shares its
row with the 240px filter sidebar (+40px gap) and gets ~280px less width than the
homepage does at the same viewport.

Added a 3-up step for 981–1280px, scoped to `.shop-layout .pgrid`. Deliberately
not global: at 1024px the homepage grid renders 4 cards at 218px, which is exactly
the Figma card width (node `250:2911`), so it does not need the step and would
lose a column for nothing. 1280px is where 4-up stops holding that 218px width in
the sidebar layout.

The media query is bounded at both ends. `.shop-layout .pgrid` outranks `.pgrid`
on specificity, so an unbounded `max-width: 1280px` would have overridden the
2-up rule below 980px and stopped the grid collapsing at all — verified 2-up at
979px, 3-up at 1024/1201, 4-up at 1281.

See [[design-system]] § Product grid breakpoints.

## 2026-08-26 — Product card body split into two blocks

`.pcard-body` was a flat column of four siblings (name, rating, price row,
swatches). It's now two groups: `.pcard-heading` holds the name + rating,
`.pcard-bottom-row` already held price + swatches. The card can now space "what
it is" apart from "what it costs" without touching the rhythm inside either.

Spacing then went to Figma (node `250:2911`), which the new structure maps onto
exactly: name h24 at y0, rating h14 at y28 (**4px** apart), group h42, bottom
container at y58 (**16px** below). The old flat layout produced 20px above the
rating — `.pcard-body`'s 16px gap plus a stray 4px `margin-top` — so that is now
a single `gap: 4px` on `.pcard-heading` and the margin is gone.

`.pcard-rating` also needed `line-height: 1`. It was inheriting `body`'s
`line-height: 22px`, making the 14px row 22px tall; the ~4px of half-leading sat
above the text and read as an 8px gap under the name however the `gap` was set.
Its `min-height: 18px` went with it — that only existed to hold space for the
hidden empty state, which no longer exists. Measured 4px/16px with a 14px rating
row against Figma's 4/16/14.

`pages.favourites.tsx` also uses `.pcard-body`/`.pcard-name` but has no rating or
bottom row, so it is unaffected.

## 2026-08-26 — Unrated product cards show 0.0 instead of a blank gap

`.pcard-rating` used to render an empty div with `visibility: hidden` when a
product had no reviews — the row reserved its 18px but showed nothing, so cards
looked like the rating had failed to load rather than like the product had no
reviews yet.

It now always renders the score: `0.0 ★ (0 reviews)`. `getRatingSummary` still
returns `null` for "no data" — that stays an honest signal — and the zero is a
presentation fallback in the JSX, not a fake summary object.

The star is muted on `.is-zero` (`color-mix` off `--cwf-ink-strong`, per the
"alpha variants are mixed off the token, never re-declared as rgba()" rule).
A full-strength gold star next to 0.0 reads as a real rating at a glance.

Also dropped the `aria-hidden` that used to sit on the empty state — "0.0, 0
reviews" is real information, so screen readers should get it.

## 2026-08-26 — Homepage copy & imagery moved into metaobjects

Every heading, subheading, button label, hero slide and the workshop photo on
the homepage is now editable from Shopify Admin instead of living in the source.
See [[homepage-content]] for the model and field conventions.

Three merchant-owned metaobject definitions (`home_page` singleton,
`home_hero_slide`, `home_process_step`), created via the Admin API rather than
`shopify.app.toml` — this is a Hydrogen storefront, not an app, so there is no
app TOML to declare them in. Seeded with the exact copy that was already live,
so the rendered page is byte-for-byte what it was.

`HERO_BLURBS`, `BRAND_HERO_SLIDE`, `buildHeroSlides` and `HERO_SLIDE_LIMIT` are
gone from `_index.tsx`. The single-slide behaviour from earlier today is now
data, not a constant: one `home_hero_slide` entry exists, and adding a second in
admin brings the arrows and dots back on its own. The collection-derived slides
that `HERO_SLIDE_LIMIT` was hiding are not rebuilt — a merchant who wants a
per-collection slide creates one and picks the image.

`app/lib/homeContent.ts` holds the query, the types and
`HOME_CONTENT_DEFAULTS` — a complete fallback set merged field-by-field, so a
missing metaobject, an unreachable API or a field the merchant blanked all
render the previous copy rather than an empty heading.

**Verified live.** The Storefront API serves the entries, both images resolve to
`cdn.shopify.com`, and an admin edit to `categories_heading` came back changed on
the next request (reverted after). `buildHomeContent` also passes 19/19
assertions against a mocked response.

Getting there took a wrong turn worth recording: the definitions and entries were
first created **on the wrong Shopify store**, because the MCP connector was
authorized elsewhere and the shop was never verified before writing. The writes
succeeded, so the only symptom was the Storefront API returning `null` — which
was then misdiagnosed as a missing `unauthenticated_read_metaobjects` scope on
the Headless channel, and that wrong conclusion briefly reached this changelog,
ADR-0004 and PR #3. No scope change was ever needed. See
[[homepage-content]] § Verify the shop before writing for the tells that were
missed and the check to run first.

## 2026-08-26 — Hero reduced to a single slide

The hero now shows only the brand slide ("Timeless Oak. Made for Your Home.")
instead of that plus six per-collection slides.

Done as `HERO_SLIDE_LIMIT = 1` with a `.slice()` at the loader's call site
rather than by deleting the slide-building code — this was asked for as "for
now", so `buildHeroSlides` still assembles every collection slide and raising
the constant (or dropping the slice) restores the full carousel. Deleting it
would also have left `collectionSlides` unused and tripped lint.

`HeroCarousel` now renders `.demo-hero-nav` only when there's more than one
slide. With a single slide the arrows would re-render the same content
(`goTo` is modulo the slide count) and the lone dot reads as a broken carousel.
Autoplay was already guarded by `activeSlides.length < 2`; confirmed the
heading doesn't change after 4s.

## 2026-08-26 — Review photos open a lightbox; process cards pin icon/copy

**Lightbox on the testimonials marquee.** `.demo-review-photo` was an inert
`<span>`; it's now a `<button>` that opens a full-screen preview.

Reused `app/components/Lightbox.tsx` rather than writing a third overlay — it
already had arrows, a counter and Escape handling, and was sitting unused (noted
in the lint cleanup earlier today). Two things it needed first:

- `createPortal` to `document.body`. `.demo-review-track` is
  transform-animated, and a transformed ancestor becomes the containing block
  for `position: fixed` — the same trap that had the PDP review lightbox opening
  ~1600px off-screen. Fixed here _before_ wiring it up rather than after.
- `button.demo-review-photo` styling, `button.`-prefixed so it outranks
  `button.reset { background: inherit }`.

The marquee renders each row twice for the seamless loop. The clones now get
`aria-hidden` and `tabIndex={-1}`, so the duplicate photo buttons stay
mouse-clickable (they're visible) without doubling every tab stop.

Verified: opens portalled to `<body>`, covers the viewport, image centred,
arrows page 1/2 → 2/2, closes on Escape and on backdrop click.

**Process cards.** Title and body moved into `.demo-process-card-copy`, and the
card switched from `justify-content: flex-end` to `space-between`. The icon now
sits at the top, the copy at the bottom, and the gap between absorbs the
difference in copy length — measured 49px on the short cards and the 24px
minimum on the long ones, with all four aligned on both edges.

## 2026-08-26 — Categories show all 6 in one row on desktop again

Mobile (≤620px) now shows **2.2 cards** —
`flex: 0 0 calc((100% - 2 * 12px) / 2.2)`, giving two full cards plus a sliver
of the third so the strip reads as swipeable. The old `68%` basis with
`min-width: 220px` / `max-width: 280px` clamps produced ~1.4-up: at 375px the
220px minimum overrode the percentage entirely, so the clamps had to go.

`.demo-cat-image` also swaps its fixed `height: 206px` for
`aspect-ratio: 1 / 1`, so the tile stays square at whatever width the basis
resolves to instead of getting taller-than-wide as cards narrow.

`.demo-cat-card`'s desktop basis goes 4-up → **6-up**
(`calc((100% - 5 * 16px) / 6)`), so every category is visible without paging —
207px cards at 1440px.

Nothing else had to change: `CategoriesGrid` measures cards-per-view, so 6
cards at 6-up computes to a single page and the component simply doesn't render
`.demo-cat-nav`. Confirmed at 1440px (6 in view, no overflow, no nav) and at
1000px, where the 3-up rule still applies and paging returns with 2 dots.

This partly reverts the desktop half of the earlier carousel change — the
carousel now only does work below 1080px, which is where it was actually
needed.

## 2026-08-26 — Hero copy grouped; section sub-paragraphs unified on #352f2a

**Hero.** Rating, `h1` and blurb now sit in a `.demo-hero-copy` wrapper with a
24px internal gap, and `.demo-hero-content` carries a single 48px gap between
that block and the CTAs. Previously one 24px gap governed all four children, so
the CTAs couldn't be spaced independently of the copy rhythm.

Removed `margin-top: 8px` from `.demo-hero-ctas` in the same pass — a leftover
from the old single-gap layout that made the measured copy→CTA distance 56px
instead of 48px. Measured in the browser: 24 / 24 / 48 exactly.

**Section sub-paragraphs.** `.demo-categories-sub` (#61482e),
`.demo-textures-sub` (#474747) and `.demo-process-sub` (#61482e) were three
different colours for the same role. All now use `var(--cwf-ink-strong)`.
`.demo-contact-heading p` stays light — it sits on the dark panel.

**Card labels.** Same move for `.demo-cat-title` / `.demo-cat-count` and their
texture twins `.demo-tex-title` / `.demo-tex-count`, all previously #61482e.
The counts keep `opacity: .7` — that's the intended hierarchy against the
title, not a second colour.

Still warm brown and deliberately untouched: the `.demo-categories-all` /
`.demo-textures-all` links. They read as accent links rather than body copy —
flag if they should join the ink.

## 2026-08-26 — Price row shares one colour; `--cwf-header-ink` renamed

Both halves of the card price row are now `#352f2a`. The eyebrow was a faded
`rgba(122, 90, 58, .45)` and the value the warm `--cwf-primary`.

That colour had been sitting under `--cwf-header-ink`, named for the one place
it first appeared. It's since spread to the contact panel, the demo headings and
now card prices, so referencing "header ink" from a product price would have
been misleading. Renamed to **`--cwf-ink-strong`** (and
`--cwf-ink-strong-hover`) across all 25 references in `app.css` / `demo.css`;
zero old references remain, and header nav + cart pill were re-checked in the
browser after the rename.

Still differing from the supplied reference, left as-is pending a decision: the
reference renders "From" at the same size and in sentence case as the price,
where the eyebrow is 11px uppercase with letter-spacing.

## 2026-08-26 — Product card price row unified on Outfit 600

`.pcard-price-eyebrow` ("FROM") was Plus Jakarta Sans 600 while
`.pcard-price-value` was Mark Bold 700 — two faces sitting on the same
baseline. Both are now Outfit 600.

**This needed a font-loading change, not just a CSS one.** The self-hosted
`@font-face` for Outfit declares **weight 500 only**
(`/fonts/outfit-medium.ttf`), and Outfit 600 was requested solely by the
route-level `links()` in `_index.tsx` / `landing-oak.tsx`. `.pcard` is
site-wide, so on `/collections/*`, PDPs and search the browser would have
picked the 500 face and synthesised a faux-bold. `Outfit:wght@400;500;600` is
now in the **root** Google Fonts link, and `document.fonts.check('600 16px
Outfit')` returns true on `/collections/all`.

General rule this is the second instance of: **before setting a weight, check
that the weight actually exists** — the self-hosted faces here cover exactly
one weight each (Outfit 500, Mark Bold 700), so anything else silently
synthesises.

## 2026-08-26 — Announcement bar: capped width, Facebook replaces mail, filled Instagram

- The dark band stays full-bleed but its content now lives in
  `.announcement-bar-inner`, capped at **1400px** — the same as
  `.header-topbar`, so the socials and contacts sit on the same vertical lines
  as the logo and cart button directly below them. Verified aligned at 1700px.
- The mail icon is gone; **Facebook** takes its place, using the
  designer-supplied `Link.svg` path recoloured to `currentColor`. Its viewBox
  is cropped to the glyph (`4.48 4.98 20.20 20.20`) rather than kept at the
  30x30 artboard it shipped in — the mark only occupies x 10-19.2 / y 6.7-23.5,
  so at the original viewBox it inked 9.5px against Instagram's 14.2px in the
  same 17px box. The crop makes the glyph fill 83.3% of its height, matching
  Instagram's ratio, and both now measure 14.2px. **Check the inked bounds, not
  the artboard, when dropping in a supplied SVG next to an existing icon.**
- Instagram is now solid. Tabler's webfont has no filled glyphs (see
  [[../frontend/design-system]]), so both marks are inline SVGs in
  `Icons.tsx` alongside `StarFilledIcon`/`HeartFilledIcon`. The Instagram mark
  is a single `fill-rule="evenodd"` path: the body fills, the lens ring and
  flash punch back out — no separate mask or nested shapes needed.

`FACEBOOK_URL` in `site.ts` is a **placeholder** (`https://facebook.com`), the
same as the footer's existing social links. It needs the shop's real page before
launch.

## 2026-08-26 — Live homepage showed 4 categories, local showed 6

Not a bug in the code — the deployed `buildCategories`/`TexturesGrid` are
byte-identical to local. **Local dev and production use two different headless
storefronts on the same shop**, and `solid-oak-fireplace-surrounds` and
`solid-oak-cube-blocks` are published to the local one only. The Storefront API
returns `null` for an unpublished collection and `buildCategories` filters nulls
out, so the section silently renders fewer cards.

Proved by querying the same six handles with each token:
local 6/6 visible, production 4/6.

Fix is in the Shopify admin (publish both collections, and their products, to
the production storefront's channel) — the API credentials this project holds
lack `read_publications`/`write_publications`, so it can't be scripted.

Written up in [[../backend/storefront-environments]], including the env keys
that differ and the diagnostic. Worth reading before debugging any future
"works locally, missing on live" report.

## 2026-08-26 — Review cards drop the avatar placeholder

`ReviewCard` (TestimonialsMarquee) rendered a `.demo-review-avatar` — an empty
36px circle filled with a beige gradient, standing in for a photo the reviews
data has never carried. Removed the element, its CSS block, and the 12px gap on
`.demo-review-author` that only existed to separate it from the name.

Not touched: `.tcard .av` in `app.css` does the same thing on the PDP review
cards. Same placeholder, different component — left alone as it wasn't in scope.

## 2026-08-26 — Lint: 19 errors → 0, and a lightbox that opened off-screen

Cleared every ESLint error in the repo (17 warnings remain, all pre-existing
`react/no-array-index-key` and unused-disable-directive noise).

**Accessibility (`Lightbox.tsx`, `ReviewsSection.tsx`)** — both overlays put
`onClick={onClose}` on the wrapper `div`, which is unreachable by keyboard.
Dismissal is now a real `<button class="lightbox-backdrop">` sitting behind the
content (`position: absolute; inset: 0`, `tabIndex={-1}` since Escape already
closes). The images no longer need `stopPropagation` — the backdrop is a sibling
now, not an ancestor. Thumbnail `alt` became `""` (the wrapping button already
carries the label) and the lightbox image is `alt="Customer review"` — the old
`"Review photo"` tripped `img-redundant-alt`.

**Dead code in `scripts/`** — removed `pollFileReady` and `waitForCdnUrl`
(`upload-review-images.mjs`; neither was ever called, and `pollFileReady`
returned `null` on its first iteration anyway), `shopifyGet`
(`set-inventory.mjs`), a dead `ratingPattern` regex
(`etsy-reviews-scraper.mjs`), an unused `mkdir` import, an unused
`buildDescription(…, listingId)` parameter, and two unused `url` destructures.
All five scripts still parse (`node --check`).

**The bug this turned up:** verifying the reworked overlay showed the review
lightbox rendering ~1600px off-screen. `.rev-marquee-track` animates with
`transform`, and a transformed ancestor becomes the containing block for
`position: fixed` — so the overlay was pinned to the _moving marquee_ rather
than the viewport. It's now `createPortal`'d to `document.body`. This predates
today's work; the old wrapper-div click handler masked it, because clicking the
div closed it wherever the div happened to be.

Noted, not acted on: `app/components/Lightbox.tsx` has no callers anywhere in
the app.

## 2026-08-26 — Contact banner panel goes #352f2a

`.demo-contact`'s panel was `#2d231a`; it now uses `var(--cwf-header-ink)`
rather than a fresh literal, since that token already holds #352f2a from the
header change earlier today and the two are meant to be the same charcoal.

Its own text colours were already light-on-dark and needed no adjustment.

## 2026-08-26 — Process cards flip to linen with oak icons

`.demo-process-card` went from the dark `#5f5145` tile to `var(--cwf-surface)`
(#f3efea) with `var(--cwf-accent)` (#c9a27a) icons.

The card copy had to move with it: the title was `#fff` and the body
`rgba(243, 239, 234, 0.7)` — both effectively invisible on linen. They now use
the same pair the surrounding section already uses (`#352f2a` title, `#61482e`
body), so the cards read as part of the section rather than a separate palette.

Also fixed a regression from the announcement-bar rebuild earlier today: between
620px and ~900px the `1fr auto 1fr` side columns get thin enough that the phone
number wrapped mid-number across three lines. Contacts now hide below 900px
(they were only hiding at 620px) and the links carry `white-space: nowrap`. The
header still exposes the same contacts below that width.

## 2026-08-26 — Rating stars unified on #ffa817

Stars were two colours depending on where you looked: the homepage hero and
product cards hardcoded `#ffa817`, while the testimonials, review cards, PDP
rating row, `.tcard`, `.rev-score` and `.tgrid-rating` all used
`var(--cwf-accent)` (#c9a27a) — the pale gold, which read washed-out on light
cards. All nine now use a new `--cwf-star: #ffa817` in `app.css`.

`demo.css` references the same token rather than keeping its own literal:
`app.css` is loaded on every route, so a site-level token is safe there and
avoids the two files drifting the way they just had.

## 2026-08-26 — Announcement bar: 3-column layout with a rotating message

Rebuilt to the reference layout — social icons left, message centred, phone/email
right — and the message now cycles through `ANNOUNCEMENT_MESSAGES` (site.ts)
every 4s with a short fade.

The bar is a `grid-template-columns: 1fr auto 1fr`. That's what finally makes the
message _actually_ centred: yesterday's fix made the contact block a flex item to
stop it being overlapped, but that only centred the message in the space left
over. Equal `1fr` side columns center it against the viewport by construction.

Notes:

- **The marketing copy is placeholder.** "Free UK delivery on orders over £250"
  and any coupon code are commitments to customers — they need confirming
  against what the shop actually offers before this ships. The comment above the
  constant says so.
- The reference shows a Facebook icon; the site has no Facebook URL anywhere, so
  the bar links mail + Instagram (`INSTAGRAM_URL`, the same destination the
  footer already uses) rather than inventing one.
- `aria-live="polite"` on the message so the rotation is announced rather than
  silently swapped; `prefers-reduced-motion` keeps the rotation but drops the
  movement.
- Mobile collapses to a single column — socials and contacts hide, message wraps
  instead of truncating.

## 2026-08-26 — Header chrome moves off the warm brown to #352f2a

Every brown in the header — nav items, dropdown items, the search icon/input,
the account circle, the cart pill, the mobile toggle and the mobile aside menu —
was `--cwf-primary` (#4a2f1f) or a hand-rolled `rgba(74, 47, 31, …)` of it. All
now resolve from `--cwf-header-ink: #352f2a`, with `--cwf-header-ink-hover:
#241f1a` for the cart pill's hover (it previously used `--cwf-primary-dark`).

The alpha variants use `color-mix(in srgb, var(--cwf-header-ink) N%,
transparent)` rather than new `rgba()` literals. The file's existing habit was
literal rgba, but that's exactly what made this change a nine-site search — the
mixes keep every tint tied to the token, so the next shift is a one-line edit.

Deliberately not changed:

- `--cwf-primary` itself. The header is the only surface asked for; the token is
  used all over the site (buttons, PDP, footer), and repointing it would have
  been a site-wide restyle rather than a header one.
- The logo. `/darkwood.svg` is an `<img>`, so its colour is baked into the file
  and CSS can't reach it — it stays the warmer brown. Needs a new asset (or an
  inline SVG) if it should match.

## 2026-08-26 — Product card media tile goes grey too, behind one shared token

`.pcard-img` was `var(--cwf-card)` (#f9f4ed cream) while the homepage's own card
tiles had just moved to #f6f6f6 — two different neutrals behind the same kind of
cut-out photo. `.pcard-img` now uses a new site-level `--cwf-tile: #f6f6f6` in
`app.css`, and `demo.css`'s `--demo-tile-bg` aliases it rather than repeating
the literal, so the two stylesheets can't drift.

`.pcard` is site-wide, so this lands on collection pages and search results as
well as the homepage carousel — that's the intent, it's the same component.

Still on the warm `--cwf-sand` and deliberately untouched (different surface, a
different page, and not part of the ask): `.pdp-main-img`,
`.pdp-carousel-slide`, `.pdp-thumb`, `.pdp-model3d`.

## 2026-08-26 — Categories become a paged carousel on desktop

`.demo-cat-grid` was a 6-up CSS grid (3-up under 1080px) that only turned into a
swipeable strip below 620px. It's now one scroll-snap track at every size, with
paging controls from 621px up: 4 cards per view on desktop, 3 under 1080px, and
the existing free-swipe 68%-width cards below 620px (where `.demo-cat-nav` is
hidden — paging arrows fight the thumb).

`CategoriesGrid` gained the same track-ref/page-state logic as `ProductCarousel`
rather than a new mechanism. Two things it does differently, both deliberate:

- **Page count is measured, not a constant.** `ProductCarousel` hardcodes
  `PER_PAGE = 4` while its CSS drops to 2-up and 1.15-up at narrower widths, so
  its dot count is wrong below desktop. `CategoriesGrid` derives cards-per-view
  from the measured card width + `columnGap` inside a `ResizeObserver`, so the
  dots stay right across breakpoints. Worth backporting to `ProductCarousel`.
- **Cards-per-view, not `scrollWidth / clientWidth`.** The track's trailing gap
  pushes that ratio just past a whole number — 6 cards at 3-up measures 2.02 —
  which rounds up to a phantom final page that scrolls 16px. Caught it in the
  browser showing 3 dots for 2 real pages.

Also fixed in passing: `.demo-popular-dot` had the same invisible-dot bug as the
hero dots — `button.reset { background: inherit }` in app.css outranks a bare
class, so the popular carousel's dots were painting transparent too. Both dot
rules are now `button.`-prefixed. The nav/arrow/dot styles are shared between
the two carousels via grouped selectors so they can't drift.

One cascade trap worth remembering: `.demo-cat-nav { display: none }` initially
sat in the 620px media block _above_ the shared `.demo-popular-nav,
.demo-cat-nav { display: flex }` rule. Equal specificity, later rule wins — the
nav stayed visible on mobile until the hide moved below it.

## 2026-08-26 — Card media tiles go neutral grey (#f6f6f6)

The beige `--cwf-sand` (#e8dfd1) behind card media was competing with the oak in
the product cut-outs. Replaced with a new `--demo-tile-bg: #f6f6f6` token, used
by `.demo-cat-image`, `.demo-product-image` and `.demo-tex-swatch`.

It's a token rather than three literals because these three tiles are one visual
role — if one changes they all should.

Left beige on purpose (they're accents, not media tiles, and weren't part of the
ask): `.demo-benefit-icon`'s round chip and `.demo-review-avatar`'s
`#e8dfd1 → #ddd2c0` gradient.

## 2026-08-26 — Announcement bar: 14px, and stop the message overlapping contacts

Two bugs in one strip.

**The declared size wasn't the rendered size.** `.announcement-bar` set
`font-size: 12px`, but the message rendered at **17px** — `reset.css` has
`p { font-size: 1rem }`, and `html` is `font-size: 17px`, so 1rem = 17px. A
rule that targets the element directly always wins over a value inherited from
an ancestor, regardless of specificity. Any `<p>` in this codebase ignores its
container's `font-size` unless it sets its own. `.announcement-bar-message` now
declares `font-size: 14px` explicitly (13px on mobile), and the bar itself is
14px so the contact links match.

**The message ran under the phone/email.** `.announcement-bar-contact` was
`position: absolute; right: 40px` while the message was centred by flex — at
~1050px wide the two overlapped by 100px, printing the Cotswolds line straight
through the phone number. The contact block is now a normal flex item
(`flex-shrink: 0`) and the message is `flex: 1; text-align: center`. Trade-off:
the message is now centred in the space _left of_ the contacts rather than
dead-centre in the viewport — it can no longer collide, which matters more.
Below the mobile breakpoint the contacts are `display: none`, so the message is
genuinely centred there.

## 2026-08-26 — Hero h1 raised to 72px / 78px on desktop

`.demo-hero h1` was `clamp(2.25rem, 5vw, 56px)` with `line-height: 1.05`; it is
now `clamp(2.25rem, 6vw, 72px)` with `line-height: 1.0833` (= 78px at 72px).

The `vw` term went 5 → 6 deliberately: at 5vw the new 72px ceiling would not be
reached until a 1440px viewport, leaving most laptop widths well short of the
requested size. 6vw hits it at ~1200px. The 2.25rem (36px) floor is unchanged,
and leading stays unitless so the fluid mid-range keeps the same ratio instead
of inheriting a fixed 78px.

Scope: `demo.css` only — `app.css` keeps its flat 56px/36px heading scale.

## 2026-08-26 — Hero carousel: nav moved below the hero, autoplay + progress pill

Three things, from a UI pass on `HeroCarousel`:

**The dots were invisible, and had been.** `.demo-hero-dot` set
`background: #fff`, but `app.css` has `button.reset { background: inherit }` —
specificity (0,1,1) vs (0,1,0), so `inherit` won and every dot painted
transparent against a transparent parent. Only the active pill's _width_ hinted
that anything was there. The dot rules are now written as
`button.demo-hero-dot` so they outweigh the reset. **Any control that carries
`.reset` and needs a background has this problem** — write the selector with
the element to win.

**The nav is now below the hero, not over it.** `.demo-hero-nav` was
`position: absolute; bottom: 0` inside `.demo-hero`; it's now a sibling of
`.demo-hero` (JSX wraps both in a fragment) and renders static on a white
strip. Its controls flipped from white to `#61482e` accordingly — they sit on
the page surface now, not on a dark photo.

**Autoplay with a visible dwell.** Slides advance every 3s. The active dot
stretches into a 40px pill whose `::after` fills left-to-right via
`scaleX` over the same duration, so the pill _is_ the progress indicator. Two
details worth keeping:

- The timer effect is keyed on `active`, so a manual arrow/dot click restarts
  the full dwell instead of inheriting the remainder of the old one.
- Duration is declared twice — `--demo-hero-slide-duration` (CSS, drives the
  fill) and `SLIDE_DURATION_MS` (TS, drives the timer). They must change
  together; both carry a comment saying so. A CSS custom property can't be read
  by `setTimeout` without a `getComputedStyle` round-trip, which wasn't worth it
  for one constant.
- `prefers-reduced-motion: reduce` disables autoplay entirely and renders the
  pill filled, so it still reads as "current slide".

Sizing after a review pass: dots 10px, active pill 40px, chevrons 26px in 44px
hit areas.

## 2026-08-26 — demo.css h2 scale drops to 36px / 42px

Every section `h2` on the homepage/`landing-oak` routes was 56px (inherited
from the site-wide flat Outfit scale). Requested directly: h2 is 36px with 42px
leading.

Applied to all seven display heads — `.demo-categories-head h2`,
`.demo-textures-head h2`, `.demo-testimonials-head h2`, `.demo-process-head h2`,
`.demo-faq-head h2`, `.demo-popular-heading`, `.demo-benefits-heading` — plus
`.demo-contact-heading h2`, which was its own 44px Mark Bold treatment and is
now on the same 36/42 scale (it keeps the Mark Bold face).

Leading is expressed as **`line-height: 1.1667`, not `42px`**: it computes to
42px at the 36px desktop size while letting the existing mobile steps (28px,
26px) keep proportional leading instead of inheriting a fixed 42px that would
be far too airy at those sizes.

Scope: `demo.css` only. `app.css` keeps the flat 56px/36px Outfit heading scale
from the 2026-08-25 change — the two stylesheets remain separate type systems.

## 2026-08-26 — Button type scale: 18px in the hero, 16px everywhere else

`.demo-btn` was 20px base with a per-modifier drift (`.demo-btn-solid-dark`
carried its own 18px, `.demo-btn-sm` its own 16px). Requested directly: hero
buttons 18px, every other button 16px.

- `.demo-btn` base dropped 20px → **16px**; a single
  `.demo-hero-ctas .demo-btn` rule steps the hero back up to **18px**. The hero
  is the only place that overrides the base size — keep it that way rather than
  adding per-section sizes.
- `.demo-btn-solid-dark` lost its own `font-size: 18px` and now inherits the
  16px base.
- The three mobile `.demo-btn` overrides (780/480/400px) were global selectors
  living inside hero-only media blocks — so they shrank _every_ button on
  mobile as a side effect of scaling the hero. They are now scoped to
  `.demo-hero-ctas .demo-btn` and re-based off 18px (16/15/14px). Non-hero
  buttons stay flat at 16px on all widths.

## 2026-08-26 — demo.css body copy is DM Sans Regular, behind type tokens

The homepage/`landing-oak` stylesheet (`app/styles/demo.css`) declared
`'DM Sans'` on about half its rules and `'Plus Jakarta Sans'` on the rest.
DM Sans was already being loaded — but only by `_index.tsx` and
`landing-oak.tsx`'s own route-level `links()`, not by `root.tsx`. It is now
requested in the root Google Fonts link too, so the face is available to any
route that later reaches for it rather than being tied to those two.

Three changes, requested directly ("P texts should be DM Sans regular …
update component style to use everywhere"):

- `root.tsx` now requests `DM+Sans:wght@400;500;600;700` alongside Plus
  Jakarta Sans in the same Google Fonts stylesheet link.
- Every `font-family` in `demo.css` (49 declarations) now goes through one of
  three tokens defined at the top of that file — `--demo-font-display`
  (Outfit), `--demo-font-body` (DM Sans), `--demo-font-mark` (Mark Bold).
  The leftover `'Plus Jakarta Sans'` declarations — review quote/name/product,
  `.demo-process-card p`, `.demo-contact-heading p`, `.demo-contact-etsy`,
  `.demo-featured-eyebrow`, `.demo-stat-label`, `.demo-testimonials-rating`,
  `.demo-product-price-label` — all collapsed into the body token, so body
  copy on those routes is now uniformly DM Sans.
- Paragraph copy dropped from weight 500 to 400 (`.demo-hero-blurb`,
  `.demo-textures-sub`, `.demo-process-sub`). UI text that is deliberately
  medium — buttons, popular-tabs, FAQ questions, the marquee — kept its
  weight; the ask was about paragraphs, not chrome.

Scope note: this is `demo.css` only. The rest of the site (`app.css`) still
uses Plus Jakarta Sans for body/UI — the two stylesheets have been separate
type systems since the Outfit change, and merging them was not part of this.

## 2026-08-25 — Headings switch to Outfit Medium at a flat 56px/36px scale

Site-wide typography change, requested directly: every real heading (`h1`,
`h2`, `h3`, plus section-title classes like `.archive-hero-title`,
`.shead .title`, and the homepage's `.demo-*-head h2`s) now renders in a new
self-hosted `Outfit Medium` face (`public/fonts/outfit-medium.ttf`,
`font-weight: 500`) at one flat size — 56px desktop, 36px mobile via
`@media (max-width: 780px)` — instead of the old per-selector responsive
`clamp()` scale (h1 64px / h2 44px / hero clamp up to 72px, etc). Mark Bold
stays exactly where it was for prices, stat numbers, pull-quotes, and
repeated card names (`.category-card-name`, `.pcard-price-value`,
`.collection-card-title(-new)`, `.rev-score .big`, etc) — those are
"spoken" numerals/labels, not structural headings, so they were
deliberately left out of scope. See `DESIGN.md` §3 for the updated Roles/
Scale tables — that file is the source of truth other agents should check
before styling new heading-like text.

One useful discovery mid-change: the homepage's `demo.css` (a separate
"distinct type system" for `_index.tsx`/`landing-oak.tsx`, loaded via its
own Google Fonts `Outfit` link) already used `'Outfit'` as a family name
for its section heads at 36px, and `.demo-benefits-heading` was _already_
56px — i.e. 56px was already the established "hero-scale" size in that
system before this change, which is a good sign this size choice fits the
existing rhythm rather than being arbitrary.

## 2026-08-25 — `/collections/all` filters, filter-styling scope bug, product card hover-swap

- **`/collections/all` ("Products") had no filter sidebar at all.** Unlike
  `collections.$handle.tsx`, the Storefront API's top-level `products` field
  has no `filters` argument (only `Collection.products` does — see the
  gotcha in root `CLAUDE.md`), so there was no server-side facet data to
  render. Added `buildLocalFilters`/`applyLocalFilters` to
  `app/lib/collectionFilters.ts`: they compute Availability/Price facets
  from the already-fetched product set and filter it in JS, shaped as the
  same `Filter[]`/`ProductFilter` types the real per-collection filters use,
  so `CollectionFilters` renders identically on both pages with no
  component changes. The loader now fetches up to 250 products (was 48)
  since facet computation needs the full catalog, not one page of it.
- **Filter sidebar styling silently didn't apply in the mobile drawer.**
  All of `.check`/`.ct`/`li a`/`h4` etc. were scoped to `.shop-sidebar`, but
  the mobile filter drawer renders the same `<CollectionFilters>` inside
  `.mob-filter-body`, not `.shop-sidebar` — so on mobile the checkboxes,
  spacing, and hover states silently never rendered (plain unstyled text).
  Rescoped those rules from `.shop-sidebar X` to `.filters-content X`
  (`.filters-content` is the div `CollectionFilters` always renders,
  regardless of which container it sits in), so desktop sidebar and mobile
  drawer share one styled implementation. Also added a real dual-thumb price
  range slider (`.price-slider`, bounds read from the `PRICE_RANGE` filter's
  `values[0].input`) — previously "Price" was just two bare number inputs.
- **Product cards didn't swap to a second image on hover.** All three
  product-card fragments already fetch `images(first: 4)`, but
  `ProductItem.tsx` only ever rendered `featuredImage`. Added a second
  absolutely-positioned `<img>` (`product.images.nodes` entry that isn't the
  featured image) that crossfades in via `.pcard-img:hover
.pcard-img-frame-hover`, guarded by the existing `@media (hover: hover)
and (pointer: fine)` pattern already used elsewhere on `.pcard`.

## 2026-08-25 — Card swatches, category carousel, and object-fit crop fixes

Three related "why does this look worse than the PDP" complaints, same root
cause each time: two places render the same Shopify data with different,
lower-quality treatment.

- **`.pcard-swatch` (product card grid) looked low-quality vs. the PDP's
  `.product-swatch`.** `ProductItem.tsx` rendered swatches via
  `style={{backgroundImage: ...}}` inline styles (a design-system violation —
  see `design-system.md`) at a tiny 14px, and gave the first swatch a
  different inset/padding treatment than the rest, which read as "some
  swatches look worse than others." Extracted the tone-class mapping
  (`getSwatchTone`, previously private to `ProductForm.tsx`) into
  `app/lib/swatches.ts`, and switched `ProductItem` to render an actual
  `<img>` for image swatches — same technique the PDP already used — dropping
  the inline style entirely and removing the `.is-first` special case so all
  swatches render uniformly at 18px.
- **`.demo-cat-image` (homepage "Our Categories") cropped product cutouts on
  hover.** It used `object-fit: cover` on the same transparent Shopify
  collection images that `.category-card-img` (the all-collections page)
  already renders with `object-fit: contain` — see the 2026-08-25
  category-card entry above for why `contain` is correct for these. `cover`
  was cropping the product unpredictably even at rest; the existing
  `scale(1.05)` hover-zoom just made the bad crop more noticeable. Fixed to
  `contain` + `var(--cwf-sand)` background, matching the established pattern.
- **`.demo-cat-grid` had no mobile carousel.** Below 620px it degraded to a
  cramped 2-column grid instead of the horizontal swipeable carousel already
  used for the equivalent row on `collections.all` (`.category-row`). Gave it
  the same `overflow-x: auto; scroll-snap-type: x mandatory` treatment so the
  two behave consistently.

## 2026-08-25 — Fixed inline "Order now" button text wrap on mobile

The main `.pdp-atc-btn` (inline CTA in `.pdp-cta-row`, not the sticky bar) was
wrapping its label onto two lines on narrow phones — "Order" / "now · €400.00" —
because the qty stepper + button + price suffix no longer fit on one row at
375px after the quantity stepper was added. Fixed in `app.css`: `.pdp-atc-btn`
now has `white-space: nowrap`, and at `≤480px` its padding tightens and the
`.pdp-atc-price` suffix (the "· €X.XX" after the label) hides entirely — the
price is already shown above in `.pdp-price-big`, so dropping it from the button
label at this width is not a loss of information, just less crowding.

## 2026-08-25 — Fixed premature sticky ATC bar + restyled to dark overlay

`.pdp-sticky-bar` (mounted in `products.$handle.tsx`) was showing immediately on
page load for any product with a tall options form (many variant/upsell rows push
the CTA below the fold before the user scrolls at all). Root cause: the
`IntersectionObserver` callback did `setShowSticky(!entry.isIntersecting)` —
`isIntersecting` is `false` both when the target has scrolled _past_ (above the
viewport) and when it simply hasn't been scrolled _to_ yet (below the viewport on
initial load), and the code treated both as "show the bar." Fixed by also
requiring `entry.boundingClientRect.top < 0` (target's top edge is above the
viewport — i.e. actually scrolled past), not just "not currently visible."
**Rule of thumb:** never treat `!isIntersecting` alone as "scrolled past" for a
one-way reveal trigger — check the target's `boundingClientRect` for direction too,
or it fires for elements that just haven't been reached yet.

Also restyled `.pdp-sticky-bar` from a plain white bar to a dark translucent
overlay (`rgba(28,28,28,.94)` derived from `--cwf-ink`, `backdrop-filter: blur`)
with a light pill CTA button (`.pdp-sticky-bar .pdp-atc-btn` overrides to
`--cwf-surface` bg / `--cwf-primary` text) — closer to how competitor PDPs treat
this pattern and more visually distinct as an overlay vs. page content. Mobile now
keeps the price visible in the bar (only the product title hides at `≤600px`),
where it previously hid the whole price/title block and showed just the button.

## 2026-08-25 — PDP layout updated to match reference IA (highlights, qty stepper, benefits card)

Restructured `app/routes/products.$handle.tsx` / `app/components/ProductForm.tsx`
after reviewing a reference storefront's product page layout:

- Added `.pdp-highlights` — a short icon+text bullet list (material, guarantee,
  delivery) between the title and price, mirroring the reference's benefit list
  above the variant picker. New CSS block next to `.pdp-rating-row` in `app.css`.
- Added a quantity stepper (`.pdp-qty`) to the CTA row — previously there was no
  way to order more than 1 in a single line add. `quantity` state now lives in
  the route (`products.$handle.tsx`) and is threaded into `ProductForm` via new
  `quantity`/`onQuantityChange` props; it scales both the main variant line and
  any selected upsell lines in `cartLines`. `.pdp-cta-row` grid changed from
  `1fr auto` to `auto 1fr auto` to fit the new stepper; the wishlist heart button
  hides at `max-width: 480px` to keep the row from cramping on small phones.
  **Gotcha:** the mobile-hide media query must be declared _after_ the base
  `.pdp-wish-btn { display: flex }` rule in the cascade — putting it earlier (same
  specificity) meant the base rule always won and the button never actually
  hid on mobile, even though the query matched.
- Moved the "honest specifications" benefit grid (`.pdp-specs`) to sit directly
  after the hero grid, before the maker strip — reference puts its benefits
  section immediately below the fold, not after the story section. Restyled it
  from a bare grid into a `var(--cwf-surface)` (cream) rounded card so it reads
  as a distinct section against the page's white background, without going
  full-bleed (kept inside `.pdp-wrap`, per the "hero is the only full-bleed
  exception" rule).
- Fixed `.claude/launch.json`: it pointed `npm run dev` at port 5173, but this
  project's actual dev command is `shopify hydrogen dev` (default port 3000,
  CLAUDE.md recommends `--port 3001`). Updated to the real command/port so the
  Browser-pane preview tooling attaches correctly.

Follow-ups on the collection-page redesign above, both in `.category-card*`
(`app/styles/app.css`):

- Mobile cards were `flex: 0 0 42%` (~150px), leaving ~38px for text after
  the 64px image + padding + gap — titles like "Solid Oak Coat Racks"
  rendered as "So…". `.category-card-name` was single-line
  `white-space: nowrap` + ellipsis everywhere, not just mobile. Changed it
  to a 2-line `-webkit-line-clamp` (both breakpoints) and widened the
  mobile card to `flex: 0 0 78%` / `min-width: 240px` with a smaller
  52px image, so the full title fits.
- `.category-card-img` had `background: var(--cwf-card)` + `object-fit:
cover`, filling the square with a cream box and cropping the photo —
  wrong for these Shopify collection images, which are transparent
  product cutouts (same style as the `public/demo/category-*.png` assets
  used elsewhere). Reverted to `object-fit: contain` with no background,
  so the product floats on the card's own white background like the
  reference.

## 2026-08-25 — Collection pages redesigned: real filters, sort, badges, sibling-category row

Reference: a Thrive Market collection page screenshot (title + horizontal
sibling-category row + sidebar filters + product badges).

- `collections.$handle.tsx` had **no sidebar, no sort control, no category
  row** — `SortDropdown` existed but was never mounted, and
  `app/styles/app.css` had a fully-built but completely unwired sidebar
  filter shell (`.shop-sidebar`, `.fblock`, `.check`, `.price-range`) from
  an earlier pass. `collections.all.tsx` had a vertical/centered
  `.category-row` (no counts) and a **fake** mobile filter drawer — the
  price inputs were `readOnly` with hardcoded "240"/"4,800" values, wired
  to nothing.
- Added `app/lib/collectionFilters.ts` + `app/components/CollectionFilters.tsx`
  (see [[../frontend/utils|utils]] / [[../frontend/components/common|components]])
  implementing **real** Shopify-native filtering: the Storefront API
  returns a `filters` array on `Collection.products(...)` (Availability,
  Price, and any store-configured facet) where each value's `input` field
  is a ready-to-resend `ProductFilter` JSON blob — round-tripped through
  `?filter=`/`price_min`/`price_max` URL params. **Important constraint
  discovered while wiring this up:** the top-level `QueryRoot.products`
  field (used by `collections.all.tsx`) has **no `filters` argument** —
  only `Collection.products` supports it. So `collections.all.tsx` only
  gained sort + category row + real counts; the filter sidebar only exists
  on `collections.$handle.tsx`, where it's genuinely scoped to that
  collection's real facets (no "Benefits" group renders for this store
  today because it has no such Shopify filter configured — that's correct,
  not a missing feature).
- Mounted `<SortDropdown>` on both routes (fixed 2 real bugs while making
  it load-bearing: a floating promise on `navigate()`, and a non-interactive
  `<div>` click-to-close backdrop converted to a real `<button>`).
- `collections.$handle.tsx` now also fetches sibling collections
  (`SIBLING_COLLECTIONS_QUERY`, same `products(first:250){nodes{id}}`
  count pattern used elsewhere) to render the horizontal category row.
- Converted `.category-card` from a vertical/centered card to a horizontal
  one (small image left, title + real count stacked right) on both routes,
  matching the reference. Added `.pbadge`/`.pbadge-sale`/`.pbadge-sold-out`
  to `ProductItem` — no badge classes existed in the codebase before this.
- Incidental fix: typing `SORT_MAP`'s `sortKey` values properly (was
  `string`, now the literal union) resolved the 2 pre-existing TS errors
  in these two files that [[../../CLAUDE.md|CLAUDE.md]]'s "Known issues" section
  used to call out as "do not fix unless specifically asked" — they're
  gone now as a side effect of touching this code, not chased separately.

## 2026-08-25 — Categories/Popular/Textures white backgrounds were boxed, not full-bleed

- Flagged as a known caveat in the previous entry, now fixed properly:
  `.demo-categories`, `.demo-popular`, and `.demo-textures` each carried
  `max-width: 1400px; margin: 0 auto` directly on the section element
  itself, so their white background was a centered box with the page's
  cream showing at the edges above ~1462px viewports — unlike
  `.demo-process`, which is `width: 100%` and genuinely edge-to-edge.
  Restructured all three the way `.demo-process` already worked: the
  `max-width`/`margin`/`padding`/layout moved onto a new inner wrapper
  (`.demo-categories-inner`, `.demo-popular-inner`, `.demo-textures-inner`)
  added in `CategoriesGrid.tsx`, the `PopularProductsSection` in
  `_index.tsx`, and `TexturesGrid.tsx`; the `<section>` itself is now just
  `width: 100%` + `background: #fff`. Moved each section's responsive
  padding overrides onto the matching `-inner` selector too. Verified at
  1920px — all four sections now measure the same full viewport width.

## 2026-08-25 — Categories/Popular backgrounds white; Textures width matched to other sections; product-card gap investigated (no bug)

- `.demo-categories` and `.demo-popular` backgrounds set to explicit `#fff`
  (direct request), same pattern as the earlier `.demo-process` /
  `.demo-textures` change.
- `.demo-textures` had `padding: 40px 99px 80px` — 99px side padding vs.
  every sibling section's 40px — so its content was visibly narrower than
  Categories/Popular/Process even though all three share
  `max-width: 1400px`. Changed to `padding: 40px 40px 80px` to match.
- Investigated a "gap between rating and price looks too big, should match
  Figma node 7:1665" report. Figma's own spec for that card
  (`get_design_context` on `7:1665`) is a `gap-[16px]` outer stack; measured
  the live `.pcard-body`'s computed gap at `16px` exactly — already an
  exact match, confirmed by comparing a full, unscaled screenshot of the
  "Most popular" grid (the report screenshot was a tight, scaled crop of
  just the rating/price lines, which reads as "too much space" out of
  context). **No CSS change made** — shrinking the gap further would have
  been a deviation from the cited Figma spec, not a fix.

## 2026-08-25 — `.pgrid` mobile columns were unequal (missing `min-width: 0` on grid items)

- On mobile, the "Most popular" 2-column `.pgrid` was rendering columns
  ~216px / ~105px instead of equal ~160.5px each (confirmed via
  `getComputedStyle(...).gridTemplateColumns`). Root cause: CSS Grid's
  default `min-width: auto` on grid items lets a track's content-based
  minimum win over `1fr`'s equal-share intent — one column's `.pcard` had
  wider min-content (a `.pcard-bottom-row` with an unbreakable price string
  - 6 swatch dots side by side) than the other, so `repeat(2, 1fr)` stopped
    being equal. This is the classic "1fr isn't always equal" CSS Grid trap;
    fix is `min-width: 0` on the grid item. Added it to `.pcard`.
    Fixing the width alone surfaced a second issue: the freed-up-but-still-
    too-narrow `.pcard-bottom-row` (price + swatches) was overflowing
    horizontally into the next column since `justify-content: space-between`
    doesn't wrap by default. Added `flex-wrap: wrap` to `.pcard-bottom-row`
    and `min-width: 0` to `.pcard-price-row` so swatches drop to their own
    line on narrow cards instead of overlapping the neighboring card.
    Verified at the `mobile` (375px) preset — equal columns, no overlap.

## 2026-08-25 — Craftsmanship + Textures sections switched to white; category arrow now hover-only

- `.demo-process` (Craftsmanship section) and `.demo-textures` ("Our
  Textures") backgrounds changed from dark (`#443c35`) / transparent to
  white, on direct request. For `.demo-process` this cascaded further than
  a flat color swap: its heading, subtext, and `.demo-btn-outline-light`
  were all styled for a dark backdrop (light/white text and borders) — so
  those flipped to `#352f2a` / `#61482e` too, scoped to `.demo-process`
  only (`.demo-btn-outline-light` is shared with `FeaturedPicks`, left
  untouched there). The individual step cards (`.demo-process-card`) keep
  their own dark brown background — same "dark card on light section"
  pattern already used for testimonial review cards.
  **Note:** `.demo-textures` still carries `max-width: 1400px; margin: 0
auto` on the section element itself, so its white background is a
  centered box, not full-bleed — on viewports wider than ~1600px you'll
  see the page's cream background at the edges. `.demo-process` is
  `width: 100%` so it's genuinely edge-to-edge. Restructuring `.demo-textures`
  to match would need the max-width moved onto an inner wrapper — not done
  here since it wasn't asked for and didn't visibly matter at the
  viewport width being tested.
- `.demo-cat-arrow` (the arrow badge on "Our Categories" cards) was always
  visible — inconsistent with `.demo-tex-arrow` on the Textures cards,
  which already only appears on hover (`opacity: 0` → `1`, with a
  `@media (hover: none)` fallback so it stays visible on touch). Brought
  `.demo-cat-arrow` in line with that same pattern.

## 2026-08-25 — product card row alignment; testimonials switched to light section

- `ProductItem`: the `.pcard-rating` row was only rendered when a product
  had review data, so cards without reviews (e.g. "Oak Mantle Beam",
  "Mantle Beam") sat shorter than their row-mates and their price lines
  didn't align — visible once the "Most popular" grid had a real mix of
  reviewed/unreviewed products. Now always renders the `.pcard-rating`
  container (with an `is-empty` / `visibility: hidden` state when there's
  no data) so it reserves the same height either way and every card's
  price sits on the same baseline within a row.
- `TestimonialsMarquee`'s section (`.demo-testimonials`) changed from a
  dark background (`#2d231a`) to the page's light surface (`#F3EFEA`), on
  direct request — heading and rating-row text switched from white to
  `#352f2a` to stay legible; the review cards were already white with a
  border so they're unaffected. **Note:** this makes 3 consecutive light
  sections on the homepage (Categories → Popular → Testimonials) before the
  next dark one (Craftsmanship). [[../CLAUDE.md|CLAUDE.md]]'s "never two
  consecutive dark sections" rule is still satisfied (it doesn't forbid
  consecutive light ones), but it's a deviation from the alternating-rhythm
  _intent_ — flagging here since it was a direct styling request, not a
  Figma-audit finding.

## 2026-08-25 — fixed invisible "filled" star/heart icons; light-section h2 color pass

- Root cause of "missing stars" (Figma node `7:873`, hero rating, product
  card ratings, testimonial stars): `@tabler/icons-webfont` (the CDN icon
  font loaded in `root.tsx`) only ships **outline** glyphs — `ti-star-filled`
  and `ti-heart-filled` were being used across `HeroCarousel`,
  `TestimonialsMarquee`, and `ProductItem`, but those classes resolve to no
  glyph at all in this package (confirmed: 0 `-filled` rules in the shipped
  CSS). Same bug hit `ti-point-filled` in `ValueMarquee` (`/landing-oak`).
  Added `app/components/Icons.tsx` — small solid-fill SVG `StarFilledIcon` /
  `HeartFilledIcon` — and swapped all 4 broken `ti-*-filled` spots to use
  them; swapped the `ValueMarquee` separator dot to a plain CSS-styled
  `<span>` instead. Updated the CSS that used to size these via
  `i { font-size }` to size the new `svg` elements via explicit
  `width`/`height` instead (font-size doesn't size an inline SVG).
- Investigated the flat-color (no-photo) swatch dots on the "Oak Mantle
  Beam" card ("Light Grey Oil", "White Oil"): confirmed via the Admin API
  that those 2 of 6 finish option values genuinely have no swatch photo
  uploaded in Shopify — the other 4 do. Figma's mockup shows photos for all
  6, but they're unverified placeholder images, not confirmed photos of
  this store's actual finish. **Decision (user-confirmed): keep the flat
  color swatch for these two** rather than substitute an unverified photo —
  `ProductItem`'s existing color-fallback behavior was already correct, no
  code change needed.
- h2 color pass on the homepage's light-background sections: `.demo-popular-heading`
  and `.demo-textures-head h2` were `#61482e` (warm brown) — changed to
  `#352f2a` to match `.demo-categories-head h2` (fixed earlier this session).
  Left `.demo-testimonials-head h2`, `.demo-process-head h2`, and
  `.demo-contact-heading h2` untouched — they sit on dark section
  backgrounds and are white/cream by design; switching them to `#352f2a`
  would make them unreadable.

## 2026-08-25 — Our Textures now uses real texture close-up photography

- `TexturesGrid` was reusing each collection's live Shopify product photo
  (the same image `CategoriesGrid` shows) as a stand-in, noted at the time
  as "no dedicated texture photography exists". It does — `public/demo/`
  already has one wood-grain close-up per category (`texture-mantel-beams.jpg`,
  `texture-shelves.jpg`, `texture-door-stops.jpg`, `texture-cube-blocks.jpg`,
  `texture-surround-mantels.jpg`, `texture-coat-racks.jpg`), matching
  Figma's "Our Textures" node (`7:1489`) exactly — they just weren't wired
  up. Added a handle → texture-image lookup in `TexturesGrid.tsx`, keyed
  off `Category.to`, falling back to the collection photo only if a handle
  has no dedicated texture crop. Also rendered `.demo-tex-count` (existed
  in CSS, unused) alongside each title, matching Figma.

## 2026-08-25 — categories expanded to 6, product card rebuilt from Figma

- Figma's "Our Categories" section (node `7:908`) shows 6 categories, but
  the live Shopify store only had 4 collections — "Surround Mantels" and
  "Cube blocks" didn't exist, even though matching active products already
  existed (`Oak Fireplace Surround`, `Solid Oak Block`) and category/texture
  image assets for them were already sitting unused in `public/demo/`.
  Confirmed with the user before touching live store data, then:
  - Created `Solid Oak Fireplace Surrounds` (handle
    `solid-oak-fireplace-surrounds`) and `Solid Oak Cube Blocks` (handle
    `solid-oak-cube-blocks`) as manual collections via the Shopify Admin
    API, each seeded with its one matching active product, and published
    both to the **Wood Headless** sales channel (publication id
    `342742139222` — see [[../CLAUDE.md|CLAUDE.md]] Storefront access) so
    they're queryable from the Storefront API.
  - `_index.tsx`: added both to `HERO_SHOWCASE_QUERY` (aliases
    `surroundMantels` / `cubeBlocks`) and to `buildHeroSlides()` /
    `buildCategories()`, in Figma's order (Mantel beams, Coat racks, Door
    stops, Surround Mantels, Cube blocks, Shelves). `.demo-cat-grid` was
    already a 6-column grid — no CSS change needed there.
  - Wired up real per-category product counts: bumped the
    `HeroShowcaseCollection` fragment's `products(first: 1)` to
    `products(first: 250) { nodes { id } }` and pass `.length` as
    `Category.count`; `CategoriesGrid` now renders it into the
    `.demo-cat-count` class (existed in CSS, unused until now — see prior
    entry's list of things left undone this way).
  - Ran `npm run codegen` to regenerate `storefrontapi.generated.d.ts` for
    the new query fields.

- Rebuilt `ProductItem.tsx` to match Figma's product card (node `7:1660`):
  left-aligned title, a real per-product star rating + review count (parsed
  client-side from the `reviews.product_reviews` metafield JSON — already
  fetched everywhere but never parsed/rendered anywhere), a save/favourite
  heart button (local `useState` toggle, not persisted — no wishlist
  backend exists), and a price + variant-swatch row (reads
  `options[].optionValues[].swatch`, already fetched, never rendered).
  `.pcard` in `app.css` was rebuilt to match: left-aligned body instead of
  centered, 1:1 image radius 24px, new `.pheart` / `.pcard-rating` /
  `.pcard-swatches` classes (the `.pheart` name matches what
  [[../CLAUDE.md|CLAUDE.md]]'s Components section already documented but
  never had CSS for). This is the shared card — the visual change applies
  everywhere `ProductItem` is used (homepage, collections, PDP
  recommendations), not just the homepage.

## 2026-08-25 — hero + header brought in line with Figma

- The homepage hero (`_index.tsx` → `HeroCarousel`) was always showing a
  dynamic per-collection slide first (product close-up image, product-name
  headline, "Shop {Collection}" CTA) — the on-brand slide defined in
  `HeroCarousel`'s `FALLBACK_SLIDES` (and the matching `/demo/hero-1.png`
  lifestyle photo, which was sitting on disk unused) only appeared when no
  Shopify data loaded, so in practice it never rendered. Added a
  `BRAND_HERO_SLIDE` constant in `_index.tsx` and prepended it to
  `buildHeroSlides()`'s output — the branded "Timeless Oak. Made for Your
  Home." slide is now always slide 1, with the real per-collection slides
  following it in the carousel.
- `Header.tsx`: removed `/` from `HERO_OVERLAY_ROUTES`. The homepage header
  was `position: fixed` and transparent-over-hero (`.header--overlay`,
  originally built for `/landing-oak`) — Figma shows a normal solid header
  sitting above the hero, not floating over it. Homepage header is now a
  regular static/sticky solid block; `/landing-oak` keeps the overlay
  behavior unchanged.

## 2026-08-25 — homepage audited against Figma, missing sections wired up

- Audited the homepage (`app/routes/_index.tsx`) against the Figma landing
  page design (`ZF9zGJmPThAcYFSGZtVsWd`, node `6:21`). Found that several
  sections already had complete CSS in `app/styles/demo.css` /
  `app/styles/app.css` from a prior pass, but were never rendered by any
  component — a "styled but orphaned" gap, not a design mismatch.
- Added `AnnouncementBar.tsx` (new) — top strip above the header with a
  tagline and real contact info (`lib/site.ts`), styled via new
  `.announcement-bar*` rules in `app.css`.
- Wired up the hero rating line (`.demo-hero-rating` already existed,
  unused) — `HeroCarousel` now takes an optional `rating` prop; `_index.tsx`
  computes it from `HOMEPAGE_REVIEWS` (avg 4.9, 17 reviews — real curated
  Etsy reviews, see `lib/reviews.ts`). No fabricated stats.
- Added `TexturesGrid.tsx` (new) — renders the already-complete
  `.demo-textures` / `.demo-tex-*` CSS, reusing the same category data as
  `CategoriesGrid` (no separate texture photography exists yet).
- `TestimonialsMarquee`: swapped heading order to rating-row-then-heading
  and re-centered `.demo-testimonials-head` (was a left/right split) to
  match the Figma stacked-center layout; heading copy aligned to "What our
  customers say".
- `ContactBanner`: added a second footer column ("Workshop" —
  `WORKSHOP_LOCATION` / `WORKSHOP_VISIT_NOTE` from `lib/site.ts`) using the
  pre-existing but unused `.demo-contact-col` / `.demo-contact-address`
  classes, matching Figma's two-column footer.
- Deliberately did **not** add: fake discount codes, an Etsy shop URL, a
  street address, or per-category product counts (`.demo-cat-count` /
  `.demo-tex-count` CSS exists but no real count data is fetched) — all
  present in the Figma mock but not backed by real data in this repo.

## 2026-08-25 — vault initialised

- Project brain scaffolded from the shared `.project-brain` template: vault,
  root shims (`AGENTS.md` / `CLAUDE.md` / `.cursorrules`), and the three Claude
  Code hooks that keep this vault in sync.
- 2026-11-24: architecture incremental sync b573b04 → e74bed1 (copy-only changes in site.ts/Footer.tsx; refreshed site.ts line refs in codebase-map).
