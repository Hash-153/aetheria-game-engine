/**
 * TerritoryControlNode.ts & SiegeWeaponMechanics.ts
 * Guild War Territory Capture Points, Castle Fortification Upgrades, and Trebuchet Siege Ballistics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Vector3 } from '../../core/math/Vector3';

export class TerritoryControlNode {
  public id: string;
  public name: string;
  public owningGuildId?: string;
  public captureProgress: number = 0; // [-100 (Attacker), +100 (Defender)]
  public taxIncomeGoldPerHour: number = 250;
  public fortificationLevel: number = 1; // 1 to 5

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  public updateCapture(attackersInZone: number, defendersInZone: number, deltaTime: number): boolean {
    const netPressure = (attackersInZone - defendersInZone) * 5.0 * deltaTime;
    this.captureProgress = Math.max(-100, Math.min(100, this.captureProgress - netPressure));

    if (this.captureProgress <= -100) {
      this.captureProgress = 100; // Reset for new owner
      return true; // Successfully conquered!
    }

    return false;
  }
}

export class SiegeWeaponMechanics {
  public static calculateTrebuchetTrajectory(
    launchPos: Vector3,
    targetPos: Vector3,
    launchSpeed: number = 60.0
  ): Vector3 {
    const toTarget = Vector3.subtract(targetPos, launchPos);
    const dist2D = Math.sqrt(toTarget.x * toTarget.x + toTarget.z * toTarget.z);
    const gravity = 9.81;

    // High-arc ballistic launch angle theta: sin(2*theta) = (g * d) / v^2
    const sin2Theta = Math.min(1.0, (gravity * dist2D) / (launchSpeed * launchSpeed));
    const theta = Math.asin(sin2Theta) * 0.5;

    const dir2D = new Vector2(toTarget.x, toTarget.z).normalize();
    const vx = dir2D.x * launchSpeed * Math.cos(theta);
    const vz = dir2D.y * launchSpeed * Math.cos(theta);
    const vy = launchSpeed * Math.sin(theta);

    return new Vector3(vx, vy, vz);
  }
}
