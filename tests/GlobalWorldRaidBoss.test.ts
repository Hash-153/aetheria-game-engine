/**
 * GlobalWorldRaidBoss.test.ts
 * Tests for 100-Player Massive Global World Boss Raid combat phases and enrage timers.
 */

import { GlobalWorldRaidBoss, RaidBossPhase } from '../src/network/world_raids/GlobalWorldRaidBoss';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGlobalWorldBossTests(): void {
  console.log('--- Running Global World Raid Boss Tests ---');

  // 1. World Boss Initialization Test
  const boss = new GlobalWorldRaidBoss('boss_titan_kronos', 'Kronos the Sunken World Titan', 100000);
  Assert.isTrue(boss.phase === RaidBossPhase.PHASE_1_NORMAL, 'Initial boss phase should be Phase 1');

  // 2. Damage Phase 2 Transition Test (HP drops to 50% <= 60%)
  boss.applyDamage(50000);
  boss.updateCombat(1.0);
  Assert.isTrue(boss.phase === RaidBossPhase.PHASE_2_SUMMONING_PORTALS, 'Boss failed to transition to Phase 2 portals at 50% HP');
  Assert.isTrue(boss.activeAddCount === 4, 'Phase 2 add count mismatch');

  // 3. Phase 3 Frenzy Enrage Transition Test (HP drops to 20% <= 30%)
  boss.applyDamage(30000);
  boss.updateCombat(1.0);
  Assert.isTrue(boss.phase === RaidBossPhase.PHASE_3_ENRAGE_FRENZY, 'Boss failed to enter Phase 3 enrage frenzy at 20% HP');

  // 4. Boss Defeat Test
  const slain = boss.applyDamage(20000); // 0 HP
  Assert.isTrue(slain && boss.isDefeated, 'Boss was not marked as defeated upon 0 HP');

  console.log('✓ All Global World Raid Boss tests passed successfully.');
}
