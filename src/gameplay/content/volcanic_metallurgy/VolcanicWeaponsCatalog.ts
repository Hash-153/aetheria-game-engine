/**
 * VolcanicWeaponsCatalog.ts & VolcanicBlastForgeStation.ts
 * Volcanic Magma Greataxes, Caldera Shields, Obsidian Quenching, and Blast Forge Stations.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class VolcanicWeaponsCatalog {
  public static readonly WEAPONS: ItemDefinition[] = [
    {
      id: 'wep_magma_behemoth_axe',
      name: 'Greataxe of the Magma Behemoth',
      description: 'Forged in raw volcanic magma; attacks inflict 60 fire burn damage per second for 5 seconds.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 4200,
      sellPrice: 2100,
      icon: '🪓🔥',
      stats: { attack: 135, critical: 25 }
    },
    {
      id: 'arm_volcanic_caldera_shield',
      name: 'Shield of the Volcanic Caldera',
      description: 'Grants total immunity to environmental lava and reflects 45 fire damage to all attackers.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2400,
      sellPrice: 1200,
      icon: '🛡️🌋',
      stats: { defense: 105, health: 300 }
    }
  ];
}

export interface VolcanicRecipe {
  id: string;
  name: string;
  magmaAndObsidianIngredients: Array<{ itemId: string; count: number }>;
  resultingGear: ItemDefinition;
  crucibleHeatKelvin: number;
}

export class VolcanicBlastForgeStation {
  public static forgeVolcanicWeapon(recipe: VolcanicRecipe, inv: Inventory): boolean {
    for (const ing of recipe.magmaAndObsidianIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.magmaAndObsidianIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingGear, 1);
    return true;
  }
}
