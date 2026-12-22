/** IndexNow ownership key (Bing and partners). Public by design: the body must
 *  match the file name, so rename both together if the key is ever rotated. */
const INDEXNOW_KEY = 'd71031b34fac4f1996bff84b43cde710';

export function loader() {
  return new Response(INDEXNOW_KEY, {
    headers: {'Content-Type': 'text/plain; charset=utf-8'},
  });
}
