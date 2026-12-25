// How the GPU makes the opal, with the aperture of the lens and the number of draw calls.

import { Glass, Slider } from 'opaline';
import { useEffect, useState } from 'react';
import { read_count } from './draw_counter.ts';

export const REST_APERTURE = 2.8;
const COUNT_MS = 250;

const STEPS = [
  ['Carve', 'The GPU makes layers of crystal plates. Each plate has a tilt and a sphere diameter. It does this one time for each view size.'],
  ['Light', 'Bragg’s law gives each plate its color. Spheres of 195 nm shine violet-blue, and spheres of 262 nm shine red.'],
  ['Lens', 'A macro lens has a thin plane of focus. The vein stays sharp, and the blue field goes soft.'],
  ['Glass', 'Glisse reads the finished image. It bends the image at the rim of each pane, and the rim shows a spectrum.'],
] as const;

/** Only this text changes at each count. The pane around it stays as it is, and the GPU can stop. */
function DrawCount() {
  const [count, set_count] = useState(read_count);
  useEffect(() => {
    const timer_id = setInterval(() => set_count(read_count()), COUNT_MS);
    return () => clearInterval(timer_id);
  }, []);
  return <output className="figure">{count.toLocaleString('en')}</output>;
}

export interface LightPageProps {
  aperture: number;
  onApertureChange: (aperture: number) => void;
}

export function LightPage({ aperture, onApertureChange }: LightPageProps) {
  const text = `f/${aperture}`;
  return (
    <>
      <Glass variant="regular" className="pane">
        <h1 className="title">How the light goes through</h1>
        <ol className="light_steps">
          {STEPS.map(([title, description]) => <li key={title}><h2 className="label">{title}</h2><p className="body">{description}</p></li>)}
        </ol>
      </Glass>
      <Glass variant="regular" className="pane">
        <div className="bench_line"><h2 className="label">Aperture of the lens</h2><output>{text}</output></div>
        <Slider aria-label="Aperture of the lens" aria-valuetext={text} min={1.4} max={16} step={0.1} value={aperture} onValueChange={onApertureChange} />
        <p className="note">A small opening, for example f/16, makes all of the stone sharp.</p>
      </Glass>
      <Glass variant="regular" className="pane">
        <DrawCount />
        <p className="label">GPU draw calls since this page opened. The number stops when the page is at rest.</p>
      </Glass>
      <Glass variant="regular" className="pane">
        <p className="note">
          Code draws the opal. It is not a photo. The controls are the components of <a href="https://glisse.kelvinzhang.ca" target="_blank" rel="noopener">Glisse</a> by
          Kelvin Zhang, with the MIT license. The typeface is Geologica, with the SIL Open Font License.
        </p>
      </Glass>
    </>
  );
}
