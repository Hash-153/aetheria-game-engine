/**
 * Equipment.ts
 * Character equipment slots and cumulative gear attribute calculation.
 */

import { Component } from '../../core/ecs/Component';
import { ItemDefinition } from './Item';

export enum EquipSlot {
  MAIN_HAND = 'mainHand',
  OFF_HAND = 'offHand',
  HELMET = 'helmet',
  CHEST = 'chest',
  BOOTS = 'boots',
  AMULET = 'amulet',
  RING = 'ring'
}

export class Equipment implements Component {
  public slots: Map<EquipSlot, ItemDefinition | null> = new Map([
    [EquipSlot.MAIN_HAND, null],
    [EquipSlot.OFF_HAND, null],
    [EquipSlot.HELMET, null],
    [EquipSlot.CHEST, null],
    [EquipSlot.BOOTS, null],
    [EquipSlot.AMULET, null],
    [EquipSlot.RING, null]
  ]);

  public equip(slot: EquipSlot, item: ItemDefinition): ItemDefinition | null {
    const previous = this.slots.get(slot) || null;
    this.slots.set(slot, item);
    return previous;
  }

  public unequip(slot: EquipSlot): ItemDefinition | null {
    const item = this.slots.get(slot) || null;
    this.slots.set(slot, null);
    return item;
  }

  public getTotalBonus(stat: 'attack' | 'defense' | 'health' | 'mana' | 'speed' | 'critical'): number {
    let sum = 0;
    for (const item of this.slots.values()) {
      if (item && item.stats && (item.stats as any)[stat]) {
        sum += (item.stats as any)[stat];
      }
    }
    return sum;
  }
}
