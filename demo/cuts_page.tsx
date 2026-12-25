// A small app: a list of cuts, a form that adds a cut, and a dialog that removes one.

import { Badge, Button, Checkbox, Dialog, Glass, Icon, List, type ListItem, Menu, Progress, Toast, Toolbar, ToolbarTitle } from 'opaline';
import { useState } from 'react';
import { type Cut, CutForm } from './cut_form.tsx';

export const FIRST_CUTS: readonly Cut[] = [
  { name: 'Blue ridge 7', weight_ct: 4.2, origin: 'Queensland', is_set: true },
  { name: 'Night vein 2', weight_ct: 2.85, origin: 'New South Wales', is_set: false },
  { name: 'Coral line 11', weight_ct: 6.1, origin: 'Wollo', is_set: false },
];

export interface CutsPageProps {
  cuts: readonly Cut[];
  onCutsChange: (cuts: readonly Cut[]) => void;
}

export function CutsPage({ cuts, onCutsChange }: CutsPageProps) {
  const [is_adding, set_adding] = useState(false);
  const [old_cut, set_old_cut] = useState<Cut | null>(null);  // The cut that the dialog asks about.
  const [undo_cuts, set_undo_cuts] = useState<readonly Cut[] | null>(null);
  const [message, set_message] = useState('');
  const [is_toast_open, set_toast_open] = useState(false);

  const change_list = (new_cuts: readonly Cut[], new_message: string, can_undo: boolean): void => {
    onCutsChange(new_cuts);
    set_undo_cuts(can_undo ? cuts : null);
    set_message(new_message);
    set_toast_open(true);
  };
  const add_cut = (cut: Cut): void => {
    set_adding(false);
    change_list([...cuts, cut], 'The cut is saved.', false);
  };
  const remove_cut = (): void => {
    set_old_cut(null);
    change_list(cuts.filter((cut) => cut !== old_cut), `“${old_cut!.name}” is removed.`, true);
  };
  const undo_remove = (): void => {
    onCutsChange(undo_cuts!);
    set_toast_open(false);
  };

  const make_row = (cut: Cut, index: number): ListItem => {
    const { name, weight_ct, origin, is_set } = cut;
    const change_state = (): void => onCutsChange(cuts.map((other) => (other === cut ? { ...cut, is_set: !is_set } : other)));
    return {
      id: `${index} ${name}`,
      title: name,
      note: `${weight_ct.toFixed(2)} ct, ${origin}`,
      start: <Checkbox aria-label={`${name} is set`} checked={is_set} onCheckedChange={change_state} />,
      end: (
        <>
          {is_set ? <Badge state="good">Set</Badge> : <Badge state="warn">In work</Badge>}
          <Menu
            aria-label={`Actions for ${name}`}
            items={[
              { label: is_set ? 'Continue the work' : 'Set the cut', icon: <Icon name={is_set ? 'light' : 'check'} />, onSelect: change_state },
              'separator',
              { label: 'Remove the cut', icon: <Icon name="remove" />, destructive: true, onSelect: () => set_old_cut(cut) },
            ]}
          />
        </>
      ),
    };
  };

  const set_text = `${cuts.filter((cut) => cut.is_set).length} of ${cuts.length} set`;
  return (
    <>
      <Glass variant="regular" className="pane">
        <Toolbar
          aria-label="Cutting list"
          items={[
            <ToolbarTitle title={<h1 className="heading">Cutting list</h1>} subtitle={set_text} />,
            'spacer',
            [{ label: 'Add a cut', icon: <Icon name="plus" />, onSelect: () => set_adding(true) }],
          ]}
        />
        <Progress className="wide" aria-label="Cuts that are set" aria-valuetext={set_text} value={cuts.filter((cut) => cut.is_set).length} max={Math.max(1, cuts.length)} />
        {cuts.length > 0 ? <List items={cuts.map(make_row)} /> : <p className="body">The list is empty. Add a cut.</p>}
      </Glass>
      <CutForm open={is_adding} onOpenChange={set_adding} add_cut={add_cut} />
      <Dialog
        open={old_cut !== null}
        onOpenChange={() => set_old_cut(null)}
        title="Remove this cut?"
        description={`This removes “${old_cut?.name}” from the list. You can undo it for 8 seconds.`}
        actions={<><Button onClick={() => set_old_cut(null)}>Keep it</Button><Button destructive onClick={remove_cut}>Remove</Button></>}
      />
      <Toast open={is_toast_open} onOpenChange={set_toast_open} action={undo_cuts && <Button size="sm" onClick={undo_remove}>Undo</Button>}>{message}</Toast>
    </>
  );
}
