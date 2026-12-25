// Lens pass. It draws the lit stone through a macro lens with a small depth of field.

uniform sampler2D u_scene;  // Lit stone with mips. Alpha is defocus.
uniform vec2 u_size;        // Output size in device px.
uniform float u_blur;       // Blur at full defocus, in texels of the scene.
uniform float u_focus;      // 1 has the vein in focus. 0 has all of the stone out of focus.
uniform vec3 u_veil;        // Light that the milky stone scatters in front of the vein.

out vec4 o_color;

void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  float defocus = mix(1.0, textureLod(u_scene, uv, 0.0).a, u_focus);
  float lod = log2(1.0 + u_blur * defocus);
  vec3 color = read_soft(u_scene, uv, lod).rgb;
  color = mix(color, u_veil, 0.14);
  o_color = vec4(encode_display(color), 1.0);
}
