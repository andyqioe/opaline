// Draws the stone. This module knows WebGL and does not know the page.

import type { StoneOptics } from './optics.ts';
import { Program } from './program.ts';
import CARVE_SOURCE from './shaders/carve.glsl';
import LENS_SOURCE from './shaders/lens.glsl';
import LIGHT_SOURCE from './shaders/light.glsl';
import { build_spectrum } from './spectrum.ts';
import { type Size, type Target, build_mips, create_ramp, create_target, delete_target } from './texture.ts';

/** Tilt of the light on the x axis and the y axis. */
export type TiltAngle = readonly [x: number, y: number];

/** The part of the page that shows the stone, in CSS px. */
export interface View extends Size {
  readonly scale: number;  // Device px for each CSS px.
}

const _DENSITY = 2;  // Stone texels for each CSS px. This gives smooth borders on all displays.
const _MAX_TEXELS = 2_600_000;  // A larger stone uses more memory and shows no more detail.
const _BLUR_SHARE = 0.06;  // Lens blur at full defocus, as a part of the slab side.

interface Programs {
  readonly carve: Program;
  readonly light: Program;
  readonly lens: Program;
}

function _open_context(canvas: HTMLCanvasElement): WebGL2RenderingContext | null {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false });
  const can_draw_float = gl?.getExtension('EXT_color_buffer_float') ?? gl?.getExtension('EXT_color_buffer_half_float');
  return can_draw_float ? gl : null;
}

function _wait_frame(): Promise<number> {
  return new Promise((resolve) => requestAnimationFrame(resolve));
}

export class Renderer {
  private _stone: Target | null = null;
  private _scene: Target | null = null;
  private _view: View = { width: 0, height: 0, scale: 0 };

  private constructor(
    readonly canvas: HTMLCanvasElement,
    private readonly _gl: WebGL2RenderingContext,
    private readonly _programs: Programs,
    private readonly _spectrum: WebGLTexture,
  ) {
    _gl.enable(_gl.SCISSOR_TEST);
  }

  /** Resolves to null when this device cannot draw the stone. */
  static async open(): Promise<Renderer | null> {
    const canvas = document.createElement('canvas');
    const gl = _open_context(canvas);
    if (!gl) return null;
    const programs: Programs = {
      carve: new Program(gl, CARVE_SOURCE),
      light: new Program(gl, LIGHT_SOURCE),
      lens: new Program(gl, LENS_SOURCE),
    };
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const all = Object.values(programs);
    while (!all.every((program: Program) => program.is_ready(parallel))) await _wait_frame();
    all.forEach((program: Program) => program.check_link());
    return new Renderer(canvas, gl, programs, create_ramp(gl, build_spectrum()));
  }

  is_lost(): boolean {
    return this._gl.isContextLost();
  }

  /** Carves the stone when the view is new. The structure of the stone does not change after this. */
  set_view(view: View): void {
    const { width, height, scale } = this._view;
    const is_same_size = view.width === width && view.height === height;
    if (is_same_size && view.scale === scale) return;
    this._view = view;
    this.canvas.width = Math.round(view.width * view.scale);
    this.canvas.height = Math.round(view.height * view.scale);
    if (!is_same_size) this._carve_stone(view);
  }

  /** Lights the stone. The image in draw_stone() shows it. */
  light_stone(tilt: TiltAngle, { tone }: StoneOptics): void {
    const [lattice, body] = this._stone!.textures;
    const uniforms = { u_light: tilt, u_tone: tone };
    const textures = { u_lattice: lattice!, u_body: body!, u_spectrum: this._spectrum };
    this._draw_target(this._scene!, this._programs.light, uniforms, textures);
  }

  /** Draws the lens view of the stone in the bottom left corner. An image larger than the scene has no more detail. */
  draw_stone({ blur, focus, veil }: StoneOptics): Size {
    const scene = this._scene!;
    const { width, height } = scene.width < this.canvas.width ? scene : this.canvas;
    const uniforms = {
      u_size: [width, height],
      u_blur: blur * _BLUR_SHARE * Math.max(scene.width, scene.height),
      u_focus: focus,
      u_veil: veil,
    };
    this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, null);
    this._programs.lens.draw({ x: 0, y: 0, width, height }, uniforms, { u_scene: scene.textures[0]! });
    return { width, height };
  }

  dispose(): void {
    this._gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  private _carve_stone(view: Size): void {
    const gl = this._gl;
    const density = Math.min(_DENSITY, Math.sqrt(_MAX_TEXELS / (view.width * view.height)));
    const size = {
      width: Math.max(1, Math.round(view.width * density)),
      height: Math.max(1, Math.round(view.height * density)),
    };
    if (this._stone) delete_target(gl, this._stone);
    if (this._scene) delete_target(gl, this._scene);
    this._stone = create_target(gl, size, 2);
    this._scene = create_target(gl, size, 1);
    const uniforms = { u_size: [size.width, size.height], u_side: Math.max(size.width, size.height) };
    this._draw_target(this._stone, this._programs.carve, uniforms, {});
  }

  private _draw_target(
    target: Target,
    program: Program,
    uniforms: Parameters<Program['draw']>[1],
    textures: Parameters<Program['draw']>[2],
  ): void {
    this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, target.frame);
    program.draw({ x: 0, y: 0, width: target.width, height: target.height }, uniforms, textures);
    build_mips(this._gl, target);
  }
}
