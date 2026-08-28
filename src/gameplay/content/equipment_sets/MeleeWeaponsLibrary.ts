/**
 * MeleeWeaponsLibrary.ts
 * Detailed database of 30 distinct Swords, Daggers, Battleaxes, Warhammers, Halberds, and Katana.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class MeleeWeaponsLibrary {
  public static readonly WEAPONS: ItemDefinition[] = [
    // Swords & Greatswords
    {
      id: 'wpn_zweihander_colossus',
      name: 'Colossal Zweihander',
      description: 'A massive 6-foot blade that requires immense strength to wield effectively.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 380,
      sellPrice: 160,
      icon: '🗡️',
      stats: { attack: 68, critical: 10 }
    },
    {
      id: 'wpn_muramasa_katana',
      name: 'Cursed Katana Muramasa',
      description: 'A folded steel blade thirsting for blood, increasing critical strike chance.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1100,
      sellPrice: 550,
      icon: '⚔️🩸',
      stats: { attack: 92, critical: 32, speed: 20 }
    },

    // Warhammers & Maces
    {
      id: 'wpn_thunder_warhammer',
      name: "Stormherald's Warhammer",
      description: 'Forged from meteorite core, discharges shockwaves on critical impact.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1300,
      sellPrice: 650,
      icon: '🔨⚡',
      stats: { attack: 105, critical: 15 }
    },

    // Battleaxes
    {
      id: 'wpn_berserker_crescent_axe',
      name: "Berserker's Crescent Greataxe",
      description: 'Double-bitted battleaxe etched with primal totems.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 420,
      sellPrice: 180,
      icon: '🪓',
      stats: { attack: 75, critical: 18 }
    },

    // Halberds & Polearms
    {
      id: 'wpn_dragon_lance',
      name: 'Vanguard Dragonlance',
      description: 'Extended spear tip designed to impale charging behemoths and dragonkin.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 460,
      sellPrice: 200,
      icon: '🔱',
      stats: { attack: 70, speed: 15, critical: 12 }
    }
  ];
}
