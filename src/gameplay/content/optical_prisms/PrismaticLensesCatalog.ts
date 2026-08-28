/**
 * PrismaticLensesCatalog.ts & OpticalGrindingWorkbench.ts
 * Optical Prisms, Solar Laser Lenses, Spell Reflection, and Diamond Grinding Wheels.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class PrismaticLensesCatalog {
  public static readonly LENSES: ItemDefinition[] = [
    {
      id: 'acc_lens_solar_prism',
      name: 'Focused Lens of the Solar Prism',
      description: 'Focuses ambient sunlight into a piercing laser beam dealing 180 radiant damage per second.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3600,
      sellPrice: 1800,
      icon: '🔍☀️',
      stats: { attack: 90, critical: 25 }
    },
    {
      id: 'arm_cloak_optical_reflection',
      name: 'Cloak of Total Optical Reflection',
      description: 'Grants a 30% chance to reflect hostile enemy spells directly back at the caster.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2400,
      sellPrice: 1200,
      icon: '🧥🪞',
      stats: { defense: 75, mana: 250 }
    }
  ];
}

export interface OpticalRecipe {
  id: string;
  name: string;
  quartzAndDiamondIngredients: Array<{ itemId: string; count: number }>;
  resultingLens: ItemDefinition;
  focalLengthPrecisionScore: number;
}

export class OpticalGrindingWorkbench {
  public static grindPrismLens(recipe: OpticalRecipe, inv: Inventory): boolean {
    for (const ing of recipe.quartzAndDiamondIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.quartzAndDiamondIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingLens, 1);
    return true;
  }
}
