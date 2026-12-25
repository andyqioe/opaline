// Carve pass. It runs one time for each view size and stores the structure of the stone.
// The stone is a square slab. The view shows the center of the slab.

uniform vec2 u_size;   // View size in texels.
uniform float u_side;  // Slab side in texels.

layout(location = 0) out vec4 o_lattice;  // Tilt x, tilt y, sphere diameter (um), fire.
layout(location = 1) out vec4 o_body;     // Body color (linear), defocus.

const float VEIN_TURN = 0.87;  // Angle of the vein in radians.

struct Plate {
  vec2 tilt;
  vec2 center;  // Position of the plate in the flow.
  float luck;   // One random number for each plate.
  float cover;  // 0 at the border of the plate, 1 inside. The change is one texel wide.
};

// One layer of long crystal plates.
Plate _carve_plates(vec2 flow, vec2 density, float layer, float curl) {
  vec2 point = flow * density;
  vec2 cell = floor(point);
  vec2 local = point - cell;
  float near = 9.0;
  float next = 9.0;
  vec2 near_offset = vec2(0.0);
  vec2 near_cell = cell;
  for (int index = 0; index < 9; index++) {
    vec2 step_cell = vec2(index % 3 - 1, index / 3 - 1);
    vec2 offset = step_cell + 0.08 + 0.84 * random_cell(cell + step_cell, layer).xy - local;
    float reach = max(abs(offset.x + 0.4 * offset.y), abs(offset.y)) + 0.2 * length(offset);
    bool is_nearer = reach < near;
    next = is_nearer ? near : min(next, reach);
    near_offset = is_nearer ? offset : near_offset;
    near_cell = is_nearer ? cell + step_cell : near_cell;
    near = is_nearer ? reach : near;
  }
  vec3 luck = random_cell(near_cell, layer + 7.0);
  vec2 tilt = (luck.xy - 0.5) * 0.5 - near_offset * vec2(0.35, 1.0) * curl;
  float inset = next - near;
  float cover = min(inset / max(fwidth(inset), 1e-5), 1.0);
  return Plate(tilt, (point + near_offset) / density, luck.z, cover);
}

vec2 _turn_point(vec2 point, float turn) {
  float across = cos(turn);
  float along = sin(turn);
  return mat2(across, along, -along, across) * point;
}

// Slow noise that removes some plates and keeps others.
float _find_wear(vec2 center) {
  return smooth_noise(center * vec2(5.0, 11.0) + 3.0, 51.0);
}

// Sphere diameter in micrometers. The curve gives much cyan and orange, and little green.
float _find_diameter(float place) {
  float diameter = 0.195 + 0.012 * smoothstep(0.10, 0.22, place) + 0.008 * place;
  diameter += 0.034 * smoothstep(0.52, 0.66, place);
  return diameter + 0.012 * smoothstep(0.66, 0.95, place);
}

vec3 _paint_field(vec2 slab, float across, float near_vein) {
  const vec3 DEEP = vec3(0.200, 0.420, 0.920);
  const vec3 SKY = vec3(0.430, 0.640, 0.905);
  const vec3 LILAC = vec3(0.510, 0.510, 0.780);
  const vec3 ROSE = vec3(0.770, 0.560, 0.760);
  const vec3 TEAL = vec3(0.330, 0.690, 0.850);
  float drift = layered_noise(slab * 1.9 + 0.7, 60.0, 3);
  float swell = layered_noise(slab * 3.1 + 5.0, 64.0, 3);
  vec3 color = mix(DEEP, SKY, smoothstep(-0.30, 0.40, drift + across * 0.60));
  color = mix(color, LILAC, 0.80 * near_vein);
  color = mix(color, TEAL, 0.70 * smoothstep(0.02, 0.40, swell) * smoothstep(-0.02, 0.10, across));
  vec2 bloom = slab - vec2(-0.255, 0.115);
  color = mix(color, ROSE, 0.90 * exp(-70.0 * dot(bloom, bloom)));
  return mix(color, ROSE, 0.45 * smoothstep(0.12, 0.45, -swell) * near_vein);
}

void main() {
  vec2 slab = (gl_FragCoord.xy - 0.5 * u_size) / u_side;
  vec2 axis = vec2(cos(VEIN_TURN), sin(VEIN_TURN));
  float along = dot(slab, axis);
  float bend = 0.040 * smooth_noise(vec2(along * 2.6, 2.0), 40.0) + 0.018 * smooth_noise(vec2(along * 7.0, 5.0), 43.0);
  float across = dot(slab, vec2(-axis.y, axis.x)) - bend;

  // The crystal grows along the vein, in blocks. Each block is straight and has its own direction.
  vec2 flow = vec2(along, across + 0.005 * layered_noise(slab * 12.0, 21.0, 4));
  vec2 fray = 0.030 * vec2(smooth_noise(flow * vec2(9.0, 200.0), 44.0), smooth_noise(slab * 9.0, 24.0));
  Plate block = _carve_plates(flow + fray, vec2(4.6, 11.0), 5.0, 0.0);
  flow = block.center + _turn_point(flow - block.center, 1.5 * block.tilt.x);

  // Threads: the fine parallel lines in each plate. They end at different lengths.
  float thread = 0.6 * smooth_noise(flow * vec2(7.0, 480.0), 30.0) + 0.4 * smooth_noise(flow * vec2(12.0, 210.0), 31.0);
  float grit = layered_noise(slab * 230.0, 33.0, 2);
  vec2 frayed = flow + vec2(0.030 * thread, 0.0012 * grit);

  const vec2 LARGE = vec2(5.5, 21.0);
  const vec2 SMALL = vec2(15.0, 58.0);
  const vec2 CHIP = vec2(40.0, 130.0);
  const vec2 FLECK = vec2(150.0, 330.0);
  Plate large = _carve_plates(frayed, LARGE, 1.0, 0.45);
  Plate small = _carve_plates(frayed, SMALL, 2.0, 0.60);
  Plate chip = _carve_plates(mix(flow, frayed, 0.4), CHIP, 3.0, 0.70);
  Plate fleck = _carve_plates(flow, FLECK, 4.0, 0.30);

  // The center of a plate, not the texel, sets if the plate is in the vein. This gives sharp borders.
  float half_width = 0.070 + 0.055 * smoothstep(-0.55, 0.50, along);
  float chip_reach = abs(chip.center.y) / half_width;
  float fleck_reach = abs(fleck.center.y) / half_width;
  bool has_large = abs(large.center.y) < 0.85 * half_width && large.luck > 0.62 - 0.60 * _find_wear(large.center);
  bool has_small = abs(small.center.y) < 1.05 * half_width && small.luck > 0.70 + 0.45 * _find_wear(small.center);
  bool has_chip = chip_reach < 2.4 && chip.luck > 0.84 + 0.05 * chip_reach;
  bool has_fleck = fleck_reach < 1.2 && fleck.luck > 0.86 + 0.20 * _find_wear(fleck.center * 3.0);

  Plate plate = large;
  plate.cover *= float(has_large);
  if (has_fleck) plate = fleck;
  if (has_small) plate = small;
  if (has_chip) plate = chip;

  // The lens cannot show threads out of focus.
  float defocus = smoothstep(0.0, 0.34, abs(across + 0.012) - 0.045);
  float etch = mix(smoothstep(-0.42, -0.02, thread + 0.45 * grit), 0.8, smoothstep(0.0, 0.08, defocus));

  // Each plate is rough, as crumpled foil. The small facets turn the lattice and change the diameter.
  float silk = smooth_noise(flow * vec2(16.0, 120.0) + 9.0, 45.0);
  float crumple = layered_noise(flow * vec2(70.0, 170.0), 46.0, 3);
  float region = smooth_noise(plate.center * vec2(3.4, 7.0) + 1.3, 50.0);
  float diameter = _find_diameter(0.48 + 0.85 * region + 0.55 * (plate.luck - 0.75));
  diameter += 0.0045 * silk + 0.0025 * thread + 0.0130 * crumple;
  vec2 tilt = plate.tilt + vec2(0.05 * thread + 0.30 * crumple, 0.05 * grit);
  float bare = smoothstep(-0.46, -0.16, crumple + 0.30 * thread + 0.25 * silk);
  float fire = plate.cover * bare * mix(0.35, 1.0, etch) * (0.84 + 0.32 * silk + 0.50 * crumple);

  // Rock between the plates.
  const vec3 ROCK = vec3(0.390, 0.345, 0.560);
  const vec3 MAUVE = vec3(0.500, 0.430, 0.640);
  const vec3 ASH = vec3(0.600, 0.610, 0.760);
  float dust = layered_noise(slab * 9.0, 35.0, 6);
  float fiber = layered_noise(flow * vec2(20.0, 110.0), 36.0, 4);
  vec3 rock = mix(ROCK, MAUVE, smoothstep(-0.30, 0.30, dust + 0.6 * fiber + 0.3 * grit));
  rock = mix(rock, ASH, 0.8 * smoothstep(0.10, 0.42, dust + 0.30 * thread * fiber + 0.35 * grit));

  float gap = abs(across) - half_width;
  float near_vein = exp(-max(gap, 0.0) * 9.0);
  float is_rock = 1.0 - smoothstep(-0.030, 0.030, gap + 0.05 * dust);
  vec3 field = _paint_field(slab, across, near_vein);
  o_body = vec4(decode_srgb(mix(field, rock, is_rock)), defocus);
  o_lattice = vec4(tilt, diameter, fire);
}
