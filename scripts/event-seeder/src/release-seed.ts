// cspell:words joinphrase
import type {
  ArtistCredit,
  EntityWithMbid,
  Recording,
  Relationship,
  Release,
  RelInclude,
} from '@dvirtz/musicbrainz/api-types';
import {
  EVENT_CONDUCTOR_RELATIONSHIP_TYPE_ID,
  EVENT_ENGINEER_RELATIONSHIP_TYPE_ID,
  EVENT_GUEST_PERFORMER_RELATIONSHIP_TYPE_ID,
  EVENT_HELD_AT_RELATIONSHIP_TYPE_ID,
  EVENT_HELD_IN_RELATIONSHIP_TYPE_ID,
  EVENT_MAIN_PERFORMER_RELATIONSHIP_TYPE_ID,
  EVENT_ORCHESTRA_RELATIONSHIP_TYPE_ID,
  EVENT_RECORDING_LOCATION_RELATIONSHIP_TYPE_ID,
  SPECIAL_PURPOSE_ARTIST_IDS,
} from '@repo/musicbrainz-ext/constants';
import {parseDateParts} from '@repo/musicbrainz-ext/date';
import {editNoteFormat} from '@repo/musicbrainz-ext/edit-note';
import {EventForm} from '@repo/musicbrainz-ext/event-form';
import {createSetlistItem, serializeSetlist, SetlistCredit} from '@repo/musicbrainz-ext/setlist';
import {SidebarLink} from '@repo/musicbrainz-ext/sidebar-link';
import {
  RelationshipAttributeCatalog as AttributeCatalog,
  relationshipAttributeCatalog,
} from '@repo/musicbrainz-ext/type-info';

const PERFORMANCE_ROLES = new Set(['instrument', 'vocal', 'performer', 'orchestra', 'conductor']);

export async function releaseSidebarLinks(release: Parameters<typeof prepareSource>[0]): Promise<SidebarLink[]> {
  if (!isLiveRelease(release)) return [];
  const catalog = await relationshipAttributeCatalog();
  let seed: string;
  try {
    seed = buildEventSeed(release, editNoteFormat(`Seeded event from ${location.href}`), catalog);
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    return [
      {
        id: 'release-to-event-link',
        text: 'Create or update event',
        disabled: true,
        title: error.message,
      },
    ];
  }
  return [
    {
      id: 'release-to-event-link',
      text: 'Create or update event',
      url: seed,
    },
  ];
}

function realArtist(entity: EntityWithMbid) {
  return !SPECIAL_PURPOSE_ARTIST_IDS.has(entity.id);
}

function artistRole(rel: Relationship<'artist'>): number | undefined {
  if (rel.type?.includes('engineer')) return EVENT_ENGINEER_RELATIONSHIP_TYPE_ID;
  if (rel.type === 'conductor') return EVENT_CONDUCTOR_RELATIONSHIP_TYPE_ID;
  if (!PERFORMANCE_ROLES.has(rel.type ?? '')) return undefined;
  if (rel.type === 'orchestra' || rel.artist?.type === 'Orchestra') return EVENT_ORCHESTRA_RELATIONSHIP_TYPE_ID;
  return rel.attributes?.includes('guest')
    ? EVENT_GUEST_PERFORMER_RELATIONSHIP_TYPE_ID
    : EVENT_MAIN_PERFORMER_RELATIONSHIP_TYPE_ID;
}

function eventIds(relations: Release<RelInclude>['relations']) {
  return new Set(
    relations
      .filter(rel => 'event' in rel)
      .filter(rel => rel.type === 'recorded at')
      .map(rel => rel.event.id)
  );
}

function selectEvent(release: Release<RelInclude>, recordings: Recording<RelInclude>[]) {
  let candidates = eventIds(release.relations);
  if (!candidates.size) {
    candidates = eventIds(recordings[0]!.relations ?? []);
    for (const recording of recordings.slice(1)) {
      const ids = eventIds(recording.relations ?? []);
      candidates = new Set([...candidates].filter(id => ids.has(id)));
    }
  }
  if (candidates.size > 1)
    throw new Error(`Multiple events are linked to this release: ${[...candidates].join(', ')}.`);
  return [...candidates][0];
}

function mergeDate(current: string | undefined, incoming: string | null | undefined): string | undefined {
  if (!incoming) return current;
  if (!/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(incoming)) throw new Error(`Invalid source date: ${incoming}`);
  if (!current) return incoming;
  if (!current.startsWith(incoming) && !incoming.startsWith(current))
    throw new Error(`Conflicting recording/performance dates: ${current} and ${incoming}.`);
  return current.length >= incoming.length ? current : incoming;
}

function setlistCredits(credits: ArtistCredit[]): SetlistCredit[] {
  return credits
    .filter(credit => realArtist(credit.artist))
    .map((credit, index, all) => ({
      mbid: credit.artist.id,
      name: credit.name ?? credit.artist.name ?? '',
      joinPhrase: index === all.length - 1 ? '' : credit.joinphrase || ' & ',
    }));
}

function buildSetlist({release, tracks}: SeedSource) {
  const entries = tracks.map(track => {
    const item = createSetlistItem(
      track.title,
      setlistCredits(track['artist-credit'] ?? track.recording['artist-credit'] ?? release['artist-credit'])
    );
    const works = (track.recording.relations ?? [])
      .filter(rel => 'work' in rel)
      .filter(rel => rel.type === 'performance')
      .sort((a, b) => (a['ordering-key'] ?? 0) - (b['ordering-key'] ?? 0));
    if (works.length)
      item.works = works.map((rel, index) => ({
        mbid: rel.work.id,
        name: rel.work.title ?? track.title,
        joinPhrase: index === works.length - 1 ? '' : ' / ',
      }));
    return item;
  });
  return serializeSetlist({entries, original: '', baseline: ''});
}

function isLiveRelease(release: Release<'release-groups'>) {
  return release['release-group']?.['secondary-types']?.includes('Live') === true;
}

function prepareSource(
  release: Release<RelInclude | 'release-groups' | 'recordings' | 'artist-credits' | 'recording-level-rels'>
) {
  if (!isLiveRelease(release)) throw new Error('Event Seeder only supports live releases.');
  const tracks = [...release.media]
    .sort((a, b) => a.position - b.position)
    .flatMap(medium => [...(medium.tracks ?? [])].sort((a, b) => a.position - b.position));
  if (!tracks.length) throw new Error('This release has no recordings.');
  if (tracks.some(track => !track.recording?.id))
    throw new Error('The release contains a track without recording data.');
  const recordings = [...new Map(tracks.map(track => [track.recording.id, track.recording])).values()];
  const eventId = selectEvent(release, recordings);
  const relations = [...release.relations, ...recordings.flatMap(recording => recording.relations ?? [])];
  const locations = relations
    .filter(rel => 'place' in rel || 'area' in rel)
    .filter(rel => (rel.type === 'recorded at' && 'place' in rel) || (rel.type === 'recorded in' && 'area' in rel));
  if (new Set(locations.filter(rel => 'place' in rel).map(rel => rel.place.id)).size > 1)
    throw new Error('The source names multiple recording venues. Resolve the venue conflict first.');
  if (new Set(locations.filter(rel => 'area' in rel).map(rel => rel.area.id)).size > 1)
    throw new Error('The source names multiple recording areas. Resolve the location conflict first.');
  return {release, tracks, eventId, recordings, relations, locations};
}

type SeedSource = ReturnType<typeof prepareSource>;

function eventDates({relations, locations}: SeedSource) {
  let begin: string | undefined;
  let end: string | undefined;
  for (const rel of relations) {
    if (
      !locations.some(location => location === rel) &&
      !('work' in rel && rel.type === 'performance') &&
      !('artist' in rel && (PERFORMANCE_ROLES.has(rel.type ?? '') || rel.type === 'recording'))
    )
      continue;
    begin = mergeDate(begin, rel.begin);
    end = mergeDate(end, rel.end);
  }
  if (
    begin &&
    end &&
    begin.slice(0, Math.min(begin.length, end.length)) > end.slice(0, Math.min(begin.length, end.length))
  )
    throw new Error('Conflicting recording/performance dates: end precedes begin.');
  return {begin: parseDateParts(begin ?? end), end: parseDateParts(end ?? begin)};
}

function eventName({release, eventId, locations}: SeedSource) {
  if (eventId) return undefined;
  const place = locations.find(rel => 'place' in rel);
  const artist = release['artist-credit']
    .filter(credit => realArtist(credit.artist))
    .map(credit => `${credit.name ?? credit.artist.name ?? ''}${credit.joinphrase ?? ''}`)
    .join('')
    .trim();
  return place && artist ? `${artist} at ${place['target-credit'] || place.place.name}` : release.title;
}

function eventRelationships(
  {release, tracks, recordings, relations, locations}: SeedSource,
  catalog: AttributeCatalog
) {
  const relationships: Array<Parameters<EventForm['relationship']>> = [];
  const seeded = new Set<string>();
  function add(type: number, target: EntityWithMbid, rel?: Partial<Relationship>, backward = false) {
    const attributes = Object.entries(rel?.['attribute-ids'] ?? {})
      .filter(([, gid]) => catalog.get(type)?.has(gid))
      .map(([name, gid]) => ({type: gid, textValue: rel?.['attribute-values']?.[name]}));
    const relationship = {
      type,
      target: target.id,
      direction: backward ? 'backward' : undefined,
      targetCredit: rel?.['target-credit'],
    };
    const key = JSON.stringify([relationship, attributes]);
    if (seeded.has(key)) return;
    seeded.add(key);
    relationships.push([relationship, attributes]);
  }
  for (const track of tracks) {
    for (const credit of track['artist-credit'] ?? track.recording['artist-credit'] ?? release['artist-credit']) {
      if (realArtist(credit.artist))
        add(
          credit.artist.type === 'Orchestra'
            ? EVENT_ORCHESTRA_RELATIONSHIP_TYPE_ID
            : EVENT_MAIN_PERFORMER_RELATIONSHIP_TYPE_ID,
          credit.artist,
          {type: '', 'target-credit': credit.name},
          true
        );
    }
  }
  for (const rel of relations) {
    if (locations.some(location => location === rel) && ('place' in rel || 'area' in rel))
      add(
        'place' in rel ? EVENT_HELD_AT_RELATIONSHIP_TYPE_ID : EVENT_HELD_IN_RELATIONSHIP_TYPE_ID,
        'place' in rel ? rel.place : rel.area,
        rel
      );
    if (!('artist' in rel) || !realArtist(rel.artist)) continue;
    const role = artistRole(rel);
    if (role) add(role, rel.artist, rel, true);
  }
  for (const recording of recordings) add(EVENT_RECORDING_LOCATION_RELATIONSHIP_TYPE_ID, recording);
  return relationships;
}

function buildEventSeed(
  release: Parameters<typeof prepareSource>[0],
  editNote: string,
  catalog: AttributeCatalog = new Map()
): string {
  const source = prepareSource(release);
  return new EventForm()
    .setlist(buildSetlist(source))
    .editNote(editNote)
    .name(eventName(source))
    .typeId(source.eventId ? undefined : 1)
    .dates(eventDates(source))
    .relationships(eventRelationships(source, catalog))
    .buildUrl(source.eventId ? `/event/${source.eventId}/edit` : '/event/create');
}
