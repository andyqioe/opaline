// Builds the design system, the glass bench and the module for a bundler.
// tokens.json is the only source of the values.

import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { ICON_SHAPES } from '../src/icon_shapes.ts';
import { compile_preview } from './compile_preview.mjs';
import { compile_tokens } from './compile_tokens.mjs';
import { compile_types } from './compile_types.mjs';
import { list_components, list_previews } from './components.mjs';
import { patch_glisse, read_catalog, use_globals } from './plugins.mjs';

const OUT_DIR = 'dist';
const LIB_DIR = `${OUT_DIR}/components/lib`;
const ICON_DIR = `${OUT_DIR}/assets/Icons`;
const LIBRARIES = ['react', 'react-dom'];
const SCRIPT = { bundle: true, format: 'iife', jsx: 'automatic', charset: 'utf8', target: 'es2022' };
const LIBRARY = { ...SCRIPT, entryPoints: ['src/index.ts'], loader: { '.glsl': 'text' } };
const LICENSE = await readFile('node_modules/glisse/LICENSE', 'utf8');
const NOTICE = `/*!\nThis file contains Glisse, https://glisse.kelvinzhang.ca\n\n${LICENSE}*/`;

/** A page loads this script. It writes all components to “window.Opaline”. */
async function write_bundle(components) {
  const header = JSON.stringify({ format: 4, namespace: 'Opaline', components: components.map(({ name }) => ({ name })) });
  await build({
    ...LIBRARY,
    outfile: `${OUT_DIR}/components/bundle.js`,
    globalName: 'Opaline',
    plugins: [patch_glisse, use_globals],
    banner: { js: `/* @ds-bundle: ${header} */\n${NOTICE}` },
    footer: { js: 'window.Opaline = Opaline;' },
  });
  await build({ entryPoints: { bundle: 'styles/index.css' }, outdir: `${OUT_DIR}/components`, bundle: true });
}

/** An app imports this module, and its bundler adds React. */
async function write_module() {
  await build({
    ...LIBRARY,
    outfile: `${OUT_DIR}/index.js`,
    format: 'esm',
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    plugins: [patch_glisse],
    banner: { js: NOTICE },
  });
  await writeFile(`${OUT_DIR}/components/index.d.ts`, await compile_types(LICENSE));
}

async function write_bench() {
  await build({ ...SCRIPT, entryPoints: ['demo/demo.tsx'], outdir: OUT_DIR, plugins: [read_catalog, use_globals] });
  await cp('demo/index.html', `${OUT_DIR}/index.html`);
}

async function write_preview(name) {
  await mkdir(`${OUT_DIR}/components/${name}`, { recursive: true });
  await writeFile(`${OUT_DIR}/components/${name}/preview.html`, await compile_preview(name));
}

function copy_guide(path) {
  return cp(path, `${OUT_DIR}/${path}`);
}

async function write_icon([name, shape]) {
  const style = 'fill="none" stroke="#17103a" stroke-width="1.75" stroke-miterlimit="10"';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" ${style}><path d="${shape}"/></svg>\n`;
  await writeFile(`${ICON_DIR}/${name}.svg`, svg);
}

await Promise.all([mkdir(LIB_DIR, { recursive: true }), mkdir(ICON_DIR, { recursive: true })]);
await writeFile(`${OUT_DIR}/tokens.css`, compile_tokens(JSON.parse(await readFile('tokens.json', 'utf8'))));
const [components, previews] = await Promise.all([list_components(), list_previews()]);
await Promise.all([
  write_bundle(components),
  write_module(),
  write_bench(),
  ...previews.map(write_preview),
  ...Object.entries(ICON_SHAPES).map(write_icon),
  ...LIBRARIES.map((name) => cp(`node_modules/${name}/umd/${name}.production.min.js`, `${LIB_DIR}/${name}.production.min.js`)),
  ...components.map(({ name }) => copy_guide(`components/${name}/README.md`)),
  copy_guide('assets/Icons/README.md'),
  cp('docs/README.md', `${OUT_DIR}/README.md`),
  cp('fonts', `${OUT_DIR}/fonts`, { recursive: true }),
]);
