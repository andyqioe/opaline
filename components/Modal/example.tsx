// @dsCard group="Layers" height=440
import { Button, Field, Input, Modal, Select, Switch } from 'opaline';
import { useState } from 'react';
import type { ExampleProps } from '../example.ts';
import './example.css';

const ORIGINS = ['Queensland', 'New South Wales', 'Wollo', 'Querétaro'].map((value) => ({ value, label: value }));

export function Example({ is_open = false }: ExampleProps) {
  const [open, set_open] = useState(is_open);
  const close = () => set_open(false);
  return (
    <>
      <Button variant="filled" onClick={() => set_open(true)}>Add a cut</Button>
      <Modal
        open={open}
        onOpenChange={set_open}
        title="New cut"
        footer={<><Button onClick={close}>Cancel</Button><Button variant="filled" onClick={close}>Add the cut</Button></>}
      >
        <div className="modal_form">
          <Field label="Name"><Input placeholder="Blue ridge 8" /></Field>
          <Field label="Weight" note="Enter a number, for example 4.20."><Input inputMode="decimal" trailing="ct" /></Field>
          <Field label="Origin"><Select items={ORIGINS} /></Field>
          <label className="example_line">The cut is set<Switch /></label>
        </div>
      </Modal>
    </>
  );
}
