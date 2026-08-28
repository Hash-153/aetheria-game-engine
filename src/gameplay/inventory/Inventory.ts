/**
 * Inventory.ts
 * Grid-based Inventory component with stacking, auto-sorting, and slot management.
 */

import { Component } from '../../core/ecs/Component';
import { ItemDefinition, ItemStack } from './Item';

export class Inventory implements Component {
  public slots: (ItemStack | null)[];
  public capacity: number;
  public gold: number = 0;

  constructor(capacity: number = 32) {
    this.capacity = capacity;
    this.slots = new Array(capacity).fill(null);
  }

  public addItem(item: ItemDefinition, quantity: number = 1): number {
    let remaining = quantity;

    // 1. Try to stack on existing items
    if (item.maxStack > 1) {
      for (let i = 0; i < this.capacity; i++) {
        const slot = this.slots[i];
        if (slot && slot.item.id === item.id && slot.quantity < item.maxStack) {
          const space = item.maxStack - slot.quantity;
          const toAdd = Math.min(space, remaining);
          slot.quantity += toAdd;
          remaining -= toAdd;
          if (remaining <= 0) return 0;
        }
      }
    }

    // 2. Put into empty slots
    for (let i = 0; i < this.capacity; i++) {
      if (this.slots[i] === null) {
        const toAdd = Math.min(item.maxStack, remaining);
        this.slots[i] = { item, quantity: toAdd };
        remaining -= toAdd;
        if (remaining <= 0) return 0;
      }
    }

    return remaining; // Uncollected items if inventory full
  }

  public removeItem(itemId: string, quantity: number = 1): boolean {
    let needed = quantity;

    for (let i = 0; i < this.capacity; i++) {
      const slot = this.slots[i];
      if (slot && slot.item.id === itemId) {
        if (slot.quantity > needed) {
          slot.quantity -= needed;
          return true;
        } else {
          needed -= slot.quantity;
          this.slots[i] = null;
          if (needed <= 0) return true;
        }
      }
    }

    return needed <= 0;
  }

  public getItemCount(itemId: string): number {
    let count = 0;
    for (const slot of this.slots) {
      if (slot && slot.item.id === itemId) {
        count += slot.quantity;
      }
    }
    return count;
  }

  public sort(): void {
    const items = this.slots.filter(s => s !== null) as ItemStack[];
    items.sort((a, b) => a.item.category.localeCompare(b.item.category) || a.item.name.localeCompare(b.item.name));
    this.slots.fill(null);
    for (let i = 0; i < items.length; i++) {
      this.slots[i] = items[i];
    }
  }
}
