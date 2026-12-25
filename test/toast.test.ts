// Tests the time that a message stays on the page. Build the project before you run these tests.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type { Page } from 'playwright';
import { type Site, start_site } from './site.ts';

let site: Site;
before(async () => { site = await start_site(); });
after(() => site.stop());

/** Opens a page with a clock that only the test moves. */
async function open_toast(): Promise<Page> {
  const page = await site.open('/blank.html');
  await page.clock.install();
  await page.evaluate(() => {
    const { React, ReactDOM, Opaline, document } = window as any;
    const App = () => {
      const [open, set_open] = React.useState(true);
      Object.assign(window, { show_toast: () => set_open(true) });
      const action = React.createElement(Opaline.Button, { onClick: () => set_open(false) }, 'Undo');
      return React.createElement(Opaline.Toast, { open, onOpenChange: set_open, action }, 'The cut is removed.');
    };
    ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
  });
  await page.getByText('The cut is removed.').waitFor();
  return page;
}

function count_messages(page: Page): Promise<number> {
  return page.getByText('The cut is removed.').count();
}

describe('the toast', { concurrency: 3 }, () => {
  test('closes after 8 seconds', async () => {
    const page = await open_toast();
    await page.clock.runFor(7000);
    assert.equal(await count_messages(page), 1);
    await page.clock.runFor(1500);
    assert.equal(await count_messages(page), 0);
  });

  test('stays while a person points at it', async () => {
    const page = await open_toast();
    await page.getByText('The cut is removed.').hover();
    await page.clock.runFor(20_000);
    assert.equal(await count_messages(page), 1);
    await page.mouse.move(0, 0);
    await page.clock.runFor(8500);
    assert.equal(await count_messages(page), 0);
  });

  test('closes again after a person used its button', async () => {
    const page = await open_toast();
    await page.getByRole('button', { name: 'Undo' }).click();
    assert.equal(await count_messages(page), 0);
    await page.mouse.move(0, 0);
    await page.evaluate(() => (window as any).show_toast());
    assert.equal(await count_messages(page), 1);
    await page.clock.runFor(8500);
    assert.equal(await count_messages(page), 0);
  });
});
