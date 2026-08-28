/**
 * ObsidianSiegeColossusRaid.test.ts
 * Tests for 25-Player Obsidian Colossus Siege, Glass Cannon Batteries, and Armor Phase Transitions.
 */

import { ObsidianSiegeRaidManager, ColossusArmorState } from '../src/network/obsidian_siege/ObsidianSiegeRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runObsidianSiegeTests(): void {
  console.log('--- Running Obsidian Colossus Siege Raid Tests ---');

  // 1. Initial State Test
  const siegeRaid = new ObsidianSiegeRaidManager('raid_obsidian_colossus_01');
  Assert.isTrue(siegeRaid.bossHealth === 35000, 'Initial boss health should be 35000');
  Assert.isTrue(siegeRaid.state === ColossusArmorState.STATE_1_VITREOUS_MANTLE, 'Initial armor state mismatch');

  // 2. Fire Cannons to 20,000 HP -> State 2 Thermal Fractured
  siegeRaid.fireGlassCannonBattery(15000);
  Assert.isTrue(siegeRaid.bossHealth === 20000 && siegeRaid.state === ColossusArmorState.STATE_2_THERMAL_FRACTURED, 'Failed to transition to Thermal Fractured state');

  // 3. Fire Cannons to 10,000 HP -> State 3 Exposed Core
  siegeRaid.fireGlassCannonBattery(10000);
  Assert.isTrue(siegeRaid.bossHealth === 10000 && siegeRaid.state === ColossusArmorState.STATE_3_EXPOSED_OBSIDIAN_CORE, 'Failed to transition to Exposed Core state');

  // 4. Shatter Colossus
  siegeRaid.fireGlassCannonBattery(10000);
  Assert.isTrue(siegeRaid.isColossusShattered && siegeRaid.bossHealth === 0, 'Failed to mark Colossus as shattered');

  console.log('✓ All Obsidian Colossus Siege Raid tests passed successfully.');
}
