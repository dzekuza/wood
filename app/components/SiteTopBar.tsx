import type {TopBarContent} from '~/lib/topBar';

/**
 * Thin promo strip above the header, controlled entirely from Admin → Content
 * → Metaobjects (see `scripts/setup-announcement-bar-metaobject.mjs`). Renders
 * nothing when switched off or left without a message, so an unconfigured
 * store never reserves layout space for it (no CLS).
 */
export function SiteTopBar({content}: {content: TopBarContent}) {
  if (!content.enabled) return null;

  const text = <span className="site-top-bar-text">{content.message}</span>;

  return (
    <div className="site-top-bar">
      {content.link ? (
        <a className="site-top-bar-link" href={content.link}>
          {text}
        </a>
      ) : (
        text
      )}
    </div>
  );
}
