// Examines the examples and the bench with axe. The contrast is not here: text.test.ts measures it on the stone.

import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { after, before, describe, test } from 'node:test';
import type { AxeResults } from 'axe-core';
import type { Page } from 'playwright';
import { type Site, remove_gpu, start_site } from './site.ts';

const AXE_SCRIPT = await readFile(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const EXAMPLES = (await readdir(new URL('../components/', import.meta.url), { withFileTypes: true })).filter((entry) => entry.isDirectory());

let site: Site;
before(async () => { site = await start_site(); });
after(() => site.stop());

async function find_errors(page: Page, skipped_rules: readonly string[]): Promise<string[]> {
  await page.waitForTimeout(600);
  await page.evaluate(AXE_SCRIPT);
  const rules = Object.fromEntries(['color-contrast', ...skipped_rules].map((name) => [name, { enabled: false }]));
  const { violations }: AxeResults = await page.evaluate((options) => (window as any).axe.run(document, options), { rules });
  return violations.flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id}: ${target}`));
}

describe('axe finds no error', { concurrency: 3 }, () => {
  for (const { name } of EXAMPLES) {
    test(`in the example of ${name}`, async () => {
      const page = await site.open(`/components/${name}/preview.html`, { before: remove_gpu });
      // An example is a part of a page, so it has no landmarks and no title.
      assert.deepEqual(await find_errors(page, ['region', 'landmark-one-main', 'page-has-heading-one']), []);
    });
  }
  for (const page_id of ['lens', 'cuts', 'light', 'Slider', 'Field']) {
    test(`on the page ${page_id} of the bench`, async () => {
      const page = await site.open('/index.html', { before: remove_gpu, state: { page_id }, viewport: { width: 1280, height: 800 } });
      assert.deepEqual(await find_errors(page, []), []);
    });
  }
});
