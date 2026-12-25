// Rows of one kind on a pane of glass.

import type { ReactElement, ReactNode } from 'react';

export interface ListItem {
  id: string;
  title: ReactNode;
  /** A second line in soft ink. */
  note?: ReactNode;
  /** The start of the row, for example a Checkbox or an Icon. */
  start?: ReactNode;
  /** The end of the row, for example a Badge or a Menu. */
  end?: ReactNode;
}

export interface ListProps {
  items: readonly ListItem[];
}

function _show_row({ id, title, note, start, end }: ListItem): ReactElement {
  return (
    <li key={id}>
      {start}
      <span className="opal_list_text">
        <span>{title}</span>
        {note && <small>{note}</small>}
      </span>
      {end}
    </li>
  );
}

export function List({ items }: ListProps): ReactElement {
  return <ul className="opal_list">{items.map(_show_row)}</ul>;
}
