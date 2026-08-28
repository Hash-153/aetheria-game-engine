/**
 * CryoArtifactsCatalog.ts & IvoryCarvingScrimshawBench.ts
 * Carved Mammoth Ivory Relics, Glacial Bows, Scrimshaw Burins, and Cryo Carving Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class CryoArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'wep_bow_glacial_hunter',
      name: 'Bow of the Glacial Hunter',
      description: 'Carved from prehistoric mammoth ivory; arrows inflict 50% movement slow and deal 120 frost damage.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3200,
      sellPrice: 1600,
      icon: '🏹❄️',
      stats: { attack: 115, critical: 30 }
    },
    {
      id: 'acc_talisman_cryostasis',
      name: 'Talisman of Permanent Cryostasis',
      description: 'Grants total immunity to frostbite, freezing, and hypothermia, increasing maximum mana by 300.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2100,
      sellPrice: 1050,
      icon: '🧿🧊',
      stats: { defense: 60, mana: 300 }
    }
  ];
}

export interface ScrimshawRecipe {
  id: string;
  name: string;
  ivoryAndSinewIngredients: Array<{ itemId: string; count: number }>;
  resultingArtifact: ItemDefinition;
  scrimshawDetailScore: number;
}

export class IvoryCarvingScrimshawBench {
  public static carveIvoryArtifact(recipe: ScrimshawRecipe, inv: Inventory): boolean {
    for (const ing of recipe.ivoryAndSinewIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.ivoryAndSinewIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingArtifact, 1);
    return true;
  }
}
