/**
 * AeronautGearCatalog.ts & AeronautRiggingStation.ts
 * Enchanted Sky Gliders, Pneumatic Grapples, Parachutes, and Rigging Crafting Stations.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class AeronautGearCatalog {
  public static readonly GEAR: ItemDefinition[] = [
    {
      id: 'arm_stratosphere_wings',
      name: 'Wings of the Stratosphere Sovereign',
      description: 'Allows continuous high-speed aerial gliding with zero fall damage and +40% flight velocity.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3200,
      sellPrice: 1600,
      icon: '🪽☁️',
      stats: { speed: 40, defense: 50 }
    },
    {
      id: 'acc_pneumatic_grapple',
      name: 'Pneumatic Steam Grapple Cannon',
      description: 'Fires a high-tension steel cable up to 60 meters, pulling the player rapidly to target terrain.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1400,
      sellPrice: 700,
      icon: '⚓💨',
      stats: { speed: 25, attack: 30 }
    }
  ];
}

export interface RiggingRecipe {
  id: string;
  name: string;
  silkAndStrutIngredients: Array<{ itemId: string; count: number }>;
  resultingGear: ItemDefinition;
  windTunnelBalanceScore: number;
}

export class AeronautRiggingStation {
  public static craftAeronautGear(recipe: RiggingRecipe, inv: Inventory): boolean {
    for (const ing of recipe.silkAndStrutIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.silkAndStrutIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingGear, 1);
    return true;
  }
}
