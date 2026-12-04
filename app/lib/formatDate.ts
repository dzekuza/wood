const ARTICLE_DATE = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Europe/London',
});

/** "24 November 2026". The time zone is fixed to the shop's so the server and
 *  every browser print the same day; without it a late-evening post renders as
 *  two different dates and React fails to hydrate the page. */
export function formatArticleDate(isoDate: string): string {
  return ARTICLE_DATE.format(new Date(isoDate));
}
