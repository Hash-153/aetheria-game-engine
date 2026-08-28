/**
 * SkeletalInfusionsCatalog.ts & MarrowExtractionCentrifuge.ts
 * Bone Marrow Elixirs, Skeleton Calcification Hardening, and Centrifuge Separation.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class SkeletalInfusionsCatalog {
  public static readonly ELIXIRS: ItemDefinition[] = [
    {
      id: 'con_elixir_iron_skeleton',
      name: 'Elixir of the Iron Skeleton',
      description: 'Hardens bones into calcified iron; reduces all blunt and crushing damage by 40% for 1 hour.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.EPIC,
      maxStack: 10,
      buyPrice: 300,
      sellPrice: 150,
      icon: '🧪🦴',
      stats: { defense: 90, health: 250 }
    },
    {
      id: 'con_draught_bone_spikes',
      name: 'Draught of Calcified Bone Spikes',
      description: 'Causes sharp bone spikes to erupt from armor when struck, reflecting 40 piercing damage.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.RARE,
      maxStack: 10,
      buyPrice: 220,
      sellPrice: 110,
      icon: '🧪🗡️',
      stats: { attack: 40, defense: 50 }
    }
  ];
}

export interface MarrowRecipe {
  id: string;
  name: string;
  boneIngredients: Array<{ itemId: string; count: number }>;
  centrifugeRpm: number;
  resultingElixir: ItemDefinition;
}

export class MarrowExtractionCentrifuge {
  public static extractMarrowElixir(recipe: MarrowRecipe, inv: Inventory): boolean {
    for (const ing of recipe.boneIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.boneIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingElixir, 1);
    return true;
  }
}
