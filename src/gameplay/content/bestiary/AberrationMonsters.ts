/**
 * AberrationMonsters.ts
 * Eldritch horrors, Mind Flayers, Void Worms, and Star-Spawn Aberrations.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class AberrationMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'ab_void_larva',
      name: 'Void Larva',
      family: 'Aberration',
      health: 20,
      attackPower: 10,
      defensePower: 2,
      speed: 130,
      weakness: DamageType.FIRE,
      resistance: DamageType.VOID,
      dropTableId: 'loot_void_low',
      expReward: 15,
      lore: 'Parasitic worms that hatch from dark dimensional eggs, burrowing into bone.'
    },
    {
      id: 'ab_mind_reaver',
      name: 'Astral Mind Reaver',
      family: 'Aberration',
      health: 110,
      attackPower: 40,
      defensePower: 18,
      speed: 120,
      weakness: DamageType.PHYSICAL,
      resistance: DamageType.VOID,
      dropTableId: 'loot_void_mid',
      expReward: 130,
      lore: 'Tentacled psionic master that blasts mind-rending psychic waves and extracts memories.'
    },
    {
      id: 'ab_eye_tyrant',
      name: 'Gazing Eye Tyrant',
      family: 'Aberration',
      health: 240,
      attackPower: 58,
      defensePower: 25,
      speed: 80,
      weakness: DamageType.LIGHTNING,
      resistance: DamageType.VOID,
      dropTableId: 'loot_void_high',
      expReward: 260,
      lore: 'Floating spherical aberration with a central eye that emits an anti-magic cone.'
    },
    {
      id: 'ab_cthulhoid_ancient',
      name: 'Yogg-Saron Avatar',
      family: 'Aberration',
      health: 1600,
      attackPower: 125,
      defensePower: 70,
      speed: 60,
      weakness: DamageType.HOLY,
      resistance: DamageType.VOID,
      dropTableId: 'loot_boss_void',
      expReward: 3000,
      lore: 'Primal cosmic terror whose very presence fractures mortal sanity and warps gravity.'
    }
  ];
}
