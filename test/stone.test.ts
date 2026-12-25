// Tests the stone, its GPU and the settings of the system. Build the project before you run these tests.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type { Page } from 'playwright';
import { find_weak_text } from './contrast.ts';
import { type Site, remove_gpu, start_site, wait_rest } from './site.ts';

/** Glisse prepares some of its lenses in the first seconds. After that, the GPU must have no work for this time. */
const REST_MS = 3000;

let site: Site;
before(async () => { site = await start_site(); });
after(() => site.stop());

function count_draws(page: Page): Promise<number> {
  return page.evaluate(() => window.spy.draw_count);
}

function count_images(page: Page): Promise<number> {
  return page.evaluate(() => Number(document.querySelector<HTMLElement>('[data-glisse-backdrop]')!.dataset['frame']));
}

function count_contexts(page: Page): Promise<number> {
  return page.evaluate(() => window.spy.contexts.filter((context) => !context.isContextLost()).length);
}

describe('the stone', { concurrency: 3 }, () => {
  for (const name of ['Toolbar', 'Slider', 'Switch', 'Progress', 'Spinner', 'Menu']) {
    test(`the GPU has no work while the page with ${name} is at rest`, async () => {
      const page = await site.open(`/components/${name}/preview.html`);
      await wait_rest(page, REST_MS);
    });
  }

  test('the light follows the pointer', async () => {
    const page = await site.open('/components/Stone/preview.html');
    await wait_rest(page);
    const first_count = await count_images(page);
    await page.mouse.move(700, 100);
    await wait_rest(page);
    assert.ok(await count_images(page) > first_count);
  });

  test('the light does not move for a person who asks for less motion', async () => {
    const page = await site.open('/components/Stone/preview.html', { reducedMotion: 'reduce' });
    await wait_rest(page);
    const first_count = await count_images(page);
    await page.mouse.move(700, 100);
    await page.waitForTimeout(REST_MS);
    assert.equal(await count_images(page), first_count);
  });

  test('the stone and the glass come back after the browser takes the GPU', async () => {
    const page = await site.open('/components/Glass/preview.html', { theme: 'dark' });
    await wait_rest(page);
    const first_count = await count_images(page);
    await page.evaluate(() => {
      for (const context of window.spy.contexts) context.getExtension('WEBGL_lose_context')?.loseContext();
    });
    await page.mouse.move(700, 100);
    await wait_rest(page);
    assert.ok(await count_images(page) > first_count);
    assert.deepEqual(await find_weak_text(page), []);
  });

  test('React can remove the stone', async () => {
    const page = await site.open('/blank.html');
    await page.evaluate(() => {
      const { React, ReactDOM, Opaline, document } = window as any;
      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(React.createElement(React.StrictMode, null, React.createElement(Opaline.Stone)));
      Object.assign(window, { root });
    });
    await wait_rest(page);
    assert.equal(await count_contexts(page), 1);
    await page.evaluate(() => (window as any).root.unmount());
    const first_count = await count_draws(page);
    await page.mouse.move(700, 100);
    await page.waitForTimeout(REST_MS);
    assert.equal(await count_draws(page), first_count);
    assert.equal(await count_contexts(page), 0);
  });
});

const SETTINGS = [
  ['without a GPU', { before: remove_gpu }],
  ['with more contrast', { contrast: 'more' }],
  ['with the colors of the system', { forcedColors: 'active' }],
] as const;

describe('a person can read all text', { concurrency: 3 }, () => {
  for (const [setting, visit] of SETTINGS) {
    for (const theme of ['light', 'dark'] as const) {
      for (const page_id of ['lens', 'cuts', 'light']) {
        test(`${setting}, on the page ${page_id} in the ${theme} theme`, async () => {
          const page = await site.open('/index.html', { ...visit, theme, state: { page_id }, viewport: { width: 1280, height: 800 } });
          await page.waitForSelector('.pane');
          await page.waitForTimeout(REST_MS);
          assert.deepEqual(await find_weak_text(page), []);
        });
      }
    }
  }
});
