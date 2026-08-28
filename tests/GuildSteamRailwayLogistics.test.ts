/**
 * GuildSteamRailwayLogistics.test.ts
 * Tests for Realm-Wide Steam Railway Logistics, Train Dispatches, and Freight Profits.
 */

import { GuildSteamRailwayManager } from '../src/network/steam_railway/GuildSteamRailwayManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runRailwayLogisticsTests(): void {
  console.log('--- Running Guild Steam Railway Logistics Tests ---');

  // 1. Initial State Test
  const railway = new GuildSteamRailwayManager();
  const route = railway.routes.get('route_iron_forge')!;
  Assert.isTrue(!route.isTrainEnRoute && route.oreCargoTons === 50, 'Initial train route status mismatch');

  // 2. Dispatch Train Test
  const dispatchOk = railway.dispatchTrain('route_iron_forge');
  Assert.isTrue(dispatchOk && route.isTrainEnRoute, 'Train failed to dispatch');

  // Duplicate dispatch should fail
  Assert.isTrue(!railway.dispatchTrain('route_iron_forge'), 'Duplicate train dispatch should return false');

  // 3. Train Arrival & Profit Collection Test
  const profits = railway.completeTrainArrival('route_iron_forge');
  Assert.isTrue(profits === 800 && railway.totalRailwayProfitsGold === 800 && !route.isTrainEnRoute, 'Train arrival profit collection mismatch');

  console.log('✓ All Guild Steam Railway Logistics tests passed successfully.');
}
