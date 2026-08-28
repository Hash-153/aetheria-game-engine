/**
 * CalderaEruptionRaidBoss.test.ts
 * Tests for 25-Player Caldera Volcanic Titan Raids, Rising Lava Hazards, and Sinking Platforms.
 */

import { CalderaEruptionRaidManager } from '../src/network/caldera_eruption/CalderaEruptionRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCalderaRaidTests(): void {
  console.log('--- Running Caldera Volcanic Raid Tests ---');

  // 1. Initial State Test
  const raid = new CalderaEruptionRaidManager('raid_caldera_01');
  Assert.isTrue(raid.lavaLevelElevationMeters === 0, 'Initial lava elevation should be 0');
  Assert.isTrue(!raid.platforms.get('plat_1')!.isSunkInLava, 'Platform 1 should not be submerged initially');

  // 2. Tick Lava Elevation Test (Rise speed 0.2 m/s * 30 sec = 6.0 m -> Submerges plat_1 at 5.0m)
  raid.tickLava(30);
  Assert.isTrue(raid.lavaLevelElevationMeters === 6.0, 'Lava elevation calculation mismatch');
  Assert.isTrue(raid.platforms.get('plat_1')!.isSunkInLava, 'Platform 1 should be submerged at 6.0m lava elevation');
  Assert.isTrue(!raid.platforms.get('plat_2')!.isSunkInLava, 'Platform 2 (10m) should not be submerged yet');

  // 3. Defeat Titan Colossus
  raid.defeatTitanColossus();
  Assert.isTrue(raid.isTitanColossusDefeated, 'Failed to mark Titan Colossus as defeated');

  console.log('✓ All Caldera Volcanic Raid tests passed successfully.');
}
