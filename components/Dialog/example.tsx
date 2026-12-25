// @dsCard group="Layers" height=300
import { Button, Dialog } from 'opaline';
import { useState } from 'react';
import type { ExampleProps } from '../example.ts';

export function Example({ is_open = false }: ExampleProps) {
  const [open, set_open] = useState(is_open);
  const close = () => set_open(false);
  return (
    <>
      <Button destructive onClick={() => set_open(true)}>Remove the cut</Button>
      <Dialog
        open={open}
        onOpenChange={set_open}
        title="Remove this cut?"
        description="This removes “Blue ridge 7” from the list. You can undo it for 8 seconds."
        actions={<><Button onClick={close}>Keep it</Button><Button destructive onClick={close}>Remove</Button></>}
      />
    </>
  );
}
