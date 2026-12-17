## @dvirtz/expand-events-v1.2.1-beta.3 (2026-12-17)

* fix: preserve lookup URLs and refresh credit fixtures ([f1740b0](https://github.com/dvirtz/musicbrainz-scripts/commit/f1740b0))
* refactor: introduce typed MusicBrainz API package ([f88a6d0](https://github.com/dvirtz/musicbrainz-scripts/commit/f88a6d0))

## @dvirtz/expand-events-v1.2.1-beta.2 (2026-12-13)

* refactor: use musicbrainz-ts for all scripts ([54e5152](https://github.com/dvirtz/musicbrainz-scripts/commit/54e5152))

## @dvirtz/expand-events-v1.2.1-beta.1 (2026-12-05)

* fix(expand-events): cancel pending expansion when collapsing all ([f096f2d](https://github.com/dvirtz/musicbrainz-scripts/commit/f096f2d))
* refactor: use typed MusicBrainz client for event scripts ([89d8d26](https://github.com/dvirtz/musicbrainz-scripts/commit/89d8d26))

## @dvirtz/expand-events-v1.2.0 (2026-07-30)

* feat(event-seeder): seed event from event series ([af13bc9](https://github.com/dvirtz/musicbrainz-scripts/commit/af13bc9))
* feat(expand-events): expand event series ([81e8ca3](https://github.com/dvirtz/musicbrainz-scripts/commit/81e8ca3))
* feat(scaffold-festival-days): add sub-places to default stage list ([6302c03](https://github.com/dvirtz/musicbrainz-scripts/commit/6302c03))
* test: simplify HAR recording ([7e7926a](https://github.com/dvirtz/musicbrainz-scripts/commit/7e7926a))
* test: support new MB login page ([1f34f25](https://github.com/dvirtz/musicbrainz-scripts/commit/1f34f25)), closes [#198](https://github.com/dvirtz/musicbrainz-scripts/issues/198)
* test: use pre-recorded responses for testing ([a746183](https://github.com/dvirtz/musicbrainz-scripts/commit/a746183))

## @dvirtz/expand-events-v1.1.0 (2026-03-31)

* test: disable parallelism ([a31b298](https://github.com/dvirtz/musicbrainz-scripts/commit/a31b298))
* feat(event-seeder): clone an event ([6f72397](https://github.com/dvirtz/musicbrainz-scripts/commit/6f72397))
* feat(expand-events): layout improvements ([af4e762](https://github.com/dvirtz/musicbrainz-scripts/commit/af4e762))
* perf(expand-events): prefetch child events ([e4c083d](https://github.com/dvirtz/musicbrainz-scripts/commit/e4c083d))

## @dvirtz/expand-events-v1.0.0 (2026-03-22)

* feat(expand-events): add userscript to expand sub-events ([6b6da70](https://github.com/dvirtz/musicbrainz-scripts/commit/6b6da70))

# Changelog

All notable changes to `@dvirtz/expand-events` will be documented in this file.

## 1.0.0 (INITIAL)

- Add inline expand/collapse toggles for child sub-events on event pages
- Add lazy-loaded recursive expansion with cached event details
- Add page-level `Expand all` / `Collapse all` controls
- Add quick links (`edit`, `editing history`, and conditional `add sub-event`)
- Add Playwright coverage for caching, recursion, global controls, and error handling
