/**
 * CastleFortressGen.test.ts & LeaderboardAndReplay.test.ts
 * Tests for Fortress Architecture, Gatehouse Placement, Leaderboard Ladder sorting, and Replay Recorders.
 */

import { FortressLayoutGenerator } from '../src/procgen/castles/FortressLayoutGenerator';
import { LeaderboardManager, RankTier, CombatReplayRecorder } from '../src/network/leaderboard/LeaderboardManager';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCastleAndLeaderboardTests(): void {
  console.log('--- Running Castle Gen & Leaderboard Tests ---');

  // 1. Fortress Layout Generator Test
  const fort = FortressLayoutGenerator.generateFortress(new Vector2(0, 0), 100);
  Assert.isTrue(fort.towers.length === 4, 'Fortress should have 4 corner bastion towers');
  Assert.isTrue(fort.walls.length === 4, 'Fortress should have 4 perimeter curtain walls');
  Assert.isTrue(fort.gatehousePos.y === 50, 'Gatehouse not positioned on south wall');

  // 2. Leaderboard Manager Test
  const lb = new LeaderboardManager();
  lb.updatePlayer('p1', 'Player 1', 1200, 10, 5);
  lb.updatePlayer('p2', 'Player 2', 2500, 50, 2); // Grandmaster
  lb.updatePlayer('p3', 'Player 3', 800, 2, 8);   // Bronze

  const page = lb.getPage(1, 10);
  Assert.isTrue(page[0].playerName === 'Player 2' && page[0].rank === 1, 'Top leaderboard player rating sort failed');
  Assert.isTrue(page[0].tier === RankTier.GRANDMASTER, 'Grandmaster rank tier assignment failed');
  Assert.isTrue(page[2].playerName === 'Player 3' && page[2].rank === 3, 'Bottom leaderboard player rating sort failed');

  // 3. Combat Replay Recorder Test
  const replay = new CombatReplayRecorder('match_001', 'map_arena', 12345);
  replay.recordFrame('p1', { frame: 0, buttons: 1, axes: [0, 1] });
  replay.recordFrame('p1', { frame: 1, buttons: 0, axes: [1, 0] });
  Assert.isTrue(replay.recording.playerInputs.get('p1')!.length === 2, 'Replay recorder failed to record frame inputs');

  console.log('✓ All Castle Gen & Leaderboard tests passed successfully.');
}
