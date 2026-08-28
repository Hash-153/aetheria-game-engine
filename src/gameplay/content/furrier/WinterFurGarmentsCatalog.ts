/**
 * WinterFurGarmentsCatalog.ts & FurriersTanningFrameStation.ts
 * Arctic Fur Parkas, Yeti Pelt Cloaks, Hypothermia Immunity, and Tanning Frames.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class WinterFurGarmentsCatalog {
  public static readonly GARMENTS: ItemDefinition[] = [
    {
      id: 'arm_yeti_pelt_parka',
      name: 'Yeti Pelt Winter Parka',
      description: 'Insulated with thick white yeti fur; grants total immunity to hypothermia and freezing blizzards.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1400,
      sellPrice: 700,
      icon: '🧥❄️',
      stats: { defense: 85, health: 300 }
    },
    {
      id: 'arm_mammoth_snowshoes',
      name: 'Mammoth-Leather Snowshoes',
      description: 'Prevents slipping on frozen ice and increases movement speed on snow by 35%.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 600,
      sellPrice: 300,
      icon: '🥾❄️',
      stats: { speed: 35, defense: 40 }
    }
  ];
}

export interface FurrierRecipe {
  id: string;
  name: string;
  peltIngredients: Array<{ itemId: string; count: number }>;
  resultingGarment: ItemDefinition;
  fleshingScrapeScore: number;
}

export class FurriersTanningFrameStation {
  public static craftWinterGarment(recipe: FurrierRecipe, inv: Inventory): boolean {
    for (const ing of recipe.peltIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.peltIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingGarment, 1);
    return true;
  }
}
