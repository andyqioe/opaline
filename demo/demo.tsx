// The glass bench: the lens, the cutting list, the light and one page for each component.

import { PARTS } from 'catalog';
import { Icon, ScrollArea, SegmentedControl, SidebarInset, SidebarProvider, Stone, Toolbar } from 'opaline';
import { type ReactElement, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CutsPage, FIRST_CUTS } from './cuts_page.tsx';
import './demo.css';
import { start_counter } from './draw_counter.ts';
import { FIRST_SHAPE, LensPage } from './lens_page.tsx';
import { LightPage, REST_APERTURE } from './light_page.tsx';
import { Navigation } from './navigation.tsx';
import { PartPage } from './part_page.tsx';
import { is_phone, PHONE_PX } from './phone.ts';
import { follow_system, set_theme, type Theme, use_theme } from './theme.ts';

const BAR_PX = 72;

const TONES: { value: Theme; label: string }[] = [{ value: 'light', label: 'Light opal' }, { value: 'dark', label: 'Black opal' }];

const FIRST_STATE = { page_id: 'lens', cuts: FIRST_CUTS, shape: FIRST_SHAPE, aperture: REST_APERTURE };

type BenchState = typeof FIRST_STATE;

let latest_state = FIRST_STATE;

function Bench({ first_state }: { first_state: BenchState }) {
  const [state, set_state] = useState(first_state);
  const [is_focused, set_focused] = useState(true);
  const theme = use_theme();
  const change_state = (change: Partial<BenchState>): void => set_state((now) => ({ ...now, ...change }));
  const open_page = (page_id: string): void => change_state({ page_id });
  const { page_id, cuts, shape, aperture } = state;
  useEffect(() => {
    latest_state = state;
  }, [state]);

  const pages: Readonly<Record<string, () => ReactElement>> = {
    lens: () => <LensPage shape={shape} onShapeChange={(shape) => change_state({ shape })} open_cuts={() => open_page('cuts')} />,
    cuts: () => <CutsPage cuts={cuts} onCutsChange={(cuts) => change_state({ cuts })} />,
    light: () => <LightPage aperture={aperture} onApertureChange={(aperture) => change_state({ aperture })} />,
    ...Object.fromEntries(PARTS.map((part) => [part.name, () => <PartPage part={part} open_page={open_page} />])),
  };
  return (
    <>
      {/* Without a value here, a dialog can take the focus. */}
      <Stone style={{ '--stone_focus': is_focused ? undefined : 0, '--stone_blur': REST_APERTURE / aperture }} />
      <SidebarProvider className="bench" breakpoint={PHONE_PX} defaultOpen={!is_phone()}>
        <Navigation page_id={page_id} onPageChange={open_page} />
        <SidebarInset>
          <Toolbar
            className="bench_bar"
            aria-label="Stone"
            items={[
              'spacer',
              [{ label: 'Focus the lens on the vein', icon: <Icon name="lens" />, pressed: is_focused, onSelect: () => set_focused(!is_focused) }],
              <SegmentedControl aria-label="Body tone" items={TONES} value={theme} onValueChange={(value) => set_theme(value as Theme)} />,
            ]}
          />
          <ScrollArea key={page_id} bar={BAR_PX}><div className="bench_page">{pages[page_id]!()}</div></ScrollArea>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}

function start_bench(saved_state?: Partial<BenchState>): void {
  createRoot(document.getElementById('root')!).render(<Bench first_state={{ ...FIRST_STATE, ...saved_state }} />);
}

/** A new version of the page keeps what a person did in the old version. */
interface HotPage {
  readonly data?: Partial<BenchState>;
  snapshot(read_state: () => BenchState): void;
  ready?(start: (state?: Partial<BenchState>) => void): void;
}

declare global {
  interface Window {
    readonly claude?: { readonly hot?: HotPage };
  }
}

start_counter();
follow_system();
const hot = window.claude?.hot;
hot?.snapshot(() => latest_state);
if (hot?.ready) hot.ready(start_bench);
if (!hot?.ready) start_bench(hot?.data);
