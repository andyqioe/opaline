// @dsCard group="Actions" height=300
import { Icon, Menu, type MenuEntry } from 'opaline';
import { useEffect, useRef } from 'react';
import type { ExampleProps } from '../example.ts';

const ITEMS: MenuEntry[] = [
  { label: 'Compare', icon: <Icon name="lens" /> },
  { label: 'Copy the values', icon: <Icon name="copy" /> },
  { label: 'Change the light', icon: <Icon name="light" />, disabled: true },
  'separator',
  { label: 'Remove the cut', icon: <Icon name="remove" />, destructive: true },
];

export function Example({ is_open = false }: ExampleProps) {
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (is_open) menu.current?.querySelector('button')?.click();
  }, [is_open]);
  return <div className="example_drop"><Menu ref={menu} aria-label="Actions for the cut" items={ITEMS} /></div>;
}
