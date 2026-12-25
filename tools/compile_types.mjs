// Joins the types of Opaline and of Glisse in one file. This file needs only the types of React.

import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { ICON_SHAPES } from '../src/icon_shapes.ts';

const _GLISSE_TYPES = 'node_modules/glisse/dist/index.d.ts';
const _PARTS = /from '\.\/(\w+)\.tsx'/g;
const _IMPORTS = /^import .+;\n/gm;

/** TypeScript writes one file of types for each source file. */
async function _read_own(folder) {
  await promisify(execFile)('npx', ['tsc', '-p', '.', '--noEmit', 'false', '--declaration', '--emitDeclarationOnly', '--outDir', folder]);
  const index = await readFile(`${folder}/src/index.d.ts`, 'utf8');
  const parts = [...index.matchAll(_PARTS)].map(([, name]) => readFile(`${folder}/src/${name}.d.ts`, 'utf8'));
  return (await Promise.all(parts)).join('\n').replaceAll(_IMPORTS, '');
}

/** Returns the text of index.d.ts. The types of Glisse import all the React types that Opaline uses. */
export async function compile_types(license) {
  const folder = await mkdtemp(join(tmpdir(), 'opaline_types_'));
  const own = await _read_own(folder);
  await rm(folder, { recursive: true });
  const icon_names = Object.keys(ICON_SHAPES).map((name) => `'${name}'`).join(' | ');
  return `/*
The types of all components. The first part is Glisse, https://glisse.kelvinzhang.ca

${license}*/

${await readFile(_GLISSE_TYPES, 'utf8')}

/* The second part is Opaline. */

${own.replace('keyof typeof ICON_SHAPES', icon_names)}`;
}
