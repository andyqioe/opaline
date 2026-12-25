// The theme of the page. The attribute on the root element is the only source.

import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const _ROOT = document.documentElement;
const _NIGHT = matchMedia('(prefers-color-scheme: dark)');

function _read_theme(): Theme {
  return _ROOT.dataset['theme'] === 'dark' ? 'dark' : 'light';
}

function _watch_theme(on_change: () => void): () => void {
  const observer = new MutationObserver(on_change);
  observer.observe(_ROOT, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

export function set_theme(theme: Theme): void {
  _ROOT.dataset['theme'] = theme;
}

export function use_theme(): Theme {
  return useSyncExternalStore(_watch_theme, _read_theme);
}

/** The page follows the system when a person changes the setting of the system. */
export function follow_system(): void {
  _NIGHT.addEventListener('change', () => set_theme(_NIGHT.matches ? 'dark' : 'light'));
}
