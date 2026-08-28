/**
 * AxesCatalog.ts & HammersCatalog.ts
 * Deep database of Battleaxes, Warhammers, Maces, Flails, and Greataxes.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class AxesCatalog {
  public static readonly AXES: ItemDefinition[] = [
    {
      id: 'axe_woodcutter_hatchet',
      name: "Woodsman's Iron Hatchet",
      description: 'Simple chopping tool used in frontier lumber mills.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 12,
      sellPrice: 4,
      icon: '🪓',
      stats: { attack: 11, critical: 4 }
    },
    {
      id: 'axe_bearded_waraxe',
      name: 'Viking Bearded Waraxe',
      description: 'Hooked axe blade capable of wrenching away enemy shields.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.UNCOMMON,
      maxStack: 1,
      buyPrice: 70,
      sellPrice: 28,
      icon: '🪓',
      stats: { attack: 28, critical: 8 }
    },
    {
      id: 'axe_berserker_decapitator',
      name: "Berserker's Decapitator",
      description: 'Double-headed heavy axe delivering devastating critical decapitations.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1150,
      sellPrice: 500,
      icon: '🪓🩸',
      stats: { attack: 98, critical: 24 }
    }
  ];
}

export class HammersCatalog {
  public static readonly HAMMERS: ItemDefinition[] = [
    {
      id: 'ham_blacksmith_sledge',
      name: "Apprentice's Heavy Sledge",
      description: 'Heavy blunt mallet that fractures stone and bone.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 18,
      sellPrice: 6,
      icon: '🔨',
      stats: { attack: 14 }
    },
    {
      id: 'ham_meteor_maul',
      name: 'Cataclysm Meteor Maul',
      description: 'Wrought from a meteorite crater, each strike causes ground tremors.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1350,
      sellPrice: 600,
      icon: '🔨💥',
      stats: { attack: 120, defense: 20 }
    }
  ];
}
