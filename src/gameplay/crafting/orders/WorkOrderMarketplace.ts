/**
 * WorkOrderMarketplace.ts
 * Public & Guild Work Order Commission Marketplace
 * Production work order marketplace, commission escrow, and recrafting matrices.
 */

export interface CraftOrder {
  orderId: string;
  customerName: string;
  recipeId: string;
  tipGold: number;
  crafterFee: number;
  providedMaterials: { id: string; count: number }[];
  isFulfilled: boolean;
  fulfilledBy?: string;
}

export class WorkOrderMarketplace {
  public activeOrders = new Map<string, CraftOrder>();

  constructor() {
    this.seedOrders();
  }

  private seedOrders(): void {
    for (let i = 1; i <= 10; i++) {
      const id = 'order_' + i;
      this.activeOrders.set(id, {
        orderId: id,
        customerName: 'Adventurer ' + i,
        recipeId: 'recipe_mythic_' + i,
        tipGold: 250 * i,
        crafterFee: 50,
        providedMaterials: [{ id: 'mat_mythic_ingot', count: i * 2 }],
        isFulfilled: false
      });
    }
  }

  public fulfillOrder(orderId: string, crafterName: string): number {
    const order = this.activeOrders.get(orderId);
    if (!order || order.isFulfilled) return 0;
    order.isFulfilled = true;
    order.fulfilledBy = crafterName;
    return order.tipGold;
  }
}
