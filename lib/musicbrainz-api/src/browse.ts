import type {MBID} from '#api-types/common-types.ts';
import type {EntityIncludeMap, EntityTypeMap} from '#api-types/api-types.ts';
import {tryApiGet} from '#transport.ts';

export async function tryBrowseReleases<Include extends EntityIncludeMap['release'] = never>(
  releaseGroup: MBID,
  includes: readonly Include[] = []
): Promise<{releases?: EntityTypeMap<Include>['release'][]} | null> {
  return await tryApiGet('release', {
    'release-group': releaseGroup,
    inc: includes.join(' '),
    fmt: 'json',
  });
}
