/**
 * MountsAndBarding.test.ts & DungeonPuzzles.test.ts
 * Tests for Mount attributes, Barding weight bonuses, Pressure plate sequences, and Laser Mirror reflection optics.
 */

import { MountCatalog, MountBardingEquipment } from '../src/gameplay/mounts/MountCatalog';
import { PressurePlatePuzzle, RotatingMirrorPuzzle } from '../src/gameplay/puzzles/PressurePlatePuzzle';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMountAndPuzzleTests(): void {
  console.log('--- Running Mounts, Barding & Dungeon Puzzle Tests ---');

  // 1. Mount Catalog Profile Test
  const gryphon = MountCatalog.MOUNTS.find(m => m.species === 'Gryphon');
  Assert.isTrue(gryphon !== undefined && gryphon.flyCapable && gryphon.baseSpeed === 18.0, 'Gryphon mount profile attributes mismatch');

  // 2. Barding Armor Test
  const mithrilBarding = MountBardingEquipment.BARDING_SETS.find(b => b.id === 'brd_mithril_windrunner');
  Assert.isTrue(mithrilBarding !== undefined && mithrilBarding.speedModifier === 0.1, 'Mithril barding speed bonus mismatch');

  // 3. Pressure Plate Sequence Puzzle Test
  const puzzle = new PressurePlatePuzzle([2, 0, 3, 1]);
  Assert.isTrue(puzzle.stepOnPlate(2), 'Step 1 of pressure plate puzzle should succeed');
  Assert.isTrue(puzzle.stepOnPlate(0), 'Step 2 of pressure plate puzzle should succeed');
  Assert.isTrue(!puzzle.stepOnPlate(1), 'Wrong plate should fail and reset step count');
  Assert.isTrue(puzzle.currentStep === 0 && puzzle.isTriggeredTrap, 'Puzzle should reset to step 0 and trigger trap flag');

  // 4. Laser Optics Mirror Puzzle Test
  const mirrorPuzzle = new RotatingMirrorPuzzle(new Vector2(100, 100));
  mirrorPuzzle.addMirror(new Vector2(50, 0), 45); // 45 deg deflection
  const rayPath = mirrorPuzzle.traceRay(new Vector2(0, 0), new Vector2(1, 0));
  Assert.isTrue(rayPath.length >= 2, 'Laser mirror reflection failed to deflect ray path');

  console.log('✓ All Mounts, Barding & Dungeon Puzzle tests passed successfully.');
}
