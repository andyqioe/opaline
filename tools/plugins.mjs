// The esbuild plugins of the build.

import { readFile } from 'node:fs/promises';
import { list_components } from './components.mjs';

const _JSX_RUNTIME = `
  const { createElement, Fragment } = window.React;
  const add_key = (props, key) => (key === undefined ? props : { ...props, key });
  const jsx = (type, props, key) => createElement(type, add_key(props, key));
  const jsxs = (type, { children, ...props }, key) => createElement(type, add_key(props, key), ...children);
  module.exports = { jsx, jsxs, Fragment };`;

const _GLOBALS = {
  react: 'module.exports = window.React;',
  'react/jsx-runtime': _JSX_RUNTIME,
  'react-dom': 'module.exports = window.ReactDOM;',
  'react-dom/client': 'module.exports = window.ReactDOM;',
  opaline: 'module.exports = window.Opaline;',
};

/** A page loads React and Opaline as scripts. This plugin reads them from the window. */
export const use_globals = {
  name: 'use_globals',
  setup(build) {
    const filter = new RegExp(`^(${Object.keys(_GLOBALS).join('|')})$`);
    build.onResolve({ filter }, ({ path }) => ({ path, namespace: 'globals' }));
    build.onLoad({ filter: /.*/, namespace: 'globals' }, ({ path }) => ({ contents: _GLOBALS[path] }));
  },
};

const _OLD_LINE = 'shot ?? media.currentTime : frame;';
const _NEW_LINE = 'shot ?? media.currentTime : media.dataset.frame ?? frame;';

/**
 * Glisse cannot know when a canvas changes, so it draws its glass again in each frame. The stone writes the number of
 * its image in "data-frame". With this plugin, Glisse draws only when the number is new.
 */
export const patch_glisse = {
  name: 'patch_glisse',
  setup(build) {
    build.onLoad({ filter: /glisse\/dist\/index\.js$/ }, async ({ path }) => {
      const parts = (await readFile(path, 'utf8')).split(_OLD_LINE);
      if (parts.length !== 2) throw new Error('This version of Glisse has a different line. Examine tools/plugins.mjs.');
      return { contents: parts.join(_NEW_LINE) };
    });
  },
};

async function _write_catalog() {
  const components = await list_components();
  const examples = components.map(({ name }) => `import { Example as ${name} } from './${name}/example.tsx';`);
  const parts = components.map((component) => `{ ...${JSON.stringify(component)}, Example: ${component.name} }`);
  return `${examples.join('\n')}\nexport const PARTS = [${parts.join(', ')}];`;
}

/** The module “catalog” has the example and the text of each component. The bench shows one page for each. */
export const read_catalog = {
  name: 'read_catalog',
  setup(build) {
    build.onResolve({ filter: /^catalog$/ }, ({ path }) => ({ path, namespace: 'catalog' }));
    build.onLoad({ filter: /.*/, namespace: 'catalog' }, async () => ({ contents: await _write_catalog(), resolveDir: 'components' }));
  },
};
