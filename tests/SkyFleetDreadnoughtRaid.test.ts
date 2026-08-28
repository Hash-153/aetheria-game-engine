/**
 * SkyFleetDreadnoughtRaid.test.ts
 * Tests for 25-Player Dreadnought Airship Assault Raids, Broadsides, and Engine Meltdowns.
 */

import { SkyFleetRaidManager, SkyFleetRaidPhase } from '../src/network/sky_fleet_raids/SkyFleetRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSkyFleetRaidTests(): void {
  console.log('--- Running Sky Fleet Dreadnought Raid Tests ---');

  // 1. Initial State Test
  const raid = new SkyFleetRaidManager('raid_sky_dreadnought_01');
  Assert.isTrue(raid.phase === SkyFleetRaidPhase.PHASE_1_NAVAL_BROADSIDE, 'Initial phase mismatch');
  Assert.isTrue(raid.hullArmorIntegrityPercent === 100, 'Initial hull armor should be 100%');

  // 2. Fire Broadsides down to 0% -> Advance to Boarding
  raid.fireBroadsideCannon(50);
  Assert.isTrue(raid.phase === SkyFleetRaidPhase.PHASE_1_NAVAL_BROADSIDE && raid.hullArmorIntegrityPercent === 50, 'Hull damage mismatch');

  const breach = raid.fireBroadsideCannon(50);
  Assert.isTrue(breach.phaseAdvanced && raid.phase === SkyFleetRaidPhase.PHASE_2_GRAPPLE_BOARDING, 'Failed to advance to Boarding phase');

  // 3. Complete Boarding & Sabotage Engine Core
  raid.completeBoarding();
  Assert.isTrue(raid.phase === SkyFleetRaidPhase.PHASE_3_ENGINE_CORE_MELTDOWN, 'Failed to advance to Engine Core phase');

  raid.sabotageEngineCore();
  Assert.isTrue(raid.isDreadnoughtDestroyed, 'Dreadnought failed to be marked as destroyed');

  console.log('✓ All Sky Fleet Dreadnought Raid tests passed successfully.');
}
