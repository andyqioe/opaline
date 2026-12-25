// The tilt of the stone. The pointer and the scroll position set it.

import type { TiltAngle } from './renderer.ts';

const _RANGE = 0.34;        // Largest tilt on each axis.
const _SCROLL_PX = 900;     // Scroll distance for one full swing.
const _SPEED = 7;           // Part of the remaining distance for each second.
const _REST = 0.0008;       // The stone stops at this distance from the target.

export class Tilt {
  private _angle: TiltAngle = [0, 0];
  private _pointer: TiltAngle = [0, 0];
  private _swing = 0;

  get angle(): TiltAngle {
    return this._angle;
  }

  /** The position is -1 to 1 on each axis. The center of the view is 0. */
  aim_pointer(x: number, y: number): void {
    this._pointer = [x * _RANGE, y * _RANGE];
  }

  aim_scroll(offset_px: number): void {
    this._swing = Math.sin((offset_px / _SCROLL_PX) * Math.PI) * _RANGE * 0.6;
  }

  /** Moves the stone nearer to the target. Returns false when the stone is at rest. */
  step(seconds: number): boolean {
    const target: TiltAngle = [this._pointer[0], this._pointer[1] + this._swing];
    const share = 1 - Math.exp(-_SPEED * seconds);
    const gap_x = target[0] - this._angle[0];
    const gap_y = target[1] - this._angle[1];
    if (Math.hypot(gap_x, gap_y) < _REST) return false;
    this._angle = [this._angle[0] + gap_x * share, this._angle[1] + gap_y * share];
    return true;
  }
}
