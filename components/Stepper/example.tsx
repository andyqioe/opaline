// @dsCard group="Inputs" height=128
import { Glass, Stepper } from 'opaline';
import { useState } from 'react';

export function Example() {
  const [count, set_count] = useState(3);
  return (
    <Glass variant="regular" className="example_pane">
      <span className="example_line"><output>{count} cuts from this stone</output><Stepper aria-label="Cuts from this stone" min={1} max={12} value={count} onValueChange={set_count} /></span>
    </Glass>
  );
}
