/**
 * ParticleVortexSystem.ts
 * High-performance GPU-accelerated vortex force fields and spell VFX particle presets.
 */

import { Vector3 } from '../../../core/math/Vector3';

export interface VortexFieldConfig {
  id: string;
  center: Vector3;
  axis: Vector3;
  radius: number;
  angularVelocity: number;
  inwardPull: number;
  axialVelocity: number;
  decayRate: number;
}

export interface ParticleVortexPreset {
  name: string;
  element: 'Void' | 'Frost' | 'Fire' | 'Arcane';
  particleCount: number;
  lifetime: number;
  angularVelocity: number;
  inwardPull: number;
  colorHex: string;
}

export class ParticleVortexSystem {
  private activeFields: Map<string, VortexFieldConfig> = new Map();

  public registerVortex(config: VortexFieldConfig): void {
    this.activeFields.set(config.id, { ...config });
  }

  public removeVortex(id: string): boolean {
    return this.activeFields.delete(id);
  }

  public getVortexCount(): number {
    return this.activeFields.size;
  }

  public computeForce(position: Vector3): Vector3 {
    const netForce = new Vector3(0, 0, 0);

    for (const field of this.activeFields.values()) {
      const delta = position.clone().subtract(field.center);
      const distance = delta.length();

      if (distance > field.radius || distance < 0.001) {
        continue;
      }

      const falloff = 1.0 - distance / field.radius;

      // 1. Inward centripetal force
      const inwardDirection = delta.clone().normalize().scale(-field.inwardPull * falloff);
      netForce.add(inwardDirection);

      // 2. Tangential rotational velocity (Cross product with vortex axis)
      const tangent = field.axis.clone().cross(delta).normalize().scale(field.angularVelocity * falloff);
      netForce.add(tangent);

      // 3. Axial velocity along the vortex spine
      const axialForce = field.axis.clone().normalize().scale(field.axialVelocity * falloff);
      netForce.add(axialForce);
    }

    return netForce;
  }

  public static readonly PRESETS: Record<string, ParticleVortexPreset> = {
    VOID_SINGULARITY: {
      name: 'Void Singularity',
      element: 'Void',
      particleCount: 5000,
      lifetime: 3.5,
      angularVelocity: 12.0,
      inwardPull: 25.0,
      colorHex: '#4a0e78',
    },
    BLIZZARD_VORTEX: {
      name: 'Blizzard Vortex',
      element: 'Frost',
      particleCount: 3500,
      lifetime: 4.0,
      angularVelocity: 8.5,
      inwardPull: 10.0,
      colorHex: '#70c5ff',
    },
    SOLAR_FLARE: {
      name: 'Solar Flare Spiral',
      element: 'Fire',
      particleCount: 4000,
      lifetime: 2.8,
      angularVelocity: 15.0,
      inwardPull: -15.0, // Outward explosion
      colorHex: '#ff6600',
    },
    ARCANE_SHOCKWAVE: {
      name: 'Arcane Shockwave Ring',
      element: 'Arcane',
      particleCount: 3000,
      lifetime: 2.0,
      angularVelocity: 6.0,
      inwardPull: -30.0,
      colorHex: '#e056fd',
    },
  };
}
