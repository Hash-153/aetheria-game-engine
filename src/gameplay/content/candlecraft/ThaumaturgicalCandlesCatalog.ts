/**
 * ThaumaturgicalCandlesCatalog.ts & CandlePouringStation.ts
 * Enchanted Ritual Candles, Beeswax Tallow Pouring, and Demon Deterrent Aroma Diffusion.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface RitualCandle {
  id: string;
  name: string;
  burnDurationMinutes: number;
  lightRadiusMeters: number;
  buffType: 'MANA_REGEN' | 'DEMON_WARD' | 'LUCK';
  buffValuePct: number;
  itemDef: ItemDefinition;
}

export class ThaumaturgicalCandlesCatalog {
  public static readonly CANDLES: RitualCandle[] = [
    {
      id: 'cnd_warding_sage',
      name: 'Candle of the Necromantic Ward',
      burnDurationMinutes: 60,
      lightRadiusMeters: 25.0,
      buffType: 'DEMON_WARD',
      buffValuePct: 30.0,
      itemDef: {
        id: 'cnd_warding_sage_item',
        name: 'Candle of the Necromantic Ward',
        description: 'Emits lavender smoke that repels undead and demons, reducing their damage by 30%.',
        category: ItemCategory.CONSUMABLE,
        rarity: ItemRarity.RARE,
        maxStack: 20,
        buyPrice: 120,
        sellPrice: 60,
        icon: '🕯️💜'
      }
    },
    {
      id: 'cnd_astral_clarity',
      name: 'Candle of Astral Clarity',
      burnDurationMinutes: 45,
      lightRadiusMeters: 30.0,
      buffType: 'MANA_REGEN',
      buffValuePct: 50.0,
      itemDef: {
        id: 'cnd_astral_clarity_item',
        name: 'Candle of Astral Clarity',
        description: 'Increases nearby players mana regeneration rate by 50% for 45 minutes.',
        category: ItemCategory.CONSUMABLE,
        rarity: ItemRarity.EPIC,
        maxStack: 20,
        buyPrice: 200,
        sellPrice: 100,
        icon: '🕯️✨'
      }
    }
  ];
}

export interface CandleRecipe {
  id: string;
  name: string;
  waxIngredients: Array<{ itemId: string; count: number }>;
  resultingCandle: RitualCandle;
  meltingTempCelsius: number;
}

export class CandlePouringStation {
  public static pourCandle(recipe: CandleRecipe, inv: Inventory): boolean {
    for (const ing of recipe.waxIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.waxIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingCandle.itemDef, 1);
    return true;
  }
}
