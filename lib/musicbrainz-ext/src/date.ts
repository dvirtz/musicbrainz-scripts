import type {PartialDate} from '@dvirtz/musicbrainz/common-types';

// Form fields keep the library's date parts as strings rather than numbers.
export type DateParts = {[Part in keyof PartialDate]: string};

export function parseDateParts(value: string | null | undefined): DateParts | undefined {
  const match = value?.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);
  return match ? {year: match[1], month: match[2], day: match[3]} : undefined;
}
