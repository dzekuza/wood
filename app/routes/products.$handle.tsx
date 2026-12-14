import {Suspense, useState, useEffect, useMemo, useRef} from 'react';
import {Await, useLoaderData, useSearchParams, Link} from 'react-router';
import type {Route} from './+types/products.$handle';
import {motion} from 'motion/react';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductModel3D} from '~/components/ProductModel3D';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {SITE_NAME} from '~/lib/site';
import {getStockLimit} from '~/lib/inventory';
import {getDescriptionSummary} from '~/lib/description';
import {seoMeta, toMetaDescription, toPageTitle} from '~/lib/seo';
import {breadcrumbJsonLd, productJsonLd} from '~/lib/structuredData';
import {catalogCache} from '~/lib/cache';
import {retryOnce} from '~/lib/retry';
import {collectionLinkForHandles} from '~/lib/internalLinks';
import {ProductItem} from '~/components/ProductItem';
import {Breadcrumbs} from '~/components/Breadcrumbs';
import {ReviewsSection} from '~/components/ReviewsSection';
import {RelatedLinks} from '~/components/RelatedLinks';
import {COLLECTION_CONTENT} from '~/lib/collectionContent';
import {ETSY_RATINGS_BY_HANDLE} from '~/data/etsy-ratings';
import {ETSY_PRODUCT_REVIEWS} from '~/data/etsy-product-reviews.server';
import {resolveSelectedOptions, unitFromSearchParams} from '~/lib/variantSelection';
import {useUnitSystem} from '~/hooks/useUnitSystem';
import {Lightbox} from '~/components/Lightbox';
import {
  ADDON_TAG,
  buildUpsellGroups,
  filterHiddenProducts,
  isInternalHelperHandle,
} from '~/lib/upsells';
import {Reveal} from '~/components/animate-ui/Reveal';
import {StaggerGroup, StaggerItem} from '~/components/animate-ui/StaggerGroup';
import {DURATION, EASE_OUT} from '~/lib/motion';
import demoStyles from '~/styles/demo.css?url';
import {ProductAssurances, ProductGuarantees} from '~/components/ProductAssurances';
import {EditToolbar} from '~/components/EditToolbar';
import {EditToolbarProvider} from '~/components/EditToolbarProvider';
import {PRODUCT_SLUG} from '~/lib/pageContent';
import {loadPageContentState} from '~/lib/pageContent.server';

/** The reviews marquee (`TestimonialsMarquee`) is styled in the homepage's
 *  `demo.css`, so the PDP loads it too. */
export function links() {
  return [{rel: 'stylesheet', href: demoStyles}];
}

export const meta: Route.MetaFunction = ({data, params}) => {
  const product = data?.product;
  const title = product?.seo.title || product?.title || 'Product';
  const handle = product?.handle ?? params.handle;
  const path = `/products/${handle}`;
  const isAddon = product?.tags.includes(ADDON_TAG) ?? false;
  const description = toMetaDescription(
    product?.seo.description,
    product?.description,
    product &&
      `${product.title}, handmade in solid oak by ${SITE_NAME}. Free UK delivery on all orders.`,
  );
  const images = (product?.media.nodes ?? []).flatMap((node) =>
    node.__typename === 'MediaImage' && node.image ? [node.image] : [],
  );
  const variant = product?.selectedOrFirstAvailableVariant;
  const category = product
    ? collectionLinkForHandles(product.collections.nodes.map((node) => node.handle))
    : null;

  return [
    // Add-on (surcharge) products are checkout plumbing, not catalogue items.
    ...(isAddon ? [{name: 'robots', content: 'noindex, nofollow'}] : []),
    ...seoMeta({
      title: toPageTitle(title),
      description,
      path,
      type: 'product',
      image: images[0],
      jsonLd: product
        ? [
            productJsonLd({
              name: product.title,
              description,
              path,
              images: images.slice(0, 6).map((image) => image.url),
              sku: variant?.sku,
              gtin: variant?.barcode,
              price: variant?.price,
              priceRange: data?.priceRange,
              availableForSale: variant?.availableForSale,
            }),
            breadcrumbJsonLd([
              {
                name: category?.label ?? 'Categories',
                path: category?.to ?? '/collections/all',
              },
              {name: product.title, path},
            ]),
          ]
        : [],
    }),
  ];
};

export async function loader(args: Route.LoaderArgs) {
  // Internal helper products stay published to the headless channel only so
  // other PDPs can read their option choices; they have no page of their own.
  if (isInternalHelperHandle(args.params.handle)) {
    throw new Response(null, {status: 404});
  }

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
async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  // Add-on groups arrive with the product itself — they are Shopify product
  // references on `custom.addon_products`, so no second round trip is needed.
  // The page opens on the variant the link names (`?variant=<id>` or option
  // parameters, in cm or inches), otherwise on the cheapest available one, so
  // the "From" price, the order button and the JSON-LD price always agree.
  const [{product: variantProduct}, pageContent] = await Promise.all([
    retryOnce(() =>
      storefront.query(PRODUCT_VARIANTS_QUERY, {
        variables: {handle},
        cache: catalogCache(storefront),
      }),
    ),
    loadPageContentState(context, request, PRODUCT_SLUG),
  ]);

  // A `?variant=<id>` link (every Google Merchant Center item uses one) can
  // name a variant beyond the 250 fetched above. Look that one up by id, so the
  // page opens on the linked variant's price instead of the cheapest one.
  const searchParams = new URL(request.url).searchParams;
  const variantNodes = variantProduct?.variants.nodes ?? [];
  const linkedVariantId = searchParams.get('variant')?.split('/').pop();
  let linkedVariant: (typeof variantNodes)[number] | null = null;
  if (
    variantProduct &&
    linkedVariantId &&
    /^\d+$/.test(linkedVariantId) &&
    !variantNodes.some((node) => node.id.split('/').pop() === linkedVariantId)
  ) {
    const {node} = await retryOnce(() =>
      storefront.query(LINKED_VARIANT_QUERY, {
        variables: {id: `gid://shopify/ProductVariant/${linkedVariantId}`},
        cache: catalogCache(storefront),
      }),
    );
    if (node?.__typename === 'ProductVariant' && node.product.handle === handle) {
      linkedVariant = node;
    }
  }

  const selectedOptions = variantProduct
    ? resolveSelectedOptions({
        variants: linkedVariant ? [...variantNodes, linkedVariant] : variantNodes,
        options: variantProduct.options,
        searchParams,
      })
    : getSelectedProductOptions(request);

  const {product} = await retryOnce(() =>
    storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions},
      cache: catalogCache(storefront),
    }),
  );

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  redirectIfHandleIsLocalized(request, {handle, data: product});

  const upsellGroupsData = buildUpsellGroups(
    product.addonProducts?.references?.nodes,
  );

  // Full variant price range for Product AggregateOffer JSON-LD, derived from
  // the variant matrix already fetched above (no extra API call).
  const availablePrices = variantNodes
    .filter((node) => node.availableForSale)
    .map((node) => Number(node.price.amount))
    .filter((amount) => Number.isFinite(amount) && amount > 0);
  const pricePool = availablePrices.length
    ? availablePrices
    : variantNodes
        .map((node) => Number(node.price.amount))
        .filter((amount) => Number.isFinite(amount) && amount > 0);
  const currencyCode =
    product.selectedOrFirstAvailableVariant?.price.currencyCode ??
    product.priceRange.minVariantPrice.currencyCode;
  const priceRange = pricePool.length
    ? {
        lowPrice: Math.min(...pricePool),
        highPrice: Math.max(...pricePool),
        currencyCode,
        offerCount: pricePool.length,
      }
    : null;

  return {
    product,
    priceRange,
    // This product's own Etsy reviews and rating, matched by Etsy listing —
    // not the shared `reviews.product_reviews` metafield, which repeated the
    // same reviews across products.
    reviews: ETSY_PRODUCT_REVIEWS[handle] ?? [],
    rating: ETSY_RATINGS_BY_HANDLE[handle] ?? null,
    pageContent,
    upsellGroupsData,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context, params}: Route.LoaderArgs) {
  const {handle} = params;

  // Recommendations sit below the reviews, so they never block the first byte.
  // They are keyed by handle rather than product id, which lets the request
  // start now, in parallel with the product queries, instead of after them.
  // Bots still get them in the HTML: entry.server waits for `allReady`.
  const recommendations = handle
    ? context.storefront
        .query(PRODUCT_RECOMMENDATIONS_QUERY, {
          variables: {handle},
          cache: context.storefront.CacheCustom({
            mode: 'public',
            maxAge: 300,
            staleWhileRevalidate: 3600,
          }),
        })
        .then(({productRecommendations}) =>
          filterHiddenProducts(productRecommendations ?? []).slice(0, 4),
        )
        .catch((error: Error) => {
          console.error(error);
          return [];
        })
    : Promise.resolve([]);

  return {recommendations};
}

export default function Product() {
  const {product, reviews, rating, pageContent, recommendations, upsellGroupsData} =
    useLoaderData<typeof loader>();
  const category = collectionLinkForHandles(
    product.collections.nodes.map((node) => node.handle),
  );

  const sliderOptionOverrides: string[] | null = (() => {
    try {
      const value = product.sliderOptions?.value;
      return value ? (JSON.parse(value) as string[]) : null;
    } catch {
      return null;
    }
  })();

  // Optimistically selects a variant with given available variant information
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  // Deliberately NOT calling Hydrogen's `useSelectedOptionInUrlParam` here —
  // it `history.replaceState`s the default variant's full option set into
  // the URL on every mount, silently, with no navigation or loader re-run.
  // That fights `ProductForm`'s "nothing shown as selected until the shopper
  // picks" rule (ADR-0024): a shopper landing on a plain `/products/<handle>`
  // link saw nothing selected, but the address bar had already gained every
  // option param behind their back — so an immediate page refresh (with no
  // pick made) flipped the page to "every option selected", which read as a
  // bug. The URL only gains option params from `ProductForm`'s own
  // `navigate(...)` calls now, which happen exactly when the shopper picks.

  // Get the product options array
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  // Until the shopper picks any option, show the product card's
  // "From <lowest price>"; once they pick one, show the selected variant's real
  // price. Starts true on server and client alike unless the link already names
  // the options (mirrors ProductForm's `noneChosen`).
  const [searchParams] = useSearchParams();
  const [priceIsFrom, setPriceIsFrom] = useState(
    () =>
      productOptions.some((o) => o.optionValues.length > 1) &&
      !searchParams.has('variant') &&
      !productOptions.some((o) => searchParams.has(o.name)),
  );

  // A link written in cm (or inches) flips the unit toggle to match, so the
  // option it names is shown as selected without any clicks.
  const {unit, setUnit} = useUnitSystem();
  useEffect(() => {
    const linkUnit = unitFromSearchParams(searchParams);
    if (linkUnit && linkUnit !== unit) setUnit(linkUnit);
    // Only on arrival: later toggling by the shopper must not be undone.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {title, descriptionHtml} = product;
  const descriptionSummary = getDescriptionSummary(descriptionHtml);

  const [requestedQuantity, setQuantity] = useState(1);
  // Never exceed stock — also re-clamps when a variant with less stock is picked.
  const stockLimit = getStockLimit(selectedVariant);
  const quantity = Math.max(
    1,
    stockLimit === null ? requestedQuantity : Math.min(requestedQuantity, stockLimit),
  );

  const [selectedUpsells, setSelectedUpsells] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        upsellGroupsData.map(({group}) => [group.id, group.defaultOptionKey]),
      ),
  );

  function handleUpsellChange(groupId: string, optionKey: string) {
    setSelectedUpsells((prev) => ({...prev, [groupId]: optionKey}));
  }

  const selectedUpsellEntries = upsellGroupsData.map(({group, options}) => {
    const selected =
      options.find((o) => o.option.key === selectedUpsells[group.id]) ??
      options[0];
    return {group, selected};
  });

  const cartLines = selectedVariant
    ? [
        {
          merchandiseId: selectedVariant.id,
          quantity,
          selectedVariant,
          attributes: selectedUpsellEntries.map(({group, selected}) => ({
            key: group.label,
            value: selected.option.label,
          })),
        },
        // A £0 surcharge is not a purchase: no cart line (so it never counts in
        // the cart quantity or lingers after the product is removed). The
        // choice still travels on the main line's `attributes` above.
        ...selectedUpsellEntries.flatMap(({group, selected}) =>
          selected.variant && parseFloat(selected.variant.price.amount) > 0
            ? [
                {
                  merchandiseId: selected.variant.id,
                  quantity,
                  selectedVariant: selected.variant,
                  attributes: [
                    {key: 'Upsell group', value: group.label},
                    {key: 'Upsell option', value: selected.option.label},
                    {key: 'Surcharge for', value: title},
                  ],
                },
              ]
            : [],
        ),
      ]
    : [];

  const galleryItems = useMemo(() => {
    const mediaNodes = product.media?.nodes ?? [];
    const mediaImages = mediaNodes
      .filter(
        (m): m is Extract<typeof mediaNodes[number], {__typename: 'MediaImage'}> =>
          m.__typename === 'MediaImage' && !!m.image,
      )
      .map((m) => ({
        __typename: 'Image' as const,
        id: m.id,
        url: m.image!.url,
        altText: m.image!.altText,
        width: m.image!.width,
        height: m.image!.height,
      }));
    const modelMedia = mediaNodes.filter(
      (m): m is Extract<typeof mediaNodes[number], {__typename: 'Model3d'}> =>
        m.__typename === 'Model3d' && !!m.sources?.length,
    );

    const galleryImages = [
      ...(selectedVariant?.image ? [selectedVariant.image] : []),
      ...mediaImages.filter((img) => img.url !== selectedVariant?.image?.url),
    ];

    return [
      ...galleryImages.map((image) => ({
        type: 'image' as const,
        key: image.id ?? image.url,
        image,
      })),
      ...modelMedia.map((m) => ({type: 'model' as const, key: m.id, alt: m.alt, sources: m.sources})),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.media, selectedVariant?.image?.id, selectedVariant?.image?.url]);

  type GalleryItem = (typeof galleryItems)[number];
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(galleryItems[0] ?? null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages = useMemo(
    () =>
      galleryItems
        .filter((item): item is Extract<GalleryItem, {type: 'image'}> => item.type === 'image')
        .map((item) => ({src: item.image.url, alt: item.image.altText || title})),
    [galleryItems, title],
  );

  function openLightboxFor(item: GalleryItem | null | undefined) {
    if (!item || item.type !== 'image') return;
    const index = lightboxImages.findIndex((img) => img.src === item.image.url);
    if (index !== -1) setLightboxIndex(index);
  }
  const [showSticky, setShowSticky] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedVariant?.image) {
      const image = selectedVariant.image;
      setActiveItem({type: 'image', key: image.id ?? image.url, image});
    }
  }, [selectedVariant?.id, selectedVariant?.image]);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    // Only stick once the CTA has scrolled above the viewport — "not intersecting"
    // is also true before the user has scrolled down to it at all (e.g. a tall
    // options form pushes it below the fold on load), which would show the bar
    // immediately instead of only after the real button scrolls out of view.
    const obs = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      {threshold: 0},
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }

  function scrollToSlide(i: number) {
    const track = carouselRef.current;
    if (!track) return;
    const start = track.scrollLeft;
    const target = track.clientWidth * i;
    const distance = target - start;
    const duration = 420;
    let startTime: number | null = null;

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp: number) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      track!.scrollLeft = start + distance * easeInOutCubic(progress);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function handleCarouselScroll() {
    const track = carouselRef.current;
    if (!track) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setCarouselIndex(index);
  }

  return (
    <EditToolbarProvider
      slug={PRODUCT_SLUG}
      initialState={pageContent}
      label="Product page copy"
    >
      <div className="archive-page">
        <Breadcrumbs
          items={[
            category
              ? {label: category.label, to: category.to}
              : {label: 'Categories', to: '/collections/all'},
            {label: title},
          ]}
        />

        {/* PDP */}
        <section className="pdp">
          <div className="pdp-wrap">
            <motion.div
              key={product.id}
              className="pdp-grid"
              // No fade-in: the server HTML would carry `opacity: 0` until the
              // client hydrates, and the gallery image (the LCP element) does
              // not count as painted while invisible.
              initial={false}
              animate={{opacity: 1, transform: 'translateY(0px)'}}
              transition={{duration: DURATION, ease: EASE_OUT}}
            >
              {/* Gallery slider */}
              <div className="pdp-carousel">
                <div className="pdp-carousel-stage">
                <div
                  className="pdp-carousel-track"
                  ref={carouselRef}
                  onScroll={handleCarouselScroll}
                >
                  {galleryItems.map((item, index) => (
                    <div key={item.key} className="pdp-carousel-slide">
                      {item.type === 'model' ? (
                        <ProductModel3D sources={item.sources} alt={item.alt ?? title} />
                      ) : (
                        <button
                          type="button"
                          className="pdp-zoom-btn reset"
                          onClick={() => openLightboxFor(item)}
                          aria-label="View full image"
                        >
                          <ProductImage image={item.image} priority={index === 0} />
                        </button>
                      )}
                      {selectedVariant?.availableForSale === false && (
                        <span className="pdp-ribbon">Sold Out</span>
                      )}
                    </div>
                  ))}
                </div>
                {galleryItems.length > 1 && (
                  <>
                    <div className="pdp-carousel-arrows">
                      <button
                        className="pdp-carousel-arrow"
                        onClick={() => scrollToSlide(Math.max(0, carouselIndex - 1))}
                        aria-label="Previous image"
                        disabled={carouselIndex === 0}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                      </button>
                      <button
                        className="pdp-carousel-arrow"
                        onClick={() => scrollToSlide(Math.min(galleryItems.length - 1, carouselIndex + 1))}
                        aria-label="Next image"
                        disabled={carouselIndex === galleryItems.length - 1}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </button>
                    </div>
                  </>
                )}
                </div>
                {galleryItems.length > 1 && (
                  <div className="pdp-carousel-dots">
                    {galleryItems.map((item, i) => (
                      <button
                        key={item.key}
                        className={`pdp-carousel-dot${carouselIndex === i ? ' active' : ''}`}
                        onClick={() => scrollToSlide(i)}
                        aria-label={item.type === 'model' ? '3D model' : `Image ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Gallery — desktop only */}
              <div className="pdp-gallery">
                <div className="pdp-thumbs">
                  {galleryItems.map((item) => (
                    <button
                      key={item.key}
                      className={`pdp-thumb${activeItem?.key === item.key ? ' active' : ''}`}
                      onClick={() => setActiveItem(item)}
                    >
                      {item.type === 'model' ? (
                        <>
                          <ProductModel3D
                            sources={item.sources}
                            alt={item.alt ?? title}
                            interactive={false}
                          />
                          <span className="pdp-thumb-3d" aria-hidden="true">
                            <i className="ti ti-cube" />
                          </span>
                        </>
                      ) : (
                        <ProductImage image={item.image} sizes="88px" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="pdp-main-img">
                  {activeItem?.type === 'model' ? (
                    <ProductModel3D sources={activeItem.sources} alt={activeItem.alt ?? title} />
                  ) : (
                    <button
                      type="button"
                      className="pdp-zoom-btn reset"
                      onClick={() => openLightboxFor(activeItem)}
                      aria-label="View full image"
                    >
                      <ProductImage
                        image={activeItem?.image ?? selectedVariant?.image}
                        priority
                      />
                    </button>
                  )}
                  {selectedVariant?.availableForSale === false && (
                    <span className="pdp-ribbon">Sold Out</span>
                  )}
                </div>
              </div>

              {lightboxIndex !== null && (
                <Lightbox
                  images={lightboxImages}
                  index={lightboxIndex}
                  onClose={() => setLightboxIndex(null)}
                  onNavigate={setLightboxIndex}
                />
              )}

              {/* Info */}
              <StaggerGroup className="pdp-info">
                <StaggerItem className="pdp-rating-row">
                  {/* This product's own Etsy rating; a product with no matching
                      Etsy reviews shows no stars, only a link to the shop's. */}
                  {rating ? (
                    <>
                      <span className="pdp-rating-stars">★★★★★</span>
                      <span>
                        {rating.average.toFixed(1)} / 5 ({rating.count} on Etsy)
                      </span>
                      <span className="pdp-rating-sep">·</span>
                    </>
                  ) : null}
                  <a href="#reviews" className="pdp-rating-link">
                    {rating ? 'See reviews' : 'See shop reviews'}
                  </a>
                </StaggerItem>
                <StaggerItem>
                  <h1>{title}</h1>
                </StaggerItem>
                <StaggerItem className="pdp-highlights">
                  <span className="pdp-highlight-item">
                    <i className="ti ti-tree" aria-hidden="true" />
                    Made from solid oak
                  </span>
                  <span className="pdp-highlight-item">
                    <i className="ti ti-certificate" aria-hidden="true" />
                    Handcrafted in our workshop
                  </span>
                  <span className="pdp-highlight-item">
                    <i className="ti ti-package" aria-hidden="true" />
                    Free UK delivery included
                  </span>
                </StaggerItem>
                <StaggerItem className="pdp-price-big">
                  <ProductPrice
                    price={selectedVariant?.price}
                    compareAtPrice={selectedVariant?.compareAtPrice}
                    from={priceIsFrom}
                  />
                </StaggerItem>
                {descriptionSummary && (
                  <StaggerItem>
                    <div className="pdp-sub" dangerouslySetInnerHTML={{__html: descriptionSummary}} />
                  </StaggerItem>
                )}

                <StaggerItem className="pdp-urgency">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Made to order
                </StaggerItem>

                <StaggerItem>
                  <div ref={ctaRef}>
                    <ProductForm
                      productOptions={productOptions}
                      selectedVariant={selectedVariant}
                      product={product}
                      lines={cartLines}
                      upsellGroupsData={upsellGroupsData}
                      selectedUpsells={selectedUpsells}
                      onUpsellChange={handleUpsellChange}
                      quantity={quantity}
                      onQuantityChange={setQuantity}
                      sliderOptionOverrides={sliderOptionOverrides}
                      onNoneChosenChange={setPriceIsFrom}
                    />
                  </div>
                </StaggerItem>

                <ProductGuarantees />
                <ProductAssurances leadTime={LEAD_TIME} />

                {/* Accordion */}
                <div className="pdp-accordion">
                  <details className="pdp-acc" open>
                    <summary>
                      Product Details <svg className="pdp-acc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </summary>
                    <div className="pdp-acc-body" dangerouslySetInnerHTML={{__html: descriptionHtml}} />
                  </details>
                  <details className="pdp-acc">
                    <summary>
                      Production &amp; Delivery <svg className="pdp-acc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </summary>
                    <div className="pdp-acc-body">
                      Each piece is made to order in our workshop, and dispatched within up to 5 days. Your order is carefully packed and sent by courier, with free UK delivery included, and delivery takes 2–3 working days.
                    </div>
                  </details>
                  <details className="pdp-acc">
                    <summary>
                      Care &amp; Finish <svg className="pdp-acc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </summary>
                    <div className="pdp-acc-body">
                      Wipe with a soft cloth; re-oil every 18 months. Keep away from direct heat and standing water and the oak will only look better with age.
                    </div>
                  </details>
                </div>
              </StaggerGroup>
            </motion.div>

            {/* Main benefits */}
              <div className="pdp-specs">
                <Reveal className="pdp-specs-head">
                  <div>
                    <h2 className="pdp-specs-title">The honest specifications.</h2>
                  </div>
                </Reveal>
              <StaggerGroup className="pdp-specs-grid">
                <StaggerItem className="pdp-spec-card">
                  <svg className="pdp-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V12"/><path d="M17 8l-5-6-5 6h3l-3 4h4l-3 4h8l-3-4h4l-3-4z"/></svg>
                  <div className="pdp-spec-label">Wood</div>
                  <div className="pdp-spec-val">Solid European Oak</div>
                  <div className="pdp-spec-sub">Natural grain, unique character</div>
                </StaggerItem>
                <StaggerItem className="pdp-spec-card">
                  <svg className="pdp-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 12l-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25a2.4 2.4 0 0 1-.7-1.7V7.86L16.24 5.1a6 6 0 0 0-8.48 0L7 5.86l2.42 2.42a2.4 2.4 0 0 1 .7 1.7v.88l1.25 1.25"/></svg>
                  <div className="pdp-spec-label">Craftsmanship</div>
                  <div className="pdp-spec-val">Made in Our Workshop</div>
                  <div className="pdp-spec-sub">Shaped, sanded and finished</div>
                </StaggerItem>
                <StaggerItem className="pdp-spec-card">
                  <svg className="pdp-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                  <div className="pdp-spec-label">Delivery</div>
                  <div className="pdp-spec-val">Free UK Delivery</div>
                  <div className="pdp-spec-sub">Carefully packed for transit</div>
                </StaggerItem>
                <StaggerItem className="pdp-spec-card">
                  <svg className="pdp-spec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>
                  <div className="pdp-spec-label">Options</div>
                  <div className="pdp-spec-val">Sizes &amp; Oil Finishes</div>
                  <div className="pdp-spec-sub">Choose what suits your home</div>
                </StaggerItem>
              </StaggerGroup>
            </div>

            {/* Maker strip */}
            <Reveal className="maker">
              <div className="ph">
                {selectedVariant?.image && (
                  <ProductImage image={selectedVariant.image} />
                )}
              </div>
              <div>
                <div className="ey">Our workshop</div>
                <h2>
                  Crafted with <em>care and precision</em>.
                </h2>
                <p>
                  We make each piece from solid European oak, shaping, sanding and oiling it in our own workshop. We work with the timber’s natural grain, knots and texture, giving every finished piece its own character. Choose your size and oil finish to create a piece that suits your home.
                </p>
                <div className="sig">— Craft Wood Furniture</div>
              </div>
            </Reveal>

          </div>
        </section>

        {category && (
          <div className="archive-wrap pdp-guides">
            <RelatedLinks
              title="Buying and fitting guides"
              label="Buying and fitting guides"
              links={COLLECTION_CONTENT[category.to.replace('/collections/', '')]?.guides ?? []}
            />
          </div>
        )}

        <ReviewsSection reviews={reviews} rating={rating} />

        {/* Related */}
        <Suspense fallback={null}>
          <Await resolve={recommendations}>
            {(items) =>
              items.length > 0 && (
              <div className="pdp-related">
                <Reveal className="related-head">
                  <div>
                    <h2>Recommended for you.</h2>
                  </div>
                  <Link to="/collections/all">
                    Browse all pieces <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </Link>
                </Reveal>
                <StaggerGroup className="pgrid">
                  {items.map((rec) => (
                    <StaggerItem key={rec.id}>
                      <ProductItem product={rec} loading="lazy" />
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
              )
            }
          </Await>
        </Suspense>

        <div className={`pdp-sticky-bar${showSticky ? ' visible' : ''}`} aria-hidden={!showSticky}>
          <div className="pdp-sticky-inner">
            <div className="pdp-sticky-info">
              <span className="pdp-sticky-title">{title}</span>
              <span className="pdp-sticky-price">
                <ProductPrice
                  price={selectedVariant?.price}
                  compareAtPrice={selectedVariant?.compareAtPrice}
                  from={priceIsFrom}
                />
              </span>
            </div>
            <div className="pdp-atc-wrap">
              {/* Sends the shopper back up to the real buy box (variant options,
                  quantity, upsells) instead of adding the current selection
                  blind from the bottom of the page. */}
              <button
                type="button"
                className="btn btn-primary btn-pill pdp-atc-btn"
                onClick={scrollToTop}
              >
                {selectedVariant?.availableForSale ? 'Order now' : 'Sold out'}
              </button>
            </div>
          </div>
        </div>


        <Analytics.ProductView
          data={{
            products: [
              {
                id: product.id,
                title: product.title,
                price: selectedVariant?.price.amount || '0',
                vendor: product.vendor,
                variantId: selectedVariant?.id || '',
                variantTitle: selectedVariant?.title || '',
                quantity: 1,
              },
            ],
          }}
        />
      </div>
      <EditToolbar />
    </EditToolbarProvider>
  );
}

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    quantityAvailable
    currentlyNotInStock
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    barcode
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    tags
    vendor
    handle
    collections(first: 10) {
      nodes {
        handle
      }
    }
    descriptionHtml
    description
    priceRange {
      minVariantPrice { amount currencyCode }
    }
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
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
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    media(first: 25) {
      nodes {
        __typename
        ... on MediaImage {
          id
          image {
            url
            altText
            width
            height
          }
        }
        ... on Model3d {
          id
          alt
          sources {
            url
            format
            mimeType
            filesize
          }
        }
      }
    }
    sliderOptions: metafield(namespace: "custom", key: "slider_options") {
      value
    }
    addonProducts: metafield(namespace: "custom", key: "addon_products") {
      references(first: 10) {
        nodes {
          __typename
          ... on Product {
            id
            title
            addonLabel: metafield(namespace: "custom", key: "addon_label") {
              value
            }
            addonFreeOption: metafield(namespace: "custom", key: "addon_free_option") {
              value
            }
            variants(first: 20) {
              nodes {
                ...ProductVariant
              }
            }
          }
        }
      }
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_RECOMMENDATIONS_QUERY = `#graphql
  query ProductRecommendations($handle: String!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    productRecommendations(productHandle: $handle) {
      id
      title
      handle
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
      featuredImage { id altText url width height }
      images(first: 4) {
        nodes { id url altText width height }
      }
      priceRange {
        minVariantPrice { amount currencyCode }
        maxVariantPrice { amount currencyCode }
      }
      compareAtPriceRange {
        minVariantPrice { amount currencyCode }
      }
    }
  }
` as const;

/** The dispatch time shown on every product page. Coded, not read from a
 *  `custom.lead_time` metafield: a stale Shopify value ("5–10 working days")
 *  once contradicted the shipping policy on 11 live products. */
const LEAD_TIME = 'Dispatch up to 5 days';

/** Every variant's options, price and availability — enough to pick the page's
 *  opening variant before the full product query runs. */
const LINKED_VARIANT_QUERY = `#graphql
  query LinkedVariant(
    $country: CountryCode
    $id: ID!
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    node(id: $id) {
      __typename
      ... on ProductVariant {
        id
        availableForSale
        price {
          amount
        }
        selectedOptions {
          name
          value
        }
        product {
          handle
        }
      }
    }
  }
` as const;

const PRODUCT_VARIANTS_QUERY = `#graphql
  query ProductVariants(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      options {
        name
        optionValues {
          name
        }
      }
      variants(first: 250) {
        nodes {
          id
          availableForSale
          price {
            amount
          }
          selectedOptions {
            name
            value
          }
        }
      }
    }
  }
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;

