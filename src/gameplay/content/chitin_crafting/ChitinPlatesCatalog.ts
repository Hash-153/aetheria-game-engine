/**
 * ChitinPlatesCatalog.ts & ChitinMoldingFurnace.ts
 * Chitin Heavy Carapaces, Acid Immunity, Hydraulic Pressure Molding, and Chitin Glaives.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class ChitinPlatesCatalog {
  public static readonly PLATES: ItemDefinition[] = [
    {
      id: 'arm_hive_colossus_carapace',
      name: 'Carapace of the Hive Colossus',
      description: 'Grants total immunity to acid hazards and increases physical armor by 120.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3800,
      sellPrice: 1900,
      icon: '🪲🛡️',
      stats: { defense: 120, health: 350 }
    },
    {
      id: 'wep_acid_chitin_glaive',
      name: 'Acid-Coated Chitin Glaive',
      description: 'Attacks spray caustic acid, reducing enemy armor by 30% for 6 seconds.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2200,
      sellPrice: 1100,
      icon: '🪓🧪',
      stats: { attack: 110, critical: 20 }
    }
  ];
}

export interface ChitinRecipe {
  id: string;
  name: string;
  chitinAndResinIngredients: Array<{ itemId: string; count: number }>;
  resultingGear: ItemDefinition;
  moldingPressureTons: number;
}

export class ChitinMoldingFurnace {
  public static moldChitinArmor(recipe: ChitinRecipe, inv: Inventory): boolean {
    for (const ing of recipe.chitinAndResinIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.chitinAndResinIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingGear, 1);
    return true;
  }
}
