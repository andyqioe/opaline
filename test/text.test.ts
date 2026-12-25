// Measures the contrast of all text, on the stone that the GPU draws. Build the project before you run these tests.

import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { after, before, describe, test } from 'node:test';
import { find_weak_text } from './contrast.ts';
import { type Site, THEMES, start_site, wait_rest } from './site.ts';

const COMPONENTS = new URL('../components/', import.meta.url);
/** The place of the pointer sets the angle of the light. Each number is a part of the window. */
const LIGHTS = [[0.5, 0.5], [0.02, 0.05], [0.95, 0.95]] as const;
const VIEWS = [
  { device: 'desktop', width: 1000, height: 700, page_ids: ['lens', 'cuts', 'light', 'Sidebar'] },
  { device: 'phone', width: 390, height: 780, page_ids: ['lens', 'cuts', 'light'] },
];

let site: Site;
before(async () => { site = await start_site(); });
after(() => site.stop());

const entries = await readdir(COMPONENTS, { withFileTypes: true });
const names = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);

for (const theme of THEMES) {
  describe(`${theme} theme`, { concurrency: 3 }, () => {
    for (const name of names) {
      test(`a person can read all text in the example of ${name}`, async () => {
        const [, height] = /height=(\d+)/.exec(await readFile(new URL(`${name}/example.tsx`, COMPONENTS), 'utf8'))!;
        const page = await site.open(`/components/${name}/preview.html`, { theme, viewport: { width: 960, height: Number(height) } });
        await wait_rest(page);
        assert.deepEqual(await find_weak_text(page), []);
        await page.context().close();
      });
    }

    for (const { device, page_id, width, height } of VIEWS.flatMap(({ page_ids, ...view }) => page_ids.map((page_id) => ({ ...view, page_id })))) {
      test(`a person can read the page ${page_id} of the bench on a ${device}`, async () => {
        const page = await site.open('/index.html', { theme, state: { page_id }, viewport: { width, height } });
        for (const [x, y] of LIGHTS) {
          await page.mouse.move(x * width, y * height);
          await wait_rest(page);
          assert.deepEqual(await find_weak_text(page), []);
        }
        await page.context().close();
      });
    }
  });
}
