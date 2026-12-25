// Light pass. It lights the carved stone. It runs when the light or the body tone changes.

uniform sampler2D u_lattice;
uniform sampler2D u_body;
uniform vec2 u_light;   // Tilt of the stone.
uniform float u_tone;   // Body tone. 1 is the light opal of the photo. 0 is black opal.

out vec4 o_color;

void main() {
  ivec2 texel = ivec2(gl_FragCoord.xy);
  vec4 lattice = texelFetch(u_lattice, texel, 0);
  vec4 body = texelFetch(u_body, texel, 0);
  vec3 rock = mix(body.rgb * body.rgb * vec3(0.10, 0.07, 0.16) + vec3(0.002, 0.003, 0.012), body.rgb, u_tone);
  vec3 fire = find_fire(lattice.xyz, u_light);
  float power = max(fire.r, max(fire.g, fire.b));
  // The milk of a light opal makes the fire pale.
  vec3 plate = fire * mix(1.5, 0.96, power) + 0.05 * u_tone;
  o_color = vec4(mix(rock, plate, lattice.w * smoothstep(0.02, 0.45, power)), body.a);
}
