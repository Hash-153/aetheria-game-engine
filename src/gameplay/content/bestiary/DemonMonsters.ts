/**
 * DemonMonsters.ts
 * Detailed Bestiary Database of Infernal Demons, Succubi, Pit Fiends, and Hellhounds.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class DemonMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'dem_brimstone_imp',
      name: 'Brimstone Imp',
      family: 'Demon',
      health: 35,
      attackPower: 16,
      defensePower: 4,
      speed: 150,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_demon_low',
      expReward: 35,
      lore: 'Small winged tormentors that harass invaders with rapid volleys of sulfur sparks.'
    },
    {
      id: 'dem_hellhound',
      name: 'Infernal Cerberus Hound',
      family: 'Demon',
      health: 80,
      attackPower: 26,
      defensePower: 12,
      speed: 165,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_demon_low',
      expReward: 65,
      lore: 'Twin-headed hound that breathes cones of flame and tracks bleeding prey across miles.'
    },
    {
      id: 'dem_succubus_seductress',
      name: 'Void Succubus',
      family: 'Demon',
      health: 95,
      attackPower: 34,
      defensePower: 15,
      speed: 140,
      weakness: DamageType.HOLY,
      resistance: DamageType.VOID,
      dropTableId: 'loot_demon_mid',
      expReward: 90,
      lore: 'Wields a spiked whip of condensed shadow, charming enemies and draining vitality.'
    },
    {
      id: 'dem_magma_juggernaut',
      name: 'Magma Juggernaut',
      family: 'Demon',
      health: 320,
      attackPower: 55,
      defensePower: 45,
      speed: 65,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_demon_high',
      expReward: 250,
      lore: 'Molten rock demon whose footsteps leave burning trails of lava that incinerate attackers.'
    },
    {
      id: 'dem_pit_lord_azgoth',
      name: 'Azgoth the Worldburner',
      family: 'Demon',
      health: 1400,
      attackPower: 110,
      defensePower: 60,
      speed: 90,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_boss_demon',
      expReward: 2500,
      lore: 'Supreme commander of the subterranean inferno, wielding a colossal double-bladed cleaver.'
    }
  ];
}
