/**
 * SacredJewelryCatalog.ts & JewelryLapidaryMatrix.ts
 * Sacred Rings, Amulets, Talismans, Gold Bezel Settings, and Prong Tension Harmonics.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class SacredJewelryCatalog {
  public static readonly JEWELRY: ItemDefinition[] = [
    {
      id: 'rng_sun_titan_band',
      name: 'Signet Band of the Sun Titan',
      description: 'Emits a blinding radiant aura that burns nearby undead for 40 Holy damage per second.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 3500,
      sellPrice: 1750,
      icon: '💍☀️',
      stats: { attack: 75, health: 250, critical: 15 }
    },
    {
      id: 'aml_celestial_void_pendant',
      name: 'Pendant of the Celestial Void',
      description: 'Increases all shadow and void spell damage by 30% and absorbs 1 fatal attack every 10 minutes.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 4000,
      sellPrice: 2000,
      icon: '📿🌌',
      stats: { mana: 450, critical: 25 }
    }
  ];
}

export interface JewelrySettingRecipe {
  id: string;
  name: string;
  goldOrPlatinumIngots: Array<{ itemId: string; count: number }>;
  gemId: string;
  resultingJewelry: ItemDefinition;
  prongTensionScore: number; // 0 to 100
}

export class JewelryLapidaryMatrix {
  public static forgeJewelry(recipe: JewelrySettingRecipe, inv: Inventory): boolean {
    for (const ing of recipe.goldOrPlatinumIngots) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }
    if (inv.getItemCount(recipe.gemId) < 1) return false;

    // Consume materials
    for (const ing of recipe.goldOrPlatinumIngots) {
      inv.removeItem(ing.itemId, ing.count);
    }
    inv.removeItem(recipe.gemId, 1);

    inv.addItem(recipe.resultingJewelry, 1);
    return true;
  }
}
