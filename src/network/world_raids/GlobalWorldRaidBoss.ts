/**
 * GlobalWorldRaidBoss.ts
 * 100-Player Massive Cross-Server World Boss Raids, Enrage Timers, and Regional Seismic Stomps.
 */

import { Vector2 } from '../../core/math/Vector2';

export enum RaidBossPhase {
  PHASE_1_NORMAL = 1,
  PHASE_2_SUMMONING_PORTALS = 2,
  PHASE_3_ENRAGE_FRENZY = 3
}

export class GlobalWorldRaidBoss {
  public id: string;
  public name: string;
  public currentHealth: number;
  public maxHealth: number;
  public phase: RaidBossPhase = RaidBossPhase.PHASE_1_NORMAL;
  public enrageTimerSec: number = 600; // 10 mins before soft wipe enrage
  public activeAddCount: number = 0;
  public isDefeated: boolean = false;

  constructor(id: string, name: string, maxHp: number = 500000) {
    this.id = id;
    this.name = name;
    this.maxHealth = maxHp;
    this.currentHealth = maxHp;
  }

  public updateCombat(deltaTimeSec: number): void {
    if (this.isDefeated) return;

    this.enrageTimerSec = Math.max(0, this.enrageTimerSec - deltaTimeSec);
    if (this.enrageTimerSec <= 0) {
      this.phase = RaidBossPhase.PHASE_3_ENRAGE_FRENZY;
    }

    const hpPct = this.currentHealth / this.maxHealth;
    if (hpPct <= 0.3 && this.phase !== RaidBossPhase.PHASE_3_ENRAGE_FRENZY) {
      this.phase = RaidBossPhase.PHASE_3_ENRAGE_FRENZY;
    } else if (hpPct <= 0.6 && this.phase === RaidBossPhase.PHASE_1_NORMAL) {
      this.phase = RaidBossPhase.PHASE_2_SUMMONING_PORTALS;
      this.activeAddCount = 4; // Summons 4 portal guardians
    }
  }

  public applyDamage(amount: number): boolean {
    this.currentHealth = Math.max(0, this.currentHealth - amount);
    if (this.currentHealth <= 0) {
      this.isDefeated = true;
      return true; // Boss slain!
    }
    return false;
  }
}
