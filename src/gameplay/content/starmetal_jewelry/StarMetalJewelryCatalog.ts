/**
 * StarMetalJewelryCatalog.ts & StarMetalLapidaryBench.ts
 * Meteoritic Star-Metal Jewelry, Solstice Crowns, Pulsar Cores, and Cosmic Gem Tuning.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class StarMetalJewelryCatalog {
  public static readonly JEWELRY: ItemDefinition[] = [
    {
      id: 'crw_solstice_titan',
      name: 'Crown of the Solstice Titan',
      description: 'Forged from fallen stellar iron; reduces all spell cooldowns by 25%.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3800,
      sellPrice: 1900,
      icon: '👑⭐',
      stats: { attack: 80, mana: 350, speed: 20 }
    },
    {
      id: 'rng_supernova_band',
      name: 'Signet Ring of the Supernova',
      description: 'Critical spell hits trigger a stellar burst dealing 80 solar damage to all surrounding enemies.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2400,
      sellPrice: 1200,
      icon: '💍💥',
      stats: { attack: 60, critical: 25 }
    }
  ];
}

export interface StarMetalRecipe {
  id: string;
  name: string;
  meteoriteIngotIngredients: Array<{ itemId: string; count: number }>;
  resultingJewelry: ItemDefinition;
  stellarResonanceScore: number;
}

export class StarMetalLapidaryBench {
  public static forgeStarMetalJewelry(recipe: StarMetalRecipe, inv: Inventory): boolean {
    for (const ing of recipe.meteoriteIngotIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.meteoriteIngotIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingJewelry, 1);
    return true;
  }
}
