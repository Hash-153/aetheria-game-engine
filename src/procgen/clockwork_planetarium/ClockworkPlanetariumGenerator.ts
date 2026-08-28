/**
 * ClockworkPlanetariumGenerator.ts & ChronometerEscapementAndPendulumPhysics.ts
 * Procedural Clockwork Planetariums, Escapements, and Nonlinear Pendulum Oscillations.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface ClockworkGearPlatform {
  position: Vector3;
  gearRadiusMeters: number;
  rotationSpeedRpm: number;
  toothCount: number;
  isClockwise: boolean;
}

export class ClockworkPlanetariumGenerator {
  public static generatePlanetarium(gearCount: number = 6): {
    gears: ClockworkGearPlatform[];
    props: RoomProp[];
  } {
    const gears: ClockworkGearPlatform[] = [];
    const props: RoomProp[] = [];

    // Grand Central Sunfire Chronometer
    props.push({ type: 'prop_master_chronometer_core', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < gearCount; i++) {
      const angle = (i / gearCount) * Math.PI * 2;
      const r = 20.0 + (i % 2) * 12.0;
      const pos = new Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r);

      gears.push({
        position: pos,
        gearRadiusMeters: 6.0 + (i % 3) * 2.0,
        rotationSpeedRpm: (i % 2 === 0 ? 1 : -1) * (5.0 + i * 1.5),
        toothCount: 48 + i * 12,
        isClockwise: i % 2 === 0
      });

      props.push({ type: 'prop_brass_escapement_pendulum', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_jeweled_balance_wheel', position: { x: pos.x, y: pos.z + 3 } as any, rotation: 0 });
    }

    return { gears, props };
  }
}

export class ChronometerEscapementAndPendulumPhysics {
  /** Computes nonlinear pendulum period with large-angle correction: T = 2*pi*sqrt(L/g) * (1 + 1/16 * theta0^2) */
  public static computeNonlinearPendulumPeriodSec(
    lengthMeters: number = 4.0,
    amplitudeRad: number = 0.35,
    gravity: number = 9.81
  ): number {
    const t0 = 2.0 * Math.PI * Math.sqrt(lengthMeters / gravity);
    const correction = 1.0 + (1.0 / 16.0) * Math.pow(amplitudeRad, 2);
    return t0 * correction;
  }

  /** Computes deadbeat escapement impulse torque: Tau = Force_spring * Lever_arm */
  public static computeEscapementTorqueNm(springForceNewtons: number = 45.0, leverArmMeters: number = 0.08): number {
    return springForceNewtons * leverArmMeters;
  }
}
