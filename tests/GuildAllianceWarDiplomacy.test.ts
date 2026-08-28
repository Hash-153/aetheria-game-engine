/**
 * GuildAllianceWarDiplomacy.test.ts
 * Tests for Multi-Guild Grand Coalitions and Shared Coalition War Points.
 */

import { GuildAllianceWarManager } from '../src/network/guild_alliances/GuildAllianceWarManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGuildAllianceTests(): void {
  console.log('--- Running Guild Alliance & Grand Coalition Tests ---');

  // 1. Coalition Formation Test
  const allianceMgr = new GuildAllianceWarManager();
  const coalition = allianceMgr.createCoalition('coa_iron_pact', 'The Iron Pact', 'guild_knights');
  Assert.isTrue(coalition.memberGuildIds.length === 1 && coalition.totalWarPoints === 0, 'Coalition formation mismatch');

  // 2. Member Guild Join Test
  const joinOk = allianceMgr.joinCoalition('coa_iron_pact', 'guild_paladins');
  Assert.isTrue(joinOk && coalition.memberGuildIds.includes('guild_paladins'), 'Guild failed to join alliance coalition');

  // Duplicate join should fail
  Assert.isTrue(!allianceMgr.joinCoalition('coa_iron_pact', 'guild_paladins'), 'Duplicate coalition join should return false');

  // 3. Coalition War Points Award Test
  allianceMgr.awardCoalitionWarPoints('coa_iron_pact', 1500);
  Assert.isTrue(coalition.totalWarPoints === 1500, 'Coalition total war points mismatch');

  console.log('✓ All Guild Alliance & Grand Coalition tests passed successfully.');
}
