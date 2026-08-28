/**
 * DungeonQueueAndDeserter.test.ts
 * Tests for 5-player dungeon role matchmaking (1 Tank, 1 Healer, 3 DPS) and Deserter penalties.
 */

import { DungeonQueueMatchmaker, DeserterDebuffManager } from '../src/network/dungeon_finder/DungeonQueueMatchmaker';
import { Assert } from '../src/core/diagnostics/Assert';

export function runDungeonFinderTests(): void {
  console.log('--- Running Dungeon Finder & Matchmaker Tests ---');

  // 1. Holy Trinity Role Matchmaking Test
  const mm = new DungeonQueueMatchmaker();
  mm.enqueuePlayer('p_tank', 'TANK', 350);
  mm.enqueuePlayer('p_heal', 'HEALER', 345);
  mm.enqueuePlayer('p_dps1', 'DPS', 360);
  mm.enqueuePlayer('p_dps2', 'DPS', 355);

  // Incomplete party (missing 1 DPS)
  Assert.isTrue(!mm.matchParty().matched, 'Matchmaker should not form group with only 2 DPS');

  // Add 3rd DPS to complete group
  mm.enqueuePlayer('p_dps3', 'DPS', 350);
  const match = mm.matchParty();
  Assert.isTrue(match.matched && match.party?.length === 5, 'Matchmaker failed to form complete 5-player party');

  // 2. Deserter Debuff Manager Test
  const deserterMgr = new DeserterDebuffManager();
  Assert.isTrue(!deserterMgr.hasDeserterPenalty('p_tank'), 'Player should not have deserter penalty initially');

  deserterMgr.applyDeserter('p_tank', 15);
  Assert.isTrue(deserterMgr.hasDeserterPenalty('p_tank'), 'Deserter penalty was not applied to leaver');

  console.log('✓ All Dungeon Finder & Matchmaker tests passed successfully.');
}
