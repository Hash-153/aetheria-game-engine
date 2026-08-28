/**
 * RelicFusionEngine.ts & TransmutationCube.ts
 * Gem Relic Fusion and Horadric-style Transmutation Recipe Engine.
 */

import { ItemDefinition } from '../../inventory/Item';
import { Inventory } from '../../inventory/Inventory';

export class RelicFusionEngine {
  public static fuseGems(gemId: string, inventory: Inventory, costGold: number = 200): ItemDefinition | null {
    if (inventory.getItemCount(gemId) < 3 || inventory.gold < costGold) {
      return null;
    }

    inventory.removeItem(gemId, 3);
    inventory.gold -= costGold;

    // Upgrade gem tier
    return {
      id: gemId.replace('flawed', 'flawless'),
      name: 'Flawless Royal Gem',
      description: 'Upgraded through alchemical relic fusion.',
      category: 3, // MISC
      rarity: 'Legendary' as any,
      maxStack: 99,
      buyPrice: 600,
      sellPrice: 300,
      icon: '💎✨'
    };
  }
}

export interface TransmutationRecipe {
  inputIds: string[];
  outputItem: ItemDefinition;
  goldCost: number;
}

export class TransmutationCube {
  public static recipes: TransmutationRecipe[] = [];

  public static registerRecipe(recipe: TransmutationRecipe): void {
    this.recipes.push(recipe);
  }

  public static transmute(inventory: Inventory, items: string[]): ItemDefinition | null {
    for (const recipe of this.recipes) {
      const match = recipe.inputIds.every(id => items.includes(id));
      if (match && inventory.gold >= recipe.goldCost) {
        inventory.gold -= recipe.goldCost;
        inventory.addItem(recipe.outputItem, 1);
        return recipe.outputItem;
      }
    }
    return null;
  }
}
