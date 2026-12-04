// cspell:words digibook digifile digipak discbox fatbox longbox slidepack
/** Status of a release. */
export type ReleaseStatus =
  | 'Official'
  | 'Promotion'
  | 'Bootleg'
  | 'Pseudo-Release'
  | 'Withdrawn'
  | 'Expunged'
  | 'Cancelled';

/** Packaging of a release. */
export type ReleasePackaging =
  | 'Book'
  | 'Box'
  | 'Cardboard/Paper Sleeve'
  | 'Cassette Case'
  | 'Clamshell Case'
  | 'Digibook'
  | 'Digifile'
  | 'Digipak'
  | 'Discbox Slider'
  | 'Fatbox'
  | 'Gatefold Cover'
  | 'Jewel Case'
  | 'Keep Case'
  | 'Longbox'
  | 'Metal Tin'
  | 'Plastic Sleeve'
  | 'Slidepack'
  | 'Slim Jewel Case'
  | 'Snap Case'
  | 'SnapPack'
  | 'Super Jewel Box'
  | 'Other'
  | 'None';

/** Data quality of a release. */
export type DataQuality = 'low' | 'normal' | 'high';
