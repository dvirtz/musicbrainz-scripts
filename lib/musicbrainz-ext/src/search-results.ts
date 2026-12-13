import type {Alias, Artist, EntityWithMbid} from '@dvirtz/musicbrainz/api-types';

type CommonSearchResultsT = Readonly<{
  count: number;
}>;

export type ArtistSearchResultsT = CommonSearchResultsT & {
  artists: ReadonlyArray<
    Pick<Artist, 'id' | 'name' | 'disambiguation'> & {aliases?: ReadonlyArray<Pick<Alias, 'name'>>}
  >;
};

export type IswcLookupResultsT = Readonly<{
  'work-count': number;
  works: ReadonlyArray<EntityWithMbid>;
}>;

export type WorkSearchResultsT = CommonSearchResultsT & {
  works: ReadonlyArray<EntityWithMbid>;
};
