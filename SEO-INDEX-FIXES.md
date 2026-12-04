# Search Console indexing: findings and fixes

Source: Search Console > Page indexing for https://www.craftwoodfurniture.co.uk/ (data as of 2026-11-30).
Totals: 46 indexed, 395 not indexed. Live site checked 2026-12-04.

## Summary

| Reason                               | Pages | Verdict         | Action                                          |
| ------------------------------------ | ----- | --------------- | ----------------------------------------------- |
| Alternate page with proper canonical | 214   | Expected        | Verify only (see 2)                             |
| Page with redirect                   | 168   | Mostly expected | Sample and verify (see 3)                       |
| Blocked by robots.txt                | 6     | Expected        | Confirm they are sort/filter URLs (see 4)       |
| Excluded by noindex                  | 3     | Intentional     | None, optional cleanup (see 5)                  |
| Not found (404)                      | 1     | REAL PROBLEM    | Add redirect (see 1)                            |
| Crawled, not indexed                 | 2     | Ignore          | `/__manifest`, old `/sitemap.xml` fetch (see 6) |
| Discovered, not indexed              | 1     | Minor           | Internal links + request indexing (see 7)       |

The sitemap is healthy: `/sitemap.xml` returns a valid index with products (12), pages (6), collections (7) and articles (10) = 35 URLs. `/robots.txt` references it. Only 46 indexed pages is mostly because the catalogue is small, not because of a technical fault.

## 1. 404: `/articles/handcrafted-solid-oak-furniture-welcome-to-craft-wood-furniture` (FIX)

Live site returns 404. The real post is at
`/blogs/news/handcrafted-solid-oak-furniture-welcome-to-craft-wood-furniture`, which is in the articles sitemap. Some old link, probably from Shopify's default `/articles/` path or an external link, still points to the old URL. `app/routes/$.tsx` throws a 404 for it.

Fix: add `app/routes/articles.$handle.tsx`:

```tsx
import {redirect} from 'react-router';
import type {Route} from './+types/articles.$handle';

export async function loader({params}: Route.LoaderArgs) {
  return redirect(`/blogs/news/${params.handle}`, 301);
}
```

Then in Search Console: open the URL in the 404 row and click "Validate fix".

## 2. Alternate page with proper canonical (214): verify

Normal for Shopify/Hydrogen: variant URLs (`?variant=`, `?cursor=`, `?direction=`, tracking params) point to the clean canonical. Check:

- In Search Console, open the row and inspect 3 to 5 URLs. "Google-selected canonical" should equal "User-declared canonical".
- If many are `/collections/x/products/y` duplicates, make sure product links inside collections use `/products/y` only.

## 3. Page with redirect (168): sample

Likely causes: `http` to `https`, non-`www` to `www` (confirmed: `http://craftwoodfurniture.co.uk/` returns 301 to `https://craftwoodfurniture.co.uk/`, then to `www`), trailing slashes, and old Shopify URLs.
Action:

- Open the row and export the list. Look for any URLs that appear in the sitemap or in internal links. Those are the only ones that matter.
- Update internal links to the final canonical form so they do not go through a redirect chain.
- Optional: make the `http://craftwoodfurniture.co.uk` to `https://www.` redirect a single hop at the DNS or host level.

## 4. Blocked by robots.txt (6): confirm

Current `robots.txt` blocks `/cart`, `/account`, `/search`, `*sort_by*`, multi-filter URLs and `+` URLs. That is intended and correct. I could not list the 6 URLs (Search Console timed out). Open the row and confirm they all match these patterns. If one is a real product, collection or blog URL, remove the matching Disallow line in `app/routes/[robots.txt].tsx`.

## 5. Excluded by noindex (3): intentional

URLs:

- `/collections/most-popular`
- two `/collections/most-popular?direction=...&cursor=...` pagination URLs

This is by design: `shouldHideCollection` in `app/lib/site.ts` sets `noindex, follow` on curated lists, and the collections sitemap already drops `most-popular`. No fix needed.

Optional: if you want these to stop showing in the report, no action is needed. They will remain listed as "Excluded by noindex".

## 6. Crawled, not indexed (2): ignore

- `/__manifest`: React Router's internal route manifest, not a page. Optional: add `Disallow: /__manifest` to `robots.txt`, or return `X-Robots-Tag: noindex` for it.
- `/sitemap.xml` (last fetched 2026-10-18): Google treated an earlier response as a page. The live file is now valid XML (verified), so resubmit it under Sitemaps and check that it reads "Success".

## 7. Discovered, not indexed (1)

`/blogs/news/oak-floating-shelves-thickness-depth-length`: returns 200, has a correct canonical, no noindex and is in the sitemap. Google just has not crawled it yet.
Action:

- Add internal links to it from related pages: the shelves collection page, the shelf product pages and related blog posts.
- Search Console > URL Inspection > "Request indexing".

## Checklist

- [x] Add `/articles/:handle` 301 redirect, deploy, then validate the fix in Search Console (2026-12-04: redirect already existed; "Validate fix" clicked, Search Console shows "Validation started")
- [x] Add `Disallow: /__manifest` to robots.txt (optional) (2026-12-04, committed `99ee657`)
- [x] Resubmit `https://www.craftwoodfurniture.co.uk/sitemap.xml` (2026-12-04: resubmitted, was already "Success" with 35 pages)
- [ ] Open the 6 robots-blocked URLs and confirm they are sort/filter URLs
- [ ] Sample the 214 canonical and 168 redirect URLs for internal links that should be updated
- [x] Link to and request indexing for the oak-floating-shelves-thickness-depth-length post (2026-12-04: indexing requested via URL Inspection, added to priority crawl queue — reported "URL is unknown to Google" / "No referring sitemaps detected", expected to clear once Google reprocesses the resubmitted sitemap. Checked internal linking: already done and live, pre-dating this report — `app/lib/internalLinks.ts`/`collectionContent.ts` (commit `eaaca16`, on `origin/main`) link this post from the `solid-oak-shelves` collection, both shelf PDPs, and 5 other blog articles' "More guides" sections. No further code change needed.)
