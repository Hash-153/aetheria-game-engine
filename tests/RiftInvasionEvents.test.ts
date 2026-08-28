/**
 * RiftInvasionEvents.test.ts
 * Tests for Cross-Server Dimensional Rift Invasions and Containment Sealing mechanics.
 */

import { RiftInvasionManager } from '../src/network/rift_invasions/RiftInvasionManager';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runRiftInvasionTests(): void {
  console.log('--- Running Dimensional Rift Invasion Tests ---');

  // 1. Dimensional Rift Spawning Test
  const riftMgr = new RiftInvasionManager();
  const rift = riftMgr.spawnRift('rift_void_01', 'Abyssal Canyon', new Vector2(250, 400), 'VOID');
  Assert.isTrue(!rift.isClosed && rift.currentSealingHealth === 5000, 'Dimensional rift initialization mismatch');

  // 2. Sealing Damage Application Test
  const seal1 = riftMgr.applySealingDamage('rift_void_01', 2000);
  Assert.isTrue(!seal1.isSealed && seal1.remainingHealth === 3000, 'Rift sealing damage deduction mismatch');

  // 3. Final Sealing & Closure Test
  const sealFinal = riftMgr.applySealingDamage('rift_void_01', 3500);
  Assert.isTrue(sealFinal.isSealed && sealFinal.remainingHealth === 0 && rift.isClosed, 'Rift failed to seal upon reaching 0 sealing health');

  console.log('✓ All Dimensional Rift Invasion tests passed successfully.');
}
