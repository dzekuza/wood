import type {Route} from './+types/collections.all';
import {useLoaderData} from 'react-router';
import {useState} from 'react';
import {getPaginationVariables} from '@shopify/hydrogen';
import {ProductItem} from '~/components/ProductItem';
import {SortDropdown} from '~/components/SortDropdown';
import {CollectionFilters} from '~/components/CollectionFilters';
import {
  buildSidebarCategories,
  CollectionCategoryNav,
} from '~/components/CollectionCategoryNav';
import {Breadcrumbs} from '~/components/Breadcrumbs';
import {EditableText} from '~/components/EditableText';
import {EditToolbar} from '~/components/EditToolbar';
import {EditToolbarProvider} from '~/components/EditToolbarProvider';
import {applyLocalFilters, buildLocalFilters} from '~/lib/collectionFilters';
import {COLLECTIONS_ALL_SLUG} from '~/lib/pageContent';
import {loadPageContentState} from '~/lib/pageContent.server';
import {SITE_NAME} from '~/lib/site';
import {seoMeta} from '~/lib/seo';
import {breadcrumbJsonLd, collectionPageJsonLd} from '~/lib/structuredData';
import type {SortValue} from '~/components/SortDropdown';
import type {CollectionItemFragment} from 'storefrontapi.generated';
import {EXCLUDE_HIDDEN_PRODUCTS_QUERY, filterHiddenProducts} from '~/lib/upsells';
import {catalogCache, editorialCache} from '~/lib/cache';

const ALL_PRODUCTS_TITLE = `All Products | ${SITE_NAME}`;
const ALL_PRODUCTS_DESCRIPTION =
  'Every handmade solid oak piece from Craft Wood Furniture in one place: mantel beams, shelves, fireplace surrounds, console tables and more. Free UK delivery.';

export const meta: Route.MetaFunction = ({data}) =>
  seoMeta({
    title: ALL_PRODUCTS_TITLE,
    description: ALL_PRODUCTS_DESCRIPTION,
    path: '/collections/all',
    jsonLd: [
      collectionPageJsonLd({
        name: 'All Solid Oak Furniture',
        description: ALL_PRODUCTS_DESCRIPTION,
        path: '/collections/all',
        items: (data?.products?.nodes ?? []).map((product) => ({
          name: product.title,
          path: `/products/${product.handle}`,
          image: product.featuredImage?.url,
        })),
      }),
      breadcrumbJsonLd([{name: 'All Products', path: '/collections/all'}]),
    ],
  });

export async function loader(args: Route.LoaderArgs) {
  const criticalData = await loadCriticalData(args);
  const pageContent = await loadPageContentState(
    args.context,
    args.request,
    COLLECTIONS_ALL_SLUG,
  );
  return {...criticalData, pageContent};
}

// This page aggregates the whole catalog via the top-level `products` field,
// not a single collection, so there's no merchant-configured manual order to
// fall back on — 'featured' maps to BEST_SELLING as the closest equivalent,
// same as Shopify's own default themes use for a catalog-wide view.
const SORT_MAP: Record<SortValue, {sortKey: 'BEST_SELLING' | 'CREATED_AT' | 'PRICE'; reverse: boolean}> = {
  featured: {sortKey: 'BEST_SELLING', reverse: false},
  newest: {sortKey: 'CREATED_AT', reverse: true},
  'price-high': {sortKey: 'PRICE', reverse: true},
  'price-low': {sortKey: 'PRICE', reverse: false},
};

async function loadCriticalData({context, request}: Route.LoaderArgs) {
  const {storefront} = context;
  // Fetch the full catalog (not a real page) so Availability/Price facets and
  // local filtering below have the complete product set to work from — the
  // Storefront API's top-level `products` field has no `filters` argument.
  const paginationVariables = getPaginationVariables(request, {pageBy: 250});

  const url = new URL(request.url);
  const sortParam = (url.searchParams.get('sort') ?? 'featured') as SortValue;
  const {sortKey, reverse} = SORT_MAP[sortParam] ?? SORT_MAP.featured;

  const [{products}, {collections}] = await Promise.all([
    storefront.query(CATALOG_QUERY, {variables: {...paginationVariables, sortKey, reverse, query: EXCLUDE_HIDDEN_PRODUCTS_QUERY}, cache: catalogCache(storefront)}),
    storefront.query(ALL_COLLECTIONS_QUERY, {cache: editorialCache(storefront)}),
  ]);
  // The Storefront API silently ignores the `-handle:` search-query negation
  // above whenever a sortKey is also passed, so filter hidden products here too.
  const allProducts = filterHiddenProducts(products.nodes);
  const filters = buildLocalFilters(allProducts);
  const filteredProducts = applyLocalFilters(allProducts, url.searchParams);

  const sidebarCategories = buildSidebarCategories(collections.nodes);

  return {
    products: {...products, nodes: filteredProducts},
    filters,
    sidebarCategories,
    sortParam,
  };
}

const FAQ_ITEMS = [
  {
    question: 'What wood do you use?',
    answer: 'Every piece is made from solid oak, hand-selected for grain and durability — no veneers, no MDF.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Orders dispatch within up to 5 days, and delivery then takes 2–3 working days. Larger made-to-order pieces can take a little longer — we will confirm a timeline when you order.',
  },
  {
    question: 'Do you offer a warranty?',
    answer: 'Yes, every piece comes with a 5-year structural warranty covering joinery and hardware.',
  },
  {
    question: 'Can pieces be customised?',
    answer: 'Many of our pieces support custom dimensions and finish options — look for the "Customisable" tag on the product page.',
  },
  {
    question: 'How do I care for solid wood furniture?',
    answer: 'Dust with a dry cloth and avoid direct sunlight or damp. A light oil treatment once a year keeps the finish looking new.',
  },
];

// ── page ──────────────────────────────────────────────────────────────────────

export default function AllProducts() {
  const {products, filters, sidebarCategories, sortParam, pageContent} = useLoaderData<typeof loader>();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <EditToolbarProvider
      slug={COLLECTIONS_ALL_SLUG}
      initialState={pageContent}
      label="All Products page copy"
    >
      <div className="archive-page">
        <Breadcrumbs items={[{label: 'All Products'}]} />
        <div className="archive-hero">
          <div className="archive-wrap">
            <div className="archive-hero-inner">
              <EditableText as="h1" className="archive-hero-title" field="all-products.hero.heading">
                Products
              </EditableText>
            </div>
          </div>
        </div>

        <div className="shop-shell">
          <div className="archive-wrap">
            <div className="shop-layout">
              <aside className="shop-sidebar">
                <CollectionFilters
                  filters={filters}
                  categoriesSlot={<CollectionCategoryNav categories={sidebarCategories} />}
                />
              </aside>

              <div>
                <div className="shop-toolbar">
                  <div className="shop-toolbar-left">
                    <span className="filter-bar-count">{products.nodes.length} pieces</span>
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

                <div className="pgrid">
                  {(products.nodes as CollectionItemFragment[]).map((product, index) => (
                    <ProductItem
                      key={product.id}
                      product={product}
                      loading={index < 4 ? 'eager' : 'lazy'}
                      priority={index === 0}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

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
                  resultCount={products.nodes.length}
                  categoriesSlot={<CollectionCategoryNav categories={sidebarCategories} />}
                />
              </div>
              <div className="mob-filter-footer">
                <button className="btn btn-primary btn-pill" onClick={() => setMobileFiltersOpen(false)}>
                  Show {products.nodes.length} products
                </button>
              </div>
            </aside>
          </div>
        )}

        <div className="archive-faq">
          <div className="archive-wrap">
            <EditableText as="h2" className="archive-faq-title" field="all-products.faq.heading">
              Still have questions?
            </EditableText>
            <div className="faq-list">
              {FAQ_ITEMS.map((item, index) => (
                <details key={item.question} className="faq-item">
                  <summary>
                    <EditableText as="span" field={`all-products.faq.${index}.question`}>
                      {item.question}
                    </EditableText>
                  </summary>
                  <EditableText as="p" className="faq-item-body" field={`all-products.faq.${index}.answer`}>
                    {item.answer}
                  </EditableText>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
      <EditToolbar />
    </EditToolbarProvider>
  );
}

// ── GraphQL ───────────────────────────────────────────────────────────────────

const COLLECTION_ITEM_FRAGMENT = `#graphql
  fragment MoneyCollectionItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment CollectionItem on Product {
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
      minVariantPrice { ...MoneyCollectionItem }
      maxVariantPrice { ...MoneyCollectionItem }
    }
    compareAtPriceRange {
      minVariantPrice { ...MoneyCollectionItem }
    }
    metafield(namespace: "reviews", key: "product_reviews") {
      value
    }
  }
` as const;

const ALL_COLLECTIONS_QUERY = `#graphql
  query AllCollectionsAll {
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

const CATALOG_QUERY = `#graphql
  ${COLLECTION_ITEM_FRAGMENT}
  query Catalog(
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
    $sortKey: ProductSortKeys
    $reverse: Boolean
    $query: String
  ) @inContext(country: $country, language: $language) {
    products(first: $first, last: $last, before: $startCursor, after: $endCursor, sortKey: $sortKey, reverse: $reverse, query: $query) {
      nodes { ...CollectionItem }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
` as const;
