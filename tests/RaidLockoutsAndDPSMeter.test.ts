/**
 * RaidLockoutsAndDPSMeter.test.ts
 * Tests for Raid Dungeon weekly instance lockouts and live combat DPS/HPS calculation.
 */

import { RaidInstanceLockout, RaidDPSMeter } from '../src/network/raids/RaidInstanceLockout';
import { Assert } from '../src/core/diagnostics/Assert';

export function runRaidLockoutAndMeterTests(): void {
  console.log('--- Running Raid Lockout & DPS Meter Tests ---');

  // 1. Raid Instance Lockout Generation Test
  const lockoutMgr = new RaidInstanceLockout();
  const lock = lockoutMgr.getOrCreateLockout('player_raid_1', 'Molten Core');
  Assert.isTrue(lock.defeatedBosses.length === 0, 'New lockout should have 0 defeated bosses');

  lockoutMgr.recordBossKill('player_raid_1', 'Molten Core', 'boss_lucifron');
  Assert.isTrue(lock.defeatedBosses.includes('boss_lucifron'), 'Failed to record boss kill in raid lockout');

  // 2. Raid Combat DPS & HPS Meter Test
  const meter = new RaidDPSMeter();
  meter.combatDurationSec = 50.0; // 50 seconds combat
  meter.logDamage('dps_rogue', 50000);  // 1000 DPS
  meter.logHealing('healer_priest', 25000); // 500 HPS

  Assert.isTrue(meter.getDPS('dps_rogue') === 1000, 'Raid DPS calculation mismatch');
  Assert.isTrue(meter.getHPS('healer_priest') === 500, 'Raid HPS calculation mismatch');

  console.log('✓ All Raid Lockout & DPS Meter tests passed successfully.');
}
