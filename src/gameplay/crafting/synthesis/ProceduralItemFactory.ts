/**
 * ProceduralItemFactory.ts
 * Generates Procedural Weapons, Armor, and Accessories with Affixes, Sockets, and Item Levels.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { AffixCatalog } from '../../content/AffixCatalog';
import { MathUtils } from '../../../core/math/MathUtils';

export class ProceduralItemFactory {
  public static createWeapon(itemLevel: number, rarity: ItemRarity = ItemRarity.RARE): ItemDefinition {
    const baseDamage = Math.round(10 + itemLevel * 4.5);
    const prefixes = AffixCatalog.PREFIXES;
    const suffixes = AffixCatalog.SUFFIXES;

    const prefix = prefixes[MathUtils.randomInt(0, prefixes.length - 1)];
    const suffix = suffixes[MathUtils.randomInt(0, suffixes.length - 1)];

    const name = `${prefix.name} Steel Longsword ${suffix.name}`;
    const stats: Record<string, number> = {
      attack: baseDamage + prefix.value + (suffix.stat === 'attack' ? suffix.value : 0)
    };

    if (suffix.stat !== 'attack') {
      stats[suffix.stat] = suffix.value;
    }

    return {
      id: `proc_wpn_${Date.now()}_${MathUtils.randomInt(100, 999)}`,
      name,
      description: `Item Level ${itemLevel} forged weapon infused with elemental affixes.`,
      category: ItemCategory.WEAPON,
      rarity,
      maxStack: 1,
      buyPrice: itemLevel * 25,
      sellPrice: Math.round(itemLevel * 10),
      icon: '🗡️✨',
      stats
    };
  }

  public static createArmor(itemLevel: number, rarity: ItemRarity = ItemRarity.RARE): ItemDefinition {
    const baseDefense = Math.round(8 + itemLevel * 3.2);
    const prefix = AffixCatalog.PREFIXES[MathUtils.randomInt(0, AffixCatalog.PREFIXES.length - 1)];
    const suffix = AffixCatalog.SUFFIXES[MathUtils.randomInt(0, AffixCatalog.SUFFIXES.length - 1)];

    const name = `${prefix.name} Plate Cuirass ${suffix.name}`;
    const stats: Record<string, number> = {
      defense: baseDefense + (prefix.stat === 'defense' ? prefix.value : 10)
    };

    if (suffix.stat === 'health') {
      stats.health = suffix.value * 2;
    }

    return {
      id: `proc_arm_${Date.now()}_${MathUtils.randomInt(100, 999)}`,
      name,
      description: `Item Level ${itemLevel} armor offering reinforced protection.`,
      category: ItemCategory.ARMOR,
      rarity,
      maxStack: 1,
      buyPrice: itemLevel * 30,
      sellPrice: Math.round(itemLevel * 12),
      icon: '🛡️✨',
      stats
    };
  }
}
