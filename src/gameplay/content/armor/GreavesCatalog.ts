/**
 * GreavesCatalog.ts & RingsAndAmuletsCatalog.ts
 * Deep database of Leggings, Boots, Rings, Amulets, Talismans, and Relics.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class GreavesCatalog {
  public static readonly GREAVES: ItemDefinition[] = [
    {
      id: 'grv_linen_pants',
      name: "Traveler's Linen Trousers",
      description: 'Comfortable pants for long overland journeys.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 8,
      sellPrice: 3,
      icon: '👖',
      stats: { defense: 3 }
    },
    {
      id: 'grv_titan_greaves',
      name: 'Greaves of the Worldshaker',
      description: 'Solid stone-carved plates that anchor the wearer firmly to the ground.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1200,
      sellPrice: 600,
      icon: '🥾🛡️',
      stats: { defense: 95, health: 250 }
    }
  ];
}

export class RingsAndAmuletsCatalog {
  public static readonly JEWELRY: ItemDefinition[] = [
    {
      id: 'jwl_copper_band',
      name: 'Simple Copper Band',
      description: 'Unadorned metal ring.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 15,
      sellPrice: 5,
      icon: '💍',
      stats: { health: 15 }
    },
    {
      id: 'jwl_stone_of_jordan',
      name: 'Stone of Jordan',
      description: 'Relic gold ring with a sparkling sapphire, granting +1 to all character skills.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2000,
      sellPrice: 1000,
      icon: '💍💎',
      stats: { mana: 150, attack: 40 }
    },
    {
      id: 'jwl_talisman_of_the_cosmos',
      name: 'Talisman of Infinite Stars',
      description: 'Amulet containing a trapped galaxy miniature, dramatically shortening all skill cooldowns.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 4000,
      sellPrice: 2000,
      icon: '📿🌌',
      stats: { attack: 80, mana: 350, speed: 30, critical: 20 }
    }
  ];
}
