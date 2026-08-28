/**
 * NavalVesselGenerator.ts & NavalCombatMechanics.ts
 * Procedural Wooden Ship Hull Generator and Broadside Cannon Ball Trajectory Physics.
 */

import { Vector3 } from '../../core/math/Vector3';

export enum ShipClass {
  SLOOP,
  CARAVEL,
  FRIGATE,
  GALLEON,
  MAN_O_WAR
}

export interface ShipDeckBlueprint {
  shipClass: ShipClass;
  length: number;
  width: number;
  mastCount: number;
  cannonCountPerSide: number;
  hullHealth: number;
}

export class NavalVesselGenerator {
  public static getBlueprint(shipClass: ShipClass): ShipDeckBlueprint {
    switch (shipClass) {
      case ShipClass.SLOOP:
        return { shipClass, length: 18.0, width: 6.0, mastCount: 1, cannonCountPerSide: 2, hullHealth: 500 };
      case ShipClass.FRIGATE:
        return { shipClass, length: 36.0, width: 10.0, mastCount: 3, cannonCountPerSide: 8, hullHealth: 1600 };
      case ShipClass.GALLEON:
        return { shipClass, length: 50.0, width: 14.0, mastCount: 4, cannonCountPerSide: 16, hullHealth: 3200 };
      default:
        return { shipClass: ShipClass.CARAVEL, length: 24.0, width: 8.0, mastCount: 2, cannonCountPerSide: 4, hullHealth: 900 };
    }
  }
}

export interface Cannonball {
  position: Vector3;
  velocity: Vector3;
  damage: number;
  isAlive: boolean;
}

export class NavalCombatMechanics {
  public static fireBroadside(
    shipPos: Vector3,
    shipRight: Vector3,
    cannonCount: number,
    side: 'PORT' | 'STARBOARD',
    muzzleSpeed: number = 80.0
  ): Cannonball[] {
    const balls: Cannonball[] = [];
    const dir = side === 'STARBOARD' ? shipRight.clone().normalize() : shipRight.clone().negate().normalize();
    // Add small elevation upward
    dir.y += 0.15;
    dir.normalize();

    for (let i = 0; i < cannonCount; i++) {
      balls.push({
        position: shipPos.clone().addScaledVector(shipRight, (i - cannonCount * 0.5) * 2.0),
        velocity: dir.clone().scale(muzzleSpeed + (Math.random() - 0.5) * 5.0),
        damage: 120,
        isAlive: true
      });
    }

    return balls;
  }
}
