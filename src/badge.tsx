// One or two words of status. The icon and the words give the meaning, not the color.

import type { ReactElement, ReactNode } from 'react';
import { Icon, type IconName } from './icon.tsx';

export type BadgeState = 'good' | 'warn' | 'bad';

export interface BadgeProps {
  state: BadgeState;
  /** One or two words. */
  children: ReactNode;
}

const _STATE_ICONS: Readonly<Record<BadgeState, IconName>> = { good: 'check', warn: 'alert', bad: 'close' };

export function Badge({ state, children }: BadgeProps): ReactElement {
  return (
    <span className="opal_badge" data-state={state}>
      <Icon name={_STATE_ICONS[state]} />
      {children}
    </span>
  );
}
