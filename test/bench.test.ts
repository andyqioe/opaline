// Uses the glass bench as a person does. Build the project before you run these tests.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type { Locator, Page } from 'playwright';
import { type Site, type Visit, start_site, wait_rest } from './site.ts';

type Device = 'desktop' | 'phone';

const DEVICES: Readonly<Record<Device, Visit>> = {
  desktop: { theme: 'light', viewport: { width: 1000, height: 700 } },
  phone: { theme: 'dark', viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true },
};

let site: Site;
before(async () => { site = await start_site(); });
after(() => site.stop());

function find_button(area: Page | Locator, name: string): Locator {
  return area.getByRole('button', { name, exact: true });
}

/** Presses the button that is at the front: a dialog also has buttons on the page behind it. */
function press(area: Page | Locator, name: string): Promise<void> {
  return find_button(area, name).last().click();
}

/** The glass follows the pointer like a spring. This function waits until the spring stops. */
async function read_place(lens: Locator): Promise<{ x: number; y: number; width: number; height: number }> {
  await lens.page().waitForTimeout(1200);
  return (await lens.boundingBox())!;
}

for (const [device, visit] of Object.entries(DEVICES)) {
  describe(`the bench on a ${device}`, () => {
    const open_bench = (page_id: string): Promise<Page> => site.open('/index.html', { ...visit, state: { page_id } });

    test('the sheet changes the lens and its CSS', async () => {
      const page = await open_bench('lens');
      await wait_rest(page);
      const lens = page.getByRole('application');
      await press(page, 'Tune the lens');
      await page.getByRole('slider', { name: 'Size' }).fill('300');
      await page.getByRole('slider', { name: 'Zoom' }).fill('1.6');
      await press(page, 'Done');
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
      assert.equal((await read_place(lens)).width, 300);
      assert.match(await page.locator('pre').innerText(), /--lg-glass-zoom: 1\.6;/);
    });

    test('a person can move the lens with a pointer and with the keyboard', async () => {
      const page = await open_bench('lens');
      await wait_rest(page);
      const lens = page.getByRole('application');
      const start = await read_place(lens);
      const [x, y] = [start.x + start.width / 2, start.y + start.height / 2];
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x - 60, y, { steps: 4 });
      await page.mouse.up();
      const middle = await read_place(lens);
      assert.equal(Math.round(middle.x - start.x), -60);
      await lens.focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(Math.round((await read_place(lens)).x - middle.x), 24);
    });

    test('a person can remove a cut and get it back', async () => {
      const page = await open_bench('cuts');
      await press(page, 'Actions for Night vein 2');
      await page.getByRole('menuitem', { name: 'Remove the cut' }).click();
      await press(page.getByRole('dialog'), 'Remove');
      await page.getByText('“Night vein 2” is removed.').waitFor();
      const rows = page.locator('.pane').getByRole('listitem');
      assert.equal(await rows.count(), 2);
      await press(page, 'Undo');
      assert.equal(await rows.count(), 3);
    });

    test('the form tells a person what is not correct, and then adds the cut', async () => {
      const page = await open_bench('cuts');
      await press(page, 'Add a cut');
      const form = page.getByRole('dialog');
      await press(form, 'Add the cut');
      await form.getByText('Enter a name, for example Blue ridge 8.').waitFor();
      assert.equal(await form.getByLabel('Name').evaluate((input) => input === document.activeElement), true);
      await form.getByLabel('Name').fill('Cold river 3');
      await form.getByLabel('Weight').fill('1,95');
      await form.getByLabel('Origin').fill('Wol');
      await page.getByRole('option', { name: 'Wollo' }).click();
      await press(form, 'Add the cut');
      await page.getByText('The cut is saved.').waitFor();
      await page.getByText('1.95 ct, Wollo').waitFor();
    });

    test('a person can find the page of a component', async () => {
      const page = await open_bench('lens');
      const trigger = page.locator('.lg-sidebar-trigger').first();
      if (visit.isMobile) await trigger.click();
      await page.getByRole('searchbox').fill('slid');
      await press(page, 'Slider');
      await page.getByRole('heading', { name: 'Slider', level: 1 }).waitFor();
      assert.match(await page.locator('pre').innerText(), /<Slider/);
    });

    test('a person can copy the code and change the theme', async () => {
      const page = await open_bench('Button');
      await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
      await press(page, 'Copy');
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await page.locator('pre').innerText());
      const other_theme = visit.theme === 'dark' ? 'Light opal' : 'Black opal';
      await page.getByRole('radio', { name: other_theme }).or(page.getByRole('tab', { name: other_theme })).or(find_button(page, other_theme)).first().click();
      assert.notEqual(await page.evaluate(() => document.documentElement.dataset['theme']), visit.theme);
    });

    test('no page is wider than the window', async () => {
      for (const page_id of ['lens', 'cuts', 'light', 'Sidebar', 'Toolbar', 'List', 'Field', 'Slider']) {
        const page = await open_bench(page_id);
        await page.locator('.pane').first().waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, page_id);
        await page.context().close();
      }
    });
  });
}
