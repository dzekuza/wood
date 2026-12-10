/**
 * Run a read-only query again once if it fails. The Storefront API subrequest
 * can fail for a single request (e.g. "499 Client Closed Request"), and one
 * failure otherwise turns the whole page into the error screen. Never use this
 * around a mutation.
 */
export async function retryOnce<T>(query: () => Promise<T>): Promise<T> {
  try {
    return await query();
  } catch (error) {
    console.warn('Retrying failed Storefront query', error);
    return query();
  }
}
