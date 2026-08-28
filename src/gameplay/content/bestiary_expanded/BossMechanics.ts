/**
 * BossMechanics.ts
 * Multi-phase scripting, bullet-hell spiral trajectories, and enrage timers for Epic Boss Encounters.
 */

import { Vector2 } from '../../../core/math/Vector2';

export interface BossPhasePattern {
  phaseNumber: number;
  healthThresholdPct: number; // e.g. 0.5 for 50% HP
  name: string;
  projectileCount: number;
  projectileSpeed: number;
  fireRate: number; // Shots per second
  onEnterPhase?: () => void;
}

export class BossMechanics {
  /** Computes spiral bullet hell projectile velocity vectors */
  public static computeSpiralBulletPattern(
    center: Vector2,
    bulletIndex: number,
    totalBullets: number,
    baseAngle: number,
    speed: number
  ): Vector2 {
    const angleStep = (2 * Math.PI) / totalBullets;
    const currentAngle = baseAngle + bulletIndex * angleStep;

    return new Vector2(
      Math.cos(currentAngle) * speed,
      Math.sin(currentAngle) * speed
    );
  }

  /** Calculates Archimedean spiral bullet offsets */
  public static computeArchimedeanSpiral(
    turns: number,
    pointIndex: number,
    totalPoints: number,
    maxRadius: number
  ): Vector2 {
    const t = pointIndex / totalPoints;
    const angle = t * turns * 2 * Math.PI;
    const r = t * maxRadius;

    return new Vector2(
      r * Math.cos(angle),
      r * Math.sin(angle)
    );
  }
}
