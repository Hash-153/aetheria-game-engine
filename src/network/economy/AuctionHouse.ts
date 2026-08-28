/**
 * AuctionHouse.ts & PlayerTradeSession.ts
 * Multiplayer Auction House Economy and Secure Double-Lock Direct Player Trading.
 */

import { ItemDefinition } from '../../gameplay/inventory/Item';
import { Inventory } from '../../gameplay/inventory/Inventory';

export interface AuctionListing {
  id: string;
  sellerId: string;
  sellerName: string;
  item: ItemDefinition;
  quantity: number;
  bidPrice: number;
  buyoutPrice: number;
  currentBidderId?: string;
  expiresAt: number;
}

export class AuctionHouse {
  public listings: AuctionListing[] = [];
  public houseTaxPct: number = 0.05; // 5% tax

  public createListing(sellerId: string, sellerName: string, item: ItemDefinition, qty: number, bid: number, buyout: number, durationHours: number = 24): AuctionListing {
    const listing: AuctionListing = {
      id: 'auc_' + Math.random().toString(36).substr(2, 9),
      sellerId,
      sellerName,
      item,
      quantity: qty,
      bidPrice: bid,
      buyoutPrice: buyout,
      expiresAt: Date.now() + durationHours * 3600 * 1000
    };

    this.listings.push(listing);
    return listing;
  }

  public placeBid(listingId: string, bidderId: string, amount: number, bidderInv: Inventory): boolean {
    const l = this.listings.find(a => a.id === listingId);
    if (!l || amount <= l.bidPrice || bidderInv.gold < amount) return false;

    bidderInv.gold -= amount;
    l.bidPrice = amount;
    l.currentBidderId = bidderId;
    return true;
  }

  public buyout(listingId: string, buyerId: string, buyerInv: Inventory): boolean {
    const l = this.listings.find(a => a.id === listingId);
    if (!l || buyerInv.gold < l.buyoutPrice) return false;

    buyerInv.gold -= l.buyoutPrice;
    buyerInv.addItem(l.item, l.quantity);

    this.listings = this.listings.filter(a => a.id !== listingId);
    return true;
  }
}

export class PlayerTradeSession {
  public playerA_Id: string;
  public playerB_Id: string;
  public playerA_Gold: number = 0;
  public playerB_Gold: number = 0;
  public playerA_Items: ItemDefinition[] = [];
  public playerB_Items: ItemDefinition[] = [];
  public playerA_Locked: boolean = false;
  public playerB_Locked: boolean = false;
  public isCompleted: boolean = false;

  constructor(pA: string, pB: string) {
    this.playerA_Id = pA;
    this.playerB_Id = pB;
  }

  public setLock(playerId: string, locked: boolean): void {
    if (playerId === this.playerA_Id) this.playerA_Locked = locked;
    if (playerId === this.playerB_Id) this.playerB_Locked = locked;
  }

  public canCompleteTrade(): boolean {
    return this.playerA_Locked && this.playerB_Locked && !this.isCompleted;
  }
}
