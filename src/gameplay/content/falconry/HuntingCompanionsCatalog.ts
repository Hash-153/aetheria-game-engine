/**
 * HuntingCompanionsCatalog.ts & FalconryPerchWorkbench.ts
 * Hunting Raptors, Falconry Gauntlets, Prey Keen Sight Detection, and Talon Strikes.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface HuntingRaptor {
  id: string;
  name: string;
  keenSightRadiusMeters: number;
  talonStrikeDamage: number;
  flightEnduranceSeconds: number;
  itemDef: ItemDefinition;
}

export class HuntingCompanionsCatalog {
  public static readonly RAPTORS: HuntingRaptor[] = [
    {
      id: 'rap_imperial_golden_eagle',
      name: 'Imperial Golden Hunting Eagle',
      keenSightRadiusMeters: 120.0,
      talonStrikeDamage: 180,
      flightEnduranceSeconds: 45.0,
      itemDef: {
        id: 'rap_golden_eagle_item',
        name: 'Imperial Golden Hunting Eagle',
        description: 'Soars high above, marking all hidden enemies and dive-bombing priority targets.',
        category: ItemCategory.ACCESSORY,
        rarity: ItemRarity.EPIC,
        maxStack: 1,
        buyPrice: 1200,
        sellPrice: 600,
        icon: '🦅✨',
        stats: { attack: 45, speed: 20 }
      }
    },
    {
      id: 'rap_shadow_panther_cub',
      name: 'Shadow Panther Stalker',
      keenSightRadiusMeters: 60.0,
      talonStrikeDamage: 220,
      flightEnduranceSeconds: 0, // Ground pet
      itemDef: {
        id: 'rap_panther_cub_item',
        name: 'Shadow Panther Stalker',
        description: 'Prowls silently in stealth, pouncing on isolated foes for 220 critical bleed damage.',
        category: ItemCategory.ACCESSORY,
        rarity: ItemRarity.LEGENDARY,
        maxStack: 1,
        buyPrice: 1800,
        sellPrice: 900,
        icon: '🐆🌑',
        stats: { attack: 60, critical: 25 }
      }
    }
  ];
}

export interface FalconryRecipe {
  id: string;
  name: string;
  leatherAndFeatherIngredients: Array<{ itemId: string; count: number }>;
  resultingCompanion: HuntingRaptor;
  tamingBondScore: number;
}

export class FalconryPerchWorkbench {
  public static trainCompanion(recipe: FalconryRecipe, inv: Inventory): boolean {
    for (const ing of recipe.leatherAndFeatherIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.leatherAndFeatherIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingCompanion.itemDef, 1);
    return true;
  }
}
