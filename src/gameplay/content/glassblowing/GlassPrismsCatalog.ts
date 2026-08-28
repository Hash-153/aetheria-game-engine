/**
 * GlassPrismsCatalog.ts & GlassblowingFurnaceStation.ts
 * Enchanted Optical Prisms, Chromatic Spell Refraction, Quartz Silica Annealing, and Lens Polishing.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class GlassPrismsCatalog {
  public static readonly PRISMS: ItemDefinition[] = [
    {
      id: 'acc_chromatic_prism',
      name: 'Prism of Chromatic Radiance',
      description: 'Splits all single-target elemental spells into 3 refracted rainbow beams.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1600,
      sellPrice: 800,
      icon: '💎🌈',
      stats: { attack: 65, mana: 250, critical: 15 }
    },
    {
      id: 'acc_true_sight_lens',
      name: 'Ocular Lens of True Sight',
      description: 'Reveals all invisible stealth stalkers and hidden illusions within 40 meters.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2200,
      sellPrice: 1100,
      icon: '🔍👁️',
      stats: { mana: 300, critical: 20 }
    }
  ];
}

export interface GlassRecipe {
  id: string;
  name: string;
  quartzSilicaSandIngredients: Array<{ itemId: string; count: number }>;
  resultingPrism: ItemDefinition;
  annealingScore: number;
}

export class GlassblowingFurnaceStation {
  public static blowGlassLens(recipe: GlassRecipe, inv: Inventory): boolean {
    for (const ing of recipe.quartzSilicaSandIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.quartzSilicaSandIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingPrism, 1);
    return true;
  }
}
