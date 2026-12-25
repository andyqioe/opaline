// Tests the module that an app imports. Build the project before you run this test.

import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { build } from 'esbuild';
import { type Site, start_site, wait_rest } from './site.ts';

const APP = `
  import { Button, Stone } from 'opaline';
  import { createRoot } from 'react-dom/client';
  createRoot(document.getElementById('root')).render(<><Stone /><Button>Save the cut</Button></>);`;

let site: Site;
before(async () => { site = await start_site(); });
after(() => site.stop());

test('an app can import the components', async () => {
  const { outputFiles } = await build({
    stdin: { contents: APP, loader: 'jsx', resolveDir: import.meta.dirname },
    bundle: true,
    write: false,
    jsx: 'automatic',
    tsconfigRaw: '{}',  // An app does not have the paths of this project.
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  const page = await site.open('/blank.html');
  await page.addScriptTag({ content: outputFiles[0]!.text });
  await wait_rest(page);
  assert.equal(await page.getByRole('button', { name: 'Save the cut' }).count(), 1);
});
