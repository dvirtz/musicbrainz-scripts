import {tryGetTypeInfo} from '@repo/musicbrainz-api/internal';
export type {WorkAttributeTypeAllowedValueT} from '@repo/musicbrainz-api/internal';
import PLazy from 'p-lazy';
import {LinkedEntitiesT} from 'typedbrainz/types';

function byId<T extends {id: number}>(list: ReadonlyArray<T>): Record<number, T> {
  return Object.fromEntries(list.map(item => [item.id, item])) as Record<number, T>;
}

export function resolveId<T, K extends keyof T>(
  items: Record<number, T>,
  matches: (item: T) => boolean,
  key: K,
  description: string
) {
  const item = Object.values(items).find(matches);
  if (!item) throw new Error(`Could not resolve ${description} to a MusicBrainz ${String(key)}.`);
  return item[key];
}

function fetchOrGetFromCache<K extends 'work_attribute_type' | 'work_type' | 'language' | 'link_type'>(
  type: K
): PLazy<LinkedEntitiesT[K]> {
  return PLazy.from(async () => {
    if (typeof MB !== 'undefined' && Object.keys(MB.linkedEntities[type]).length > 0) {
      return MB.linkedEntities[type];
    }
    return byId((await tryGetTypeInfo(type)) ?? []) as LinkedEntitiesT[K];
  });
}

export const workAttributeTypes = fetchOrGetFromCache('work_attribute_type');
export const workAttributeAllowedValues = PLazy.from(async () =>
  byId((await tryGetTypeInfo('work_attribute_type_allowed_value')) ?? [])
);
export const workTypes = fetchOrGetFromCache('work_type');
export const workLanguages = fetchOrGetFromCache('language');
export const linkTypes = fetchOrGetFromCache('link_type');
const linkAttributeTypes = PLazy.from(async () => byId((await tryGetTypeInfo('link_attribute_type')) ?? []));

export type RelationshipAttributeCatalog = Map<number, Set<string>>;

export async function relationshipAttributeCatalog(): Promise<RelationshipAttributeCatalog> {
  const types = Object.values(await linkTypes);
  const attributes = Object.values(await linkAttributeTypes);
  if (!types.length || !attributes.length) throw new Error('Could not load relationship attribute metadata.');
  return new Map(
    types.map(type => [
      type.id,
      new Set(attributes.filter(attr => String(attr.root_id) in type.attributes).map(attr => attr.gid)),
    ])
  );
}

export async function linkTypeGid(id: number) {
  return resolveId(await linkTypes, linkType => linkType.id === id, 'gid', `link type ${id}`);
}

export async function linkTypeId(gid: string) {
  return resolveId(await linkTypes, linkType => linkType.gid === gid, 'id', `link type ${gid}`);
}
