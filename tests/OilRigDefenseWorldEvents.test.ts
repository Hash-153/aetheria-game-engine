/**
 * OilRigDefenseWorldEvents.test.ts
 * Tests for 20-Player Cooperative Bitumen Drilling Rig Defense, Pressure Valves, and Wave Progression.
 */

import { OilRigDefenseManager } from '../src/network/oil_rig_defense/OilRigDefenseManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runOilRigDefenseTests(): void {
  console.log('--- Running Oil Rig Defense Event Tests ---');

  // 1. Initial State Test
  const rigMgr = new OilRigDefenseManager();
  Assert.isTrue(!rigMgr.isDefenseActive, 'Rig defense should be inactive by default');

  rigMgr.startDefense();
  Assert.isTrue(rigMgr.isDefenseActive && rigMgr.currentWave === 1, 'Rig defense failed to initialize at wave 1');

  // 2. Pressure Valve Venting Test
  rigMgr.wellheadPressurePsi = 2500;
  const newPressure = rigMgr.ventPressureValve(600);
  Assert.isTrue(newPressure === 1900, 'Wellhead pressure venting calculation mismatch');

  // 3. Wave Progression down to Wave 5 completion
  for (let i = 1; i <= 4; i++) {
    rigMgr.advanceWave();
  }
  Assert.isTrue(rigMgr.currentWave === 5 && !rigMgr.isBlowoutAverted, 'Should be at wave 5');

  const finalWave = rigMgr.advanceWave();
  Assert.isTrue(finalWave.isCompleted && rigMgr.isBlowoutAverted, 'Rig defense failed to complete blowout aversion');

  console.log('✓ All Oil Rig Defense Event tests passed successfully.');
}
