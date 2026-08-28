/**
 * StoneSculpturesCatalog.ts & MasonryChiselWorkbench.ts
 * Enchanted Stone Statues, Territory Buff Auras, Diamond Chisel Carving, and Granite Masonry.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface StoneMonument {
  id: string;
  name: string;
  buffType: 'EXPERIENCE' | 'ATTACK' | 'DEFENSE' | 'HARVESTING';
  auraRadiusMeters: number;
  buffMagnitudePct: number;
  itemDef: ItemDefinition;
}

export class StoneSculpturesCatalog {
  public static readonly MONUMENTS: StoneMonument[] = [
    {
      id: 'mon_victorious_paladin',
      name: 'Monument of the Victorious Paladin',
      buffType: 'ATTACK',
      auraRadiusMeters: 50.0,
      buffMagnitudePct: 15.0,
      itemDef: {
        id: 'mon_paladin_item',
        name: 'Monument of the Victorious Paladin',
        description: 'Increases all ally attack damage by 15% within a 50m radius.',
        category: ItemCategory.MISC,
        rarity: ItemRarity.EPIC,
        maxStack: 1,
        buyPrice: 2500,
        sellPrice: 1250,
        icon: '🗿⚔️'
      }
    },
    {
      id: 'mon_astral_dawn_obelisk',
      name: 'Obelisk of the Astral Dawn',
      buffType: 'EXPERIENCE',
      auraRadiusMeters: 60.0,
      buffMagnitudePct: 20.0,
      itemDef: {
        id: 'mon_obelisk_item',
        name: 'Obelisk of the Astral Dawn',
        description: 'Grants +20% bonus combat experience to all players within 60m.',
        category: ItemCategory.MISC,
        rarity: ItemRarity.LEGENDARY,
        maxStack: 1,
        buyPrice: 4000,
        sellPrice: 2000,
        icon: '🗿✨'
      }
    }
  ];
}

export interface MasonryRecipe {
  id: string;
  name: string;
  stoneBlocks: Array<{ itemId: string; count: number }>;
  resultingMonument: StoneMonument;
  carvingPrecisionScore: number;
}

export class MasonryChiselWorkbench {
  public static carveMonument(recipe: MasonryRecipe, inv: Inventory): boolean {
    for (const ing of recipe.stoneBlocks) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.stoneBlocks) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingMonument.itemDef, 1);
    return true;
  }
}
