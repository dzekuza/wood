---
tags: [meta, session-log]
updated: 2026-12-15
---

# Session log

Append-only record of **what each working session changed and where it left the
project**. Newest first. Keep entries short (3–6 lines). Notable user-facing or
architectural changes also go in [[changelog]] / [[decisions-log]]; the live
snapshot lives in [[status]].

## 2026-12-15 — Architecture docs sync (automated)

- **Changed:** `codebase-map` and `data-flow` synced to `b38e943` (linked-variant lookup in `products.$handle.tsx`); no chat reading, no code edits.
- **Status:** doc edits are uncommitted. The fix itself is now committed (`b38e943`) on `wip/2026-12-12`; [[status]] still says "not committed".
- **Next:** none for the docs.

## 2026-12-15 — Merchant Center Misrepresentation audit

- **Changed:** audited Merchant Center, Shopify data (connector) and the live site. `products.$handle.tsx` now looks up a `?variant=<id>` that is outside the first 250 variants (`LINKED_VARIANT_QUERY`), so feed links open on the feed's price; codegen run.
- **Status:** pushed to `main` (`843a50a`), deployed, checked on production (feed £99.00 and £212.32 now match page and JSON-LD). Holiday top bar vs delivery promise and the `checkout.` feed links are open; see [[status]].
- **Next:** settle the delivery wording, then request the review.

## 2026-12-10 — Architecture docs sync (automated)

- **Changed:** `codebase-map`, `data-flow`, `deepening-candidates` synced to `423d979`; no chat reading, no code edits.
- **Status:** doc edits are uncommitted.
- **Next:** unchanged from the entry below.

## 2026-12-10 — "Oops / 499" Google result

- **Changed:** `app/lib/retry.ts`, collection and product loaders, `entry.server.tsx` (500 → 503).
- **Status:** typecheck, lint and forced-failure check pass; committed and pushed to `main`.
- **Next:** confirm the deploy, then request reindexing of the URL in Search Console.

## 2026-12-05 — Live check of cookie link and category links

- **Changed:** vault notes only.
- **Status:** both verified on production; vault edits not committed.
- **Next:** check Meta Test events and the banner from a UK IP.

## 2026-12-05 — Architecture docs sync (`fd042e7`)

- **Changed:** `architecture/codebase-map`, `data-flow`, `integrations`, `deepening-candidates`, `meta` notes.
- **Status:** docs only, edits not committed.
- **Next:** refresh `decisions-from-chat` on a run that reads chats.

## 2026-12-05 — Homepage category links UI

- **Changed:** `app.css` (`.demo-category-links`), vault notes.
- **Status:** build passes; pushed to `main` with the cookie preferences link.
- **Next:** check the banner from a UK IP.

## 2026-12-05 — Cookie banner check and footer link

- **Changed:** `CookiePreferencesButton.tsx`, `Footer.tsx`, `app.css`, vault notes.
- **Status:** banner is `GB`-only by Shopify setting; footer link pushed to `main`.
- **Next:** check the banner from a UK IP.

## 2026-12-05 — Architecture docs sync (`0e86d7b`)

- **Changed:** `architecture/codebase-map`, `integrations`, `deepening-candidates` (CSP `frame-src`).
- **Status:** docs only, edits not committed.
- **Next:** refresh `decisions-from-chat` on a run that reads chats.

## 2026-12-05 — Meta pixel live check

- **Changed:** `entry.server.tsx` (`frame-src`), vault notes.
- **Status:** pixel live in production; frame fix pushed to `main`.
- **Next:** verify the four events in Events Manager.

## 2026-12-05 — Architecture docs sync to `0235b25`

- **Changed:** vault only; `codebase-map`, `data-flow`, `system-overview`, `environment-variables`, `deepening-candidates`, changelog, status.
- **Status:** synced to `feat/meta-pixel`; chat and CRM reading skipped; nothing tested.
- **Next:** unchanged, see the Meta pixel entry below.

## 2026-12-05 — Meta pixel on the Hydrogen storefront

- **Changed:** `MetaPixel.tsx`, `lib/when-idle.ts`, `root.tsx`, CSP, env types and example; vault notes.
- **Status:** typecheck, build, isolated logic test pass. Real-browser check not done (CLI login prompt). Merged into `main`.
- **Next:** set `PUBLIC_META_PIXEL_ID` in Oxygen, deploy, verify in Events Manager.

## 2026-12-05 — Architecture docs incremental sync

- **Changed:** vault only; architecture notes synced to `c546436`. The top bar commit is on `origin/main`, so the "not committed" wording in the 2026-12-04 entry is outdated.
- **Next:** decide whether the setup script re-run resetting the bar to disabled matters.

## 2026-12-04 — Site top bar (admin on/off/text/link) above the header

- **Changed:** added `SiteTopBar` (`app/components/SiteTopBar.tsx`), rendered before `<Header>` in `PageLayout` on every route. Backed by a new `announcement_bar` singleton metaobject (`enabled`/`message`/`link`), Storefront-public read access, created via `scripts/setup-announcement-bar-metaobject.mjs` and seeded disabled. `app/lib/topBar.ts` holds the query/types/parser; `app/root.tsx`'s loader fetches it in parallel with `HEADER_QUERY` and `.catch()`s it so an unreachable metaobject can't 500 the page. CSS in `app/styles/app.css` (`.site-top-bar`), not sticky — sits above the sticky `.header` in normal flow.
- **Verified:** `npm run codegen` + `npm run typecheck` both clean. Couldn't get a logged-in `shopify hydrogen dev` browser preview — this machine's Shopify CLI partner session had expired and re-authenticating is the client's own account action — so verified the feature end-to-end with a direct Storefront API round trip instead: enabled the metaobject with a message+link via Admin GraphQL, confirmed the Storefront API returned exactly what `TOP_BAR_QUERY`/`buildTopBarContent()` expect, then reset it to disabled.
- **Status:** not committed yet — awaiting the user's OK per their standing instruction. Docs: [[announcement-bar]], [[decisions-log]] ADR-0028, [[changelog]], [[status]].
- **Next:** once approved, commit + push; client can then flip **Enabled** on the `announcement_bar` → `main` entry in Admin → Content → Metaobjects. If a live browser preview is still wanted, someone needs to complete the `shopify` CLI's device-code login first.

## 2026-12-04 — GSC indexing fixes pushed + Search Console cleanup

- **Changed:** pushed `99ee657` (robots.txt `/__manifest` disallow + npm install-scripts allowlist) and `b6a190f` (vault/docs sync) to `origin/main`. In Search Console: resubmitted `sitemap.xml` (already "Success", 35 pages), clicked "Validate fix" on the `/articles/...` 404 row ("Validation started"), requested indexing for `/blogs/news/oak-floating-shelves-thickness-depth-length` (added to priority crawl queue; Google currently reports it as unknown/no referring sitemap, expected to clear once the resubmitted sitemap is reprocessed).
- **Status:** `SEO-INDEX-FIXES.md` checklist updated — 4 of 6 items done. Remaining: confirm the 6 robots-blocked URLs are sort/filter URLs, sample the 214 canonical / 168 redirect URL groups, and add internal links to the oak-floating-shelves post from the shelves collection/PDPs/related posts (not yet done, called out as still needed to help it get indexed).
- **Next:** monitor Search Console for the 404 validation and indexing results over the next days/weeks. Checked the internal-linking item (user asked to add it): turned out already done and live in commit `eaaca16` (`app/lib/internalLinks.ts`/`collectionContent.ts`) — the post is linked from the `solid-oak-shelves` collection, both shelf PDPs, and 5 other blog articles. No code change made.

## 2026-12-04 — Architecture docs sync to `b6a190f`

- **Changed:** vault notes only: codebase-map, deepening-candidates (evidence line), tech-stack, status, changelog.
- **Status:** app changes from `d2f9222`, `ecd2ce1`, `99ee657` documented; chat/CRM reading skipped. Edits uncommitted.
- **Next:** refresh [[decisions-from-chat]] on a run with chat reading.

## 2026-12-04 — GSC indexing fixes: robots.txt /__manifest disallow

- **Changed:** added `Disallow: /__manifest` to `app/routes/[robots.txt].tsx` per `SEO-INDEX-FIXES.md`. The proposed `/articles/:handle` 301 redirect to `/blogs/news/:handle` turned out to already exist (`app/routes/articles.$handle.tsx`) — no code change needed there, just confirmed it matches the fix. Also fixed a pre-existing local environment issue blocking all typecheck/dev-server work: npm's install-scripts gate was blocking `workerd`'s postinstall, so `vite.config.ts` failed to load. Ran `npm install-scripts approve workerd esbuild unrs-resolver fsevents ttf2woff2` then `npm rebuild workerd`; `npm run typecheck` is now clean.
- **Status:** verified live in the dev preview — `/robots.txt` renders `Disallow: /__manifest` under `User-agent: *` and both Ahrefs bot blocks; `/articles/test-handle` 301-redirects to `/blogs/news/test-handle`. Edits uncommitted.
- **Next:** commit/push the robots.txt change; resubmit sitemap and confirm the other items on the `SEO-INDEX-FIXES.md` checklist (robots-blocked URL sample, canonical/redirect sampling, request indexing for the oak-floating-shelves post).

## 2026-12-04 — Architecture docs incremental sync

- **Changed:** vault notes only, synced to `618f491` (`main`): codebase-map, deepening-candidates, integrations, folder-structure. The run inherited `GIT_DIR`/`GIT_INDEX_FILE` pointing at the `_worktrees/wood-seo-dec` worktree; they were unset for the git reads behind this sync.
- **Status:** `d2f9222`, `ecd2ce1`, `3a115e8` on `seo/dec-2026-index-links` are not on `main` and not documented. Edits uncommitted.
- **Next:** rerun after that branch is merged.

## 2026-11-28 (cont.) — Scope grant didn't propagate; delivered images via Downloads instead

- **Changed:** client added `read_content`/`write_content`/`read_files`/`write_files` in Shopify Admin → Develop apps → Configuration and provided a regenerated Admin API token (`shpat_...`). Verified the new token connects correctly to the store, but `currentAppInstallation.accessScopes` still only reports the original `products`/`metaobjects`/`price_rules` scopes — the new scopes have not propagated via the API after two re-checks. Did not persist the new token to `.env` per project rule (told the client what to add instead of editing it myself).
- **Status:** client asked to stop chasing the scope issue for now and instead get the 4 generated images to them directly. Copied all 4 PNGs to `~/Downloads/cwf-blog-cover-images/` with a companion `ALT-TEXT.txt` mapping each filename to its post title and ready-to-paste alt text, so they can upload manually in Shopify Admin's blog editor.
- **Next:** if revisiting the Admin API scope automation later — re-check `currentAppInstallation.accessScopes` with the current `SHOPIFY_ADMIN_TOKEN`; if still missing `read_content`/`write_content`/`read_files`/`write_files`, the scope save in Shopify Admin isn't taking effect and needs investigating on the Shopify side (not a code issue).

## 2026-11-28 — Generated blog cover images; blocked on Admin API scopes

- **Changed:** checked all 11 blog posts on the `craftedwood` SEO Audits dashboard (craftwoodfurniture.co.uk) — 4 had no cover image, 7 shared only 3 recycled images across unrelated topics. Generated one on-brand photorealistic cover image per missing post (ElevenLabs Creative `gpt-image-2.5-sunburst`, ~190 credits each, 760 total) using the downloaded product photos' subjects (floating shelves, mantel beams) and the DESIGN.md imagery style (warm tones, natural light, real UK interiors, no text/people). Saved to `_docs/blog-cover-images/`.
- **Status:** could not apply them — tried uploading to Shopify's Files CDN and setting `coverImageUrl`/live blog article images, but `SHOPIFY_ADMIN_TOKEN` only has `write_products`/metaobject scopes (confirmed via `currentAppInstallation.accessScopes`), not `write_content`/`write_files`. No app config file (`shopify.app.toml`) in this repo — it's a manually-configured custom app, so scopes must be added by the client directly in Shopify Admin.
- **Next:** waiting on the client to add `read_content`/`write_content`/`read_files`/`write_files` scopes to the custom app (Shopify Admin → Develop apps → Configuration) and confirm. Once done: upload the 4 images to Shopify's CDN, set them as the live article images, and update the SEO dashboard's `coverImageUrl`/`coverImageAlt` via `update_post`. The 7-posts-sharing-3-images issue is noted but out of scope for this pass.

## 2026-11-27 — Downloaded product images for blog/article use

- **Changed:** pulled all 16 products from Shopify Admin API (`/admin/api/2026-01/products.json`), excluded the 2 surcharge line-items (no images) and the 2 hidden helper/picker products (`coat-racks`, `aaa-types-of-corbels`). Downloaded all 71 product images for the remaining 12 real catalog products into `_docs/product-images/<handle>/`, organized per product. Verified all files are valid JPEGs (22MB total), no broken downloads.
- **Status:** images ready as references for future blog/article content.
- **Next:** user plans to use Growly MCP (image-generation) later to generate blog header/article images using these product photos as references — not done yet, no action taken this session beyond downloading.

## 2026-11-26 — Merchant Center image fix (Craftwood ADS)

- **Changed:** reviewed Craftwood + Craftwood ADS WhatsApp groups (today/yesterday). Hooks/corbels picker issue was already fixed in-session by the user before this check. New issue found: 3 products flagged "Inappropriate image [GB]" in Merchant Center — root cause was burned-in text captions ("Sanded"/"Lightly Worked"/"Heavily Worked") on old Etsy-sourced photos, plus an eBay-review screenshot on Solid Oak Mantel Beam. Removed all 7 flagged images via Admin GraphQL `fileDelete`; clean photos remain on all 3 products.
- **Status:** CRM task logged as done (CraftWood/WoodFurniture project). Merchant Center disapproval case itself still open — client getting only automated support replies.
- **Next:** confirm Merchant Center clears the per-product flags on its next re-crawl; separately resolve the account-level disapproval case / support contact issue.

## 2026-11-26 — Dashboard sync and tracking check

- **Changed:** seo-audits `craftedwood` updated (4 posts, 4 task changes, 2 new tasks). OpenSEO key pages restored after a failed www switch; research log corrected.
- **Status:** tracking verified correct (rank tracker, Search Console property, brand). Audit capped at 50 pages.
- **Next:** press "Sync now" on the dashboard Rankings and Comparisons pages; owner inputs for the backlink pitches; re-measure 2026-11-30.

## 2026-11-26 — Architecture docs incremental sync

- **Changed:** `architecture/codebase-map.md` synced_commit `e387cd5` → `b18f355` (internal helper product hiding); `deepening-candidates.md` candidate 8.
- **Conflict:** code comment says helper products must stay published to Wood Headless; [[status]] says they were unpublished there. Confirm in Admin.
- **Next:** `integrations.md`, `decisions-from-chat.md` not refreshed; chat/CRM skipped.

## 2026-11-25 — Architecture docs incremental sync

- **Changed:** `architecture/codebase-map.md` synced_commit `8c8428d` → `e387cd5` (cache, llms-full, robots, structuredData, site rows).
- **Next:** `deepening-candidates.md`, `integrations.md`, `decisions-from-chat.md` not refreshed; chat/CRM skipped.

## 2026-11-25 — Publish guides, SKU scoping

- **Changed:** 4 guides published live in Shopify (verified 200 + canonical). www link fix on 3 guides, 3 shelf keywords added to rank tracker (earlier turn).
- **Status:** SKU backfill applied and read back: 7,158 variants, 0 mismatches, 0 empty. Prefixes FS, FSB, FP, MB, MBF, MBC, CT, BT, DS; colours WHT/LGR/GRY/DRK/OLD/CLR; fixings HID/BLK.
- **Next:** resolve shelves lead-time wording (5 to 10 working days vs up to 5 days); commit vault notes.

## 2026-11-24 — Architecture docs incremental sync

- **Changed:** `architecture/codebase-map.md` synced_commit `e74bed1` → `8c8428d`; `organizationJsonLd` row notes alternateName array.
- **Next:** none; chat/CRM decisions not refreshed this run.

## 2026-11-24 — SEO rankings review + brand schema

- **Changed:** `organizationJsonLd()` `alternateName` now lists 3 brand variants (uncommitted). Committed locally: docs sync (`3528f59`) and codex hooks/TASKS.md (`3b337c6`); push failed twice with GitHub 500, 2 commits ahead of origin.
- **Findings:** SEO subagent report (craftedwood): site is new in Google, 1 referring domain, shelves collection 829 impressions/0 clicks, apex/www split still indexed. Backlink target list being written to `obsidian/seo/backlink-targets.md`.
- **Next:** retry push, commit schema change, link building, shelves/fireplace collection guides, re-measure 2026-11-30.

## 2026-11-24 — Architecture incremental sync

- **Changed:** `architecture/codebase-map.md` (site.ts line refs, synced_commit → e74bed1). No structural change: commit e74bed1 was copy-only.
- **Status:** WhatsApp/CRM chats skipped on this automated run.

Entry format:

```
## 2026-11-24 — WhatsApp task batch: copy fixes + Merchant Center cleanup
- **Changed:** `app/lib/site.ts` (announcement bar "CraftWood Furniture" → "Craft Wood Furniture"), `app/components/Footer.tsx` ("Our makers" → "About Us"), `page_content` metaobject `index.process.heading` (same word-spacing fix, CMS content not code).
- **Investigated, no change:** About page "washed colour / broken alignment" complaint — not reproducible on current dev build. Two helper products (`coat-racks`, `aaa-types-of-corbels`) confirmed ACTIVE + published to all 6 sales channels; swatches confirmed self-contained (safe to unpublish); `publishableUnpublish` mutation blocked by the Admin MCP's own safety policy — unpublish must be done manually in Admin.
- **Status:** typecheck clean, changes verified in browser, not yet committed. Merchant Center flags (missing unit pricing, invalid price/misrepresentation on 7 variant products, inappropriate image on Flamed Beam + Fireplace Surround) catalogued in status.md, not yet actioned.
- **Next:** manual unpublish in Admin; review Merchant Center flags; commit pending changes.

## 2026-11-23 — Architecture docs, incremental (synced b573b04)
- **Changed:** `architecture/codebase-map.md` (page-content cache note, line refs, synced_commit), changelog.
- **Status:** one code file changed (`pageContent.server.ts`); chats/CRM skipped (automated).
- **Next:** none.

## 2026-11-23 — Architecture docs, incremental (synced 684220b)
- **Changed:** `architecture/codebase-map.md` (product-page note, `collectionLinkForHandles` row, synced_commit), changelog.
- **Status:** one commit (`684220b`); chats/CRM skipped (automated).
- **Next:** none.

## 2026-11-23 — Architecture docs, incremental (synced 324e699)
- **Changed:** `architecture/codebase-map.md` (seo row, synced_commit), `integrations.md` (Etsy row), changelog.
- **Status:** one commit (`ETSY_SHOP_URL` in sameAs + llms.txt); no interface changes beyond the new const; chats/CRM skipped (automated).
- **Next:** none.

## 2026-11-23 — Architecture docs, incremental (synced a290904)
- **Changed:** `architecture/codebase-map.md` (note + synced_commit), changelog.
- **Status:** one UI/copy commit since `8349b01`; no interface changes; chats/CRM skipped (automated).
- **Next:** none.

## 2026-11-22 — Architecture docs, incremental (synced 8349b01)
- **Changed:** `architecture/codebase-map.md` (`COLLECTION_CONTENT` row, synced_commit), changelog.
- **Status:** one content-only commit since `06269d1`; chats/CRM skipped (automated).
- **Next:** none.

## 2026-11-22 — Architecture docs, incremental (synced 06269d1)
- **Changed:** `architecture/codebase-map.md` (worker-entry: `redirectToCanonicalHost`, synced_commit), changelog.
- **Status:** one code commit since `de9658a`; chats/CRM skipped (automated).
- **Next:** none.

## 2026-11-20 — Architecture docs, incremental (synced de9658a)
- **Changed:** `architecture/codebase-map.md` (seo + collections rows, synced_commit), changelog.
- **Status:** two code commits since `138c599`; chats/CRM skipped (automated).
- **Next:** `internalLinks.ts` and `RelatedLinks.tsx` are in HEAD but missing from the working tree; confirm intent.

## 2026-11-20 — Architecture docs, incremental (synced 138c599)
- **Changed:** `architecture/codebase-map.md` (TestimonialsMarquee thumbnail note, synced_commit), changelog.
- **Status:** only one code commit since `10414fa`; chats/CRM skipped (automated).
- **Next:** confirm the uncommitted working-tree state flagged in the map.

## 2026-11-20 — Architecture docs, incremental (synced 10414fa)
- **Changed:** `architecture/codebase-map.md` (root-layout rows, `editorialCache`, warning callout, synced_commit), `architecture/integrations.md` (fonts row), changelog.
- **Status:** chats/CRM skipped (automated). Working tree on `perf/mobile-lcp-cls` has uncommitted deletions of `lib/cache.ts`, fonts, `tabler-icons-subset.css` vs HEAD.
- **Next:** confirm intended state; verify CSP vs self-hosted fonts; rerun from `10414fa`.

## 2026-11-20 — Architecture docs, incremental (synced eeb4446)
- **Changed:** `architecture/codebase-map.md` only (seo and collections tables, frontmatter, warning callout).
- **Status:** chats/CRM skipped (automated). Working tree differs from HEAD: the 13 files of the last two commits appear reverted/deleted, uncommitted.
- **Next:** confirm which state is intended; rerun from `eeb4446`.

## 2026-11-18 — Architecture docs, first full run (synced 0ecfd74)
- **Changed:** `obsidian/architecture/` only: new `codebase-map`, `integrations`, `deepening-candidates`, `decisions-from-chat`; filled the five template notes. No code touched.
- **Status:** chats/CRM not read (automated run, skipped). `GLOSSARY.md` absent; proposals in `deepening-candidates`.
- **Next:** run with chat review; incremental reruns diff from `0ecfd74`.

## 2026-11-16 — Audit, CSP pushed, mobile LCP fix
- **Changed:** CSP (pushed, verified live); kanban `craftedwood` synced; `HeroCarousel`/`CategoryCard` images + new `app/lib/shopifyImage.ts` (uncommitted).
- **Status:** audit done (mobile LCP 6-12s is the main issue). LCP change typechecks but is not committed/pushed.
- **Next:** commit + push LCP change, re-measure home on mobile, then blog CLS and product TTFB.

## 2026-11-18 — Fix swapped PDP oil colour swatch images
- **Changed:** `app/lib/swatches.ts` — swapped the `FINISH_TEXTURE_IMAGES` entries for `Light Grey` and `White` so each points at the texture crop matching its own label in `TexturesGrid.tsx` (user reported the two were showing each other's swatch).
- **Status:** fixed and verified live on `/products/solid-oak-floating-shelf` in the browser preview. Not committed/pushed.
- **Next:** commit this fix (and the still-pending mobile LCP change) together or separately per user go-ahead.

## 2026-11-16 — SEO review since 11-09, CSP fix
- **Changed:** `app/entry.server.tsx` CSP (doubleclick/google hosts); vault changelog/status.
- **Status:** typecheck clean. GSC returns 0 rows until domain ownership is verified. Guides live, llms.txt OK.
- **Next:** finish GSC verification, re-pull data, sync craftedwood kanban.

## YYYY-MM-DD HH:MM — one-line summary
- **Changed:** files / areas touched and why
- **Status:** what works now, what is half-done
- **Next:** the first thing to do next session
```

## 2026-11-16 16:10 — Second GSC verification file + OpenSEO crawler-signature research

- **Changed:** added `public/googlefac1a0cf53097d92.html` (second GSC site-verification token, alongside the earlier `google40dbce897c805d36.html`); updated `obsidian/meta/status.md`.
- **Status:** new file confirmed serving at `/googlefac1a0cf53097d92.html` in dev. Separately, looked into OpenSEO's "Shopify signature" crawl-permission form — it's Shopify's Web Bot Auth / storefront crawler signature feature (`storefrontCrawlerSignatureGenerate` Admin mutation). Tried to use the connected Shopify dev-MCP connector to generate one, but it was authenticated to the wrong store ("Ohubo", not CraftWoodFurniture) and calling `switch-shop` revoked it entirely instead of switching — connector now needs reconnecting.
- **Next:** reconnect the Shopify connector to `wood-123252.myshopify.com`, then generate/refresh the storefront crawler signature for OpenSEO via `storefrontCrawlerSignatureGenerate` (or have the user generate it manually in Shopify Admin under "crawler signature"). Also commit + push the new GSC file.

## 2026-11-16 15:40 — Availability filter fix + GSC verification file

- **Changed:** `app/lib/collectionFilters.ts` (`getListAndBooleanFilters` now also drops Shopify's native `filter.v.availability` facet, not just `PRICE_RANGE`), `obsidian/meta/changelog.md`; merged two unrelated commits that landed on `main` meanwhile (nofollow facet links + robots fix, keyword-led category H1s); added `public/google40dbce897c805d36.html` (Google Search Console site verification, static file served at root).
- **Status:** Availability sidebar block confirmed gone on real collection pages (e.g. `/collections/solid-oak-mantel-beams`) via browser check; typecheck clean; merge pushed to `main`. GSC file verified serving at `/google40dbce897c805d36.html` in dev, not yet pushed.
- **Next:** push the GSC verification file; once deployed, complete site verification in Google Search Console (keep the file after verification — don't remove it).

## 2026-11-09 — vault initialised

- **Changed:** project brain scaffolded (vault, shims, hooks).
- **Status:** skeleton only — architecture notes and catalogs still empty.
- **Next:** fill [[status]] and the architecture notes from the real codebase.
