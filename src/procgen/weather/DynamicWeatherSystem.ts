/**
 * DynamicWeatherSystem.ts & LightningStrikeDirector.ts
 * Real-Time Biome Weather Transitions, Elemental Damage Multipliers, and Metal-Attracted Lightning Strikes.
 */

import { Vector2 } from '../../core/math/Vector2';
import { DamageType } from '../../gameplay/combat/DamageType';

export enum WeatherType {
  CLEAR_SUNNY,
  RAIN_STORM,
  THUNDER_STORM,
  BLIZZARD_SNOW,
  TOXIC_SANDSTORM
}

export interface WeatherModifiers {
  movementSpeedMultiplier: number;
  visibilityRange: number;
  elementalBuffs: Record<DamageType, number>; // e.g. Rain buffs Water/Lightning, reduces Fire
}

export class DynamicWeatherSystem {
  public currentWeather: WeatherType = WeatherType.CLEAR_SUNNY;
  public weatherDurationSec: number = 0;
  public nextWeatherChangeSec: number = 300; // Changes every 5 mins

  public setWeather(weather: WeatherType): void {
    this.currentWeather = weather;
    this.weatherDurationSec = 0;
  }

  public getModifiers(): WeatherModifiers {
    switch (this.currentWeather) {
      case WeatherType.RAIN_STORM:
        return {
          movementSpeedMultiplier: 0.9,
          visibilityRange: 600,
          elementalBuffs: {
            [DamageType.LIGHTNING]: 1.25,
            [DamageType.COLD]: 1.1,
            [DamageType.FIRE]: 0.75,
            [DamageType.PHYSICAL]: 1.0,
            [DamageType.POISON]: 1.0,
            [DamageType.HOLY]: 1.0,
            [DamageType.SHADOW]: 1.0,
            [DamageType.ARCANE]: 1.0
          }
        };
      case WeatherType.BLIZZARD_SNOW:
        return {
          movementSpeedMultiplier: 0.75,
          visibilityRange: 350,
          elementalBuffs: {
            [DamageType.COLD]: 1.4,
            [DamageType.FIRE]: 0.8,
            [DamageType.LIGHTNING]: 1.0,
            [DamageType.PHYSICAL]: 1.0,
            [DamageType.POISON]: 0.9,
            [DamageType.HOLY]: 1.0,
            [DamageType.SHADOW]: 1.0,
            [DamageType.ARCANE]: 1.0
          }
        };
      default:
        return {
          movementSpeedMultiplier: 1.0,
          visibilityRange: 1000,
          elementalBuffs: {
            [DamageType.PHYSICAL]: 1.0,
            [DamageType.FIRE]: 1.0,
            [DamageType.COLD]: 1.0,
            [DamageType.LIGHTNING]: 1.0,
            [DamageType.POISON]: 1.0,
            [DamageType.HOLY]: 1.0,
            [DamageType.SHADOW]: 1.0,
            [DamageType.ARCANE]: 1.0
          }
        };
    }
  }
}

export class LightningStrikeDirector {
  public static selectStrikeTarget(
    candidates: Array<{ id: string; pos: Vector2; wearsMetalArmor: boolean }>
  ): { targetId: string; pos: Vector2 } | null {
    if (candidates.length === 0) return null;

    // Metal wearers have 4x higher probability of being struck by lightning
    const weighted: Array<{ id: string; pos: Vector2; weight: number }> = candidates.map(c => ({
      id: c.id,
      pos: c.pos,
      weight: c.wearsMetalArmor ? 4 : 1
    }));

    const totalWeight = weighted.reduce((acc, w) => acc + w.weight, 0);
    let r = Math.random() * totalWeight;

    for (const w of weighted) {
      r -= w.weight;
      if (r <= 0) {
        return { targetId: w.id, pos: w.pos.clone() };
      }
    }

    return { targetId: weighted[0].id, pos: weighted[0].pos.clone() };
  }
}
