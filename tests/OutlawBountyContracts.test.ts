/**
 * OutlawBountyContracts.test.ts
 * Tests for Player PvP Bounty Contracts and Directional Tracking Vectors.
 */

import { OutlawBountyContractManager } from '../src/network/outlaw_tracking/OutlawBountyContractManager';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runOutlawBountyTests(): void {
  console.log('--- Running Outlaw Bounty Contracts Tests ---');

  // 1. Bounty Placement Test
  const btyMgr = new OutlawBountyContractManager();
  const c = btyMgr.placeBounty('p_rogue', 'RogueShadow', 5000, new Vector2(100, 200), 'p_victim');
  Assert.isTrue(!c.isClaimed && c.bountyGoldReward === 5000, 'Bounty contract placement mismatch');

  // 2. Tracking Compass Directional Vector Test
  const hunterPos = new Vector2(0, 0);
  const dir = btyMgr.getTrackingCompassVector(hunterPos, c.contractId);
  Assert.isTrue(dir !== null && dir.x > 0 && dir.y > 0, 'Bounty tracker failed to compute directional tracking vector');

  // 3. Bounty Claim Test
  const claimRes = btyMgr.claimBounty(c.contractId, 'p_hunter');
  Assert.isTrue(claimRes.success && claimRes.goldAwarded === 5000, 'Bounty claim failed');
  Assert.isTrue(btyMgr.getTrackingCompassVector(hunterPos, c.contractId) === null, 'Claimed contract should no longer be trackable');

  console.log('✓ All Outlaw Bounty Contracts tests passed successfully.');
}
