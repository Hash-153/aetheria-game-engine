/**
 * ParticleVortexSystem.test.ts
 * Tests for GPU particle vortex field calculations and spell VFX presets.
 */

import { ParticleVortexSystem } from '../src/renderer/particles/gpu/ParticleVortexSystem';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runParticleVortexTests(): void {
  console.log('--- Running Particle Vortex System Tests ---');

  const system = new ParticleVortexSystem();

  // 1. Vortex Field Registration & Removal
  system.registerVortex({
    id: 'vortex-singularity-1',
    center: new Vector3(0, 0, 0),
    axis: new Vector3(0, 1, 0),
    radius: 10.0,
    angularVelocity: 5.0,
    inwardPull: 15.0,
    axialVelocity: 2.0,
    decayRate: 0.1,
  });

  Assert.isTrue(system.getVortexCount() === 1, 'Failed to register vortex field');

  // 2. Force computation within radius
  const testPos = new Vector3(3, 0, 0);
  const force = system.computeForce(testPos);
  Assert.isTrue(force.length() > 0, 'Force inside vortex radius should be non-zero');
  Assert.isTrue(force.x < 0, 'Inward pull should pull towards origin on x-axis');

  // 3. Force outside radius
  const farPos = new Vector3(20, 0, 0);
  const farForce = system.computeForce(farPos);
  Assert.isTrue(farForce.length() === 0, 'Force outside radius must be zero');

  // 4. Presets Verification
  Assert.isTrue(ParticleVortexSystem.PRESETS.VOID_SINGULARITY !== undefined, 'Missing Void Singularity preset');
  Assert.isTrue(ParticleVortexSystem.PRESETS.BLIZZARD_VORTEX.element === 'Frost', 'Blizzard element mismatch');

  // 5. Cleanup
  const removed = system.removeVortex('vortex-singularity-1');
  Assert.isTrue(removed && system.getVortexCount() === 0, 'Failed to remove vortex field');

  console.log('✓ All Particle Vortex System tests passed successfully.');
}
