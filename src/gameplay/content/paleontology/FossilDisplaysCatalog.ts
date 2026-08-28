/**
 * FossilDisplaysCatalog.ts & FossilReconstructionWorkbench.ts
 * Museum Fossil Displays, Petrified Amber Hearts, Armature Reassembly, and Prestige Buffs.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class FossilDisplaysCatalog {
  public static readonly FOSSILS: ItemDefinition[] = [
    {
      id: 'fos_primordial_dreadwing',
      name: 'Fossilized Dreadwing Skeleton Display',
      description: 'Fully reconstructed 15-meter fossil skeleton; grants guild members +5% Dragon Slayer damage.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 12000,
      sellPrice: 6000,
      icon: '🦖🏛️'
    },
    {
      id: 'acc_petrified_amber_heart',
      name: 'Petrified Amber Heart Talisman',
      description: 'Ancient fossilized resin containing primordial tree sap; increases maximum health by 350.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3000,
      sellPrice: 1500,
      icon: '💎💛',
      stats: { health: 350, defense: 45 }
    }
  ];
}

export interface FossilRecipe {
  id: string;
  name: string;
  boneFragmentIngredients: Array<{ itemId: string; count: number }>;
  resultingDisplay: ItemDefinition;
  plasterCastIntegrityScore: number;
}

export class FossilReconstructionWorkbench {
  public static reassembleFossil(recipe: FossilRecipe, inv: Inventory): boolean {
    for (const ing of recipe.boneFragmentIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.boneFragmentIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingDisplay, 1);
    return true;
  }
}
