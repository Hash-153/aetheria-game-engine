/**
 * RollbackNetcode.test.ts & FoliageSpaceColonization.test.ts
 * Tests for Deterministic Rollback Resimulation and 3D Tree Space Colonization.
 */

import { InputRingBuffer } from '../src/network/rollback/InputRingBuffer';
import { RollbackEngine } from '../src/network/rollback/RollbackEngine';
import { SpaceColonizationTree } from '../src/procgen/tree_generator/SpaceColonizationTree';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runRollbackAndFoliageTests(): void {
  console.log('--- Running Rollback & Foliage Tests ---');

  // 1. Input Ring Buffer Test
  const ring = new InputRingBuffer(32);
  ring.setInput(5, { frame: 5, buttons: 0b101, axes: [1, 0] });
  Assert.isTrue(ring.getInput(5) !== null && ring.getInput(5)!.buttons === 0b101, 'InputRingBuffer failed to retrieve frame input');
  Assert.isTrue(ring.getInput(6) === null, 'InputRingBuffer returned false positive for unset frame');

  // 2. Rollback Engine State Snapshot & Rollback Check
  const engine = new RollbackEngine();
  engine.currentFrame = 20;
  engine.saveSnapshot(18, () => JSON.stringify({ playerX: 100 }));
  Assert.isTrue(engine.shouldRollback(18), 'Rollback engine should trigger rollback for past packet at frame 18');

  // 3. Space Colonization Tree Growth Test
  const tree = new SpaceColonizationTree();
  tree.generate(new Vector3(0, 5, 0), 2.5, 100);
  Assert.isTrue(tree.branches.length > 5, 'Space colonization failed to grow tree branches');
  Assert.isTrue(tree.rootBranch.radius > 0.05, 'Leonardo da Vinci pipe model branch radius calculation failed');

  console.log('✓ All Rollback & Foliage tests passed successfully.');
}
