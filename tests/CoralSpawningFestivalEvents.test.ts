/**
 * CoralSpawningFestivalEvents.test.ts
 * Tests for Synchronized Abyssal Coral Spawning Events, Spore Harvest Submissions, and Guild Cultivation Tiers.
 */

import { CoralSpawningEventManager } from '../src/network/coral_spawning/CoralSpawningEventManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCoralSpawningTests(): void {
  console.log('--- Running Coral Spawning Festival Event Tests ---');

  // 1. Initial State Test
  const coralMgr = new CoralSpawningEventManager();
  Assert.isTrue(!coralMgr.isEventActive, 'Coral spawning event should be inactive by default');

  coralMgr.startCoralSpawningEvent();
  Assert.isTrue(coralMgr.isEventActive, 'Coral spawning event failed to activate');

  // 2. Submit Spore Harvests (100 spores per cultivation tier)
  const harvest1 = coralMgr.submitSporeHarvest('guild_oceanographers', 'Deep Trench Botanists', 80);
  Assert.isTrue(harvest1.newTier === 0 && harvest1.totalSpores === 80, 'Tier should be 0 for 80 spores');

  const harvest2 = coralMgr.submitSporeHarvest('guild_oceanographers', 'Deep Trench Botanists', 140);
  Assert.isTrue(harvest2.newTier === 2 && harvest2.totalSpores === 220, 'Guild failed to reach Tier 2 at 220 spores');

  console.log('✓ All Coral Spawning Festival Event tests passed successfully.');
}
