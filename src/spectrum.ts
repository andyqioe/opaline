// Converts a wavelength of light to a color that a display can show.
// Color matching functions: Wyman, Sloan and Shirley, JCGT 2(2), 2013, table 1.

export const SPECTRUM_START_NM = 380;
export const SPECTRUM_END_NM = 720;
export const SPECTRUM_STEPS = 256;

type Triple = readonly [number, number, number];

interface Lobe {
  readonly height: number;
  readonly peak_nm: number;
  readonly rise: number;
  readonly fall: number;
}

const _LOBES_X: readonly Lobe[] = [
  { height: 0.362, peak_nm: 442.0, rise: 0.0624, fall: 0.0374 },
  { height: 1.056, peak_nm: 599.8, rise: 0.0264, fall: 0.0323 },
  { height: -0.065, peak_nm: 501.1, rise: 0.049, fall: 0.0382 },
];
const _LOBES_Y: readonly Lobe[] = [
  { height: 0.821, peak_nm: 568.8, rise: 0.0213, fall: 0.0247 },
  { height: 0.286, peak_nm: 530.9, rise: 0.0613, fall: 0.0322 },
];
const _LOBES_Z: readonly Lobe[] = [
  { height: 1.217, peak_nm: 437.0, rise: 0.0845, fall: 0.0278 },
  { height: 0.681, peak_nm: 459.0, rise: 0.0385, fall: 0.0725 },
];

// A crystal domain in opal is small, so it reflects a band and not one line.
const _BAND_NM = 14;
const _BAND_STEP_NM = 4;

function _sum_lobes(lobes: readonly Lobe[], wavelength_nm: number): number {
  return lobes.reduce((total, lobe) => {
    const offset = wavelength_nm - lobe.peak_nm;
    const scaled = offset * (offset < 0 ? lobe.rise : lobe.fall);
    return total + lobe.height * Math.exp(-0.5 * scaled * scaled);
  }, 0);
}

function _match_color(wavelength_nm: number): Triple {
  return [
    _sum_lobes(_LOBES_X, wavelength_nm),
    _sum_lobes(_LOBES_Y, wavelength_nm),
    _sum_lobes(_LOBES_Z, wavelength_nm),
  ];
}

function _blend_band(center_nm: number): Triple {
  const total = [0, 0, 0];
  for (let offset = -3 * _BAND_NM; offset <= 3 * _BAND_NM; offset += _BAND_STEP_NM) {
    const weight = Math.exp(-0.5 * (offset / _BAND_NM) ** 2);
    _match_color(center_nm + offset).forEach((value, axis) => {
      total[axis]! += weight * value;
    });
  }
  return total as unknown as Triple;
}

function _convert_xyz([x, y, z]: Triple): Triple {
  return [
    3.2404542 * x - 1.5371385 * y - 0.4985314 * z,
    -0.969266 * x + 1.8760108 * y + 0.041556 * z,
    0.0556434 * x - 0.2040259 * y + 1.0572252 * z,
  ];
}

function _ease(start: number, end: number, value: number): number {
  const place = Math.min(Math.max((value - start) / (end - start), 0), 1);
  return place * place * (3 - 2 * place);
}

/** Linear sRGB color of one wavelength. The largest channel is 1 in the middle of the spectrum. */
export function find_color(wavelength_nm: number): Triple {
  const [red, green, blue] = _convert_xyz(_blend_band(wavelength_nm));
  // A pure spectral color is outside the display gamut. White light moves it to the edge.
  const white = Math.max(0, -Math.min(red, green, blue));
  const peak = Math.max(red, green, blue) + white;
  const level = _ease(420, 468, wavelength_nm) * (1 - _ease(660, 715, wavelength_nm));
  const scale = level / peak;
  return [(red + white) * scale, (green + white) * scale, (blue + white) * scale];
}

/** RGBA texture data. Texel 0 is the shortest wavelength. */
export function build_spectrum(): Float32Array {
  const texels = new Float32Array(SPECTRUM_STEPS * 4);
  for (let index = 0; index < SPECTRUM_STEPS; index++) {
    const place = (index + 0.5) / SPECTRUM_STEPS;
    const wavelength_nm = SPECTRUM_START_NM + place * (SPECTRUM_END_NM - SPECTRUM_START_NM);
    texels.set([...find_color(wavelength_nm), 1], index * 4);
  }
  return texels;
}
