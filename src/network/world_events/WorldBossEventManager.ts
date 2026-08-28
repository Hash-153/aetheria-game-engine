/**
 * WorldBossEventManager.ts
 * Server-Wide Timed World Boss Invasions, Sky Condition Modifiers, and Tiered Contribution Rewards.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum WorldEventType {
  BLOOD_MOON_INVASION,
  SOLAR_ECLIPSE_TITAN,
  VOID_TEMPEST_RIFT
}

export interface BossContribution {
  playerId: string;
  damageDealt: number;
}

export class WorldBossEventManager {
  public activeEvent: WorldEventType | null = null;
  public bossHealth: number = 0;
  public bossMaxHealth: number = 0;
  public spawnLocation: Vector2 = new Vector2();
  public contributions = new Map<string, number>();
  public isEventActive: boolean = false;

  public startEvent(type: WorldEventType, bossHp: number, location: Vector2): void {
    this.activeEvent = type;
    this.bossMaxHealth = bossHp;
    this.bossHealth = bossHp;
    this.spawnLocation = location.clone();
    this.contributions.clear();
    this.isEventActive = true;
  }

  public recordDamage(playerId: string, damage: number): boolean {
    if (!this.isEventActive) return false;

    const cur = this.contributions.get(playerId) || 0;
    this.contributions.set(playerId, cur + damage);
    this.bossHealth = Math.max(0, this.bossHealth - damage);

    if (this.bossHealth <= 0) {
      this.isEventActive = false;
      return true; // Boss defeated!
    }

    return false;
  }

  public getRewardTier(playerId: string): 'GOLD' | 'SILVER' | 'BRONZE' | 'NONE' {
    const dealt = this.contributions.get(playerId) || 0;
    const pct = dealt / this.bossMaxHealth;

    if (pct >= 0.15) return 'GOLD';   // Top contributor (>= 15% HP)
    if (pct >= 0.05) return 'SILVER'; // High contributor (>= 5% HP)
    if (pct > 0.0) return 'BRONZE';   // Participant
    return 'NONE';
  }
}
