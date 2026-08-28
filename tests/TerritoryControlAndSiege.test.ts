/**
 * TerritoryControlAndSiege.test.ts
 * Tests for Guild War Territory Capture Points and Ballistic Trebuchet launch angles.
 */

import { TerritoryControlNode, SiegeWeaponMechanics } from '../src/network/territory/TerritoryControlNode';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runTerritoryAndSiegeTests(): void {
  console.log('--- Running Territory Control & Siege Tests ---');

  // 1. Territory Capture Progress Test
  const fortNode = new TerritoryControlNode('node_north_keep', 'North Mountain Keep');
  Assert.isTrue(fortNode.captureProgress === 0, 'Initial capture progress should be 0');

  // 5 attackers vs 0 defenders for 2 seconds
  const conquered = fortNode.updateCapture(5, 0, 2.0); // -50 progress
  Assert.isTrue(!conquered && fortNode.captureProgress === -50, 'Capture progress accumulation mismatch');

  // 10 more attackers to flip node
  const conquered2 = fortNode.updateCapture(10, 0, 2.0);
  Assert.isTrue(conquered2, 'Territory node failed to flip ownership to attackers');

  // 2. Siege Trebuchet Ballistics Test
  const launchPos = new Vector3(0, 0, 0);
  const wallPos = new Vector3(100, 0, 100);
  const velocity = SiegeWeaponMechanics.calculateTrebuchetTrajectory(launchPos, wallPos, 60.0);
  Assert.isTrue(velocity.y > 0, 'Trebuchet launch trajectory must have upward vertical elevation');
  Assert.isTrue(velocity.x > 0 && velocity.z > 0, 'Trebuchet planar launch velocity components mismatch');

  console.log('✓ All Territory Control & Siege tests passed successfully.');
}
