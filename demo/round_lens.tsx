// A round lens that a person moves across the stone, with a finger or with the arrow keys.

import { Glass } from 'opaline';
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useRef } from 'react';

const STEP_PX = 24;

const ARROW_STEPS: Readonly<Record<string, readonly [x_px: number, y_px: number]>> = {
  ArrowLeft: [-STEP_PX, 0],
  ArrowRight: [STEP_PX, 0],
  ArrowUp: [0, -STEP_PX],
  ArrowDown: [0, STEP_PX],
};

/** The place in the area. The lens touches the border at -1 and at 1. */
export interface LensPlace {
  readonly x: number;
  readonly y: number;
}

export interface RoundLensProps {
  place: LensPlace;
  onPlaceChange: (place: LensPlace) => void;
  style: CSSProperties;
}

function limit_share(share: number): number {
  return Math.max(-1, Math.min(1, share));
}

/** The largest distance from the center, in px. */
function read_range({ offsetWidth, offsetHeight, offsetParent }: HTMLElement): LensPlace {
  const { clientWidth, clientHeight } = offsetParent!;
  return { x: Math.max(1, (clientWidth - offsetWidth) / 2), y: Math.max(1, (clientHeight - offsetHeight) / 2) };
}

export function RoundLens({ place, onPlaceChange, style }: RoundLensProps) {
  const grab = useRef({ x_px: 0, y_px: 0 });  // The place of the pointer when the lens is in the center.

  const hold_lens = ({ currentTarget: lens, pointerId, clientX, clientY }: PointerEvent<HTMLElement>): void => {
    const range = read_range(lens);
    lens.setPointerCapture(pointerId);
    grab.current = { x_px: clientX - place.x * range.x, y_px: clientY - place.y * range.y };
  };
  const drag_lens = ({ currentTarget: lens, pointerId, clientX, clientY }: PointerEvent<HTMLElement>): void => {
    if (!lens.hasPointerCapture(pointerId)) return;
    const range = read_range(lens);
    onPlaceChange({ x: limit_share((clientX - grab.current.x_px) / range.x), y: limit_share((clientY - grab.current.y_px) / range.y) });
  };
  const step_lens = (event: KeyboardEvent<HTMLElement>): void => {
    const step = ARROW_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const range = read_range(event.currentTarget);
    onPlaceChange({ x: limit_share(place.x + step[0] / range.x), y: limit_share(place.y + step[1] / range.y) });
  };

  return (
    <Glass
      interactive
      className="round_lens"
      role="application"
      tabIndex={0}
      aria-label="Round lens. Move it with the arrow keys."
      style={{ ...style, '--lens_x': place.x, '--lens_y': place.y } as CSSProperties}
      onPointerDown={hold_lens}
      onPointerMove={drag_lens}
      onKeyDown={step_lens}
    />
  );
}
