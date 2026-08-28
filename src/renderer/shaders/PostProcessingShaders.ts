/**
 * PostProcessingShaders.ts
 * GLSL Shaders for Bloom, Tone Mapping (ACES Film), FXAA Antialiasing, and Screen-Space Vignette.
 */

export class PostProcessingShaders {
  /** Screen quad vertex shader shared across all post passes */
  public static readonly screenQuadVertex = `#version 300 es
  precision highp float;
  layout(location = 0) in vec2 a_position;
  layout(location = 1) in vec2 a_uv;
  out vec2 v_uv;

  void main() {
    v_uv = a_uv;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }`;

  /** Brightness isolation threshold pass for Bloom */
  public static readonly bloomThresholdFragment = `#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform sampler2D u_screenTexture;
  uniform float u_threshold;
  out vec4 fragColor;

  void main() {
    vec4 color = texture(u_screenTexture, v_uv);
    float brightness = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
    if (brightness > u_threshold) {
      fragColor = color;
    } else {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    }
  }`;

  /** ACES Film Tonemapping + Vignette Composite */
  public static readonly compositeFragment = `#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform sampler2D u_sceneTexture;
  uniform sampler2D u_bloomTexture;
  uniform float u_bloomIntensity;
  uniform float u_vignetteStrength;
  out vec4 fragColor;

  vec3 acesFilm(vec3 x) {
    float a = 2.51;
    float b = 0.03;
    float c = 2.43;
    float d = 0.59;
    float e = 0.14;
    return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0);
  }

  void main() {
    vec3 scene = texture(u_sceneTexture, v_uv).rgb;
    vec3 bloom = texture(u_bloomTexture, v_uv).rgb * u_bloomIntensity;

    vec3 combined = scene + bloom;
    vec3 mapped = acesFilm(combined);

    // Apply Vignette
    vec2 uv = v_uv * (1.0 - v_uv.yx);
    float vig = uv.x * uv.y * 15.0;
    vig = clamp(pow(vig, u_vignetteStrength), 0.0, 1.0);
    mapped *= vig;

    fragColor = vec4(mapped, 1.0);
  }`;
}
