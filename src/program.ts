// One shader program with its uniforms and textures.

import NOISE_SOURCE from './shaders/noise.glsl';
import OPTICS_SOURCE from './shaders/optics.glsl';

export type UniformValue = number | readonly number[];

/** A rectangle in the target, in texels. The origin is the bottom left corner. */
export interface Area {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

const _HEADER = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;

// One triangle that covers the viewport. It needs no vertex buffer.
const _VERTEX_SOURCE = `#version 300 es
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

function _compile_shader(gl: WebGL2RenderingContext, type: GLenum, source: string): WebGLShader {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export class Program {
  private readonly _program: WebGLProgram;
  private readonly _shaders: readonly WebGLShader[];
  private readonly _places = new Map<string, WebGLUniformLocation | null>();

  constructor(private readonly _gl: WebGL2RenderingContext, fragment_source: string) {
    const source = _HEADER + NOISE_SOURCE + OPTICS_SOURCE + fragment_source;
    this._program = _gl.createProgram()!;
    this._shaders = [
      _compile_shader(_gl, _gl.VERTEX_SHADER, _VERTEX_SOURCE),
      _compile_shader(_gl, _gl.FRAGMENT_SHADER, source),
    ];
    this._shaders.forEach((shader) => _gl.attachShader(this._program, shader));
    _gl.linkProgram(this._program);
  }

  /** The browser compiles in parallel. This function does not block. */
  is_ready(parallel: KHR_parallel_shader_compile | null): boolean {
    if (!parallel) return true;
    return Boolean(this._gl.getProgramParameter(this._program, parallel.COMPLETION_STATUS_KHR));
  }

  /** Throws an error that has the compiler log when the shader is not valid. */
  check_link(): void {
    const gl = this._gl;
    if (gl.getProgramParameter(this._program, gl.LINK_STATUS) || gl.isContextLost()) return;
    const logs = this._shaders.map((shader) => gl.getShaderInfoLog(shader));
    throw new Error(`The shader did not link. ${gl.getProgramInfoLog(this._program)} ${logs.join(' ')}`);
  }

  draw(
    area: Area,
    uniforms: Readonly<Record<string, UniformValue>>,
    textures: Readonly<Record<string, WebGLTexture>>,
  ): void {
    const gl = this._gl;
    gl.useProgram(this._program);
    gl.viewport(area.x, area.y, area.width, area.height);
    gl.scissor(area.x, area.y, area.width, area.height);
    for (const [name, value] of Object.entries(uniforms)) this._set_uniform(name, value);
    Object.entries(textures).forEach(([name, texture], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(this._find_place(name), unit);
    });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private _find_place(name: string): WebGLUniformLocation | null {
    const known = this._places.get(name);
    if (known !== undefined) return known;
    const place = this._gl.getUniformLocation(this._program, name);
    this._places.set(name, place);
    return place;
  }

  private _set_uniform(name: string, value: UniformValue): void {
    const gl = this._gl;
    const place = this._find_place(name);
    const numbers = typeof value === 'number' ? [value] : value;
    switch (numbers.length) {
      case 1:
        return gl.uniform1fv(place, numbers);
      case 2:
        return gl.uniform2fv(place, numbers);
      case 3:
        return gl.uniform3fv(place, numbers);
      default:
        throw new Error(`The uniform ${name} must have 1, 2 or 3 numbers.`);
    }
  }
}
