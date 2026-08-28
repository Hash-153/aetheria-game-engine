/**
 * CrystalCavernGenerator.ts & CrystalResonancePhysics.ts
 * Procedural Crystal Caverns, Resonant Quartz Spires, and Harmonic Sonic Shatter Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface CrystalSpire {
  position: Vector2;
  height: number;
  colorType: 'AMETHYST' | 'RUBY' | 'EMERALD' | 'SAPPHIRE';
  resonantFrequencyHz: number;
  isShattered: boolean;
}

export class CrystalCavernGenerator {
  public static generateCavern(radius: number = 50.0): {
    spires: CrystalSpire[];
    props: RoomProp[];
  } {
    const spires: CrystalSpire[] = [];
    const props: RoomProp[] = [];

    const colors: Array<CrystalSpire['colorType']> = ['AMETHYST', 'RUBY', 'EMERALD', 'SAPPHIRE'];

    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 6) {
      const dist = radius * (0.4 + Math.random() * 0.5);
      const pos = new Vector2(Math.cos(angle) * dist, Math.sin(angle) * dist);
      const colorType = colors[Math.floor(Math.random() * colors.length)];

      spires.push({
        position: pos,
        height: 15.0 + Math.random() * 10.0,
        colorType,
        resonantFrequencyHz: 440 + Math.random() * 440,
        isShattered: false
      });

      props.push({ type: 'prop_crystal_geode_cluster', position: pos.clone(), rotation: angle });
    }

    return { spires, props };
  }
}

export class CrystalResonancePhysics {
  /** Evaluates if a sonic spell frequency matches a crystal's resonant frequency within threshold to trigger explosive shattering */
  public static testResonanceShatter(
    appliedFrequencyHz: number,
    crystal: CrystalSpire,
    toleranceHz: number = 10.0
  ): { shattered: boolean; shrapnelDamage: number; radius: number } {
    if (crystal.isShattered) {
      return { shattered: false, shrapnelDamage: 0, radius: 0 };
    }

    if (Math.abs(appliedFrequencyHz - crystal.resonantFrequencyHz) <= toleranceHz) {
      crystal.isShattered = true;
      return {
        shattered: true,
        shrapnelDamage: 180,
        radius: 35.0
      };
    }

    return { shattered: false, shrapnelDamage: 0, radius: 0 };
  }
}
