/**
 * MediumArmorSets.ts
 * Complete database of Tiered Medium Leather/Mail Armor sets for Rangers, Rogues, and Monks.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class MediumArmorSets {
  public static readonly PIECES: ItemDefinition[] = [
    // Tier 1: Shadow Stalker Leather
    {
      id: 'arm_shadow_mask',
      name: 'Shadow Stalker Cowl',
      description: 'Supple leather mask dyed in deep charcoal.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 35,
      sellPrice: 14,
      icon: '🥷',
      stats: { defense: 10, speed: 8, critical: 4 }
    },
    {
      id: 'arm_shadow_tunic',
      name: 'Shadow Stalker Jerkin',
      description: 'Reinforced with boiled cuirbouilli leather.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 70,
      sellPrice: 28,
      icon: '🥋',
      stats: { defense: 22, speed: 12, critical: 6 }
    },

    // Tier 2: Windrunner Mail
    {
      id: 'arm_windrunner_hauberk',
      name: 'Windrunner Elven Hauberk',
      description: 'Interlocking rings of lightweight mithril wire.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 420,
      sellPrice: 180,
      icon: '🛡️🪽',
      stats: { defense: 65, speed: 30, critical: 15 }
    },

    // Tier 3: Dragonrider Carapace
    {
      id: 'arm_dragonrider_vestments',
      name: 'Dragonrider Sovereign Carapace',
      description: 'Crafted from black dragon scales treated in alchemical oil.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 3800,
      sellPrice: 1900,
      icon: '🐉🥋',
      stats: { defense: 160, speed: 60, critical: 35, attack: 65 }
    }
  ];
}
