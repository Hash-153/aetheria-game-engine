/**
 * StatusComboEngine.ts & CrowdControlDiminishingReturns.ts
 * Elemental Status Effect Reaction Combos and Diminishing Returns (DR) System.
 */

import { StatusEffectType } from '../StatusEffects';
import { DamageType } from '../DamageType';

export interface ElementalReactionResult {
  triggeredCombo: boolean;
  comboName?: string;
  bonusDamage: number;
  bonusDamageType?: DamageType;
  aoeRadius?: number;
  appliedEffect?: StatusEffectType;
}

export class StatusComboEngine {
  /** Evaluates interaction when a new damage type strikes an enemy already afflicted with active statuses */
  public static evaluateCombo(
    incomingDamageType: DamageType,
    activeStatuses: Set<StatusEffectType>
  ): ElementalReactionResult {
    // 1. Frozen + Fire = Thermal Shock Vaporize (200% burst fire damage + removes freeze)
    if (incomingDamageType === DamageType.FIRE && activeStatuses.has(StatusEffectType.FROZEN)) {
      return {
        triggeredCombo: true,
        comboName: 'THERMAL_SHOCK_VAPORIZE',
        bonusDamage: 250,
        bonusDamageType: DamageType.FIRE,
        aoeRadius: 80
      };
    }

    // 2. Poison + Fire = Volatile Toxic Detonation (AoE Fire explosion)
    if (incomingDamageType === DamageType.FIRE && activeStatuses.has(StatusEffectType.POISON)) {
      return {
        triggeredCombo: true,
        comboName: 'TOXIC_COMBUSTION',
        bonusDamage: 180,
        bonusDamageType: DamageType.FIRE,
        aoeRadius: 120
      };
    }

    // 3. Shock/Lightning + Frozen = Superconductor Disruption
    if (incomingDamageType === DamageType.LIGHTNING && activeStatuses.has(StatusEffectType.FROZEN)) {
      return {
        triggeredCombo: true,
        comboName: 'SUPERCONDUCTOR_DISRUPTION',
        bonusDamage: 160,
        bonusDamageType: DamageType.LIGHTNING,
        aoeRadius: 100,
        appliedEffect: StatusEffectType.STUN
      };
    }

    return { triggeredCombo: false, bonusDamage: 0 };
  }
}

export class CrowdControlDiminishingReturns {
  private static readonly RESET_TIME = 15.0; // 15s without CC resets DR
  private drMultipliers = new Map<string, { multiplier: number; lastApplied: number }>();

  public getEffectiveDuration(targetId: string, baseDuration: number, ccCategory: string): number {
    const key = `${targetId}_${ccCategory}`;
    const now = Date.now() / 1000;
    const record = this.drMultipliers.get(key);

    if (!record || now - record.lastApplied > CrowdControlDiminishingReturns.RESET_TIME) {
      // 100% duration on 1st application
      this.drMultipliers.set(key, { multiplier: 0.5, lastApplied: now });
      return baseDuration;
    }

    const currentMultiplier = record.multiplier;
    // Step down: 100% -> 50% -> 25% -> 0% (Immune)
    const nextMultiplier = currentMultiplier === 0.5 ? 0.25 : 0.0;
    this.drMultipliers.set(key, { multiplier: nextMultiplier, lastApplied: now });

    return baseDuration * currentMultiplier;
  }
}
