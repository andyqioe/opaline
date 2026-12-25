// @dsCard group="Inputs" height=300
import { Combobox } from 'opaline';
import { useEffect, useRef } from 'react';
import type { ExampleProps } from '../example.ts';

const ITEMS = ['Queensland', 'New South Wales', 'South Australia', 'Wollo', 'Querétaro'].map((value) => ({ value }));

export function Example({ is_open = false }: ExampleProps) {
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (is_open) field.current?.click();
  }, [is_open]);
  return (
    <div className="example_drop">
      <Combobox ref={field} aria-label="Origin" placeholder="Origin of the stone" items={ITEMS} />
    </div>
  );
}
