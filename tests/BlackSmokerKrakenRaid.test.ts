/**
 * BlackSmokerKrakenRaid.test.ts
 * Tests for 20-Player Submersible Fleet Kraken Raids, Chimney Cover Tactics, and Torpedo Volleys.
 */

import { BlackSmokerRaidManager } from '../src/network/black_smoker_raids/BlackSmokerRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBlackSmokerKrakenTests(): void {
  console.log('--- Running Black Smoker Kraken Raid Tests ---');

  // 1. Initial State Test
  const krakenRaid = new BlackSmokerRaidManager('raid_kraken_trench_01');
  Assert.isTrue(krakenRaid.krakenHealth === 30000, 'Initial kraken health should be 30000');
  Assert.isTrue(!krakenRaid.isKrakenDefeated, 'Kraken should not be defeated initially');

  // 2. Chimney Cover Tactic Test
  const coverSuccess = krakenRaid.takeChimneyCover('sub_alpha');
  Assert.isTrue(coverSuccess && krakenRaid.submersibles.get('sub_alpha')!.isBehindChimneyCover, 'Submersible alpha failed to take cover');

  // 3. Torpedo Volleys down to Kraken Defeat
  for (let i = 0; i < 3; i++) {
    krakenRaid.fireTorpedoVolley(7500);
  }
  Assert.isTrue(krakenRaid.krakenHealth === 7500 && !krakenRaid.isKrakenDefeated, 'Kraken health mismatch at 3 volleys');

  const finalVolley = krakenRaid.fireTorpedoVolley(7500);
  Assert.isTrue(finalVolley.isDefeated && krakenRaid.isKrakenDefeated && krakenRaid.krakenHealth === 0, 'Kraken failed to be defeated at 0 HP');

  console.log('✓ All Black Smoker Kraken Raid tests passed successfully.');
}
