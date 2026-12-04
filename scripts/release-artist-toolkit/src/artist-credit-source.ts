import type {Release} from '@repo/musicbrainz-api/lookup';

import {SourceTrackArtistCredit} from '#release-artist-actions.ts';
import {getJsEntity} from '@repo/musicbrainz-api/internal';
import {tryBrowseReleases} from '@repo/musicbrainz-api/browse';
import {getJsMedium} from '@repo/musicbrainz-api/internal';
import {resolveMediumUrl} from '@repo/musicbrainz-api/lookup';
import {MBID_REGEXP} from '@repo/musicbrainz-ext/constants';
import {getRelease} from '@repo/musicbrainz-ext/release-editor';
import {MediumT, ReleaseT} from 'typedbrainz/types';

const mediumUrlPattern = new RegExp(`/medium/(${MBID_REGEXP.source})`);
const releaseDiscUrlPattern = new RegExp(`/release/(${MBID_REGEXP.source})/disc/(\\d+)`);
export type ReleaseSource = Release<'artist-credits' | 'media'>;

export async function getReleaseGroupSources() {
  const release = getRelease();
  const releaseGroup = release.releaseGroup();
  if (typeof releaseGroup.gid !== 'string') {
    return [];
  }

  const response = await tryBrowseReleases(releaseGroup.gid, ['artist-credits', 'media']);
  return (response?.releases ?? []).filter(source => source.id !== release.gid);
}

export async function getSourceRelease(value: string) {
  const source = await parseSource(value);
  if (!source) {
    throw new Error('Paste a release or medium MBID or URL.');
  }

  const release = await getJsEntity<ReleaseT>(source.releaseId);

  const sourceMediums = source.mediumPosition
    ? release.mediums?.filter(medium => medium.position === source.mediumPosition)
    : release.mediums;
  return {
    mediumPosition: source.mediumPosition,
    release: await releaseWithMediums(release, sourceMediums),
    sourceUrl: source.sourceUrl,
  };
}

export function getSourceTrackArtistCredits(release: ReleaseT, mediumPosition?: number): SourceTrackArtistCredit[] {
  return (release.mediums ?? [])
    .filter(medium => mediumPosition === undefined || medium.position === mediumPosition)
    .flatMap(medium =>
      (medium.tracks ?? []).flatMap(track =>
        track.artistCredit
          ? [
              {
                artistCredit: track.artistCredit,
                mediumPosition: medium.position,
                trackPosition: track.position,
              },
            ]
          : []
      )
    );
}

async function parseSource(value: string) {
  const mediumMatch = value.match(mediumUrlPattern);
  if (mediumMatch) {
    const url = await resolveMediumUrl(mediumMatch[1]!);
    const discMatch = url.match(releaseDiscUrlPattern);
    if (!discMatch) {
      throw new Error('The medium could not be resolved to a release disc.');
    }
    return {
      mediumPosition: Number(discMatch[2]),
      releaseId: discMatch[1]!,
      sourceUrl: releaseSourceUrl(discMatch[1]!, Number(discMatch[2])),
    };
  }

  const discMatch = value.match(releaseDiscUrlPattern);
  if (discMatch) {
    return {
      mediumPosition: Number(discMatch[2]),
      releaseId: discMatch[1]!,
      sourceUrl: releaseSourceUrl(discMatch[1]!, Number(discMatch[2])),
    };
  }

  const releaseId = value.match(MBID_REGEXP)?.[0];
  return releaseId ? {releaseId, sourceUrl: releaseSourceUrl(releaseId)} : undefined;
}

function releaseSourceUrl(releaseId: string, mediumPosition?: number) {
  return `${window.location.origin}/release/${releaseId}${mediumPosition ? `/disc/${mediumPosition}` : ''}`;
}

async function releaseWithMediums(release: ReleaseT, mediums: readonly MediumT[] | undefined): Promise<ReleaseT> {
  return {
    ...release,
    mediums: await Promise.all((mediums ?? []).map(medium => getJsMedium(medium.id))),
  };
}
