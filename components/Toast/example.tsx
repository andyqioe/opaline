// @dsCard group="Layers" height=240
import { Button, Toast } from 'opaline';
import { useState } from 'react';
import type { ExampleProps } from '../example.ts';

export function Example({ is_open = false }: ExampleProps) {
  const [open, set_open] = useState(is_open);
  return (
    <>
      <Button onClick={() => set_open(true)}>Save the cut</Button>
      <Toast open={open} onOpenChange={set_open} action={<Button size="sm" onClick={() => set_open(false)}>Undo</Button>}>The cut is saved.</Toast>
    </>
  );
}
