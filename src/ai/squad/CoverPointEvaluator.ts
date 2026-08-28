/**
 * CoverPointEvaluator.ts
 * Tactical Cover Point Analysis evaluating line of sight, bullet deflection, and threat distance.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface CoverPoint {
  position: Vector2;
  normal: Vector2; // Normal pointing outward from cover wall
  isHighCover: boolean;
  score: number;
}

export class CoverPointEvaluator {
  /** Evaluates candidate cover points relative to enemy threat position */
  public static evaluateCover(
    candidatePoints: CoverPoint[],
    threatPos: Vector2,
    agentPos: Vector2
  ): CoverPoint | null {
    let bestCover: CoverPoint | null = null;
    let highestScore = -Infinity;

    for (const cp of candidatePoints) {
      const toThreat = Vector2.subtract(threatPos, cp.position).normalize();
      const dot = cp.normal.dot(toThreat);

      // Cover wall must face away from threat to protect agent behind it
      if (dot > 0.2) continue; // Exposed

      const distToAgent = cp.position.distanceTo(agentPos);
      const distToThreat = cp.position.distanceTo(threatPos);

      // Prefer cover closer to agent, high cover, with good angle against threat
      let score = (cp.isHighCover ? 50 : 25) - distToAgent * 0.5 + Math.min(distToThreat, 300) * 0.2;
      cp.score = score;

      if (score > highestScore) {
        highestScore = score;
        bestCover = cp;
      }
    }

    return bestCover;
  }
}
