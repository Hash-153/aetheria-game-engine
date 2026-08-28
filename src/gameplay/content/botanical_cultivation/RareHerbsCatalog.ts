/**
 * RareHerbsCatalog.ts & BotanicalHydroponicsStation.ts
 * Rare Enchanted Herbs, Mandrake Screamers, Hydroponic Nutrient pH, and Cross-Pollination.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class RareHerbsCatalog {
  public static readonly HERBS: ItemDefinition[] = [
    {
      id: 'mat_astral_orchid',
      name: 'Blooming Astral Orchid',
      description: 'Glows with celestial starlight; regenerates 25 mana per second when brewed into tea.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.EPIC,
      maxStack: 20,
      buyPrice: 350,
      sellPrice: 175,
      icon: '🌺✨'
    },
    {
      id: 'acc_mandrake_root_amulet',
      name: 'Screaming Mandrake Root Talisman',
      description: 'When health falls below 20%, releases a sonic mandrake scream that disorients and stuns all nearby foes for 3 seconds.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2800,
      sellPrice: 1400,
      icon: '🪴🔊',
      stats: { health: 300, defense: 40 }
    }
  ];
}

export interface HerbGraftingRecipe {
  id: string;
  name: string;
  seedAndSoilIngredients: Array<{ itemId: string; count: number }>;
  resultingPlant: ItemDefinition;
  hydroponicPhLevel: number;
}

export class BotanicalHydroponicsStation {
  public static cultivateRareHerb(recipe: HerbGraftingRecipe, inv: Inventory): boolean {
    for (const ing of recipe.seedAndSoilIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.seedAndSoilIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingPlant, 1);
    return true;
  }
}
