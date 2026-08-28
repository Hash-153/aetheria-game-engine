/**
 * ExplosiveFlasksCatalog.ts & BombFusingWorkbench.ts
 * Throwable Alchemical Explosives, Fuse Burn Timers, Blast Radii, and Demolition Shaping.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface ExplosiveBomb {
  id: string;
  name: string;
  fuseDurationSec: number;
  blastRadiusMeters: number;
  blastDamage: number;
  shrapnelFragmentsCount: number;
  itemDef: ItemDefinition;
}

export class ExplosiveFlasksCatalog {
  public static readonly BOMBS: ExplosiveBomb[] = [
    {
      id: 'bmb_brimstone_cluster',
      name: 'Brimstone Cluster Demolition Bomb',
      fuseDurationSec: 2.0,
      blastRadiusMeters: 12.0,
      blastDamage: 320,
      shrapnelFragmentsCount: 16,
      itemDef: {
        id: 'bmb_brimstone_cluster_item',
        name: 'Brimstone Cluster Demolition Bomb',
        description: 'Detonates after 2s into 16 burning shrapnel fragments.',
        category: ItemCategory.CONSUMABLE,
        rarity: ItemRarity.EPIC,
        maxStack: 20,
        buyPrice: 180,
        sellPrice: 90,
        icon: '💣🔥'
      }
    },
    {
      id: 'bmb_dark_matter_singularity',
      name: 'Dark Matter Singularity Bomb',
      fuseDurationSec: 1.5,
      blastRadiusMeters: 18.0,
      blastDamage: 550,
      shrapnelFragmentsCount: 0, // Pure gravitational implosion
      itemDef: {
        id: 'bmb_singularity_item',
        name: 'Dark Matter Singularity Bomb',
        description: 'Creates a localized gravitational black hole that pulls all enemies inward.',
        category: ItemCategory.CONSUMABLE,
        rarity: ItemRarity.LEGENDARY,
        maxStack: 10,
        buyPrice: 600,
        sellPrice: 300,
        icon: '💣🌌'
      }
    }
  ];
}

export interface BombRecipe {
  id: string;
  name: string;
  powderAndWaxIngredients: Array<{ itemId: string; count: number }>;
  resultingBomb: ExplosiveBomb;
}

export class BombFusingWorkbench {
  public static assembleBomb(recipe: BombRecipe, inv: Inventory): boolean {
    for (const ing of recipe.powderAndWaxIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.powderAndWaxIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingBomb.itemDef, 1);
    return true;
  }
}
