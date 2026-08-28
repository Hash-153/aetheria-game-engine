/**
 * SporeBloomWorldEvents.test.ts
 * Tests for Realm-Wide Fungal Spore Bloom World Events and Guild Buff Tier Unlocks.
 */

import { SporeBloomEventManager } from '../src/network/spore_bloom_event/SporeBloomEventManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSporeBloomTests(): void {
  console.log('--- Running Fungal Spore Bloom World Event Tests ---');

  // 1. Event Activation Test
  const eventMgr = new SporeBloomEventManager();
  Assert.isTrue(!eventMgr.isEventActive, 'Spore bloom event should be inactive by default');

  eventMgr.startBloomEvent();
  Assert.isTrue(eventMgr.isEventActive, 'Spore bloom event failed to activate');

  // 2. Guild Spore Contributions & Buff Tier Unlocks (100 spores per tier)
  const c1 = eventMgr.contributeSpores('guild_mycologists', 'Spore Keepers', 50);
  Assert.isTrue(c1.newTier === 0 && c1.totalSpores === 50, 'Tier should be 0 for 50 spores');

  const c2 = eventMgr.contributeSpores('guild_mycologists', 'Spore Keepers', 150);
  Assert.isTrue(c2.newTier === 2 && c2.totalSpores === 200, 'Guild failed to reach Tier 2 with 200 spores');

  console.log('✓ All Fungal Spore Bloom World Event tests passed successfully.');
}
