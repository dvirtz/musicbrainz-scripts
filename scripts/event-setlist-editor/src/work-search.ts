import {getJsEntity} from '@repo/musicbrainz-api/internal';
import {searchJsWorks, type WorkAutocompleteResult} from '@repo/musicbrainz-api/internal';
export type {RelatedArtists} from '@repo/musicbrainz-api/internal';

export type WorkSearchResult = WorkAutocompleteResult & {performedByLinkedArtist?: boolean};

export async function searchWorks(query: string, id?: string) {
  const signal = AbortSignal.timeout(15000);
  if (id) {
    const work = await getJsEntity<WorkSearchResult>(id, signal);
    return [work];
  }
  return await searchJsWorks(query, signal);
}

export function prioritizePerformedWorks(works: WorkSearchResult[], artistNames: string[]) {
  const names = new Set(artistNames);
  return works
    .map(work => ({
      ...work,
      performedByLinkedArtist: work.related_artists?.artists?.results.some(name => names.has(name)) ?? false,
    }))
    .sort((a, b) => Number(b.performedByLinkedArtist) - Number(a.performedByLinkedArtist));
}
