import type {TopBarQuery} from 'storefrontapi.generated';

/**
 * The thin promo strip above the header (`<TopBar>`). Lives in its own
 * singleton metaobject — `announcement_bar` (handle "main") — so the shop
 * owner can turn it on/off and edit its text and link from Admin → Content →
 * Metaobjects without a deploy. See `scripts/setup-announcement-bar-metaobject.mjs`
 * for the one-time Admin setup.
 *
 * Off by default (`enabled: false`): a store that never configures it renders
 * nothing, not an empty bar.
 */
export interface TopBarContent {
  enabled: boolean;
  message: string;
  link: string | null;
}

export const TOP_BAR_DEFAULTS: TopBarContent = {
  enabled: false,
  message: '',
  link: null,
};

type MetaobjectField = {value?: string | null} | null | undefined;

function text(field: MetaobjectField): string {
  return field?.value?.trim() ?? '';
}

export function buildTopBarContent(
  data: TopBarQuery | undefined,
): TopBarContent {
  const bar = data?.topBar;
  if (!bar) return TOP_BAR_DEFAULTS;

  const enabled = bar.enabled?.value?.trim().toLowerCase() === 'true';
  const message = text(bar.message);
  const link = text(bar.link);

  // A bar with the switch on but no copy would render an empty strip —
  // treat that the same as switched off.
  return {
    enabled: enabled && message.length > 0,
    message,
    link: link || null,
  };
}

export const TOP_BAR_QUERY = `#graphql
  query TopBar {
    topBar: metaobject(handle: {type: "announcement_bar", handle: "main"}) {
      enabled: field(key: "enabled") { value }
      message: field(key: "message") { value }
      link: field(key: "link") { value }
    }
  }
` as const;
