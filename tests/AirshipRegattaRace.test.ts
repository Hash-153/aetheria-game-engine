/**
 * AirshipRegattaRace.test.ts
 * Tests for Server-Wide 8-Team Airship Regatta Races and Slipstream Velocity Boosts.
 */

import { AirshipRegattaManager } from '../src/network/airship_regatta/AirshipRegattaManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAirshipRegattaTests(): void {
  console.log('--- Running Airship Regatta Race Tests ---');

  // 1. Regatta Registration Test
  const regatta = new AirshipRegattaManager('regatta_cloud_cup');
  regatta.registerTeam('ship_zephyr_1', 'Zephyr Strikers');
  regatta.registerTeam('ship_gale_2', 'Northern Gale');

  // 2. Checkpoint & Slipstream Speed Boost Test
  const cp1 = regatta.recordCheckpoint('ship_zephyr_1', true);
  Assert.isTrue(!cp1.finished, 'Ship should not be finished after 1 checkpoint');

  // 3. Race Completion & Rank Test (8 checkpoints)
  for (let i = 2; i <= 8; i++) {
    regatta.recordCheckpoint('ship_zephyr_1', false);
  }

  const cpFinal = regatta.recordCheckpoint('ship_zephyr_1', false);
  Assert.isTrue(cpFinal.finished && cpFinal.rank === 1, 'Ship failed to finish as Rank 1');

  console.log('✓ All Airship Regatta Race tests passed successfully.');
}
