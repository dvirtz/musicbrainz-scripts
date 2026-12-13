import {releaseSidebarLinks} from '#release-seed.ts';
import {tryApiLookup} from '@repo/musicbrainz-ext/api-client';
import {MBID_REGEXP} from '@repo/musicbrainz-ext/constants';
import {EVENT_RELATION_INCLUDES, SERIES_RELATION_INCLUDES} from '@repo/musicbrainz-ext/event-api-types';
import {seedCloneEvent, seedSeriesEvent, seedSubEvent} from '@repo/musicbrainz-ext/event-seed';
import {injectSidebarLinks, SidebarLink} from '@repo/musicbrainz-ext/sidebar-link';

const ADD_SUB_EVENT_LINK_ID = 'add-sub-event-link';
const CLONE_EVENT_LINK_ID = 'clone-event-link';
const EVENT_SERIES_TYPES = ['event series', 'festival', 'tour', 'run', 'residency', 'award ceremony'];

async function main() {
  const match = location.pathname.match(new RegExp(`/(event|series|release)/(${MBID_REGEXP.source})`));
  if (!match) {
    return;
  }

  const sidebarLinks: SidebarLink[] = [];
  if (match[1] === 'event') {
    const event = await tryApiLookup('event', match[2]!, {inc: EVENT_RELATION_INCLUDES});
    if (!event) {
      return;
    }
    sidebarLinks.push({id: ADD_SUB_EVENT_LINK_ID, url: seedSubEvent(event), text: 'Add sub-event'});
    sidebarLinks.push({id: CLONE_EVENT_LINK_ID, url: await seedCloneEvent(event), text: 'Clone event'});
  } else if (match[1] === 'series') {
    const series = await tryApiLookup('series', match[2]!, {inc: SERIES_RELATION_INCLUDES});
    if (series?.type && EVENT_SERIES_TYPES.includes(series.type.toLowerCase())) {
      sidebarLinks.push({
        id: ADD_SUB_EVENT_LINK_ID,
        url: seedSeriesEvent(series),
        text: 'Add event',
      });
    }
  }
  if (match[1] === 'release') {
    const release = await tryApiLookup('release', match[2]!, {
      inc: [
        'area-rels',
        'artist-rels',
        'event-rels',
        'instrument-rels',
        'label-rels',
        'place-rels',
        'recording-rels',
        'release-rels',
        'release-group-rels',
        'series-rels',
        'url-rels',
        'work-rels',
        'release-groups',
        'recordings',
        'artist-credits',
        'recording-level-rels',
      ],
    });
    if (release) sidebarLinks.push(...(await releaseSidebarLinks(release)));
  }
  injectSidebarLinks(sidebarLinks);
}

void main().catch(error => {
  console.error('[event-seeder] Error:', error);
});
