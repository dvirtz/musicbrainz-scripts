import type {EventWithSubEvents, MBPlace} from '#types.ts';
import type {MinimalPlace} from '@dvirtz/musicbrainz/api-types';
import {apiRequest, tryApiGet, tryApiLookup} from '@repo/musicbrainz-ext/api-client';
import {
  EVENT_HELD_AT_RELATIONSHIP_TYPE_ID,
  EVENT_PART_OF_RELATIONSHIP_TYPE_ID,
  MBID_REGEXP,
  PLACE_PART_OF_RELATIONSHIP_TYPE_ID,
} from '@repo/musicbrainz-ext/constants';
import {SUB_EVENT_INCLUDES} from '@repo/musicbrainz-ext/event-api-types';
import {EventForm} from '@repo/musicbrainz-ext/event-form';
import {linkTypeGid} from '@repo/musicbrainz-ext/type-info';
import PLazy from 'p-lazy';
import {filter, firstValueFrom, from, map, mergeAll, mergeMap, Observable, startWith, toArray} from 'rxjs';

const heldAtTypeGid = PLazy.from(async () => linkTypeGid(EVENT_HELD_AT_RELATIONSHIP_TYPE_ID));
const partOfTypeGid = PLazy.from(async () => linkTypeGid(PLACE_PART_OF_RELATIONSHIP_TYPE_ID));

const PLACE_URL_REGEXP = new RegExp(`/place/(${MBID_REGEXP.source})`, 'i');

type MBPlaceSearchResponse = {
  places?: MinimalPlace[];
};

export async function fetchEvent(eventGid: string): Promise<EventWithSubEvents | null> {
  return await tryApiLookup('event', eventGid, {inc: SUB_EVENT_INCLUDES});
}

async function getSubPlaces(place: MBPlace): Promise<Observable<MBPlace>> {
  const response = await tryApiLookup('place', place.id, {inc: ['place-rels']});

  const partOfId = await partOfTypeGid;

  return from(response?.relations ?? []).pipe(
    filter(relation => relation['type-id'] == partOfId),
    map(relation => ({...relation.place, creditName: relation['target-credit']})),
    mergeMap(async place => (await getSubPlaces(place)).pipe(startWith(place))),
    mergeAll()
  );
}

export async function getLinkedPlacesFromEvent(event: EventWithSubEvents): Promise<MBPlace[]> {
  const heldAtId = await heldAtTypeGid;

  return firstValueFrom(
    from(event.relations).pipe(
      filter(
        (relation): relation is Extract<EventWithSubEvents['relations'][number], {'target-type': 'place'}> =>
          relation['target-type'] === 'place' && relation['type-id'] == heldAtId
      ),
      map(relation => ({
        ...relation.place,
        creditName: relation['target-credit'],
      })),
      mergeMap(async place => (await getSubPlaces(place)).pipe(startWith(place))),
      mergeAll(),
      toArray()
    )
  );
}

export function extractPlaceGid(input: string): string | null {
  const trimmed = input.trim();
  const mbidMatch = trimmed.match(MBID_REGEXP);
  if (mbidMatch?.[0]) {
    return mbidMatch[0];
  }

  const urlMatch = trimmed.match(PLACE_URL_REGEXP);
  return urlMatch?.[1] ?? null;
}

export async function fetchPlaceByGid(placeGid: string): Promise<MBPlace | null> {
  return await tryApiLookup('place', placeGid);
}

export async function searchPlaces(query: string): Promise<MBPlace[]> {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return [];
  }

  const response = await tryApiGet<MBPlaceSearchResponse>('place', {
    query: trimmedQuery,
    fmt: 'json',
    limit: 10,
  });

  return response?.places ?? [];
}

export async function createSubEvent(
  name: string,
  begin: {year: string; month: string; day: string},
  end: {year: string; month: string; day: string},
  editNote: string,
  seedOnly: boolean,
  parentGid?: string,
  place?: {gid: string; creditName: string | undefined}
): Promise<string | null> {
  let formData = new EventForm()
    .name(name)
    .comment('')
    .setlist('')
    .dates({
      begin,
      end,
    })
    .ended(end !== undefined)
    .cancelled(false)
    .editNote(editNote);

  if (parentGid) {
    formData = formData.relationship(
      {
        type: EVENT_PART_OF_RELATIONSHIP_TYPE_ID,
        target: parentGid,
        direction: 'backward',
      },
      [],
      {
        postSyntax: !seedOnly,
      }
    );
  }

  if (place) {
    formData = formData.relationship(
      {
        type: EVENT_HELD_AT_RELATIONSHIP_TYPE_ID,
        target: place.gid,
        targetCredit: place.creditName,
      },
      [],
      {
        postSyntax: !seedOnly,
      }
    );
  }

  if (seedOnly) {
    await GM.openInTab(`${location.origin}/event/create?${formData.build().toString()}`);
    return null;
  }

  try {
    const response = await apiRequest('/event/create', {
      method: 'POST',
      body: formData.build(),
    });

    const mbidFromUrl = response.url.match(MBID_REGEXP)?.[0];
    if (mbidFromUrl) {
      return mbidFromUrl;
    }

    try {
      const data = (await response.json()) as {mbid?: string};
      if (data.mbid && MBID_REGEXP.test(data.mbid)) {
        return data.mbid;
      }
    } catch {
      // Ignore non-JSON responses; URL-based extraction above is preferred.
    }
  } catch (error) {
    console.error('Failed to create sub-event:', error);
    return null;
  }

  console.error('Failed to parse created event MBID from response');
  return null;
}
