/**
 * TailoringPatternsCatalog.ts & LoomAndTanneryStation.ts
 * Enchanted Cloth & Leather Armor Crafting, Runic Embroidery, and Tannery Solutions.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class TailoringPatternsCatalog {
  public static readonly PATTERNS: ItemDefinition[] = [
    {
      id: 'rob_archmage_astral_vestment',
      name: 'Archmage Astral Vestment',
      description: 'Woven with star-silk threads; reduces spell mana costs by 20%.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1500,
      sellPrice: 750,
      icon: '👘✨',
      stats: { defense: 60, mana: 350 }
    },
    {
      id: 'lea_shadowdancer_doublet',
      name: 'Shadowdancer Cured Doublet',
      description: 'Cured in nightshade oil; increases stealth movement speed by 25%.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 900,
      sellPrice: 450,
      icon: '🥋🌑',
      stats: { defense: 95, speed: 25 }
    }
  ];
}

export interface TailoringRecipe {
  id: string;
  name: string;
  clothIngredients: Array<{ itemId: string; count: number }>;
  resultingItem: ItemDefinition;
  threadStrength: number;
}

export class LoomAndTanneryStation {
  public static craftGarment(recipe: TailoringRecipe, inv: Inventory): boolean {
    for (const ing of recipe.clothIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.clothIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingItem, 1);
    return true;
  }
}
