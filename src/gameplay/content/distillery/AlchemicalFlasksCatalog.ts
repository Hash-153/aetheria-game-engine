/**
 * AlchemicalFlasksCatalog.ts & DistilleryApparatusStation.ts
 * Raid Flasks with Death-Persistence, Copper Alembic Fractional Distillation, and Vapor Yields.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class AlchemicalFlasksCatalog {
  public static readonly FLASKS: ItemDefinition[] = [
    {
      id: 'con_flask_supreme_power',
      name: 'Flask of Supreme Arcane Power',
      description: 'Increases all spell damage by 90 for 2 hours. Effect persists through death.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 20,
      buyPrice: 400,
      sellPrice: 200,
      icon: '🧪✨',
      stats: { attack: 90, mana: 200 }
    },
    {
      id: 'con_flask_titan_bulwark',
      name: 'Flask of the Titan Bulwark',
      description: 'Increases maximum health by 800 and Armor by 200 for 2 hours. Persists through death.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 20,
      buyPrice: 450,
      sellPrice: 225,
      icon: '🧪🛡️',
      stats: { health: 800, defense: 200 }
    }
  ];
}

export interface DistilleryRecipe {
  id: string;
  name: string;
  herbIngredients: Array<{ itemId: string; count: number }>;
  optimalBoilingTempCelsius: number;
  resultingFlask: ItemDefinition;
}

export class DistilleryApparatusStation {
  public static distillFlask(
    recipe: DistilleryRecipe,
    appliedTempCelsius: number,
    inv: Inventory
  ): { success: boolean; purityYieldPct: number } {
    for (const ing of recipe.herbIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) {
        return { success: false, purityYieldPct: 0 };
      }
    }

    const tempDiff = Math.abs(appliedTempCelsius - recipe.optimalBoilingTempCelsius);
    if (tempDiff > 15) {
      return { success: false, purityYieldPct: 0 }; // Burned or undercooked
    }

    for (const ing of recipe.herbIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    const purity = Math.max(0.7, 1.0 - tempDiff * 0.02);
    inv.addItem(recipe.resultingFlask, 1);

    return { success: true, purityYieldPct: purity };
  }
}
