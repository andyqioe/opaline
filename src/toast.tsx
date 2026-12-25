// A short message about an action that is complete.

import { Glass } from 'glisse';
import { type ReactElement, type ReactNode, useEffect, useRef, useState } from 'react';

const _OPEN_MS = 8000;

export interface ToastProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The message. */
  children: ReactNode;
  /** One small Button, for example “Undo”. */
  action?: ReactNode;
}

/** The message closes after 8 seconds. It stays while a person points at it or has the focus on its button. */
function _Message({ onOpenChange, children, action }: ToastProps): ReactElement {
  const [is_held, set_held] = useState(false);
  useEffect(() => {
    if (is_held) return;
    const timer_id = setTimeout(() => onOpenChange(false), _OPEN_MS);
    return () => clearTimeout(timer_id);
  }, [is_held, children, onOpenChange]);
  const hold = (): void => set_held(true);
  const release = (): void => set_held(false);
  return (
    <Glass variant="regular" onPointerEnter={hold} onPointerLeave={release} onFocus={hold} onBlur={release}>
      {children}
      {action}
    </Glass>
  );
}

export function Toast(props: ToastProps): ReactElement {
  const area = useRef<HTMLDivElement>(null);
  // The top layer of the browser keeps the toast above the page, and no parent can cut it.
  useEffect(() => {
    const layer = area.current!;
    layer.popover = 'manual';
    layer.showPopover();
    return () => layer.hidePopover();
  }, []);
  return <div ref={area} className="opal_toast" role="status">{props.open && <_Message {...props} />}</div>;
}
