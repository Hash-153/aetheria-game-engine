/**
 * ShaderSource.ts
 * GLSL 3.00 ES Shader sources for 2D Sprite Batching, 3D Lit Shading, Particles, and Post-Processing.
 */

export const SpriteBatchShaderSource = {
  vertex: `#version 300 es
    layout(location = 0) in vec2 a_position;
    layout(location = 1) in vec2 a_texCoord;
    layout(location = 2) in vec4 a_color;

    uniform mat3 u_projection;

    out vec2 v_texCoord;
    out vec4 v_color;

    void main() {
      vec3 pos = u_projection * vec3(a_position, 1.0);
      gl_Position = vec4(pos.xy, 0.0, 1.0);
      v_texCoord = a_texCoord;
      v_color = a_color;
    }
  `,
  fragment: `#version 300 es
    precision mediump float;

    in vec2 v_texCoord;
    in vec4 v_color;

    uniform sampler2D u_texture;

    out vec4 fragColor;

    void main() {
      vec4 texColor = texture(u_texture, v_texCoord);
      fragColor = texColor * v_color;
    }
  `
};

export const Standard3DShaderSource = {
  vertex: `#version 300 es
    layout(location = 0) in vec3 a_position;
    layout(location = 1) in vec3 a_normal;
    layout(location = 2) in vec2 a_uv;

    uniform mat4 u_model;
    uniform mat4 u_view;
    uniform mat4 u_projection;
    uniform mat3 u_normalMatrix;

    out vec3 v_worldPos;
    out vec3 v_normal;
    out vec2 v_uv;

    void main() {
      vec4 worldPos = u_model * vec4(a_position, 1.0);
      v_worldPos = worldPos.xyz;
      v_normal = normalize(u_normalMatrix * a_normal);
      v_uv = a_uv;
      gl_Position = u_projection * u_view * worldPos;
    }
  `,
  fragment: `#version 300 es
    precision mediump float;

    in vec3 v_worldPos;
    in vec3 v_normal;
    in vec2 v_uv;

    uniform vec3 u_cameraPos;
    uniform vec3 u_lightDir;
    uniform vec3 u_lightColor;
    uniform vec3 u_ambientColor;
    uniform vec4 u_baseColor;

    out vec4 fragColor;

    void main() {
      vec3 N = normalize(v_normal);
      vec3 L = normalize(-u_lightDir);
      vec3 V = normalize(u_cameraPos - v_worldPos);
      vec3 H = normalize(L + V);

      // Diffuse Lambert
      float diff = max(dot(N, L), 0.0);
      vec3 diffuse = diff * u_lightColor;

      // Specular Blinn-Phong
      float spec = pow(max(dot(N, H), 0.0), 32.0);
      vec3 specular = spec * u_lightColor * 0.5;

      vec3 finalColor = (u_ambientColor + diffuse) * u_baseColor.rgb + specular;
      fragColor = vec4(finalColor, u_baseColor.a);
    }
  `
};
