// The opal behind the page. Each glass on the page bends this canvas.

import { type CSSProperties, type ReactElement, useEffect, useRef } from 'react';
import { Stage } from './stage.ts';

/** The browser moves each value with a CSS transition. */
export interface StoneStyle extends CSSProperties {
  /** Body tone. 1 is a light opal and 0 is a black opal. */
  '--stone_tone'?: number | undefined;
  /** Opening of the lens. 0 makes all of the stone sharp. */
  '--stone_blur'?: number | undefined;
  /** 1 has the vein in focus. 0 has all of the stone out of focus. */
  '--stone_focus'?: number | undefined;
  /** Color of the light that the milky stone scatters. */
  '--stone_veil'?: string | undefined;
}

export interface StoneProps {
  /** The stone fills its container, and not the window. */
  is_boxed?: boolean;
  style?: StoneStyle;
}

export function Stone({ is_boxed = false, style }: StoneProps): ReactElement {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const stage = new Stage(canvas.current!);
    void stage.start();
    return () => stage.stop();
  }, []);
  return (
    <div className="opal_stone" data-boxed={is_boxed || undefined} style={style} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
