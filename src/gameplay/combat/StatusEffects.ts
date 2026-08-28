/**
 * StatusEffects.ts
 * Damage over time and debuff status effects (Burn, Freeze, Poison, Bleed, Shock).
 */

import { Component } from '../../core/ecs/Component';
import { DamageType } from './DamageType';
import { CharacterStats } from '../stats/CharacterStats';

export enum StatusEffectType {
  BURN = 'BURN',
  FROZEN = 'FROZEN',
  POISON = 'POISON',
  BLEED = 'BLEED',
  SHOCK = 'SHOCK',
  STUN = 'STUN',
  SLOW = 'SLOW',
  SILENCE = 'SILENCE'
}

export interface ActiveEffect {
  name: string;
  type: DamageType;
  damagePerSec: number;
  duration: number;
  remaining: number;
  speedMultiplier: number;
}

export class StatusEffectManager implements Component {
  public effects: ActiveEffect[] = [];

  public applyEffect(name: string, type: DamageType, damagePerSec: number, duration: number, speedMultiplier: number = 1.0): void {
    const existing = this.effects.find(e => e.name === name);
    if (existing) {
      existing.remaining = Math.max(existing.remaining, duration);
    } else {
      this.effects.push({
        name,
        type,
        damagePerSec,
        duration,
        remaining: duration,
        speedMultiplier
      });
    }
  }

  public update(deltaTime: number, stats: CharacterStats): void {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.remaining -= deltaTime;
      stats.currentHealth = Math.max(0, stats.currentHealth - e.damagePerSec * deltaTime);
      if (e.remaining <= 0) {
        this.effects.splice(i, 1);
      }
    }
  }
}
