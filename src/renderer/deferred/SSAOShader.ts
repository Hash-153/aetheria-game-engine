/**
 * SSAOShader.ts & DeferredLightingPipeline.ts
 * Screen Space Ambient Occlusion (SSAO) and Full Deferred Lighting Pass.
 */

import { Vector3 } from '../../core/math/Vector3';

export class SSAOShader {
  /** Generates 64 hemisphere sample vectors with cubic distribution falloff toward center */
  public static generateKernel(kernelSize: number = 64): Float32Array {
    const kernel = new Float32Array(kernelSize * 3);

    for (let i = 0; i < kernelSize; i++) {
      const sample = new Vector3(
        Math.random() * 2.0 - 1.0,
        Math.random() * 2.0 - 1.0,
        Math.random() // Hemisphere [0, 1]
      ).normalize();

      let scale = i / kernelSize;
      // Accelerating interpolation
      scale = 0.1 + (scale * scale) * (1.0 - 0.1);
      sample.scale(scale);

      kernel[i * 3] = sample.x;
      kernel[i * 3 + 1] = sample.y;
      kernel[i * 3 + 2] = sample.z;
    }

    return kernel;
  }

  public static readonly ssaoFragmentShader = `#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform sampler2D u_gPosition;
  uniform sampler2D u_gNormal;
  uniform sampler2D u_texNoise;
  uniform vec3 u_samples[64];
  uniform mat4 u_projection;
  uniform float u_radius;
  uniform float u_bias;
  out float fragColor;

  void main() {
    vec3 fragPos = texture(u_gPosition, v_uv).xyz;
    vec3 normal = normalize(texture(u_gNormal, v_uv).xyz);
    vec3 randomVec = normalize(texture(u_texNoise, v_uv * 4.0).xyz);

    vec3 tangent = normalize(randomVec - normal * dot(randomVec, normal));
    vec3 bitangent = cross(normal, tangent);
    mat3 TBN = mat3(tangent, bitangent, normal);

    float occlusion = 0.0;
    for (int i = 0; i < 64; ++i) {
      vec3 samplePos = TBN * u_samples[i];
      samplePos = fragPos + samplePos * u_radius;

      vec4 offset = vec4(samplePos, 1.0);
      offset = u_projection * offset;
      offset.xyz /= offset.w;
      offset.xyz = offset.xyz * 0.5 + 0.5;

      float sampleDepth = texture(u_gPosition, offset.xy).z;
      float rangeCheck = smoothstep(0.0, 1.0, u_radius / abs(fragPos.z - sampleDepth));
      occlusion += (sampleDepth >= samplePos.z + u_bias ? 1.0 : 0.0) * rangeCheck;
    }

    fragColor = 1.0 - (occlusion / 64.0);
  }`;
}
