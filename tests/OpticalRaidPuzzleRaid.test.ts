/**
 * OpticalRaidPuzzleRaid.test.ts
 * Tests for 10-Player Cooperative Optical Laser Alignment Raids and Vault Door Unlocking.
 */

import { OpticalRaidPuzzleManager } from '../src/network/optical_raids/OpticalRaidPuzzleManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runOpticalRaidTests(): void {
  console.log('--- Running Optical Laser Raid Puzzle Tests ---');

  // 1. Initial State Test
  const raid = new OpticalRaidPuzzleManager('raid_prism_vault_01');
  Assert.isTrue(!raid.isVaultDoorUnlocked, 'Vault door should be locked by default');

  // 2. Rotate Mirror North to Target 45 deg
  raid.rotateMirror('mirror_north', 45);
  Assert.isTrue(raid.mirrors.get('mirror_north')!.isBeamAligned, 'Mirror North failed to align at 45 deg');
  Assert.isTrue(!raid.isVaultDoorUnlocked, 'Vault should remain locked with only 1 mirror aligned');

  // 3. Rotate Mirror South to Target 135 deg -> Unlocks Vault
  raid.rotateMirror('mirror_south', 135);
  Assert.isTrue(raid.mirrors.get('mirror_south')!.isBeamAligned, 'Mirror South failed to align at 135 deg');
  Assert.isTrue(raid.isVaultDoorUnlocked, 'Vault failed to unlock when all optical mirrors were aligned');

  console.log('✓ All Optical Laser Raid Puzzle tests passed successfully.');
}
