/**
 * StatFormulas.ts
 * Combat damage mitigation, armor diminishing returns, and critical strike calculations.
 */

import { CharacterStats } from './CharacterStats';

export class StatFormulas {
  /** Calculates effective damage mitigation: Reduction = Armor / (Armor + 100) */
  public static calculateDamage(rawAttack: number, defenderDefense: number, isCritical: boolean = false, critMult: number = 1.5): { damage: number; isCrit: boolean } {
    const mitigationRatio = defenderDefense / (defenderDefense + 100);
    let finalDamage = rawAttack * (1.0 - mitigationRatio);

    if (isCritical) {
      finalDamage *= critMult;
    }

    return {
      damage: Math.max(1, Math.round(finalDamage)),
      isCrit: isCritical
    };
  }

  public static rollCritical(stats: CharacterStats): boolean {
    return Math.random() < stats.criticalChance;
  }
}
