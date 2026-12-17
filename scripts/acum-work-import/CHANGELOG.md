## @dvirtz/acum-work-import-v1.24.1-beta.2 (2026-12-17)

* refactor: introduce typed MusicBrainz API package ([f88a6d0](https://github.com/dvirtz/musicbrainz-scripts/commit/f88a6d0))

## @dvirtz/acum-work-import-v1.24.1-beta.1 (2026-12-13)

* test: add diagnostic edit notes to test fixtures ([fbce4cc](https://github.com/dvirtz/musicbrainz-scripts/commit/fbce4cc))
* test: refresh ACUM recordings and omit recovered 503 responses ([6705272](https://github.com/dvirtz/musicbrainz-scripts/commit/6705272))
* test: reuse fixture entities through direct search ([8debc57](https://github.com/dvirtz/musicbrainz-scripts/commit/8debc57))
* refactor: use musicbrainz-ts for all scripts ([54e5152](https://github.com/dvirtz/musicbrainz-scripts/commit/54e5152))

## @dvirtz/acum-work-import-v1.24.0 (2026-12-02)

* fix(acum-work-import): avoid adding duplicate URLs ([a87a479](https://github.com/dvirtz/musicbrainz-scripts/commit/a87a479))
* fix(acum-work-import): preserve existing work languages ([6cf35c0](https://github.com/dvirtz/musicbrainz-scripts/commit/6cf35c0))
* fix(acum-work-import): resolve artist warnings across imported works ([ab1c026](https://github.com/dvirtz/musicbrainz-scripts/commit/ab1c026))
* feat(acum-work-import): decouple warning handling from work editing ([4d30b91](https://github.com/dvirtz/musicbrainz-scripts/commit/4d30b91))
* feat(acum-work-import): match works by name and authors ([bee31c0](https://github.com/dvirtz/musicbrainz-scripts/commit/bee31c0))

## @dvirtz/acum-work-import-v1.23.3 (2026-10-13)

* fix(acum-work-import): avoid adding duplicate URL ([85b0910](https://github.com/dvirtz/musicbrainz-scripts/commit/85b0910))
* fix(acum-work-import): avoid removing existing artist when resolving warnings ([0ab8cfe](https://github.com/dvirtz/musicbrainz-scripts/commit/0ab8cfe))
* fix(acum-work-import): use correct type when searching missing artist ([c0aae1c](https://github.com/dvirtz/musicbrainz-scripts/commit/c0aae1c))

## @dvirtz/acum-work-import-v1.23.2 (2026-10-02)

* fix(acum-work-import): importing 2nd medium crash ([8064377](https://github.com/dvirtz/musicbrainz-scripts/commit/8064377))

## @dvirtz/acum-work-import-v1.23.1 (2026-10-01)

* fix(acum-work-import): multiple RG links ([021944d](https://github.com/dvirtz/musicbrainz-scripts/commit/021944d))

## @dvirtz/acum-work-import-v1.23.0 (2026-09-28)

* feat(acum-work-import): add ACUM links ([64bcd11](https://github.com/dvirtz/musicbrainz-scripts/commit/64bcd11)), closes [#91](https://github.com/dvirtz/musicbrainz-scripts/issues/91)
* fix(acum-work-import): avoid overriding existing values when updating artist ([f97f742](https://github.com/dvirtz/musicbrainz-scripts/commit/f97f742))

## @dvirtz/acum-work-import-v1.22.0 (2026-09-21)

* feat(acum-work-import): localize and enrich warnings ([4823831](https://github.com/dvirtz/musicbrainz-scripts/commit/4823831))
* feat(acum-work-import): show work disambiguation comment ([7a29c56](https://github.com/dvirtz/musicbrainz-scripts/commit/7a29c56))
* fix(acum-work-import): avoid progress bar getting over dialogs ([0d62d23](https://github.com/dvirtz/musicbrainz-scripts/commit/0d62d23))
* fix(acum-work-import): avoid removing elements on Enter press ([cf38d22](https://github.com/dvirtz/musicbrainz-scripts/commit/cf38d22))
* fix(acum-work-import): prefer input value over saved works ([c455045](https://github.com/dvirtz/musicbrainz-scripts/commit/c455045))
* chore: upgrade typedbrainz ([5ab39df](https://github.com/dvirtz/musicbrainz-scripts/commit/5ab39df))

## @dvirtz/acum-work-import-v1.21.3 (2026-07-08)

* test: support new MB login page ([1f34f25](https://github.com/dvirtz/musicbrainz-scripts/commit/1f34f25)), closes [#198](https://github.com/dvirtz/musicbrainz-scripts/issues/198)
* test(acum-work-import): avoid redirection in test ([d394dc6](https://github.com/dvirtz/musicbrainz-scripts/commit/d394dc6))
* test(acum-work-import): update HAR ([cc19929](https://github.com/dvirtz/musicbrainz-scripts/commit/cc19929))
* fix(acum-work-import): make artist search aliases optional ([8118b93](https://github.com/dvirtz/musicbrainz-scripts/commit/8118b93)), closes [#200](https://github.com/dvirtz/musicbrainz-scripts/issues/200)

## @dvirtz/acum-work-import-v1.21.2 (2026-06-07)

* fix(acum-work-import): compare mediums by position ([66ab73d](https://github.com/dvirtz/musicbrainz-scripts/commit/66ab73d)), closes [#196](https://github.com/dvirtz/musicbrainz-scripts/issues/196)

## @dvirtz/acum-work-import-v1.21.1 (2026-06-01)

* fix(acum-work-import): run on all acum pages ([b48290f](https://github.com/dvirtz/musicbrainz-scripts/commit/b48290f))
* test: avoid calling unrouteAll ([16a5201](https://github.com/dvirtz/musicbrainz-scripts/commit/16a5201))
* test: simplify HAR recording ([7e7926a](https://github.com/dvirtz/musicbrainz-scripts/commit/7e7926a))
* test: use pre-recorded responses for testing ([a746183](https://github.com/dvirtz/musicbrainz-scripts/commit/a746183))

## @dvirtz/acum-work-import-v1.21.0 (2026-05-18)

* feat: simplify work dialog UI ([8736735](https://github.com/dvirtz/musicbrainz-scripts/commit/8736735))
* feat(acum-work-import): save/restore ACUM data ([e29b23d](https://github.com/dvirtz/musicbrainz-scripts/commit/e29b23d)), closes [#186](https://github.com/dvirtz/musicbrainz-scripts/issues/186)

## @dvirtz/acum-work-import-v1.20.7 (2026-04-13)

* fix(acum-work-import): can't assign const property ([ab9f19a](https://github.com/dvirtz/musicbrainz-scripts/commit/ab9f19a))
* fix(acum-work-import): use version number as ACUM ID for translated works ([8d5e304](https://github.com/dvirtz/musicbrainz-scripts/commit/8d5e304)), closes [#163](https://github.com/dvirtz/musicbrainz-scripts/issues/163)

## @dvirtz/acum-work-import-v1.20.6 (2026-03-22)

* chore: enforce no relative imports ([b6adfe9](https://github.com/dvirtz/musicbrainz-scripts/commit/b6adfe9))
* ci: allow ACUM tests to fail ([ce9bfba](https://github.com/dvirtz/musicbrainz-scripts/commit/ce9bfba))
* refactor(acum-work-import): use constants available in typedbrainz ([a5ec077](https://github.com/dvirtz/musicbrainz-scripts/commit/a5ec077))
* refactor(musicbrainz-ext): move waiting for editor state to library ([5280567](https://github.com/dvirtz/musicbrainz-scripts/commit/5280567))

## @dvirtz/acum-work-import-v1.20.5 (2026-01-28)

* fix(acum-work-import): existing artists are still added ([d42e88b](https://github.com/dvirtz/musicbrainz-scripts/commit/d42e88b)), closes [#159](https://github.com/dvirtz/musicbrainz-scripts/issues/159)

## @dvirtz/acum-work-import-v1.20.4 (2026-01-24)

* fix(acum-work-import): directly submit relationships when no works were submitted ([bcd26c5](https://github.com/dvirtz/musicbrainz-scripts/commit/bcd26c5)), closes [#146](https://github.com/dvirtz/musicbrainz-scripts/issues/146)
* refactor(acum-work-import): add rejectRoute method for handling 404 responses ([2350e28](https://github.com/dvirtz/musicbrainz-scripts/commit/2350e28))
* refactor(acum-work-import): extract MB property asserts ([0326643](https://github.com/dvirtz/musicbrainz-scripts/commit/0326643))

## @dvirtz/acum-work-import-v1.20.3 (2026-01-21)

* fix(acum-work-import): enable importing medley work from work editor ([0bb77d8](https://github.com/dvirtz/musicbrainz-scripts/commit/0bb77d8)), closes [#109](https://github.com/dvirtz/musicbrainz-scripts/issues/109)
* refactor(acum-work-import): make form placeholder and URL parsing independent ([b97a1f3](https://github.com/dvirtz/musicbrainz-scripts/commit/b97a1f3))
* refactor(acum-work-import): make more work properties optional ([2084cac](https://github.com/dvirtz/musicbrainz-scripts/commit/2084cac))
* refactor(common-types): add a NonEmptyArray type alias ([fd26bdb](https://github.com/dvirtz/musicbrainz-scripts/commit/fd26bdb))
* ci: upgrade knip and fix issues ([6008960](https://github.com/dvirtz/musicbrainz-scripts/commit/6008960))

## [@dvirtz/acum-work-import-v1.20.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.20.1...@dvirtz/acum-work-import-v1.20.2) (2026-01-20)


### Documentation

* add beta-latest links to READMEs ([28e5d74](https://github.com/dvirtz/musicbrainz-scripts/commit/28e5d74800f5e0f226a53d20ab366c6c9f58b559))


### Tests

* add missing ISWCs ([f3db79d](https://github.com/dvirtz/musicbrainz-scripts/commit/f3db79d5e4bf4d60ed268bfb46acd8e91fb8c56f))

## [@dvirtz/acum-work-import-v1.20.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.20.0...@dvirtz/acum-work-import-v1.20.1) (2025-12-15)


### Refactoring

* **common-ui:** proper css module usage ([d83aec8](https://github.com/dvirtz/musicbrainz-scripts/commit/d83aec82f65e1defbcedb1f7dfe570a0819b5eef))

## [@dvirtz/acum-work-import-v1.20.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.19.5...@dvirtz/acum-work-import-v1.20.0) (2025-12-03)


### Features

* allow selecting more than one medium / recording ([7a2cd7a](https://github.com/dvirtz/musicbrainz-scripts/commit/7a2cd7a4f307aa6b6e4438bc74fd754fedcbac82))


### Bug Fixes

* only insert toolbox when it's created ([a59248c](https://github.com/dvirtz/musicbrainz-scripts/commit/a59248c22f6abeef253cb7b8d3248fb8cd27025f))


### Documentation

* use reference-style links to shorten the badge urls ([8b9fa82](https://github.com/dvirtz/musicbrainz-scripts/commit/8b9fa82d4bf4226d264a40f3441f1f49355bfa11))

## [@dvirtz/acum-work-import-v1.19.5](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.19.4...@dvirtz/acum-work-import-v1.19.5) (2025-11-23)


### Bug Fixes

* restore refetching missing artists ([ff00018](https://github.com/dvirtz/musicbrainz-scripts/commit/ff00018af3e2c15b5fc77ea9cca26ff05ab77782)), closes [#138](https://github.com/dvirtz/musicbrainz-scripts/issues/138)

## [@dvirtz/acum-work-import-v1.19.4](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.19.3...@dvirtz/acum-work-import-v1.19.4) (2025-11-22)


### Build and continuous integration

* use vite watch mode instead of turbo ([5686300](https://github.com/dvirtz/musicbrainz-scripts/commit/5686300254ceeb270aa56b317da9f3dad7a2e492))

## [@dvirtz/acum-work-import-v1.19.3](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.19.2...@dvirtz/acum-work-import-v1.19.3) (2025-11-20)


### Performance improvements

* move artist cache to module level ([4c12bc9](https://github.com/dvirtz/musicbrainz-scripts/commit/4c12bc9c7582e557f89be1fdb2929ff87abf840d))

## [@dvirtz/acum-work-import-v1.19.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.19.1...@dvirtz/acum-work-import-v1.19.2) (2025-11-17)


### Bug Fixes

* avoid adding arrangers when importing a work ([26febc8](https://github.com/dvirtz/musicbrainz-scripts/commit/26febc8187482f781a2de24813ae9f7986dbda29)), closes [#122](https://github.com/dvirtz/musicbrainz-scripts/issues/122)


### Refactoring

* move wait-for-element to a common lib ([d4f75b3](https://github.com/dvirtz/musicbrainz-scripts/commit/d4f75b3c978fe25f2e6ba0712838e20784becfc5))

## [@dvirtz/acum-work-import-v1.19.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.19.0...@dvirtz/acum-work-import-v1.19.1) (2025-11-10)


### Bug Fixes

* main website match ([e083654](https://github.com/dvirtz/musicbrainz-scripts/commit/e0836546005ee472bee4cb161fa97766e552151e))
* unrelated arrangers imported ([0a03c12](https://github.com/dvirtz/musicbrainz-scripts/commit/0a03c12dba5333e0e26abc7ae7b7350a904afdea)), closes [#128](https://github.com/dvirtz/musicbrainz-scripts/issues/128)


### Tests

* make musicbrainz-test reusable by other scripts ([ca39c12](https://github.com/dvirtz/musicbrainz-scripts/commit/ca39c125edcdb70b1d2b5beb3c3ce9ac66a92905))
* move script injection to base class ([2e95da6](https://github.com/dvirtz/musicbrainz-scripts/commit/2e95da6c8d0e47e5f9defd5623be49d51dd0911f))
* reuse test release ([8d32bc2](https://github.com/dvirtz/musicbrainz-scripts/commit/8d32bc281fce41276fdea4f0fcaadfd8324c2385))
* unset timeout during debug ([2b50c5f](https://github.com/dvirtz/musicbrainz-scripts/commit/2b50c5fd7d739e4c99800157e6b3322dfe5d3882))


### Refactoring

* add function to get current edit note ([3051bab](https://github.com/dvirtz/musicbrainz-scripts/commit/3051babb6ecf642620b1bf248c3f270f2fd2acf9))

## [@dvirtz/acum-work-import-v1.19.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.18.1...@dvirtz/acum-work-import-v1.19.0) (2025-10-16)


### Features

* avoid adding unknown artist or already linked artists to existing works ([c32dc32](https://github.com/dvirtz/musicbrainz-scripts/commit/c32dc32f42a3657b2f8cb3d95842f2115ea9fdc5)), closes [#112](https://github.com/dvirtz/musicbrainz-scripts/issues/112)


### Bug Fixes

* only get specific translated version ([12304af](https://github.com/dvirtz/musicbrainz-scripts/commit/12304af63ccbc4bcd013160c070e9d4568342f5a))
* warning css on work editor ([b823fd3](https://github.com/dvirtz/musicbrainz-scripts/commit/b823fd38b012744c2f67e1ffd835692bcf1da77d))

## [@dvirtz/acum-work-import-v1.18.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.18.0...@dvirtz/acum-work-import-v1.18.1) (2025-09-20)


### Documentation

* update README to clarify submission process and modify related image ([1553902](https://github.com/dvirtz/musicbrainz-scripts/commit/155390255b179c94d79083465fab2303ce3e348b))

## [@dvirtz/acum-work-import-v1.18.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.17.0...@dvirtz/acum-work-import-v1.18.0) (2025-09-19)


### Features

* replace original submit button with a custom button in AcumImporter ([eaefb58](https://github.com/dvirtz/musicbrainz-scripts/commit/eaefb58ef93667be7e8a00b34ee061765e0d5646))

## [@dvirtz/acum-work-import-v1.17.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.16.3...@dvirtz/acum-work-import-v1.17.0) (2025-07-25)


### Features

* use workId as ACUM ID instead of versionId ([3b7733d](https://github.com/dvirtz/musicbrainz-scripts/commit/3b7733d1fd77b2cab820525e6cdd8b038e9ca6b6))

## [@dvirtz/acum-work-import-v1.16.3](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.16.2...@dvirtz/acum-work-import-v1.16.3) (2025-07-24)


### Build and continuous integration

* keep dependency versions same across packages ([6c3a2b5](https://github.com/dvirtz/musicbrainz-scripts/commit/6c3a2b585de396b43186e04e8c8a1e7791d095e9))

## [@dvirtz/acum-work-import-v1.16.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.16.1...@dvirtz/acum-work-import-v1.16.2) (2025-07-10)


### Bug Fixes

* take version work ID from url if available ([720e670](https://github.com/dvirtz/musicbrainz-scripts/commit/720e670d4132097bd384f0fe747bba39b91f791d)), closes [#94](https://github.com/dvirtz/musicbrainz-scripts/issues/94)

## [@dvirtz/acum-work-import-v1.16.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.16.0...@dvirtz/acum-work-import-v1.16.1) (2025-07-09)


### Bug Fixes

* two work links visible ([3b59778](https://github.com/dvirtz/musicbrainz-scripts/commit/3b597788e01fabf36f344154674354381142d1ed)), closes [#107](https://github.com/dvirtz/musicbrainz-scripts/issues/107)

## [@dvirtz/acum-work-import-v1.16.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.15.0...@dvirtz/acum-work-import-v1.16.0) (2025-07-09)


### Features

* less custom UI ([ea7fc52](https://github.com/dvirtz/musicbrainz-scripts/commit/ea7fc523d808566b29f0bd1237b9815edcb43a52)), closes [#88](https://github.com/dvirtz/musicbrainz-scripts/issues/88) [#92](https://github.com/dvirtz/musicbrainz-scripts/issues/92)
* replace url with ID when pasting a link ([7631634](https://github.com/dvirtz/musicbrainz-scripts/commit/76316346a7f5f48fadec2c5fcaa6cd9597c3d9bd)), closes [#95](https://github.com/dvirtz/musicbrainz-scripts/issues/95)


### Bug Fixes

* support all ACUM work types ([c55eaf3](https://github.com/dvirtz/musicbrainz-scripts/commit/c55eaf3b981d887f0076785d8455853a3b60c5ca)), closes [#86](https://github.com/dvirtz/musicbrainz-scripts/issues/86)
* translated work field name ([14d2429](https://github.com/dvirtz/musicbrainz-scripts/commit/14d242973bd725ea6bdae17f5c31b6a5c463f98d))


### Build and continuous integration

* release without turbo ([0c5103a](https://github.com/dvirtz/musicbrainz-scripts/commit/0c5103a3b5f20606c3ce989a71fc8bfceecc4a19)), closes [#103](https://github.com/dvirtz/musicbrainz-scripts/issues/103)
* use Turborepo for project management ([2107f3e](https://github.com/dvirtz/musicbrainz-scripts/commit/2107f3e5e7b0f9ab8f03c8a1e8c2427cf730d10e))


### General maintenance

* add dev scripts ([fa48b83](https://github.com/dvirtz/musicbrainz-scripts/commit/fa48b83a04b2ee7f8695d8794fbd05a6ca5d437d))

## [@dvirtz/acum-work-import-v1.15.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.14.1...@dvirtz/acum-work-import-v1.15.0) (2025-05-06)


### Features

* use GM.addStyle to insert css ([f12a19b](https://github.com/dvirtz/musicbrainz-scripts/commit/f12a19be715ed964377fed3062701b22a009983f))


### Bug Fixes

* settings dialog rendering ([381788e](https://github.com/dvirtz/musicbrainz-scripts/commit/381788e687abf484dbbaa7472b635c5ac906ab7b))


### Build and continuous integration

* build with vite ([9cdacc0](https://github.com/dvirtz/musicbrainz-scripts/commit/9cdacc0d32b34da4855ecfcd0cb8e57f0499fe43)), closes [#60](https://github.com/dvirtz/musicbrainz-scripts/issues/60)


### Refactoring

* simplify test fixture with inheritance ([4219037](https://github.com/dvirtz/musicbrainz-scripts/commit/421903774280e3199fd86970f5ff093022259a97))

## [@dvirtz/acum-work-import-v1.14.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.14.0...@dvirtz/acum-work-import-v1.14.1) (2025-04-09)


### Documentation

* fix broken markdown links ([f376d25](https://github.com/dvirtz/musicbrainz-scripts/commit/f376d25aedeebaa004974707222cf26d6f5b82ce))

## [@dvirtz/acum-work-import-v1.14.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.13.3...@dvirtz/acum-work-import-v1.14.0) (2025-04-07)


### Features

* match artists by ACUM link ([dd0a27c](https://github.com/dvirtz/musicbrainz-scripts/commit/dd0a27c02df26be5192b2b279fe53f2e3143e39a)), closes [#79](https://github.com/dvirtz/musicbrainz-scripts/issues/79)


### Tests

* import userscript using absolute path ([4748f0d](https://github.com/dvirtz/musicbrainz-scripts/commit/4748f0d4e02cb3533b3de251904c3f0c0b6946b9))

## [@dvirtz/acum-work-import-v1.13.3](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.13.2...@dvirtz/acum-work-import-v1.13.3) (2025-04-06)


### Build and continuous integration

* fix semantic release ([758c368](https://github.com/dvirtz/musicbrainz-scripts/commit/758c3687579f125b97b255abb45dddf37caae612))

## [@dvirtz/acum-work-import-v1.13.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.13.1...@dvirtz/acum-work-import-v1.13.2) (2025-04-06)


### Bug Fixes

* add missing grants ([e9f31e2](https://github.com/dvirtz/musicbrainz-scripts/commit/e9f31e22cebb486cf67e440ea4281a2c2aea763c))
* wait for MB to be populated ([88fbd47](https://github.com/dvirtz/musicbrainz-scripts/commit/88fbd47f0019e86927a8ca64938b6bb8200b933a))


### Refactoring

* modularize common code ([efda267](https://github.com/dvirtz/musicbrainz-scripts/commit/efda267b776499ceb62b41ff6de373d3640daf3f))

## [@dvirtz/acum-work-import-v1.13.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.13.0...@dvirtz/acum-work-import-v1.13.1) (2025-03-23)


### Bug Fixes

* edit existing work results in error 400 ([c4e622b](https://github.com/dvirtz/musicbrainz-scripts/commit/c4e622bc81efaa89a9d3577852f88b152b7c0d4d))

## [@dvirtz/acum-work-import-v1.13.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.12.1...@dvirtz/acum-work-import-v1.13.0) (2025-02-23)


### Features

* support medley recordings ([6439ebf](https://github.com/dvirtz/musicbrainz-scripts/commit/6439ebf5403af15e79c640e60816e2a4a43bfa99))


### Bug Fixes

* alert on editing existing work ([c83be40](https://github.com/dvirtz/musicbrainz-scripts/commit/c83be408a3f4fdb4dea1c0ec340854eb8728365d))
* unloaded medium tracks ([68afa7d](https://github.com/dvirtz/musicbrainz-scripts/commit/68afa7dfc6d12a039997c911f9a6daa38927c6db))

## [@dvirtz/acum-work-import-v1.12.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.12.0...@dvirtz/acum-work-import-v1.12.1) (2025-02-10)


### Bug Fixes

* no need to search all versions ([3931bb2](https://github.com/dvirtz/musicbrainz-scripts/commit/3931bb293568d5626884ffe21ea0d769509764b8))

## [@dvirtz/acum-work-import-v1.12.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.11.0...@dvirtz/acum-work-import-v1.12.0) (2025-02-09)


### Features

* get paged work versions ([b81038e](https://github.com/dvirtz/musicbrainz-scripts/commit/b81038e2f9068c3d645aadda8e198f57f0cb7917))
* import version from work UI ([74464d8](https://github.com/dvirtz/musicbrainz-scripts/commit/74464d855ab24c6d1a218057405c072bffe0aa83))
* make language setting optional ([b844a1c](https://github.com/dvirtz/musicbrainz-scripts/commit/b844a1c819862dce3b506822ea9e17d27c4e1f53)), closes [#59](https://github.com/dvirtz/musicbrainz-scripts/issues/59)
* support poetry works ([3259abc](https://github.com/dvirtz/musicbrainz-scripts/commit/3259abc7cc9b2c0c76f96bd11d49ae34bbbf6faf))


### Bug Fixes

* empty pipeline error ([d49f72d](https://github.com/dvirtz/musicbrainz-scripts/commit/d49f72dc179ad6822b1c83b172eaac241b7c7e98))
* error when no existing work found ([9d4de46](https://github.com/dvirtz/musicbrainz-scripts/commit/9d4de46f167686134247cf181fd1b2817935d56c))

## [@dvirtz/acum-work-import-v1.11.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.10.0...@dvirtz/acum-work-import-v1.11.0) (2025-02-02)


### Features

* find existing works ([a4aebb3](https://github.com/dvirtz/musicbrainz-scripts/commit/a4aebb398814ea1fb2026edf28aa7c634034152c))


### Bug Fixes

* default entity type was undefined ([2ba1452](https://github.com/dvirtz/musicbrainz-scripts/commit/2ba145275c836a0fe9ca99e9d75b069899bff09e))

## [@dvirtz/acum-work-import-v1.10.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.9.1...@dvirtz/acum-work-import-v1.10.0) (2025-01-19)


### Features

* add Sketch essence type and isSong utility function ([886d85b](https://github.com/dvirtz/musicbrainz-scripts/commit/886d85bf6343860bda6cf2c9e45794738a63f9d0))


### Bug Fixes

* correct ID pattern and entity priority ([011c68e](https://github.com/dvirtz/musicbrainz-scripts/commit/011c68e55eafedbea30b8b4b463886540b9d63a8))
* fallback to track name if original name is missing ([19413b6](https://github.com/dvirtz/musicbrainz-scripts/commit/19413b65b662745c3610749dbb47035e3e612565))


### Refactoring

* redundant return ([0e5a28c](https://github.com/dvirtz/musicbrainz-scripts/commit/0e5a28ccc13246a94c709df031ce8c027f413f04))

## [@dvirtz/acum-work-import-v1.9.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.9.0...@dvirtz/acum-work-import-v1.9.1) (2025-01-17)


### Bug Fixes

* allow more ID patterns ([9217f42](https://github.com/dvirtz/musicbrainz-scripts/commit/9217f4202d5fe87ac7d2008f634d41fe7f980c8f)), closes [#56](https://github.com/dvirtz/musicbrainz-scripts/issues/56)
* clearer error reporting ([3bd3d1b](https://github.com/dvirtz/musicbrainz-scripts/commit/3bd3d1bc00e39c7dc324aff1f2647904ff18440f))


### Refactoring

* type safer imports ([81b7f8e](https://github.com/dvirtz/musicbrainz-scripts/commit/81b7f8e454e3b728ea9ed7939dbcad622a75ca73))

## [@dvirtz/acum-work-import-v1.9.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.8.1...@dvirtz/acum-work-import-v1.9.0) (2025-01-14)


### Features

* import specific version ([5ce6808](https://github.com/dvirtz/musicbrainz-scripts/commit/5ce6808c2310ea68d609e11ece8ac6c03c90e2dd))


### Bug Fixes

* correct recording check state ([8b05a02](https://github.com/dvirtz/musicbrainz-scripts/commit/8b05a02d758bb90ae9afdd07824a11ce328ef86c))
* improve track filtering logic in album import ([4facf54](https://github.com/dvirtz/musicbrainz-scripts/commit/4facf548ad9a83b3f561e1dfd18d1ab70114fd97)), closes [#52](https://github.com/dvirtz/musicbrainz-scripts/issues/52)

## [@dvirtz/acum-work-import-v1.8.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.8.0...@dvirtz/acum-work-import-v1.8.1) (2025-01-11)


### Bug Fixes

* importing a single work from an album ([50e8f16](https://github.com/dvirtz/musicbrainz-scripts/commit/50e8f16c228d463c8c5835acd0ef2e2de5e0f05a)), closes [#50](https://github.com/dvirtz/musicbrainz-scripts/issues/50)


### General maintenance

* spell check commit message ([3422b71](https://github.com/dvirtz/musicbrainz-scripts/commit/3422b7179159121fdbec9a8803a0b1e93036db0e))


### Refactoring

* split long function ([9f271d0](https://github.com/dvirtz/musicbrainz-scripts/commit/9f271d044b67128478a970d3ef7ab44da55d7920))

## [@dvirtz/acum-work-import-v1.8.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.7.0...@dvirtz/acum-work-import-v1.8.0) (2025-01-09)


### Features

* allow importing a single work from release editor ([94be6c9](https://github.com/dvirtz/musicbrainz-scripts/commit/94be6c9b9838beca8d9858f36729f2dff97a9947)), closes [#48](https://github.com/dvirtz/musicbrainz-scripts/issues/48)

## [@dvirtz/acum-work-import-v1.7.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.6.2...@dvirtz/acum-work-import-v1.7.0) (2025-01-07)


### Features

* process all recordings if none are selected and only one medium exists ([da90d30](https://github.com/dvirtz/musicbrainz-scripts/commit/da90d308a45053a709a6e51bb48a425958c8c9f6))

## [@dvirtz/acum-work-import-v1.6.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.6.1...@dvirtz/acum-work-import-v1.6.2) (2025-01-06)


### Bug Fixes

* use work when there's no versions ([08ec232](https://github.com/dvirtz/musicbrainz-scripts/commit/08ec232abe8a0279d38dd2cab7c92bb9e81d5265)), closes [#42](https://github.com/dvirtz/musicbrainz-scripts/issues/42)

## [@dvirtz/acum-work-import-v1.6.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.6.0...@dvirtz/acum-work-import-v1.6.1) (2025-01-05)


### Bug Fixes

* keep different case recording name ([8617ea2](https://github.com/dvirtz/musicbrainz-scripts/commit/8617ea209a708536d31a4f7524a48494cd69acb9))

## [@dvirtz/acum-work-import-v1.6.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.5.2...@dvirtz/acum-work-import-v1.6.0) (2025-01-02)


### Features

* match artist by alias ([4947e08](https://github.com/dvirtz/musicbrainz-scripts/commit/4947e0854ecc7bb8377744b5981c50cb5568de43)), closes [#41](https://github.com/dvirtz/musicbrainz-scripts/issues/41)

## [@dvirtz/acum-work-import-v1.5.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.5.1...@dvirtz/acum-work-import-v1.5.2) (2024-12-31)


### Bug Fixes

* discard empty attribute fields ([a9f99e6](https://github.com/dvirtz/musicbrainz-scripts/commit/a9f99e6b46b085f1bd5942bd244372ec76a1884b))
* relax ID patterns ([ead68dc](https://github.com/dvirtz/musicbrainz-scripts/commit/ead68dc940eceda0d275b3dce2ead6c2200844c6)), closes [#39](https://github.com/dvirtz/musicbrainz-scripts/issues/39)


### General maintenance

* fix spelling ([00389da](https://github.com/dvirtz/musicbrainz-scripts/commit/00389da1d549f164d814cb67896da8172a6c8a39))

## [@dvirtz/acum-work-import-v1.5.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.5.0...@dvirtz/acum-work-import-v1.5.1) (2024-12-30)


### Bug Fixes

* attributes are rendered in different order ([2d4d074](https://github.com/dvirtz/musicbrainz-scripts/commit/2d4d074e28aa8d4e91a093874cce019269153022))
* infinitely waiting mutation observer ([abef589](https://github.com/dvirtz/musicbrainz-scripts/commit/abef589ee88f1e185eb46ceb18c33d4b4b647869)), closes [#37](https://github.com/dvirtz/musicbrainz-scripts/issues/37)
* removing work from release editor ([2bed1db](https://github.com/dvirtz/musicbrainz-scripts/commit/2bed1db80946290b99b9cc1a172225da6a3a9626))


### General maintenance

* use localeCompare to compare names ([6d6fb50](https://github.com/dvirtz/musicbrainz-scripts/commit/6d6fb5036cacf5fa19343409e79a942895246d4f))

## [@dvirtz/acum-work-import-v1.5.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.4.0...@dvirtz/acum-work-import-v1.5.0) (2024-12-22)


### Features

* support foreign language ([350609d](https://github.com/dvirtz/musicbrainz-scripts/commit/350609dd1621e585cf16f8e3f175e8bd7679e1dd))


### Bug Fixes

* link composers and authors ([5ff98db](https://github.com/dvirtz/musicbrainz-scripts/commit/5ff98db194710702d9e12e1f7da19c357ebfb087))


### General maintenance

* remove redundant warning clear ([6b19588](https://github.com/dvirtz/musicbrainz-scripts/commit/6b19588f3c15cbcfc435c67b6b0fc58877bf7d72))

## [@dvirtz/acum-work-import-v1.4.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.3.0...@dvirtz/acum-work-import-v1.4.0) (2024-12-21)


### Features

* support URL pasting ([810f657](https://github.com/dvirtz/musicbrainz-scripts/commit/810f657e3b809f2122a39a64097fb2a22ee4d5da)), closes [#33](https://github.com/dvirtz/musicbrainz-scripts/issues/33)

## [@dvirtz/acum-work-import-v1.3.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.2.1...@dvirtz/acum-work-import-v1.3.0) (2024-12-17)


### Features

* more detailed warnings ([3c2cb85](https://github.com/dvirtz/musicbrainz-scripts/commit/3c2cb853fa855e4d7140e1522845d42476e3cd63))

## [@dvirtz/acum-work-import-v1.2.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.2.0...@dvirtz/acum-work-import-v1.2.1) (2024-12-17)


### Bug Fixes

* commit version change ([8b90d69](https://github.com/dvirtz/musicbrainz-scripts/commit/8b90d698598e19ffcade692d0e6cc9403ea71b04))

## [@dvirtz/acum-work-import-v1.2.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.1.0...@dvirtz/acum-work-import-v1.2.0) (2024-12-16)


### Features

* import single works ([b19cffa](https://github.com/dvirtz/musicbrainz-scripts/commit/b19cffaf7d9904087c23941a4c54b3d0810027cc))

## [@dvirtz/acum-work-import-v1.1.0](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.0.2...@dvirtz/acum-work-import-v1.1.0) (2024-12-07)


### Features

* support more work essences ([cc59bc0](https://github.com/dvirtz/musicbrainz-scripts/commit/cc59bc0e9dad4bc7c2a04619fcdc289528323700))

## [@dvirtz/acum-work-import-v1.0.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.0.1...@dvirtz/acum-work-import-v1.0.2) (2024-12-06)


### Bug Fixes

* disable submission buttons while submitting ([a8919d8](https://github.com/dvirtz/musicbrainz-scripts/commit/a8919d82c271ea10ea22ed117445d26d21ef43a4))
* download url ([8e234ac](https://github.com/dvirtz/musicbrainz-scripts/commit/8e234ac0cc29bf1abbd2e30f231c3d7c691ad06c))
* remove unneeded class ([52f73ed](https://github.com/dvirtz/musicbrainz-scripts/commit/52f73edc94dbbd55d373fd3fa0dcc8c63cb38b38))


### General maintenance

* create github release only from root ([ff93710](https://github.com/dvirtz/musicbrainz-scripts/commit/ff9371069d008be91b4d8ac156b7e3a473875474))

## [@dvirtz/acum-work-import-v1.0.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.0.0...@dvirtz/acum-work-import-v1.0.1) (2024-12-01)


### General maintenance

* fix version ([1c1c9ff](https://github.com/dvirtz/musicbrainz-scripts/commit/1c1c9fff0ca6655ee9c3d586817297e7a9bd3b79))
* fix version regex ([c138cf1](https://github.com/dvirtz/musicbrainz-scripts/commit/c138cf1b0c47084ffce160907a51e23aa2f7b945))
* **release:** 1.0.1-beta.1 [skip ci] ([a46f59c](https://github.com/dvirtz/musicbrainz-scripts/commit/a46f59c2a12f63d0cf9bd6e097c4d2d96c804fd7))
* **release:** 1.0.1-beta.2 [skip ci] ([1c2cf05](https://github.com/dvirtz/musicbrainz-scripts/commit/1c2cf053766df13885f7bdc01186d25c94995e7a))
* update userscript version and push to git ([8d4ac9b](https://github.com/dvirtz/musicbrainz-scripts/commit/8d4ac9b207a710896583944f73dcadacb437dd01))

## [@dvirtz/acum-work-import-v1.0.1-beta.2](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.0.1-beta.1...@dvirtz/acum-work-import-v1.0.1-beta.2) (2024-12-01)


### General maintenance

* update userscript version and push to git ([76f53cd](https://github.com/dvirtz/musicbrainz-scripts/commit/76f53cdad16d8adf3869cae17685979114bf4bf6))

## [@dvirtz/acum-work-import-v1.0.1-beta.1](https://github.com/dvirtz/musicbrainz-scripts/compare/@dvirtz/acum-work-import-v1.0.0...@dvirtz/acum-work-import-v1.0.1-beta.1) (2024-12-01)


### General maintenance

* fix version ([dba4df2](https://github.com/dvirtz/musicbrainz-scripts/commit/dba4df25d1b27f2000460004d4f72f1958dc2bc9))

## @dvirtz/acum-work-import-v1.0.0 (2024-12-01)


### Features

* add ACUM work importer ([678924a](https://github.com/dvirtz/musicbrainz-scripts/commit/678924af4b416bc97f96ac38c84b5cf046b2c19b))
* add progress bar to work import and submit ([ffd0b33](https://github.com/dvirtz/musicbrainz-scripts/commit/ffd0b3320116a28e6adfdd594d8e7393f10bcb8a))
* add track number to warnings ([c2e4e8d](https://github.com/dvirtz/musicbrainz-scripts/commit/c2e4e8d8e2976a43e3595b0e6e64d3fcc38b5a69))


### Bug Fixes

* rate limit musicbrainz accesses ([2ab537b](https://github.com/dvirtz/musicbrainz-scripts/commit/2ab537bda57f4490b68781deffb2b8b98150b5a8))
* typescript & eslint errors ([c4d8e2c](https://github.com/dvirtz/musicbrainz-scripts/commit/c4d8e2c4d0eed5546da686ffde3dfc241091abe7))


### Documentation

* fix readme images ([58c6f28](https://github.com/dvirtz/musicbrainz-scripts/commit/58c6f28e83b60be100998f95996d242f76107931))


### Build and continuous integration

* publish scripts to github releases ([b057010](https://github.com/dvirtz/musicbrainz-scripts/commit/b057010da9e8e588c5c3c468df2deb9bbcae69bf))
