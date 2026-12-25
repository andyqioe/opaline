// Draws the stone again when its size, its light or its style changes. A page at rest has no frames.

import { read_optics } from './optics.ts';
import { Renderer } from './renderer.ts';
import type { Size } from './texture.ts';
import { Tilt } from './tilt.ts';

const _MAX_SCALE = 2;
const _MAX_STEP_MS = 50;  // The light does not jump after a pause.

export class Stage {
  private readonly _stone: HTMLElement;
  private readonly _pen: CanvasRenderingContext2D;
  private readonly _tilt = new Tilt();
  private readonly _still = matchMedia('(prefers-reduced-motion: reduce)');
  private readonly _signal = new AbortController();
  private readonly _resizes = new ResizeObserver(() => this._request_frame());
  private _renderer: Renderer | null = null;
  private _state = '';  // The size, the light and the style of the last image.
  private _image_count = 0;
  private _last_ms = 0;
  private _frame_id = 0;

  constructor(private readonly _canvas: HTMLCanvasElement) {
    this._stone = _canvas.parentElement!;
    this._pen = _canvas.getContext('2d')!;
  }

  /** The page shows the CSS stone until the first image is ready. */
  async start(): Promise<void> {
    this._watch_page();
    await this._open_renderer();
  }

  stop(): void {
    this._signal.abort();
    this._resizes.disconnect();
    cancelAnimationFrame(this._frame_id);
    this._renderer?.dispose();
    this._renderer = null;
  }

  private async _open_renderer(): Promise<void> {
    this._renderer = null;
    const renderer = await Renderer.open();
    if (this._signal.signal.aborted) return renderer?.dispose();
    this._renderer = renderer;
    this._state = '';
    this._request_frame();
  }

  private _watch_page(): void {
    const options = { passive: true, signal: this._signal.signal };
    const request = (): void => this._request_frame();
    addEventListener('pointermove', (event) => this._follow_pointer(event), options);
    // The scroll event of an area does not bubble, so the window takes it on its way down.
    addEventListener('scroll', (event) => this._follow_scroll(event), { ...options, capture: true });
    // Each new value of a "--stone_" property starts a CSS transition, also when the theme changes.
    this._stone.addEventListener('transitionrun', request, options);
    this._stone.addEventListener('transitionend', request, options);
    this._resizes.observe(this._stone);
  }

  private _follow_pointer({ clientX, clientY }: PointerEvent): void {
    this._tilt.aim_pointer((2 * clientX) / innerWidth - 1, 1 - (2 * clientY) / innerHeight);
    this._request_frame();
  }

  private _follow_scroll({ target }: Event): void {
    this._tilt.aim_scroll(target instanceof Element ? target.scrollTop : scrollY);
    this._request_frame();
  }

  private _request_frame(): void {
    if (this._frame_id !== 0) return;
    this._frame_id = requestAnimationFrame((now_ms) => this._run_frame(now_ms));
  }

  private _run_frame(now_ms: number): void {
    this._frame_id = 0;
    if (!this._renderer) return;
    // The browser can take the GPU context from an idle page. The next frame opens a new one.
    if (this._renderer.is_lost()) return void this._open_renderer();
    const step_ms = Math.min(now_ms - this._last_ms, _MAX_STEP_MS);
    this._last_ms = now_ms;
    const is_tilting = !this._still.matches && this._tilt.step(step_ms / 1000);
    this._draw_stone(this._renderer);
    const is_changing = this._stone.getAnimations().length > 0;
    if (is_tilting || is_changing) this._request_frame();
  }

  private _draw_stone(renderer: Renderer): void {
    const { offsetWidth: width, offsetHeight: height } = this._stone;
    if (width * height === 0) return;
    const view = { width, height, scale: Math.min(devicePixelRatio, _MAX_SCALE) };
    const optics = read_optics(getComputedStyle(this._stone));
    const state = JSON.stringify([view, this._tilt.angle, optics]);
    if (state === this._state) return;
    this._state = state;
    renderer.set_view(view);
    renderer.light_stone(this._tilt.angle, optics);
    this._show_image(renderer.canvas, renderer.draw_stone(optics));
  }

  /** Copies the image to the page. The page keeps the image when the browser takes the GPU context. */
  private _show_image(sheet: HTMLCanvasElement, { width, height }: Size): void {
    const is_same_size = this._canvas.width === width && this._canvas.height === height;
    if (!is_same_size) Object.assign(this._canvas, { width, height });
    this._pen.drawImage(sheet, 0, sheet.height - height, width, height, 0, 0, width, height);
    // Glisse bends the marked canvas. It draws its glass again only when the frame number changes.
    this._canvas.dataset['frame'] = String(++this._image_count);
    this._canvas.dataset['glisseBackdrop'] = '';
  }
}
