/**
 * RaidInstanceLockout.ts & RaidDPSMeter.ts
 * Weekly Raid Dungeon Instance Lockouts, Boss Defeat Persistence, and Live Multiplayer DPS / HPS Combat Meters.
 */

export interface RaidLockout {
  instanceId: string;
  raidName: string;
  defeatedBosses: string[];
  expiresAt: number; // Weekly Tuesday reset timestamp
}

export class RaidInstanceLockout {
  private lockouts = new Map<string, RaidLockout>(); // playerId -> Lockout

  public getOrCreateLockout(playerId: string, raidName: string): RaidLockout {
    const key = `${playerId}_${raidName}`;
    const existing = this.lockouts.get(key);

    if (existing && Date.now() < existing.expiresAt) {
      return existing;
    }

    // 7-day lockout duration
    const newLockout: RaidLockout = {
      instanceId: 'inst_' + Math.random().toString(36).substr(2, 9),
      raidName,
      defeatedBosses: [],
      expiresAt: Date.now() + 7 * 24 * 3600 * 1000
    };

    this.lockouts.set(key, newLockout);
    return newLockout;
  }

  public recordBossKill(playerId: string, raidName: string, bossId: string): void {
    const lock = this.getOrCreateLockout(playerId, raidName);
    if (!lock.defeatedBosses.includes(bossId)) {
      lock.defeatedBosses.push(bossId);
    }
  }
}

export interface CombatantMetrics {
  totalDamage: number;
  totalHealing: number;
  damageTaken: number;
  deaths: number;
}

export class RaidDPSMeter {
  public combatDurationSec: number = 0;
  private metrics = new Map<string, CombatantMetrics>();

  public logDamage(playerId: string, amount: number): void {
    const m = this.getOrCreate(playerId);
    m.totalDamage += amount;
  }

  public logHealing(playerId: string, amount: number): void {
    const m = this.getOrCreate(playerId);
    m.totalHealing += amount;
  }

  public getDPS(playerId: string): number {
    const m = this.metrics.get(playerId);
    if (!m || this.combatDurationSec <= 0) return 0;
    return Math.round(m.totalDamage / this.combatDurationSec);
  }

  public getHPS(playerId: string): number {
    const m = this.metrics.get(playerId);
    if (!m || this.combatDurationSec <= 0) return 0;
    return Math.round(m.totalHealing / this.combatDurationSec);
  }

  private getOrCreate(id: string): CombatantMetrics {
    if (!this.metrics.has(id)) {
      this.metrics.set(id, { totalDamage: 0, totalHealing: 0, damageTaken: 0, deaths: 0 });
    }
    return this.metrics.get(id)!;
  }
}
