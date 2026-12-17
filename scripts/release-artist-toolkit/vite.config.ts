import defineConfig from '@repo/vite-config/userscript-config';

export default defineConfig('release-artist-toolkit', {
  name: 'Release artist toolkit',
  description:
    'Release editor tools: change-all default, manage artist credits, and copy release credit from release group.',
  version: '1.1.3-beta.2',
  // icon: 'https://nocs.acum.org.il/acumsitesearchdb/resources/images/faviconSite.svg',
  match: [
    'http*://*.musicbrainz.org/release/*/edit',
    'http*://*.musicbrainz.org/release/*/edit?*',
    'http*://*.musicbrainz.org/release/add',
    'http*://*.musicbrainz.org/release/add?*',
  ],
});
