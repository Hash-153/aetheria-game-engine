/**
 * ConstructMonsters.ts
 * Ancient Clockwork Automatons, Arcane Sentinels, and Iron Golems.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class ConstructMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'con_clockwork_scout',
      name: 'Clockwork Spider Drone',
      family: 'Construct',
      health: 40,
      attackPower: 15,
      defensePower: 20,
      speed: 140,
      weakness: DamageType.LIGHTNING,
      resistance: DamageType.POISON,
      dropTableId: 'loot_construct_low',
      expReward: 35,
      lore: 'Brass automaton powered by spring mechanisms, firing explosive needle darts.'
    },
    {
      id: 'con_arcane_sentinel',
      name: 'Arcane Ward Sentinel',
      family: 'Construct',
      health: 210,
      attackPower: 42,
      defensePower: 38,
      speed: 80,
      weakness: DamageType.LIGHTNING,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_construct_mid',
      expReward: 190,
      lore: 'Stone statue inscribed with protective runes, firing continuous laser beams from its visor.'
    },
    {
      id: 'con_iron_colossus',
      name: 'The Iron Dreadnought',
      family: 'Construct',
      health: 1250,
      attackPower: 95,
      defensePower: 75,
      speed: 60,
      weakness: DamageType.LIGHTNING,
      resistance: DamageType.PHYSICAL,
      dropTableId: 'loot_boss_construct',
      expReward: 2600,
      lore: 'Colossal steam-powered engine of war armed with spinning buzzsaws and flamethrower exhausts.'
    }
  ];
}
