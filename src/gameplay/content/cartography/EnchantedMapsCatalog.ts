/**
 * CartographyPaperMill.ts & EnchantedMapsCatalog.ts
 * Paper Mill Pulp Crafting, Enchanted Dungeon Maps, and Teleportation Scrolls.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class EnchantedMapsCatalog {
  public static readonly MAPS: ItemDefinition[] = [
    {
      id: 'con_map_hidden_titan_vaults',
      name: 'Map of the Hidden Titan Vaults',
      description: 'Reveals all subterranean secret rooms, treasure vaults, and boss spawn chambers on the local continent.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 5,
      buyPrice: 2600,
      sellPrice: 1300,
      icon: '🗺️✨'
    },
    {
      id: 'con_scroll_instant_teleport',
      name: 'Scroll of Instant Citadel Teleportation',
      description: 'Instantly teleports the party directly to the safety of the capital citadel courtyard.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.EPIC,
      maxStack: 10,
      buyPrice: 600,
      sellPrice: 300,
      icon: '📜🌀'
    }
  ];
}

export interface PaperRecipe {
  id: string;
  name: string;
  celluloseAndInkIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  parchmentCalenderingScore: number;
}

export class CartographyPaperMill {
  public static millParchmentMap(recipe: PaperRecipe, inv: Inventory): boolean {
    for (const ing of recipe.celluloseAndInkIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.celluloseAndInkIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
