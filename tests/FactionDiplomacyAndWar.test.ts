/**
 * FactionDiplomacyAndWar.test.ts
 * Tests for Realm Faction Treaties, War Declarations, and Cooldown Limits.
 */

import { FactionDiplomacyManager } from '../src/network/faction_diplomacy/FactionDiplomacyManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runFactionDiplomacyTests(): void {
  console.log('--- Running Faction Diplomacy & Realm Treaties Tests ---');

  // 1. Initial Faction Relations Test
  const dip = new FactionDiplomacyManager();
  Assert.isTrue(dip.getRelation('VALOR_KINGDOM', 'SHADOW_SYNDICATE') === 'AT_WAR', 'Initial war relation mismatch');
  Assert.isTrue(dip.getRelation('VALOR_KINGDOM', 'ASTRAL_CONCLAVE') === 'ALLIED', 'Initial allied relation mismatch');

  // 2. War Declaration Test (Neutral to At War)
  Assert.isTrue(dip.getRelation('SHADOW_SYNDICATE', 'ASTRAL_CONCLAVE') === 'NEUTRAL', 'Expected neutral initial relation');

  const warRes = dip.declareWar('SHADOW_SYNDICATE', 'ASTRAL_CONCLAVE');
  Assert.isTrue(warRes.success, 'War declaration failed');
  Assert.isTrue(dip.getRelation('SHADOW_SYNDICATE', 'ASTRAL_CONCLAVE') === 'AT_WAR', 'Relation was not updated to AT_WAR');

  // Cooldown check for rapid war declaration
  const warCd = dip.declareWar('SHADOW_SYNDICATE', 'ASTRAL_CONCLAVE');
  Assert.isTrue(!warCd.success && warCd.errorReason === 'WAR_DECLARATION_ON_COOLDOWN', 'War declaration cooldown failed to trigger');

  console.log('✓ All Faction Diplomacy & Realm Treaties tests passed successfully.');
}
