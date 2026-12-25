// Reads from CSS how the lens sees the stone. CSS is the only place that sets these values.

import { type Rgb, parse_color } from './color.ts';

export interface StoneOptics {
  readonly tone: number;
  readonly blur: number;
  readonly focus: number;
  readonly veil: Rgb;
}

function _read_number(style: CSSStyleDeclaration, name: string): number {
  const value = Number.parseFloat(style.getPropertyValue(name));
  if (Number.isNaN(value)) throw new Error(`${name} has no value. Load bundle.css before the page shows a Stone.`);
  return value;
}

export function read_optics(style: CSSStyleDeclaration): StoneOptics {
  return {
    tone: _read_number(style, '--stone_tone'),
    blur: _read_number(style, '--stone_blur'),
    focus: _read_number(style, '--stone_focus'),
    veil: parse_color(style.getPropertyValue('--stone_veil')),
  };
}
