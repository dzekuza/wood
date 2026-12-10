import {ServerRouter} from 'react-router';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import {
  createContentSecurityPolicy,
  type HydrogenRouterContextProvider,
} from '@shopify/hydrogen';
import type {EntryContext} from 'react-router';
import {isPublicHost} from '~/lib/site';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  context: HydrogenRouterContextProvider,
) {
  const {nonce, header, NonceProvider} = createContentSecurityPolicy({
    shop: {
      checkoutDomain: context.env.PUBLIC_CHECKOUT_DOMAIN,
      storeDomain: context.env.PUBLIC_STORE_DOMAIN,
    },
    scriptSrc: [
      "'self'",
      "'wasm-unsafe-eval'", // Required for @google/model-viewer 3D renderer (WebAssembly)
      'https://cdn.shopify.com',
      'https://www.googletagmanager.com', // GA4 (gtag.js), loaded after consent
      'https://connect.facebook.net', // Meta pixel, loaded after consent
    ],
    connectSrc: [
      "'self'",
      'https://www.googletagmanager.com',
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://stats.g.doubleclick.net', // GA4 remarketing / Ads audiences
      'https://*.doubleclick.net',
      'https://www.google.com',
      'https://www.google.lt', 'https://www.google.co.uk',
      'https://connect.facebook.net',
      'https://www.facebook.com',
    ],
    // Meta pixel posts long events through a hidden iframe form. Setting
    // frame-src replaces the default-src fallback, so repeat its sources.
    frameSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'https://shopify.com',
      'https://www.facebook.com',
    ],
    workerSrc: [
      "'self'",
      'blob:', // Required for @google/model-viewer web workers
    ],
    styleSrc: ["'self'", "'unsafe-inline'", 'https://cdn.shopify.com', 'https://fonts.googleapis.com', 'http://localhost:*'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com', 'https://cdn.shopify.com'],
    imgSrc: ["'self'", 'data:', 'https://cdn.shopify.com', 'https://shopify.com', 'http://localhost:*', 'https://*.google-analytics.com', 'https://www.googletagmanager.com', 'https://*.doubleclick.net', 'https://www.google.com', 'https://www.google.lt', 'https://www.google.co.uk', 'https://www.facebook.com'],
  });

  const body = await renderToReadableStream(
    <NonceProvider>
      <ServerRouter
        context={reactRouterContext}
        url={request.url}
        nonce={nonce}
      />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    },
  );

  if (isbot(request.headers.get('user-agent'))) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  // Hydrogen's default `frame-ancestors 'none'` blocks the local dev server
  // inside Ship Studio's preview iframe. Relax it on localhost only; every
  // deployed host keeps the clickjacking protection.
  const {hostname} = new URL(request.url);
  const isLocalhost =
    hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
  responseHeaders.set(
    'Content-Security-Policy',
    isLocalhost ? header.replace("frame-ancestors 'none'", 'frame-ancestors *') : header,
  );
  // Header, not robots.txt Disallow: Google must be able to crawl a page to see noindex.
  if (!isPublicHost(new URL(request.url).hostname)) {
    responseHeaders.set('X-Robots-Tag', 'noindex, nofollow');
  }

  // A failed render is temporary: 503 asks crawlers to come back instead of
  // indexing the error screen or dropping the page.
  if (responseStatusCode === 500) {
    responseStatusCode = 503;
    responseHeaders.set('Retry-After', '120');
  }

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
