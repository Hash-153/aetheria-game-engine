/**
 * ClothSimulation.test.ts & FluidSPH.test.ts
 * Tests for Position-Based Dynamics Cloth simulation and SPH Navier-Stokes fluid mechanics.
 */

import { ClothMesh } from '../src/physics/cloth/ClothMesh';
import { SPHFluidWorld } from '../src/physics/fluid/SPHFluidWorld';
import { SPHKernels } from '../src/physics/fluid/SPHKernels';
import { Vector3 } from '../src/core/math/Vector3';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runClothAndFluidTests(): void {
  console.log('--- Running Cloth & Fluid Physics Tests ---');

  // 1. PBD Cloth Mesh Simulation Test
  const cloth = new ClothMesh(2, 2, 4, 4);
  const initialTopLeftPos = cloth.particles[0].position.clone();

  cloth.step(0.016); // 1 tick
  // Top left is pinned, so position must not change
  Assert.isTrue(cloth.particles[0].position.distanceTo(initialTopLeftPos) === 0, 'Pinned cloth particle moved unexpectedly');
  // Bottom center should fall under gravity
  const bottomCenter = cloth.particles[cloth.particles.length - 1];
  Assert.isTrue(bottomCenter.position.y < bottomCenter.originalPosition.y, 'Unpinned cloth particle failed to fall under gravity');

  // 2. Cloth Sphere Collision Test
  cloth.collideSphere(new Vector3(0, 0, 0), 1.0);

  // 3. SPH Kernels Test
  const poly6Val = SPHKernels.poly6(4.0, 10.0);
  Assert.isTrue(poly6Val > 0, 'SPH Poly6 density kernel produced non-positive value inside smoothing radius');

  const spikyGrad = SPHKernels.spikyGradient(new Vector2(1, 0), 1.0, 5.0);
  Assert.isTrue(spikyGrad.x < 0, 'SPH Spiky gradient repulsive vector incorrect');

  // 4. SPH Fluid World Simulation Test
  const fluid = new SPHFluidWorld(200, 200);
  fluid.spawnBlock(50, 50, 4, 4, 10);
  Assert.isTrue(fluid.particles.length === 16, 'SPH Fluid block spawn count mismatch');

  fluid.step(0.016);
  Assert.isTrue(fluid.particles[0].density > 0, 'SPH Particle density not computed');

  console.log('✓ All Cloth & Fluid Physics tests passed successfully.');
}
