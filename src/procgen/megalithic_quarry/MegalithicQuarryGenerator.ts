/**
 * MegalithicQuarryGenerator.ts & QuarryCraneAndRollingFrictionPhysics.ts
 * Procedural Granite Quarries, Sledge Roller Tracks, and Pulley Mechanical Advantage Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface QuarryTerraceStep {
  terraceIndex: number;
  elevationMeters: number;
  quarryFaceWidthMeters: number;
  graniteBlockMassTons: number;
}

export class MegalithicQuarryGenerator {
  public static generateQuarry(stepCount: number = 6): {
    terraces: QuarryTerraceStep[];
    props: RoomProp[];
  } {
    const terraces: QuarryTerraceStep[] = [];
    const props: RoomProp[] = [];

    // Grand Master Derrick Crane at quarry top
    props.push({ type: 'prop_master_derrick_crane', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 1; i <= stepCount; i++) {
      const elevation = -i * 12.0;
      const width = 30.0 + i * 8.0;

      terraces.push({
        terraceIndex: i,
        elevationMeters: elevation,
        quarryFaceWidthMeters: width,
        graniteBlockMassTons: 20.0 + (i % 3) * 15.0
      });

      props.push({ type: 'prop_wooden_sledge_roller_track', position: { x: width * 0.5, y: 0 } as any, rotation: 0 });
      props.push({ type: 'prop_quarried_granite_block', position: { x: -width * 0.4, y: 0 } as any, rotation: i });
    }

    return { terraces, props };
  }
}

export class QuarryCraneAndRollingFrictionPhysics {
  /** Computes pulling force required to move heavy block on wooden rollers: F_pull = mu_r * (N / R_roller) */
  public static computeRollingResistanceNewtons(
    blockMassKg: number,
    rollerRadiusMeters: number = 0.15,
    rollingCoeffMuR: number = 0.005
  ): number {
    const normalForceN = blockMassKg * 9.81;
    return (rollingCoeffMuR * normalForceN) / rollerRadiusMeters;
  }

  /** Computes crane pulley system mechanical advantage: Effort = Load / (2^n) */
  public static computePulleyEffortNewtons(loadNewtons: number, movablePulleyCount: number = 3): number {
    const mechanicalAdvantage = Math.pow(2, movablePulleyCount);
    return loadNewtons / mechanicalAdvantage;
  }
}
