/**
 * GuildTributeAndTaxes.test.ts
 * Tests for Regional Guild Taxes, Territory maintenance deduction, and Weekly treasury dividend payouts.
 */

import { GuildTributeManager } from '../src/network/guild_tribute/GuildTributeManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGuildTributeTests(): void {
  console.log('--- Running Guild Tribute & Territory Taxes Tests ---');

  // 1. Tax Revenue Collection Test (10% tax on 5000 gold = 500 gold tax)
  const tributeMgr = new GuildTributeManager();
  tributeMgr.recordTaxCollected('guild_omega', 5000);
  Assert.isTrue(tributeMgr.treasuryEscrowGold.get('guild_omega') === 500, 'Territory tax collection calculation mismatch');

  // 2. Weekly Payout with Maintenance Deduction Test (Held for 4 hours = 200 upkeep -> Net payout 300 gold)
  const payout = tributeMgr.processWeeklyTributePayout('guild_omega', 4);
  Assert.isTrue(payout.netPayoutGold === 300, 'Net treasury dividend payout mismatch (expected 300)');
  Assert.isTrue(payout.upkeepDeducted === 200, 'Territory upkeep cost deduction mismatch (expected 200)');
  Assert.isTrue(tributeMgr.treasuryEscrowGold.get('guild_omega') === 0, 'Treasury escrow gold was not reset after weekly payout');

  console.log('✓ All Guild Tribute & Territory Taxes tests passed successfully.');
}
