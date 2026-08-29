/**
 * AdaptiveSoundtrackEngine.test.ts
 * Tests for multi-stem audio volume interpolation and combat intensity scaling.
 */

import { AdaptiveSoundtrackEngine } from '../src/audio/AdaptiveSoundtrackEngine';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAdaptiveSoundtrackTests(): void {
  console.log('--- Running Adaptive Soundtrack Engine Tests ---');

  const engine = new AdaptiveSoundtrackEngine();

  // 1. Initial State (Peaceful Exploration)
  engine.setCombatIntensity(0.0);
  Assert.isTrue(engine.getCombatIntensity() === 0.0, 'Combat intensity should be 0.0');

  const initialAmbient = engine.getStem('ambient');
  const initialCombat = engine.getStem('combat_boss');
  Assert.isTrue(initialAmbient?.targetVolume === 1.0, 'Ambient layer should be active');
  Assert.isTrue(initialCombat?.targetVolume === 0.0, 'Boss combat layer should be silent in peaceful mode');

  // 2. Transition to Climax Boss Combat (Intensity 1.0)
  engine.setCombatIntensity(1.0);
  const bossStem = engine.getStem('combat_boss');
  const explorationStem = engine.getStem('exploration');

  Assert.isTrue(bossStem?.targetVolume === 1.0, 'Boss combat stem target should be 1.0 at maximum intensity');
  Assert.isTrue(explorationStem?.targetVolume === 0.0, 'Exploration stem target should be 0.0 in boss combat');

  // 3. Audio Update & Fade In/Out
  engine.update(0.5); // 0.5s delta
  Assert.isTrue(bossStem!.currentVolume > 0.0, 'Boss combat volume should increase during update');

  // Fast forward update
  engine.update(2.0);
  Assert.isTrue(bossStem!.currentVolume === 1.0, 'Boss combat volume should reach target max');

  console.log('✓ All Adaptive Soundtrack Engine tests passed successfully.');
}
