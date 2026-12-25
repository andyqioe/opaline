import assert from 'node:assert/strict';
import { glob, readFile } from 'node:fs/promises';
import { test } from 'node:test';

interface Token {
  readonly name: string;
  readonly usage?: string;
}

const ROOT = new URL('../', import.meta.url).pathname;
const { type: _type, ...families } = JSON.parse(await readFile(`${ROOT}tokens.json`, 'utf8'));
const TOKENS: readonly Token[] = Object.values<{ tokens?: Token[] }>(families).flatMap((family) => family.tokens ?? []);

const own_css = await read_files('{styles,demo,components}/**/*.css');
const own_code = await read_files('{src,demo,components}/**/*.{ts,tsx}');
const token_css = await readFile(`${ROOT}dist/tokens.css`, 'utf8');
const glisse_code = await read_files('node_modules/glisse/dist/{styles.css,index.js}');

async function read_files(pattern: string): Promise<string> {
  const files = [];
  for await (const path of glob(pattern, { cwd: ROOT })) files.push(readFile(ROOT + path, 'utf8'));
  return (await Promise.all(files)).join('\n');
}

function find_names(css: string, pattern: RegExp): Set<string> {
  return new Set([...css.matchAll(pattern)].map(([, name]) => name!));
}

test('each token has a unique name and a usage note', () => {
  assert.equal(new Set(TOKENS.map(({ name }) => name)).size, TOKENS.length);
  assert.deepEqual(TOKENS.filter(({ name, usage }) => !/^([a-z][a-z0-9_]*|lg-[a-z-]+)$/.test(name) || !usage), []);
});

test('each property that a style reads has a value', () => {
  const known = find_names([own_css, own_code, token_css, glisse_code].join('\n'), /(--[\w-]+)'?[:,]/g);
  const read = find_names(own_css, /var\((--[\w-]+)\)/g);
  assert.deepEqual([...read].filter((name) => !known.has(name)), []);
});

test('this version of Glisse has each property that Opaline sets for it', () => {
  const known = find_names(glisse_code, /(--lg-[\w-]+)/g);
  const set = [...TOKENS.map(({ name }) => `--${name}`), ...find_names(own_css, /(--lg-[\w-]+):/g)];
  assert.deepEqual(set.filter((name) => name.startsWith('--lg-') && !known.has(name)), []);
});
