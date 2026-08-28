/**
 * BloodVialsCatalog.ts & HemomancyDistilleryStation.ts
 * Vampiric Blood Phials, Crimson Kris Daggers, Hemomancy Distillation, and Lifesteal Mechanics.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class BloodVialsCatalog {
  public static readonly VIALS: ItemDefinition[] = [
    {
      id: 'con_vampire_lord_phial',
      name: 'Phial of the Primordial Vampire Lord',
      description: 'Drink to gain +35% Lifesteal and immunity to bleed and poison effects for 30 minutes.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.EPIC,
      maxStack: 10,
      buyPrice: 600,
      sellPrice: 300,
      icon: '🧪🩸',
      stats: { attack: 40, critical: 20 }
    },
    {
      id: 'wep_blood_forged_kris',
      name: 'Blood-Forged Sanguine Kris',
      description: 'Each critical strike heals the wielder for 50 health and inflicts stacking arterial hemorrhage.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3800,
      sellPrice: 1900,
      icon: '🗡️🩸',
      stats: { attack: 95, critical: 30, speed: 15 }
    }
  ];
}

export interface HemomancyRecipe {
  id: string;
  name: string;
  bloodIngredients: Array<{ itemId: string; count: number }>;
  resultingProduct: ItemDefinition;
  distillationPurityScore: number;
}

export class HemomancyDistilleryStation {
  public static distillBloodPotion(recipe: HemomancyRecipe, inv: Inventory): boolean {
    for (const ing of recipe.bloodIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.bloodIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingProduct, 1);
    return true;
  }
}
