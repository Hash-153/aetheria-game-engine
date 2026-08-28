/**
 * HiveSwarmExterminationRaid.test.ts
 * Tests for 20-Player Hive Swarm Extermination Raids, Objectives, and Queen Enrage Phases.
 */

import { HiveSwarmRaidManager, HiveRaidStage } from '../src/network/hive_swarm_raids/HiveSwarmRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runHiveRaidTests(): void {
  console.log('--- Running Hive Swarm Extermination Raid Tests ---');

  // 1. Initial State Test
  const raid = new HiveSwarmRaidManager('raid_hive_chasm_01');
  Assert.isTrue(raid.stage === HiveRaidStage.STAGE_1_BROOD_CLEARING, 'Initial raid stage mismatch');

  // 2. Destroy Egg Sacs Progression Test (25 egg sacs required)
  for (let i = 0; i < 24; i++) {
    raid.destroyEggSac();
  }
  Assert.isTrue(raid.stage === HiveRaidStage.STAGE_1_BROOD_CLEARING, 'Raid should not advance with 24/25 egg sacs destroyed');

  const finalEgg = raid.destroyEggSac();
  Assert.isTrue(finalEgg.advanced && raid.stage === HiveRaidStage.STAGE_2_ROYAL_GUARDS, 'Raid failed to advance to Royal Guards stage at 25 egg sacs');

  // 3. Queen Enrage & Defeat Test
  raid.triggerQueenEnrage();
  Assert.isTrue(raid.stage === HiveRaidStage.STAGE_3_QUEEN_ENRAGE, 'Failed to trigger Queen enrage stage');

  raid.defeatQueen();
  Assert.isTrue(raid.isQueenDefeated, 'Failed to mark Queen as defeated');

  console.log('✓ All Hive Swarm Extermination Raid tests passed successfully.');
}
