---
tags: [meta, decision]
updated: 2026-12-04
---

# Decisions Log (ADRs)

Architecture Decision Records. Each entry captures a choice, its context, and its
consequences. Use [[templates/adr-note]] for new entries. Newest first.

---

## ADR-0029 — Own Meta pixel on the storefront; checkout stays with Shopify's app pixel (2026-12-05)

**Context.** The client asked for Shopify customer events (Facebook & Instagram
pixel) to fire on the Hydrogen pages. Shopify's app pixels run only on
Shopify-hosted surfaces; here that is checkout (pixel `581214377642215`).

**Decision.** `MetaPixel` subscribes to Hydrogen analytics events and uses the
same pixel ID and content shape (numeric product ID, `product_group`) as the
app. It loads only after marketing + sale-of-data consent. It does not send
`InitiateCheckout` or `Purchase`, so checkout events are not duplicated.

**Consequences.** Storefront events are browser-only: no Conversions API copy,
so ad blockers hide them. Disabled until `PUBLIC_META_PIXEL_ID` is set.

## ADR-0028 — Site top bar reads a new Storefront-public `announcement_bar` metaobject, not the Admin-only `page_content` pattern (2026-12-04)

**Context.** The client asked for a thin, admin-controllable (on/off, text,
link) promo bar above the header, on every page. Two Admin-editable-content
conventions already exist in this codebase: `home_page` (singleton
metaobject, Storefront-public, typed fields, code-side fallbacks) and
`page_content` (Admin-API-only, draft/publish workflow, used by the inline
edit toolbar). The new bar needed neither drafts nor the toolbar's
preview/publish UI — just a flat on/off/text/link control a merchant flips
directly in Admin.

**Decision.** New singleton metaobject `announcement_bar` (handle `main`),
modelled on `home_page`: `enabled` (boolean), `message`
(single_line_text_field), `link` (url), with `access.storefront = PUBLIC_READ`
so `app/root.tsx`'s loader reads it straight off the Storefront API alongside
`HEADER_QUERY`, no Admin API round trip per request. `admin` access was left
unset — Shopify rejects an explicit `admin` access override on a type that
isn't `$app:`-reserved (`ADMIN_ACCESS_INPUT_NOT_ALLOWED`), same as every
other custom-app-owned type in this store. See [[announcement-bar]].

**Consequences.** The bar has no draft/preview step: an Admin edit is live on
the next uncached Storefront request (`CacheShort`), which is the whole
point — simpler than `page_content` for a single global on/off switch, but
unlike the inline toolbar there's no "preview before publish". Default seeded
`enabled: false`, so the feature ships dark until the client turns it on in
Admin → Content → Metaobjects. Verified end-to-end with a direct Storefront
API call (enabled → read back with message + link → reset to disabled)
rather than a logged-in `shopify hydrogen dev` preview — this machine's
Shopify CLI partner session had expired and re-authenticating is the client's
own Shopify account action, not something to do unprompted.

---

---

## ADR-0027 — Guides are written as local Markdown and published to Shopify by hand; no safety numbers in how-to copy (2026-11-01)

**Context.** The blog is Shopify's own (blog `news`); there is no code route per post. Writing to Shopify Admin is a production write, and fixing guides touch safety (stove clearances, wall fixings) where an invented figure could cause harm or breach the ADR-0020 rule that claims must match what we can support.

**Decision.** New articles live as Markdown plus front matter in `content/blog/`, are mirrored as seo-audits drafts, and are pasted into Shopify Admin by the merchant. How-to guides give no clearance distances, load ratings or lead times: they point to the appliance manual, the installer and the fixing instructions, and only repeat facts that appear on the live product pages (pre-drilled holes, concealed fixings suitable for solid walls, 4cm thickness, six oil colours).

**Consequences.** `llms.txt` links to a guide only once it is published. The existing shelves post still says "five to ten working days for dispatch", which conflicts with the sitewide "up to 5 days"; fix it in Shopify Admin.

---

## PDP shows no preselected option; price reads "From" until all picked (2026-10-27)

> **Superseded 2026-10-29** by ADR-0021: Merchant Center needs the page, button and JSON-LD to show one price, so the PDP now opens on the cheapest available variant.

**Decision.** Hydrogen still resolves the first available variant (price/stock
work), but `ProductForm` only _displays_ an option as selected once the shopper
picks it or the URL names it. Until then the PDP price is `priceRange.minVariantPrice`
prefixed "From", matching the product card — until any option is picked, then the
selected variant's real price.

**Consequences.** Order now is blocked (scroll + pulse) until every multi-value
option is picked. The "none chosen" flag is lifted to the route via `onNoneChosenChange`;
its initial value is computed identically on server and client to avoid a flash.

---

## ADR-0020 — On-site claims must match the written policies (Merchant Center)

**Context.** Google's manual Misrepresentation review flags stores whose
advertised terms differ from their policies. Ours said "30-day returns" and
"delivery in days" while the policies excluded custom orders and quoted 3-day
processing.

**Decision.** Storefront copy may only state what the policies and product data
support; unverifiable stats are not published. Delivery wording is fixed to
"made to order, 5–10 working days, free UK delivery".

**Consequences.** Change policy text and site copy together. The returns badge is
gone until the owner confirms the real returns rules.

---

## ADR-0019 — Stock caps come from `quantityAvailable`, enforced in the UI and by Shopify

**Context:** shoppers could set 100 on a product with 2 in stock.
**Decision:** query `quantityAvailable`/`currentlyNotInStock` on PDP variants and
cart lines; disable `+` at the cap. Untracked or oversell-allowed variants are
uncapped. Shopify's cart API remains the final authority (it rejects/clamps
over-stock lines), so the UI cap is a convenience, not the only guard.
**Consequence:** the Storefront token needs the product-inventory scope.

## ADR-0018 — Listing variants canonicalise to the clean listing URL

- **Status:** Accepted
- **Date:** 2026-10-15

**Context.** The first OpenSEO audit (2026-10-15, 85 pages) counted 58
duplicate titles and 42 duplicate-content pages, nearly all of them filter,
sort and pagination variants of the same collection
(`?filter={"available":true}`, `?cursor=…&direction=…`). Collection pages had
no canonical, and the PDP canonical rendered as an ignored `<meta>` tag.

**Decision.** Every indexable route emits an absolute, path-only
`<link rel="canonical">` through `seoMeta()` (`app/lib/seo.ts`). Variants are
left crawlable and not `noindex`ed, so links on them still pass equity, but
each one names the clean listing as the page to index.

**Consequences.** Search engines fold the variants into one URL per listing.
Pagination pages also canonicalise to page 1. That is acceptable here because
the grid uses Hydrogen's load-more pagination and every product is reachable
from the sitemap. Revisit if a collection grows past a few pages.

## ADR-0017 — Checkout links redirect to the myshopify domain until a checkout subdomain exists

- **Status:** Accepted (interim)
- **Date:** 2026-10-13

**Context.** `cart.checkoutUrl` comes back as
`https://craftwoodfurniture.co.uk/cart/c/<token>?key=…`. That domain targets
the Hydrogen storefront, which has no checkout, so every checkout 404'd in
production. Settings → Domains has no subdomain pointed at the Online Store,
and the shop's primary Online Store domain is still `wood-123252.myshopify.com`.
The same path on the myshopify domain opens the real checkout.

**Decision.** `app/routes/cart.c.$.tsx` 302s `/cart/c/*` (path + query
intact) to `SHOPIFY_ADMIN_SHOP_DOMAIN || PUBLIC_STORE_DOMAIN`, and 404s rather
than loop if that resolves to the request's own host.

**Consequences.** Checkout works, but on the `myshopify.com` address, so
storefront cookies (consent, analytics `_shopify_y`/`_shopify_s`) don't carry
over. **The proper fix** (Shopify's documented Hydrogen setup): add
`checkout.craftwoodfurniture.co.uk` in DNS (CNAME → `shops.myshopify.com`),
connect it in Settings → Domains with target **Online Store**, and set it as
the Online Store's primary domain. Checkout URLs are then built on that
subdomain and this route goes unused, but it's harmless to keep.

## ADR-0016 — PDP trust copy joins the edit toolbar under one shared `product` slug

- **Status:** Accepted
- **Date:** 2026-10-13

**Context.** [[#ADR-0014]] left product pages out of the toolbar because their
copy is catalog data. But the PDP's assurance tiles and guarantee strip
("Crafted Solid Oak", "Free UK delivery", "30-day returns", …) are
hand-written and identical on every product, and the client asked to edit them.

**Decision.** Every PDP shares one `page_content` entry, slug `product`
(`PRODUCT_SLUG`), so an edit applies to all products at once. Only the trust
copy is editable (`product.assure.{1-3}.title`, `product.assure.{0-3}.detail`,
`product.guarantee.{0-2}`). Titles, descriptions and prices stay catalog data.
Tile 0's title (lead time) is **not** an override — it stays on the
per-product/shop `custom.lead_time` metafield so per-product lead times keep working.

**Consequences.** One extra cached Admin read per PDP load (fetched in parallel
with the product query). No per-product copy overrides — that would need a
slug per handle.

## ADR-0015 — Category order is merchant-set via a collection `custom.sort_order` metafield

**Date:** 2026-10-12 · **Status:** accepted

**Context.** The client asked to move categories up/down. The homepage grid
followed a coded `HOMEPAGE_CATEGORY_ORDER`, the shop sidebar followed Shopify's
`sortKey: TITLE` (alphabetical), and the Categories page followed Shopify's
default — three different orders, none editable without a deploy. The
Storefront API has no merchant-controlled sort for the `collections` field.

**Decision.** One comparator, `compareCategories` (`lib/site.ts`), used by every
category list. It sorts by the collection metafield `custom.sort_order`
(integer, lowest first, unset last), then by `HOMEPAGE_CATEGORY_ORDER` as the
fallback. Each category query selects `sortOrder: metafield(namespace:
"custom", key: "sort_order")`.

**Consequences.** The merchant reorders categories in Shopify Admin →
Collections → (collection) → Metafields → Sort order. The metafield definition
(created 2026-10-12 via the Admin API) has `access.storefront = PUBLIC_READ`;
without that every value reads `null` and the coded fallback applies. Note the
header "By category" dropdown follows the **main menu's** item order instead,
which is reordered in Online Store → Navigation. The sidebar now follows the same order as the homepage
instead of alphabetical.

---

## ADR-0014 — Edit toolbar rolled out to every content page, not just the homepage

- **Status:** Accepted
- **Date:** 2026-09-10

**Context.** The inline copy-editing toolbar ([[../frontend/edit-toolbar]])
only ever ran on `_index.tsx`. Every other page — About, Contact, the
Categories index, All Products, Favourites, and `landing-oak` — either had no
`EditableText` calls at all, or (for `landing-oak`, which reuses
`HeroCarousel`/`CraftmanshipProcess`) had them silently degrade to plain text
for lack of an `EditToolbarProvider` ancestor. The client asked for the same
edit-in-place capability everywhere there is real marketing copy.

**Decision.** Wire the existing, already-generic mechanism onto six more
routes rather than build anything new: `pageContent.server.ts`,
`EditToolbarProvider`, and `EditableText` take a `slug` and otherwise know
nothing about which page they're on — `loadPageContentState` in a route's
loader plus wrapping the page in `<EditToolbarProvider slug={...}>` is the
entire integration cost per page, confirmed against the actual code before
writing anything (see [[../frontend/edit-toolbar]] for the resulting slug/id
table). Added six slug constants to the client-safe `pageContent.ts`
(`ABOUT_SLUG`, `CONTACT_SLUG`, `COLLECTIONS_INDEX_SLUG`,
`COLLECTIONS_ALL_SLUG`, `FAVOURITES_SLUG`, `LANDING_OAK_SLUG`), each its own
independent `page_content` metaobject entry — Shopify's handle-based
`metaobjectUpsert` auto-creates the entry on first edit, so this needed zero
Admin-side setup beyond what already existed for the homepage.

**Scope, decided with the client up front** (asked via two direct questions
rather than assumed): product/collection/search pages stay out, since their
copy is live Shopify catalog data (titles, descriptions, prices), not
hand-authored marketing copy — there is nothing to override. Policy pages
(`policies.*.tsx`) stay out too, on the client's own call: they render
Shopify's Shop Policy text, edited in Admin → Settings → Policies, and legal
copy shouldn't be casually rewritten from a floating toolbar. Everything else
with real hand-written copy went in, including `landing-oak` and its six
exclusive components (`ProductCarousel`, `FeaturedPicks`, `OakBenefits`,
`ValueMarquee`, `CraftStats`, `FaqAccordion`), none of which had ever carried
an `EditableText` call before this.

**Consequences / things worth knowing:**

- A heading that used an inline `<em>` for a stressed word (About's
  "Cotswolds", Contact's "room in mind", Categories' "Categories") lost that
  emphasis — `EditableText`'s `children` prop is a plain `string`
  (contentEditable can't safely round-trip arbitrary nested markup), so those
  headings are now flat text. This mirrors the homepage's own convention: a
  multi-line hero heading is already split into one `EditableText` per line
  (`hero.n.heading.i`) rather than carrying inline markup, for the same
  reason.
- `ValueMarquee`'s track duplicates its four value props back-to-back for a
  seamless CSS scroll loop. Both copies of each prop share **one** field id
  (`values.{i % 4}`) rather than getting independent ids per rendered `<span>`
  — otherwise editing the first copy would visibly desync from the second
  mid-scroll.
- Verified live against a running dev server (with the site-password gate
  unlocked) rather than trusting the read-through: fetched all six new routes
  plus the homepage, grepped for the `edit-toolbar` wrapper element (present
  on every one) and spot-checked rendered copy text, and confirmed the dev
  server log carried none of the "server-only module referenced by client"
  errors the mechanism is known to be able to trigger (see
  [[../frontend/edit-toolbar]]'s own warning about `.server` imports reaching
  a component).

---

## ADR-0013 — Per-product slider/dropdown choice lives in a merchant-editable metafield, not just code

- **Status:** Accepted
- **Date:** 2026-09-10

**Context.** Which non-swatch PDP variant option renders as the length
slider vs. a dropdown was a coded allowlist (`SLIDER_OPTION_NAMES` in
`app/lib/productOptionDisplay.ts`, see [[changelog]] earlier 2026-09-10
entry). That fixed the immediate bug (compound dimension options wrongly
sliding) but still required a code change + deploy for the merchant to
change which option slides on a given product — not workable for someone
without dev access.

**Decision.** Added `custom.slider_options` — a `list.single_line_text_field`
product metafield definition, created via
`scripts/setup-slider-options-metafield.mjs` (Admin GraphQL
`metafieldDefinitionCreate`). It shows up as "PDP Slider Options" directly on
every product's edit page in Shopify Admin. `products.$handle.tsx` reads it
(`sliderOptions` alias on the `Product` fragment) and passes it to
`ProductForm` as `sliderOptionOverrides`; `isSliderOption()` uses it in place
of `SLIDER_OPTION_NAMES` whenever the merchant has set it (exact,
case-insensitive name match against the product's own option names), falling
back to the coded default when blank. No app, no deploy, no code change
needed to flip a given product's slider option going forward.

**Gotcha — this store's plan rejects an explicit `access` value on
`metafieldDefinitionCreate`.** Passing any `access: {admin: ..., storefront:
...}` combination (including the "correct" `MERCHANT_READ_WRITE` +
`PUBLIC_READ` pair) fails with `"Setting this access control is not
permitted. It must be one of [\"public_read_write\"]"` — a plan-level
restriction on this shop, not an invalid mutation. The definition must be
created with **no** `access` field (defaults to `admin:
PUBLIC_READ_WRITE, storefront: NONE`), then a **separate**
`metafieldDefinitionUpdate` call grants `access: {storefront: PUBLIC_READ}` —
that combination _is_ accepted post-creation. Storefront read is required:
without it, the Storefront API token used by this Hydrogen build can't see
the value at all, and `sliderOptions` silently stays `null` for every
product. The setup script does both calls, in that order, and is safe to
re-run (`TAKEN` on create, no-op on the access update once already granted).

**Verified live** against `wood-123252.myshopify.com`: set
`custom.slider_options` to `["Mantle Beam (Front Side x Top side x
Lenght)"]` on the fireplace-surround product, confirmed via the running dev
server that only that option rendered `.product-opt-progress` (slider) while
"Upstand" stayed `.product-opt-select` (dropdown), then deleted the test
value to restore the coded default for that product.

---

## ADR-0012 — Colour/swatch option linking must be done in Shopify Admin UI, not the Admin GraphQL API

- **Status:** Accepted (process constraint, not a code decision)
- **Date:** 2026-09-04

**Context.** `ProductForm` already renders real swatches (`swatch.color` /
`swatch.image`) whenever the Storefront API returns them — no code change is
needed to "turn on" swatches for an option, only merchant-side option linking
(see [[changelog]] 2026-09-02 Oil Colour entry). Attempting this for the
Solid Oak Block "Colour" option via the Admin GraphQL API
(`metafieldDefinitionCreate` + `productOptionUpdate` with `linkedMetafield`/
`linkedMetafieldValue`) succeeded with no `userErrors`, correctly linked the
option, and preserved the original value names — but `ProductOptionValue.swatch`
still resolved to `null` on the Storefront API afterwards, for this option
_and_ for the pre-existing (already "working" per the earlier changelog entry)
Oil Colour option. Re-linking to Shopify's standard `shopify.color-pattern`
metafield (the one the Admin UI's own picker uses) was outright rejected
(`INVALID_METAFIELD_VALUE_FOR_LINKED_OPTION`).

**Decision.** Treat "make an option show swatches" as an **Admin UI task**,
not something to automate via the Admin GraphQL API. Whatever the Admin UI's
"Add options like size or color" flow does beyond `productOptionUpdate` +
`metafieldDefinitionCreate` isn't exposed by the API, and API-side linking can
silently produce a linked-but-non-rendering state. Metaobject entries
(`shopify--color-pattern`) can still be created via API to save the merchant
data-entry work (hex colours + images) — only the final option-to-field link
should be done by hand in Admin.

**Consequence.** Any future "colour/size swatch not showing" request should
route straight to: (1) confirm `ProductForm`'s `hasSwatches`/rendering logic
is fine (it is — this is a data problem, not a code problem), then (2) ask the
merchant to complete/re-confirm the option link in Shopify Admin rather than
trying to script it end-to-end.

> [!note] Later same-day update — the real-photo route was abandoned too
> A follow-up did successfully bypass `ProductOptionValue.swatch` entirely by
> reading the real photographed finish images straight off the product's
> `custom.oil_colour`/`custom.colour` metafields via `references { nodes {
... on Metaobject { field(key: ...) } } }` — this genuinely worked (verified
> real photos for Clear/Old Oak/Dark/Grey). It was reverted anyway on user
> feedback ("wrong images") in favour of a **static local fallback**:
> `getSwatchTexture()` in `~/lib/swatches.ts` reassigns the six
> `public/demo/texture-*.jpg` crops (already used by `TexturesGrid`) to the
> six named finishes by visual tone, with no live Shopify data involved. See
> [[changelog]] 2026-09-04 "PDP colour swatches get a static texture-photo
> fallback" for the full before/after.

---

## ADR-0011 — Add-on groups are Shopify data, not code

- **Status:** Accepted
- **Date:** 2026-09-02

**Context.** "Working type" and "Height allowance" were hardcoded in an
`UPSELL_GROUPS` array, and products opted in via `custom.addon_groups`, a
free-text list of ids (`workingType`, `heightAllowance`). Three problems for a
merchant handover: a new add-on type needed a developer and a deploy; a typo in
the id silently dropped the group with no feedback; and an unset metafield meant
_all_ groups, so any new group appeared on every product at once. A new
surcharge product also leaked into listings until its handle was added to a
hardcoded `HIDDEN_PRODUCT_HANDLES` array.

**Decision.** Make the surcharge product itself the definition of the add-on.
An add-on product carries `custom.addon_label` and `custom.addon_free_option`
and is tagged `addon`; catalog products opt in through `custom.addon_products`,
a **list of product references** — a picker in Admin, not typed ids. Hiding
moved from a handle array to the `addon` tag, so new add-ons are hidden the
moment they are tagged.

Two consequences fell out for free: the references expand inside the existing
PDP query, **removing a whole Storefront round trip** (`UPSELL_SURCHARGES_QUERY`
is gone), and group ids are now product gids, stable across renames.

Opt-in replaces opt-out: unset now means _no_ add-ons. All 11 catalog products
were backfilled with both add-ons so the storefront was unchanged at cutover.

Rejected: keeping code-defined groups and just adding `choices` validation to
the text metafield. It fixes typos and nothing else — a new add-on type would
still need a developer, which is the actual handover problem.

**Consequences.** The client owns the whole lifecycle. The cost is that every
product-listing query must now select `tags`, or add-on products leak into it —
noted in [[../frontend/product-addons]]. `custom.addon_groups` was left in place
rather than deleted, so the change is reversible; it can be removed in Admin
once this has been live a while.

---

## ADR-0010 — Inline copy editing stores in Shopify, and loads in the route loader

- **Status:** Accepted
- **Date:** 2026-09-01

**Context.** The landing page needed an on-site editor so copy can be changed
without a deploy or a trip into Admin. The `edittoolbar` kit
(`~/Desktop/projects/edittoolbar`) ships two adapters: Next.js + Supabase, and
Hydrogen + Shopify Metaobjects.

**Decision.** Take the Hydrogen adapter — content in a `page_content`
metaobject via the Admin API, "admin" = a Customer Account email allowlist — so
the storefront needs no second database and no second login. Two deliberate
deviations from the kit:

1. **State comes from the route loader, not a client-side fetch.** The kit
   fetches `/api/page-content` after mount, which means every visitor makes an
   extra request and every visitor sees a flash. Here `loadPageContentState()`
   runs in `_index`'s loader, shoppers' reads go through `CacheShort()`, and the
   API route is admin-only — it exists for mutations and the post-publish
   refetch. Admins bypass the cache, so a Publish lands on the next load.
2. **Project CSS classes, not the kit's Tailwind utility dumps.** `.edit-toolbar-*`
   and `.confirm-dialog-*` live in `app.css` on brand tokens, per the repo's UI
   rules.

`EditableText` also takes the _resolved_ value as `children` rather than a
literal default, which is what layers this cleanly on top of the existing
`home_page` metaobject ([[../frontend/homepage-content|homepage-content]])
instead of competing with it.

**Consequences.** Unpublish is not implemented (the kit ships it as a
`console.warn`; shipping dead UI is worse than omitting it). The Admin token
bypasses Shopify's own visibility rules, so `isAdminCustomer` is the only thing
standing between a stranger and unpublished copy — any future route touching
this metaobject has to repeat that check. And a published field stops tracking
`home_page` for that field until its override is cleared.

---

## ADR-0010 — The homepage review _count_ is a signed-off constant; only the average is derived

**Context.** `aggregateRatings()` reads every product's
`reviews.product_reviews` metafield and produced both halves of the homepage
headline — `4.9 · 166 reviews` in the testimonials head and `4.9 (166) reviews
from Etsy customers` in the hero badge. 166 is the number of reviews that were
_synced onto products_, not the shop's lifetime Etsy total (~1.4k). The badge
says "from Etsy customers", so 166 reads as an understatement of the shop's
whole trading history, not as a catalogue statistic.

**Decision.** Split the two halves of the summary. The **average** stays
derived from the metafield — it is a real, checkable number and must keep
matching the per-product stars on the cards and the PDP. The **count** comes
from `STORE_REVIEW_COUNT` in `lib/site.ts` (1400), applied once in `_index.tsx`'s
loader so the hero badge and the testimonials heading can never disagree.
`formatReviewCount()` in `reviewStats.ts` renders it compactly — `1.4k`, with a
round thousand dropping the `.0`.

**Consequences.** Per-product ratings, the PDP and the review cards are
untouched: only the homepage headline count changed. The constant is a claim
about the business, not about data the storefront holds, so it needs re-signing
by the shop when it moves — that is why it sits in `site.ts` beside the other
merchant-signed copy rather than being inferred anywhere. `aggregateRatings()`
still returns the real count; `_index.tsx` overrides it, and a catalogue with no
reviews at all still renders no badge rather than a bare 1.4k.

---

## ADR-0009 — Buyer country lives in the session, not the URL

- **Status:** Accepted
- **Date:** 2026-09-01

**Context.** The header needed a currency switcher. On Shopify, currency is not
selectable on its own — it follows the buyer's country through the Storefront
API's `@inContext` directive. Hydrogen's own docs offer two routes: encode the
locale in a URL path prefix (`/en-gb/...`, the `($locale)` route pattern), or
persist the choice server-side.

**Decision.** The chosen country is stored in the session under
`countryCode` (`lib/localization.ts`), read back in `lib/context.ts` when the
Storefront client is built, and mirrored onto the cart's buyer identity by
`routes/localization.tsx` so checkout settles in the currency the shopper was
quoted. No URL prefix, no `($locale)` route.

**Consequences.** Every existing route keeps its path — a locale prefix would
have meant re-nesting the entire `app/routes/` tree and rewriting every internal
`<Link to>`. The cost is that a locale is not shareable or crawlable by URL:
SEO bots and cold visitors always get the default (`GB`). That is the right
trade while the shop sells into one market; if it ever needs per-locale
indexing, this decision has to be revisited in favour of path prefixes.

The switcher validates the posted country against
`localization.availableCountries` before storing it. An unsupported market makes
_every_ subsequent Storefront query throw, so an unvalidated value would take
the whole site down, not just the switcher.

---

## ADR-0001 — Documentation lives in an in-repo Obsidian vault

- **Status:** Accepted
- **Date:** 2026-08-25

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

## ADR-0002 — New Shopify collections require explicit confirmation before creation

- **Status:** Accepted
- **Date:** 2026-08-25

**Context.** Closing a Figma-vs-live gap in "Our Categories" required creating 2 new
collections directly in the live Shopify store (`Solid Oak Fireplace Surrounds`,
`Solid Oak Cube Blocks`) via the Admin API and publishing them to the storefront
sales channel. Unlike a local code edit, this is a live, customer-visible change to
shared store data — new nav entries, new indexable pages, real SEO/UX consequences —
and isn't trivially reversible the way reverting a commit is.

**Decision.** Before an agent creates, publishes, or materially restructures live
Shopify store data (collections, products, discounts, etc.) to satisfy a design or
content request, it asks the user to confirm first — even when the underlying
products/assets already exist and the change is well-justified. Routine code edits in
this repo do not require this; only writes that land directly on the connected
Shopify store do.

**Consequences.** One extra confirmation round-trip for store-data changes. In
exchange, the store owner always approves what becomes publicly visible before it
goes live, rather than discovering it after the fact.

**Amended 2026-08-26.** Confirming _intent_ is not enough — the agent must also
confirm _which shop it is talking to_ before any Admin API write. The homepage
metaobject work (ADR-0004) was written to an entirely different store because the
MCP connector was authorized elsewhere and nothing checked. Run `get-shop-info`
and spot-check `shop { id }` against `102713426262` plus a product title first;
see [[homepage-content]] § Verify the shop before writing.

---

## ADR-0003 — Collection filters use Shopify's native `filters`/`ProductFilter`, not a fake UI

- **Status:** Accepted
- **Date:** 2026-08-25

**Context.** `collections.all.tsx` had a mobile filter drawer with a price range
whose inputs were `readOnly`, hardcoded to "240"/"4,800", and wired to nothing —
it looked like a working filter but did nothing. `app/styles/app.css` also had a
fully-built, completely unused sidebar filter shell (`.shop-sidebar`, `.check`,
`.price-range`) left over from an earlier pass. Redesigning the collection page
(prompted by a reference screenshot with a real Benefits/Availability/Price
sidebar) was the point where this had to be resolved one way or the other.

**Decision.** Build filtering on Shopify's actual mechanism: `Collection.products(filters:
[ProductFilter!])` returns a `filters` array (Availability, Price, and any
store-configured facet), where each filter value's `input` field is a ready-to-resend
`ProductFilter` JSON blob. `app/lib/collectionFilters.ts` round-trips that through
`?filter=`/`price_min`/`price_max` URL params; `CollectionFilters.tsx` renders
whatever comes back — no hardcoded filter categories, no fake inputs. Discovered
mid-implementation that the top-level `QueryRoot.products` field (used by
`collections.all.tsx`) has **no `filters` argument** — only `Collection.products`
does — so the sidebar only exists on `collections.$handle.tsx`; `collections.all.tsx`
keeps sort + category row + counts but no filter sidebar, rather than faking one.

**Consequences.** Filtering is real everywhere it appears — if a checkbox is on
screen, clicking it changes what's on screen, backed by a live Storefront API
query. The tradeoff is asymmetry between the two collection routes (one has a
sidebar, one doesn't) — that's a genuine API constraint, not an oversight, and is
called out in [[../../CLAUDE.md|CLAUDE.md]]'s Known issues section so it isn't
"fixed" by someone assuming it was missed.

---

---

## ADR-0004 — Homepage content lives in metaobjects, with defaults kept in code

- **Status:** Accepted
- **Date:** 2026-08-26

**Context.** Homepage copy and the hero image were hardcoded in `_index.tsx` and
in each section component, so changing a heading or the hero photo meant a code
change and a deploy. The shop owner could not touch any of it.

**Decision.** Homepage content moves into three merchant-owned Shopify
metaobjects (`home_page`, `home_hero_slide`, `home_process_step`), queried once
in the homepage loader. Definitions are created through the Admin API, not
`shopify.app.toml` — this repo is a Hydrogen storefront, not a Shopify app, so
the TOML route the `shopify-custom-data` guidance prefers does not apply.

Critically, **the previous hardcoded values stay in the repo** as
`HOME_CONTENT_DEFAULTS` and are merged under the fetched values field by field.
An empty field, a missing metaobject, or a storefront that cannot read
metaobjects at all degrades to the last-known-good copy.

**Consequences.** Content edits no longer need a deploy, and the hero slide count
becomes a merchant decision rather than a constant. The cost is two sources for
the same string: the defaults will drift from admin over time and are explicitly
_not_ the source of truth once the metaobject resolves — [[homepage-content]]
says so at the top of the defaults block. The alternative, failing loudly on
missing content, would have made the homepage hostage to a single API call.

That safety net earned itself immediately: the metaobjects were first created on
the wrong Shopify store, so for several hours the homepage was fetching content
that did not exist. It rendered correctly the whole time. A design that treated
missing content as an error would have taken the homepage down instead.

---

## ADR-0005 — Header nav is driven entirely by Shopify's `main-menu`, not hardcoded links

- **Status:** Accepted
- **Date:** 2026-08-31

**Context.** `Header.tsx`'s `HeaderMenu` hardcoded every nav link in JSX
("All Products", a "By Category" dropdown built from `header.collections`,
"Journal", "Contact"), even though `root.tsx`'s loader already fetched
`header.menu` from the Storefront API's `menu(handle: "main-menu")` — a
standard Hydrogen skeleton query that was simply never wired up. Any nav
change (add a link, reorder, add a category to the dropdown) needed a code
change and a deploy, and the shop owner had no way to touch it.

**Decision.** `HeaderMenu` now renders `header.menu.items` directly. A
top-level item with nested `items` becomes a `.header-dropdown` on desktop
(hover-reveal) and an indented flat list on mobile — matching Shopify's own
nav editor, which only supports one level of nesting. `resolveMenuItemUrl()`
strips the item's absolute URL (myshopify or primary domain) down to a path
so `NavLink` still does client-side routing. The store's `main-menu` was
then populated in Shopify Admin (Settings → Navigation) to mirror the old
hardcoded structure: All products, a "By category" dropdown listing the 7
active collections, News (→ the store's real "news" blog), Contact.

**Consequences.** Nav edits — add/remove/reorder a link, add a collection to
the dropdown — now happen entirely in Shopify Admin, no deploy. The
`categories` list computed in `Header()` from `header.collections` is no
longer used for nav; it survives only as input to `HeaderSearch`'s "Popular
Search" tags, which is unrelated. The one gotcha: menu items authored in
Shopify Admin point at generic resources (e.g. a "Contact" `PAGE` item
resolves to `/pages/contact`), which may not match a route this app has
customized (`/contact` is a bespoke contact-form page, not the generic
`pages.$handle` renderer) — this repo already had a redirect
(`pages.contact.tsx` → `/contact`) covering that case, but a _new_ menu item
pointing at a Shopify Page with a bespoke-route collision would need the
same treatment.

---

## ADR-0006 — Homepage "Most popular" reads the merchant-curated `most-popular` collection, not an algorithmic best-sellers query

- **Status:** Accepted
- **Date:** 2026-08-31

**Context.** `_index.tsx`'s `POPULAR_PRODUCTS_QUERY` queried the top-level
`products(first: 16, sortKey: BEST_SELLING, query: $query)` — Shopify's
lifetime sales-count ranking across the whole catalog, filtered by a
hidden-handles exclusion string — then sliced to 8. Meanwhile the store
already has a real `most-popular` collection (handle `most-popular`,
`sortOrder: MANUAL`, 11 products) that the merchant curates by hand in
Shopify Admin, entirely disconnected from what the homepage showed.

**Decision.** The query now fetches `collection(handle: "most-popular")
{ products(first: 16) { nodes {...} } }` with **no `sortKey` argument** —
omitting it defaults to `COLLECTION_DEFAULT`, which respects whatever
`sortOrder` the collection is configured with (`MANUAL` here), so the
homepage section renders in exactly the order set by dragging products in
Shopify Admin's collection editor. `filterHiddenProducts()` (client-side
`.filter()`, order-preserving) stays as a safety net, though the query arg
that fed it (`EXCLUDE_HIDDEN_PRODUCTS_QUERY`) is no longer needed since
`Collection.products` has no free-text `query` argument.

**Gotcha hit while making this change:** `ProductCarousel.tsx` and
`FeaturedPicks.tsx` (both only used by the separate `landing-oak.tsx` demo
route, fed by its own `PopularProductsLandingOakQuery`) were typing their
`products` prop against `PopularProductsQuery['products']['nodes']` —
reaching into _this_ file's query purely because the shape happened to
match structurally, not because of any real relationship. Changing this
query's shape broke both, with no import connecting them to make that
obvious. Retyped both against the fragment-level
`PopularProductItemLandingOakFragment[]` instead of a sibling route's
top-level query type — a shared shape should come from a shared fragment,
never from another route's query result.

**Consequences.** The homepage "Most popular" section is now merchant-owned
exactly like nav (ADR-0005): reorder or swap products in the
`most-popular` collection in Shopify Admin, no deploy. The tradeoff is that
an empty or unpublished `most-popular` collection means an empty section —
there is no algorithmic fallback anymore, matching the fail-quiet posture
`PopularProductsSection` already had (`if (!products.length) return null`).

---

## ADR-0007 — Category pages default to Shopify's collection order ("Featured"), not `CREATED`

- **Status:** Accepted
- **Date:** 2026-08-31

**Context.** `collections.$handle.tsx` defaulted its `sort` param to
`newest`, which mapped to `sortKey: CREATED, reverse: true` — every category
page ignored the collection's own configured sort order (manual drag order,
best-selling, etc. — same class of problem as ADR-0006's "Most popular"
section) and instead always showed newest-first.

**Decision.** Added a `featured` option to the shared `SORT_OPTIONS` /
`SortValue` (`SortDropdown.tsx`) and made it the default on both collection
routes:

- `collections.$handle.tsx` maps `featured` → `sortKey: COLLECTION_DEFAULT`
  (no explicit sort key would do the same, but the enum literal makes the
  intent explicit) — this defers entirely to the collection's own
  `sortOrder` field in Shopify Admin (manual, best-selling, etc.).
- `collections.all.tsx` has no single collection to defer to (it aggregates
  the whole catalog through the top-level `products` field), so `featured`
  maps to `sortKey: BEST_SELLING` there instead — the closest analog to a
  merchant-curated "default" view for a catalog-wide listing.

Both routes still default their `sort` search param to `'featured'` instead
of `'newest'`, and the dropdown now lists **Featured** first.

**Consequences.** A category page's default view now matches what's dragged
into place in Shopify Admin's collection editor, same as ADR-0006 did for
the homepage. `newest`/`price-high`/`price-low` remain available as
explicit shopper-chosen sorts via the dropdown, unaffected. Since
`SortValue` is a shared type across both route files, adding `featured`
required a mapping in both `SORT_MAP` records — the type system caught this
immediately (`Record<SortValue, ...>` failed to compile until both were
updated).

## ADR-0008 — Use Shopify's built-in privacy banner for cookie consent

**Context.** The store sent Shopify analytics with no consent prompt
(`withPrivacyBanner: false`) while selling to UK/EU visitors.

**Decision.** Set `withPrivacyBanner: true` and manage regional rules in
Shopify admin, rather than building a custom banner. No third-party trackers
exist in the repo today.

**Consequences.** Smallest change, consent state is handled by Hydrogen's
`Analytics.Provider`. If GA4/pixels are added later, or a CWF-styled banner is
wanted, switch to a custom banner using `useCustomerPrivacy`.

## ADR-0009 — GA4 via a consent-gated gtag component, not Shopify's Google & YouTube channel alone

**Context.** A GA4 property (`G-QFCQSRXYTR`) existed but the headless site never
sent it data: no tag in the code, and the Google & YouTube channel's pixel does
not cover a Hydrogen storefront. ADR-0008 made Shopify's privacy banner the
consent source.

**Decision.** `GoogleAnalytics` listens to Hydrogen's analytics events and loads
`gtag.js` only once `canTrack()` is true (analytics consent). The ID comes from
`PUBLIC_GA_MEASUREMENT_ID`; unset means nothing loads. No Consent Mode
pings before consent.

**Consequences.** UK/EU visitors who decline are invisible to GA4, so numbers
under-count. `purchase` is not sent: checkout runs on
`checkout.craftwoodfurniture.co.uk`, so revenue needs a Shopify checkout pixel
or the Google & YouTube channel's GA4 link. Revisit with Consent Mode v2 if
modelled conversions are wanted.

---

## ADR-0021 — PDP opens on a real variant (link's variant, else cheapest available)

**Context.** Google's Merchant Center review compares the feed price with the landing page. The PDP headline said "From £99.00" but opened on the 3"x4" at £109.00 with a JSON-LD `offers.price` of 109, and links in cm ("40cm - 2 Hooks") did not match the inch option names, so they opened with nothing selected.

**Decision.** The product loader first fetches every variant's options, price and availability (`PRODUCT_VARIANTS_QUERY`, `variantSelection.ts`), then queries the product with the resolved options: the variant named by `?variant=<id>`, else the one named by option params (cm or inches, rounded-number match), else the cheapest available. The "From" prefix shows only while the default is untouched; the price, order button and JSON-LD all read the selected variant's price. `aggregateRating` is dropped from the Product JSON-LD (Etsy reviews are third-party), and the fake "N viewing now" counter and the "N left in stock" note are removed as fake/unverified urgency.

**Consequences.** One extra (light) Storefront query per PDP load. Variants are read in one page of 250; a product with more would need pagination. Reviews are labelled "Review from Etsy"; carousel repeats are aria-hidden filler so each review is listed once.

---

## ADR-0022 — Reviews come from the Etsy export, not the Shopify metafield or hand-typed copies

**Context.** Merchant Center needs reviews shown verbatim, with one consistent reviewer name, and ratings that belong to the product. The old homepage list was hand-typed (names swapped between pages — "Sarah" was really Pam, "Tom" was Neil — with edited text), and the per-product `reviews.product_reviews` metafield repeated the same reviews across products (identical counts on two products). The owner supplied the full Etsy export (1,425 reviews, 4.9 average, 34 listings).

**Decision.** `scripts/build-etsy-reviews.py` generates `app/data/etsy-*.ts` from the export: text and names copied verbatim (trimmed only), photos resized to `public/review-images/etsy/`. Etsy listings are mapped to Shopify handles in the script (`LISTINGS`); each product page shows its own listings' average and count ("n on Etsy") and 12 featured 5-star reviews (photo reviews first, no repeated text); the homepage shows 17 across products; the hero and headline show the shop-wide figure. A product with no mapped listing shows no stars. The loader passes one product's reviews (server-only data file); cards read the small ratings file.

**Consequences.** Re-run the script when a new export arrives; never edit `app/data/etsy-*` by hand. Featured reviews are a 5-star selection, but counts and averages cover every review. The listing→product mapping is a judgement call: ambiguous Etsy coat-rack listings are filed under "Coat Rack with Shelf", and "Oak Shelf with Black Metal Brackets" has no matching listing so it shows no stars. The `reviews.product_reviews` metafield is no longer read. Superseded by this: the 2026-10-29 note that reviews still awaited the export.

---

## ADR-0023 — The PDP dispatch time is coded, not read from `custom.lead_time`

**Context.** The product page tile read a product's `custom.lead_time` metafield, then the shop's, then a coded default. After the delivery wording changed to "up to 5 days", 11 live products still said "5–10 working days" because the metafield still held the old value — a mismatch with the shipping policy that Merchant Center reviews look for.

**Decision.** `products.$handle.tsx` uses one constant (`LEAD_TIME`) and no longer queries the metafield.

**Consequences.** Changing the dispatch time is a code change, in step with the shipping policy, `collectionContent.ts`, `llms.txt` and the JSON-LD `deliveryTime`. The Shopify metafield is now unused and can be cleared. Supersedes the merchant-editable lead time described in earlier changelog notes.

---

## ADR-0024 — Every PDP option is unselectable, and every option is required to order

**Context.** The owner wants to be able to unselect colour, working type and surcharge add-ons, but not add a half-configured product to the cart. Shopify variant options always resolve to a real variant, so "no colour" is not a variant.

**Decision.** Selection stays URL/variant-driven underneath (the page always has a real variant, which keeps price, stock, JSON-LD and feed links correct). `ProductForm` adds a display-level `cleared` set: clicking the chosen value (or the dropdown's "Select …" entry) clears it, and the Order button is disabled with "Select <name>" while anything is cleared or an add-on group is unpicked.

**Consequences.** A cleared option still leaves a variant in the URL and in Hydrogen's state; only the highlight, the picked label, the displayed surcharge and the order button change. Supersedes the 2026-10-29 "add-on groups wait for a pick" note, which is now the same rule applied to every option. Landing from a feed link still shows the variant selected, as the Merchant Center brief requires.

**2026-10-30 correction.** The shipped `isChosen` kept its pre-ADR-0024 base case — `productOptions.some((o) => o.name === name)` — which is true for every real variant option by construction, so every option (Oil Colour most visibly, since a highlighted swatch stands out) was still shown pre-selected on load; only add-on groups actually got the "nothing selected until picked" treatment this ADR describes. Client review flagged it directly ("the first colour option is always pre-selected, it shouldn't be"). Fixed by dropping that branch — `isChosen` is now just `!cleared.has(name) && (openedWithOptions || touched.has(name))`, which is what this ADR intended.

**2026-10-30, later: size/length default to chosen after all, colour and add-ons don't.** The owner's actual requirement was narrower than "nothing pre-selected" — a dimension option (Beam Size, Beam Length, Depth x Length, Leg Height, …) should still show the page's real variant straight away; only Oil Colour (and the upsell groups: Working Type, surcharges) must wait for an explicit pick. Added `isDefaultChosenOption(name)` to `ProductForm.tsx`: true for any real `productOptions` entry whose name doesn't match `/colou?r/i`, false for a colour option or an upsell group's `group.id` (which is never a `productOptions` name, so it's unaffected). `isChosen` is now `!cleared.has(name) && (isDefaultChosenOption(name) || openedWithOptions || touched.has(name))`. A side effect: `pendingName`/the Order button no longer wait on size or length being explicitly touched — only on colour and the add-on groups — since they both read `isChosen` too.

## ADR-0025 — Variant selection on navigation trusts the URL once every option is named, instead of cross-checking a 250-variant page

**Context.** `products.$handle`'s loader resolves the PDP's opening variant via `resolveSelectedOptions` (`app/lib/variantSelection.ts`), which filtered a locally-fetched `variants(first: 250)` list for one matching every option named in the URL, falling back to the cheapest of that same list if nothing matched. A product with size × length × colour × finish combinations easily clears 250 (one mantel beam has ~4,300), so a shopper's pick could land outside that first page: the filter found nothing, fell back to the cheapest variant, and the page snapped back to (usually) the smallest size once the loader's revalidated data replaced the instant optimistic pick — reported by the client as "size doesn't allow selecting a different size, bounces back after a couple seconds, on most products."

**Decision.** When the URL already names every one of the product's options (the normal case after any click — `ProductForm`'s `variantUriQuery` always encodes the full option set), skip the local 250-item filter entirely and pass those options straight through as `resolveSelectedOptions`'s result. They go on to `PRODUCT_QUERY`'s `selectedOrFirstAvailableVariant(selectedOptions: ..., ignoreUnknownOptions: true, caseInsensitiveMatch: true)`, which Shopify resolves against the full catalog server-side — no 250 cap. The local-variant cross-check (and its cheapest-available fallback) is kept only for the partial case: a URL naming fewer options than the product has (an old/partial link), where there's no single named variant to defer to and a sensible default still needs picking from what's available.

**Consequences.** Products with >250 variant combinations now resolve exactly what the shopper picked instead of silently substituting the cheapest match from a truncated page. `PRODUCT_VARIANTS_QUERY`'s `variants(first: 250)` is unchanged (still used for the no-params fallback and the partial-match path) — this doesn't fix "the 251st+ variant is invisible to that query" in general, only the specific case of a fully-specified, already-known-valid selection being second-guessed against it.

## ADR-0026 — Stopped auto-writing the default variant's options into the URL on arrival

**Context.** `products.$handle.tsx` called Hydrogen's `useSelectedOptionInUrlParam(selectedVariant.selectedOptions)`, whose only behaviour (see `@shopify/hydrogen-react`'s `useSelectedOptionInUrlParam.mjs`) is a `useEffect` that `history.replaceState`s every one of the current variant's option values into the URL on mount and on every `selectedVariant` change — unconditionally, with no navigation and no loader re-run. Reported by the client: clicking a plain `/products/<handle>` link from a collection page showed nothing selected (correct, per ADR-0024), but the address bar silently gained the full `?Beam+Size=...&Beam+Length=...&Oil+Colour=...` query a moment later; reloading that now-decorated URL then showed everything pre-selected, because `ProductForm`'s `openedWithOptions` ref (and the loader's own `resolveSelectedOptions`) correctly treat a URL that names every option as a real link. A plain refresh of the "same" page was flipping its displayed state with no action from the shopper — the hook was fighting the ADR-0024/`isDefaultChosenOption` display rules by constantly re-arming the one input (a fully-specified URL) those rules treat as an explicit selection.

**Decision.** Removed the `useSelectedOptionInUrlParam` call (and its now-unused import) from `products.$handle.tsx` entirely. The URL now only gains option params from `ProductForm`'s own `navigate(\`?${variantUriQuery}\`, ...)` calls, which fire exactly when the shopper actually picks a value — never on arrival, never as a side effect of the optimistic variant resolving.

**Consequences.** A freshly arrived, untouched PDP keeps a clean `/products/<handle>` URL indefinitely (until the shopper picks something), so a reload before any pick shows the identical page instead of silently upgrading to "every option pre-filled". Copying the address bar link before touching anything now gives the clean handle URL rather than a link baked with the default/cheapest combination — a strict improvement for canonicalisation too, consistent with the `isPublicHost`/canonical-host discipline elsewhere in `lib/site.ts`. Nothing else in this route reads `window.location.search` expecting it to always carry the variant; `priceIsFrom`'s lazy `useState` initializer and `ProductForm`'s `openedWithOptions` ref both already capture `searchParams` at first render, before this hook's effect would have run, so neither depended on it.
