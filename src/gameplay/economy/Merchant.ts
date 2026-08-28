/**
 * Merchant.ts
 * NPC Shopkeeper component with wares, buy/sell price multipliers, and restock timers.
 */

import { Component } from '../../core/ecs/Component';
import { ItemDefinition } from '../inventory/Item';
import { Inventory } from '../inventory/Inventory';

export class Merchant implements Component {
  public shopName: string;
  public wares: ItemDefinition[] = [];
  public priceMultiplier: number = 1.0;

  constructor(shopName: string, wares: ItemDefinition[] = [], priceMultiplier: number = 1.0) {
    this.shopName = shopName;
    this.wares = wares;
    this.priceMultiplier = priceMultiplier;
  }

  public buyItem(playerInv: Inventory, item: ItemDefinition): boolean {
    const cost = Math.round(item.buyPrice * this.priceMultiplier);
    if (playerInv.gold < cost) return false;

    const unadded = playerInv.addItem(item, 1);
    if (unadded === 0) {
      playerInv.gold -= cost;
      return true;
    }
    return false;
  }

  public sellItem(playerInv: Inventory, item: ItemDefinition): boolean {
    const payout = Math.round(item.sellPrice);
    if (playerInv.removeItem(item.id, 1)) {
      playerInv.gold += payout;
      return true;
    }
    return false;
  }
}
