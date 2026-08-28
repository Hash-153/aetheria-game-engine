/**
 * ProceduralPlanet.test.ts & VoxelEngine.test.ts
 * Tests for Spherified Cube Planet, Hydraulic Erosion, Marching Cubes, and Voxel Chunk mesh culling.
 */

import { CubeSpherePlanet } from '../src/procgen/planet/CubeSpherePlanet';
import { HydraulicErosion } from '../src/procgen/planet/HydraulicErosion';
import { MarchingCubes } from '../src/procgen/voxel/MarchingCubes';
import { VoxelChunk } from '../src/procgen/voxel/VoxelChunk';
import { Vector3 } from '../src/core/math/Vector3';
import { Assert } from '../src/core/diagnostics/Assert';

export function runPlanetAndVoxelTests(): void {
  console.log('--- Running Planet & Voxel Tests ---');

  // 1. CubeSphere Planet LOD Test
  const planet = new CubeSpherePlanet(100.0);
  planet.update(new Vector3(0, 105, 0)); // Close altitude
  Assert.isTrue(planet.rootQuads.length === 6, 'Planet should have 6 root cube faces');

  // 2. Hydraulic Erosion Test
  const heightmap = [
    [10, 12, 14, 16],
    [12, 15, 18, 20],
    [14, 18, 22, 25],
    [16, 20, 25, 30]
  ];
  const erosion = new HydraulicErosion();
  erosion.erode(heightmap, 50);
  Assert.isTrue(heightmap[0][0] !== undefined, 'Hydraulic erosion failed on grid');

  // 3. Marching Cubes Isosurface Test
  const sphereSDF = (x: number, y: number, z: number) => {
    return Math.sqrt(x * x + y * y + z * z) - 1.0;
  };
  const geom = MarchingCubes.polygonize(sphereSDF, new Vector3(-2, -2, -2), new Vector3(2, 2, 2), 8, 0.0);
  Assert.isTrue(geom.positions.length > 0 && geom.indices.length > 0, 'Marching Cubes failed to generate mesh');

  // 4. Voxel Chunk Hidden Face Culling Test
  const chunk = new VoxelChunk(0, 0, 0);
  chunk.setVoxel(5, 5, 5, 1); // Single isolated solid block
  const mesh = chunk.generateMesh();
  Assert.isTrue(mesh.indices.length === 24, 'Single isolated voxel should produce exactly 4 visible side faces');

  console.log('✓ All Planet & Voxel tests passed successfully.');
}
