## @dvirtz/add-sub-event-v1.2.1-beta.3 (2026-12-17)

* refactor: introduce typed MusicBrainz API package ([f88a6d0](https://github.com/dvirtz/musicbrainz-scripts/commit/f88a6d0))

## @dvirtz/add-sub-event-v1.2.1-beta.2 (2026-12-13)

* refactor: use musicbrainz-ts for all scripts ([54e5152](https://github.com/dvirtz/musicbrainz-scripts/commit/54e5152))

## @dvirtz/add-sub-event-v1.2.1-beta.1 (2026-12-05)

* test: add diagnostic edit notes to test fixtures ([fbce4cc](https://github.com/dvirtz/musicbrainz-scripts/commit/fbce4cc))
* test: reuse fixture entities through direct search ([8debc57](https://github.com/dvirtz/musicbrainz-scripts/commit/8debc57))
* refactor: use typed MusicBrainz client for event scripts ([89d8d26](https://github.com/dvirtz/musicbrainz-scripts/commit/89d8d26))

## @dvirtz/add-sub-event-v1.2.0 (2026-07-30)

* feat(event-seeder): seed event from event series ([af13bc9](https://github.com/dvirtz/musicbrainz-scripts/commit/af13bc9))
* test: support new MB login page ([1f34f25](https://github.com/dvirtz/musicbrainz-scripts/commit/1f34f25)), closes [#198](https://github.com/dvirtz/musicbrainz-scripts/issues/198)

## @dvirtz/add-sub-event-v1.1.0 (2026-06-07)

* feat(add-sub-event,remember-change-all-artists): deprecate scripts ([b4663a4](https://github.com/dvirtz/musicbrainz-scripts/commit/b4663a4))
* feat(add-sub-event,remember-change-all-artists): restore deleted userscript ([f76dfd4](https://github.com/dvirtz/musicbrainz-scripts/commit/f76dfd4))
* feat(event-seeder): clone an event ([6f72397](https://github.com/dvirtz/musicbrainz-scripts/commit/6f72397))

## @dvirtz/add-sub-event-v1.0.0 (2026-03-22)

* feat(add-sub-event): add sub-event userscript and extract shared event helpers ([29cab50](https://github.com/dvirtz/musicbrainz-scripts/commit/29cab50))
* feat(expand-events): add userscript to expand sub-events ([6b6da70](https://github.com/dvirtz/musicbrainz-scripts/commit/6b6da70))

# Changelog

All notable changes to `@dvirtz/add-sub-event` will be documented in this file.

## 1.0.0 (INITIAL)

- Add `Add Sub-event` action on event pages in Editing sidebar.
- Seed `/event/create` with parent begin/end dates.
- Seed `part of` relation to parent event and `held at` relations for linked places.
