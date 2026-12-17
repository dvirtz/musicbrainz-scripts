import {fetchJSON, fetchResponse, tryFetchJSON} from '@repo/fetch/fetch';

const origin = /(^|\.)musicbrainz\.org$/.test(location.hostname) ? location.origin : 'https://musicbrainz.org';
const rateLimitInterval = 1000;
type Query = Record<string, string | number | undefined>;

function urlFor(endpoint: string | URL, query?: Query): string {
  const url = new URL(endpoint, `${origin}/ws/2/`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  return url.href;
}

export async function apiGet<T>(endpoint: string, query?: Query, signal?: AbortSignal): Promise<T> {
  return await fetchJSON<T>(urlFor(endpoint, query), {rateLimitInterval, signal});
}

export async function tryApiGet<T>(endpoint: string, query?: Query, signal?: AbortSignal): Promise<T | null> {
  return await tryFetchJSON<T>(urlFor(endpoint, query), {rateLimitInterval, signal});
}

export async function apiRequest(endpoint: string | URL, options?: RequestInit): Promise<Response> {
  return await fetchResponse(urlFor(endpoint), {rateLimitInterval, ...options});
}
