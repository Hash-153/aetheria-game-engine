/**
 * SoulCryptsGenerator.ts & SoulEctoplasmPhysics.ts
 * Procedural Spectral Soul Crypts, Phylactery Altars, and Non-Newtonian Ectoplasm Fluid Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface SoulLanternPillar {
  position: Vector2;
  soulEnergyCharges: number;
  lanternColor: 'SPECTRAL_GREEN' | 'ABYSSAL_BLUE' | 'VIOLET_VOID';
}

export class SoulCryptsGenerator {
  public static generateCrypt(corridorCount: number = 5): {
    pillars: SoulLanternPillar[];
    props: RoomProp[];
  } {
    const pillars: SoulLanternPillar[] = [];
    const props: RoomProp[] = [];

    // Grand Sarcophagus in the center
    props.push({ type: 'prop_lich_phylactery_sarcophagus', position: new Vector2(0, 0), rotation: 0 });

    for (let i = 0; i < corridorCount; i++) {
      const pos = new Vector2(i * 15.0 - 30.0, 10.0);
      pillars.push({
        position: pos,
        soulEnergyCharges: 100,
        lanternColor: i % 2 === 0 ? 'SPECTRAL_GREEN' : 'ABYSSAL_BLUE'
      });

      props.push({ type: 'prop_bone_chiseled_pillar', position: pos.clone(), rotation: 0 });
    }

    return { pillars, props };
  }
}

export class SoulEctoplasmPhysics {
  /** Computes non-Newtonian shear-thinning viscosity: eta = eta_0 * (1 + (lambda * gamma_dot)^2)^((n-1)/2) */
  public static computeEctoplasmViscosity(shearRateSecInv: number): number {
    const zeroShearViscosity = 15.0; // Pa*s (thick at rest)
    const infiniteShearViscosity = 0.5; // Pa*s (slippery under rapid motion)
    const timeConstant = 0.8;
    const powerIndex = 0.4; // Shear-thinning index (n < 1)

    return infiniteShearViscosity + (zeroShearViscosity - infiniteShearViscosity) * Math.pow(1 + Math.pow(timeConstant * shearRateSecInv, 2), (powerIndex - 1) / 2);
  }
}
