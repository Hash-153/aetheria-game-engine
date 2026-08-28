/**
 * MirageDesertGenerator.ts & GranularFlowAndSandAngleOfReposePhysics.ts
 * Procedural Mirage Desert Dunes, Mohr-Coulomb Sand Friction, and Quicksand Liquefaction Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface BarchanDuneNode {
  position: Vector3;
  duneCrestHeightMeters: number;
  duneSlipFaceAngleDeg: number;
  hasQuicksandSinkhole: boolean;
}

export class MirageDesertGenerator {
  public static generateDesert(duneCount: number = 8): {
    dunes: BarchanDuneNode[];
    props: RoomProp[];
  } {
    const dunes: BarchanDuneNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Sun-Mirage Obelisk
    props.push({ type: 'prop_sun_mirage_obelisk', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < duneCount; i++) {
      const angle = (i / duneCount) * Math.PI * 2;
      const r = 25.0 + (i % 3) * 12.0;
      const pos = new Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r);

      dunes.push({
        position: pos,
        duneCrestHeightMeters: 12.0 + (i % 3) * 4.0,
        duneSlipFaceAngleDeg: 34.0, // Typical sand angle of repose (34 deg)
        hasQuicksandSinkhole: i % 2 === 0
      });

      props.push({ type: 'prop_shifting_barchan_dune', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_petrified_sandstone_arch', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { dunes, props };
  }
}

export class GranularFlowAndSandAngleOfReposePhysics {
  /** Computes Mohr-Coulomb shear strength of dry silica sand: tau = c + sigma_n * tan(phi) */
  public static computeMohrCoulombShearStrengthPa(
    normalStressPa: number,
    frictionAngleDeg: number = 34.0,
    cohesionPa: number = 0.0 // Dry sand has zero cohesion
  ): number {
    const phiRad = (frictionAngleDeg * Math.PI) / 180.0;
    return cohesionPa + normalStressPa * Math.tan(phiRad);
  }

  /** Computes quicksand liquefaction critical hydraulic gradient: i_crit = (G_s - 1) / (1 + e) */
  public static computeQuicksandCriticalGradient(
    specificGravityGs: number = 2.65, // Quartz sand
    voidRatioE: number = 0.65
  ): number {
    return (specificGravityGs - 1.0) / (1.0 + voidRatioE);
  }
}
