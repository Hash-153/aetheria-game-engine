/**
 * ClothArmorSets.ts
 * Complete database of Tiered Silk, Velvet, and Astral Cloth Robes for Mages, Warlocks, and Priests.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class ClothArmorSets {
  public static readonly PIECES: ItemDefinition[] = [
    // Tier 1: Scholar Robes
    {
      id: 'arm_scholar_hood',
      name: "Scholar's Linen Hood",
      description: 'Linen cowl woven with minor mana-channeling threads.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 30,
      sellPrice: 12,
      icon: '🧙‍♂️',
      stats: { defense: 6, mana: 40 }
    },
    {
      id: 'arm_scholar_robe',
      name: "Scholar's Enchanted Robe",
      description: 'Flowing robe steeped in lavender and arcane dust.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 65,
      sellPrice: 26,
      icon: '👗',
      stats: { defense: 14, mana: 80 }
    },

    // Tier 2: Netherflame Vestments
    {
      id: 'arm_netherflame_robe',
      name: 'Netherflame Sorcerer Robe',
      description: 'Inscribed with forbidden fire runes that empower spell damage.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 480,
      sellPrice: 210,
      icon: '🔥👗',
      stats: { defense: 42, mana: 220, attack: 45 }
    },

    // Tier 3: Astral Archon Robes
    {
      id: 'arm_astral_archon_robes',
      name: 'Robes of the Astral Archon',
      description: 'Woven from filaments of captured nebula starlight.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 4200,
      sellPrice: 2100,
      icon: '🌌👗',
      stats: { defense: 95, mana: 600, attack: 140, critical: 25 }
    }
  ];
}
