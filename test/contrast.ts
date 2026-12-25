// Finds the text that a person cannot read. It uses the WCAG 2.2 formulas on the pixels behind the text.

import type { Page } from 'playwright';

/** Left, top, right and bottom, in CSS pixels. */
type Box = readonly [number, number, number, number];
/** Red, green and blue. Each channel is 0 to 1. */
type Color = readonly [number, number, number];

interface Words {
  readonly text: string;
  /** One box for each line of the text. */
  readonly boxes: readonly Box[];
  readonly color: Color;
  readonly opacity: number;
  /** The contrast that WCAG 2.2 AA asks for this text. */
  readonly limit: number;
}

const _HIDE_TEXT = `*, *::before, *::after, ::placeholder {
  color: transparent !important; -webkit-text-fill-color: transparent !important; transition: none !important; animation: none !important;
}`;

/** Linear light of one sRGB channel. Both values are 0 to 1. */
function _decode_channel(level: number): number {
  return level <= 0.04045 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4;
}

/** The contrast of two sRGB colors: 1 to 21. */
export function read_ratio(first: Color, second: Color): number {
  const [low, high] = [first, second]
    .map(([red, green, blue]) => 0.2126 * _decode_channel(red) + 0.7152 * _decode_channel(green) + 0.0722 * _decode_channel(blue))
    .sort((one, other) => one - other);
  return (high! + 0.05) / (low! + 0.05);
}

/** Lists each text in the window, and the placeholder of each empty field. Runs in the page. */
function _list_words(): Words[] {
  const LARGE_PX = 24;
  const pen = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true })!;

  const list_parents = (element: Element): Element[] => {
    const parents = [];
    for (let parent = element.parentElement; parent; parent = parent.parentElement) parents.push(parent);
    return parents;
  };

  /** The part of the box that is in the window and that no parent cuts off. */
  const clip_box = (box: DOMRect, element: Element): Box => {
    const edges = list_parents(element).filter((parent) => getComputedStyle(parent).overflow !== 'visible').map((parent) => parent.getBoundingClientRect());
    return [
      Math.max(0, box.left, ...edges.map(({ left }) => left)),
      Math.max(0, box.top, ...edges.map(({ top }) => top)),
      Math.min(innerWidth, box.right, ...edges.map(({ right }) => right)),
      Math.min(innerHeight, box.bottom, ...edges.map(({ bottom }) => bottom)),
    ];
  };

  const read_words = (text: string, element: Element, rects: DOMRect[], pseudo?: string): Words => {
    const style = getComputedStyle(element, pseudo);
    pen.clearRect(0, 0, 1, 1);
    pen.fillStyle = style.color;
    pen.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = [...pen.getImageData(0, 0, 1, 1).data].map((byte) => byte / 255);
    return {
      text,
      boxes: rects.map((box) => clip_box(box, element)),
      color: [red!, green!, blue!],
      opacity: [element, ...list_parents(element)].reduce((sum, parent) => sum * Number(getComputedStyle(parent).opacity), alpha!),
      limit: Number.parseFloat(style.fontSize) >= LARGE_PX ? 3 : 4.5,
    };
  };

  // A person cannot use the page behind a dialog. WCAG does not ask for contrast in a disabled control.
  const has_modal = Boolean(document.querySelector(':modal'));
  const layers = [...document.querySelectorAll(':modal, :popover-open')];
  const is_front = (element: Element): boolean => !has_modal || layers.some((layer) => layer.contains(element));
  const is_usable = (element: Element): boolean => !element.closest('script, style, option, :disabled, [aria-disabled="true"], [inert]');
  const is_measured = (element: Element): boolean => element.checkVisibility({ visibilityProperty: true }) && is_front(element) && is_usable(element);

  const texts: Text[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  const labels = texts.filter((node) => node.data.trim() && is_measured(node.parentElement!)).map((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return read_words(node.data.trim(), node.parentElement!, [...range.getClientRects()]);
  });
  const hints = [...document.querySelectorAll<HTMLInputElement>('input:placeholder-shown')].filter(is_measured)
    .map((field) => read_words(field.placeholder, field, [field.getBoundingClientRect()], '::placeholder'));
  // A transparent text is only a name for a screen reader.
  return [...labels, ...hints].filter(({ opacity }) => opacity > 0);
}

/** Compares each text with the pixels behind it. Runs in the page. */
async function _measure_words([words, with_text, without_text]: [Words[], string, string]): Promise<string[]> {
  const CELL_PX = 4;
  /** A smaller change of the pixels shows that another layer hides the text. */
  const MIN_CHANGE = 24;

  const read_image = async (data: string): Promise<OffscreenCanvasRenderingContext2D> => {
    const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const pen = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })!;
    pen.drawImage(image, 0, 0);
    return pen;
  };
  const [front, back] = await Promise.all([read_image(with_text), read_image(without_text)]);

  const list_cells = ([left, top, right, bottom]: Box): [number, number][] => {
    const [x, y] = [Math.ceil(left), Math.ceil(top)];
    const columns = Math.max(0, Math.floor((right - x) / CELL_PX));
    const rows = Math.max(0, Math.floor((bottom - y) / CELL_PX));
    return Array.from({ length: columns * rows }, (_, index) => [x + (index % columns) * CELL_PX, y + Math.floor(index / columns) * CELL_PX]);
  };
  /** The mean color of one cell without the text, and the largest change that the text makes in it. */
  const read_cell = ([x, y]: [number, number]): { ground: Color; change: number } => {
    const shown = front.getImageData(x, y, CELL_PX, CELL_PX).data;
    const hidden = back.getImageData(x, y, CELL_PX, CELL_PX).data;
    const read_mean = (channel: number): number => hidden.reduce((sum, byte, index) => (index % 4 === channel ? sum + byte : sum), 0) / 255 / CELL_PX ** 2;
    return { ground: [read_mean(0), read_mean(1), read_mean(2)], change: Math.max(...hidden.map((byte, index) => Math.abs(byte - shown[index]!))) };
  };
  const find_worst = ({ boxes, color, opacity }: Words): number => {
    const cells = boxes.flatMap(list_cells).map(read_cell).filter(({ change }) => change >= MIN_CHANGE);
    const mix_ink = (ground: Color): Color => color.map((level, index) => level * opacity + ground[index]! * (1 - opacity)) as unknown as Color;
    return Math.min(...cells.map(({ ground }) => read_ratio(mix_ink(ground), ground)));
  };
  return words.map((item) => ({ ...item, worst: find_worst(item) })).filter(({ worst, limit }) => worst < limit).map(({ text, worst }) => `${text}: ${worst.toFixed(2)}`);
}

/** Returns each text that has less contrast than WCAG 2.2 AA asks. */
export async function find_weak_text(page: Page): Promise<string[]> {
  await page.addScriptTag({ content: [_decode_channel, read_ratio].join('\n') });
  const words = await page.evaluate(_list_words);
  const with_text = await page.screenshot({ scale: 'css' });
  const style = await page.addStyleTag({ content: _HIDE_TEXT });
  const without_text = await page.screenshot({ scale: 'css' });
  await style.evaluate((element) => (element as Element).remove());
  return page.evaluate(_measure_words, [words, with_text.toString('base64'), without_text.toString('base64')] as [Words[], string, string]);
}
