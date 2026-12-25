// The first page: a round lens on the opal, and the tools that change its glass.

import { Button, Glass, Icon, Sheet, Slider } from 'opaline';
import { type CSSProperties, useState } from 'react';
import { CodePane } from './code_pane.tsx';
import { is_phone } from './phone.ts';
import { type LensPlace, RoundLens } from './round_lens.tsx';

interface Knob {
  readonly property: string;
  readonly label: string;
  readonly unit: '' | 'px';
  readonly low: number;
  readonly high: number;
  readonly step: number;
  readonly value: number;
}

const KNOBS: readonly Knob[] = [
  { property: '--lens_size', label: 'Size', unit: 'px', low: 96, high: 320, step: 4, value: 220 },
  { property: '--lg-glass-zoom', label: 'Zoom', unit: '', low: 1, high: 2, step: 0.05, value: 1.25 },
  { property: '--lg-glass-bend', label: 'Bend', unit: '', low: -1, high: 2, step: 0.05, value: 1.7 },
  { property: '--lg-glass-depth', label: 'Depth', unit: '', low: 0.1, high: 1, step: 0.05, value: 0.6 },
  { property: '--lg-glass-dispersion', label: 'Dispersion', unit: '', low: 0, high: 4, step: 0.1, value: 2.2 },
  { property: '--lg-blur', label: 'Frost', unit: 'px', low: 0, high: 12, step: 0.5, value: 0 },
];

/** The value of each knob, by its CSS property. */
export type LensShape = Readonly<Record<string, number>>;

export const FIRST_SHAPE: LensShape = Object.fromEntries(KNOBS.map(({ property, value }) => [property, value]));

function write_css(style: Readonly<Record<string, string>>): string {
  const lines = Object.entries(style).map(([property, value]) => `  ${property}: ${value};`);
  return `.my_lens {
${lines.join('\n')}
  --lg-glass: rgb(255 255 255 / 0.03);
  inline-size: var(--lens_size);
  aspect-ratio: 1;
  border-radius: 50%;
}`;
}

/** The lens starts on the vein. In a narrow window, the vein is near the right border. */
function find_vein(): LensPlace {
  return { x: is_phone() ? 1 : 0, y: 0 };
}

export interface LensPageProps {
  shape: LensShape;
  onShapeChange: (shape: LensShape) => void;
  open_cuts: () => void;
}

export function LensPage({ shape, onShapeChange, open_cuts }: LensPageProps) {
  const [place, set_place] = useState(find_vein);
  const [is_open, set_open] = useState(false);
  const texts = Object.fromEntries(KNOBS.map(({ property, unit }) => [property, `${shape[property]}${unit}`]));
  const open_sheet = (): void => {
    set_place(find_vein());  // The sheet does not cover the lens there.
    set_open(true);
  };
  return (
    <>
      <div className="lens_area"><RoundLens place={place} onPlaceChange={set_place} style={texts as CSSProperties} /></div>
      <Glass variant="regular" className="pane lens_intro">
        <h1 className="display">Hold it to the light</h1>
        <p className="body">
          Opaline is a design system of glass for React. A GPU draws the opal. The Glisse components bend its light.
          Move the round lens across the vein.
        </p>
        <div className="bench_row">
          <Button variant="filled" size="lg" icon={<Icon name="sliders" />} onClick={open_sheet}>Tune the lens</Button>
          <Button size="lg" onClick={open_cuts}>Open the cutting list</Button>
        </div>
      </Glass>
      <CodePane label="CSS of the lens" code={write_css(texts)} />
      <Sheet open={is_open} onOpenChange={set_open} title="Tune the lens" action={<Button variant="filled" onClick={() => set_open(false)}>Done</Button>}>
        <div className="lens_knobs">
          {KNOBS.map(({ property, label, low, high, step }) => (
            <label key={property}>
              <span>{label}<output>{texts[property]}</output></span>
              <Slider
                aria-label={label}
                aria-valuetext={texts[property]}
                min={low}
                max={high}
                step={step}
                value={shape[property]!}
                onValueChange={(value) => onShapeChange({ ...shape, [property]: value })}
              />
            </label>
          ))}
        </div>
        <Button onClick={() => onShapeChange(FIRST_SHAPE)}>Reset</Button>
      </Sheet>
    </>
  );
}
