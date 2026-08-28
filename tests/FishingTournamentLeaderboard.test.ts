/**
 * FishingTournamentLeaderboard.test.ts
 * Tests for Server-Wide Angling Derby Tournaments and Weight Leaderboard Rankings.
 */

import { FishingTournamentManager } from '../src/network/fishing_tournament/FishingTournamentManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runFishingTournamentTests(): void {
  console.log('--- Running Fishing Tournament Derby Tests ---');

  // 1. Tournament Initialization & Start Test
  const derby = new FishingTournamentManager();
  Assert.isTrue(!derby.isActive, 'Tournament should be inactive by default');

  derby.startTournament();
  Assert.isTrue(derby.isActive, 'Tournament failed to start');

  // 2. Catch Submissions & Rank Sorting Test
  const c1 = derby.submitCatch('p1', 'FishermanJoe', 'Speckled Tastyfish', 14.5);
  Assert.isTrue(c1.isNewTopRank && c1.rank === 1, 'First catch should be Rank 1');

  const c2 = derby.submitCatch('p2', 'MasterAngler', 'Dezian Queenfish', 28.2);
  Assert.isTrue(c2.isNewTopRank && c2.rank === 1, 'Heavier catch should take Rank 1');

  const c3 = derby.submitCatch('p3', 'NoviceSam', 'Small Goby', 3.1);
  Assert.isTrue(!c3.isNewTopRank && c3.rank === 3, 'Lighter catch should be Rank 3');

  const top = derby.getLeaderboard(5);
  Assert.isTrue(top.length === 3 && top[0].playerId === 'p2', 'Leaderboard ranking ordering mismatch');

  console.log('✓ All Fishing Tournament Derby tests passed successfully.');
}
