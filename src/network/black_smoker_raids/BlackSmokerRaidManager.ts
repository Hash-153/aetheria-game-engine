/**
 * BlackSmokerRaidManager.ts
 * 20-Player Submersible Fleet Kraken Raids, Hydrothermal Cover Tactics, and Pressure Hull Integrity.
 */

export interface SubmersibleUnit {
  submersibleId: string;
  hullIntegrityPercent: number;
  isBehindChimneyCover: boolean;
}

export class BlackSmokerRaidManager {
  public raidId: string;
  public krakenHealth: number = 30000;
  public submersibles = new Map<string, SubmersibleUnit>();
  public isKrakenDefeated: boolean = false;

  constructor(id: string) {
    this.raidId = id;
    this.submersibles.set('sub_alpha', { submersibleId: 'sub_alpha', hullIntegrityPercent: 100, isBehindChimneyCover: false });
    this.submersibles.set('sub_bravo', { submersibleId: 'sub_bravo', hullIntegrityPercent: 100, isBehindChimneyCover: false });
  }

  public takeChimneyCover(submersibleId: string): boolean {
    const sub = this.submersibles.get(submersibleId);
    if (!sub) return false;

    sub.isBehindChimneyCover = true;
    return true;
  }

  public fireTorpedoVolley(damage: number = 7500): { remainingBossHp: number; isDefeated: boolean } {
    this.krakenHealth = Math.max(0, this.krakenHealth - damage);
    if (this.krakenHealth === 0) {
      this.isKrakenDefeated = true;
    }

    return { remainingBossHp: this.krakenHealth, isDefeated: this.isKrakenDefeated };
  }
}
