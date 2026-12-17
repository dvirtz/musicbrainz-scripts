// cspell:words joinphrase
import type {ArtistCredit} from '@repo/musicbrainz-api/lookup';

export function joinArtistCredit(credits: ArtistCredit[]): string {
  return credits.map(credit => `${credit.name}${credit.joinphrase}`).join('');
}
