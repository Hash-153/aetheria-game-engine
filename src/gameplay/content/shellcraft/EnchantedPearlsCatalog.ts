/**
 * EnchantedPearlsCatalog.ts & ShellcraftingLapidaryWorkbench.ts
 * Enchanted Nautilus Shells, Black Pearls, Abalone Nacre Polishing, and Water Vortex Shields.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class EnchantedPearlsCatalog {
  public static readonly PEARLS: ItemDefinition[] = [
    {
      id: 'acc_abyssal_black_pearl',
      name: 'Black Pearl of the Leviathan Trench',
      description: 'Emits an oceanic aura that absorbs 20% of all incoming spell damage as mana.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3200,
      sellPrice: 1600,
      icon: '🦪🖤',
      stats: { mana: 400, defense: 60, critical: 20 }
    },
    {
      id: 'acc_nautilus_shell_horn',
      name: 'Resonant Conch of Storm Calling',
      description: 'Blow into the shell to summon a raging rainstorm and lightning strikes on surrounding enemies.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1800,
      sellPrice: 900,
      icon: '🐚⚡',
      stats: { attack: 75, critical: 15 }
    }
  ];
}

export interface ShellcraftRecipe {
  id: string;
  name: string;
  shellAndPearlIngredients: Array<{ itemId: string; count: number }>;
  resultingItem: ItemDefinition;
  nacreLusterScore: number;
}

export class ShellcraftingLapidaryWorkbench {
  public static polishShellRelic(recipe: ShellcraftRecipe, inv: Inventory): boolean {
    for (const ing of recipe.shellAndPearlIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.shellAndPearlIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingItem, 1);
    return true;
  }
}
