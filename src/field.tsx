// The label and the help text of one control.

import { type ReactElement, type ReactNode, cloneElement, useId } from 'react';

export interface FieldProps {
  label: ReactNode;
  /** The help text. */
  note?: ReactNode;
  /** Tells the person what to do. It replaces the help text and marks the control. */
  error?: ReactNode;
  /** One Input, SearchField, Combobox or Select. */
  children: ReactElement;
}

export function Field({ label, note, error, children }: FieldProps): ReactElement {
  const id = useId();
  const help = error ?? note;
  const help_id = help ? `${id}_help` : undefined;
  return (
    <div className="opal_field" data-state={error ? 'bad' : undefined}>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, { id, 'aria-describedby': help_id, 'aria-invalid': error ? true : undefined })}
      {help && <small id={help_id}>{help}</small>}
    </div>
  );
}
