/**
 * InsectoidHiveGenerator.ts & ChitinFluidViscosityAndAcidPhysics.ts
 * Procedural Honeycomb Hive Caverns, Non-Newtonian Acid Viscosity, and Chitin Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface HoneycombChamberNode {
  position: Vector3;
  chamberRadiusMeters: number;
  eggSacCount: number;
  hasAcidPool: boolean;
}

export class InsectoidHiveGenerator {
  public static generateHive(chamberCount: number = 7): {
    chambers: HoneycombChamberNode[];
    props: RoomProp[];
  } {
    const chambers: HoneycombChamberNode[] = [];
    const props: RoomProp[] = [];

    // Grand Queen Brood Chamber in center
    props.push({ type: 'prop_hive_queen_brood_throne', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < chamberCount; i++) {
      const angle = (i / chamberCount) * Math.PI * 2;
      const r = 25.0 + (i % 2) * 15.0;
      const pos = new Vector3(Math.cos(angle) * r, -80.0 + (i % 3) * 10.0, Math.sin(angle) * r);

      chambers.push({
        position: pos,
        chamberRadiusMeters: 8.0,
        eggSacCount: 12 + (i % 4) * 5,
        hasAcidPool: i % 2 === 0
      });

      props.push({ type: 'prop_chitin_honeycomb_cell', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_acidic_secretion_pool', position: { x: pos.x, y: pos.z + 4 } as any, rotation: 0 });
    }

    return { chambers, props };
  }
}

export class ChitinFluidViscosityAndAcidPhysics {
  /** Computes non-Newtonian shear stress for power-law insect acid: tau = K * (gamma_dot)^n */
  public static computeAcidShearStressPa(
    shearRatePerSec: number,
    flowConsistencyIndexK: number = 4.5,
    flowBehaviorIndexN: number = 0.65 // Pseudoplastic shear-thinning
  ): number {
    return flowConsistencyIndexK * Math.pow(Math.max(0.01, shearRatePerSec), flowBehaviorIndexN);
  }

  /** Computes acid armor corrosion rate: dM/dt = -k * Area * (Concentration)^1.5 */
  public static computeArmorCorrosionRateGramsPerSec(
    contactAreaCm2: number,
    acidMolarity: number = 6.0,
    reactionConstantK: number = 0.008
  ): number {
    return reactionConstantK * contactAreaCm2 * Math.pow(acidMolarity, 1.5);
  }
}
