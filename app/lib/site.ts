import {ETSY_SHOP_RATING} from '~/data/etsy-ratings';
export const SITE_NAME = 'Craft Wood Furniture';
export const SITE_DOMAIN = 'craftwoodfurniture.co.uk';

/** The one host canonical links point at. Must match the primary domain set in
 *  Shopify/Oxygen, whose 301 sends the bare domain here — if they disagree,
 *  Google may ignore both. */
export const CANONICAL_HOST = `www.${SITE_DOMAIN}`;

/** True only for the public domain. Every other host that serves the storefront
 *  (the `*.myshopify.dev` Oxygen URL, preview deployments) must stay out of
 *  Google, or it competes with the real site as duplicate content. */
export function isPublicHost(hostname: string): boolean {
  return hostname === SITE_DOMAIN || hostname === CANONICAL_HOST;
}

/** The trading company, from its public business details. Shown in the footer
 *  and on the contact page, and published as `Organization` schema. */
export const COMPANY = {
  legalName: 'CRAFTWOOD FURNITURE LTD',
  companyNumber: '11805480',
  /** Year the workshop started, as published on the About page. The limited
   *  company followed in 2019. */
  makingSince: 2017,
  vatNumber: 'GB 367201410',
  address: {
    street: '17 Sherwood Street',
    locality: 'Tonypandy',
    postcode: 'CF40 2TB',
    country: 'GB',
    countryName: 'United Kingdom',
  },
} as const;

/** "17 Sherwood Street, Tonypandy CF40 2TB, United Kingdom" — the one place
 *  the postal address is spelled out, so the footer, contact page and plain-text
 *  files can never disagree. */
export const COMPANY_ADDRESS_LINE = `${COMPANY.address.street}, ${COMPANY.address.locality} ${COMPANY.address.postcode}, ${COMPANY.address.countryName}`;

/** One-line form for the footer and plain-text files. */
export const COMPANY_LEGAL_LINE = `${COMPANY.legalName} · Company no. ${COMPANY.companyNumber} · VAT no. ${COMPANY.vatNumber} · ${COMPANY_ADDRESS_LINE}`;

export const CONTACT_EMAIL = 'hello@craftwoodfurniture.co.uk';

/** Real, answered number — shown on the contact page and in the footer.
 *  `CONTACT_PHONE_HREF` is the `tel:` value (digits and leading `+` only, no
 *  spaces); `CONTACT_PHONE_DISPLAY` is how it reads on the page. */
export const CONTACT_PHONE_DISPLAY = '+44 7904 497890';
export const CONTACT_PHONE_HREF = '+447904497890';

/** Display name for the blog section (`/blogs`). The header link's label comes
 *  from the Shopify main menu, so rename it there too if this changes. */
export const BLOG_LABEL = 'Advice & Inspiration';

/** The shop runs exactly two social accounts — Facebook and Pinterest. One list,
 *  used by both the announcement bar and the footer, so the two can never drift
 *  apart again. */
export const SOCIAL_LINKS = [
  {
    platform: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61567496682291',
  },
  {
    platform: 'pinterest',
    label: 'Pinterest',
    url: 'https://uk.pinterest.com/craftwoodfurniture_homedecor/',
  },
] as const;

export type SocialPlatform = (typeof SOCIAL_LINKS)[number]['platform'];

/** Rotating strings for the top announcement bar, ~4s each. Copy signed off by
 *  the shop: free delivery applies to every order (no threshold), and the first
 *  line names the workshop rather than a location. */
export const ANNOUNCEMENT_MESSAGES = [
  'Handcrafted solid oak furniture, made at Craft Wood Furniture',
  'Free UK delivery on all orders',
  'Every piece cut, joined and finished in our own workshop',
];

/** Total Etsy reviews behind the homepage headline — every review in the
 *  export (`app/data/etsy-ratings.ts`), not a rounded or signed-off figure. */
export const STORE_REVIEW_COUNT = ETSY_SHOP_RATING.count;

/** The shop's Etsy reviews — linked from the homepage testimonials as proof the
 *  reviews (and the 1.4k count) are real, independently hosted feedback. */
export const ETSY_REVIEWS_URL =
  'https://www.etsy.com/uk/shop/CraftWoodFurniture#reviews';

/** The same business's Etsy shop (shop name "CraftWoodFurniture"). Published as
 *  an Organization `sameAs` and in llms.txt so search and AI engines connect
 *  the Etsy reviews and listings to this site. */
export const ETSY_SHOP_URL = 'https://www.etsy.com/uk/shop/CraftWoodFurniture';

/** The same business's eBay UK store. Published alongside Etsy in `sameAs` and
 *  llms.txt to consolidate brand entity signals across marketplaces. */
export const EBAY_STORE_URL = 'https://www.ebay.co.uk/str/craftwoodfurniture';

/**
 * Fallback display order for category lists (homepage grid, Categories page,
 * shop sidebar). Every list is data-driven — it renders every collection the
 * storefront returns that `shouldHideCollection` does not filter out — so a new
 * collection created in Admin appears without a deploy.
 *
 * The merchant controls the order with the collection metafield
 * `custom.sort_order` (integer, lowest first); see `compareCategories`. This
 * list only orders collections that have no sort order set.
 */
export const HOMEPAGE_CATEGORY_ORDER = [
  'solid-oak-mantel-beams',
  'solid-oak-coat-racks',
  'solid-oak-door-stops',
  'solid-oak-fireplace-surrounds',
  'solid-oak-cube-blocks',
  'solid-oak-shelves',
  'console-tables',
];

/** Sort key for a collection handle — unlisted handles sort to the end. */
function homepageCategoryRank(handle: string) {
  const index = HOMEPAGE_CATEGORY_ORDER.indexOf(handle);
  return index === -1 ? HOMEPAGE_CATEGORY_ORDER.length : index;
}

/** The shape every category query selects for ordering. */
export type SortableCategory = {
  handle: string;
  sortOrder?: {value: string} | null;
};

function merchantSortOrder(category: SortableCategory) {
  const value = Number.parseInt(category.sortOrder?.value ?? '', 10);
  return Number.isNaN(value) ? Number.POSITIVE_INFINITY : value;
}

/**
 * `Array.sort` comparator for category lists: the merchant's
 * `custom.sort_order` first (unset sorts last), then `HOMEPAGE_CATEGORY_ORDER`.
 * `Array.sort` is stable, so remaining ties keep Shopify's order.
 */
export function compareCategories(a: SortableCategory, b: SortableCategory) {
  const bySortOrder = merchantSortOrder(a) - merchantSortOrder(b);
  if (bySortOrder !== 0 && !Number.isNaN(bySortOrder)) return bySortOrder;
  return homepageCategoryRank(a.handle) - homepageCategoryRank(b.handle);
}

export const FLAGSHIP_PAGE_ROUTES = {
  about: '/about',
  contact: '/contact',
} as const;

const HIDDEN_COLLECTION_HANDLES = new Set([
  // Curated merchandising lists, not categories — `most-popular` drives the
  // homepage's "Most popular" row, so it must never also render *as* a
  // category now that the grid enumerates collections instead of naming six.
  'most-popular',
  'bedroom',
  'dining-room',
  'living-room',
  'home-page',
  'homepage',
]);

const HIDDEN_COLLECTION_TITLES = new Set([
  'Most popular',
  'Bedroom',
  'Dining Room',
  'Living Room',
  'Home page',
  'Homepage',
]);

export type FlagshipPageHandle = keyof typeof FLAGSHIP_PAGE_ROUTES;

export function getPagePath(handle: string) {
  return (
    FLAGSHIP_PAGE_ROUTES[handle as FlagshipPageHandle] ?? `/pages/${handle}`
  );
}

export function getFlagshipPagePath(handle: string) {
  return FLAGSHIP_PAGE_ROUTES[handle as FlagshipPageHandle] ?? null;
}

export function shouldHideCollection({
  handle,
  title,
}: {
  handle?: string | null;
  title?: string | null;
}) {
  return (
    (handle ? HIDDEN_COLLECTION_HANDLES.has(handle) : false) ||
    (title ? HIDDEN_COLLECTION_TITLES.has(title) : false)
  );
}
