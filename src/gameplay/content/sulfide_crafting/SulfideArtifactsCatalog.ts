/**
 * SulfideArtifactsCatalog.ts & HydrothermalPressureReactionChamber.ts
 * Chalcopyrite Armors, Hydrothermal Tridents, Autoclave Smelting, and Sulfide Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class SulfideArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'arm_cuirass_abyssal_smoker',
      name: 'Cuirass of the Abyssal Smoker',
      description: 'Forged from deep hydrothermal chalcopyrite; grants 100% immunity to underwater drowning and crushing pressure.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 3400,
      sellPrice: 1700,
      icon: '🤿🛡️',
      stats: { defense: 135, health: 380 }
    },
    {
      id: 'wep_trident_chemosynthetic',
      name: 'Trident of Chemosynthetic Vitality',
      description: 'Attacks siphon hydrothermal mineral energy, restoring 8% of damage dealt as player health.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3000,
      sellPrice: 1500,
      icon: '🔱⚡',
      stats: { attack: 118, speed: 20 }
    }
  ];
}

export interface SulfideRecipe {
  id: string;
  name: string;
  chalcopyriteAndPyriteIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  autoclavePressureAtm: number;
}

export class HydrothermalPressureReactionChamber {
  public static forgeSulfideAlloy(recipe: SulfideRecipe, inv: Inventory): boolean {
    for (const ing of recipe.chalcopyriteAndPyriteIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.chalcopyriteAndPyriteIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
