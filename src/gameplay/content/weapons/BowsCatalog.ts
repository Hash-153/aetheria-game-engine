/**
 * BowsCatalog.ts & StavesCatalog.ts
 * Deep database of Longbows, Recurve Bows, Crossbows, and Arcane Spellcasting Staves.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class BowsCatalog {
  public static readonly BOWS: ItemDefinition[] = [
    {
      id: 'bow_yew_longbow',
      name: 'Yew Wood Hunting Longbow',
      description: 'Flexible yew bow with exceptional draw weight.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 25,
      sellPrice: 10,
      icon: '🏹',
      stats: { attack: 15, speed: 10 }
    },
    {
      id: 'bow_windrunner_falcon',
      name: 'Windrunner Falcon Bow',
      description: 'Elven composite bow whose arrows whistle through the wind without drop-off.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.RARE,
      maxStack: 1,
      buyPrice: 340,
      sellPrice: 150,
      icon: '🏹✨',
      stats: { attack: 52, speed: 25, critical: 14 }
    }
  ];
}

export class StavesCatalog {
  public static readonly STAVES: ItemDefinition[] = [
    {
      id: 'stf_apprentice_wand',
      name: "Apprentice's Focus Wand",
      description: 'Oak wand tipped with a cloudy quartz crystal.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 20,
      sellPrice: 8,
      icon: '🪄',
      stats: { attack: 8, mana: 30 }
    },
    {
      id: 'stf_archmage_astral_staff',
      name: 'Grand Astral Spire Staff',
      description: 'Topped with a hovering celestial sphere of pure magical energy.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1400,
      sellPrice: 700,
      icon: '🪄🔮',
      stats: { attack: 95, mana: 300, critical: 18 }
    }
  ];
}
