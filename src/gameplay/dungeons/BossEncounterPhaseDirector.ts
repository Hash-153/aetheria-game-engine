/**
 * BossEncounterPhaseDirector.ts
 * Multi-Phase Raid Boss Combat State Director
 * Mythic dungeon modifiers, encounter state machines, and topological graph solvers.
 */

export enum AffixType {
  FORTIFIED = 'Fortified',
  TYRANNICAL = 'Tyrannical',
  VOLCANIC = 'Volcanic',
  SANGUINE = 'Sanguine',
  BOLSTERING = 'Bolstering',
  EXPLOSIVE = 'Explosive',
  NECROTIC = 'Necrotic',
  QUAKING = 'Quaking'
}

export interface ActiveAffix {
  type: AffixType;
  name: string;
  description: string;
  statMultiplier: number;
}

export class BossEncounterPhaseDirector {
  public activeAffixes: ActiveAffix[] = [];
  public keystoneLevel: number = 10;
  public dungeonTimerSeconds: number = 1800; // 30 mins

  constructor(keystoneLevel: number = 10) {
    this.keystoneLevel = keystoneLevel;
    this.rollAffixes();
  }

  public rollAffixes(): void {
    this.activeAffixes.length = 0;
    const pool = [
      { type: AffixType.FORTIFIED, name: 'Fortified', description: 'Non-boss enemies have 20% more health and deal 30% increased damage.', statMultiplier: 1.2 },
      { type: AffixType.TYRANNICAL, name: 'Tyrannical', description: 'Boss enemies have 30% more health and deal 15% increased damage.', statMultiplier: 1.3 },
      { type: AffixType.VOLCANIC, name: 'Volcanic', description: 'While in combat, enemies cause jets of flame to erupt beneath players.', statMultiplier: 1.1 },
      { type: AffixType.SANGUINE, name: 'Sanguine', description: 'Defeated enemies leave behind a pool of ichor that heals allies.', statMultiplier: 1.15 }
    ];

    for (let i = 0; i < Math.min(pool.length, Math.floor(this.keystoneLevel / 4) + 1); i++) {
      this.activeAffixes.push(pool[i]);
    }
  }

  public getEnemyHealthMultiplier(): number {
    return Math.pow(1.08, this.keystoneLevel) * (this.activeAffixes.some(a => a.type === AffixType.FORTIFIED) ? 1.2 : 1.0);
  }

  public getEnemyDamageMultiplier(): number {
    return Math.pow(1.06, this.keystoneLevel);
  }

  public evaluateScore(timeElapsedSeconds: number, deaths: number): { score: number; keystoneUpgrade: number } {
    const penalty = deaths * 5; // 5s per death
    const adjustedTime = timeElapsedSeconds + penalty;
    const remaining = this.dungeonTimerSeconds - adjustedTime;

    let upgrade = 0;
    if (remaining >= this.dungeonTimerSeconds * 0.4) upgrade = 3;
    else if (remaining >= this.dungeonTimerSeconds * 0.2) upgrade = 2;
    else if (remaining >= 0) upgrade = 1;
    else upgrade = -1;

    const baseScore = this.keystoneLevel * 100;
    const timeBonus = Math.max(0, Math.floor(remaining / 10));

    return {
      score: Math.max(0, baseScore + timeBonus - (deaths * 15)),
      keystoneUpgrade: upgrade
    };
  }
}
