import {redirect, useLoaderData} from 'react-router';
import {useState} from 'react';
import type {Route} from './+types/collections.$handle';
import {getPaginationVariables, Analytics} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {ProductItem} from '~/components/ProductItem';
import {SortDropdown} from '~/components/SortDropdown';
import {CollectionFilters} from '~/components/CollectionFilters';
import {
  buildSidebarCategories,
  CollectionCategoryNav,
} from '~/components/CollectionCategoryNav';
import {Breadcrumbs} from '~/components/Breadcrumbs';
import {parseFiltersFromSearchParams} from '~/lib/collectionFilters';
import {CollectionGuide} from '~/components/CollectionGuide';
import {COLLECTION_CONTENT} from '~/lib/collectionContent';
import {SITE_NAME, shouldHideCollection} from '~/lib/site';
import {breadcrumbJsonLd, collectionPageJsonLd, faqJsonLd} from '~/lib/structuredData';
import {seoMeta, toMetaDescription, toPageTitle} from '~/lib/seo';
import type {ProductItemFragment} from 'storefrontapi.generated';
import type {SortValue} from '~/components/SortDropdown';
import {catalogCache, editorialCache} from '~/lib/cache';
import {filterInternalHelpers} from '~/lib/upsells';
import {retryOnce} from '~/lib/retry';

export const meta: Route.MetaFunction = ({data, params}) => {
  const collection = data?.collection;
  const content = collection ? COLLECTION_CONTENT[collection.handle] : undefined;
  const title =
    collection?.seo.title || content?.seoTitle || collection?.title || 'Category';
  const path = `/collections/${collection?.handle ?? params.handle}`;
  const description = toMetaDescription(
    collection?.seo.description,
    content?.seoDescription,
    collection?.description,
    collection &&
      `Shop handmade solid oak ${collection.title.toLowerCase()} from ${SITE_NAME}. Cut, joined and finished in our own workshop, with free UK delivery.`,
  );

  return seoMeta({
    title: toPageTitle(title),
    description,
    path,
    // Curated merchandising lists (e.g. "Most popular") duplicate the real
    // categories, so they stay out of search results.
    noindex: collection ? shouldHideCollection(collection) : false,
    jsonLd: collection
      ? [
          collectionPageJsonLd({
            name: content?.heading ?? collection.title,
            description: description ?? collection.title,
            path,
            items: collection.products.nodes.map((product) => ({
              name: product.title,
              path: `/products/${product.handle}`,
              image: product.featuredImage?.url,
            })),
          }),
          breadcrumbJsonLd([
            {name: 'Categories', path: '/collections'},
            {name: collection.title, path},
          ]),
          ...(content ? [faqJsonLd(content.faqs)] : []),
        ]
      : [],
  });
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
// 'featured' passes no explicit sortKey to the Storefront API, which defaults
// to `COLLECTION_DEFAULT` — i.e. whatever sort order (manual, best-selling,
// etc.) the merchant configured for this collection in Shopify Admin.
const SORT_MAP: Record<SortValue, {sortKey: 'COLLECTION_DEFAULT' | 'CREATED' | 'PRICE'; reverse: boolean}> = {
  featured: {sortKey: 'COLLECTION_DEFAULT', reverse: false},
  newest: {sortKey: 'CREATED', reverse: true},
  'price-high': {sortKey: 'PRICE', reverse: true},
  'price-low': {sortKey: 'PRICE', reverse: false},
};

async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 8,
  });

  if (!handle) {
    throw redirect('/collections');
  }

  const url = new URL(request.url);

  // `direction` without a `cursor` asks the API for the last page before
  // nothing, which comes back empty and 404s. Old filter links produced these
  // URLs and crawlers have them, so send them to the same listing without it.
  if (url.searchParams.has('direction') && !url.searchParams.has('cursor')) {
    url.searchParams.delete('direction');
    throw redirect(`${url.pathname}${url.search}`, 301);
  }

  const sortParam = (url.searchParams.get('sort') ?? 'featured') as SortValue;
  const {sortKey, reverse} = SORT_MAP[sortParam] ?? SORT_MAP.featured;
  const filters = parseFiltersFromSearchParams(url.searchParams);

  const [{collection}, {collections}] = await Promise.all([
    retryOnce(() =>
      storefront.query(COLLECTION_QUERY, {
        variables: {handle, ...paginationVariables, sortKey, reverse, filters},
        cache: catalogCache(storefront),
      }),
    ),
    retryOnce(() =>
      storefront.query(SIDEBAR_CATEGORIES_QUERY, {
        cache: editorialCache(storefront),
      }),
    ),
  ]);

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {
      status: 404,
    });
  }

  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: collection});

  const sidebarCategories = buildSidebarCategories(collections.nodes);

  return {
    // Internal helper products never show in a grid, even if a merchant adds
    // one to a collection by hand.
    collection: {
      ...collection,
      products: {
        ...collection.products,
        nodes: filterInternalHelpers(collection.products.nodes),
      },
    },
    sidebarCategories,
    sortParam,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}


export default function Collection() {
  const {collection, sidebarCategories, sortParam} = useLoaderData<typeof loader>();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const filters = collection.products.filters ?? [];
  const content = COLLECTION_CONTENT[collection.handle];

  return (
    <div className="archive-page">
      <Breadcrumbs
        items={[
          {label: 'Categories', to: '/collections/all'},
          {label: collection.title},
        ]}
      />
      <div className="archive-hero">
        <div className="archive-wrap">
          <div className="archive-hero-inner">
            <h1 className="archive-hero-title">{content?.heading ?? collection.title}</h1>
          </div>
          {collection.description && (
            <p className="archive-hero-blurb">{collection.description}</p>
          )}
        </div>
      </div>

      <div className="shop-shell">
        <div className="archive-wrap">
          <div className="shop-layout">
            <aside className="shop-sidebar">
              <CollectionFilters
                filters={filters}
                categoriesSlot={
                  <CollectionCategoryNav
                    categories={sidebarCategories}
                    activeHandle={collection.handle}
                  />
                }
              />
            </aside>

            <div>
              <div className="shop-toolbar">
                <div className="shop-toolbar-left">
                  <span className="filter-bar-count">
                    {collection.products.nodes.length} products
                  </span>
                  <button
                    type="button"
                    className="filter-mobile-btn"
                    onClick={() => setMobileFiltersOpen(true)}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="4" y1="6" x2="20" y2="6" /><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
                      <line x1="4" y1="12" x2="20" y2="12" /><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
                      <line x1="4" y1="18" x2="20" y2="18" /><circle cx="11" cy="18" r="2" fill="currentColor" stroke="none" />
                    </svg>
                    Filters
                  </button>
                </div>
                <div className="shop-toolbar-right">
                  <SortDropdown current={sortParam} />
                </div>
              </div>

              <PaginatedResourceSection<ProductItemFragment>
                connection={collection.products}
                resourcesClassName="pgrid"
              >
                {({node: product, index}) => (
                  <ProductItem
                    key={product.id}
                    product={product}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    priority={index === 0}
                  />
                )}
              </PaginatedResourceSection>
            </div>
          </div>
        </div>
      </div>

      {content && <CollectionGuide content={content} />}

      {mobileFiltersOpen && (
        <div className="mob-filter-overlay" role="presentation">
          <button
            type="button"
            className="mob-filter-backdrop"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <aside
            className="mob-filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filter-title"
          >
            <div className="mob-filter-header">
              <span className="eyebrow" id="mobile-filter-title">Filters</span>
              <button className="mob-filter-close" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div className="mob-filter-body">
              <CollectionFilters
                filters={filters}
                resultCount={collection.products.nodes.length}
                categoriesSlot={
                  <CollectionCategoryNav
                    categories={sidebarCategories}
                    activeHandle={collection.handle}
                  />
                }
              />
            </div>
            <div className="mob-filter-footer">
              <button className="btn btn-primary btn-pill" onClick={() => setMobileFiltersOpen(false)}>
                Show {collection.products.nodes.length} products
              </button>
            </div>
          </aside>
        </div>
      )}

      <Analytics.CollectionView
        data={{
          collection: {
            id: collection.id,
            handle: collection.handle,
          },
        }}
      />
    </div>
  );
}

const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
    id
    handle
    title
    tags
    options {
      name
      optionValues {
        name
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: [], ignoreUnknownOptions: true) {
      id
      availableForSale
    }
    featuredImage {
      id
      altText
      url
      width
      height
    }
    images(first: 4) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
    }
    metafield(namespace: "reviews", key: "product_reviews") {
      value
    }
  }
` as const;

// NOTE: https://shopify.dev/docs/api/storefront/2022-04/objects/collection
const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  query Collection(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
    $sortKey: ProductCollectionSortKeys
    $reverse: Boolean
    $filters: [ProductFilter!]
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      seo {
        title
        description
      }
      products(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor,
        sortKey: $sortKey,
        reverse: $reverse,
        filters: $filters
      ) {
        filters {
          id
          label
          type
          values {
            id
            label
            count
            input
          }
        }
        nodes {
          ...ProductItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
` as const;

const SIDEBAR_CATEGORIES_QUERY = `#graphql
  query SiblingCollections($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 20, sortKey: TITLE) {
      nodes {
        id
        title
        handle
        sortOrder: metafield(namespace: "custom", key: "sort_order") {
          value
        }
        image {
          url
          altText
          width
          height
        }
        products(first: 250) {
          nodes {
            id
          }
        }
      }
    }
  }
` as const;
