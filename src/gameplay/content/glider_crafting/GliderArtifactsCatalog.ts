/**
 * GliderArtifactsCatalog.ts & AeronautWindTunnelBench.ts
 * Aerodynamic Wingsuits, Jet Stream Gliders, Wind Tunnel Testing, and Glider Crafting Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class GliderArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'arm_wingsuit_sky_titan',
      name: 'Wingsuit of the Sky Titan',
      description: 'Stitched with reinforced spider silk aerofoils; grants infinite gliding flight and eliminates 100% of falling damage.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 3100,
      sellPrice: 1550,
      icon: '🪂🦅',
      stats: { defense: 65, speed: 50 }
    },
    {
      id: 'acc_altimeter_stratosphere',
      name: 'Altimeter of Stratospheric Ascent',
      description: 'Increases flight speed by 40% when flying above 1,000 feet altitude and grants resistance to lightning strikes.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2200,
      sellPrice: 1100,
      icon: '🧭☁️',
      stats: { speed: 30, mana: 250 }
    }
  ];
}

export interface GliderRecipe {
  id: string;
  name: string;
  silkAndSparIngredients: Array<{ itemId: string; count: number }>;
  resultingArtifact: ItemDefinition;
  liftToDragRatioScore: number;
}

export class AeronautWindTunnelBench {
  public static calibrateWingsuit(recipe: GliderRecipe, inv: Inventory): boolean {
    for (const ing of recipe.silkAndSparIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.silkAndSparIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingArtifact, 1);
    return true;
  }
}
