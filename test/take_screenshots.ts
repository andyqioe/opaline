// Takes the screenshots of the README. Build the project before you run this script.

import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { Page } from 'playwright';
import { type Site, start_site, type Theme, type Visit, wait_rest } from './site.ts';

const OUT_DIR = fileURLToPath(new URL('../docs/images/', import.meta.url));
const WORKER_COUNT = 3;
const DESKTOP = { width: 1200, height: 750 };
const PHONE = { width: 390, height: 844 };
const TILE = { width: 640, height: 400 };

interface Shot {
  readonly name: string;
  readonly path: string;
  readonly visit: Visit;
  readonly prepare?: (page: Page) => Promise<void>;
}

const PART_THEMES: Readonly<Record<string, Theme>> = {
  Button: 'light', TabBar: 'dark', Toolbar: 'light',
  Slider: 'dark', Switch: 'light', Menu: 'dark',
  Combobox: 'light', Dialog: 'dark', Field: 'light',
  List: 'dark', Sidebar: 'light', Sheet: 'dark',
};

const SHOTS: readonly Shot[] = [
  { name: 'lens_light', path: '/index.html', visit: { theme: 'light', viewport: DESKTOP } },
  { name: 'lens_dark', path: '/index.html', visit: { theme: 'dark', viewport: DESKTOP } },
  { name: 'cuts_light', path: '/index.html', visit: { theme: 'light', viewport: DESKTOP, state: { page_id: 'cuts' } } },
  { name: 'phone_lens', path: '/index.html', visit: { theme: 'dark', viewport: PHONE } },
  { name: 'phone_cuts', path: '/index.html', visit: { theme: 'light', viewport: PHONE, state: { page_id: 'cuts' } } },
  {
    name: 'phone_sheet',
    path: '/index.html',
    visit: { theme: 'dark', viewport: PHONE },
    prepare: (page) => page.getByRole('button', { name: 'Tune the lens' }).click(),
  },
  ...Object.entries(PART_THEMES).map(([name, theme]) => ({
    name: `part_${name}`,
    path: `/components/${name}/preview.html`,
    visit: { theme, viewport: TILE },
  })),
];

async function take_shot(site: Site, { name, path, visit, prepare }: Shot): Promise<void> {
  const page = await site.open(path, { ...visit, deviceScaleFactor: 2 });
  await wait_rest(page, 1500);
  await prepare?.(page);
  await wait_rest(page, 1500);
  // The page has the keyboard focus, but a person who looks at a picture does not need the ring.
  await page.screenshot({ path: `${OUT_DIR}${name}.jpg`, type: 'jpeg', quality: 86, style: '* { outline: none !important; }' });
  await page.context().close();
}

const wanted = process.argv.slice(2);
const queue = SHOTS.filter(({ name }) => !wanted.length || wanted.includes(name));
await mkdir(OUT_DIR, { recursive: true });
const site = await start_site();
await Promise.all(Array.from({ length: WORKER_COUNT }, async () => {
  for (let shot = queue.shift(); shot; shot = queue.shift()) await take_shot(site, shot);
}));
await site.stop();
