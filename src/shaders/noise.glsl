// Noise with an integer hash. The stone is the same on every GPU.

// PCG3D hash. Source: Jarzynski and Olano, JCGT 9(3), 2020.
uvec3 _scramble(uvec3 seed) {
  seed = seed * 1664525u + 1013904223u;
  seed.x += seed.y * seed.z;
  seed.y += seed.z * seed.x;
  seed.z += seed.x * seed.y;
  seed ^= seed >> 16u;
  seed.x += seed.y * seed.z;
  seed.y += seed.z * seed.x;
  seed.z += seed.x * seed.y;
  return seed;
}

// Three random numbers from 0 to 1 for one cell of one layer.
vec3 random_cell(vec2 cell, float layer) {
  uvec3 seed = uvec3(ivec3(cell, layer) + 32768);
  return vec3(_scramble(seed)) / 4294967295.0;
}

// Gradient noise from -1 to 1.
float smooth_noise(vec2 point, float layer) {
  vec2 cell = floor(point);
  vec2 local = point - cell;
  vec2 blend = local * local * local * (local * (local * 6.0 - 15.0) + 10.0);
  vec4 slopes = vec4(0.0);
  for (int index = 0; index < 4; index++) {
    vec2 corner = vec2(index & 1, index >> 1);
    float turn = random_cell(cell + corner, layer).x * 6.2831853;
    slopes[index] = dot(vec2(cos(turn), sin(turn)), local - corner);
  }
  vec2 rows = mix(slopes.xz, slopes.yw, blend.x);
  return 1.5 * mix(rows.x, rows.y, blend.y);
}

// A sum of noise octaves from -1 to 1.
float layered_noise(vec2 point, float layer, int octaves) {
  const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);
  float total = 0.0;
  float weight = 0.5;
  for (int octave = 0; octave < octaves; octave++) {
    total += weight * smooth_noise(point, layer + float(octave));
    point = TURN * point * 2.03;
    weight *= 0.5;
  }
  return total;
}
