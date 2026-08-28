/**
 * ParticlePresets.ts
 * Ready-to-use particle effect configurations (Fire, Sparks, Magic, Blood, Frost, Poison).
 */

import { EmitterConfig } from './ParticleEmitter';
import { Color } from '../../core/math/Color';
import { Vector2 } from '../../core/math/Vector2';

export class ParticlePresets {
  public static fire(): Partial<EmitterConfig> {
    return {
      emissionRate: 80,
      lifeMin: 0.3,
      lifeMax: 0.8,
      speedMin: 30,
      speedMax: 90,
      angleMin: -Math.PI * 0.7,
      angleMax: -Math.PI * 0.3,
      startSizeMin: 6,
      startSizeMax: 10,
      endSizeMin: 0,
      endSizeMax: 2,
      startColor: new Color(1.0, 0.7, 0.1, 0.9),
      endColor: new Color(0.8, 0.1, 0.0, 0.0),
      gravity: new Vector2(0, -60)
    };
  }

  public static magicSparks(): Partial<EmitterConfig> {
    return {
      emissionRate: 60,
      lifeMin: 0.4,
      lifeMax: 1.0,
      speedMin: 40,
      speedMax: 140,
      angleMin: 0,
      angleMax: Math.PI * 2,
      startSizeMin: 3,
      startSizeMax: 6,
      endSizeMin: 0,
      endSizeMax: 1,
      startColor: new Color(0.4, 0.7, 1.0, 1.0),
      endColor: new Color(0.8, 0.2, 1.0, 0.0),
      gravity: new Vector2(0, 0)
    };
  }

  public static bloodSplatter(): Partial<EmitterConfig> {
    return {
      emissionRate: 0,
      lifeMin: 0.2,
      lifeMax: 0.6,
      speedMin: 80,
      speedMax: 220,
      angleMin: 0,
      angleMax: Math.PI * 2,
      startSizeMin: 4,
      startSizeMax: 7,
      endSizeMin: 1,
      endSizeMax: 3,
      startColor: new Color(0.7, 0.05, 0.05, 1.0),
      endColor: new Color(0.3, 0.0, 0.0, 0.0),
      gravity: new Vector2(0, 300)
    };
  }
}
