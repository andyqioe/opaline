// @dsCard group="Inputs" height=168
import { Glass, Slider } from 'opaline';
import { useState } from 'react';

export function Example() {
  const [aperture, set_aperture] = useState(5.6);
  const text = `f/${aperture}`;
  return (
    <Glass variant="regular" className="example_pane" style={{ gap: 4 }}>
      <span className="example_line">Aperture of the lens<output>{text}</output></span>
      <Slider aria-label="Aperture of the lens" aria-valuetext={text} min={1.4} max={16} step={0.1} value={aperture} onValueChange={set_aperture} />
    </Glass>
  );
}
