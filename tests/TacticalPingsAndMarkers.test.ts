/**
 * TacticalPingsAndMarkers.test.ts
 * Tests for Raid Target Overheads and Ground World Beacon Placements.
 */

import { TacticalPingManager } from '../src/network/tactical_pings/TacticalPingManager';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runTacticalPingTests(): void {
  console.log('--- Running Tactical Pings & Markers Tests ---');

  // 1. Raid Target Marker Test
  const mgr = new TacticalPingManager();
  mgr.setTargetMarker('boss_lich_01', 'SKULL');
  Assert.isTrue(mgr.getTargetMarker('boss_lich_01') === 'SKULL', 'Failed to assign SKULL marker to primary target');

  mgr.setTargetMarker('boss_lich_01', null);
  Assert.isTrue(mgr.getTargetMarker('boss_lich_01') === undefined, 'Failed to clear target marker');

  // 2. World Ground Beacon Placement Test
  mgr.placeWorldBeacon('BLUE_SQUARE', new Vector2(100, 100), 'raid_leader_1');
  mgr.placeWorldBeacon('PURPLE_DIAMOND', new Vector2(-50, 20), 'raid_leader_1');
  Assert.isTrue(mgr.getAllBeacons().length === 2, 'Failed to place world beacons');

  mgr.removeWorldBeacon('BLUE_SQUARE');
  Assert.isTrue(mgr.getAllBeacons().length === 1, 'Failed to remove world beacon');

  console.log('✓ All Tactical Pings & Markers tests passed successfully.');
}
