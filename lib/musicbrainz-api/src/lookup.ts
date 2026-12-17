import type {MBID} from '#api-types/common-types.ts';
export type * from '#api-types/api-types.ts';
import type {EntityIncludeMap, EntityTypeMap, EntityWithMbid, Url, UrlInclude} from '#api-types/api-types.ts';
import type {EntityType} from '#api-types/data/entity.ts';
import {apiGet, apiRequest, tryApiGet} from '#transport.ts';

type IswcLookupResultsT = Readonly<{
  'work-count': number;
  works: ReadonlyArray<EntityWithMbid>;
}>;

type IncludeOptions<I> = {inc?: readonly I[]; signal?: AbortSignal};
type LookupOptions<I> = IncludeOptions<I> & {status?: readonly string[]; type?: readonly string[]};

export async function apiLookup<Type extends EntityType, Include extends EntityIncludeMap[Type] = never>(
  entityType: Type,
  gid: MBID,
  options: LookupOptions<Include> = {}
): Promise<EntityTypeMap<Include>[Type]> {
  return await apiGet(
    `${entityType}/${encodeURIComponent(gid)}`,
    {
      fmt: 'json',
      inc: options.inc?.join(' '),
      status: options.status?.join('|'),
      type: options.type?.join('|'),
    },
    options.signal
  );
}

export async function tryApiLookup<Type extends EntityType, Include extends EntityIncludeMap[Type] = never>(
  entityType: Type,
  gid: MBID,
  options: LookupOptions<Include> = {}
): Promise<EntityTypeMap<Include>[Type] | null> {
  return await tryApiGet(
    `${entityType}/${encodeURIComponent(gid)}`,
    {
      fmt: 'json',
      inc: options.inc?.join(' '),
      status: options.status?.join('|'),
      type: options.type?.join('|'),
    },
    options.signal
  );
}

export async function tryLookupByUrl<Include extends UrlInclude = never>(
  resource: URL,
  options: IncludeOptions<Include> = {}
): Promise<Url<Include> | null> {
  return await tryApiGet('url', {fmt: 'json', resource: resource.href, inc: options.inc?.join(' ')}, options.signal);
}

export async function tryLookupIswc(iswc: string): Promise<IswcLookupResultsT | null> {
  return await tryApiGet(`iswc/${encodeURIComponent(iswc)}`, {fmt: 'json'});
}

export async function resolveMediumUrl(id: MBID): Promise<string> {
  return (await apiRequest(`/medium/${encodeURIComponent(id)}`)).url;
}
