/**
 * BattleRoyaleStormDirector.test.ts
 * Tests for 100-Player Battle Royale Match Director, Storm Shrink Phases, and Winner Resolution.
 */

import { BattleRoyaleStormDirector } from '../src/network/battle_royale/BattleRoyaleStormDirector';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBattleRoyaleTests(): void {
  console.log('--- Running Battle Royale Storm Director Tests ---');

  // 1. Initial State Test
  const brDirector = new BattleRoyaleStormDirector('br_match_001');
  Assert.isTrue(brDirector.remainingPlayerCount === 100, 'Initial player count should be 100');
  Assert.isTrue(!brDirector.isMatchEnded, 'Match should not be ended initially');

  // 2. Advance Storm Phase Test
  brDirector.advanceStormPhase(1000.0, 10.0);
  Assert.isTrue(brDirector.currentPhase.phaseIndex === 2 && brDirector.currentPhase.radiusMeters === 1000.0, 'Storm phase advance mismatch');

  // 3. Eliminate Players down to 1 (Winner)
  for (let i = 0; i < 98; i++) {
    brDirector.eliminatePlayer(`player_${i}`);
  }
  Assert.isTrue(brDirector.remainingPlayerCount === 2 && !brDirector.isMatchEnded, 'Match should continue with 2 players');

  const finalElim = brDirector.eliminatePlayer('player_99');
  Assert.isTrue(finalElim.hasWinner && brDirector.isMatchEnded && brDirector.remainingPlayerCount === 1, 'Failed to declare Battle Royale winner');

  console.log('✓ All Battle Royale Storm Director tests passed successfully.');
}
