import {useEffect, useRef} from 'react';
import {AnalyticsEvent, useAnalytics} from '@shopify/hydrogen';
import {whenIdleAfterLoad} from '~/lib/when-idle';

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

type MetaWindow = Window & {fbq?: Fbq; _fbq?: Fbq};

const FBEVENTS_SRC = 'https://connect.facebook.net/en_US/fbevents.js';
const CONSENT_EVENT = 'visitorConsentCollected';

/** Meta's standard base-code queue; fbevents.js drains it once loaded. */
function installPixel(pixelId: string) {
  const w = window as MetaWindow;
  if (w.fbq) {
    w.fbq('init', pixelId);
    return;
  }
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  // Page views come from Hydrogen; without this the pixel counts each
  // client-side navigation twice.
  fbq.disablePushState = true;
  w.fbq = fbq;
  w._fbq = fbq;
  fbq('init', pixelId);
  whenIdleAfterLoad(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = FBEVENTS_SRC;
    document.head.appendChild(script);
  });
}

function marketingAllowed() {
  const privacy = window.Shopify?.customerPrivacy;
  return Boolean(
    privacy?.marketingAllowed?.() && privacy.saleOfDataAllowed?.(),
  );
}

/** `gid://shopify/Product/123` -> `123`, the ID Shopify's Meta catalogue uses. */
function numericId(gid: string) {
  return gid.split('/').pop()?.split('?')[0] ?? gid;
}

/** Same content shape the Facebook & Instagram app's pixel sends at checkout. */
function productData(
  productGid: string,
  name: string,
  price: number,
  quantity: number,
  currency: string,
) {
  const id = numericId(productGid);
  return {
    content_ids: [id],
    content_type: 'product_group',
    content_name: name,
    contents: [{id, quantity, item_price: price}],
    currency,
    value: price * quantity,
  };
}

/**
 * Meta (Facebook & Instagram) pixel for the Hydrogen pages. Shopify's app pixel
 * only runs on Shopify-hosted checkout, which keeps sending `InitiateCheckout`
 * and `Purchase`, so those are deliberately not sent here. Loaded only once the
 * visitor has accepted marketing in the privacy banner. Renders nothing and
 * must sit inside `Analytics.Provider`.
 */
export function MetaPixel({pixelId}: {pixelId: string}) {
  const {subscribe, register} = useAnalytics();
  const subscribed = useRef(false);

  useEffect(() => {
    if (subscribed.current) return;
    subscribed.current = true;

    const {ready} = register('Meta Pixel');
    let installed = false;
    let currentUrl: string | null = null;
    let sentPageUrl: string | null = null;

    const send = (event: string, data: Record<string, unknown> = {}) => {
      if (!marketingAllowed()) return false;
      if (!installed) {
        installed = true;
        installPixel(pixelId);
      }
      (window as MetaWindow).fbq?.('trackSingle', pixelId, event, data, {
        eventID: crypto.randomUUID(),
      });
      return true;
    };

    const sendPageView = (url: string) => {
      if (url === sentPageUrl) return;
      if (send('PageView')) sentPageUrl = url;
    };

    subscribe(AnalyticsEvent.PAGE_VIEWED, ({url}) => {
      currentUrl = url;
      sendPageView(url);
    });

    subscribe(AnalyticsEvent.PRODUCT_VIEWED, ({products, shop}) => {
      const product = products[0];
      if (!product) return;
      send(
        'ViewContent',
        productData(
          product.id,
          product.title,
          Number(product.price),
          1,
          shop?.currency ?? 'GBP',
        ),
      );
    });

    subscribe(AnalyticsEvent.SEARCH_VIEWED, ({searchTerm}) => {
      send('Search', {search_string: searchTerm});
    });

    subscribe(AnalyticsEvent.PRODUCT_ADD_TO_CART, ({currentLine, prevLine}) => {
      if (!currentLine) return;
      const {merchandise, cost} = currentLine;
      send(
        'AddToCart',
        productData(
          merchandise.product.id,
          merchandise.product.title,
          Number(cost.amountPerQuantity.amount),
          currentLine.quantity - (prevLine?.quantity ?? 0),
          cost.amountPerQuantity.currencyCode,
        ),
      );
    });

    document.addEventListener(CONSENT_EVENT, () => {
      const allowed = marketingAllowed();
      if (installed) {
        (window as MetaWindow).fbq?.('consent', allowed ? 'grant' : 'revoke');
      }
      if (allowed && currentUrl) sendPageView(currentUrl);
    });

    ready();
  }, [subscribe, register, pixelId]);

  return null;
}
