/**
 * PitchArtifactsCatalog.ts & BitumenDistillationStation.ts
 * Bituminous Armors, Greek Fire Flasks, Fractional Retort Condensation, and Pitch Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class PitchArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'con_flask_eternal_greek_fire',
      name: 'Flask of Eternal Greek Fire',
      description: 'Creates a lasting 12-meter burning naphtha lake dealing 90 fire damage per second for 10 seconds.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 5,
      buyPrice: 2800,
      sellPrice: 1400,
      icon: '🧪🔥',
      stats: { attack: 90 }
    },
    {
      id: 'arm_greaves_tar_behemoth',
      name: 'Greaves of the Tar Behemoth',
      description: 'Molded from hardened petroleum bitumen; grants complete immunity to movement slow and grounding traps.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2100,
      sellPrice: 1050,
      icon: '🥾🛢️',
      stats: { defense: 80, health: 250 }
    }
  ];
}

export interface DistillationRecipe {
  id: string;
  name: string;
  bitumenAndSulfurIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  retortCondenserTempCelsius: number;
}

export class BitumenDistillationStation {
  public static distillPitchFlask(recipe: DistillationRecipe, inv: Inventory): boolean {
    for (const ing of recipe.bitumenAndSulfurIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.bitumenAndSulfurIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
