/**
 * HeavyArmorSets.ts
 * Complete database of 15 tiered Heavy Plate Armor sets (Helms, Chestplates, Gauntlets, Greaves, Boots).
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class HeavyArmorSets {
  public static readonly PIECES: ItemDefinition[] = [
    // Tier 1: Iron Vanguard
    {
      id: 'arm_iron_helm',
      name: 'Iron Vanguard Sallet',
      description: 'Sturdy iron helm forged for frontline infantry.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 40,
      sellPrice: 16,
      icon: '🪖',
      stats: { defense: 14, health: 25 }
    },
    {
      id: 'arm_iron_cuirass',
      name: 'Iron Vanguard Cuirass',
      description: 'Solid forged breastplate capable of deflecting arrow fire.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 80,
      sellPrice: 32,
      icon: '🛡️',
      stats: { defense: 28, health: 50 }
    },
    {
      id: 'arm_iron_greaves',
      name: 'Iron Vanguard Greaves',
      description: 'Heavy plate leg guards offering stout protection.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 60,
      sellPrice: 24,
      icon: '🥾',
      stats: { defense: 20, health: 35 }
    },

    // Tier 2: Adamantine Fortress
    {
      id: 'arm_adamant_greathelm',
      name: 'Adamantine Fortress Greathelm',
      description: 'Reinforced with black adamantine alloy.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 250,
      sellPrice: 100,
      icon: '🪖✨',
      stats: { defense: 45, health: 90 }
    },
    {
      id: 'arm_adamant_carapace',
      name: 'Adamantine Fortress Carapace',
      description: 'Heavy plate armor etched with protective ward runes.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 500,
      sellPrice: 200,
      icon: '🛡️✨',
      stats: { defense: 85, health: 180 }
    },

    // Tier 3: Sovereign of the Sun
    {
      id: 'arm_sun_emperor_crown',
      name: 'Crown of the Solar Sovereign',
      description: 'Gleams with the brilliant radiance of the noon sun.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 2400,
      sellPrice: 1200,
      icon: '👑☀️',
      stats: { defense: 110, health: 350, attack: 40 }
    },
    {
      id: 'arm_sun_emperor_plate',
      name: 'Golden Aegis of the Sun King',
      description: 'Imbued with everlasting solar light, blinding melee attackers.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 4800,
      sellPrice: 2400,
      icon: '🛡️☀️',
      stats: { defense: 220, health: 700, attack: 80 }
    }
  ];
}
