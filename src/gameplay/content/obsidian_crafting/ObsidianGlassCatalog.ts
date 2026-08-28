/**
 * ObsidianGlassCatalog.ts & ObsidianAnnealingLehrStation.ts
 * Obsidian Razor Daggers, Tempered Glass Shields, Annealing Lehrs, and Glass Crafting.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class ObsidianGlassCatalog {
  public static readonly GLASS_ITEMS: ItemDefinition[] = [
    {
      id: 'wep_dagger_obsidian_razor',
      name: 'Dagger of the Obsidian Razor',
      description: 'Flaked to molecular sharpness; critical strikes inflict severe lacerating bleed, dealing 150 damage over 6 seconds.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2900,
      sellPrice: 1450,
      icon: '🗡️🖤',
      stats: { attack: 112, critical: 35 }
    },
    {
      id: 'arm_shield_vitreous_tempered',
      name: 'Shield of Tempered Vitreous Glass',
      description: 'Annealed against thermal shock; grants a 30% chance to reflect hostile enemy spell projectiles directly back.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2200,
      sellPrice: 1100,
      icon: '🛡️🪞',
      stats: { defense: 95, mana: 200 }
    }
  ];
}

export interface GlassRecipe {
  id: string;
  name: string;
  obsidianAndSilverIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  annealingCoolingRateDegPerMin: number;
}

export class ObsidianAnnealingLehrStation {
  public static annealGlassProduct(recipe: GlassRecipe, inv: Inventory): boolean {
    for (const ing of recipe.obsidianAndSilverIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.obsidianAndSilverIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
