// @dsCard group="Layers" height=400
import { Button, Sheet, Slider } from 'opaline';
import { useState } from 'react';
import type { ExampleProps } from '../example.ts';
import './example.css';

const KNOBS = ['Bend', 'Frost', 'Dispersion'];

export function Example({ is_open = false }: ExampleProps) {
  const [open, set_open] = useState(is_open);
  return (
    <>
      <Button onClick={() => set_open(true)}>Tune the lens</Button>
      <Sheet
        open={open}
        onOpenChange={set_open}
        title="Tune the lens"
        closeButton
        action={<Button variant="filled" onClick={() => set_open(false)}>Done</Button>}
      >
        {KNOBS.map((name) => <label key={name} className="sheet_knob">{name}<Slider defaultValue={50} /></label>)}
      </Sheet>
    </>
  );
}
