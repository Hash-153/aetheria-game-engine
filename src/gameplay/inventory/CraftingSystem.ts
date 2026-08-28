/**
 * CraftingSystem.ts
 * Alchemy and Blacksmithing crafting engine with ingredient checking and recipe discovery.
 */

import { ItemDefinition } from './Item';
import { Inventory } from './Inventory';

export interface CraftingIngredient {
  itemId: string;
  quantity: number;
}

export interface CraftingRecipe {
  id: string;
  name: string;
  resultItem: ItemDefinition;
  resultQuantity: number;
  ingredients: CraftingIngredient[];
  requiredLevel: number;
}

export class CraftingSystem {
  public recipes: Map<string, CraftingRecipe> = new Map();

  public registerRecipe(recipe: CraftingRecipe): void {
    this.recipes.set(recipe.id, recipe);
  }

  public canCraft(recipe: CraftingRecipe, inventory: Inventory): boolean {
    for (const ing of recipe.ingredients) {
      if (inventory.getItemCount(ing.itemId) < ing.quantity) {
        return false;
      }
    }
    return true;
  }

  public craft(recipe: CraftingRecipe, inventory: Inventory): boolean {
    if (!this.canCraft(recipe, inventory)) return false;

    // Consume ingredients
    for (const ing of recipe.ingredients) {
      inventory.removeItem(ing.itemId, ing.quantity);
    }

    // Add crafted result
    inventory.addItem(recipe.resultItem, recipe.resultQuantity);
    return true;
  }
}
