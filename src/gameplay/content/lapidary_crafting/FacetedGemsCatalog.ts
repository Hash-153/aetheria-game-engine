/**
 * FacetedGemsCatalog.ts & LapidaryFacetingDopBench.ts
 * Faceted Gemstones, Prismatic Titan Diamonds, Dop Stick Faceting, and Lapidary Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class FacetedGemsCatalog {
  public static readonly GEMS: ItemDefinition[] = [
    {
      id: 'mat_diamond_prismatic_titan',
      name: 'Flawless Diamond of the Prismatic Titan',
      description: '57-facet brilliant cut diamond; when socketed, reduces incoming magic damage by 25% and adds +15% critical strike chance.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 10,
      buyPrice: 3300,
      sellPrice: 1650,
      icon: '💎✨'
    },
    {
      id: 'acc_signet_flawless_brilliant',
      name: 'Signet Ring of the Flawless Brilliant',
      description: 'Increases all healing and health regeneration by 35% and boosts maximum health by +400.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2800,
      sellPrice: 1400,
      icon: '💍💎',
      stats: { health: 400, defense: 60 }
    }
  ];
}

export interface LapidaryRecipe {
  id: string;
  name: string;
  roughCrystalIngredients: Array<{ itemId: string; count: number }>;
  resultingGem: ItemDefinition;
  facetingPrecisionAngleScore: number;
}

export class LapidaryFacetingDopBench {
  public static facetRoughGem(recipe: LapidaryRecipe, inv: Inventory): boolean {
    for (const ing of recipe.roughCrystalIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.roughCrystalIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingGem, 1);
    return true;
  }
}
