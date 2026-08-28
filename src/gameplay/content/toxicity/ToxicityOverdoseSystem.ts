/**
 * ToxicityOverdoseSystem.ts & DecoctionsCatalog.ts
 * Potion Toxicity Management, Mutagenic Monster Decoctions, and Overdose Health Penalties.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class ToxicityOverdoseSystem {
  public currentToxicityPct: number = 0; // [0, 100%]
  public maxSafeToxicityPct: number = 75.0;

  public drinkPotion(toxicityValue: number): { overdosed: boolean; newToxicity: number } {
    this.currentToxicityPct = Math.min(100.0, this.currentToxicityPct + toxicityValue);
    return {
      overdosed: this.currentToxicityPct > this.maxSafeToxicityPct,
      newToxicity: this.currentToxicityPct
    };
  }

  public cleanseToxicity(): void {
    this.currentToxicityPct = 0;
  }

  /** Computes continuous health decay when toxicity exceeds the 75% safe threshold */
  public computeOverdoseDamage(deltaTimeSec: number): number {
    if (this.currentToxicityPct <= this.maxSafeToxicityPct) return 0;
    const excess = this.currentToxicityPct - this.maxSafeToxicityPct;
    return Math.round(excess * 1.5 * deltaTimeSec);
  }
}

export class DecoctionsCatalog {
  public static readonly DECOCTIONS: ItemDefinition[] = [
    {
      id: 'dec_werewolf_vigor',
      name: 'Werewolf Mutagenic Decoction',
      description: 'Running and sprinting consumes 0 stamina outside combat. +50% Toxicity.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.EPIC,
      maxStack: 5,
      buyPrice: 350,
      sellPrice: 175,
      icon: '🧪🐺',
      stats: { speed: 30 }
    },
    {
      id: 'dec_archgriffin_strike',
      name: 'Archgriffin Vital Strike Decoction',
      description: 'Heavy strong attacks consume all stamina and deal 5% of target total health as bonus damage. +70% Toxicity.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 5,
      buyPrice: 500,
      sellPrice: 250,
      icon: '🧪🦅',
      stats: { attack: 100, critical: 20 }
    }
  ];
}
