/**
 * MythicKeystoneLeaderboard.test.ts
 * Tests for Mythic+ Dungeon speedrun scoring, rank ordering, and World-First detection.
 */

import { MythicKeystoneLeaderboard, MythicRunEntry } from '../src/network/mythic_leaderboard/MythicKeystoneLeaderboard';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMythicLeaderboardTests(): void {
  console.log('--- Running Mythic Keystone Leaderboard Tests ---');

  // 1. Leaderboard Run Recording Test
  const lb = new MythicKeystoneLeaderboard();
  const run1: MythicRunEntry = {
    runId: 'run_001',
    dungeonName: 'Crypts of the Damned',
    keystoneLevel: 15,
    completionTimeSeconds: 1200,
    parTimeSeconds: 1800,
    partyPlayerNames: ['Tank1', 'Healer1', 'Dps1', 'Dps2', 'Dps3'],
    score: 2500,
    timestamp: Date.now()
  };

  const res1 = lb.recordRun(run1);
  Assert.isTrue(res1.isWorldFirst && res1.newRank === 1, 'First recorded run should be Rank 1 and World First');

  // 2. Second higher key run
  const run2: MythicRunEntry = {
    runId: 'run_002',
    dungeonName: 'Crypts of the Damned',
    keystoneLevel: 20,
    completionTimeSeconds: 1100,
    parTimeSeconds: 1800,
    partyPlayerNames: ['Tank1', 'Healer1', 'Dps1', 'Dps2', 'Dps3'],
    score: 3200,
    timestamp: Date.now()
  };

  const res2 = lb.recordRun(run2);
  Assert.isTrue(res2.isWorldFirst && res2.newRank === 1, 'Higher keystone run should become new Rank 1');

  const top = lb.getTopRuns('Crypts of the Damned', 5);
  Assert.isTrue(top.length === 2 && top[0].runId === 'run_002', 'Top runs list ordering mismatch');

  console.log('✓ All Mythic Keystone Leaderboard tests passed successfully.');
}
