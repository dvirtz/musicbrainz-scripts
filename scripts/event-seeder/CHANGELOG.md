## @dvirtz/event-seeder-v1.1.2-beta.3 (2026-12-17)

* fix: preserve lookup URLs and refresh credit fixtures ([f1740b0](https://github.com/dvirtz/musicbrainz-scripts/commit/f1740b0))
* refactor: introduce typed MusicBrainz API package ([f88a6d0](https://github.com/dvirtz/musicbrainz-scripts/commit/f88a6d0))

## @dvirtz/event-seeder-v1.1.2-beta.2 (2026-12-13)

* refactor: use musicbrainz-ts for all scripts ([54e5152](https://github.com/dvirtz/musicbrainz-scripts/commit/54e5152))

## @dvirtz/event-seeder-v1.1.2-beta.1 (2026-12-05)

* test: add diagnostic edit notes to test fixtures ([fbce4cc](https://github.com/dvirtz/musicbrainz-scripts/commit/fbce4cc))
* test: reuse fixture entities through direct search ([8debc57](https://github.com/dvirtz/musicbrainz-scripts/commit/8debc57))
* refactor: use typed MusicBrainz client for event scripts ([89d8d26](https://github.com/dvirtz/musicbrainz-scripts/commit/89d8d26))

## @dvirtz/event-seeder-v1.1.1 (2026-12-02)

* fix(acum-work-import): preserve existing work languages ([6cf35c0](https://github.com/dvirtz/musicbrainz-scripts/commit/6cf35c0))
* test(event-seeder): replay series fixture lookup from HAR ([27e50db](https://github.com/dvirtz/musicbrainz-scripts/commit/27e50db))

## @dvirtz/event-seeder-v1.1.0 (2026-07-30)

* feat(event-seeder): seed event from event series ([af13bc9](https://github.com/dvirtz/musicbrainz-scripts/commit/af13bc9))
* test: simplify HAR recording ([7e7926a](https://github.com/dvirtz/musicbrainz-scripts/commit/7e7926a))
* test: support new MB login page ([1f34f25](https://github.com/dvirtz/musicbrainz-scripts/commit/1f34f25)), closes [#198](https://github.com/dvirtz/musicbrainz-scripts/issues/198)
* test: use pre-recorded responses for testing ([a746183](https://github.com/dvirtz/musicbrainz-scripts/commit/a746183))
* test(event-seeder): fix external link locator ([4d9e595](https://github.com/dvirtz/musicbrainz-scripts/commit/4d9e595))
* test(event-seeder): verify relationships before submitting ([761d7c7](https://github.com/dvirtz/musicbrainz-scripts/commit/761d7c7))

## @dvirtz/event-seeder-v1.0.0 (2026-03-31)

* feat(event-seeder): clone an event ([6f72397](https://github.com/dvirtz/musicbrainz-scripts/commit/6f72397))

## @dvirtz/event-seeder-v1.0.0 (2026-03-22)

* feat(add-sub-event): add sub-event userscript and extract shared event helpers ([29cab50](https://github.com/dvirtz/musicbrainz-scripts/commit/29cab50))
* feat(expand-events): add userscript to expand sub-events ([6b6da70](https://github.com/dvirtz/musicbrainz-scripts/commit/6b6da70))

# Changelog

All notable changes to `@dvirtz/event-seeder` will be documented in this file.

## 1.0.0 (INITIAL)

- Add `Add sub-event` and `Clone event` actions on event pages in Editing sidebar.
- Seed `/event/create` either as a child event or as a clone of the current event.
- Seed dates, relationships, and linked places from the source event where applicable.
