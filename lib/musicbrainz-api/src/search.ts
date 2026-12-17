import {apiGet, tryApiGet} from '#transport.ts';
import type {Alias, Artist, EntityWithMbid, MinimalPlace} from '#api-types/api-types.ts';

type CommonSearchResultsT = Readonly<{count: number}>;
type ArtistSearchResultsT = CommonSearchResultsT & {
  artists: ReadonlyArray<
    Pick<Artist, 'id' | 'name' | 'disambiguation'> & {aliases?: ReadonlyArray<Pick<Alias, 'name'>>}
  >;
};
type WorkSearchResultsT = CommonSearchResultsT & {works: ReadonlyArray<EntityWithMbid>};

type SearchResults = {
  artist: ArtistSearchResultsT;
  place: {places: MinimalPlace[]};
  work: WorkSearchResultsT;
};
type SearchOptions = {query: string; limit?: number; offset?: number};

export async function search<Type extends keyof SearchResults>(
  type: Type,
  query: SearchOptions,
  signal?: AbortSignal
): Promise<SearchResults[Type]> {
  return await apiGet(type, {...query, fmt: 'json'}, signal);
}

export async function trySearch<Type extends keyof SearchResults>(
  type: Type,
  query: SearchOptions
): Promise<SearchResults[Type] | null> {
  return await tryApiGet(type, {...query, fmt: 'json'});
}
