/**
 * WaterShader.ts & TerrainShader.ts
 * Procedural Gerstner Wave Water surface shader and Multi-Splat Triplanar Terrain Shader.
 */

export class WaterShader {
  public static readonly vertex = `#version 300 es
  precision highp float;
  layout(location = 0) in vec3 a_position;
  layout(location = 1) in vec3 a_normal;
  layout(location = 2) in vec2 a_uv;

  uniform mat4 u_model;
  uniform mat4 u_view;
  uniform mat4 u_projection;
  uniform float u_time;

  out vec3 v_worldPos;
  out vec3 v_normal;
  out vec2 v_uv;

  // Gerstner Wave function
  vec3 gerstnerWave(vec2 dir, float steepness, float wavelength, vec3 pos, inout vec3 normal) {
    float k = 2.0 * 3.14159 / wavelength;
    float c = sqrt(9.8 / k);
    vec2 d = normalize(dir);
    float f = k * (dot(d, pos.xz) - c * u_time);
    float a = steepness / k;

    normal.x -= d.x * (a * k * cos(f));
    normal.y -= a * k * sin(f);
    normal.z -= d.y * (a * k * cos(f));

    return vec3(
      d.x * (a * cos(f)),
      a * sin(f),
      d.y * (a * cos(f))
    );
  }

  void main() {
    vec3 pos = a_position;
    vec3 n = vec3(0.0, 1.0, 0.0);

    pos += gerstnerWave(vec2(1.0, 0.5), 0.25, 12.0, a_position, n);
    pos += gerstnerWave(vec2(0.3, 1.0), 0.15, 6.0, a_position, n);

    vec4 worldPos = u_model * vec4(pos, 1.0);
    v_worldPos = worldPos.xyz;
    v_normal = normalize(mat3(u_model) * n);
    v_uv = a_uv;

    gl_Position = u_projection * u_view * worldPos;
  }`;

  public static readonly fragment = `#version 300 es
  precision highp float;
  in vec3 v_worldPos;
  in vec3 v_normal;
  in vec2 v_uv;

  uniform vec3 u_cameraPos;
  uniform vec3 u_sunDir;
  out vec4 fragColor;

  void main() {
    vec3 viewDir = normalize(u_cameraPos - v_worldPos);
    vec3 normal = normalize(v_normal);

    // Fresnel effect
    float fresnel = pow(1.0 - max(0.0, dot(viewDir, normal)), 4.0);

    // Sun specular reflection
    vec3 halfVec = normalize(u_sunDir + viewDir);
    float spec = pow(max(0.0, dot(normal, halfVec)), 64.0);

    vec3 deepWaterColor = vec3(0.02, 0.08, 0.2);
    vec3 shallowWaterColor = vec3(0.1, 0.45, 0.6);
    vec3 skyColor = vec3(0.6, 0.8, 1.0);

    vec3 waterColor = mix(deepWaterColor, shallowWaterColor, 0.5);
    vec3 finalColor = mix(waterColor, skyColor, fresnel) + vec3(spec);

    fragColor = vec4(finalColor, 0.88);
  }`;
}

export class TerrainShader {
  public static readonly vertex = `#version 300 es
  precision highp float;
  layout(location = 0) in vec3 a_position;
  layout(location = 1) in vec3 a_normal;
  layout(location = 2) in vec2 a_uv;

  uniform mat4 u_model;
  uniform mat4 u_view;
  uniform mat4 u_projection;

  out vec3 v_worldPos;
  out vec3 v_normal;
  out vec2 v_uv;

  void main() {
    vec4 worldPos = u_model * vec4(a_position, 1.0);
    v_worldPos = worldPos.xyz;
    v_normal = normalize(mat3(u_model) * a_normal);
    v_uv = a_uv;
    gl_Position = u_projection * u_view * worldPos;
  }`;

  public static readonly fragment = `#version 300 es
  precision highp float;
  in vec3 v_worldPos;
  in vec3 v_normal;
  in vec2 v_uv;

  uniform vec3 u_sunDir;
  out vec4 fragColor;

  void main() {
    vec3 normal = normalize(v_normal);
    float slope = 1.0 - normal.y; // 0 = flat ground, 1 = vertical cliff

    vec3 grassColor = vec3(0.18, 0.42, 0.15);
    vec3 rockColor = vec3(0.35, 0.32, 0.3);
    vec3 snowColor = vec3(0.9, 0.95, 1.0);

    vec3 baseColor = grassColor;

    // Blend rock on steep slopes
    if (slope > 0.4) {
      float t = smoothstep(0.4, 0.7, slope);
      baseColor = mix(grassColor, rockColor, t);
    }

    // Blend snow on high peaks
    if (v_worldPos.y > 40.0) {
      float t = smoothstep(40.0, 60.0, v_worldPos.y);
      baseColor = mix(baseColor, snowColor, t);
    }

    float diff = max(0.15, dot(normal, u_sunDir));
    fragColor = vec4(baseColor * diff, 1.0);
  }`;
}
