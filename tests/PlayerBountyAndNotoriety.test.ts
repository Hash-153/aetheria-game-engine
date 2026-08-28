/**
 * PlayerBountyAndNotoriety.test.ts
 * Tests for Outlaw Infamy Star accumulation, bounty gold scaling, and Sheriff jail payouts.
 */

import { PlayerBountyBoard, SheriffJailSystem } from '../src/network/bounty/PlayerBountyBoard';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBountySystemTests(): void {
  console.log('--- Running Player Bounty & Notoriety Tests ---');

  // 1. Infamy Star Accumulation Test
  const board = new PlayerBountyBoard();
  board.addInfamy('outlaw_1', 'ShadowBlade', 'Gloom Mire');
  Assert.isTrue(board.outlaws.length === 1 && board.outlaws[0].infamyStars === 1, 'Initial infamy star mismatch');

  // Second kill increases infamy to 2 stars
  board.addInfamy('outlaw_1', 'ShadowBlade', 'Gloom Mire');
  Assert.isTrue(board.outlaws[0].infamyStars === 2 && board.outlaws[0].bountyGold === 800, 'Infamy star & bounty scaling mismatch');

  // 2. Claim Bounty Test
  const hunterInv = new Inventory(10);
  hunterInv.gold = 0;
  const reward = board.claimBounty('hunter_1', 'outlaw_1', hunterInv);
  Assert.isTrue(reward === 800, 'Claimed bounty amount mismatch');
  Assert.isTrue(hunterInv.gold === 800, 'Bounty gold was not credited to hunter inventory');
  Assert.isTrue(board.outlaws[0].isJailed, 'Outlaw was not marked as jailed after bounty claim');

  // 3. Jail Sentence Duration Test
  Assert.isTrue(SheriffJailSystem.calculateSentenceDurationSec(3) === 180, 'Jail sentence duration calculation mismatch');

  console.log('✓ All Player Bounty & Notoriety tests passed successfully.');
}
