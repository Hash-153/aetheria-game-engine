/**
 * BlacksmithForge.ts, EnchantingAltar.ts & GemSocketing.ts
 * Deep Item Upgrade, Socketing, Disenchanting, and Reforging Systems.
 */

import { ItemDefinition } from '../inventory/Item';
import { Inventory } from '../inventory/Inventory';

export class BlacksmithForge {
  public static upgradeItem(item: ItemDefinition, inventory: Inventory, costOre: number = 10): boolean {
    if (inventory.getItemCount('mat_iron_ore') < costOre) return false;

    inventory.removeItem('mat_iron_ore', costOre);
    if (!item.stats) item.stats = {};

    if (item.stats.attack) item.stats.attack = Math.round(item.stats.attack * 1.15);
    if (item.stats.defense) item.stats.defense = Math.round(item.stats.defense * 1.15);
    if (item.stats.health) item.stats.health = Math.round(item.stats.health * 1.15);

    return true;
  }
}

export class EnchantingAltar {
  public static disenchant(item: ItemDefinition, inventory: Inventory): { dustYield: number } {
    const yieldAmount = item.rarity === 'Legendary' ? 25 : item.rarity === 'Rare' ? 10 : 3;
    inventory.gold += yieldAmount * 15; // Material conversion
    return { dustYield: yieldAmount };
  }

  public static applyGlyph(item: ItemDefinition, glyphName: string, statBonus: { stat: string; value: number }): void {
    if (!item.stats) item.stats = {};
    (item.stats as any)[statBonus.stat] = ((item.stats as any)[statBonus.stat] || 0) + statBonus.value;
  }
}

export enum GemType {
  RUBY = 'Ruby',       // Fire / Health
  SAPPHIRE = 'Sapphire', // Ice / Mana
  TOPAZ = 'Topaz',     // Lightning / Attack Speed
  EMERALD = 'Emerald', // Poison / Critical Chance
  DIAMOND = 'Diamond'  // All Resistance / Defense
}

export class GemSocketing {
  public static socketGem(item: ItemDefinition, gem: GemType): void {
    if (!item.stats) item.stats = {};

    switch (gem) {
      case GemType.RUBY:
        item.stats.health = (item.stats.health || 0) + 80;
        item.stats.attack = (item.stats.attack || 0) + 15;
        break;
      case GemType.SAPPHIRE:
        item.stats.mana = (item.stats.mana || 0) + 60;
        break;
      case GemType.TOPAZ:
        item.stats.speed = (item.stats.speed || 0) + 12;
        break;
      case GemType.EMERALD:
        item.stats.critical = (item.stats.critical || 0) + 8;
        break;
      case GemType.DIAMOND:
        item.stats.defense = (item.stats.defense || 0) + 35;
        break;
    }
  }
}
