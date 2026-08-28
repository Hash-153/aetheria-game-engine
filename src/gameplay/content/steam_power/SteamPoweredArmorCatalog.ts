/**
 * SteamPoweredArmorCatalog.ts & PneumaticBoilerWorkbench.ts
 * Steam-Powered Colossus Exoskeletons, Impact Drills, and Pneumatic Workbench Crafting.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class SteamPoweredArmorCatalog {
  public static readonly ARMOR: ItemDefinition[] = [
    {
      id: 'arm_steam_colossus_harness',
      name: 'Steam-Powered Colossus Exoskeleton',
      description: 'Back-mounted steam pistons grant +150 physical attack power and unlock seismic ground slams.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 4200,
      sellPrice: 2100,
      icon: '🦾⚙️',
      stats: { attack: 150, defense: 110, health: 400 }
    },
    {
      id: 'wep_pneumatic_impact_drill',
      name: 'Pneumatic Steam Impact Drill',
      description: 'High-RPM rotary brass drill head that pierces through enemy heavy armor with 50% armor penetration.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2200,
      sellPrice: 1100,
      icon: '🪛💥',
      stats: { attack: 120, critical: 25 }
    }
  ];
}

export interface BoilerRecipe {
  id: string;
  name: string;
  brassAndPistonIngredients: Array<{ itemId: string; count: number }>;
  resultingGear: ItemDefinition;
  steamPressureSealScore: number;
}

export class PneumaticBoilerWorkbench {
  public static buildSteamMachine(recipe: BoilerRecipe, inv: Inventory): boolean {
    for (const ing of recipe.brassAndPistonIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.brassAndPistonIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingGear, 1);
    return true;
  }
}
