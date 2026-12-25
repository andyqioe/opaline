// Optics that all passes use.

const float PLANE_SPACING = 0.816;     // Distance of (111) planes / sphere diameter.
const float OPAL_INDEX = 1.45;         // Refractive index of opal.
const vec2 VISIBLE_NM = vec2(380.0, 720.0);

uniform sampler2D u_spectrum;

vec3 decode_srgb(vec3 color) {
  return mix(color / 12.92, pow((color + 0.055) / 1.055, vec3(2.4)), step(0.04045, color));
}

// Encodes a color for the display. A small noise hides the steps between the 8-bit levels.
vec3 encode_display(vec3 color) {
  color = max(color, 0.0);
  vec3 luck = random_cell(floor(gl_FragCoord.xy), 90.0);
  vec3 encoded = mix(color * 12.92, 1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, color));
  return encoded + (luck.x + luck.y - 1.0) / 255.0;
}

// One mip level through a cubic B-spline filter. Four linear reads do the work of 16.
vec4 _read_level(sampler2D map, vec2 uv, float level) {
  vec2 size = vec2(textureSize(map, int(level)));
  vec2 texel = uv * size - 0.5;
  vec2 blend = fract(texel);
  vec2 rest = 1.0 - blend;
  vec2 first = rest * rest * rest / 6.0;
  vec2 last = blend * blend * blend / 6.0;
  vec2 second = 2.0 / 3.0 - 0.5 * blend * blend * (2.0 - blend);
  vec2 low = first + second;
  vec2 high = 1.0 - low;
  vec2 base = floor(texel) + 0.5;
  vec2 near = (base - 1.0 + second / low) / size;
  vec2 far = (base + 1.0 + last / high) / size;
  vec4 bottom = mix(textureLod(map, vec2(far.x, near.y), level), textureLod(map, near, level), low.x);
  vec4 top = mix(textureLod(map, far, level), textureLod(map, vec2(near.x, far.y), level), low.x);
  return mix(top, bottom, low.y);
}

// A soft read between two mip levels. The result shows no texel grid.
vec4 read_soft(sampler2D map, vec2 uv, float lod) {
  float level = floor(lod);
  return mix(_read_level(map, uv, level), _read_level(map, uv, level + 1.0), lod - level);
}

// Bragg's law for opal: wavelength = 2 d sqrt(n^2 - sin^2(angle)).
// "tilt" is the angle of the lattice to the viewer. "light" moves the angle that shines.
vec3 find_fire(vec3 lattice, vec2 light) {
  vec2 tilt = lattice.xy + light;
  float slope = min(dot(tilt, tilt), 0.96);
  float wavelength = 2000.0 * PLANE_SPACING * lattice.z * sqrt(OPAL_INDEX * OPAL_INDEX - slope);
  float place = (wavelength - VISIBLE_NM.x) / (VISIBLE_NM.y - VISIBLE_NM.x);
  float strength = exp(-slope * 2.2);
  return texture(u_spectrum, vec2(place, 0.5)).rgb * strength;
}
