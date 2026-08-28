/**
 * TitanColossusGenerator.ts & ColossusClimbingPhysics.ts
 * Procedural 80-Meter Titan Colossi, Climbing Grip Ledges, and Swaying Balance Physics.
 */

import { Vector3 } from '../../core/math/Vector3';

export interface ColossusGripNode {
  id: number;
  localOffset: Vector3;
  isWeakPointSigil: boolean;
  health: number;
  isVulnerable: boolean;
}

export class TitanColossusGenerator {
  public static generateColossus(heightMeters: number = 80.0): {
    gripNodes: ColossusGripNode[];
    totalHealth: number;
  } {
    const gripNodes: ColossusGripNode[] = [];

    // Left & Right Leg Ledges (Elevation 10m - 35m)
    for (let y = 10; y <= 35; y += 5) {
      gripNodes.push({ id: gripNodes.length, localOffset: new Vector3(-4, y, 0), isWeakPointSigil: false, health: 100, isVulnerable: false });
      gripNodes.push({ id: gripNodes.length, localOffset: new Vector3(4, y, 0), isWeakPointSigil: false, health: 100, isVulnerable: false });
    }

    // Spine & Torso Ledges (Elevation 40m - 65m)
    for (let y = 40; y <= 65; y += 5) {
      gripNodes.push({ id: gripNodes.length, localOffset: new Vector3(0, y, -3), isWeakPointSigil: y === 55, health: y === 55 ? 500 : 100, isVulnerable: y === 55 });
    }

    // Crown / Head Vital Sigil (Elevation 78m)
    gripNodes.push({ id: gripNodes.length, localOffset: new Vector3(0, heightMeters - 2, 0), isWeakPointSigil: true, health: 1000, isVulnerable: true });

    return { gripNodes, totalHealth: 3000 };
  }
}

export class ColossusClimbingPhysics {
  /** Computes stamina consumption while clinging to a violently shaking colossus */
  public static computeClimbingStaminaDrain(isShaking: boolean, deltaTimeSec: number): number {
    const baseDrain = 5.0; // 5 stamina/sec
    return isShaking ? baseDrain * 3.5 * deltaTimeSec : baseDrain * deltaTimeSec;
  }
}
