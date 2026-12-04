import {expect, test} from '@playwright/test';
import {UserscriptPage} from '@repo/test-support/userscript-page';
import {NonUrlRelatableEntityTypeT, WsJsEditResponseT} from 'typedbrainz/types';

export type Work = {
  title: string;
  disambiguation: string;
  'type-id': string;
  iswcs: string[];
  languages: string[];
  attributes: {type: string; value: string; 'type-id': string}[];
};

export class MusicbrainzPage {
  public constructor(
    public userscriptPage: UserscriptPage,
    public page = userscriptPage.page
  ) {}

  static async create(userscriptPage: UserscriptPage) {
    const musicbrainzPage = new MusicbrainzPage(userscriptPage);
    await musicbrainzPage.login();
    return musicbrainzPage;
  }

  async login() {
    if (this.userscriptPage.isHarReplay) {
      return;
    }

    await this.page.goto('/login');
    // Check if we are already logged in
    if (this.page.url().includes('/login')) {
      const username = this.envVar('MB_USERNAME');
      const password = this.envVar('MB_PASSWORD');
      const usernameBox = this.page.getByLabel('Username');
      await usernameBox.fill(username);
      const passwordBox = this.page.getByLabel('Password');
      await passwordBox.fill(password);
      const loginButton = this.page.getByRole('button', {name: /(Log|Sign) in/});
      await loginButton.click();
    }

    if (this.page.url().includes('/oauth2/authorize')) {
      const allowButton = this.page.getByRole('button', {name: 'Allow access'});
      await allowButton.click();
    }
  }

  private envVar(name: string): string {
    const value = process.env[name];
    if (!value) {
      throw new Error(`Environment variable ${name} is required`);
    }
    return value;
  }

  async createEdit(body: object, baseURL: string | undefined): Promise<WsJsEditResponseT> {
    return this.userscriptPage.requestJSON<WsJsEditResponseT>('/ws/js/edit/create', {
      data: body,
      method: 'POST',
      baseURL,
    });
  }

  async findEntitiesDirect(
    entityType: 'event' | 'place' | 'series' | 'release',
    name: string,
    baseURL: string | undefined
  ): Promise<string[]> {
    const results = await this.userscriptPage.requestJSON<Array<{name: string; gid: string} | {pages: number}>>(
      `/ws/js/${entityType}`,
      {
        baseURL,
        params: {q: name, direct: 'true'},
      }
    );
    return results.flatMap(result => ('name' in result && result.name === name ? [result.gid] : [])).sort();
  }

  fixtureEditNote(): string {
    expect(this.userscriptPage.isHarReplay, 'Fixture creation is only allowed in record mode.').toBe(false);
    const info = test.info();
    const lines = [
      'Created by @dvirtz/musicbrainz-scripts test fixture.',
      `Test: ${info.titlePath.join(' > ')}`,
      `Project: ${info.project.name}`,
      `Retry: ${info.retry}; repeat: ${info.repeatEachIndex}; worker: ${info.workerIndex}; parallel index: ${info.parallelIndex}`,
      `Timestamp: ${new Date().toISOString()}`,
      `Process ID: ${process.pid}`,
    ];
    const {GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID, GITHUB_RUN_ATTEMPT, GITHUB_SHA} = process.env;
    if (GITHUB_SERVER_URL && GITHUB_REPOSITORY && GITHUB_RUN_ID) {
      const runUrl = `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`;
      lines.push(`CI run: ${runUrl}${GITHUB_RUN_ATTEMPT ? `/attempts/${GITHUB_RUN_ATTEMPT}` : ''}`);
    }
    if (GITHUB_SHA) {
      lines.push(`Commit: ${GITHUB_SHA}`);
    }
    return lines.join('\n');
  }

  async deleteEntity(
    entityType: NonUrlRelatableEntityTypeT,
    gid: string,
    editNote: string,
    baseURL: string | undefined
  ) {
    await this.userscriptPage.request(`/${entityType}/${gid}/delete`, {
      form: {
        'confirm.edit_note': editNote,
      },
      method: 'POST',
      baseURL,
    });
  }

  async editTracklist(release: string) {
    await this.userscriptPage.goto(`release/${release}/edit`);

    await this.page.getByRole('link', {name: 'Tracklist'}).click();
  }

  public expectWorkCreateToMatch(postData: {[k: string]: unknown}, work: Work) {
    expect(postData).toMatchObject({
      'edit-work.name': work.title,
      'edit-work.comment': work.disambiguation,
      'edit-work.type_id': work['type-id'],
      'edit-work.edit_note': expect.stringMatching(
        /Imported from .* using userscript version 1.0.0 from https:\/\/homepage.com./
      ),
    });
    expect(work.iswcs.map((value, index) => postData[`edit-work.iswcs.${index}`]).sort()).toEqual(work.iswcs.sort());
    expect(work.languages.map((value, index) => postData[`edit-work.languages.${index}`]).sort()).toEqual(
      work.languages.sort()
    );
    expect(
      work.attributes
        .map((value, index) => ({
          'type-id': postData[`edit-work.attributes.${index}.type_id`],
          value: postData[`edit-work.attributes.${index}.value`],
        }))
        .sort()
    ).toEqual(
      work.attributes
        .map(attr => ({
          'type-id': attr['type-id'],
          value: attr.value,
        }))
        .sort()
    );
  }
}
