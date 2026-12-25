// The modal that adds one cut to the list.

import { Button, Combobox, Field, Input, Modal, Switch } from 'opaline';
import { type FormEvent, useRef, useState } from 'react';

export interface Cut {
  readonly name: string;
  readonly weight_ct: number;
  readonly origin: string;
  readonly is_set: boolean;
}

const FORM_ID = 'cut_form';
const ORIGINS = ['Queensland', 'New South Wales', 'South Australia', 'Wollo', 'Querétaro'].map((value) => ({ value }));
const NEW_CUT: Cut = { name: '', weight_ct: Number.NaN, origin: 'Queensland', is_set: false };

export interface CutFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  add_cut: (cut: Cut) => void;
}

function has_weight({ weight_ct }: Cut): boolean {
  return Number.isFinite(weight_ct) && weight_ct > 0;
}

/** Accepts “4.20” and “4,20”. An empty text is not a number. */
function read_weight(text: string): number {
  return Number.parseFloat(text.replace(',', '.'));
}

export function CutForm({ open, onOpenChange, add_cut }: CutFormProps) {
  const name_input = useRef<HTMLInputElement>(null);
  const weight_input = useRef<HTMLInputElement>(null);
  const [cut, set_cut] = useState(NEW_CUT);
  const [is_sent, set_sent] = useState(false);
  const change_cut = (change: Partial<Cut>): void => set_cut({ ...cut, ...change });

  const send_cut = (event: FormEvent): void => {
    event.preventDefault();
    set_sent(true);
    if (!cut.name) return name_input.current!.focus();
    if (!has_weight(cut)) return weight_input.current!.focus();
    add_cut(cut);
    set_cut(NEW_CUT);
    set_sent(false);
  };

  const name_error = is_sent && !cut.name && 'Enter a name, for example Blue ridge 8.';
  const weight_error = is_sent && !has_weight(cut) && 'Enter a number, for example 4.20.';
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="New cut"
      footer={<>
        <Button onClick={() => onOpenChange(false)}>Cancel</Button>
        <Button variant="filled" type="submit" form={FORM_ID}>Add the cut</Button>
      </>}
    >
      <form id={FORM_ID} className="cut_form" onSubmit={send_cut} noValidate>
        <Field label="Name" error={name_error || undefined}>
          <Input ref={name_input} maxLength={40} placeholder="Blue ridge 8" onValueChange={(name) => change_cut({ name: name.trim() })} />
        </Field>
        <Field label="Weight" note="Enter a number, for example 4.20." error={weight_error || undefined}>
          <Input ref={weight_input} inputMode="decimal" trailing="ct" onValueChange={(text) => change_cut({ weight_ct: read_weight(text) })} />
        </Field>
        <Field label="Origin">
          <Combobox items={ORIGINS} empty="No origin has this name." defaultValue={cut.origin} onValueChange={(origin) => change_cut({ origin: origin ?? NEW_CUT.origin })} />
        </Field>
        <label className="bench_line">The cut is set<Switch checked={cut.is_set} onCheckedChange={(is_set) => change_cut({ is_set })} /></label>
      </form>
    </Modal>
  );
}
