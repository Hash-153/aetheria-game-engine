/**
 * RankedArenaPvP.test.ts
 * Tests for 3v3 Ranked PvP Arena Elo Matching and Elo Rating Delta calculations.
 */

import { RankedArenaMatchmaker, ArenaTeam } from '../src/network/arena_pvp/RankedArenaMatchmaker';
import { Assert } from '../src/core/diagnostics/Assert';

export function runArenaPvPTests(): void {
  console.log('--- Running Ranked 3v3 Arena PvP Tests ---');

  // 1. Elo Rating Delta Test (Evenly matched 1500 vs 1500 -> Delta = +16 / -16)
  const eloDelta = RankedArenaMatchmaker.computeEloChange(1500, 1500, 32);
  Assert.isTrue(eloDelta.winnerDelta === 16 && eloDelta.loserDelta === -16, 'Elo rating delta calculation mismatch for equal rating');

  // 2. 3v3 Matchmaker Spread Test
  const mm = new RankedArenaMatchmaker();
  const t1: ArenaTeam = { teamId: 'team_1', ratingElo: 1550, playerIds: ['p1', 'p2', 'p3'], queuedTimestamp: Date.now() };
  const t2: ArenaTeam = { teamId: 'team_2', ratingElo: 1620, playerIds: ['p4', 'p5', 'p6'], queuedTimestamp: Date.now() };
  const tHigh: ArenaTeam = { teamId: 'team_high', ratingElo: 2400, playerIds: ['p7', 'p8', 'p9'], queuedTimestamp: Date.now() };

  mm.enqueueTeam(t1);
  mm.enqueueTeam(tHigh);

  // Spread too large (1550 vs 2400 > 150)
  Assert.isTrue(!mm.findMatch(150).matched, 'Matchmaker should not match teams with 850 Elo disparity');

  // Enqueue suitable opponent (1550 vs 1620 <= 150)
  mm.enqueueTeam(t2);
  const match = mm.findMatch(150);
  Assert.isTrue(match.matched && match.teamA?.teamId === 'team_1' && match.teamB?.teamId === 'team_2', 'Matchmaker failed to pair closely rated teams');

  console.log('✓ All Ranked 3v3 Arena PvP tests passed successfully.');
}
