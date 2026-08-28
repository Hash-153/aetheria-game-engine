/**
 * BeastMonsters.ts
 * Dire Wolves, Giant Spiders, Cave Bears, Manticores, and Swamp Hydras.
 */

import { MonsterProfile } from '../Bestiary';
import { DamageType } from '../../combat/DamageType';

export class BeastMonsters {
  public static readonly ENTRIES: MonsterProfile[] = [
    {
      id: 'bst_dire_wolf',
      name: 'Shadowfang Dire Wolf',
      family: 'Beast',
      health: 50,
      attackPower: 18,
      defensePower: 6,
      speed: 175,
      weakness: DamageType.FIRE,
      resistance: DamageType.ICE,
      dropTableId: 'loot_beast_low',
      expReward: 40,
      lore: 'Pack-hunting canine with midnight-black fur that blends into cave shadows.'
    },
    {
      id: 'bst_venom_broodmother',
      name: 'Venomweb Broodmother',
      family: 'Beast',
      health: 160,
      attackPower: 34,
      defensePower: 18,
      speed: 135,
      weakness: DamageType.FIRE,
      resistance: DamageType.POISON,
      dropTableId: 'loot_beast_mid',
      expReward: 140,
      lore: 'Massive eight-eyed arachnid that traps prey in sticky webs before injecting corrosive bile.'
    },
    {
      id: 'bst_swamp_hydra',
      name: 'Nine-Headed Mire Hydra',
      family: 'Beast',
      health: 950,
      attackPower: 75,
      defensePower: 40,
      speed: 85,
      weakness: DamageType.FIRE,
      resistance: DamageType.POISON,
      dropTableId: 'loot_boss_hydra',
      expReward: 2100,
      lore: 'Legendary swamp serpent that regrows two heads for every head severed unless cauterized with fire.'
    }
  ];
}
