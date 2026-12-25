// Converts a CSS color to linear light.

/** Linear sRGB. Each channel is 0 to 1. */
export type Rgb = readonly [red: number, green: number, blue: number];

let _pen: CanvasRenderingContext2D | null = null;

function _open_pen(): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.getContext('2d', { willReadFrequently: true })!;
}

function _decode_channel(byte: number): number {
  const level = byte / 255;
  return level <= 0.04045 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4;
}

/** Reads all CSS color formats, because the browser does the conversion. */
export function parse_color(css_color: string): Rgb {
  _pen ??= _open_pen();
  _pen.clearRect(0, 0, 1, 1);
  _pen.fillStyle = css_color;
  _pen.fillRect(0, 0, 1, 1);
  const [red, green, blue] = _pen.getImageData(0, 0, 1, 1).data;
  return [_decode_channel(red!), _decode_channel(green!), _decode_channel(blue!)];
}
