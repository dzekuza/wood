import {Analytics, getShopAnalytics, useNonce} from '@shopify/hydrogen';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from 'react-router';
import type {Route} from './+types/root';
import {FOOTER_QUERY, HEADER_QUERY} from '~/lib/fragments';
import {SEARCH_SUGGESTIONS_QUERY} from '~/lib/searchSuggestions';
import {buildTopBarContent, TOP_BAR_QUERY} from '~/lib/topBar';
import {EXCLUDE_HIDDEN_PRODUCTS_QUERY} from '~/lib/upsells';
import appStyles from '~/styles/app.css?url';
import {GoogleAnalytics} from './components/GoogleAnalytics';
import {MetaPixel} from '~/components/MetaPixel';
import {PageLayout} from './components/PageLayout';

export type RootLoader = typeof loader;

const FONT_PRELOADS = [
  '/fonts/plus-jakarta-sans-latin.woff2',
  '/fonts/outfit-latin.woff2',
  '/fonts/tabler-icons-subset.woff2',
] as const;

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') return true;

  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) return true;

  // Defaulting to no revalidation for root loader data to improve performance.
  // When using this feature, you risk your UI getting out of sync with your server.
  // Use with caution. If you are uncomfortable with this optimization, update the
  // line below to `return defaultShouldRevalidate` instead.
  // For more details see: https://remix.run/docs/en/main/route/should-revalidate
  return false;
};

/**
 * The main and reset stylesheets are added in the Layout component
 * to prevent a bug in development HMR updates.
 *
 * This avoids the "failed to execute 'insertBefore' on 'Node'" error
 * that occurs after editing and navigating to another page.
 *
 * It's a temporary fix until the issue is resolved.
 * https://github.com/remix-run/remix/issues/9242
 */
export function links() {
  return [
    {rel: 'preconnect', href: 'https://cdn.shopify.com'},
    {rel: 'preconnect', href: 'https://shop.app'},
    // Fonts are self-hosted (see "Brand Fonts" in app.css). Preload only the
    // faces used above the fold, so they start downloading with the HTML
    // instead of waiting for the stylesheet to be parsed. `crossOrigin` is
    // required for font preloads even on the same origin.
    ...FONT_PRELOADS.map((href) => ({
      rel: 'preload',
      href,
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous' as const,
    })),
    {rel: 'icon', href: '/favicon.ico', sizes: '48x48'},
    {rel: 'icon', type: 'image/png', href: '/favicon-48.png', sizes: '48x48'},
    {
      rel: 'icon',
      type: 'image/png',
      href: '/favicon-192.png',
      sizes: '192x192',
    },
    {rel: 'apple-touch-icon', href: '/apple-touch-icon.png'},
  ];
}

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  const {storefront, env} = args.context;

  return {
    ...deferredData,
    ...criticalData,
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    gaMeasurementId: env.PUBLIC_GA_MEASUREMENT_ID,
    metaPixelId: env.PUBLIC_META_PIXEL_ID,
    shop: getShopAnalytics({
      storefront,
      publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
    }),
    consent: {
      checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      withPrivacyBanner: true,
      // localize the privacy banner
      country: args.context.storefront.i18n.country,
      language: args.context.storefront.i18n.language,
    },
  };
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context}: Route.LoaderArgs) {
  const {storefront} = context;

  const [header, topBarData] = await Promise.all([
    storefront.query(HEADER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        headerMenuHandle: 'main-menu', // Adjust to your header menu handle
      },
    }),
    // The bar is cosmetic — a missing/unconfigured metaobject renders no bar
    // rather than failing the whole page.
    storefront
      .query(TOP_BAR_QUERY, {cache: storefront.CacheShort()})
      .catch((error: Error) => {
        console.error(error);
        return undefined;
      }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  return {header, topBar: buildTopBarContent(topBarData)};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  const {storefront, customerAccount, cart} = context;

  // defer the footer query (below the fold)
  const footer = storefront
    .query(FOOTER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        footerMenuHandle: 'footer', // Adjust to your footer menu handle
      },
    })
    .catch((error: Error) => {
      // Log query errors, but don't throw them so the page can still render
      console.error(error);
      return null;
    });

  // deferred so it never blocks time to first byte — only needed once a
  // shopper focuses the header search field
  const searchSuggestions = storefront
    .query(SEARCH_SUGGESTIONS_QUERY, {
      cache: storefront.CacheLong(),
      variables: {query: EXCLUDE_HIDDEN_PRODUCTS_QUERY},
    })
    .catch((error: Error) => {
      console.error(error);
      return null;
    });

  // A cart keeps the currency of the market it was created in. One made before
  // a market change (or before the shopper switched currency) would otherwise
  // keep showing its old currency in the header badge and at checkout, so
  // re-point it at the shopper's current country whenever the two disagree.
  const country = storefront.i18n.country;
  const cartInMarket = cart.get().then(async (current) => {
    if (!current || current.buyerIdentity?.countryCode === country) {
      return current;
    }
    const {cart: updated} = await cart.updateBuyerIdentity({
      countryCode: country,
    });
    return updated ?? current;
  });

  return {
    cart: cartInMarket,
    isLoggedIn: customerAccount.isLoggedIn(),
    footer,
    searchSuggestions,
  };
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();

  return (
    <html lang="en-GB">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="stylesheet" href={appStyles}></link>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  const data = useRouteLoaderData<RootLoader>('root');

  if (!data) {
    return <Outlet />;
  }

  return (
    <Analytics.Provider
      cart={data.cart}
      shop={data.shop}
      consent={data.consent}
    >
      {data.gaMeasurementId && (
        <GoogleAnalytics measurementId={data.gaMeasurementId} />
      )}
      {data.metaPixelId && <MetaPixel pixelId={data.metaPixelId} />}
      <PageLayout {...data}>
        <Outlet />
      </PageLayout>
    </Analytics.Provider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = 'Unknown error';
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="route-error">
      <h1>Oops</h1>
      <h2>{errorStatus}</h2>
      {errorMessage && (
        <fieldset>
          <pre>{errorMessage}</pre>
        </fieldset>
      )}
    </div>
  );
}
