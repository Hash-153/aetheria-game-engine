/**
 * ChronometerArtifactsCatalog.ts & HorologyJeweledBench.ts
 * Temporal Hourglasses, Balance Wheels of Stasis, and Jeweled Horology Watchmaking.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class ChronometerArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'acc_hourglass_epoch_titan',
      name: 'Hourglass of the Epoch Titan',
      description: 'Activates a 10-meter temporal stasis bubble slowing enemy speed and projectile velocity by 75% for 8 seconds.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 6500,
      sellPrice: 3250,
      icon: '⏳⌛',
      stats: { mana: 500, speed: 30 }
    },
    {
      id: 'acc_jeweled_balance_wheel',
      name: 'Synthetic Ruby Balance Wheel',
      description: 'Increases all action and spell casting haste by 20% and reduces cooldowns by 15%.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3400,
      sellPrice: 1700,
      icon: '⚙️💎',
      stats: { speed: 20, critical: 15 }
    }
  ];
}

export interface HorologyRecipe {
  id: string;
  name: string;
  rubyAndSpringIngredients: Array<{ itemId: string; count: number }>;
  resultingArtifact: ItemDefinition;
  hairspringPoisingScore: number;
}

export class HorologyJeweledBench {
  public static assembleChronometer(recipe: HorologyRecipe, inv: Inventory): boolean {
    for (const ing of recipe.rubyAndSpringIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.rubyAndSpringIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingArtifact, 1);
    return true;
  }
}
