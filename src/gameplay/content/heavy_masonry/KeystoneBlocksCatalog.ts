/**
 * KeystoneBlocksCatalog.ts & MasonryChiselWorkbench.ts
 * Fortress Keystones, Granite Ashlar Dressing, Mortise Interlocking, and Masonry Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class KeystoneBlocksCatalog {
  public static readonly BLOCKS: ItemDefinition[] = [
    {
      id: 'mat_keystone_fortress_titan',
      name: 'Keystone of the Fortress Titan',
      description: 'Massive dressed granite keystone; fortifies guild gatehouses with +5,000 extra health.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 5,
      buyPrice: 3200,
      sellPrice: 1600,
      icon: '🏛️🧱'
    },
    {
      id: 'acc_plinth_unshakable_fortitude',
      name: 'Granite Plinth of Unshakable Fortitude',
      description: 'Grants +140 physical armor and reduces all incoming siege and crushing damage by 35%.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3600,
      sellPrice: 1800,
      icon: '🗿🛡️',
      stats: { defense: 140, health: 400 }
    }
  ];
}

export interface MasonryRecipe {
  id: string;
  name: string;
  graniteAndMortarIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  ashlarDressingPrecisionScore: number;
}

export class MasonryChiselWorkbench {
  public static dressKeystone(recipe: MasonryRecipe, inv: Inventory): boolean {
    for (const ing of recipe.graniteAndMortarIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.graniteAndMortarIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
