import {tryApiGet} from '#api-client.ts';
import PLazy from 'p-lazy';
import {LinkedEntitiesT, LinkAttrTypeT, OptionTreeT} from 'typedbrainz/types';

type TypeInfoMapKey = {
  [K in keyof LinkedEntitiesT]: LinkedEntitiesT[K] extends Record<string | number, {id: number}> ? K : never;
}[keyof LinkedEntitiesT];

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

function fetchTypeInfo<T extends {id: number}>(url: string, key: string): PLazy<Record<number, T>> {
  return PLazy.from(async () => byId((await tryApiGet<{[key: string]: T[]}>(url))?.[key] ?? []));
}

function fetchTypeInfoMap<K extends TypeInfoMapKey>(url: string, key: string): PLazy<LinkedEntitiesT[K]> {
  return PLazy.from(async () => {
    const items = (await tryApiGet<{[key: string]: Array<LinkedEntitiesT[K][number]>}>(url))?.[key] ?? [];
    return byId(items) as LinkedEntitiesT[K];
  });
}

function fetchOrGetFromCache<K extends TypeInfoMapKey>(
  url: string,
  key: string,
  cacheKey?: K
): PLazy<LinkedEntitiesT[K]> {
  return PLazy.from(async () => {
    if (typeof MB !== 'undefined' && cacheKey && Object.keys(MB.linkedEntities[cacheKey]).length > 0) {
      return MB.linkedEntities[cacheKey];
    }
    return await fetchTypeInfoMap<K>(url, key);
  });
}

export const workAttributeTypes = fetchOrGetFromCache(
  '/ws/js/type-info/work_attribute_type',
  'work_attribute_type_list',
  'work_attribute_type'
);

export type WorkAttributeTypeAllowedValueT = OptionTreeT<'work_attribute_type_allowed_value'> & {
  value: string;
  workAttributeTypeID: number;
};

export const workAttributeAllowedValues = fetchTypeInfo<WorkAttributeTypeAllowedValueT>(
  '/ws/js/type-info/work_attribute_type_allowed_value',
  'work_attribute_type_allowed_value_list'
);

export const workTypes = fetchOrGetFromCache('/ws/js/type-info/work_type', 'work_type_list', 'work_type');

export const workLanguages = fetchOrGetFromCache('/ws/js/type-info/language', 'language_list', 'language');

export const linkTypes = fetchOrGetFromCache('/ws/js/type-info/link_type', 'link_type_list', 'link_type');

const linkAttributeTypes = fetchTypeInfo<LinkAttrTypeT>(
  '/ws/js/type-info/link_attribute_type',
  'link_attribute_type_list'
);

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
