/**
 * ClockworkToysCatalog.ts & ToymakerWorkbenchStation.ts
 * Animated Mechanical Decoys, Wind-Up Automaton Pets, Mainspring Tension, and Micro-Gears.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export interface ClockworkToy {
  id: string;
  name: string;
  mainspringMaxTensionTurns: number;
  decoyDurationSeconds: number;
  threatTauntRadiusMeters: number;
  itemDef: ItemDefinition;
}

export class ClockworkToysCatalog {
  public static readonly TOYS: ClockworkToy[] = [
    {
      id: 'toy_clockwork_jester',
      name: 'Clockwork Jester Decoy',
      mainspringMaxTensionTurns: 10,
      decoyDurationSeconds: 15.0,
      threatTauntRadiusMeters: 20.0,
      itemDef: {
        id: 'toy_jester_item',
        name: 'Clockwork Jester Decoy',
        description: 'Dances and rings brass bells, drawing all enemy aggression for 15 seconds.',
        category: ItemCategory.MISC,
        rarity: ItemRarity.RARE,
        maxStack: 5,
        buyPrice: 150,
        sellPrice: 75,
        icon: '🤡⚙️'
      }
    },
    {
      id: 'toy_brass_songbird',
      name: 'Mechanical Brass Songbird',
      mainspringMaxTensionTurns: 12,
      decoyDurationSeconds: 60.0,
      threatTauntRadiusMeters: 0.0, // Non-combat companion
      itemDef: {
        id: 'toy_songbird_item',
        name: 'Mechanical Brass Songbird',
        description: 'Perches on the shoulder, singing melodic tunes that boost player movement speed by 10%.',
        category: ItemCategory.ACCESSORY,
        rarity: ItemRarity.EPIC,
        maxStack: 1,
        buyPrice: 500,
        sellPrice: 250,
        icon: '🐦⚙️',
        stats: { speed: 10 }
      }
    }
  ];
}

export interface ToyRecipe {
  id: string;
  name: string;
  brassAndGearIngredients: Array<{ itemId: string; count: number }>;
  resultingToy: ClockworkToy;
  escapementBalanceScore: number;
}

export class ToymakerWorkbenchStation {
  public static assembleToy(recipe: ToyRecipe, inv: Inventory): boolean {
    for (const ing of recipe.brassAndGearIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.brassAndGearIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingToy.itemDef, 1);
    return true;
  }
}
