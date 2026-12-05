import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';
import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';
import {CookiePreferencesButton} from '~/components/CookiePreferencesButton';
import {SocialLinks} from '~/components/SocialLinks';
import {
  BLOG_LABEL,
  COMPANY,
  COMPANY_LEGAL_LINE,
  CONTACT_PHONE_DISPLAY,
  FLAGSHIP_PAGE_ROUTES,
} from '~/lib/site';
import {ALL_COLLECTION_LINKS} from '~/lib/internalLinks';

interface FooterProps {
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  publicStoreDomain: string;
}

/**
 * Only routes that actually resolve belong here. The previous list linked to a
 * dozen `/pages/*` handles that have no Shopify page behind them (materials,
 * process, bespoke, showroom, guarantee, delivery, trial, care, repairs) plus
 * two collections and a gift-card product that do not exist — every one of them
 * a 404. Add a link back only once its page is live.
 */
const FOOTER_COLS = [
  {
    heading: 'Shop',
    links: [
      {title: 'All products', url: '/collections/all'},
      {title: 'By category', url: '/collections'},
      ...ALL_COLLECTION_LINKS.map((link) => ({
        title: link.label,
        url: link.to,
      })),
    ],
  },
  {
    heading: 'Workshop',
    links: [
      {title: 'About Us', url: FLAGSHIP_PAGE_ROUTES.about},
      {title: BLOG_LABEL, url: '/blogs'},
    ],
  },
  {
    heading: 'Care',
    links: [{title: 'Contact', url: FLAGSHIP_PAGE_ROUTES.contact}],
  },
];

/** Shopify's written policies (Admin → Settings → Policies), served by
 *  `policies.$handle.tsx`. Legal notice is left out until one is set there —
 *  an unset policy 404s. */
const POLICY_LINKS = [
  {title: 'Returns & refunds', url: '/policies/refund-policy'},
  {title: 'Shipping', url: '/policies/shipping-policy'},
  {title: 'Privacy', url: '/policies/privacy-policy'},
  {title: 'Terms', url: '/policies/terms-of-service'},
  {title: 'Contact information', url: '/policies/contact-information'},
];

export function Footer({
  footer: footerPromise,
  header,
  publicStoreDomain,
}: FooterProps) {
  return (
    <Suspense>
      <Await resolve={footerPromise}>
        {(footer) => (
          <footer className="site-footer">
            <div className="footer-inner">
              {/* Brand column */}
              <div className="footer-brand-col">
                <NavLink to="/" className="footer-logo-link">
                  <img
                    src="/logo.svg"
                    alt={header.shop.name}
                    className="footer-logo-img"
                    loading="lazy"
                    width={679}
                    height={192}
                  />
                </NavLink>
                <p className="footer-tagline">
                  Solid-timber furniture, cut, joined and finished by hand in
                  our own workshop. No flat-pack, no veneers — just timber, time
                  and patience.
                </p>
                <div className="footer-socials">
                  <SocialLinks linkClassName="footer-social-btn" />
                </div>
              </div>

              {/* Link columns */}
              {FOOTER_COLS.map((col) => (
                <div key={col.heading} className="footer-nav-col">
                  <div className="footer-col-heading">{col.heading}</div>
                  <ul className="footer-col-links">
                    {col.links.map((link) => (
                      <li key={link.url}>
                        <NavLink prefetch="intent" to={link.url}>
                          {link.title}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="footer-bottom">
              <div className="footer-bottom-inner">
                <span className="footer-copy">© {COMPANY.legalName}</span>
                <nav className="footer-bottom-links" aria-label="Policies">
                  {POLICY_LINKS.map((link) => (
                    <NavLink key={link.url} prefetch="intent" to={link.url}>
                      {link.title}
                    </NavLink>
                  ))}
                  <CookiePreferencesButton />
                </nav>
              </div>
              <p className="footer-legal">
                {COMPANY_LEGAL_LINE} · {CONTACT_PHONE_DISPLAY}
              </p>
            </div>
          </footer>
        )}
      </Await>
    </Suspense>
  );
}
