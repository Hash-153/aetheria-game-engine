/**
 * SaddleryCatalog.ts & SaddleCraftingBench.ts
 * Mount Saddles, Stirrups, Bridles, Speed Multipliers, and Leather Strapping Crafting.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class SaddleryCatalog {
  public static readonly SADDLES: ItemDefinition[] = [
    {
      id: 'eqp_pegasus_swift_saddle',
      name: 'Swift-Saddle of the Pegasus',
      description: 'Feather-light enchanted leather; increases mount sprint speed by 40%.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1500,
      sellPrice: 750,
      icon: '🏇🪶',
      stats: { speed: 40 }
    },
    {
      id: 'eqp_dragonlord_war_harness',
      name: 'War Harness of the Dragonlord',
      description: 'Reinforced with black dragon scales; absorbs 20% of all mount damage.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2800,
      sellPrice: 1400,
      icon: '🏇🐉',
      stats: { defense: 80, health: 300 }
    }
  ];
}

export interface SaddleRecipe {
  id: string;
  name: string;
  heavyLeatherIngredients: Array<{ itemId: string; count: number }>;
  resultingSaddle: ItemDefinition;
  strappingTensionScore: number;
}

export class SaddleCraftingBench {
  public static craftSaddle(recipe: SaddleRecipe, inv: Inventory): boolean {
    for (const ing of recipe.heavyLeatherIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.heavyLeatherIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingSaddle, 1);
    return true;
  }
}
