/**
 * ChthonicRelicsCatalog.ts & SoulCoinMintingForge.ts
 * Underworld Obols, Helm of Hades Invisibility, and Spectral Coin Minting Forges.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { Inventory } from '../../inventory/Inventory';

export class ChthonicRelicsCatalog {
  public static readonly RELICS: ItemDefinition[] = [
    {
      id: 'arm_helm_of_hades',
      name: 'Helm of Hades Shadow Invisibility',
      description: 'Shrouds the wearer in complete intangible shadow invisibility while crouched.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 15000,
      sellPrice: 7500,
      icon: '🪖🌑',
      stats: { defense: 120, speed: 30, critical: 25 }
    },
    {
      id: 'acc_charon_golden_obol',
      name: 'Minted Obol of the Styx Ferryman',
      description: 'Prevents all experience and gold loss upon death, resurrecting the player at the nearest ferry dock.',
      category: ItemCategory.ACCESSORY,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 5,
      buyPrice: 3500,
      sellPrice: 1750,
      icon: '🪙👻'
    }
  ];
}

export interface CoinMintingRecipe {
  id: string;
  name: string;
  spectralGoldIngredients: Array<{ itemId: string; count: number }>;
  resultingRelic: ItemDefinition;
  mintingStampingPressureTons: number;
}

export class SoulCoinMintingForge {
  public static mintSoulCoin(recipe: CoinMintingRecipe, inv: Inventory): boolean {
    for (const ing of recipe.spectralGoldIngredients) {
      if (inv.getItemCount(ing.itemId) < ing.count) return false;
    }

    for (const ing of recipe.spectralGoldIngredients) {
      inv.removeItem(ing.itemId, ing.count);
    }

    inv.addItem(recipe.resultingRelic, 1);
    return true;
  }
}
