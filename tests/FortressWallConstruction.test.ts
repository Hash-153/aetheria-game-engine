/**
 * FortressWallConstruction.test.ts
 * Tests for Server-Wide Fortress Wall Construction, Stone Deliveries, and Gatehouse Fortification.
 */

import { FortressWallConstructionManager } from '../src/network/fortress_construction/FortressWallConstructionManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runFortressWallConstructionTests(): void {
  console.log('--- Running Fortress Wall Construction Tests ---');

  // 1. Initial State Test
  const fortMgr = new FortressWallConstructionManager();
  const curtain = fortMgr.segments.get('wall_north_curtain')!;
  Assert.isTrue(!curtain.isFullyConstructed && curtain.currentStoneBlocks === 0, 'Initial wall segment status mismatch');

  // 2. Deliver Stone Blocks Progression Test (100 blocks required)
  const d1 = fortMgr.deliverStoneBlocks('wall_north_curtain', 50);
  Assert.isTrue(!d1.isCompleted && d1.currentCount === 50, 'Stone delivery count mismatch');

  const d2 = fortMgr.deliverStoneBlocks('wall_north_curtain', 50);
  Assert.isTrue(d2.isCompleted && curtain.isFullyConstructed && d2.tier === 1, 'Wall segment failed to complete at 100 blocks');

  console.log('✓ All Fortress Wall Construction tests passed successfully.');
}
