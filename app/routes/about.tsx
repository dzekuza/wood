import {Link, useLoaderData} from 'react-router';
import type {Route} from './+types/about';
import {Breadcrumbs} from '~/components/Breadcrumbs';
import {EditableText} from '~/components/EditableText';
import {EditToolbar} from '~/components/EditToolbar';
import {EditToolbarProvider} from '~/components/EditToolbarProvider';
import {ABOUT_SLUG} from '~/lib/pageContent';
import {loadPageContentState} from '~/lib/pageContent.server';
import {
  COMPANY,
  COMPANY_ADDRESS_LINE,
  EBAY_STORE_URL,
  ETSY_REVIEWS_URL,
  ETSY_SHOP_URL,
  SITE_NAME,
  STORE_REVIEW_COUNT,
} from '~/lib/site';
import {ETSY_SHOP_RATING} from '~/data/etsy-ratings';
import {seoMeta} from '~/lib/seo';
import {aboutPageJsonLd, breadcrumbJsonLd, organizationJsonLd} from '~/lib/structuredData';

/** Default copy. It matches the published page, so a failed page-content load
 *  never falls back to claims the shop has not confirmed. */
const ABOUT_PILLARS = [
  {
    title: 'Solid oak, nothing else',
    body: 'Every piece starts with solid European oak, chosen for its grain and character. No veneers, no MDF, no chipboard.',
  },
  {
    title: 'Made to your size',
    body: 'Choose your size, a surface style from smooth sanded to heavily worked, and one of six oil finishes. We shape and finish each piece to your order.',
  },
  {
    title: 'Built to last',
    body: 'We make furniture for daily wear, future repairs, and long ownership rather than seasonal replacement.',
  },
];

const ABOUT_FACTS = [
  {value: 'up to 5', label: 'days to dispatch, then 2–3 working days delivery'},
  {value: String(COMPANY.makingSince), label: 'making oak furniture since'},
  {value: '6', label: 'oak oil finishes to choose from'},
  {value: '£0', label: 'UK delivery, on every order'},
];

const ABOUT_TITLE = `About the Workshop | ${SITE_NAME}`;
const ABOUT_DESCRIPTION =
  'Craft Wood Furniture has made solid oak furniture in Tonypandy, South Wales since 2017: mantel beams, shelves, coat racks and tables, made to order.';

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    path: '/about',
    jsonLd: [
      aboutPageJsonLd({name: ABOUT_TITLE, description: ABOUT_DESCRIPTION, path: '/about'}),
      organizationJsonLd(),
      breadcrumbJsonLd([{name: 'About', path: '/about'}]),
    ],
  });

export async function loader({context, request}: Route.LoaderArgs) {
  return {
    pageContent: await loadPageContentState(context, request, ABOUT_SLUG),
  };
}

export default function AboutPage() {
  const {pageContent} = useLoaderData<typeof loader>();

  return (
    <EditToolbarProvider slug={ABOUT_SLUG} initialState={pageContent} label="About page copy">
      <div className="archive-page">
        <Breadcrumbs items={[{label: 'About'}]} />
        <div className="archive-hero">
          <div className="archive-wrap">
            <div className="archive-hero-inner">
              <EditableText as="h1" className="archive-hero-title" field="about.hero.heading">
                Made by hand, at Craft Wood Furniture.
              </EditableText>
            </div>
            <EditableText as="p" className="archive-hero-blurb" field="about.hero.blurb">
                We’ve been making solid oak furniture in Tonypandy, South Wales since 2017, and
                became CRAFTWOOD FURNITURE LTD in 2019. We make oak mantel beams, shelves, coat racks
                and tables to order. Choose your dimensions and finish for a practical piece with its own
                natural character.
              </EditableText>
          </div>
        </div>

        <section className="section-white">
          <div className="archive-wrap">
            <div className="story-grid">
              <div className="story-copy">
                <EditableText as="h2" className="title" field="about.story.heading">
                  Furniture should feel honest before it feels impressive.
                </EditableText>
                <EditableText as="p" field="about.story.body1">
                We make solid oak pieces that let the timber speak for itself: the grain, the knots
                  and the character of every board. Each mantel beam, shelf and coat rack is cut, shaped,
                  sanded and oiled in our workshop in Tonypandy, South Wales, to the size and finish you choose.
              </EditableText>
                <EditableText as="p" field="about.story.body2">
                Where a piece needs brackets, hooks, legs or fixings, we use simple, sturdy hardware
                  that does its job and keeps the focus on the oak.
              </EditableText>
              </div>
              <div className="story-panel">
                {ABOUT_FACTS.map((fact, index) => (
                  <div key={fact.label} className="story-stat">
                    <EditableText
                      as="span"
                      className="story-stat-value"
                      field={`about.facts.${index}.value`}
                    >
                      {fact.value}
                    </EditableText>
                    <EditableText
                      as="span"
                      className="story-stat-label"
                      field={`about.facts.${index}.label`}
                    >
                      {fact.label}
                    </EditableText>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-white-cont">
          <div className="archive-wrap">
            <div className="shead">
              <div>
                <EditableText as="h2" className="title" field="about.pillars.heading">
                A small workshop. Made to order. Delivered in days.
              </EditableText>
              </div>
            </div>
            <div className="story-pillars">
              {ABOUT_PILLARS.map((pillar, index) => (
                <article key={pillar.title} className="story-card">
                  <EditableText as="h3" field={`about.pillars.${index}.title`}>
                    {pillar.title}
                  </EditableText>
                  <EditableText as="p" field={`about.pillars.${index}.body`}>
                    {pillar.body}
                  </EditableText>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-white-cont">
          <div className="archive-wrap">
            <div className="shead">
              <div>
                <h2 className="title">One workshop, everywhere you find us.</h2>
              </div>
            </div>
            <div className="story-pillars">
              <article className="story-card">
                <h3>Registered in Wales</h3>
                <p>
                  {SITE_NAME} trades as {COMPANY.legalName} (Company no. {COMPANY.companyNumber}, VAT no.{' '}
                  {COMPANY.vatNumber}), registered at {COMPANY_ADDRESS_LINE}.
                </p>
              </article>
              <article className="story-card">
                <h3>Our Etsy shop</h3>
                <p>
                  Many customers know us as{' '}
                  <a href={ETSY_SHOP_URL} target="_blank" rel="noreferrer">
                    CraftWoodFurniture on Etsy
                  </a>
                  , where we hold a {ETSY_SHOP_RATING.average.toFixed(2)}★ rating across{' '}
                  <a href={ETSY_REVIEWS_URL} target="_blank" rel="noreferrer">
                    {STORE_REVIEW_COUNT.toLocaleString('en-GB')} verified reviews
                  </a>
                  . It is the exact same workshop as this website.
                </p>
              </article>
              <article className="story-card">
                <h3>Direct &amp; eBay UK</h3>
                <p>
                  We also sell through our{' '}
                  <a href={EBAY_STORE_URL} target="_blank" rel="noreferrer">
                    official eBay UK store
                  </a>
                  . Ordering direct here gives you our full range of sizes, six matching oil finishes,
                  custom-size enquiries, and free UK delivery on every order.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-white-cont">
          <div className="archive-wrap">
            <div className="story-cta">
              <div>
                <EditableText as="h2" className="title" field="about.cta.heading">
                Questions about a size or finish?
              </EditableText>
                <EditableText as="p" field="about.cta.blurb">
                We’re happy to help you choose the right size, finish or surface style, or to quote
                  for a custom length. Email us and we’ll usually reply within one working day.
              </EditableText>
              </div>
              <div className="story-cta-actions">
                <Link to="/contact" className="btn btn-primary btn-pill">
                  Get in touch <i className="ti ti-arrow-right" />
                </Link>
                <Link to="/collections/all" className="btn btn-line btn-pill">
                  Browse the collection
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <EditToolbar />
    </EditToolbarProvider>
  );
}
