/**
 * GuildBotanicalDerbyContest.test.ts
 * Tests for Realm-Wide Botanical Harvest Derbies, Harvest Submissions, and Leaderboard Rankings.
 */

import { GuildBotanicalDerbyManager } from '../src/network/botanical_derby/GuildBotanicalDerbyManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBotanicalDerbyTests(): void {
  console.log('--- Running Guild Botanical Derby Tests ---');

  // 1. Derby Initialization Test
  const derby = new GuildBotanicalDerbyManager();
  Assert.isTrue(!derby.isDerbyActive, 'Derby should be inactive by default');

  derby.startDerby();
  Assert.isTrue(derby.isDerbyActive, 'Derby failed to activate');

  // 2. Harvest Weight Submissions & Leaderboard Ordering Test
  const sub1 = derby.submitHarvest('guild_druids', 'Circle of the Oak', 'Giant Solstice Pumpkin', 450.5);
  Assert.isTrue(sub1.isTop1 && sub1.rank === 1, 'First harvest submission should be Rank 1');

  const sub2 = derby.submitHarvest('guild_alchemists', 'Apothecary Guild', 'Colossal Blood Melon', 620.0);
  Assert.isTrue(sub2.isTop1 && sub2.rank === 1, 'Heavier harvest should take Rank 1');

  const sub3 = derby.submitHarvest('guild_knights', 'Knights Templar', 'Standard Gourd', 120.0);
  Assert.isTrue(!sub3.isTop1 && sub3.rank === 3, 'Lighter harvest should be Rank 3');

  const top = derby.getLeaderboard(5);
  Assert.isTrue(top.length === 3 && top[0].guildId === 'guild_alchemists', 'Botanical derby leaderboard sorting mismatch');

  console.log('✓ All Guild Botanical Derby tests passed successfully.');
}
