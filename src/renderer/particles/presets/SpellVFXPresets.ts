/**
 * SpellVFXPresets.ts & EnvironmentalVFXPresets.ts
 * Particle Emitter Configurations for Spells, Explosions, and Ambient Weather VFX.
 */

import { ParticleConfig } from '../ParticleEmitter';
import { Color } from '../../../core/math/Color';
import { Vector3 } from '../../../core/math/Vector3';

export class SpellVFXPresets {
  public static meteorExplosion(): ParticleConfig {
    return {
      rate: 150,
      lifetime: 1.2,
      startColor: new Color(1.0, 0.6, 0.1, 1.0),
      endColor: new Color(0.2, 0.05, 0.0, 0.0),
      startSize: 8.0,
      endSize: 1.0,
      speed: 180.0,
      gravity: new Vector3(0, -90, 0)
    };
  }

  public static voidSingularityVortex(): ParticleConfig {
    return {
      rate: 80,
      lifetime: 2.0,
      startColor: new Color(0.6, 0.1, 0.9, 0.9),
      endColor: new Color(0.1, 0.0, 0.3, 0.0),
      startSize: 5.0,
      endSize: 0.5,
      speed: 60.0,
      gravity: new Vector3(0, 0, 0)
    };
  }

  public static holyRadianceRays(): ParticleConfig {
    return {
      rate: 50,
      lifetime: 1.5,
      startColor: new Color(1.0, 1.0, 0.7, 1.0),
      endColor: new Color(1.0, 0.8, 0.2, 0.0),
      startSize: 4.0,
      endSize: 0.0,
      speed: 90.0,
      gravity: new Vector3(0, 30, 0)
    };
  }
}

export class EnvironmentalVFXPresets {
  public static blizzardSnow(): ParticleConfig {
    return {
      rate: 200,
      lifetime: 3.5,
      startColor: new Color(0.9, 0.95, 1.0, 0.8),
      endColor: new Color(0.9, 0.95, 1.0, 0.0),
      startSize: 2.5,
      endSize: 2.0,
      speed: 140.0,
      gravity: new Vector3(-80, -120, 0)
    };
  }

  public static forestFireflies(): ParticleConfig {
    return {
      rate: 15,
      lifetime: 4.0,
      startColor: new Color(0.7, 1.0, 0.3, 0.9),
      endColor: new Color(0.7, 1.0, 0.3, 0.0),
      startSize: 3.0,
      endSize: 1.5,
      speed: 15.0,
      gravity: new Vector3(0, 5, 0)
    };
  }
}
