/**
 * AcousticInstrumentsCatalog.ts & LuthierWoodCarvingWorkbench.ts
 * Resonant Lyres, Sonic Blast Horns, Tap-Tuning Soundboards, and Lutherie Workbench.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class AcousticInstrumentsCatalog {
  public static readonly INSTRUMENTS: ItemDefinition[] = [
    {
      id: 'wep_lyre_sirens_call',
      name: 'Resonant Lyre of the Siren\'s Call',
      description: 'Playing harmonic melodies charms nearby enemies and increases party movement and casting haste by 30%.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 2700,
      sellPrice: 1350,
      icon: '🪕🎵',
      stats: { attack: 85, mana: 300 }
    },
    {
      id: 'acc_horn_jericho_resonance',
      name: 'Brass Horn of Jericho Resonance',
      description: 'Emits an acoustic shockwave that shatters enemy shields and armor, reducing defense by 40% for 6 seconds.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 2300,
      sellPrice: 1150,
      icon: '📯💥',
      stats: { attack: 45, critical: 20 }
    }
  ];
}

export interface LutherieRecipe {
  id: string;
  name: string;
  spruceAndGutIngredients: Array<{ itemId: string; count: number }>;
  resultingInstrument: ItemDefinition;
  tapTuningFrequencyHz: number;
}

export class LuthierWoodCarvingWorkbench {
  public static carveInstrument(recipe: LutherieRecipe, inv: Inventory): boolean {
    for (const ing of recipe.spruceAndGutIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.spruceAndGutIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingInstrument, 1);
    return true;
  }
}
