/**
 * LootTableGenerator.ts
 * Weighted probabilistic item drop and rarity calculator.
 */

import { MathUtils } from '../core/math/MathUtils';

export enum ItemRarity {
  COMMON = 'Common',
  MAGIC = 'Magic',
  RARE = 'Rare',
  LEGENDARY = 'Legendary',
  MYTHIC = 'Mythic'
}

export interface LootEntry {
  itemId: string;
  weight: number;
  minQuantity: number;
  maxQuantity: number;
}

export interface DroppedLoot {
  itemId: string;
  quantity: number;
  rarity: ItemRarity;
}

export class LootTable {
  public id: string;
  public entries: LootEntry[] = [];
  public rolls: number;

  constructor(id: string, minRolls: number = 1, maxRolls?: number) {
    this.id = id;
    this.rolls = maxRolls !== undefined ? Math.max(minRolls, maxRolls) : minRolls;
  }

  public addEntry(
    itemIdOrEntry: string | { itemId: string; weight: number; minQuantity?: number; maxQuantity?: number; rarity?: any },
    weight: number = 10,
    minQuantity: number = 1,
    maxQuantity: number = 1
  ): this {
    if (typeof itemIdOrEntry === 'object') {
      this.entries.push({
        itemId: itemIdOrEntry.itemId,
        weight: itemIdOrEntry.weight,
        minQuantity: itemIdOrEntry.minQuantity ?? 1,
        maxQuantity: itemIdOrEntry.maxQuantity ?? 1
      });
    } else {
      this.entries.push({ itemId: itemIdOrEntry, weight, minQuantity, maxQuantity });
    }
    return this;
  }

  public roll(magicFind: number = 0): DroppedLoot[] {
    const drops: DroppedLoot[] = [];
    const totalWeight = this.entries.reduce((sum, e) => sum + e.weight, 0);

    for (let r = 0; r < this.rolls; r++) {
      let rand = Math.random() * totalWeight;

      for (const entry of this.entries) {
        if (rand < entry.weight) {
          const qty = MathUtils.randomInt(entry.minQuantity, entry.maxQuantity);
          const rarity = this.rollRarity(magicFind);
          drops.push({ itemId: entry.itemId, quantity: qty, rarity });
          break;
        }
        rand -= entry.weight;
      }
    }

    return drops;
  }

  public rollDrops(magicFind: number = 0): DroppedLoot[] {
    return this.roll(magicFind);
  }

  private rollRarity(magicFind: number): ItemRarity {
    const roll = Math.random() * 100 + magicFind * 0.5;
    if (roll > 98) return ItemRarity.MYTHIC;
    if (roll > 90) return ItemRarity.LEGENDARY;
    if (roll > 75) return ItemRarity.RARE;
    if (roll > 45) return ItemRarity.MAGIC;
    return ItemRarity.COMMON;
  }
}
