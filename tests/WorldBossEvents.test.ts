/**
 * WorldBossEvents.test.ts
 * Tests for Server-Wide World Boss Invasions and Contribution DPS Tier Rewards.
 */

import { WorldBossEventManager, WorldEventType } from '../src/network/world_events/WorldBossEventManager';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runWorldBossEventTests(): void {
  console.log('--- Running World Boss Events Tests ---');

  // 1. World Boss Event Start Test
  const mgr = new WorldBossEventManager();
  mgr.startEvent(WorldEventType.BLOOD_MOON_INVASION, 10000, new Vector2(500, 500));
  Assert.isTrue(mgr.isEventActive && mgr.bossHealth === 10000, 'World boss event initialization failed');

  // 2. Damage Contributions & Defeat Test
  mgr.recordDamage('hero_1', 2000); // 20% (Gold)
  mgr.recordDamage('hero_2', 800);  // 8% (Silver)
  mgr.recordDamage('hero_3', 200);  // 2% (Bronze)

  const defeated = mgr.recordDamage('hero_1', 7000); // Total 90% for hero_1, boss dies
  Assert.isTrue(defeated && !mgr.isEventActive, 'Boss was not marked defeated upon 0 HP');

  // 3. Reward Tier Calculation Test
  Assert.isTrue(mgr.getRewardTier('hero_1') === 'GOLD', 'Hero 1 should earn GOLD reward tier');
  Assert.isTrue(mgr.getRewardTier('hero_2') === 'SILVER', 'Hero 2 should earn SILVER reward tier');
  Assert.isTrue(mgr.getRewardTier('hero_3') === 'BRONZE', 'Hero 3 should earn BRONZE reward tier');
  Assert.isTrue(mgr.getRewardTier('hero_unseen') === 'NONE', 'Non-participant should receive NONE tier');

  console.log('✓ All World Boss Events tests passed successfully.');
}
