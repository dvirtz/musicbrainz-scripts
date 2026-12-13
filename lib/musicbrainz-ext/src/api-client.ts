import {ApiError} from '@dvirtz/musicbrainz';
import type {EntityIncludeMap, EntityTypeMap, Url, UrlInclude} from '@dvirtz/musicbrainz/api-types';
import {MusicBrainzClient, type IncludeOptions, type LookupOptions, type Query} from '@dvirtz/musicbrainz/client';
import type {EntityType} from '@dvirtz/musicbrainz/data/entity';

const origin = /(^|\.)musicbrainz\.org$/.test(location.hostname) ? location.origin : 'https://musicbrainz.org';
const apiClient = new MusicBrainzClient({apiUrl: new URL('/ws/2/', origin)});

// For endpoints without dedicated client methods, including internal JSON APIs.
export async function apiGet<T>(
  endpoint: string,
  query?: Query<string | number | undefined>,
  signal?: AbortSignal
): Promise<T> {
  return await withRetry(() => apiClient.get(endpoint, query, {signal}) as Promise<T>);
}

export async function tryApiGet<T>(endpoint: string, query?: Query<string | number | undefined>): Promise<T | null> {
  return await tryRequest(() => apiGet<T>(endpoint, query), endpoint);
}

export async function apiLookup<Type extends EntityType, Include extends EntityIncludeMap[Type] = never>(
  entityType: Type,
  gid: string,
  options?: LookupOptions<Include>
): Promise<EntityTypeMap<Include>[Type]> {
  return await withRetry(() => apiClient.lookup(entityType, gid, options));
}

export async function tryApiLookup<Type extends EntityType, Include extends EntityIncludeMap[Type] = never>(
  entityType: Type,
  gid: string,
  options?: LookupOptions<Include>
): Promise<EntityTypeMap<Include>[Type] | null> {
  return await tryRequest(() => apiLookup(entityType, gid, options), `${entityType}/${gid}`);
}

export async function tryLookupByUrl<Include extends UrlInclude = never>(
  resource: URL,
  options?: IncludeOptions<Include>
): Promise<Url<Include> | null> {
  return await tryRequest(() => withRetry(() => apiClient.lookupByUrl(resource, options)), resource.href);
}

async function tryRequest<T>(request: () => Promise<T>, description: string): Promise<T | null> {
  try {
    return await request();
  } catch (error) {
    console.error(`Failed to fetch ${description}:`, error);
    return null;
  }
}

export async function apiRequest(endpoint: string | URL, options?: RequestInit): Promise<Response> {
  return await withRetry(() => apiClient.request(endpoint, options));
}

async function withRetry<T>(request: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const result = await request();
      if (result instanceof Response && !result.ok) {
        throw new ApiError(`HTTP error ${result.status} ${await result.text()}`, result.status);
      }
      return result;
    } catch (error) {
      if (!(error instanceof ApiError) || error.statusCode !== 503 || attempt === 3) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, 2 ** attempt * 1000));
    }
  }
}
