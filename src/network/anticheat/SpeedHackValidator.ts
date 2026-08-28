/**
 * SpeedHackValidator.ts & CombatValidator.ts
 * Server-Authoritative Anti-Cheat validation for movement speed and combat integrity.
 */

import { Vector2 } from '../../core/math/Vector2';

export class SpeedHackValidator {
  public maxAllowedSpeed: number = 350.0; // Units per second
  public lastPositions = new Map<string, { pos: Vector2; time: number }>();

  public validateMovement(playerId: string, newPos: Vector2, timestamp: number): { valid: boolean; correctedPos?: Vector2 } {
    const last = this.lastPositions.get(playerId);
    if (!last) {
      this.lastPositions.set(playerId, { pos: newPos.clone(), time: timestamp });
      return { valid: true };
    }

    const dt = Math.max(0.001, (timestamp - last.time) / 1000);
    const dist = last.pos.distanceTo(newPos);
    const speed = dist / dt;

    if (speed > this.maxAllowedSpeed * 1.3) {
      // Speed hack or teleport violation detected: rubberband player
      return { valid: false, correctedPos: last.pos.clone() };
    }

    this.lastPositions.set(playerId, { pos: newPos.clone(), time: timestamp });
    return { valid: true };
  }
}

export class CombatValidator {
  public static validateHit(
    attackerPos: Vector2,
    targetPos: Vector2,
    attackRange: number,
    isTargetInvulnerable: boolean
  ): boolean {
    if (isTargetInvulnerable) return false;

    const dist = attackerPos.distanceTo(targetPos);
    // Allow small 15% latency leeway
    if (dist > attackRange * 1.15) {
      return false; // Out of range hack
    }

    return true;
  }
}
