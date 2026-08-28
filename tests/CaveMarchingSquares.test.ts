/**
 * CaveMarchingSquares.test.ts & AuctionHouseAndTrade.test.ts
 * Tests for 2D Cave Contouring, Auction Listings, Bidding wars, and Trade Session double locks.
 */

import { MarchingSquaresCaves } from '../src/procgen/caves/MarchingSquaresCaves';
import { AuctionHouse, PlayerTradeSession } from '../src/network/economy/AuctionHouse';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { ItemDefinition } from '../src/gameplay/inventory/Item';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCaveAndAuctionTests(): void {
  console.log('--- Running Cave Marching Squares & Auction Economy Tests ---');

  // 1. Marching Squares Cave Contouring Test
  const grid = [
    [1, 1, 1, 1],
    [1, 0, 0, 1],
    [1, 0, 0, 1],
    [1, 1, 1, 1]
  ];
  const contours = MarchingSquaresCaves.contourGrid(grid, 0.5);
  Assert.isTrue(contours.length >= 4, 'Marching Squares failed to generate cave wall contour perimeter');

  // 2. Auction House Listing & Buyout Test
  const ah = new AuctionHouse();
  const testItem: ItemDefinition = {
    id: 'test_sword',
    name: 'Gladiator Sword',
    description: '',
    category: 0,
    rarity: 'Rare' as any,
    maxStack: 1,
    buyPrice: 100,
    sellPrice: 50,
    icon: '🗡️'
  };

  const listing = ah.createListing('seller_1', 'Torvin', testItem, 1, 50, 150);
  Assert.isTrue(ah.listings.length === 1, 'Auction listing creation failed');

  const buyerInv = new Inventory(10);
  buyerInv.gold = 300;
  const bought = ah.buyout(listing.id, 'buyer_1', buyerInv);
  Assert.isTrue(bought, 'Auction buyout transaction failed');
  Assert.isTrue(buyerInv.gold === 150, 'Auction buyout failed to deduct 150 gold from buyer');
  Assert.isTrue(ah.listings.length === 0, 'Bought out listing was not removed from auction house');

  // 3. Player Trade Session Double-Lock Test
  const trade = new PlayerTradeSession('playerA', 'playerB');
  Assert.isTrue(!trade.canCompleteTrade(), 'Trade should not complete without locks');
  trade.setLock('playerA', true);
  Assert.isTrue(!trade.canCompleteTrade(), 'Trade should not complete with only 1 player locked');
  trade.setLock('playerB', true);
  Assert.isTrue(trade.canCompleteTrade(), 'Trade should be ready when both players locked');

  console.log('✓ All Cave Marching Squares & Auction Economy tests passed successfully.');
}
