import type {MBID} from '#api-types/common-types.ts';
import {apiGet, tryApiGet} from '#transport.ts';
import type {MediumT} from 'typedbrainz/types';

export type RelatedArtists = {hits: number | string; results: readonly string[]};
export type WorkAutocompleteResult = {
  gid: MBID;
  entityType: string;
  name: string;
  comment?: string;
  primaryAlias?: string | null;
  typeName?: string;
  languages?: readonly {language: {name: string}}[];
  related_artists?: {authors?: RelatedArtists; artists?: RelatedArtists};
};

export async function searchJsWorks(query: string, signal?: AbortSignal): Promise<WorkAutocompleteResult[]> {
  const results = await apiGet<(WorkAutocompleteResult | {current: string; pages: number})[]>(
    '/ws/js/work/',
    {q: query, page: 1, direct: 'false'},
    signal
  );
  return results.filter((result): result is WorkAutocompleteResult => 'gid' in result);
}

export async function getJsMedium(id: number): Promise<MediumT> {
  return await apiGet(`/ws/js/medium/${id}`);
}

export async function getJsEntity<T>(id: MBID, signal?: AbortSignal): Promise<T> {
  return await apiGet<T>(`/ws/js/entity/${encodeURIComponent(id)}`, undefined, signal);
}

import type {LanguageT, LinkAttrTypeT, LinkTypeT, OptionTreeT, WorkAttributeTypeT, WorkTypeT} from 'typedbrainz/types';

export type WorkAttributeTypeAllowedValueT = OptionTreeT<'work_attribute_type_allowed_value'> & {
  value: string;
  workAttributeTypeID: number;
};

type TypeInfo = {
  work_attribute_type: WorkAttributeTypeT;
  work_attribute_type_allowed_value: WorkAttributeTypeAllowedValueT;
  work_type: WorkTypeT;
  language: LanguageT;
  link_type: LinkTypeT;
  link_attribute_type: LinkAttrTypeT;
};

export async function tryGetTypeInfo<K extends keyof TypeInfo>(type: K): Promise<TypeInfo[K][] | null> {
  const response = await tryApiGet<{[key: string]: TypeInfo[K][] | undefined}>(`/ws/js/type-info/${type}`);
  return response?.[`${type}_list`] ?? null;
}
