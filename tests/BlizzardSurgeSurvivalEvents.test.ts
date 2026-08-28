/**
 * BlizzardSurgeSurvivalEvents.test.ts
 * Tests for Realm-Wide Extreme Blizzard Storm Surges, Hypothermia Tickers, and Campfire Safe Zones.
 */

import { BlizzardSurgeEventManager } from '../src/network/blizzard_surge/BlizzardSurgeEventManager';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBlizzardSurgeTests(): void {
  console.log('--- Running Blizzard Storm Surge Tests ---');

  // 1. Blizzard Activation Test
  const blizzardMgr = new BlizzardSurgeEventManager();
  Assert.isTrue(!blizzardMgr.isBlizzardActive, 'Blizzard should be inactive by default');

  blizzardMgr.startBlizzard();
  Assert.isTrue(blizzardMgr.isBlizzardActive && blizzardMgr.ambientTempCelsius === -45.0, 'Blizzard failed to activate with extreme subzero temp');

  // 2. Campfire Thermal Radius Protection Test
  const campfirePos = new Vector3(50, 0, 50);
  blizzardMgr.placeCampfire('fire_camp_01', campfirePos, 15.0, 600);

  // Player inside heat radius (dist = 5m <= 15m)
  const safePlayerPos = new Vector3(53, 0, 50);
  Assert.isTrue(blizzardMgr.isPlayerSafeFromFreezing(safePlayerPos), 'Player inside campfire heat radius should be protected');

  // Player outside heat radius (dist = 25m > 15m)
  const freezingPlayerPos = new Vector3(75, 0, 50);
  Assert.isTrue(!blizzardMgr.isPlayerSafeFromFreezing(freezingPlayerPos), 'Player outside campfire radius should be exposed to hypothermia');

  console.log('✓ All Blizzard Storm Surge tests passed successfully.');
}
