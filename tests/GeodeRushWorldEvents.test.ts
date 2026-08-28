/**
 * GeodeRushWorldEvents.test.ts
 * Tests for Realm-Wide Geode Rush World Events, Faceted Gem Submissions, and Guild Tier Unlocks.
 */

import { GeodeRushEventManager } from '../src/network/geode_rush/GeodeRushEventManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGeodeRushTests(): void {
  console.log('--- Running Geode Rush World Event Tests ---');

  // 1. Initial State Test
  const geodeMgr = new GeodeRushEventManager();
  Assert.isTrue(!geodeMgr.isEventActive, 'Geode rush should be inactive by default');

  geodeMgr.startGeodeRush();
  Assert.isTrue(geodeMgr.isEventActive, 'Geode rush failed to activate');

  // 2. Submit Gem Carats Progression (50 carats per tier)
  const sub1 = geodeMgr.submitFacetedGems('guild_lapidaries', 'Gem Cutters Union', 40);
  Assert.isTrue(sub1.newTier === 0 && sub1.totalCarats === 40, 'Tier should be 0 for 40 carats');

  const sub2 = geodeMgr.submitFacetedGems('guild_lapidaries', 'Gem Cutters Union', 70);
  Assert.isTrue(sub2.newTier === 2 && sub2.totalCarats === 110, 'Guild failed to reach Tier 2 at 110 carats');

  console.log('✓ All Geode Rush World Event tests passed successfully.');
}
