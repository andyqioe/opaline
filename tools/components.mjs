// Reads the folders of the components. Each folder has an example and a guide.

import { readFile, readdir } from 'node:fs/promises';

/** The groups, in the order of the bench. */
const _GROUPS = ['Foundation', 'Actions', 'Navigation', 'Inputs', 'Containers', 'Layers', 'Status'];
const _CARD = /^\/\/ (@dsCard .+)\n/;
const _GROUP = /group="(.+?)"/;
const _HEIGHT = /height=(\d+)/;
const _SUMMARY = /^.+?\.(?=\s)/;
const _SAMPLE = /```tsx\n(.+?)\n```/s;

/** Returns the text that the pattern finds. An error tells which file does not have this text. */
function _match_text(pattern, text, path) {
  const found = pattern.exec(text);
  if (!found) throw new Error(`${path} has no text for ${pattern}.`);
  return found[1] ?? found[0];
}

/** The first line of an example. The Design System page needs it. */
export async function read_card(name) {
  const path = `components/${name}/example.tsx`;
  return _match_text(_CARD, await readFile(path, 'utf8'), path);
}

async function _read_component(name) {
  const path = `components/${name}/README.md`;
  const [card, guide] = await Promise.all([read_card(name), readFile(path, 'utf8')]);
  return {
    name,
    group: _match_text(_GROUP, card, name),
    height: Number(_match_text(_HEIGHT, card, name)),
    summary: _match_text(_SUMMARY, guide, path),
    sample: _match_text(_SAMPLE, guide, path),
  };
}

function _find_rank({ group }) {
  const rank = _GROUPS.indexOf(group);
  if (rank < 0) throw new Error(`The group ${group} is not in the list of groups.`);
  return rank;
}

export async function list_previews() {
  const entries = await readdir('components', { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
}

/** Lists the components in the order of the bench. The cover is a preview of the system and not a component. */
export async function list_components() {
  const names = (await list_previews()).filter((name) => name !== 'Cover');
  const components = await Promise.all(names.map(_read_component));
  return components.sort((one, other) => _find_rank(one) - _find_rank(other) || one.name.localeCompare(other.name));
}
