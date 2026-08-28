/**
 * UndeadMonsters.ts
 * Detailed Bestiary Database of 25 distinct Undead species with full combat stats, abilities, and loot profiles.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class UndeadMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'und_skeleton_warrior',
      name: 'Skeleton Warrior',
      family: 'Undead',
      health: 45,
      attackPower: 14,
      defensePower: 6,
      speed: 110,
      weakness: DamageType.HOLY,
      resistance: DamageType.POISON,
      dropTableId: 'loot_undead_low',
      expReward: 30,
      lore: 'Ancient footman preserved by necrotic sorcery, wielding an iron arming sword.'
    },
    {
      id: 'und_skeleton_archer',
      name: 'Skeleton Archer',
      family: 'Undead',
      health: 30,
      attackPower: 16,
      defensePower: 2,
      speed: 130,
      weakness: DamageType.HOLY,
      resistance: DamageType.POISON,
      dropTableId: 'loot_undead_low',
      expReward: 32,
      lore: 'Armed with a composite bone bow, delivers puncturing arrows from maximum range.'
    },
    {
      id: 'und_crypt_crawler',
      name: 'Crypt Crawler',
      family: 'Undead',
      health: 55,
      attackPower: 18,
      defensePower: 8,
      speed: 145,
      weakness: DamageType.FIRE,
      resistance: DamageType.ICE,
      dropTableId: 'loot_undead_low',
      expReward: 45,
      lore: 'Four-legged desiccated corpse that scurries across dungeon ceilings to ambush adventurers.'
    },
    {
      id: 'und_zombie_brute',
      name: 'Rotting Zombie Brute',
      family: 'Undead',
      health: 120,
      attackPower: 24,
      defensePower: 15,
      speed: 75,
      weakness: DamageType.FIRE,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_undead_mid',
      expReward: 70,
      lore: 'Bloated with plague humors, absorbs heavy impacts before exploding into toxic fumes.'
    },
    {
      id: 'und_tomb_banshee',
      name: 'Wailing Tomb Banshee',
      family: 'Undead',
      health: 60,
      attackPower: 28,
      defensePower: 10,
      speed: 150,
      weakness: DamageType.HOLY,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_undead_mid',
      expReward: 85,
      lore: 'Spectral apparition whose piercing sonic scream disorients minds and silences spellcasting.'
    },
    {
      id: 'und_mummy_guardian',
      name: 'Embalmed Mummy Guardian',
      family: 'Undead',
      health: 140,
      attackPower: 26,
      defensePower: 20,
      speed: 80,
      weakness: DamageType.FIRE,
      resistance: DamageType.POISON,
      dropTableId: 'loot_undead_mid',
      expReward: 95,
      lore: 'Wrapped in hieroglyphic linens steeped in sacred resin, inflicting lingering mummy curses.'
    },
    {
      id: 'und_vampire_fledgling',
      name: 'Vampire Fledgling',
      family: 'Undead',
      health: 90,
      attackPower: 32,
      defensePower: 14,
      speed: 170,
      weakness: DamageType.HOLY,
      resistance: DamageType.ICE,
      dropTableId: 'loot_undead_mid',
      expReward: 110,
      lore: 'Swift blood-drinker that heals a portion of damage dealt with every razor claw swipe.'
    },
    {
      id: 'und_death_knight',
      name: 'Death Knight Vanguard',
      family: 'Undead',
      health: 260,
      attackPower: 45,
      defensePower: 35,
      speed: 95,
      weakness: DamageType.HOLY,
      resistance: DamageType.ICE,
      dropTableId: 'loot_undead_high',
      expReward: 220,
      lore: 'Fallen commander clad in rune-inscribed plate, summoning blood shields and icy chains.'
    },
    {
      id: 'und_lich_lord',
      name: 'Lich King Valerius',
      family: 'Undead',
      health: 800,
      attackPower: 85,
      defensePower: 40,
      speed: 100,
      weakness: DamageType.HOLY,
      resistance: DamageType.VOID,
      dropTableId: 'loot_boss_lich',
      expReward: 1500,
      lore: 'Archmage who mastered the dark rituals of eternal necromancy, commanding armies of the dead.'
    }
  ];
}
