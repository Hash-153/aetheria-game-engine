/**
 * UnderworldTrialRaids.test.ts
 * Tests for 12-Player Underworld Trial Raid instances and Phase Progression.
 */

import { UnderworldTrialManager, TrialPhase } from '../src/network/underworld_trials/UnderworldTrialManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runUnderworldTrialTests(): void {
  console.log('--- Running Underworld Trial Raid Tests ---');

  // 1. Trial Initialization Test
  const trial = new UnderworldTrialManager('trial_styx_01');
  Assert.isTrue(trial.phase === TrialPhase.WAVE_1_TORMENTED_SHADES, 'Initial trial phase mismatch');

  // 2. Wave 1 Completion Test (20 shades slain)
  for (let i = 0; i < 20; i++) {
    trial.recordShadeSlain();
  }
  Assert.isTrue(trial.phase === TrialPhase.WAVE_2_CERBERUS_PACK, 'Trial failed to advance to Cerberus phase');

  // 3. Wave 2 Boss Defeat Test
  trial.recordCerberusSlain();
  Assert.isTrue(trial.phase === TrialPhase.WAVE_3_JUDGES_TRIBUNAL && trial.cerberusDefeated, 'Trial failed to advance to Tribunal phase');

  // 4. Soul Timer Decay Test
  trial.updateTimer(60.0);
  Assert.isTrue(trial.soulTimerSecondsRemaining === 840, 'Soul timer decay calculation mismatch');

  console.log('✓ All Underworld Trial Raid tests passed successfully.');
}
