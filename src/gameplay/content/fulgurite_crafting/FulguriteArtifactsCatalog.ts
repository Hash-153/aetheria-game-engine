/**
 * FulguriteArtifactsCatalog.ts & GlassBlowingSolarForgeStation.ts
 * Fulgurite Glass Scimitars, Dune Strider Boots, Solar Parabolic Forges, and Glassblowing.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class FulguriteArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'wep_scimitar_sun_mirage',
      name: 'Scimitar of the Sun Mirage',
      description: 'Forged from petrified lightning fulgurite glass; attacks create an optical sand mirage increasing dodge chance by 35%.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2900,
      sellPrice: 1450,
      icon: '🗡️✨',
      stats: { attack: 110, speed: 25 }
    },
    {
      id: 'arm_boots_dune_strider',
      name: 'Boots of the Dune Strider',
      description: 'Grants total immunity to quicksand sinkholes and increases movement speed on desert sand by 40%.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1800,
      sellPrice: 900,
      icon: '👢🏜️',
      stats: { defense: 55, speed: 40 }
    }
  ];
}

export interface FulguriteRecipe {
  id: string;
  name: string;
  fulguriteAndSandIngredients: Array<{ itemId: string; count: number }>;
  resultingArtifact: ItemDefinition;
  solarAnnealingTempKelvin: number;
}

export class GlassBlowingSolarForgeStation {
  public static forgeFulguriteGlass(recipe: FulguriteRecipe, inv: Inventory): boolean {
    for (const ing of recipe.fulguriteAndSandIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.fulguriteAndSandIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingArtifact, 1);
    return true;
  }
}
