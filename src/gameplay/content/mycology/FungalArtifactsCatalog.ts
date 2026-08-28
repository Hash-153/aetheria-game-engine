/**
 * FungalArtifactsCatalog.ts & MycologyInoculationStation.ts
 * Fungal Artifacts, Spore Bombs, Ghost Hyphae Lanterns, and Agar Inoculation Stations.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class FungalArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'arm_cap_titan_mycologist',
      name: 'Cap of the Titan Mycologist',
      description: 'Glows with bioluminescent hyphae; grants permanent subterranean night vision and +50 poison resistance.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 1900,
      sellPrice: 950,
      icon: '🍄✨',
      stats: { defense: 70, mana: 200 }
    },
    {
      id: 'con_spore_bomb_hallucinogen',
      name: 'Spore Bomb of Hallucinogenic Fog',
      description: 'Explodes into an 8-meter purple spore cloud that confuses enemies, causing them to attack each other for 6 seconds.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.RARE,
      maxStack: 10,
      buyPrice: 220,
      sellPrice: 110,
      icon: '💣🟣',
      stats: { attack: 35 }
    }
  ];
}

export interface MycologyRecipe {
  id: string;
  name: string;
  sporeAndAgarIngredients: Array<{ itemId: string; count: number }>;
  resultingArtifact: ItemDefinition;
  myceliumColonizationScore: number;
}

export class MycologyInoculationStation {
  public static inoculateCulture(recipe: MycologyRecipe, inv: Inventory): boolean {
    for (const ing of recipe.sporeAndAgarIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.sporeAndAgarIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingArtifact, 1);
    return true;
  }
}
