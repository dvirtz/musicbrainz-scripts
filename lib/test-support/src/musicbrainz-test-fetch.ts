import {fetchResponse} from '@repo/fetch/fetch';

/** @knipignore Loaded dynamically by the HAR recording fixture. */
export async function musicbrainzTestFetch(url: string, options?: RequestInit): Promise<Response> {
  return await fetchResponse(url, {rateLimitInterval: 1000, ...options});
}
