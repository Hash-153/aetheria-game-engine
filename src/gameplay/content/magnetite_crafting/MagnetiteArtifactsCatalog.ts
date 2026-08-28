/**
 * MagnetiteArtifactsCatalog.ts & MagneticPolarityInductionBench.ts
 * Magnetite Armors, Projectile Deflection Bucklers, Induction Coils, and Magnetite Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class MagnetiteArtifactsCatalog {
  public static readonly ARTIFACTS: ItemDefinition[] = [
    {
      id: 'arm_plate_magnetic_juggernaut',
      name: 'Plate of the Magnetic Juggernaut',
      description: 'Generates a strong repulsive magnetic dipole; grants a 40% chance to completely deflect metallic physical projectiles.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3500,
      sellPrice: 1750,
      icon: '🧲🛡️',
      stats: { defense: 130, health: 350 }
    },
    {
      id: 'wep_staff_lightning_inductor',
      name: 'Staff of the Lightning Inductor',
      description: 'Channeling electrical lightning spells creates a magnetic vortex pulling all nearby enemies toward the impact point.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2600,
      sellPrice: 1300,
      icon: '⚡🧲',
      stats: { attack: 105, mana: 250 }
    }
  ];
}

export interface MagnetiteRecipe {
  id: string;
  name: string;
  lodestoneAndCopperIngredients: Array<{ itemId: string; count: number }>;
  resultingArtifact: ItemDefinition;
  coilInductionFrequencyKhz: number;
}

export class MagneticPolarityInductionBench {
  public static polarizeMagnetiteGear(recipe: MagnetiteRecipe, inv: Inventory): boolean {
    for (const ing of recipe.lodestoneAndCopperIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.lodestoneAndCopperIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingArtifact, 1);
    return true;
  }
}
