/**
 * CulinaryRecipesCatalog.ts & CookingCampfire.ts
 * Enchanted Cooking Dishes, Well-Fed Long-Duration Buffs, and Campfire Roasting Mechanics.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface FoodRecipe {
  id: string;
  name: string;
  ingredients: Array<{ itemId: string; count: number }>;
  buffStat: string;
  buffAmount: number;
  durationSec: number;
  resultingItem: ItemDefinition;
}

export class CulinaryRecipesCatalog {
  public static readonly RECIPES: FoodRecipe[] = [
    {
      id: 'food_dragon_ribs',
      name: 'Dragonfire Roasted Ribs',
      ingredients: [
        { itemId: 'mat_dragon_meat', count: 2 },
        { itemId: 'mat_spicy_peppers', count: 3 }
      ],
      buffStat: 'attack',
      buffAmount: 40,
      durationSec: 3600,
      resultingItem: {
        id: 'con_dragon_ribs',
        name: 'Dragonfire Roasted Ribs',
        description: 'Grants +40 Attack for 1 hour.',
        category: ItemCategory.CONSUMABLE,
        rarity: ItemRarity.EPIC,
        maxStack: 20,
        buyPrice: 150,
        sellPrice: 75,
        icon: '🍖🔥'
      }
    },
    {
      id: 'food_frostfin_caviar',
      name: 'Frostfin Royal Caviar',
      ingredients: [
        { itemId: 'fish_abyssal_angler', count: 1 },
        { itemId: 'mat_sea_salt', count: 2 }
      ],
      buffStat: 'critical',
      buffAmount: 18,
      durationSec: 3600,
      resultingItem: {
        id: 'con_frostfin_caviar',
        name: 'Frostfin Royal Caviar',
        description: 'Grants +18 Critical Strike Rating for 1 hour.',
        category: ItemCategory.CONSUMABLE,
        rarity: ItemRarity.EPIC,
        maxStack: 20,
        buyPrice: 200,
        sellPrice: 100,
        icon: '🍱❄️'
      }
    }
  ];
}

export class CookingCampfire {
  public static cookRecipe(recipe: FoodRecipe, inventory: Inventory): boolean {
    // Check if player has all required ingredients
    for (const ing of recipe.ingredients) {
      if (inventory.getItemCount(ing.itemId) < ing.count) {
        return false;
      }
    }

    // Consume ingredients
    for (const ing of recipe.ingredients) {
      inventory.removeItem(ing.itemId, ing.count);
    }

    // Add cooked food
    inventory.addItem(recipe.resultingItem, 1);
    return true;
  }
}
