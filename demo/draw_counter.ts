// Counts the draw calls of the GPU, so that a person can see that the GPU stops.

let _draw_count = 0;

/** Call this before the first stone starts. */
export function start_counter(): void {
  if (!window.WebGL2RenderingContext) return;
  const { drawArrays: draw } = WebGL2RenderingContext.prototype;
  WebGL2RenderingContext.prototype.drawArrays = function count_draw(...area) {
    _draw_count += 1;
    draw.apply(this, area);
  };
}

export function read_count(): number {
  return _draw_count;
}
