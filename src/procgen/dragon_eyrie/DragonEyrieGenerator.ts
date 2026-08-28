/**
 * DragonEyrieGenerator.ts & DragonFlightPhysics.ts
 * Procedural Mountain Dragon Eyries, Nesting Bowls, and Wing Flap Aerodynamic Lift Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface DragonNestBowl {
  center: Vector3;
  radiusMeters: number;
  eggCount: number;
}

export class DragonEyrieGenerator {
  public static generateEyrie(altitudeMeters: number = 2500.0): {
    nests: DragonNestBowl[];
    props: RoomProp[];
  } {
    const nests: DragonNestBowl[] = [];
    const props: RoomProp[] = [];

    // Grand Broodmother Nest in the central caldera peak
    nests.push({
      center: new Vector3(0, altitudeMeters, 0),
      radiusMeters: 18.0,
      eggCount: 3
    });

    props.push({ type: 'prop_dragon_gold_hoard', position: { x: 0, y: 0 } as any, rotation: 0 });
    props.push({ type: 'prop_scorched_obsidian_roost', position: { x: 25, y: 10 } as any, rotation: 0 });

    return { nests, props };
  }
}

export class DragonFlightPhysics {
  /** Computes aerodynamic lift force from dragon wing flap: L = 0.5 * rho * v^2 * S * C_L */
  public static computeWingFlapLiftNewtons(wingSpanMeters: number, flightSpeedMps: number, flapAngleDeg: number): number {
    const airDensity = 1.1; // kg/m^3 at high altitude
    const wingAreaM2 = Math.pow(wingSpanMeters, 2) * 0.4;
    const liftCoefficient = Math.sin((flapAngleDeg * Math.PI) / 180) * 1.8;

    return 0.5 * airDensity * Math.pow(flightSpeedMps, 2) * wingAreaM2 * liftCoefficient;
  }
}
