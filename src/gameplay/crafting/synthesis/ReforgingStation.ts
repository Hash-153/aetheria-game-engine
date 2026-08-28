/**
 * ReforgingStation.ts
 * Station for rerolling unwanted item affixes into desired stats using crafting dust.
 */

import { ItemDefinition } from '../../inventory/Item';
import { Inventory } from '../../inventory/Inventory';
import { AffixCatalog } from '../../content/AffixCatalog';
import { MathUtils } from '../../../core/math/MathUtils';

export class ReforgingStation {
  public static rerollStats(item: ItemDefinition, inventory: Inventory, costGold: number = 100): boolean {
    if (inventory.gold < costGold || !item.stats) return false;

    inventory.gold -= costGold;

    // Reroll single random stat
    const keys = Object.keys(item.stats);
    if (keys.length > 0) {
      const randomKey = keys[MathUtils.randomInt(0, keys.length - 1)];
      const delta = MathUtils.randomInt(-5, 15);
      item.stats[randomKey] = Math.max(1, (item.stats[randomKey] || 0) + delta);
    }

    return true;
  }
}
