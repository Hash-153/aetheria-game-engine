/**
 * WaveEncounterDirector.ts & EliteAffixSystem.ts
 * Multi-Wave Arena Director with Threat Budgets and Elite Champion Affix Modifiers.
 */

import { Vector2 } from '../../core/math/Vector2';
import { MonsterProfile } from '../content/Bestiary';
import { MathUtils } from '../../core/math/MathUtils';

export enum EliteAffix {
  VAMPIRIC,        // Heals 25% of damage dealt
  MOLTEN,          // Leaves fire trails on ground
  MORTAR,          // Fires artillery fireballs from distance
  ARCANE_ENCHANTED,// Summons rotating laser beams
  FROZEN,          // Periodically releases frost explosions
  SHIELDING        // Periodic invulnerability barrier
}

export interface EliteMonsterInstance {
  baseProfile: MonsterProfile;
  affixes: EliteAffix[];
  health: number;
  maxHealth: number;
  attackPower: number;
}

export class EliteAffixSystem {
  public static applyAffixes(profile: MonsterProfile, count: number = 2): EliteMonsterInstance {
    const allAffixes = [
      EliteAffix.VAMPIRIC,
      EliteAffix.MOLTEN,
      EliteAffix.MORTAR,
      EliteAffix.ARCANE_ENCHANTED,
      EliteAffix.FROZEN,
      EliteAffix.SHIELDING
    ];

    const shuffled = [...allAffixes].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(count, allAffixes.length));

    return {
      baseProfile: profile,
      affixes: selected,
      health: profile.health * 2.5,
      maxHealth: profile.health * 2.5,
      attackPower: profile.attackPower * 1.4
    };
  }
}

export class WaveEncounterDirector {
  public currentWave: number = 0;
  public totalWaves: number = 5;
  public threatBudget: number = 100;
  public isCompleted: boolean = false;

  public startNextWave(): { waveNumber: number; monsterTypes: string[]; isBossWave: boolean } {
    this.currentWave++;
    const isBoss = this.currentWave === this.totalWaves;
    this.threatBudget += this.currentWave * 40;

    const monsterTypes: string[] = [];
    if (isBoss) {
      monsterTypes.push('mon_pit_flamelord');
    } else {
      const count = 3 + this.currentWave * 2;
      for (let i = 0; i < count; i++) {
        monsterTypes.push(Math.random() > 0.5 ? 'und_skeleton_warrior' : 'dem_brimstone_imp');
      }
    }

    if (this.currentWave >= this.totalWaves) {
      this.isCompleted = true;
    }

    return { waveNumber: this.currentWave, monsterTypes, isBossWave: isBoss };
  }
}
