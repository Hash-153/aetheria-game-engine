/**
 * LivingCoralCatalog.ts & CoralGraftingHydroponicTable.ts
 * Living Coral Cuirasses, Luciferin Lanterns, Polyp Grafting, and Hydroponic Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class LivingCoralCatalog {
  public static readonly CORAL_ITEMS: ItemDefinition[] = [
    {
      id: 'arm_cuirass_living_coral',
      name: 'Cuirass of Living Calcite Coral',
      description: 'Grafted with living polyps; regenerates 40 health every 5 seconds while in water and grants +120 physical defense.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3200,
      sellPrice: 1600,
      icon: '🪸🛡️',
      stats: { defense: 120, health: 350 }
    },
    {
      id: 'acc_lantern_luciferin_glow',
      name: 'Lantern of Eternal Luciferin Luminescence',
      description: 'Illuminates deep-sea darkness and grants complete immunity to magical blindness and silence debuffs.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2100,
      sellPrice: 1050,
      icon: '🏮💡',
      stats: { mana: 300, defense: 45 }
    }
  ];
}

export interface CoralGraftRecipe {
  id: string;
  name: string;
  polypAndCalciteIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  hydroponicCalciumBicarbonatePpm: number;
}

export class CoralGraftingHydroponicTable {
  public static graftLivingCoral(recipe: CoralGraftRecipe, inv: Inventory): boolean {
    for (const ing of recipe.polypAndCalciteIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.polypAndCalciteIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
