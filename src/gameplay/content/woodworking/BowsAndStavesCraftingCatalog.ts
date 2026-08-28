/**
 * BowsAndStavesCraftingCatalog.ts & CarpentryWorkbenchStation.ts
 * Enchanted Wooden Weapons, Bowyer Recurve Bending, and Fletcher Arrow Crafting.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class BowsAndStavesCraftingCatalog {
  public static readonly WEAPONS: ItemDefinition[] = [
    {
      id: 'bow_windrunner_longbow',
      name: 'Windrunner Yew Longbow',
      description: 'Carved from heartwood of ancient yew; increases projectile velocity by 30%.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1800,
      sellPrice: 900,
      icon: '🏹🍃',
      stats: { attack: 280, speed: 45, critical: 25 }
    },
    {
      id: 'stf_elder_astral_staff',
      name: 'Elder Astral Arch-Staff',
      description: 'Channeled through ancient elder wood; increases all elemental spell damage by 25%.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2000,
      sellPrice: 1000,
      icon: '🪄✨',
      stats: { attack: 150, mana: 400, critical: 20 }
    }
  ];
}

export interface WoodcraftRecipe {
  id: string;
  name: string;
  woodIngredients: Array<{ itemId: string; count: number }>;
  resultingItem: ItemDefinition;
  drawWeightLbs: number;
}

export class CarpentryWorkbenchStation {
  public static craftWoodenItem(recipe: WoodcraftRecipe, inv: Inventory): boolean {
    for (const ing of recipe.woodIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.woodIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingItem, 1);
    return true;
  }
}
