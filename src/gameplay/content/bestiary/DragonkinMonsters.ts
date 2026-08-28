/**
 * DragonkinMonsters.ts
 * Ancient Wyrms, Frost Drakes, Thunder Wyverns, and Shadow Dragons.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class DragonkinMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'drg_fire_drake',
      name: 'Crimson Fire Drake',
      family: 'Dragonkin',
      health: 180,
      attackPower: 38,
      defensePower: 28,
      speed: 130,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_dragon_mid',
      expReward: 160,
      lore: 'Winged predator that roams mountain peaks, swooping down to incinerate herds with liquid fire.'
    },
    {
      id: 'drg_frost_wyrm',
      name: 'Ancient Frost Wyrm',
      family: 'Dragonkin',
      health: 350,
      attackPower: 62,
      defensePower: 42,
      speed: 110,
      weakness: DamageType.FIRE,
      resistance: DamageType.ICE,
      dropTableId: 'loot_dragon_high',
      expReward: 380,
      lore: 'Skeletal dragon animated by bitter sub-zero magic, breathing waves of absolute zero frost.'
    },
    {
      id: 'drg_world_eater_ignis',
      name: 'Ignis the Calamity Wyrm',
      family: 'Dragonkin',
      health: 2200,
      attackPower: 150,
      defensePower: 90,
      speed: 100,
      weakness: DamageType.ICE,
      resistance: DamageType.FIRE,
      dropTableId: 'loot_boss_dragon',
      expReward: 5000,
      lore: 'The apex predator of the Molten Core whose apocalyptic breath melts entire stone castles into slag.'
    }
  ];
}
