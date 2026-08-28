/**
 * MegalithicTalismansCatalog.ts & MegalithicMasonryAnvil.ts
 * Megalithic Sarsen Talismans, Ogham Inscriptions, Granite Splitting, and Ley-Line Wards.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class MegalithicTalismansCatalog {
  public static readonly TALISMANS: ItemDefinition[] = [
    {
      id: 'acc_sarsen_standing_stone',
      name: 'Talisman of the Sarsen Standing Stones',
      description: 'Carved from ancient monolith bedrock; increases physical defense by 110 and prevents knockback.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1700,
      sellPrice: 850,
      icon: '🗿🛡️',
      stats: { defense: 110, health: 300 }
    },
    {
      id: 'acc_dolmen_earth_core',
      name: 'Dolmen Core of the Earth Titan',
      description: 'Taking heavy damage triggers a seismic shockwave dealing 140 earth damage and stunning nearby enemies for 2 seconds.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3400,
      sellPrice: 1700,
      icon: '🪨⚡',
      stats: { defense: 85, attack: 50 }
    }
  ];
}

export interface MegalithicRecipe {
  id: string;
  name: string;
  graniteAndRuneIngredients: Array<{ itemId: string; count: number }>;
  resultingTalisman: ItemDefinition;
  oghamChiselPrecisionScore: number;
}

export class MegalithicMasonryAnvil {
  public static craftMegalithicTalisman(recipe: MegalithicRecipe, inv: Inventory): boolean {
    for (const ing of recipe.graniteAndRuneIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.graniteAndRuneIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingTalisman, 1);
    return true;
  }
}
