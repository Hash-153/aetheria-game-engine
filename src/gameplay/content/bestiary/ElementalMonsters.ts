/**
 * ElementalMonsters.ts
 * Primal spirits of Fire, Water, Earth, Air, Storm, and Void.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class ElementalMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'elm_fire_elemental',
      name: 'Living Flame Elemental',
      family: 'Elemental',
      health: 90,
      attackPower: 30,
      defensePower: 12,
      speed: 140,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_elemental_fire',
      expReward: 85,
      lore: 'Self-sustaining plasma manifestation that ignites anything within arm reach.'
    },
    {
      id: 'elm_earth_colossus',
      name: 'Granite Earth Colossus',
      family: 'Elemental',
      health: 340,
      attackPower: 45,
      defensePower: 55,
      speed: 55,
      weakness: DamageType.LIGHTNING,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_elemental_earth',
      expReward: 240,
      lore: 'Massive moving boulder construct that creates shockwaves upon slamming the floor.'
    },
    {
      id: 'elm_tempest_monarch',
      name: 'Tempest Monarch Aellos',
      family: 'Elemental',
      health: 1300,
      attackPower: 115,
      defensePower: 50,
      speed: 190,
      weakness: DamageType.PHYSICAL,
      resistance: DamageType.LIGHTNING,
      dropTableId: 'loot_boss_elemental',
      expReward: 2800,
      lore: 'The sovereign of howling storms, casting chain lightning across all combatants.'
    }
  ];
}
