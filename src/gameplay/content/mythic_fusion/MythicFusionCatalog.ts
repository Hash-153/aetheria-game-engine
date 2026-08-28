/**
 * MythicFusionCatalog.ts & AlchemicalTransmutationCircle.ts
 * 3-Item Mythic Relic Fusion, Astral Catalysts, and Geometric Transmutation Stability Matrices.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class MythicFusionCatalog {
  public static readonly MYTHIC_ITEMS: ItemDefinition[] = [
    {
      id: 'wpn_neptune_sunken_trident',
      name: 'Sunken Trident of the Ocean Titan',
      description: 'Summons tidal whirlpools on strike and allows underwater breathing indefinitely.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 12000,
      sellPrice: 6000,
      icon: '🔱🌊',
      stats: { attack: 450, mana: 300, critical: 30 }
    },
    {
      id: 'arm_dragonlord_aegis',
      name: 'Aegis of the Dragon Sovereign',
      description: 'Reflects 35% of all incoming melee damage back as firestorm shrapnel.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 15000,
      sellPrice: 7500,
      icon: '🛡️🐉',
      stats: { defense: 350, health: 1200 }
    }
  ];
}

export interface FusionRecipe {
  id: string;
  name: string;
  requiredItemIds: [string, string, string]; // 3 Legendary items
  catalystItemId: string; // Astral Catalyst
  resultingMythicItem: ItemDefinition;
  instabilityRiskPct: number;
}

export class AlchemicalTransmutationCircle {
  public static attemptFusion(
    recipe: FusionRecipe,
    inv: Inventory
  ): { success: boolean; backfired: boolean; resultingItem?: ItemDefinition } {
    // Verify 3 base items and catalyst exist in inventory
    for (const reqId of recipe.requiredItemIds) {
      if (inv.getItemCount(reqId) < 1) {
        return { success: false, backfired: false };
      }
    }
    if (inv.getItemCount(recipe.catalystItemId) < 1) {
      return { success: false, backfired: false };
    }

    // Roll for catastrophic instability backfire
    const roll = Math.random();
    if (roll < recipe.instabilityRiskPct) {
      // Consume only the catalyst on failure
      inv.removeItem(recipe.catalystItemId, 1);
      return { success: false, backfired: true };
    }

    // Consume all materials
    for (const reqId of recipe.requiredItemIds) {
      inv.removeItem(reqId, 1);
    }
    inv.removeItem(recipe.catalystItemId, 1);

    inv.addItem(recipe.resultingMythicItem, 1);
    return { success: true, backfired: false, resultingItem: recipe.resultingMythicItem };
  }
}
