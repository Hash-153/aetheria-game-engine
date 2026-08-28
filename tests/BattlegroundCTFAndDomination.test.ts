/**
 * BattlegroundCTFAndDomination.test.ts
 * Tests for Capture the Flag 3-capture victory and 5-base resource domination ticking.
 */

import { WarsongFlagBattleground, ArathiBasinBases } from '../src/network/battlegrounds/WarsongFlagBattleground';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBattlegroundTests(): void {
  console.log('--- Running Battleground CTF & Domination Tests ---');

  // 1. CTF Capture Sequence Test
  const ctf = new WarsongFlagBattleground();
  ctf.captureFlag('ALLIANCE');
  ctf.captureFlag('ALLIANCE');
  Assert.isTrue(!ctf.isGameOver, 'CTF match should not be over at 2 captures');
  ctf.captureFlag('ALLIANCE');
  Assert.isTrue(ctf.isGameOver && ctf.winner === 'ALLIANCE', 'CTF match failed to end on 3rd flag capture');

  // 2. Resource Domination Bases Test
  const ab = new ArathiBasinBases();
  ab.nodes[0].owner = 'HORDE';
  ab.nodes[1].owner = 'HORDE';
  ab.nodes[2].owner = 'HORDE'; // 3 bases for Horde (40 pts/sec)

  ab.tickResources(10.0); // 10s * 40 = 400 pts
  Assert.isTrue(ab.hordeResources === 400, 'Horde resource generation for 3 bases mismatch');
  Assert.isTrue(ab.allianceResources === 0, 'Alliance should have 0 resources with 0 bases');

  console.log('✓ All Battleground CTF & Domination tests passed successfully.');
}
