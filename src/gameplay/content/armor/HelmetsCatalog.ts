/**
 * HelmetsCatalog.ts & ChestplatesCatalog.ts
 * Deep database of Helmets, Greathelms, Robes, Cuirasses, and Crowns.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class HelmetsCatalog {
  public static readonly HELMETS: ItemDefinition[] = [
    {
      id: 'hlm_leather_cap',
      name: 'Padded Leather Cap',
      description: 'Simple quilted cap dampening minor blows.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 10,
      sellPrice: 4,
      icon: '🧢',
      stats: { defense: 4 }
    },
    {
      id: 'hlm_knight_visored_sallet',
      name: 'Knightly Visored Sallet',
      description: 'Polished steel helmet with adjustable visor slit.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.UNCOMMON,
      maxStack: 1,
      buyPrice: 55,
      sellPrice: 22,
      icon: '🪖',
      stats: { defense: 18, health: 30 }
    },
    {
      id: 'hlm_crown_of_the_undying',
      name: 'Diadem of the Lich Monarch',
      description: 'A crown of bone and necrotic gems that grants immunity to fear.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1500,
      sellPrice: 750,
      icon: '👑💀',
      stats: { defense: 50, mana: 250, critical: 15 }
    }
  ];
}

export class ChestplatesCatalog {
  public static readonly CHESTPLATES: ItemDefinition[] = [
    {
      id: 'chs_quilted_doublet',
      name: 'Heavy Quilted Doublet',
      description: 'Layered linen doublet protecting torso.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 20,
      sellPrice: 8,
      icon: '🥋',
      stats: { defense: 8 }
    },
    {
      id: 'chs_aegis_of_the_immortal',
      name: 'Aegis of the Immortal Titan',
      description: 'A colossal plate forged in stellar fire that periodically grants damage absorption shields.',
      category: ItemCategory.ARMOR,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 4500,
      sellPrice: 2250,
      icon: '🛡️✨',
      stats: { defense: 180, health: 600 }
    }
  ];
}
