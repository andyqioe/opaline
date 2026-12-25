// One line icon. The line is 1.75 px wide and has sharp corners, as the titles.

import type { ReactElement } from 'react';
import { ICON_SHAPES } from './icon_shapes.ts';

export type IconName = keyof typeof ICON_SHAPES;

export interface IconProps {
  name: IconName;
}

/** The icon has the color of the text near it. A screen reader ignores it, so give the control a label. */
export function Icon({ name }: IconProps): ReactElement {
  return (
    <svg className="opal_icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeMiterlimit="10" aria-hidden="true">
      <path d={ICON_SHAPES[name]} />
    </svg>
  );
}
