/**
 * CastleGateAssaultManager.ts
 * Castle Gate Assault Physics, Battering Ram Kinetic Force, Boiling Oil Parapets, and Gate Breaches.
 */

import { Vector2 } from '../../core/math/Vector2';

export class CastleGateAssaultManager {
  public gateHealth: number = 10000;
  public gateMaxHealth: number = 10000;
  public isGateBreached: boolean = false;
  public boilingOilCooldownSec: number = 0;

  /** Applies synchronized kinetic battering ram strike: F = mass * acceleration */
  public applyRamStrike(crewCount: number, ramMassKg: number = 2500, strikeSpeedMps: number = 4.0): { damageDealt: number; breached: boolean } {
    if (this.isGateBreached) return { damageDealt: 0, breached: true };

    // Crew synergy multiplier: 4 crew = 1.0x, 8 crew = 2.0x
    const crewMultiplier = Math.min(2.5, crewCount * 0.25);
    const kineticEnergy = 0.5 * ramMassKg * Math.pow(strikeSpeedMps, 2);
    const damage = Math.round((kineticEnergy / 100) * crewMultiplier);

    this.gateHealth = Math.max(0, this.gateHealth - damage);
    if (this.gateHealth <= 0) {
      this.isGateBreached = true;
      return { damageDealt: damage, breached: true };
    }

    return { damageDealt: damage, breached: false };
  }

  /** Pours scalding boiling pitch down from defensive castle parapet onto attackers */
  public pourBoilingOil(defendersOnParapet: number): { damageAoE: number; pouredSuccessfully: boolean } {
    if (this.boilingOilCooldownSec > 0 || defendersOnParapet < 2) {
      return { damageAoE: 0, pouredSuccessfully: false };
    }

    this.boilingOilCooldownSec = 45.0; // 45s cooldown
    return { damageAoE: 450, pouredSuccessfully: true };
  }
}
