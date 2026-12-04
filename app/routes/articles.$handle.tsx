import {redirect} from 'react-router';
import type {Route} from './+types/articles.$handle';

/** Old links use Shopify's bare `/articles/<handle>` path. The shop has one
 *  blog, so they belong under `/blogs/news/`. */
export async function loader({params}: Route.LoaderArgs) {
  return redirect(`/blogs/news/${params.handle}`, 301);
}
