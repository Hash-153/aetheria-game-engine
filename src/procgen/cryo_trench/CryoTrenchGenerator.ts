/**
 * CryoTrenchGenerator.ts & GlacialCreepAndIceFracturePhysics.ts
 * Procedural Glacial Ice Crevasses, Glen's Flow Law, and Griffith Fracture Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface GlacialCrevasseNode {
  position: Vector3;
  crevasseDepthMeters: number;
  icePurityFactor: number;
  hasSubzeroGeyser: boolean;
}

export class CryoTrenchGenerator {
  public static generateTrench(crevasseCount: number = 7): {
    crevasses: GlacialCrevasseNode[];
    props: RoomProp[];
  } {
    const crevasses: GlacialCrevasseNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Glacial Monolith
    props.push({ type: 'prop_cryo_titan_frozen_monolith', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < crevasseCount; i++) {
      const angle = (i / crevasseCount) * Math.PI * 2;
      const r = 24.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -55.0, Math.sin(angle) * r);

      crevasses.push({
        position: pos,
        crevasseDepthMeters: 40.0 + (i % 2) * 20.0,
        icePurityFactor: 0.95,
        hasSubzeroGeyser: i % 2 === 0
      });

      props.push({ type: 'prop_hanging_stalactite_icicle', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_frozen_mammoth_fossil', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { crevasses, props };
  }
}

export class GlacialCreepAndIceFracturePhysics {
  /** Computes Glen's Flow Law strain rate for polycrystalline glacier ice: edot = A * (tau)^n */
  public static computeGlacialCreepStrainRatePerSec(
    shearStressPa: number,
    flowRateParamA: number = 2.4e-24, // Glen's A at -10 deg C (s^-1 Pa^-3)
    glenExponentN: number = 3.0
  ): number {
    return flowRateParamA * Math.pow(Math.max(100.0, shearStressPa), glenExponentN);
  }

  /** Computes Griffith fracture stress for brittle ice crack propagation: sigma_f = sqrt((2 * E * gamma) / (pi * a)) */
  public static computeGriffithFractureStressPa(
    youngsModulusPa: number = 9.0e9, // 9 GPa for ice
    surfaceEnergyJm2: number = 0.1,  // 0.1 J/m2 for ice
    crackHalfLengthMeters: number = 0.05
  ): number {
    return Math.sqrt((2.0 * youngsModulusPa * surfaceEnergyJm2) / (Math.PI * crackHalfLengthMeters));
  }
}
