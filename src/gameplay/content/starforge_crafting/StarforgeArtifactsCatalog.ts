/**
 * StarforgeArtifactsCatalog.ts & MagneticPlasmaFusionAnvilStation.ts
 * Celestial Starforge Armors, Collapsing Star Greatswords, Fusion Anvils, and Starforge Crafting.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class StarforgeArtifactsCatalog {
  public static readonly CELESTIAL_ITEMS: ItemDefinition[] = [
    {
      id: 'wep_greatsword_collapsing_stars',
      name: 'Greatsword of Collapsing Stars',
      description: 'Forged in stellar plasma; attacks generate micro-singularities that drag all nearby enemies into the impact zone.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 3600,
      sellPrice: 1800,
      icon: '🗡️✨',
      stats: { attack: 145, critical: 40 }
    },
    {
      id: 'arm_plate_supernova_sovereign',
      name: 'Plate of the Supernova Sovereign',
      description: 'Superconducting magnetic alloy; grants complete immunity to cosmic radiation and absorbs 25% of all physical damage into shield power.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 3800,
      sellPrice: 1900,
      icon: '🛡️🌟',
      stats: { defense: 150, health: 500 }
    }
  ];
}

export interface StarforgeRecipe {
  id: string;
  name: string;
  stellarIngotAndPlasmaIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  magneticFieldTeslaRequired: number;
}

export class MagneticPlasmaFusionAnvilStation {
  public static forgeCelestialArtifact(recipe: StarforgeRecipe, inv: Inventory): boolean {
    for (const ing of recipe.stellarIngotAndPlasmaIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.stellarIngotAndPlasmaIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
