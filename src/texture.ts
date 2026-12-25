// Half-float textures and the targets that draw to them.

export interface Size {
  readonly width: number;
  readonly height: number;
}

export interface Target extends Size {
  readonly frame: WebGLFramebuffer;
  readonly textures: readonly WebGLTexture[];
}

function _count_levels({ width, height }: Size): number {
  return Math.floor(Math.log2(Math.max(width, height))) + 1;
}

function _create_texture(gl: WebGL2RenderingContext, size: Size, levels: number): WebGLTexture {
  const texture = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texStorage2D(gl.TEXTURE_2D, levels, gl.RGBA16F, size.width, size.height);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, levels > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return texture;
}

/** A texture with one row of RGBA texels. */
export function create_ramp(gl: WebGL2RenderingContext, texels: Float32Array): WebGLTexture {
  const size = { width: texels.length / 4, height: 1 };
  const texture = _create_texture(gl, size, 1);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, size.width, size.height, gl.RGBA, gl.FLOAT, texels);
  return texture;
}

/** A frame buffer with one or more textures of the same size. */
export function create_target(gl: WebGL2RenderingContext, size: Size, count: number): Target {
  const frame = gl.createFramebuffer()!;
  const levels = _count_levels(size);
  const textures = Array.from({ length: count }, () => _create_texture(gl, size, levels));
  const points = textures.map((_, index) => gl.COLOR_ATTACHMENT0 + index);
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  textures.forEach((texture, index) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, points[index]!, gl.TEXTURE_2D, texture, 0);
  });
  gl.drawBuffers(points);
  return { ...size, frame, textures };
}

export function build_mips(gl: WebGL2RenderingContext, { textures }: Target): void {
  textures.forEach((texture) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.generateMipmap(gl.TEXTURE_2D);
  });
}

export function delete_target(gl: WebGL2RenderingContext, { frame, textures }: Target): void {
  textures.forEach((texture) => gl.deleteTexture(texture));
  gl.deleteFramebuffer(frame);
}
