/**
 * Entity type names and categories.
 *
 * @module
 */

import type {RelatableEntityTypeT} from 'typedbrainz/types';

/** Convert the server's internal entity names to WS/2 endpoint names. */
type ApiEntityName<T> = T extends 'release_group' ? 'release-group' : T;

/** MusicBrainz core entity type which can be accessed via API. */
export type EntityType = ApiEntityName<RelatableEntityTypeT> | 'collection';

/** Entity type which can be collected. */
export type CollectableEntityType = Exclude<EntityType, 'collection' | 'genre' | 'url'>;

/** Entity type which can have relationships. */
export type RelatableEntityType = ApiEntityName<Exclude<RelatableEntityTypeT, 'genre'>>;
