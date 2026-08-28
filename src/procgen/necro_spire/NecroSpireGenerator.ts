/**
 * NecroSpireGenerator.ts & GargoylePerchAerodynamicsPhysics.ts
 * Procedural Gothic Bone Spires, Gargoyle Perches, and Aerodynamic Dive Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface SpireSpiralFloor {
  floorIndex: number;
  elevationMeters: number;
  radiusMeters: number;
  gargoylePerches: Vector3[];
}

export class NecroSpireGenerator {
  public static generateSpire(floorCount: number = 8, floorHeightMeters: number = 25.0): {
    floors: SpireSpiralFloor[];
    props: RoomProp[];
  } {
    const floors: SpireSpiralFloor[] = [];
    const props: RoomProp[] = [];

    // Grand Lich Summoning Circle on Roof
    props.push({ type: 'prop_lich_summoning_altar', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let f = 1; f <= floorCount; f++) {
      const elevation = f * floorHeightMeters;
      const radius = Math.max(12.0, 35.0 - f * 2.5); // Tapering spire

      const perches: Vector3[] = [
        new Vector3(radius, elevation, 0),
        new Vector3(-radius, elevation, 0),
        new Vector3(0, elevation, radius),
        new Vector3(0, elevation, -radius)
      ];

      floors.push({ floorIndex: f, elevationMeters: elevation, radiusMeters: radius, gargoylePerches: perches });
      props.push({ type: 'prop_gothic_bone_gargoyle', position: { x: radius, y: 0 } as any, rotation: f });
    }

    return { floors, props };
  }
}

export class GargoylePerchAerodynamicsPhysics {
  /** Computes aerodynamic drag force during high-speed gargoyle dive: F_drag = 0.5 * Cd * rho * A * v^2 */
  public static computeGargoyleDiveDragNewtons(
    diveVelocityMps: number,
    frontalAreaM2: number = 1.8,
    dragCoefficientCd: number = 0.45,
    airDensityKgM3: number = 1.225
  ): number {
    return 0.5 * dragCoefficientCd * airDensityKgM3 * frontalAreaM2 * Math.pow(diveVelocityMps, 2);
  }
}
