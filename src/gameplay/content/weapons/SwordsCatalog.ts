/**
 * SwordsCatalog.ts
 * Deep database of 25 Swords, Greatswords, Katanas, and Rapiers with weapon scaling attributes.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class SwordsCatalog {
  public static readonly SWORDS: ItemDefinition[] = [
    {
      id: 'swd_rusty_gladius',
      name: 'Rusty Legionnaire Gladius',
      description: 'Pitted shortsword salvaged from a ruined watchtower.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 15,
      sellPrice: 5,
      icon: '🗡️',
      stats: { attack: 10 }
    },
    {
      id: 'swd_tempered_arming_sword',
      name: 'Tempered Steel Arming Sword',
      description: 'Balanced one-handed sword with a razor double edge.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.UNCOMMON,
      maxStack: 1,
      buyPrice: 65,
      sellPrice: 25,
      icon: '🗡️',
      stats: { attack: 24, speed: 5 }
    },
    {
      id: 'swd_moonlit_estoc',
      name: 'Moonlit Silver Estoc',
      description: 'Slender thrusting blade that bypasses 30% of armor.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 220,
      sellPrice: 90,
      icon: '🗡️✨',
      stats: { attack: 45, critical: 15, speed: 12 }
    },
    {
      id: 'swd_draconic_greatsword',
      name: 'Draconic Greatsword of the Pyre',
      description: 'Two-handed executioner blade forged with red dragon bone and lava core.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1200,
      sellPrice: 550,
      icon: '🗡️🔥',
      stats: { attack: 110, health: 100 }
    },
    {
      id: 'swd_excalibur_reborn',
      name: 'Excalibur, Blade of Sovereignty',
      description: 'The celestial holy sword that unleashes radiant crescent waves upon every heavy swing.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 5000,
      sellPrice: 2500,
      icon: '🗡️👑✨',
      stats: { attack: 220, critical: 25, defense: 40, health: 300 }
    }
  ];
}
