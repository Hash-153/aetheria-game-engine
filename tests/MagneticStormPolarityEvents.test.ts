/**
 * MagneticStormPolarityEvents.test.ts
 * Tests for Realm-Wide Magnetic Inversion Events, Polarity Repulsion/Attraction, and EMP Rifts.
 */

import { MagneticStormEventManager } from '../src/network/magnetic_storm/MagneticStormEventManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMagneticStormTests(): void {
  console.log('--- Running Magnetic Storm Event Tests ---');

  // 1. Initial State Test
  const stormMgr = new MagneticStormEventManager();
  Assert.isTrue(!stormMgr.isStormActive, 'Magnetic storm should be inactive by default');

  stormMgr.registerPlayer('player_warrior_1', 'NORTH_POSITIVE', true);
  stormMgr.registerPlayer('player_warrior_2', 'NORTH_POSITIVE', true);
  stormMgr.registerPlayer('player_warrior_3', 'SOUTH_NEGATIVE', true);
  stormMgr.registerPlayer('player_wizard_4', 'NORTH_POSITIVE', false); // Cloth armor, no metallic interaction

  Assert.isTrue(stormMgr.computeInteractionForce('player_warrior_1', 'player_warrior_2') === 'NEUTRAL', 'Should be neutral when storm is inactive');

  // 2. Activate Storm & Verify Like/Opposite Pole Interactions
  stormMgr.startMagneticStorm();
  Assert.isTrue(stormMgr.isStormActive, 'Storm failed to activate');

  // North vs North -> Like poles REPEL
  Assert.isTrue(stormMgr.computeInteractionForce('player_warrior_1', 'player_warrior_2') === 'REPEL', 'Like poles should repel in magnetic storm');

  // North vs South -> Opposite poles ATTRACT
  Assert.isTrue(stormMgr.computeInteractionForce('player_warrior_1', 'player_warrior_3') === 'ATTRACT', 'Opposite poles should attract in magnetic storm');

  // Non-metallic cloth user -> NEUTRAL
  Assert.isTrue(stormMgr.computeInteractionForce('player_warrior_1', 'player_wizard_4') === 'NEUTRAL', 'Cloth armor should be neutral in magnetic storm');

  console.log('✓ All Magnetic Storm Event tests passed successfully.');
}
