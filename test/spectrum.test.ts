import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SPECTRUM_STEPS, build_spectrum, find_color } from '../src/spectrum.ts';

test('each part of the spectrum has the correct primary color', () => {
  const [, , blue] = find_color(465);
  const [, green] = find_color(530);
  const [red] = find_color(630);
  assert.equal(blue, Math.max(...find_color(465)));
  assert.equal(green, Math.max(...find_color(530)));
  assert.equal(red, Math.max(...find_color(630)));
});

test('all colors are in the display gamut', () => {
  const texels = build_spectrum();
  assert.equal(texels.length, SPECTRUM_STEPS * 4);
  assert.ok(texels.every((level) => level >= 0 && level <= 1));
});
