/**
 * LivingBonsaiCatalog.ts & BonsaiPruningStation.ts
 * Enchanted Living Bonsai Trees, Root Pruning Shears, Copper Training Wires, and Ingredient Yields.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface LivingBonsaiTree {
  id: string;
  name: string;
  dailyYieldItemId: string;
  dailyYieldCount: number;
  hydrationLevelPct: number;
  itemDef: ItemDefinition;
}

export class LivingBonsaiCatalog {
  public static readonly TREES: LivingBonsaiTree[] = [
    {
      id: 'bon_celestial_blossom',
      name: 'Living Bonsai of the Celestial Blossom',
      dailyYieldItemId: 'mat_star_petal',
      dailyYieldCount: 3,
      hydrationLevelPct: 85.0,
      itemDef: {
        id: 'bon_celestial_blossom_item',
        name: 'Living Bonsai of the Celestial Blossom',
        description: 'Blooms once per in-game day, yielding 3 rare Star Petals for high-tier alchemy.',
        category: ItemCategory.MISC,
        rarity: ItemRarity.EPIC,
        maxStack: 1,
        buyPrice: 1500,
        sellPrice: 750,
        icon: '🪴🌸'
      }
    },
    {
      id: 'bon_thunder_oak',
      name: 'Living Bonsai of the Thunder Oak',
      dailyYieldItemId: 'mat_storm_acorn',
      dailyYieldCount: 2,
      hydrationLevelPct: 70.0,
      itemDef: {
        id: 'bon_thunder_oak_item',
        name: 'Living Bonsai of the Thunder Oak',
        description: 'Crackles with electrical sparks, yielding 2 Storm Acorns daily.',
        category: ItemCategory.MISC,
        rarity: ItemRarity.LEGENDARY,
        maxStack: 1,
        buyPrice: 2400,
        sellPrice: 1200,
        icon: '🪴⚡'
      }
    }
  ];
}

export interface BonsaiPruningRecipe {
  id: string;
  name: string;
  saplingAndSoilIngredients: Array<{ itemId: string; count: number }>;
  resultingBonsai: LivingBonsaiTree;
  wireCurvatureScore: number;
}

export class BonsaiPruningStation {
  public static cultivateBonsai(recipe: BonsaiPruningRecipe, inv: Inventory): boolean {
    for (const ing of recipe.saplingAndSoilIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.saplingAndSoilIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingBonsai.itemDef, 1);
    return true;
  }
}
