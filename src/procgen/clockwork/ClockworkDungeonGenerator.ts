/**
 * ClockworkDungeonGenerator.ts & GearPhysicsMechanics.ts
 * Procedural Clockwork Dungeons, Rotating Gear Platforms, and Intermeshed Gear Train Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface RotatingGearPlatform {
  position: Vector2;
  radius: number;
  teethCount: number;
  angularVelocityRadPerSec: number;
  currentAngle: number;
}

export class ClockworkDungeonGenerator {
  public static generateClockworkRoom(width: number = 20, height: number = 20): {
    gears: RotatingGearPlatform[];
    props: RoomProp[];
  } {
    const gears: RotatingGearPlatform[] = [];
    const props: RoomProp[] = [];

    // Center driving master gear
    gears.push({
      position: new Vector2(width * 0.5, height * 0.5),
      radius: 12.0,
      teethCount: 24,
      angularVelocityRadPerSec: 0.5,
      currentAngle: 0
    });

    // 4 Intermeshed satellite gears
    const offsets = [
      new Vector2(18, 0),
      new Vector2(-18, 0),
      new Vector2(0, 18),
      new Vector2(0, -18)
    ];

    for (const off of offsets) {
      const pos = new Vector2(width * 0.5 + off.x, height * 0.5 + off.y);
      gears.push({
        position: pos,
        radius: 6.0,
        teethCount: 12,
        angularVelocityRadPerSec: -1.0, // Double speed in reverse direction
        currentAngle: 0
      });
      props.push({ type: 'prop_brass_steam_pipe', position: pos.clone(), rotation: 0 });
    }

    return { gears, props };
  }
}

export class GearPhysicsMechanics {
  /** Computes the driven gear's angular velocity given driving gear speed and teeth ratios */
  public static computeDrivenSpeed(drivingTeeth: number, drivenTeeth: number, drivingAngularVel: number): number {
    if (drivenTeeth === 0) return 0;
    // Speed ratio is inverse of teeth ratio, opposite rotation direction
    return -drivingAngularVel * (drivingTeeth / drivenTeeth);
  }
}
