// @dsCard group="Actions" height=300
import { ContextMenu, Glass, Icon, type MenuEntry } from 'opaline';
import { useEffect, useRef } from 'react';
import type { ExampleProps } from '../example.ts';

const ITEMS: MenuEntry[] = [
  { label: 'Compare', icon: <Icon name="lens" /> },
  { label: 'Copy the values', icon: <Icon name="copy" /> },
  'separator',
  { label: 'Remove the cut', icon: <Icon name="remove" />, destructive: true },
];

const RIGHT_BUTTON = 2;

function open_menu(area: HTMLElement): void {
  const { left, bottom } = area.getBoundingClientRect();
  const point = { clientX: left + 24, clientY: bottom - 12 };
  area.dispatchEvent(new MouseEvent('contextmenu', { ...point, button: RIGHT_BUTTON, bubbles: true, cancelable: true }));
}

export function Example({ is_open = false }: ExampleProps) {
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (is_open) open_menu(area.current!);
  }, [is_open]);
  return (
    <div className="example_drop">
      <ContextMenu ref={area} aria-label="Actions for the cut" items={ITEMS}>
        <Glass variant="regular" className="example_pane">
          <strong>Blue ridge 7</strong>
          <span className="note">Right-click this pane. On a phone, hold it.</span>
        </Glass>
      </ContextMenu>
    </div>
  );
}
